// There's No Floor - level data
// Coordinates: forward is -Z. For blocks, `y` is the TOP surface; objects placed at y sit on top.
// Player jumps ~2 blocks high and ~4 blocks far, so gaps are kept at 3 or less.
const B = (x, y, z, w = 3, d = 3, c) => ({ t: 'block', x, y, z, w, d, c });
const M = (x, y, z, w, d, to, period = 4, phase = 0) => ({ t: 'move', x, y, z, w, d, to, period, phase });
const S = (x, y, z) => ({ t: 'spike', x, y, z });
const C = (x, y, z) => ({ t: 'coin', x, y, z });
const K = (x, y, z) => ({ t: 'check', x, y, z });
const P = (x, y, z, kind) => ({ t: 'power', x, y, z, kind });
const SAW = (a, b, period = 3, phase = 0, axis) => ({ t: 'saw', a, b, period, phase, axis });
const BOMB = (x, y, z) => ({ t: 'bomb', x, y, z });
// Bouncing bomb: bounces h high every `period` seconds; optional `b` end point to also slide horizontally.
const BB = (x, y, z, h = 2.5, period = 1, b = null, mp = 4) => ({ t: 'bbomb', x, y, z, h, period, b, mp });
const F = (x, y, z) => ({ t: 'finish', x, y, z });

