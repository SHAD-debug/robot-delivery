
// ============================================================
//  خرائط المراحل الخمس
//  كل سطر = صف بلاطات، وكل حرف = بلاطة (شوف LEGEND في tiles.js)
//  كل الصفوف لازم نفس الطول. أي تعديل -> افتح Console وشوف رسائل التحقق.
// ============================================================
import { LEGEND, BLOCKING } from './tiles.js';

export const LEVELS = [
  {
    name: 'المرحلة 1: بداية التوصيل',
    rules: { time: 90, battery: 100, batteryDrainPerSec: 1, matchByColor: false, carSpeed: 0 },
    // الوجهات: الرقم في الخريطة -> نوعها ولونها (اللون يُستخدم لمطابقة الطرد من المرحلة 3)
    destinations: {
      '1': { type: 'house', color: 'red' },
      '2': { type: 'house', color: 'blue' },
    },
    map: [
      '##############################',
      '#-------------..-------------#',
      '#-TgggTgggTgg-..-gTgggTgggTg-#',
      '#-g#########g-..-TRRRRRRRRRg-#',
      '#-g#########T-..-gRRRRRRRRRg-#',
      '#-g#########g-..-gRRRRRRRRRT-#',
      '#-T#########g-..-gRRRRRRRRRg-#',
      '#-gggTgggTggg-..-TgggTgggTgg-#',
      '#------D------..------1------#',
      '#.............@.......b......#',
      '#....b.......................#',
      '#-------------..------2------#',
      '#-ggTgggTgggT-..-gggTgggTggg-#',
      '#-gRRRRRRRRRg-..-g#########T-#',
      '#-TRRRRRRRRRg-..-g#########g-#',
      '#-gRRRRRRRRRg-..-T#########g-#',
      '#-gRRRRRRRRRT-.b-g#########g-#',
      '#-gTgggTgggTg-..-ggTgggTgggT-#',
      '#-------------..-------------#',
      '##############################',
    ],
  },
  {
    name: 'المرحلة 2: التوسع في المدينة',
    rules: { time: 80, battery: 100, batteryDrainPerSec: 1.2, puddleBatteryCost: 10, matchByColor: false, carSpeed: 0 },
    // الوجهات: الرقم في الخريطة -> نوعها ولونها (اللون يُستخدم لمطابقة الطرد من المرحلة 3)
    destinations: {
      '1': { type: 'house', color: 'red' },
      '2': { type: 'house', color: 'blue' },
      '3': { type: 'house', color: 'green' },
      '4': { type: 'house', color: 'yellow' },
    },
    map: [
      '########################################',
      '#-----------..------------..-----------#',
      '#-TgggTgggT-..-gggTgggTgg-..-gTgggTggg-#',
      '#-g#######g-..-gRRRRRRRRg-..-T#######T-#',
      '#-g#######g-..-gRRRRRRRRT-.c-g#######g-#',
      '#-gTgggTggg-..-TgggTgggTg-..-ggTgggTgg-#',
      '#-----D-----..------1-----..-----------#',
      '#...........@.......c............w.....#',
      '#..b..w............................c...#',
      '#-----------..------------..-----------#',
      '#-TgggTgggT-..-gggTgggTgg-.w-gTgggTggg-#',
      '#-gRRRRRRRg-..-g########g-..-TRRRRRRRT-#',
      '#-gRRRRRRRg-c.-g########T-..2gRRRRRRRg-#',
      '#-gTgggTggg-..-TgggTgggTg-..-ggTgggTgg-#',
      '#-----------..--3---------..-----------#',
      '#.....c................................#',
      '#..................w..........w.....b..#',
      '#-----------..------------..-----4-----#',
      '#-TgggTgggT-..-gggTgggTgg-..-gTgggTggg-#',
      '#-g#######g-.w-gRRRRRRRRg-..-T#######T-#',
      '#-g#######g-..-gRRRRRRRRT-b.-g#######g-#',
      '#-gTgggTggg-..-TgggTgggTg-..-ggTgggTgg-#',
      '#-----------..------------..-----------#',
      '########################################',
    ],
  },
  {
    name: 'المرحلة 3: المنطقة التجارية',
    rules: { time: 100, battery: 100, batteryDrainPerSec: 1.2, puddleBatteryCost: 10, matchByColor: true, coinPoints: 10, carSpeed: 70 },
    // الوجهات: الرقم في الخريطة -> نوعها ولونها (اللون يُستخدم لمطابقة الطرد من المرحلة 3)
    destinations: {
      '1': { type: 'house', color: 'red' },
      '2': { type: 'house', color: 'blue' },
      '3': { type: 'house', color: 'green' },
      '4': { type: 'shop', color: 'yellow' },
      '5': { type: 'shop', color: 'purple' },
      '6': { type: 'shop', color: 'orange' },
    },
    map: [
      '########################################',
      '#-----------..------------.v-----------#',
      '#-TgggTgggT-..-gggTgggTgg-..-gTgggTggg-#',
      '#-g#######g-.$-gRRRRRRRRg-..-T#######T-#',
      '#-g#######g-..-gRRRRRRRRT-..-g#######g-#',
      '#-gTgggTggg-..-TgggTgggTg-..-ggTgggTgg-#',
      '#-----1-----..------4-----..-----2-----#',
      '#@...$.............w..........$........#',
      '#>...............$...............b.....#',
      '#-----------..------------..-----------#',
      '#-TgggTgggT-..-gggTgggTgg-..-gTgggTggg-#',
      '#-gRRRRRRRg-..-g########g-.$-TRRRRRRRT-#',
      '#-gRRRRRRRgD..-g########T-..5gRRRRRRRg-#',
      '#-gTgggTggg-..-TgggTgggTg-..-ggTgggTgg-#',
      '#-----------..------------..-----------#',
      '#...................$.................<#',
      '#.......b.........................$....#',
      '#------3----..------6-----..-----------#',
      '#-TgggTgggT-..-gggTgggTgg-..-gTgggTggg-#',
      '#-g#######g-.w-gRRRRRRRRg-$.-T#######T-#',
      '#-g#######g-..-gRRRRRRRRT-..-g#######g-#',
      '#-gTgggTggg-..-TgggTgggTg-..-ggTgggTgg-#',
      '#-----------^.------------..-----------#',
      '########################################',
    ],
  },
  {
    name: 'المرحلة 4: منطقة الإنشاءات',
    rules: { time: 120, battery: 100, batteryDrainPerSec: 1.4, puddleBatteryCost: 10, matchByColor: true, carSpeed: 0 },
    // الوجهات: الرقم في الخريطة -> نوعها ولونها (اللون يُستخدم لمطابقة الطرد من المرحلة 3)
    destinations: {
      '1': { type: 'house', color: 'red' },
      '2': { type: 'shop', color: 'blue' },
      '3': { type: 'house', color: 'green' },
      '4': { type: 'house', color: 'yellow' },
      '5': { type: 'shop', color: 'purple' },
      '6': { type: 'house', color: 'orange' },
    },
    map: [
      '############################################',
      '#-------------..-------------..------------#',
      '#-TgggTgggTgg-..-gTgggTgggTxxxxxxgTgggTggg-#',
      '#-g#########g-..-TRRRRRRRRRg-..-g########T-#',
      '#-g#########T-..-gRRRRRRRRRg-..2T########g-#',
      '#-g#########g-..-gRRRRRRRRRT-..-g########g-#',
      '#-TgggTgggTgg-..-gTgggTggxTg-..-ggTgggTggg-#',
      '#------D------..------1--x---..------------#',
      '#@.......................x.........c.......#',
      '#.......c................x..............w..#',
      '#-------------..---------x---..-----3------#',
      '#-gggTgggTggg-..-TgggTgggxgg-..-gTgggTgggT-#',
      '#-gRRRRRRRRRT-..-g#########g-..-TRRRRRRRRg-#',
      '#-gRRRRRRRRRxxxxxx#########T-..-gRRRRRRRRg-#',
      '#-TRRRRRRRRRg-..-g#########g-..-gRRRRRRRRg-#',
      '#-gRRRRRRRRRg-..-T#########g-..-gRRRRRRRRT-#',
      '#-ggTgggTgggT-..-gggTgggTggg-..-TggxTgggTg-#',
      '#-------------..-------------..----x-------#',
      '#.........w........................x.......#',
      '#...................c..............x.......#',
      '#-------4-----..-------------..----x-6-----#',
      '#-gTgggTgggTg-..-ggTgggTgggT-..-gggxgggTgg-#',
      '#-T#########g-.b-gRRRRRRRRRg-..-g########g-#',
      '#-g#########g-..-TRRRRRRRRRg5..-g########T-#',
      '#-g#########T-..-gRRRRRRRRRg-..-T########g-#',
      '#-gTgggTgggTg-..-ggTgggTgggT-..-gggTgggTgg-#',
      '#-------------..-------------..------------#',
      '############################################',
    ],
  },
  {
    name: 'المرحلة 5: المهمة النهائية',
    rules: { time: 150, battery: 100, batteryDrainPerSec: 1.5, puddleBatteryCost: 12, matchByColor: true, coinPoints: 10, carSpeed: 90, needCenter: true },
    // الوجهات: الرقم في الخريطة -> نوعها ولونها (اللون يُستخدم لمطابقة الطرد من المرحلة 3)
    destinations: {
      '1': { type: 'house', color: 'red' },
      '2': { type: 'shop', color: 'blue' },
      '3': { type: 'house', color: 'green' },
      '4': { type: 'shop', color: 'yellow' },
      '5': { type: 'shop', color: 'purple' },
      '6': { type: 'house', color: 'orange' },
      '7': { type: 'house', color: 'cyan' },
      '8': { type: 'shop', color: 'pink' },
    },
    map: [
      '################################################',
      '#--------------..--------------v.--------------#',
      '#-TgggTgggTggg-..-TgggTgggTggg-..-TgggTgggTggg-#',
      '#-g##########T-..-gRRRRRRRRRRT-$.-g##########T-#',
      '#-g##########xxxxxxRRRRRRRRRRg-..8g##########g-#',
      '#-g##########g-..-gRRRRRRRRRRg-..-g##########g-#',
      '#-TgggTgggTggg-..-TgggTgggTggg-..-TgggTgggTggg-#',
      '#-------D------..-------1------..-------2------#',
      '#@....$.............w...c...................w..#',
      '#>........w.............................c.....b#',
      '#--------------..--------------..--------------#',
      '#-gggTgggTgggT-..-gTggTggTggTg-..-gggTgggTgggT-#',
      '#-gRRRRRRRRRRg-..-Tggggggggggg-..-gRRRRRRRRRRg-#',
      '#-gRRRRRRRRRRg-..-gggggggggggT-..-gRRRRRRRRRRg-#',
      '#-TRRRRRRRRRRg3..-gggggg*ggggg-.w4TRRRRRRRRRRg-#',
      '#-gRRRRRRRRRRT-..-Tggggggggggg-..-gRRRRRRRRRRT-#',
      '#-gRRRRRRRRRRg-..-gggggggggggT-..-gRRRRRRRRRRg-#',
      '#-gTgggTgggTgg-..-gTggTggTggTg-..-gTgggTggxTgg-#',
      '#--------------..--------------..---------x----#',
      '#.b.....c...............$.................x...<#',
      '#>.........................w..........$...x....#',
      '#-------5------..-------6------..-------7-x----#',
      '#-TgggTgggTggg-..-TgggTgggTggg-..-TgggTgggxggg-#',
      '#-g##########T-..-gRRRRRRRRRRT-..-g##########T-#',
      '#-g##########g-..-gRRRRRRRRRRxxxxxx##########g-#',
      '#-g##########g-$.-gRRRRRRRRRRg-..-g##########g-#',
      '#-T##########g-..-TRRRRRRRRRRg-..-T##########g-#',
      '#-gggTgggTgggT-..-gggTgggTgggT-..-gggTgggTgggT-#',
      '#--------------.^--------------..--------------#',
      '################################################',
    ],
  },
];

