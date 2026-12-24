// The parts bin: layout, themes, cases, switches, lube, prices and weights. No page code.
const row = (y, list) => { let x = 0; return list.flatMap(([code, cap, w = 1, kind = 'a']) => { const k = { code, cap, x, y, w, kind }; x += w; return code ? [k] : []; }); };
const S = (t) => [...t].map((c) => [`Key${c}`, c]), D = (t) => [...t].map((c) => [`Digit${c}`, c]);
export const KEYS = [
  ...row(0, [['Escape', 'esc', 1, 'x'], [null, '', .25], ...[1, 2, 3, 4].map((n) => [`F${n}`, `F${n}`]), [null, '', .25], ...[5, 6, 7, 8].map((n) => [`F${n}`, `F${n}`, 1, 'm']), [null, '', .25], ...[9, 10, 11, 12].map((n) => [`F${n}`, `F${n}`]), [null, '', .25], ['Delete', 'del', 1, 'm']]),
  ...row(1.25, [['Backquote', '`'], ...D('1234567890'), ['Minus', '-'], ['Equal', '='], ['Backspace', 'back', 2, 'm'], ['Home', 'home', 1, 'm']]),
  ...row(2.25, [['Tab', 'tab', 1.5, 'm'], ...S('QWERTYUIOP'), ['BracketLeft', '['], ['BracketRight', ']'], ['Backslash', '\\', 1.5, 'm'], ['PageUp', 'pgup', 1, 'm']]),
  ...row(3.25, [['CapsLock', 'caps', 1.75, 'm'], ...S('ASDFGHJKL'), ['Semicolon', ';'], ['Quote', "'"], ['Enter', 'enter', 2.25, 'x'], ['PageDown', 'pgdn', 1, 'm']]),
  ...row(4.25, [['ShiftLeft', 'shift', 2.25, 'm'], ...S('ZXCVBNM'), ['Comma', ','], ['Period', '.'], ['Slash', '/'], ['ShiftRight', 'shift', 1.75, 'm'], ['ArrowUp', '↑', 1, 'x'], ['End', 'end', 1, 'm']]),
  ...row(5.25, [['ControlLeft', 'ctrl', 1.25, 'm'], ['MetaLeft', 'win', 1.25, 'm'], ['AltLeft', 'alt', 1.25, 'm'], ['Space', '', 6.25, 'a'], ['AltRight', 'alt', 1, 'm'], ['Fn', 'fn', 1, 'm'], ['ControlRight', 'ctrl', 1, 'm'], ['ArrowLeft', '←', 1, 'x'], ['ArrowDown', '↓', 1, 'x'], ['ArrowRight', '→', 1, 'x']]),
];
export const COUNT = KEYS.length, STABS = KEYS.filter((k) => k.w >= 2).length;
export const THEMES = {
  beige: { zh: '复古米色', en: 'Retro Beige', price: 299, grams: 0, case: '#c9bd9f', edge: '#9c9072', a: '#eee6d2', m: '#b7ab8f', x: '#9f3427', ink: '#37322a', xink: '#fff', mat: '#4a6e6a', matink: '#fff', cap: '#eee6d2', capink: '#2f2b24', note: ['像九十年代办公室里那块', 'Like the one in a nineties office'] },
  midnight: { zh: '午夜 OLED', en: 'Midnight OLED', price: 399, grams: 18, case: '#1c1f25', edge: '#08090b', a: '#2b3038', m: '#1f232a', x: '#8fc4ff', ink: '#e4ebf3', xink: '#0d1a2a', mat: '#2f3d58', matink: '#fff', cap: '#e4ebf3', capink: '#141920', note: ['右上角换成小屏幕，会显示你打的字', 'A small screen shows what you type'], oled: true },
  matcha: { zh: '抹茶奶油', en: 'Matcha Cream', price: 329, grams: 0, case: '#efe8d3', edge: '#c4b996', a: '#fbf7ea', m: '#a5bd87', x: '#4f7340', ink: '#38472d', xink: '#fff', mat: '#cddab4', matink: '#26331d', cap: '#fbf7ea', capink: '#26331d', note: ['奶白配抹茶绿，放在木桌上好看', 'Cream and green, made for a wooden desk'] },
  cyber: { zh: '赛博透明', en: 'Cyber Translucent', price: 369, grams: -12, case: '#3fb3c6', edge: '#1f7f91', a: '#d8f4f8', m: '#8fdbe6', x: '#ff7ab0', ink: '#0d4551', xink: '#3a0a20', mat: '#e9eef0', matink: '#16323a', cap: '#ffffff', capink: '#10333b', note: ['键帽透光，能看到里面的电路板', 'See-through caps over a visible board'], clear: true },
};
export const CASES = { alu: { zh: 'CNC 铝合金', en: 'CNC aluminium', price: 780, grams: 1310, note: ['沉，稳，声音更脆', 'Heavy and steady, with a crisper sound'] }, pc: { zh: 'PC 透光', en: 'Polycarbonate', price: 420, grams: 460, note: ['轻，会透光，声音更闷', 'Light, glows, with a deeper sound'] } };
export const SWITCHES = {
  red: { zh: '线性红', en: 'Linear Red', stem: '#cf2f36', each: 2.4, plate: ['铝定位板', 'aluminium plate'], act: 2, travel: 4, force: 45, bottom: 58, note: ['一路顺到底，打字快', 'Smooth all the way down, good for speed'], curve: (d) => 32 + d * 6.5 },
  brown: { zh: '段落茶', en: 'Tactile Brown', stem: '#8a5a34', each: 2.9, plate: ['FR4 定位板', 'FR4 plate'], act: 1.9, travel: 3.8, force: 55, bottom: 65, note: ['中间有个小台阶，手指知道按到了', 'A small bump tells your finger it registered'], curve: (d) => 36 + d * 7.4 + 21 * Math.exp(-(((d - 1.05) / .34) ** 2)) - 6 * Math.exp(-(((d - 1.75) / .3) ** 2)) },
  thock: { zh: '静音麻将', en: 'Silent Thock', stem: '#4b5d86', each: 4.2, plate: ['PC 定位板', 'polycarbonate plate'], act: 1.8, travel: 3.4, force: 50, bottom: 62, note: ['底部有硅胶垫，低低的一声', 'Padded landing, one low note'], curve: (d) => 34 + d * 6.8 + (d > 3 ? (d - 3) * 40 : 0) },
};
export const LUBE = { none: { zh: '不润', en: 'Dry', price: 0 }, light: { zh: '薄润', en: 'Light', price: 80 }, thick: { zh: '厚润', en: 'Thick', price: 120 } };
export const BOARD = { name: 'KC75 rev.B', price: 260, grams: 214 };
export const SPARE = 3;
export function build(c) {
  const sw = SWITCHES[c.sw], switches = Math.round(sw.each * (COUNT + SPARE)), lines = { case: CASES[c.case].price, caps: THEMES[c.theme].price, switches, lube: LUBE[c.lube].price, board: BOARD.price };
  return { lines, price: Object.values(lines).reduce((a, b) => a + b, 0), grams: CASES[c.case].grams + BOARD.grams + 168 + THEMES[c.theme].grams + Math.round((COUNT) * 1.6), days: c.lube === 'none' ? 3 : 5 };
}
export const STEPS = [['lube', '润轴', 'Lube switches'], ['stab', '卫星轴调教', 'Tune stabilisers'], ['test', '组装测试', 'Assemble and test']];
export const BUILDS = [
  { id: 'office', zh: '茶水间', en: 'Break Room', c: { theme: 'beige', case: 'alu', sw: 'thock', lube: 'thick' }, note: ['同事听不见你在改第七版', 'Nobody hears you editing draft seven'] },
  { id: 'night', zh: '凌晨两点', en: 'Two in the Morning', c: { theme: 'midnight', case: 'alu', sw: 'red', lube: 'light' }, note: ['关灯也找得到每一个键', 'You can find every key with the lights off'] },
  { id: 'tea', zh: '下午茶', en: 'Afternoon Tea', c: { theme: 'matcha', case: 'pc', sw: 'brown', lube: 'light' }, note: ['写长文的人会喜欢这个手感', 'A feel for people who write long things'] },
  { id: 'arcade', zh: '游戏厅', en: 'Arcade', c: { theme: 'cyber', case: 'pc', sw: 'red', lube: 'none' }, note: ['放在桌上像一块冰', 'Sits on the desk like a block of ice'] },
];