const LEVELS = [
  {
    name: 'First Steps',
    sky: 0x8fd3ff,
    theme: { side: [0x8d6e63, 0x795548], top: [0x7bd85b, 0x66c94a] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -6), C(0, 0, -6),
      B(0, 1, -11), C(0, 1, -11),
      B(3, 1, -15, 2, 2), C(3, 1, -15),
      B(6, 2, -18, 2, 2),
      B(6, 2, -23, 4, 4), K(6, 2, -23),
      B(6, 2, -29, 3, 5), S(5, 2, -29), S(6, 2, -29), S(7, 2, -29), C(6, 3.6, -29),
      B(6, 3, -35), C(6, 3, -35),
      B(1, 3, -35), P(1, 3, -35, 'jump'),
      B(-4, 4, -35), C(-4, 4, -35),
      B(-4, 4, -41, 5, 5), F(-4, 4, -42),
    ],
  },
  {
    name: 'Spike Garden',
    sky: 0xffc8e0,
    theme: { side: [0x9575cd, 0x7e57c2], top: [0xf48fb1, 0xf06292] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 3, 5), S(-1, 0, -7), S(0, 0, -7), S(1, 0, -7),
      B(0, 0, -13), C(0, 0, -13),
      M(0, 0, -18, 3, 3, [0, 0, -24], 5), C(0, 1.5, -21),
      B(0, 0, -29), K(0, 0, -29),
      B(0, 0, -37, 3, 9),
      S(-1, 0, -35), S(0, 0, -35), C(1, 0, -35),
      S(0, 0, -38), S(1, 0, -38), C(-1, 0, -38),
      S(-1, 0, -40), S(1, 0, -40),
      M(4, 1, -45, 3, 3, [10, 1, -45], 5),
      B(14, 2, -45), P(14, 2, -45, 'speed'),
      B(14, 2, -51), S(13, 2, -51), S(15, 2, -51), C(14, 2, -51),
      B(14, 3, -56.5), C(14, 3, -56.5),
      B(14, 3, -63, 5, 5), F(14, 3, -63),
    ],
  },
  {
    name: 'Saw Mill',
    sky: 0xffe0a8,
    theme: { side: [0x6d4c41, 0x5d4037], top: [0xffb74d, 0xffa726] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -8, 3, 7), SAW([-2.5, 0.5, -8], [2.5, 0.5, -8], 2.5), C(0, 0, -6),
      B(0, 1, -15), K(0, 1, -15),
      B(0, 1, -24, 3, 9), SAW([0, 1.5, -20.5], [0, 1.5, -27.5], 3.5), C(1.1, 1, -22), C(-1.1, 1, -26),
      B(-5.5, 2, -26), C(-5.5, 2, -26),
      SAW([-5.5, 0, -29], [-5.5, 4.5, -29], 2.4, 0, 'z'),
      B(-5.5, 2, -32),
      B(-5.5, 3, -38), K(-5.5, 3, -38), P(-5.5, 3, -37, 'shield'),
      B(-5.5, 3, -48, 3, 13),
      SAW([-7.5, 3.5, -44], [-3.5, 3.5, -44], 2.2, 0),
      SAW([-7.5, 3.5, -48], [-3.5, 3.5, -48], 2.2, 2),
      SAW([-7.5, 3.5, -52], [-3.5, 3.5, -52], 2.2, 4),
      C(-5.5, 3, -46), C(-5.5, 3, -50),
      B(-5.5, 3, -59, 5, 5), F(-5.5, 3, -59),
    ],
  },
  {
    name: 'Boom Town',
    sky: 0xb8f0d8,
    theme: { side: [0x546e7a, 0x455a64], top: [0xe0e0e0, 0xbdbdbd] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -6.5), BOMB(1, 0, -7.5),
      B(0, 0, -12), C(0, 0, -12),
      B(0, 1, -17), BB(0, 1, -17, 3, 1.2),
      B(0, 1, -23, 3, 5), K(0, 1, -22),
      B(0, 1, -31, 5, 7), BOMB(-1.5, 1, -30), BOMB(1.5, 1, -32.5), C(0, 1, -31),
      B(0, 1, -38), BB(0, 1, -38, 2.5, 1),
      B(5, 2, -38), P(5, 2, -38, 'double'), C(5, 3.5, -38),
      B(5, 3, -43.5), K(5, 3, -43.5),
      B(5, 3, -52, 3, 9),
      BB(3.5, 3, -50, 2, 0.8, [6.5, 3, -50], 3),
      BB(6.5, 3, -54, 2, 0.8, [3.5, 3, -54], 3),
      C(5, 3, -52),
      B(5, 3, -62, 5, 5), BOMB(3.5, 3, -61), F(5, 3, -63),
    ],
  },
  {
    name: 'The Gauntlet',
    sky: 0x9fa8ff,
    theme: { side: [0x37474f, 0x263238], top: [0x4dd0e1, 0x26c6da] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 3, 5), S(-1, 0, -6), S(0, 0, -6), S(1, 0, -6),
      SAW([-2, 0.5, -8.5], [2, 0.5, -8.5], 2.5),
      B(4, 1, -12, 2, 2), C(4, 1, -12),
      M(8, 1, -12, 2, 2, [8, 4, -12], 4),
      B(8, 5, -17), K(8, 5, -17),
      B(8, 5, -24, 3, 7), BB(8, 5, -21, 2, 0.9, [8, 5, -27], 4), S(9, 5, -22), S(7, 5, -26),
      B(3, 5, -27, 2, 2),
      SAW([1, 3, -27], [1, 7.5, -27], 2.6, 0, 'x'),
      B(-1, 5, -27, 2, 2), C(-1, 5, -27),
      B(-5, 6, -27), P(-5, 6, -27, 'shield'),
      B(-5, 6, -33),
      M(-5, 6, -39, 3, 3, [-5, 6, -47], 6),
      SAW([-8, 6.5, -43], [-2, 6.5, -43], 4),
      B(-5, 6, -52), K(-5, 6, -52),
      B(-5, 7, -58, 3, 5), BOMB(-6, 7, -57), C(-4, 7, -59),
      B(-5, 8, -64), BB(-5, 8, -64, 2.5, 1.1),
      B(-5, 8, -70, 2, 2), C(-5, 8, -70),
      B(-5, 9, -74.5, 2, 2), P(-5, 9, -74.5, 'double'),
      B(-5, 9, -81, 5, 5), SAW([-7, 9.5, -80], [-3, 9.5, -80], 2.2), F(-5, 9, -82),
    ],
  },
  {
    name: 'Sky Bridges',
    sky: 0x7ec8e3,
    theme: { side: [0x00695c, 0x004d40], top: [0x80cbc4, 0x4db6ac] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      M(0, 0, -5.5, 3, 3, [0, 0, -11.5], 4.5, 0), C(0, 1.2, -8.5),
      B(0, 0, -16.5), C(0, 0, -16.5),
      M(0, 0, -21.5, 3, 3, [6, 0, -21.5], 4.5, 0),
      B(10.5, 1, -21.5), K(10.5, 1, -21.5), P(10.5, 1, -22.5, 'speed'),
      B(10.5, 1, -27.5, 2.5, 5), S(9.5, 1, -27.5), S(11.5, 1, -27.5), C(10.5, 1, -27.5),
      M(10.5, 1, -33.5, 3, 3, [10.5, 4, -33.5], 4, 0), C(10.5, 4.5, -33.5),
      B(10.5, 4, -39), C(10.5, 4, -39),
      M(6, 4, -39, 2.5, 2.5, [0, 4, -39], 4, 1.5),
      B(-4.5, 4, -39, 4, 4), K(-4.5, 4, -39),
      M(-4.5, 4, -44.5, 3, 3, [-4.5, 4, -50.5], 4.5, 0),
      SAW([-7, 4.5, -47.5], [-2, 4.5, -47.5], 3, 0), C(-4.5, 5.2, -47.5),
      M(-4.5, 4, -55.5, 3, 3, [-4.5, 7, -61.5], 5, 1),
      B(-4.5, 7, -67, 5, 5), F(-4.5, 7, -68),
    ],
  },
  {
    name: 'Lava Keep',
    sky: 0xffab91,
    theme: { side: [0x3e2723, 0x261612], top: [0xff7043, 0xf4511e] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 3, 6), S(-1, 0, -6), S(0, 0, -6), C(1, 0, -6), S(0, 0, -8.5), S(1, 0, -8.5), C(-1, 0, -8.5),
      B(3, 1, -13, 2.5, 2.5), BOMB(3.8, 1, -13.5),
      B(6, 2, -17, 2.5, 2.5), C(6, 2, -17),
      B(6, 2, -23, 4, 4), K(6, 2, -23), P(6, 2, -22, 'shield'),
      B(6, 2, -31.5, 3, 9),
      SAW([4, 2.5, -29], [8, 2.5, -29], 2.2, 0),
      S(5, 2, -31.5), S(6, 2, -31.5), S(7, 2, -31.5), C(6, 3.6, -31.5),
      SAW([4, 2.5, -34], [8, 2.5, -34], 2.2, 3),
      B(1.5, 3, -36, 2.5, 2.5),
      B(-3, 3, -36, 4, 6), BOMB(-4.2, 3, -35), BOMB(-1.8, 3, -37), C(-3, 3, -36),
      B(-3, 4, -43, 4, 4), K(-3, 4, -43),
      B(-3, 4, -50.5, 3, 7), BB(-3, 4, -49, 2.6, 1.0), S(-4, 4, -52), S(-2, 4, -52), C(-3, 4, -52),
      SAW([-3, 2, -55.3], [-3, 6.5, -55.3], 2.4, 0, 'z'),
      B(-3, 4, -57.8, 2.5, 2.5), C(-3, 4, -57.8),
      B(-3, 5, -63.8, 5, 5), BOMB(-4.5, 5, -62.8), BOMB(-1.5, 5, -62.8), F(-3, 5, -64.8),
    ],
  },
  {
    name: 'Clockwork Spire',
    sky: 0xffe57f,
    theme: { side: [0x283593, 0x1a237e], top: [0xffd54f, 0xffca28] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 1, -6, 3, 3), C(0, 1, -6),
      B(4, 2, -9.5, 2.5, 2.5), C(4, 2, -9.5),
      B(7.5, 3, -6, 2.5, 2.5),
      B(7.5, 4, -1, 3, 3), K(7.5, 4, -1), P(7.5, 4, 0, 'jump'),
      M(7.5, 4, 4.5, 2.5, 2.5, [7.5, 7, 4.5], 4, 0), C(7.5, 7.5, 4.5),
      B(3, 7, 4.5, 3, 3),
      B(-2, 7, 4.5, 5, 3), SAW([-2, 7.5, 2.5], [-2, 7.5, 6.5], 2.2, 0), C(-2, 7, 4.5),
      B(-7, 8, 2, 2.5, 2.5), C(-7, 8, 2),
      B(-7, 9, -3, 4, 4), K(-7, 9, -3), P(-7, 9, -2, 'double'),
      B(-7, 9, -11, 3, 8),
      SAW([-9, 9.5, -9], [-5, 9.5, -9], 2.1, 0),
      SAW([-9, 9.5, -13], [-5, 9.5, -13], 2.1, 3.1),
      C(-7, 9, -11),
      M(-3, 10, -15, 2.5, 2.5, [3, 12, -15], 4.8, 0), C(0, 12.2, -15),
      B(7, 12, -15, 3, 3), BB(7, 12, -15, 2.6, 1.1),
      B(7, 13, -20, 2.5, 2.5), C(7, 13, -20),
      B(7, 14, -26, 5, 5), F(7, 14, -27),
    ],
  },
  {
    name: 'Frostbite Ridge',
    sky: 0xd0f0ff,
    theme: { side: [0x546e7a, 0x37474f], top: [0xe1f5fe, 0xb3e5fc] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -6, 2, 2), C(0, 0, -6),
      B(-2.5, 1, -10, 2, 2),
      B(0, 2, -14, 2, 2), C(0, 2, -14),
      B(2.5, 2, -18, 2, 2),
      B(0, 2, -23, 4, 4), K(0, 2, -23), P(0, 2, -22, 'speed'),
      B(0, 2, -31.5, 3, 9),
      BB(-1.2, 2, -29, 2.2, 0.9, [1.2, 2, -29], 2.8),
      S(-1, 2, -31.5), S(1, 2, -31.5), C(0, 2, -31.5),
      BB(1.2, 2, -34, 2.2, 0.9, [-1.2, 2, -34], 2.8),
      M(0, 2, -39.5, 2.5, 2.5, [0, 2, -45.5], 4.6, 0), C(0, 3.2, -42.5),
      B(0, 2, -50.5, 4, 4), K(0, 2, -50.5), P(0, 2, -49.5, 'shield'),
      B(-4, 3, -53, 2, 2), C(-4, 3, -53),
      B(-8, 4, -56, 2, 2),
      B(-8, 4, -63, 3, 8),
      SAW([-10, 4.5, -61], [-6, 4.5, -61], 2.0, 0),
      BOMB(-8, 4, -63),
      SAW([-10, 4.5, -65], [-6, 4.5, -65], 2.0, 2.5),
      C(-8, 4, -63),
      B(-8, 5, -70.5, 2, 2), C(-8, 5, -70.5),
      B(-8, 5, -77, 5, 5), F(-8, 5, -78),
    ],
  },
  {
    name: 'Cloud Citadel',
    sky: 0xc5b4ff,
    theme: { side: [0x4a148c, 0x311b92], top: [0xfff59d, 0xffe082] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 3, 5), S(-1, 0, -7), S(0, 0, -7), S(1, 0, -7), C(0, 1.5, -7),
      M(0, 0, -13, 3, 3, [0, 3, -19], 5, 0), C(0, 2.8, -16),
      B(0, 3, -24.5, 4, 4), K(0, 3, -24.5), P(0, 3, -23.5, 'double'),
      B(4.5, 4, -27.5, 2, 2), C(4.5, 4, -27.5),
      B(9, 5, -31, 3, 7),
      SAW([6.5, 5.5, -29.5], [11.5, 5.5, -29.5], 2.0, 0),
      BB(9, 5, -32.5, 2.5, 1.0), C(9, 5, -31),
      B(9, 6, -38.5, 4, 4), K(9, 6, -38.5), P(9, 6, -37.5, 'shield'),
      M(5, 6, -42.5, 2.5, 2.5, [-1, 6, -42.5], 4.4, 0),
      SAW([2, 4, -42.5], [2, 8.5, -42.5], 2.6, 0, 'x'), C(2, 7.2, -42.5),
      B(-5, 6, -42.5, 3, 3), BOMB(-5, 6, -42.5),
      B(-5, 7, -49.5, 4, 7),
      BOMB(-6.2, 7, -48), BOMB(-3.8, 7, -51),
      S(-5, 7, -49.5), C(-5, 8.5, -49.5),
      B(-5, 8, -57, 4, 4), K(-5, 8, -57), P(-5, 8, -56, 'speed'),
      B(-5, 8, -66.5, 3, 11),
      SAW([-7.5, 8.5, -63], [-2.5, 8.5, -63], 1.9, 0),
      BB(-6.2, 8, -66.5, 2.2, 0.85, [-3.8, 8, -66.5], 2.6),
      SAW([-7.5, 8.5, -70], [-2.5, 8.5, -70], 1.9, 3.1),
      C(-5, 8, -65), C(-5, 8, -68),
      M(-5, 8, -75.5, 3, 3, [-5, 11, -81.5], 4.8, 0), C(-5, 11, -78.5),
      B(-5, 11, -88, 6, 6), S(-7, 11, -86), S(-3, 11, -86), F(-5, 11, -89),
    ],
  },
  {
    name: 'City of Bombs',
    sky: 0xcfd8dc,
    theme: { side: [0x455a64, 0x37474f], top: [0xffd54f, 0x90a4ae] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 4, 5), BOMB(-1, 0, -6.5), BOMB(1, 0, -8), C(0, 0, -7),
      B(0, 1, -13, 3, 3), BB(0, 1, -13, 2.8, 1.1),
      B(4.5, 1, -15, 4, 4), BOMB(3.5, 1, -14.5), BOMB(5.5, 1, -15.5), C(4.5, 1, -15),
      B(4.5, 2, -21, 4, 4), K(4.5, 2, -21), P(4.5, 2, -20, 'speed'),
      B(4.5, 2, -29.5, 4, 9),
      BB(3.2, 2, -27, 2.3, 0.9, [5.8, 2, -27], 2.8),
      BOMB(4.5, 2, -29.5), C(4.5, 2, -29.5),
      BB(5.8, 2, -32, 2.3, 0.9, [3.2, 2, -32], 2.8),
      B(0, 3, -35, 3, 3), BOMB(0.8, 3, -35), C(0, 3, -35),
      B(-4.5, 3, -35, 4, 4), K(-4.5, 3, -35), P(-4.5, 3, -34, 'shield'),
      B(-4.5, 3, -43.5, 4, 9),
      BOMB(-5.6, 3, -40.5), BOMB(-3.4, 3, -42.5),
      BB(-4.5, 3, -44.5, 2.6, 1.0),
      BOMB(-5.6, 3, -46.5), C(-4.5, 3, -43.5),
      M(-4.5, 3, -51.5, 3, 3, [-4.5, 4, -57.5], 4.6, 0), C(-4.5, 5, -54.5),
      B(-4.5, 4, -63, 4, 5), BB(-5.7, 4, -63, 2.2, 0.85, [-3.3, 4, -63], 2.5), BOMB(-4.5, 4, -64.5), C(-4.5, 4, -62),
      B(-4.5, 5, -70, 5, 5), BOMB(-6, 5, -69), BOMB(-3, 5, -69), F(-4.5, 5, -71),
    ],
  },
  {
    name: 'Neon Drift',
    sky: 0x1e2749,
    theme: { side: [0x311b92, 0x1a237e], top: [0x00e5ff, 0xff4081] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      M(0, 0, -5.5, 3, 3, [0, 0, -11.5], 4.2, 0), C(0, 1.2, -8.5),
      B(0, 0, -16.5, 3, 3), S(-1, 0, -16.5), S(1, 0, -16.5), C(0, 0, -16.5),
      M(0, 0, -21.5, 2.5, 2.5, [-6, 1, -21.5], 4.4, 0),
      B(-10, 1, -21.5, 4, 4), K(-10, 1, -21.5), P(-10, 1, -20.5, 'double'),
      B(-10, 2, -27.5, 2.5, 2.5), C(-10, 2, -27.5),
      M(-10, 2, -32.5, 3, 3, [-10, 2, -39.5], 4.6, 0),
      SAW([-12.5, 2.5, -36], [-7.5, 2.5, -36], 2.5, 0), C(-10, 3.3, -36),
      B(-10, 2, -44.5, 4, 4), K(-10, 2, -44.5),
      B(-5.5, 3, -47, 2.5, 2.5), C(-5.5, 3, -47),
      M(-1, 3, -47, 3, 3, [5, 5, -47], 4.8, 0), C(2, 5.2, -47),
      B(9.5, 5, -47, 3, 7),
      SAW([7, 5.5, -45.5], [12, 5.5, -45.5], 2.0, 0),
      SAW([7, 5.5, -48.5], [12, 5.5, -48.5], 2.0, 3.1),
      C(9.5, 5, -47),
      B(9.5, 6, -54.5, 2.5, 2.5), C(9.5, 6, -54.5),
      B(9.5, 6, -61, 5, 5), F(9.5, 6, -62),
    ],
  },
  {
    name: 'Bamboo Canopy',
    sky: 0xc8f7c5,
    theme: { side: [0x558b2f, 0x33691e], top: [0xaed581, 0x8bc34a] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 1, -5.5, 2, 2), C(0, 1, -5.5),
      B(3, 2, -8.5, 2, 2),
      B(0, 3, -11.5, 2, 2), C(0, 3, -11.5),
      B(-3, 4, -14.5, 2, 2),
      B(0, 4, -19, 4, 4), K(0, 4, -19), P(0, 4, -18, 'jump'),
      B(0, 5, -25.5, 3, 5), S(-1, 5, -25.5), S(0, 5, -25.5), S(1, 5, -25.5), C(0, 6.6, -25.5),
      M(0, 5, -31.5, 2.5, 2.5, [0, 8, -31.5], 4, 0), C(0, 8.6, -31.5),
      B(4, 8, -31.5, 2, 2),
      B(8, 9, -31.5, 2, 2), C(8, 9, -31.5),
      B(8, 9, -37, 4, 4), K(8, 9, -37),
      B(8, 9, -45, 3, 8),
      SAW([5.8, 9.5, -43], [10.2, 9.5, -43], 2.2, 0),
      SAW([5.8, 9.5, -47], [10.2, 9.5, -47], 2.2, 2.8),
      C(8, 9, -45),
      B(5, 10, -51.5, 2, 2), C(5, 10, -51.5),
      B(2, 11, -54.5, 2, 2),
      B(2, 11, -60, 5, 5), F(2, 11, -61),
    ],
  },
  {
    name: 'Iron Foundry',
    sky: 0xffccbc,
    theme: { side: [0x4e342e, 0x3e2723], top: [0xff8a65, 0xbf360c] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -8, 3, 7),
      SAW([-2.3, 0.5, -6.5], [2.3, 0.5, -6.5], 2.1, 0),
      SAW([-2.3, 0.5, -9.5], [2.3, 0.5, -9.5], 2.1, 3.1),
      C(0, 0, -8),
      B(0, 1, -15, 4, 4), BOMB(-1, 1, -15), C(1, 1, -15),
      B(0, 1, -21.5, 4, 4), K(0, 1, -21.5), P(0, 1, -20.5, 'shield'),
      B(0, 1, -31.5, 3, 12),
      SAW([-2.4, 1.5, -27.5], [2.4, 1.5, -27.5], 2.0, 0),
      SAW([-2.4, 1.5, -31.5], [2.4, 1.5, -31.5], 2.0, 2.0),
      SAW([-2.4, 1.5, -35.5], [2.4, 1.5, -35.5], 2.0, 4.0),
      C(0, 1, -29.5), C(0, 1, -33.5),
      SAW([0, -1, -39], [0, 3.5, -39], 2.3, 0, 'z'),
      B(0, 1, -41.5, 3, 3), C(0, 1, -41.5),
      B(-5, 2, -41.5, 4, 4), K(-5, 2, -41.5),
      B(-5, 2, -49.5, 4, 8),
      BOMB(-6, 2, -47), S(-5, 2, -49.5), S(-4, 2, -49.5), BOMB(-4, 2, -52), C(-6, 2, -49.5),
      M(-5, 2, -57, 3, 3, [-5, 4, -63], 4.6, 0), C(-5, 4.5, -60),
      B(-5, 4, -69, 5, 5), SAW([-7.2, 4.5, -68], [-2.8, 4.5, -68], 2.0, 0), F(-5, 4, -70),
    ],
  },
  {
    name: 'Crystal Cavern',
    sky: 0xe1bee7,
    theme: { side: [0x6a1b9a, 0x4a148c], top: [0xea80fc, 0xce93d8] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 3, 5), S(-1, 0, -6), S(1, 0, -6), S(0, 0, -8), C(0, 0, -6),
      B(4, 1, -11, 2.5, 2.5), C(4, 1, -11),
      B(4, 1, -17, 3, 5), BB(4, 1, -17, 2.5, 1.0), C(4, 1, -18.5),
      B(4, 2, -23, 4, 4), K(4, 2, -23), P(4, 2, -22, 'double'),
      M(0, 2, -26, 2.5, 2.5, [-5, 4, -26], 4.5, 0), C(-2.5, 4.2, -26),
      B(-9, 4, -26, 3, 3),
      B(-9, 4, -34, 3, 9),
      S(-10, 4, -31.5), S(-9, 4, -31.5), C(-8, 4, -31.5),
      S(-9, 4, -34), S(-8, 4, -34), C(-10, 4, -34),
      S(-10, 4, -36.5), S(-8, 4, -36.5), C(-9, 4, -36.5),
      B(-9, 5, -42, 4, 4), K(-9, 5, -42),
      B(-5, 6, -45, 2.5, 2.5), C(-5, 6, -45),
      B(-1, 7, -48, 2.5, 2.5), BB(-1, 7, -48, 2.6, 1.1),
      B(-1, 7, -54.5, 3, 6), SAW([-3.2, 7.5, -54.5], [1.2, 7.5, -54.5], 2.0, 0), C(-1, 7, -56),
      B(-1, 8, -61.5, 5, 5), F(-1, 8, -62.5),
    ],
  },
  {
    name: 'Desert Mirage',
    sky: 0xffe082,
    theme: { side: [0xd84315, 0xbf360c], top: [0xffca28, 0xffb300] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7, 3, 5), BB(-1, 0, -7, 2.2, 0.9, [1, 0, -7], 2.6), C(0, 0, -7),
      B(0, 1, -13, 3, 3), C(0, 1, -13),
      M(0, 1, -18, 3, 3, [0, 1, -24], 4.2, 0),
      SAW([-2.5, 1.5, -21], [2.5, 1.5, -21], 2.6, 0), C(0, 2.2, -21),
      B(0, 1, -29, 4, 4), K(0, 1, -29), P(0, 1, -28, 'speed'),
      B(0, 1, -38, 3, 10),
      S(-1, 1, -35), S(0, 1, -35), S(1, 1, -35), C(0, 2.5, -35),
      SAW([-2.3, 1.5, -38.5], [2.3, 1.5, -38.5], 2.0, 0),
      S(-1, 1, -41.5), S(1, 1, -41.5), C(0, 1, -41.5),
      B(5, 2, -42, 2.5, 2.5),
      B(10, 2, -42, 4, 4), K(10, 2, -42),
      B(10, 2, -50, 4, 8),
      BB(8.7, 2, -48, 2.2, 0.85, [11.3, 2, -48], 2.6),
      BB(11.3, 2, -52, 2.2, 0.85, [8.7, 2, -52], 2.6),
      C(10, 2, -50),
      SAW([10, 0, -55.3], [10, 4.5, -55.3], 2.2, 0, 'z'),
      B(10, 2, -58, 3, 3), C(10, 2, -58),
      B(10, 3, -64.5, 5, 5), F(10, 3, -65.5),
    ],
  },
  {
    name: 'Storm Front',
    sky: 0x90a4ae,
    theme: { side: [0x263238, 0x1c252b], top: [0x80d8ff, 0x40c4ff] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      M(0, 0, -5.5, 2.5, 2.5, [0, 2, -11.5], 4.5, 0), C(0, 2.2, -8.5),
      B(0, 2, -16.5, 3, 3), BOMB(0.8, 2, -16.5), C(0, 2, -16.5),
      M(-3.5, 2, -20.5, 2.5, 2.5, [-9.5, 2, -20.5], 4.2, 0),
      B(-13.5, 2, -20.5, 4, 4), K(-13.5, 2, -20.5), P(-13.5, 2, -19.5, 'double'),
      M(-13.5, 2, -26, 2.5, 2.5, [-13.5, 5, -32], 4.8, 0), C(-13.5, 5.2, -29),
      B(-13.5, 5, -37, 3, 3), S(-14.5, 5, -37), S(-12.5, 5, -37), C(-13.5, 5, -37),
      B(-9, 6, -39.5, 2.5, 2.5),
      B(-4.5, 6, -42, 4, 4), K(-4.5, 6, -42), P(-4.5, 6, -41, 'shield'),
      B(-4.5, 6, -50, 3, 8),
      SAW([-6.8, 6.5, -48], [-2.2, 6.5, -48], 1.9, 0),
      BOMB(-4.5, 6, -50),
      SAW([-6.8, 6.5, -52], [-2.2, 6.5, -52], 1.9, 3.1),
      C(-4.5, 6, -50),
      M(-4.5, 6, -57.5, 3, 3, [-4.5, 9, -63.5], 4.6, 0), C(-4.5, 9.2, -60.5),
      B(-4.5, 9, -69.5, 5, 5), BB(-4.5, 9, -68, 2.6, 1.0), F(-4.5, 9, -70.5),
    ],
  },
  {
    name: 'Candy Chaos',
    sky: 0xf8bbd0,
    theme: { side: [0xec407a, 0xab47bc], top: [0xfff59d, 0x80deea] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -5.5, 2, 2), C(0, 0, -5.5),
      B(-3, 1, -8.5, 2, 2),
      B(0, 2, -11.5, 2, 2), C(0, 2, -11.5),
      B(3, 2, -14.5, 2, 2),
      B(0, 2, -19, 4, 4), K(0, 2, -19), P(0, 2, -18, 'jump'),
      B(0, 2, -27.5, 3, 9),
      BB(0, 2, -25.5, 2.5, 0.9),
      S(-1, 2, -27.5), S(0, 2, -27.5), S(1, 2, -27.5), C(0, 3.6, -27.5),
      BB(0, 2, -29.5, 2.5, 0.9),
      B(-4.5, 3, -33, 2.5, 2.5), C(-4.5, 3, -33),
      B(-4.5, 3, -39, 4, 4), K(-4.5, 3, -39),
      B(-4.5, 3, -47, 3, 8),
      BB(-5.7, 3, -45, 2.1, 0.85, [-3.3, 3, -45], 2.5),
      BB(-3.3, 3, -49, 2.1, 0.85, [-5.7, 3, -49], 2.5),
      C(-4.5, 3, -47),
      M(-1, 4, -52, 2.5, 2.5, [4, 4, -52], 4.0, 0), C(1.5, 5.2, -52),
      B(8, 4, -52, 2.5, 2.5), S(8, 4, -52),
      B(8, 5, -58, 5, 5), F(8, 5, -59),
    ],
  },
  {
    name: 'Obsidian Core',
    sky: 0x37474f,
    theme: { side: [0x212121, 0x121212], top: [0xff5252, 0xff6e40] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5),
      B(0, 0, -7.5, 3, 6), S(-1, 0, -6.5), S(0, 0, -6.5), S(1, 0, -6.5), SAW([-2.3, 0.5, -9], [2.3, 0.5, -9], 2.0, 0), C(0, 1.5, -6.5),
      B(3.5, 1, -13.5, 2, 2), BOMB(3.5, 1, -13.5),
      B(7, 2, -16.5, 2, 2), C(7, 2, -16.5),
      B(7, 2, -22, 4, 4), K(7, 2, -22), P(7, 2, -21, 'shield'),
      B(7, 2, -31.5, 3, 11),
      SAW([4.6, 2.5, -28], [9.4, 2.5, -28], 1.85, 0),
      BB(5.8, 2, -31.5, 2.2, 0.85, [8.2, 2, -31.5], 2.4),
      SAW([4.6, 2.5, -35], [9.4, 2.5, -35], 1.85, 3.1),
      C(7, 2, -29.8), C(7, 2, -33.2),
      B(3, 3, -38.5, 2, 2),
      B(-1, 4, -41.5, 4, 4), K(-1, 4, -41.5),
      B(-1, 4, -49.5, 4, 8),
      BOMB(-2.2, 4, -47), BOMB(0.2, 4, -49.5), BOMB(-2.2, 4, -52),
      S(0.2, 4, -47), S(-2.2, 4, -49.5), C(-1, 4, -49.5),
      M(-1, 4, -57, 2.5, 2.5, [-1, 7, -63], 4.4, 0),
      SAW([-3.5, 6, -60], [1.5, 6, -60], 2.4, 0), C(-1, 7.2, -60),
      B(-1, 7, -69, 5, 5), BB(-2.2, 7, -68, 2.3, 0.9, [0.2, 7, -68], 2.5), F(-1, 7, -70),
    ],
  },
  {
    name: 'Apocalypse of Saws',
    sky: 0xff8a65,
    theme: { side: [0x263238, 0x1c252b], top: [0xffab40, 0xff7043] },
    start: [0, 0, 0],
    items: [
      B(0, 0, 0, 5, 5), P(-1.2, 0, -1, 'tiny'), P(1.2, 0, -1, 'tiny'),
      B(0, 0, -8, 3, 9),
      SAW([-2.4, 0.5, -5.5], [2.4, 0.5, -5.5], 2.0, 0),
      SAW([-2.4, 0.5, -8], [2.4, 0.5, -8], 2.0, 2.1),
      SAW([-2.4, 0.5, -10.5], [2.4, 0.5, -10.5], 2.0, 4.2),
      C(0, 0, -6.7), C(0, 0, -9.3),
      SAW([0, -2, -14.1], [0, 2.5, -14.1], 2.3, 0, 'z'),
      B(0, 1, -17, 4, 4), K(0, 1, -17), P(0, 1, -16, 'invincible'),
      B(0, 1, -26.5, 3, 11),
      SAW([-2.4, 1.5, -23], [2.4, 1.5, -23], 1.85, 0),
      SAW([-2.4, 1.5, -25.5], [2.4, 1.5, -25.5], 1.85, 1.5),
      SAW([-2.4, 1.5, -28], [2.4, 1.5, -28], 1.85, 3.0),
      SAW([-2.4, 1.5, -30.5], [2.4, 1.5, -30.5], 1.85, 4.5),
      C(0, 1, -24.2), C(0, 1, -29.2),
      M(0, 1, -35.5, 3, 3, [6, 3, -35.5], 4.6, 0),
      SAW([3, 1, -35.5], [3, 5.5, -35.5], 2.4, 0, 'x'), C(3, 3.8, -35.5),
      B(10, 3, -35.5, 4, 4), K(10, 3, -35.5), P(10, 3, -34.5, 'quad'),
      B(10, 3, -45.5, 3, 12),
      SAW([7.5, 3.5, -41.5], [12.5, 3.5, -41.5], 1.8, 0),
      SAW([10, 3.5, -43.5], [10, 3.5, -47.5], 2.6, 0),
      SAW([7.5, 3.5, -49.5], [12.5, 3.5, -49.5], 1.8, 3.1),
      C(8.8, 3, -45.5), C(11.2, 3, -45.5),
      M(10, 3, -55, 3, 3, [10, 6, -61], 4.6, 0),
      SAW([7.5, 5, -58], [12.5, 5, -58], 2.2, 0), C(10, 6.2, -58),
      B(10, 6, -67.5, 6, 6),
      SAW([7.2, 6.5, -65.5], [12.8, 6.5, -65.5], 1.9, 0),
      SAW([7.2, 6.5, -67.5], [12.8, 6.5, -67.5], 1.9, 3.1),
      F(10, 6, -69),
    ],
  },
];