// ------------------------------------------------------------
//  تحقق تلقائي من الخريطة (يطبع تحذيرات في Console)
// ------------------------------------------------------------
export function validateLevel(level, index) {
  const errors = [];
  const rows = level.map;
  const W = rows[0].length;
  rows.forEach((r, y) => { if (r.length !== W) errors.push(`الصف ${y} طوله ${r.length} والمفروض ${W}`); });
  let start = null;
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    if (!LEGEND[ch]) errors.push(`رمز غير معروف '${ch}' عند (${x},${y})`);
    if (ch === '@') { if (start) errors.push('فيه أكثر من @'); start = { x, y }; }
    if (/[1-9]/.test(ch) && !level.destinations[ch]) errors.push(`الوجهة ${ch} ما لها تعريف في destinations`);
  }));
  if (!start) errors.push('ما فيه نقطة بداية @');
  // هل كل شي مهم ممكن الوصول له من نقطة البداية؟
  if (start && errors.length === 0) {
    const H = rows.length, seen = new Set([start.x + ',' + start.y]), q = [start];
    while (q.length) {
      const { x, y } = q.shift();
      for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
        const nx = x + dx, ny = y + dy, k = nx + ',' + ny;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen.has(k)) continue;
        if (BLOCKING.includes(rows[ny][nx])) continue;
        seen.add(k); q.push({ x: nx, y: ny });
      }
    }
    rows.forEach((r, y) => [...r].forEach((ch, x) => {
      if (/[1-9D*b$]/.test(ch) && !seen.has(x + ',' + y)) errors.push(`'${ch}' عند (${x},${y}) ما يمكن الوصول له!`);
    }));
  }
  if (errors.length) console.warn(`⚠️ ${level.name} (#${index + 1}):\n` + errors.join('\n'));
  else console.log(`✅ ${level.name}: الخريطة سليمة (${W}x${rows.length})`);
  return errors;
}

