// There's No Floor - game loop, states, camera, HUD and menus
(() => {
  const $ = id => document.getElementById(id);
  const canvas = $('game');

  // ---------- Renderer / scene ----------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, 1, 0.1, 300);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8899bb, 0.75));
  const sun = new THREE.DirectionalLight(0xffffff, 0.8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 70 });
  sun.shadow.camera.updateProjectionMatrix();
  scene.add(sun, sun.target);

  function resize() {
    renderer.setSize(innerWidth, innerHeight, false);
    const aspect = innerWidth / Math.max(1, innerHeight);
    camera.aspect = aspect;
    // Widen FOV on tall portrait mobile screens so horizontal view isn't cramped
    camera.fov = aspect < 1 ? Math.min(88, 65 + (1 - aspect) * 44) : 65;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();

  const world = new World(scene);
  const player = new Player(scene);

  // ---------- Save data ----------
  const save = {
    get unlocked() { return Math.max(1, +localStorage.getItem('tnf_unlocked') || 1); },
    set unlocked(v) { localStorage.setItem('tnf_unlocked', v); },
    best(i) { const v = localStorage.getItem('tnf_best_' + i); return v === null ? null : +v; },
    coins(i) { return +localStorage.getItem('tnf_coins_' + i) || 0; },
    get endlessBest() { return +localStorage.getItem('tnf_endless_best') || 0; },
    set endlessBest(v) { localStorage.setItem('tnf_endless_best', v); },
    get randomWins() { return +localStorage.getItem('tnf_random_wins') || 0; },
    set randomWins(v) { localStorage.setItem('tnf_random_wins', v); },
    get autoCam() {
      const v = localStorage.getItem('tnf_auto_cam');
      return v === null ? Input.isTouch : v !== '0';
    },
    set autoCam(v) { localStorage.setItem('tnf_auto_cam', v ? '1' : '0'); },
  };

  // ---------- State ----------
  const MAX_LIVES = 10;
  let state = 'menu', mode = 'level', li = 0, time = 0, lives = MAX_LIVES, coins = 0;
  let distance = 0, nextMilestone = 100, runStartBest = 0, passedRecord = false, lastSkyHex = '';
  let currentRandom = null;
  let respawn = new THREE.Vector3(), invuln = 0, deadT = 0, hadLock = false, hudCache = '';
  let yaw = 0, pitch = 0.35, manualLookT = 0, followT = 0;
  const defaultPitch = () => (camera.aspect < 1 ? 0.35 + (1 - camera.aspect) * 0.25 : 0.35);
  const camT = new THREE.Vector3();
  const skyTarget = new THREE.Color();
  const powers = {
    double: 0, quad: 0, speed: 0, jump: 0, shield: false, invincible: 0,
    tiny: 0, tinyT: 0, giant: 0, giantT: 0, legs: 0, legsT: 0,
  };
  function clearPowers() {
    Object.assign(powers, {
      double: 0, quad: 0, speed: 0, jump: 0, shield: false, invincible: 0,
      tiny: 0, tinyT: 0, giant: 0, giantT: 0, legs: 0, legsT: 0,
    });
    player.applyPowers(powers);
    player.shield.visible = false;
    player.aura.visible = false;
  }

  Input.init(canvas, { canLook: () => state === 'playing' });
  if (Input.isTouch) document.body.classList.add('touch');
  let autoCam = save.autoCam;

  // ---------- UI helpers ----------
  const screens = ['menu', 'levels', 'pause', 'complete', 'gameover'];
  function show(name) {
    for (const s of screens) $(s).classList.toggle('hidden', s !== name);
    const inGame = state === 'playing' || state === 'paused';
    $('hud').classList.toggle('hidden', !inGame && state !== 'complete');
    $('touch').classList.toggle('hidden', !(Input.isTouch && state === 'playing'));
  }
  let toastT = 0;
  function toast(msg) { $('toast').textContent = msg; $('toast').classList.add('show'); toastT = 1.6; }
  function flash(color) {
    const f = $('flash'); f.style.transition = 'none'; f.style.background = color; f.style.opacity = '0.45';
    requestAnimationFrame(() => { f.style.transition = 'opacity 0.5s'; f.style.opacity = '0'; });
  }
  function fmt(t) {
    const m = Math.floor(t / 60), s = t - m * 60;
    return `${m}:${s < 10 ? '0' : ''}${s.toFixed(2)}`;
  }
  function refreshToggles() {
    document.querySelectorAll('.tg-music').forEach(b => { b.textContent = 'MUSIC: ' + (Sound.musicOn ? 'ON' : 'OFF'); b.classList.toggle('off', !Sound.musicOn); });
    document.querySelectorAll('.tg-sfx').forEach(b => { b.textContent = 'SFX: ' + (Sound.sfxOn ? 'ON' : 'OFF'); b.classList.toggle('off', !Sound.sfxOn); });
    const arrows = Input.touchMode === 'arrows';
    document.querySelectorAll('.tg-touch').forEach(b => { b.textContent = 'TOUCH: ' + (arrows ? 'ARROWS' : 'JOYSTICK'); });
    document.querySelectorAll('.tg-autocam').forEach(b => { b.textContent = 'AUTO CAM: ' + (autoCam ? 'ON' : 'OFF'); b.classList.toggle('off', !autoCam); });
    const help = $('touch-help');
    if (help) help.textContent = arrows
      ? 'Arrow keys: move \u00b7 Drag screen: look \u00b7 Button: jump'
      : 'Left side: joystick \u00b7 Right side: look \u00b7 Button: jump';
  }
  function refreshMenu() {
    const best = save.endlessBest;
    $('btn-endless').innerHTML = best > 0
      ? `INFINITY<span class="btn-sub">BEST: ${best}m</span>`
      : 'INFINITY';
    const rWins = save.randomWins;
    const rb = $('btn-random');
    if (rb) rb.innerHTML = rWins > 0
      ? `RANDOM<span class="btn-sub">CLEARED: ${rWins}</span>`
      : 'RANDOM';
  }
  function buildLevelGrid() {
    const grid = $('level-grid'); grid.innerHTML = '';
    LEVELS.forEach((lv, i) => {
      const locked = i >= save.unlocked, best = save.best(i);
      const total = lv.items.filter(it => it.t === 'coin').length;
      const b = document.createElement('button');
      b.className = 'lvl' + (locked ? ' locked' : '');
      b.innerHTML = `<div class="n">${i + 1}. ${lv.name.toUpperCase()}</div><div class="d">${locked ? 'LOCKED' :
        `BEST: ${best === null ? '--' : fmt(best)}<br>COINS: ${save.coins(i)}/${total}`}</div>`;
      if (!locked) b.onclick = () => { Sound.init(); Sound.click(); startLevel(i); };
      grid.appendChild(b);
    });
  }

  // ---------- Level flow ----------
  function setSky(hex) {
    scene.background = new THREE.Color(hex);
    scene.fog = new THREE.Fog(hex, 35, 110);
    lastSkyHex = hex.toString(16).padStart(6, '0');
    document.body.style.background = '#' + lastSkyHex;
  }

  function loadScenery(i) {
    const lv = LEVELS[i];
    world.load(lv);
    setSky(lv.sky);
    respawn.set(lv.start[0], lv.start[1], lv.start[2]);
    player.reset(respawn); player.group.visible = true;
    player.updateShadow(world.solids, true);
    camT.copy(respawn);
  }

  function startLevel(i) {
    mode = 'level'; li = i; loadScenery(i);
    time = 0; lives = MAX_LIVES; coins = 0; distance = 0; invuln = 0; deadT = 0;
    clearPowers();
    yaw = 0; pitch = defaultPitch(); manualLookT = 0; followT = 0; hudCache = '';
    state = 'playing'; show(null);
    Input.resetTouch();
    Sound.init(); Sound.startMusic(true);
    toast(`LEVEL ${i + 1}: ${LEVELS[i].name.toUpperCase()}`);
  }

  function startEndless() {
    mode = 'endless';
    world.loadEndless();
    setSky(ENDLESS_THEMES[0].sky);
    respawn.set(0, 0, 0);
    player.reset(respawn); player.group.visible = true;
    player.updateShadow(world.solids, true);
    camT.copy(respawn);
    time = 0; lives = MAX_LIVES; coins = 0; distance = 0; nextMilestone = 100;
    runStartBest = save.endlessBest; passedRecord = false; invuln = 0; deadT = 0;
    clearPowers();
    yaw = 0; pitch = defaultPitch(); manualLookT = 0; followT = 0; hudCache = '';
    state = 'playing'; show(null);
    Input.resetTouch();
    Sound.init(); Sound.startMusic(true);
    toast('INFINITY MODE!');
  }

  function startRandom(reuse = false) {
    mode = 'random';
    if (!reuse || !currentRandom) currentRandom = generateRandomLevel();
    const lv = currentRandom;
    world.load(lv);
    setSky(lv.sky);
    respawn.set(lv.start[0], lv.start[1], lv.start[2]);
    player.reset(respawn); player.group.visible = true;
    player.updateShadow(world.solids, true);
    camT.copy(respawn);
    time = 0; lives = MAX_LIVES; coins = 0; distance = 0; invuln = 0; deadT = 0;
    clearPowers();
    yaw = 0; pitch = defaultPitch(); manualLookT = 0; followT = 0; hudCache = '';
    state = 'playing'; show(null);
    Input.resetTouch();
    Sound.init(); Sound.startMusic(true);
    toast(`RANDOM: ${lv.name.toUpperCase()}`);
  }

  function restartCurrent() {
    if (mode === 'endless') startEndless();
    else if (mode === 'random') startRandom(true);
    else startLevel(li);
  }

  function pause() {
    if (state !== 'playing') return;
    state = 'paused'; Input.resetTouch(); Sound.pauseMusic(); show('pause');
    if (document.pointerLockElement) document.exitPointerLock();
  }
  function resume() {
    if (state !== 'paused') return;
    state = 'playing'; show(null); Sound.init(); Sound.resumeMusic();
  }

  function hurt(src) {
    if (state !== 'playing' || deadT > 0 || invuln > 0) return;
    if (powers.invincible > 0 && src !== 'fall') return;
    if (powers.shield && src !== 'fall') {
      powers.shield = false; invuln = 1.5; player.vel.y = 9;
      Sound.shield(); flash('#ce93d8'); toast('SHIELD BROKEN!');
      return;
    }
    lives--; deadT = 1.0;
    player.group.visible = false;
    player.updateShadow(null, false);
    world.burst(player.pos.clone().add(new THREE.Vector3(0, 0.8, 0)), 0xff7043, 22, 7);
    Sound.death(); flash('#ff1744');
  }

  function respawnPlayer() {
    if (lives <= 0) {
      state = 'gameover'; Sound.stopMusic(); Sound.gameover();
      const goStats = $('gameover-stats');
      if (mode === 'endless') {
        const newBest = distance > runStartBest && distance > 0;
        if (distance > save.endlessBest) save.endlessBest = distance;
        goStats.innerHTML =
          `DISTANCE: ${distance}m ${newBest ? '<span class="new">NEW BEST!</span>' : ''}<br>` +
          `BEST: ${save.endlessBest}m<br>` +
          `<span class="gold">COINS: ${coins}</span><br>TIME: ${fmt(time)}`;
        goStats.classList.remove('hidden');
      } else {
        goStats.classList.add('hidden');
      }
      show('gameover');
      if (document.pointerLockElement) document.exitPointerLock();
      return;
    }
    player.reset(respawn); player.group.visible = true;
    world.resetPowers();
    world.resetBombs();
    clearPowers();
    player.updateShadow(world.solids, true);
    invuln = 1.2;
  }

  function finishLevel() {
    state = 'complete'; Sound.stopMusic(); Sound.win(); flash('#ffffff');
    player.vel.x = player.vel.z = 0; player.onGround = true;
    if (document.pointerLockElement) document.exitPointerLock();
    const total = world.coins.length;
    if (mode === 'random') {
      save.randomWins = save.randomWins + 1;
      $('btn-next').textContent = 'NEW RANDOM';
      $('btn-next').classList.remove('hidden');
      $('complete-stats').innerHTML =
        `COURSE: ${(currentRandom ? currentRandom.name : 'RANDOM').toUpperCase()}<br>` +
        `TIME: ${fmt(time)}<br>` +
        `<span class="gold">COINS: ${coins}/${total}</span><br>` +
        `LIVES LEFT: ${lives}<br>` +
        `<span class="new">RANDOM CLEARED: ${save.randomWins}</span>`;
      setTimeout(() => { if (state === 'complete') show('complete'); }, 900);
      return;
    }
    const prev = save.best(li);
    const newBest = prev === null || time < prev;
    if (newBest) localStorage.setItem('tnf_best_' + li, time.toFixed(3));
    if (coins > save.coins(li)) localStorage.setItem('tnf_coins_' + li, coins);
    if (save.unlocked < li + 2) save.unlocked = Math.min(LEVELS.length, li + 2);
    const last = li === LEVELS.length - 1;
    $('btn-next').textContent = 'NEXT LEVEL';
    $('btn-next').classList.toggle('hidden', last);
    $('complete-stats').innerHTML =
      `TIME: ${fmt(time)} ${newBest ? '<span class="new">NEW BEST!</span>' : ''}<br>` +
      `BEST: ${fmt(newBest ? time : prev)}<br>` +
      `<span class="gold">COINS: ${coins}/${total}</span><br>LIVES LEFT: ${lives}` +
      (last ? '<br><span class="new">YOU BEAT ALL 100 LEVELS!</span>' : '');
    setTimeout(() => { if (state === 'complete') show('complete'); }, 900);
  }

  function toMenu() {
    state = 'menu'; Sound.stopMusic();
    loadScenery(Math.min(save.unlocked, LEVELS.length) - 1);
    refreshMenu();
    show('menu');
  }

  // ---------- Buttons ----------
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    try { Sound.init(); } catch (err) { /* ignore */ }
    const act = b.dataset.act;
    if (act === 'sfx') {
      Sound.setSfx(!Sound.sfxOn);
      refreshToggles();
      if (Sound.sfxOn) try { Sound.click(); } catch (err) { /* ignore */ }
      return;
    }
    try { Sound.click(); } catch (err) { /* ignore */ }
    switch (act) {
      case 'play': startLevel(Math.min(save.unlocked, LEVELS.length) - 1); break;
      case 'endless': startEndless(); break;
      case 'random': startRandom(false); break;
      case 'levels': buildLevelGrid(); show('levels'); break;
      case 'menu': toMenu(); break;
      case 'pause': pause(); break;
      case 'resume': resume(); break;
      case 'restart': restartCurrent(); break;
      case 'next': if (mode === 'random') startRandom(false); else startLevel(Math.min(li + 1, LEVELS.length - 1)); break;
      case 'music': Sound.setMusic(!Sound.musicOn); refreshToggles(); break;
      case 'touchmode': Input.setTouchMode(Input.touchMode === 'arrows' ? 'joystick' : 'arrows'); refreshToggles(); break;
      case 'autocam': autoCam = !autoCam; save.autoCam = autoCam; refreshToggles(); break;
      case 'install': triggerInstall(); break;
    }
  });
  addEventListener('keydown', e => {
    if (e.code === 'Escape' || e.code === 'KeyP') { if (state === 'playing') pause(); else if (state === 'paused') resume(); }
    if (e.code === 'Enter' && state === 'complete') {
      if (mode === 'random') startRandom(false);
      else if (li < LEVELS.length - 1) startLevel(li + 1);
    }
    if (e.code === 'KeyR' && (state === 'gameover' || state === 'paused')) restartCurrent();
  });
  document.addEventListener('pointerlockchange', () => {
    if (document.pointerLockElement === canvas) hadLock = true;
    else if (hadLock && state === 'playing') { hadLock = false; pause(); }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });

  // ---------- HUD ----------
  function updateHUD() {
    const chips = [];
    for (const k of ['invincible', 'quad', 'double', 'speed', 'jump']) {
      if (powers[k] > 0) chips.push([k, `${POWER_INFO[k].name} ${Math.ceil(powers[k])}s`]);
    }
    if (powers.tiny > 0) chips.push(['tiny', `${powers.tiny > 1 ? 'EXTRA TINY x' + powers.tiny : 'TINY'} ${Math.ceil(powers.tinyT)}s`]);
    if (powers.giant > 0) chips.push(['giant', `${powers.giant > 1 ? 'EXTRA GIANT x' + powers.giant : 'GIANT'} ${Math.ceil(powers.giantT)}s`]);
    if (powers.legs > 0) chips.push(['legs', `LONG LEGS${powers.legs > 1 ? ' x' + powers.legs : ''} ${Math.ceil(powers.legsT)}s`]);
    if (powers.shield) chips.push(['shield', 'SHIELD']);
    const best = mode === 'endless' ? Math.max(distance, save.endlessBest) : 0;
    const key = `${mode}|${li}|${lives}|${coins}|${best}|${chips.map(c => c[1]).join()}`;
    $('hud-time').textContent = mode === 'endless' ? `${distance}m` : fmt(time);
    if (key === hudCache) return; hudCache = key;
    $('hud-level').textContent = mode === 'endless' ? `INF BEST ${best}m` : (mode === 'random' ? 'RANDOM' : `LV ${li + 1}`);
    const pips = Array.from({ length: MAX_LIVES }, (_, idx) =>
      `<span class="pip${idx < lives ? ' on' : ''}"></span>`
    ).join('');
    $('hud-lives').innerHTML = `LIVES ${lives} <span class="life-bar">${pips}</span>`;
    $('hud-coins').textContent = mode === 'endless' ? `COINS ${coins}` : `COINS ${coins}/${world.coins.length}`;
    $('hud-powers').innerHTML = chips.map(([k, t]) =>
      `<div class="chip" style="background:#${POWER_INFO[k].color.toString(16).padStart(6, '0')}">${t}</div>`).join('');
  }

  function applyPowerPickup(kind) {
    const info = POWER_INFO[kind];
    let msg = info.name + '!';
    if (kind === 'shield') {
      powers.shield = true;
    } else if (kind === 'tiny') {
      if (powers.giant > 0) {
        powers.giant--;
        if (powers.giant === 0) powers.giantT = 0;
        msg = powers.giant > 0 ? `GIANT x${powers.giant}!` : 'BACK TO NORMAL SIZE!';
      } else {
        powers.tiny = Math.min(3, powers.tiny + 1);
        powers.tinyT = info.time;
        msg = powers.tiny === 1 ? 'TINY!' : (powers.tiny === 2 ? 'EXTRA TINY! (x2)' : 'MEGA TINY! (x3)');
      }
    } else if (kind === 'giant') {
      if (powers.tiny > 0) {
        powers.tiny--;
        if (powers.tiny === 0) powers.tinyT = 0;
        msg = powers.tiny > 0 ? `TINY x${powers.tiny}!` : 'BACK TO NORMAL SIZE!';
      } else {
        powers.giant = Math.min(3, powers.giant + 1);
        powers.giantT = info.time;
        msg = powers.giant === 1 ? 'GIANT!' : (powers.giant === 2 ? 'EXTRA GIANT! (x2)' : 'MEGA GIANT! (x3)');
      }
    } else if (kind === 'legs') {
      powers.legs = Math.min(4, powers.legs + 1);
      powers.legsT = info.time;
      const labels = ['LONG LEGS!', 'EXTRA LONG LEGS! (x2)', 'MEGA LONG LEGS! (x3)', 'ULTRA LONG LEGS! (x4)'];
      msg = labels[powers.legs - 1];
    } else {
      powers[kind] = info.time;
    }
    player.applyPowers(powers);
    Sound.power();
    toast(msg);
    flash('#' + info.color.toString(16).padStart(6, '0'));
  }

  // ---------- Main loop ----------
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    Input.update();

    if (state === 'playing') {
      const l = Input.consumeLook();
      if (Math.abs(l.x) > 0.0001 || Math.abs(l.y) > 0.0001 || Input.looking) {
        manualLookT = 1.5;
        followT = 0;
      } else if (manualLookT > 0) {
        manualLookT -= dt;
      }
      yaw -= l.x; pitch = Math.max(-0.25, Math.min(1.2, pitch + l.y));

      // Gentle auto-follow camera: only drifts slowly behind sustained turns, never snaps on short nudges
      if (autoCam && manualLookT <= 0 && deadT <= 0) {
        const hs = Math.hypot(player.vel.x, player.vel.z);
        if (hs > 1.8 && Input.move.y >= -0.1 && Math.abs(Input.move.x) > 0.2) {
          followT = Math.min(1, followT + dt);
          if (followT > 0.2) {
            const targetYaw = Math.atan2(-player.vel.x, -player.vel.z);
            let diff = targetYaw - yaw;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            const ramp = Math.min(1, (followT - 0.2) / 0.35);
            const stepYaw = diff * (1 - Math.exp(-0.9 * dt)) * ramp;
            const maxStep = 0.72 * dt * ramp;
            yaw += Math.max(-maxStep, Math.min(maxStep, stepYaw));
          }
        } else {
          followT = 0;
        }
      }

      world.step(dt, Sound);
      if (deadT > 0) {
        deadT -= dt; if (deadT <= 0) respawnPlayer();
      } else {
        time += dt;
        const evs = player.update(dt, world.solids, Input, yaw, powers);
        for (const e of evs) {
          if (e === 'jump') Sound.jump();
          else if (e === 'djump') Sound.djump();
          else if (e === 'qjump2') Sound.qjump(2);
          else if (e === 'qjump3') Sound.qjump(3);
        }
        for (const e of world.interact(player, Sound)) {
          if (e.type === 'hurt') hurt(e.src);
          else if (e.type === 'coin') { coins++; Sound.coin(); }
          else if (e.type === 'check') { respawn.copy(e.pos); Sound.check(); toast('CHECKPOINT!'); }
          else if (e.type === 'power') applyPowerPickup(e.kind);
          else if (e.type === 'finish' && state === 'playing') finishLevel();
        }
        if (state === 'playing' && player.pos.y < world.minY - 18) hurt('fall');
        if (mode === 'endless' && state === 'playing') {
          world.updateEndless(player.pos, respawn);
          const curDist = Math.max(0, Math.floor(-player.pos.z));
          if (curDist > distance) {
            distance = curDist;
            if (distance > save.endlessBest) save.endlessBest = distance;
            if (!passedRecord && runStartBest > 0 && distance > runStartBest) {
              passedRecord = true;
              toast('NEW BEST DISTANCE!');
            }
            if (distance >= nextMilestone) {
              toast(`${nextMilestone}M REACHED!`);
              nextMilestone += 100;
            }
          }
          skyTarget.setHex(world.themeAt(player.pos.z).sky);
          scene.background.lerp(skyTarget, 1 - Math.exp(-1.5 * dt));
          scene.fog.color.copy(scene.background);
          const hex = scene.background.getHexString();
          if (hex !== lastSkyHex) { lastSkyHex = hex; document.body.style.background = '#' + hex; }
        }
        for (const k of ['double', 'quad', 'speed', 'jump', 'invincible']) powers[k] = Math.max(0, powers[k] - dt);
        if (powers.tinyT > 0) { powers.tinyT = Math.max(0, powers.tinyT - dt); if (powers.tinyT === 0) powers.tiny = 0; }
        if (powers.giantT > 0) { powers.giantT = Math.max(0, powers.giantT - dt); if (powers.giantT === 0) powers.giant = 0; }
        if (powers.legsT > 0) { powers.legsT = Math.max(0, powers.legsT - dt); if (powers.legsT === 0) powers.legs = 0; }
        if (invuln > 0) invuln -= dt;
        player.group.visible = invuln > 0 ? Math.floor(invuln * 12) % 2 === 0 : true;
        player.shield.visible = powers.shield;
        if (player.shield.visible) player.shield.rotation.y += dt * 2;
      }
      updateHUD();
    } else if (state === 'menu' || state === 'levels') {
      world.step(dt, { fuse() {}, boom() {} });
      yaw += dt * 0.15; pitch = 0.45;
    } else if (state === 'complete') {
      world.step(dt, Sound);
      player.animate(dt, powers); yaw += dt * 0.4;
    }
    Input.endFrame();

    if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('show'); }

    // Camera follow (orbit around the player; smoothly adjusts for Giant / Long Legs)
    const target = player.pos.clone(); target.y += Math.max(0.75, player.curH * 0.72);
    if (state !== 'playing' || deadT <= 0) camT.lerp(target, 1 - Math.exp(-10 * dt));
    const portrait = camera.aspect < 1 ? (1 - camera.aspect) : 0;
    const sizeExtra = Math.max(0, player.bodyScale - 1) * 3.0 + Math.max(0, player.legMult - 1) * 0.9;
    const camDist = state === 'menu' || state === 'levels' ? 10 : 7 + portrait * 4.5 + sizeExtra;
    camera.position.set(
      camT.x + Math.sin(yaw) * Math.cos(pitch) * camDist,
      camT.y + Math.sin(pitch) * camDist,
      camT.z + Math.cos(yaw) * Math.cos(pitch) * camDist);
    camera.lookAt(camT);

    // Shadow light follows the player
    sun.position.set(camT.x + 8, camT.y + 18, camT.z + 6);
    sun.target.position.copy(camT);

    renderer.render(scene, camera);
  }

  // ---------- PWA install prompt & service worker ----------
  let installPrompt = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt = e;
    const btn = $('btn-install');
    if (btn) btn.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    const btn = $('btn-install');
    if (btn) btn.classList.add('hidden');
  });
  function triggerInstall() {
    if (!installPrompt) return;
    const p = installPrompt;
    installPrompt = null;
    p.prompt();
    if (p.userChoice) {
      p.userChoice.then(res => {
        const btn = $('btn-install');
        if (btn && res && res.outcome === 'accepted') btn.classList.add('hidden');
      }).catch(() => {});
    }
  }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  refreshToggles();
  toMenu();
  requestAnimationFrame(frame);
})();