// ---------- Deterministic generator for Levels 21-100 & guaranteed-completable Random Mode ----------
const PROC_THEMES = [
  { sky: 0x8fd3ff, side: [0x8d6e63, 0x795548], top: [0x7bd85b, 0x66c94a] },
  { sky: 0xffc8e0, side: [0x9575cd, 0x7e57c2], top: [0xf48fb1, 0xf06292] },
  { sky: 0xffe0a8, side: [0x6d4c41, 0x5d4037], top: [0xffb74d, 0xffa726] },
  { sky: 0xb8f0d8, side: [0x546e7a, 0x455a64], top: [0xe0e0e0, 0xbdbdbd] },
  { sky: 0x9fa8ff, side: [0x37474f, 0x263238], top: [0x4dd0e1, 0x26c6da] },
  { sky: 0x7ec8e3, side: [0x00695c, 0x004d40], top: [0x80cbc4, 0x4db6ac] },
  { sky: 0xffab91, side: [0x3e2723, 0x261612], top: [0xff7043, 0xf4511e] },
  { sky: 0xffe57f, side: [0x283593, 0x1a237e], top: [0xffd54f, 0xffca28] },
  { sky: 0xd0f0ff, side: [0x546e7a, 0x37474f], top: [0xe1f5fe, 0xb3e5fc] },
  { sky: 0xc5b4ff, side: [0x4a148c, 0x311b92], top: [0xfff59d, 0xffe082] },
  { sky: 0x1e2749, side: [0x311b92, 0x1a237e], top: [0x00e5ff, 0xff4081] },
  { sky: 0xc8f7c5, side: [0x558b2f, 0x33691e], top: [0xaed581, 0x8bc34a] },
  { sky: 0xe1bee7, side: [0x6a1b9a, 0x4a148c], top: [0xea80fc, 0xce93d8] },
  { sky: 0xffe082, side: [0xd84315, 0xbf360c], top: [0xffca28, 0xffb300] },
  { sky: 0x37474f, side: [0x212121, 0x121212], top: [0xff5252, 0xff6e40] },
];

