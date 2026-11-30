// ============================================================
//  أرقام البلاطات + معنى كل حرف في الخريطة
// ============================================================

// لازم يكون نفس المفتاح اللي حمّلتوا فيه الصورة في preload:
// this.load.spritesheet('tiles', 'assets/....png', { frameWidth: 16, frameHeight: 16 })
export const SHEET_KEY = 'tiles';

// السور البرتقالي (من شغلك) — يُستخدم لحدود الخريطة
export const FENCE = {
  tl: 105, t: 130, tr: 107,
  l: 117,          r: 119,
  bl: 129, b: 130, br: 131,
};

// المباني 6x2 (من شغلك) — تتكرر لتعبّي مساحة المبنى
export const RED   = [[36, 37, 38, 39, 40, 41], [48, 49, 50, 51, 52, 53]];
export const BROWN = [[42, 43, 44, 45, 46, 47], [54, 55, 56, 57, 58, 59]];

export const FRAMES = {
  tree: 68,       // رأس الشجرة الخضراء
  treeTrunk: 80,  // أسفل الشجرة الخضراء
  bush: 71,       // نبتة خضراء في حوض (تعبّي الفراغ جنب المباني)
  barrier: 130,   // حاجز الإنشاءات (سور برتقالي)
  box: 69,        // مركز الطرود
  robot: 121,     // ساعي البريد = الروبوت التجريبي
  car: 122,       // السيارة البيضاء (122 + 123 جنب بعض)
  truck: 124,     // الشاحنة (124 + 125)
};

// ألوان الأرض (نفس ألوانك)
export const COLORS = {
  road: 0x3f4654,
  grass: 0x5d7a4a,
  sidewalk: 0xb9b3a8,
  line: 0xf3f4f6,
};

export const LEGEND = {
  '.': { ground: 'road' },
  '-': { ground: 'sidewalk' },
  'g': { ground: 'grass' },
  '#': { ground: 'sidewalk', solid: 'brown' },
  'R': { ground: 'sidewalk', solid: 'red' },
  'T': { ground: 'grass',    solid: 'tree' },
  'f': { ground: 'sidewalk', solid: 'fence' },
  '@': { obj: 'robotStart' },
  'D': { obj: 'depot' },
  'b': { obj: 'battery' },
  '$': { obj: 'coin' },
  'w': { obj: 'puddle' },
  'c': { obj: 'cone' },
  'x': { obj: 'barrier' },
  '*': { obj: 'center' },
  '>': { obj: 'car', dir: 'right' },
  '<': { obj: 'car', dir: 'left' },
  '^': { obj: 'car', dir: 'up' },
  'v': { obj: 'car', dir: 'down' },
};
for (let i = 1; i <= 9; i++) LEGEND[String(i)] = { obj: 'destination', id: String(i) };

export const WALKABLE_GROUND = ['.', '-', 'g'];
export const BLOCKING = ['#', 'R', 'T', 'f', 'x', 'c'];

export const DEST_COLORS = {
  red: 0xff5a5a, blue: 0x4aa3ff, green: 0x5fdc6a, yellow: 0xffd23f,
  purple: 0xb07cff, orange: 0xff9a3c, cyan: 0x3fe0e0, pink: 0xff7ac8, white: 0xffffff,
};
