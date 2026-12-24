import { mountSlides, phone, grid, poll } from '../js/slides-kit.js';
import { boardSvg } from '../js/draw.js';
import { THEMES } from '../js/parts.js';
const C = (theme, box) => ({ theme, case: box, sw: 'red', lube: 'light' }), still = (d) => `../?still&lang=zh&d=${encodeURIComponent(JSON.stringify(d))}`;
const cell = (k, box, en) => ({ bg: THEMES[k].mat, html: boardSvg(C(k, box), { view: '-12 -10 238 154', live: false }), zh: THEMES[k].zh, en });
mountSlides({ name: '键造局', colour: '#d6c69d', slides: [
  { zh: ['做客制化键盘？', '点一下就换轴体'], en: 'Building custom keyboards? Swap any part in one tap.', sub: '示例：虚构的键盘工作室「键造局」', body: phone('../?ns=slides&lang=zh', { x: 215, y: 508, w: 470, title: '键造局顾客端' }) },
  { zh: ['四种配色', '点一下就换'], en: 'Four themes, one tap to switch.', sub: '键帽、外壳、桌垫，一起换', body: grid([cell('beige', 'alu', 'Retro Beige'), cell('midnight', 'alu', 'Midnight'), cell('matcha', 'alu', 'Matcha Cream'), cell('cyber', 'pc', 'Cyber')]) },
  { zh: ['换配色换外壳', '价格重量一起变'], en: 'Swap the look. Price and weight follow.', sub: '左边铝合金，右边透光 PC，声音也不一样', body: phone(still({ theme: 'midnight', case: 'alu', sw: 'thock', lube: 'light' }), { x: 38, y: 512, w: 402, h: 656, title: '铝合金' }) + phone(still({ theme: 'cyber', case: 'pc', sw: 'thock', lube: 'light' }), { x: 460, y: 512, w: 402, h: 656, title: 'PC' }) },
  { zh: ['你更喜欢', '哪种风格？'], en: 'Which one goes on your desk?', sub: '评论区打数字告诉我', body: poll(Object.values(THEMES).map((T) => [T.zh, T.en])) },
  { zh: ['客人选好', '你这边就收到'], en: 'They choose. You get the build sheet.', sub: '零件、颗数、润轴、总价，装到哪一步都看得到', body: phone('../?ns=slides&lang=zh#owner', { x: 215, y: 508, w: 470, title: '键造局店主端' }) },
] });