const PROC_POWERS = ['double', 'quad', 'speed', 'jump', 'shield', 'invincible', 'tiny', 'giant', 'legs'];
const STACKABLE_POWERS = new Set(['tiny', 'giant', 'legs']);

function makeRng(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Builds a complete, mathematically jumpable level with guaranteed finish flag.
function buildProceduralLevel(rng, cfg) {
  const th = cfg.theme;
  const diff = Math.max(0, Math.min(1, cfg.diff));
  const segCount = cfg.segments || 14;
  const pool = cfg.pool || ['step', 'spikes', 'saw', 'moveZ', 'moveX', 'elevator', 'bomb', 'bbomb'];
  const favPowers = cfg.powers && cfg.powers.length ? cfg.powers : PROC_POWERS;

  const items = [B(0, 0, 0, 5, 5)];
  const c = { x: 0, y: 0, z: 0, w: 5, d: 5 };
  const rand = (a, b) => a + rng() * (b - a);
  const pick = arr => arr[Math.floor(rng() * arr.length)];

  // Optional starter power-up showcase on themed levels
  if (cfg.startPower) {
    items.push(P(-1.1, 0, -1.0, cfg.startPower));
    if (STACKABLE_POWERS.has(cfg.startPower)) items.push(P(1.1, 0, -1.0, cfg.startPower));
  }

  let checkEvery = Math.max(4, Math.floor(segCount / 3));
  let powerCooldown = cfg.startPower ? 2 : 0;

  for (let idx = 0; idx < segCount; idx++) {
    const frontZ = c.z - c.d / 2;

    // Periodic safe checkpoint island (with power-up, doubled when stackable!)
    if (idx > 0 && idx < segCount - 1 && idx % checkEvery === 0) {
      const w = 4, d = 4, gap = 1.9;
      const nx = Math.max(-7, Math.min(7, Math.round((c.x + Math.max(-2, Math.min(2, -c.x * 0.45))) * 2) / 2));
      const ny = c.y;
      const nz = frontZ - gap - d / 2;
      items.push(B(nx, ny, nz, w, d), K(nx, ny, nz));
      if (powerCooldown <= 0) {
        const pk = pick(favPowers);
        items.push(P(nx - 1.1, ny, nz - 0.9, pk));
        if (STACKABLE_POWERS.has(pk)) {
          items.push(P(nx + 1.1, ny, nz - 0.9, pk));
          if (rng() < 0.45) items.push(P(nx, ny, nz + 1.0, pk));
        }
        powerCooldown = 3;
      } else {
        powerCooldown--;
      }
      Object.assign(c, { x: nx, y: ny, z: nz, w, d });
      continue;
    }

    const kind = pick(pool);
    const pickDy = () => {
      const r = rng();
      if (c.y <= -1) return r < 0.65 ? 1 : 0;
      if (c.y >= 11) return r < 0.65 ? -1 : 0;
      if (r < 0.35) return 1;
      if (r < 0.58) return -1;
      return 0;
    };

    if (kind === 'step') {
      const dy = pickDy();
      const w = Math.round(rand(2.5 - diff * 0.4, 3.6 - diff * 0.4) * 2) / 2;
      const d = Math.round(rand(2.5 - diff * 0.4, 3.6 - diff * 0.4) * 2) / 2;
      const maxGap = dy > 0 ? 2.0 : 2.5;
      const gapZ = rand(1.35, 1.45 + (maxGap - 1.45) * (0.45 + 0.55 * diff));
      const drift = c.x > 6 ? -1 : (c.x < -6 ? 1 : (rng() < 0.5 ? -1 : 1));
      const maxLat = Math.min(2.4, (c.w + w) / 2 + 0.4);
      const dx = rng() < 0.65 ? drift * rand(0.7, maxLat) : 0;
      const nx = Math.max(-9, Math.min(9, Math.round((c.x + dx) * 2) / 2));
      const edgeX = Math.max(0, Math.abs(nx - c.x) - (c.w + w) / 2);
      const safeGapZ = Math.max(1.25, Math.min(gapZ, Math.sqrt(Math.max(1.56, maxGap * maxGap - edgeX * edgeX))));
      const ny = c.y + dy;
      const nz = frontZ - safeGapZ - d / 2;
      items.push(B(nx, ny, nz, w, d));
      if (rng() < 0.65) items.push(C(nx, ny + (rng() < 0.25 ? 1.2 : 0), nz));
      if (powerCooldown <= 0 && rng() < 0.22) {
        const pk = pick(favPowers);
        items.push(P(nx, ny, nz, pk));
        powerCooldown = 4;
      }
      Object.assign(c, { x: nx, y: ny, z: nz, w, d });
    } else if (kind === 'spikes') {
      const dy = c.y < 11 && rng() < 0.3 ? 1 : 0;
      const w = 3, d = rng() < 0.5 ? 6 : 8;
      const gap = dy > 0 ? 1.8 : 2.0;
      const nx = c.x, ny = c.y + dy, nz = frontZ - gap - d / 2;
      items.push(B(nx, ny, nz, w, d));
      if (d === 6) {
        items.push(S(nx - 1, ny, nz), S(nx, ny, nz), S(nx + 1, ny, nz), C(nx, ny + 1.5, nz));
      } else {
        const flip = rng() < 0.5 ? 1 : -1;
        items.push(S(nx - flip, ny, nz + 1.6), S(nx, ny, nz + 1.6), C(nx + flip, ny, nz + 1.6));
        items.push(S(nx + flip, ny, nz - 1.6), S(nx, ny, nz - 1.6), C(nx - flip, ny, nz - 1.6));
      }
      Object.assign(c, { x: nx, y: ny, z: nz, w, d });
    } else if (kind === 'saw') {
      const w = 3, d = diff > 0.35 && rng() < 0.55 ? 10 : 7;
      const gap = 1.95;
      const nx = c.x, ny = c.y, nz = frontZ - gap - d / 2;
      const period = Math.max(1.85, 2.75 - diff * 0.75);
      items.push(B(nx, ny, nz, w, d));
      if (d === 7) {
        items.push(SAW([nx - 2.3, ny + 0.5, nz], [nx + 2.3, ny + 0.5, nz], period, rng() * 6));
        items.push(C(nx, ny, nz + 1.8), C(nx, ny, nz - 1.8));
      } else {
        items.push(SAW([nx - 2.3, ny + 0.5, nz + 2.2], [nx + 2.3, ny + 0.5, nz + 2.2], period, 0));
        items.push(SAW([nx - 2.3, ny + 0.5, nz - 2.2], [nx + 2.3, ny + 0.5, nz - 2.2], period, Math.PI));
        items.push(C(nx, ny, nz));
      }
      Object.assign(c, { x: nx, y: ny, z: nz, w, d });
    } else if (kind === 'moveZ') {
      const w = 3, d = 3, gap = 1.8;
      const span = Math.round(rand(4.5, 6.5) * 2) / 2;
      const nx = c.x, ny = c.y;
      const zA = frontZ - gap - d / 2;
      const zB = zA - span;
      const period = Math.max(3.4, 4.8 - diff * 0.9);
      items.push(M(nx, ny, zA, w, d, [nx, ny, zB], period, rng() * Math.PI * 2));
      items.push(C(nx, ny + 1.2, (zA + zB) / 2));
      Object.assign(c, { x: nx, y: ny, z: zB, w, d });
    } else if (kind === 'moveX') {
      const w = 3, d = 3, gap = 1.8;
      const dir = c.x > 2 ? -1 : (c.x < -2 ? 1 : (rng() < 0.5 ? -1 : 1));
      const span = Math.round(rand(4, 5.5) * 2) / 2;
      const xA = c.x, xB = c.x + dir * span;
      const ny = c.y, nz = frontZ - gap - d / 2;
      const period = Math.max(3.4, 4.6 - diff * 0.8);
      items.push(M(xA, ny, nz, w, d, [xB, ny, nz], period, rng() * Math.PI * 2));
      items.push(C((xA + xB) / 2, ny + 1.2, nz));
      Object.assign(c, { x: xB, y: ny, z: nz, w, d });
    } else if (kind === 'elevator') {
      const w = 3, d = 3, gap = 1.8;
      const rise = c.y > 9 ? -2 : (rng() < 0.5 ? 2 : 3);
      const nx = c.x, ny = c.y + rise;
      const zA = frontZ - gap - d / 2;
      const zB = zA - 4.5;
      const period = Math.max(3.8, 5.0 - diff * 0.7);
      items.push(M(nx, c.y, zA, w, d, [nx, ny, zB], period, 0));
      items.push(C(nx, Math.max(c.y, ny) + 0.8, (zA + zB) / 2));
      Object.assign(c, { x: nx, y: ny, z: zB, w, d });
    } else if (kind === 'bomb') {
      const w = 4, d = 6, gap = 1.95;
      const nx = c.x, ny = c.y, nz = frontZ - gap - d / 2;
      const side = rng() < 0.5 ? -1 : 1;
      items.push(B(nx, ny, nz, w, d));
      items.push(BOMB(nx + side * 1.1, ny, nz + 0.8));
      if (diff > 0.35) items.push(BOMB(nx - side * 1.1, ny, nz - 1.3));
      items.push(C(nx, ny, nz));
      Object.assign(c, { x: nx, y: ny, z: nz, w, d });
    } else if (kind === 'bbomb') {
      const w = 3.5, d = 6, gap = 1.95;
      const nx = c.x, ny = c.y, nz = frontZ - gap - d / 2;
      items.push(B(nx, ny, nz, w, d));
      if (diff > 0.4 && rng() < 0.5) {
        items.push(BB(nx - 1.1, ny, nz, 2.3, 0.9, [nx + 1.1, ny, nz], 2.8));
      } else {
        items.push(BB(nx, ny, nz, 2.7, Math.max(0.85, 1.25 - diff * 0.28)));
      }
      items.push(C(nx, ny, nz - 1.8));
      Object.assign(c, { x: nx, y: ny, z: nz, w, d });
    }
    if (powerCooldown > 0) powerCooldown--;
  }

  // Guaranteed jumpable Finish Platform
  const fz = c.z - c.d / 2 - 1.9 - 2.5;
  items.push(B(c.x, c.y, fz, 5, 5), F(c.x, c.y, fz - 0.8));

  return { name: cfg.name, sky: th.sky, theme: { side: th.side, top: th.top }, start: [0, 0, 0], items };
}

// 80 uniquely named, curated levels (Levels 21 through 100 -> 100 total!)
const EXTRA_LEVEL_SPECS = [
  ['Shrink Ray Alley',      ['step', 'spikes', 'saw', 'bbomb'],            ['tiny', 'speed'],       'tiny'],
  ['Titan Causeway',        ['step', 'bomb', 'spikes', 'moveZ'],           ['giant', 'shield'],     'giant'],
  ['Stilt Walker Valley',   ['step', 'spikes', 'saw', 'elevator'],         ['legs', 'jump'],        'legs'],
  ['Quad Leap Canyon',      ['step', 'moveZ', 'moveX', 'elevator'],        ['quad', 'double'],      'quad'],
  ['Starlight Rush',        ['saw', 'spikes', 'bomb', 'bbomb'],            ['invincible', 'speed'], 'invincible'],
  ['Pendulum Ridge',        ['saw', 'moveX', 'step', 'saw'],               ['double', 'shield']],
  ['Blast Furnace',         ['bomb', 'bbomb', 'spikes', 'step'],           ['invincible', 'shield']],
  ['Ant Kingdom',           ['step', 'saw', 'spikes', 'bbomb'],            ['tiny', 'quad'],        'tiny'],
  ['Colossus Steps',        ['step', 'elevator', 'bomb', 'spikes'],        ['giant', 'legs'],       'giant'],
  ['Giraffe Crossing',      ['step', 'moveZ', 'spikes', 'saw'],            ['legs', 'speed'],       'legs'],
  ['Blade Runner',          ['saw', 'saw', 'step', 'moveZ'],               ['speed', 'invincible']],
  ['Powder Keg Pier',       ['bomb', 'bomb', 'bbomb', 'moveX'],            ['shield', 'quad']],
  ['Glacier Hop',           ['step', 'step', 'moveZ', 'bbomb'],            ['jump', 'legs']],
  ['Saffron Spire',         ['elevator', 'step', 'saw', 'spikes'],         ['quad', 'jump']],
  ['Micro Maze',            ['spikes', 'saw', 'step', 'bbomb'],            ['tiny', 'invincible'],  'tiny'],
  ['Bouncing Boulevard',    ['bbomb', 'bbomb', 'step', 'moveX'],           ['shield', 'double']],
  ['Mega Stride',           ['step', 'spikes', 'elevator', 'saw'],         ['legs', 'giant'],       'legs'],
  ['Skyrail Express',       ['moveZ', 'moveX', 'elevator', 'step'],        ['quad', 'speed']],
  ['Crimson Sawpit',        ['saw', 'saw', 'spikes', 'bomb'],              ['invincible', 'shield']],
  ['Cloudhopper Plaza',     ['step', 'moveZ', 'bbomb', 'spikes'],          ['quad', 'tiny'],        'quad'],
  ['Emerald Cliff',         ['step', 'elevator', 'saw', 'step'],           ['jump', 'legs']],
  ['Nitro Alley',           ['bomb', 'bbomb', 'saw', 'step'],              ['speed', 'invincible']],
  ['Pebble Promenade',      ['step', 'step', 'spikes', 'moveX'],           ['tiny', 'double'],      'tiny'],
  ['Goliath Bridge',        ['moveZ', 'bomb', 'saw', 'step'],              ['giant', 'invincible'], 'giant'],
  ['Flamingo Flats',        ['step', 'bbomb', 'spikes', 'moveZ'],          ['legs', 'quad'],        'legs'],
  ['Turbine Terrace',       ['saw', 'moveX', 'saw', 'elevator'],           ['shield', 'speed']],
  ['Cinder Blocks',         ['bomb', 'spikes', 'bomb', 'step'],            ['invincible', 'jump']],
  ['Nebula Crossing',       ['moveZ', 'elevator', 'moveX', 'saw'],         ['quad', 'double']],
  ['Pocket Parkour',        ['step', 'spikes', 'bbomb', 'saw'],            ['tiny', 'legs'],        'tiny'],
  ['Golden Gauntlet',       ['saw', 'bomb', 'bbomb', 'spikes'],            ['invincible', 'quad'],  'invincible'],
  ['Sapphire Steps',        ['step', 'elevator', 'moveZ', 'spikes'],       ['double', 'jump']],
  ['Detonation Dock',       ['bomb', 'bbomb', 'bomb', 'moveX'],            ['shield', 'speed']],
  ['Tall Timber Trail',     ['step', 'saw', 'elevator', 'spikes'],         ['legs', 'jump'],        'legs'],
  ['Razor Highway',         ['saw', 'saw', 'moveZ', 'spikes'],             ['speed', 'invincible']],
  ['Jumbo Junction',        ['step', 'bomb', 'bbomb', 'moveX'],            ['giant', 'quad'],       'giant'],
  ['Prism Passage',         ['moveX', 'spikes', 'saw', 'elevator'],        ['quad', 'shield']],
  ['Firecracker Falls',     ['bbomb', 'bomb', 'step', 'bbomb'],            ['invincible', 'tiny']],
  ['Mint Meadow',           ['step', 'step', 'moveZ', 'saw'],              ['legs', 'speed']],
  ['Tornado Towers',        ['elevator', 'saw', 'moveX', 'bbomb'],         ['quad', 'jump']],
  ['Sunburst Summit',       ['step', 'spikes', 'saw', 'bomb'],             ['invincible', 'giant'], 'invincible'],
  ['Velvet Void',           ['moveZ', 'moveX', 'step', 'saw'],             ['double', 'tiny']],
  ['Minefield Heights',     ['bomb', 'bomb', 'spikes', 'bbomb'],           ['shield', 'invincible']],
  ['Stretch Skyline',       ['step', 'elevator', 'spikes', 'moveZ'],       ['legs', 'quad'],        'legs'],
  ['Buzzsaw Basin',         ['saw', 'saw', 'bbomb', 'step'],               ['tiny', 'shield'],      'tiny'],
  ['Behemoth Bastion',      ['bomb', 'saw', 'step', 'elevator'],           ['giant', 'invincible'], 'giant'],
  ['Comet Cascade',         ['moveZ', 'elevator', 'saw', 'bbomb'],         ['quad', 'speed'],       'quad'],
  ['Cobalt Corridor',       ['spikes', 'saw', 'spikes', 'bomb'],           ['shield', 'jump']],
  ['Sparkplug Run',         ['bbomb', 'bomb', 'moveX', 'saw'],             ['speed', 'invincible']],
  ['Lilliput Ledges',       ['step', 'spikes', 'saw', 'moveZ'],            ['tiny', 'quad'],        'tiny'],
  ['Stratosphere Ascent',   ['elevator', 'step', 'elevator', 'saw'],       ['legs', 'quad'],        'legs'],
  ['Molten Mill',           ['saw', 'bomb', 'saw', 'bbomb'],               ['invincible', 'shield']],
  ['Bubblegum Bridges',     ['moveX', 'moveZ', 'bbomb', 'step'],           ['jump', 'giant']],
  ['Starfall Spire',        ['elevator', 'spikes', 'saw', 'bomb'],         ['invincible', 'quad'],  'invincible'],
  ['Bramble Bounce',        ['spikes', 'bbomb', 'spikes', 'step'],         ['legs', 'shield']],
  ['Clockwork Chaos',       ['saw', 'moveX', 'saw', 'moveZ'],              ['quad', 'tiny']],
  ['Thunderhead Trail',     ['elevator', 'bomb', 'bbomb', 'saw'],          ['shield', 'invincible']],
  ['Bonsai Cliffs',         ['step', 'step', 'saw', 'spikes'],             ['tiny', 'legs'],        'tiny'],
  ['Titans Playground',     ['bomb', 'bbomb', 'spikes', 'elevator'],       ['giant', 'legs'],       'giant'],
  ['Hyperspace Hop',        ['moveZ', 'moveX', 'elevator', 'saw'],         ['quad', 'speed'],       'quad'],
  ['Magma Marathon',        ['saw', 'bomb', 'spikes', 'bbomb'],            ['invincible', 'shield']],
  ['Opal Overpass',         ['moveX', 'step', 'saw', 'spikes'],            ['double', 'legs']],
  ['Boomerang Bluffs',      ['bbomb', 'moveZ', 'bbomb', 'saw'],            ['quad', 'shield']],
  ['Pinpoint Peaks',        ['step', 'spikes', 'step', 'saw'],             ['tiny', 'jump'],        'tiny'],
  ['Steel Skyway',          ['saw', 'elevator', 'bomb', 'saw'],            ['invincible', 'speed']],
  ['Longshot Lagoon',       ['step', 'moveZ', 'bbomb', 'elevator'],        ['legs', 'quad'],        'legs'],
  ['Pyro Promenade',        ['bomb', 'bbomb', 'bomb', 'saw'],              ['invincible', 'giant']],
  ['Aurora Arches',         ['elevator', 'moveX', 'saw', 'spikes'],        ['quad', 'shield']],
  ['Sawblade Symphony',     ['saw', 'saw', 'saw', 'moveZ'],                ['invincible', 'tiny'],  'invincible'],
  ['Granite Giants',        ['step', 'bomb', 'elevator', 'spikes'],        ['giant', 'quad'],       'giant'],
  ['Zephyr Zigzag',         ['step', 'moveX', 'step', 'bbomb'],            ['speed', 'legs']],
  ['Vortex Viaduct',        ['moveZ', 'saw', 'moveX', 'bomb'],             ['quad', 'invincible']],
  ['Cinder Spire',          ['elevator', 'bomb', 'saw', 'spikes'],         ['shield', 'legs']],
  ['Nano Nebula',           ['step', 'saw', 'bbomb', 'spikes'],            ['tiny', 'invincible'],  'tiny'],
  ['Skybreaker Steps',      ['elevator', 'moveZ', 'saw', 'bbomb'],         ['quad', 'jump'],        'quad'],
  ['Chaos Citadel',         ['saw', 'bomb', 'bbomb', 'spikes', 'moveX'],   ['invincible', 'shield']],
  ['Stilt Summit',          ['elevator', 'spikes', 'saw', 'step'],         ['legs', 'speed'],       'legs'],
  ['Colossus Crown',        ['bomb', 'saw', 'elevator', 'bbomb'],          ['giant', 'invincible'], 'giant'],
  ['Astral Gauntlet',       ['saw', 'moveZ', 'bbomb', 'spikes', 'bomb'],   ['quad', 'invincible']],
  ['Apex of No Floor',      ['saw', 'bomb', 'bbomb', 'elevator', 'moveX'], ['invincible', 'quad', 'legs']],
  ['The Final Horizon',     ['step', 'saw', 'bomb', 'bbomb', 'elevator', 'moveZ', 'spikes'], PROC_POWERS, 'quad'],
];

EXTRA_LEVEL_SPECS.forEach((spec, idx) => {
  const num = 21 + idx; // 21..100
  const rng = makeRng(num * 2654435761 + 1337);
  const diff = Math.min(1, 0.25 + (idx / EXTRA_LEVEL_SPECS.length) * 0.75);
  const segments = 12 + Math.floor((idx / EXTRA_LEVEL_SPECS.length) * 6) + (num === 100 ? 4 : 0);
  LEVELS.push(buildProceduralLevel(rng, {
    name: spec[0],
    theme: PROC_THEMES[(num * 3 + idx) % PROC_THEMES.length],
    diff,
    segments,
    pool: spec[1],
    powers: spec[2],
    startPower: spec[3] || null,
  }));
});

const RANDOM_ADJ = ['Wild', 'Chaos', 'Sky', 'Turbo', 'Neon', 'Cosmic', 'Hyper', 'Lucky', 'Crystal', 'Storm', 'Mega', 'Solar'];
const RANDOM_NOUN = ['Run', 'Gauntlet', 'Leap', 'Spire', 'Crossing', 'Drift', 'Citadel', 'Maze', 'Bridge', 'Drop', 'Course', 'Quest'];

function generateRandomLevel(seed = null) {
  const s = seed !== null ? seed : ((Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0);
  const rng = makeRng(s);
  const name = `${RANDOM_ADJ[Math.floor(rng() * RANDOM_ADJ.length)]} ${RANDOM_NOUN[Math.floor(rng() * RANDOM_NOUN.length)]}`;
  const theme = PROC_THEMES[Math.floor(rng() * PROC_THEMES.length)];
  const diff = 0.25 + rng() * 0.65;
  const segments = 12 + Math.floor(rng() * 7);
  const startPower = rng() < 0.7 ? PROC_POWERS[Math.floor(rng() * PROC_POWERS.length)] : null;
  return buildProceduralLevel(rng, { name, theme, diff, segments, powers: PROC_POWERS, startPower });
}
