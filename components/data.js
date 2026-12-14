export const FL = [
  { id: 'flamin-hot', n: "Flamin' Hot", c: '#d7261e', t: 'hot' },
  { id: 'classic', n: 'Classic', c: '#e9a800', t: 'classic' },
  { id: 'sour-cream-onion', n: 'Sour Cream & Onion', c: '#1f8a4c', t: 'classic' },
  { id: 'barbecue', n: 'Barbecue', c: '#c4431b', t: 'bold' },
  { id: 'salt-vinegar', n: 'Salt & Vinegar', c: '#2b78c5', t: 'classic' },
  { id: 'cheddar-sour-cream', n: 'Cheddar & Sour Cream', c: '#e8721c', t: 'bold' },
  { id: 'all-dressed', n: 'All Dressed', c: '#6b2fa0', t: 'bold' },
  { id: 'sweet-heat-bbq', n: 'Sweet Heat BBQ', c: '#a3162b', t: 'hot' },
  { id: 'bacon-grilled-cheese', n: 'Bacon Grilled Cheese', c: '#d99410', t: 'bold' },
];

export const PRICE = 2.29;

export const CH = [
  ['The bag', 'Open<br>it loud', 'One tear, one pop, one crunch you can hear across the room. Scroll to see how it gets there.'],
  ['The potato', 'It starts<br>in the soil', 'Every chip begins as a whole potato, washed and sorted the day it arrives, never frozen.'],
  ['The slice', 'Cut<br>paper-thin', 'Sliced thin and cooked fast until golden, so every bite shatters with that signature crunch.'],
  ['The season', "Flamin'<br>hot", 'Tumbled in chilli and lime while still warm, so the heat grips every ridge and fold.'],
  ['The crunch', 'Louder than<br>lunch', 'Open, tilt, repeat. Nine flavours and one sound nobody can ignore.'],
];

export const HERO_BAGS = [
  { c: '#d7261e', bg: '#c8102e', src: 'hero-01-bag.png' },
  { c: '#f2b705', bg: '#d99100', src: 'hero-02-soil.png' },
  { c: '#1f8a4c', bg: '#1d7f3f', src: 'hero-03-slice.png' },
  { c: '#d7261e', bg: '#c8102e', src: 'hero-04-season.png' },
  { c: '#6b2fa0', bg: '#5e2491', src: 'hero-05-crunch.png' },
];

export const CRUMBS = [
  { left: '42%', top: '22%', s: '46px' },
  { left: '74%', top: '18%', s: '30px', d: '-1s' },
  { left: '78%', top: '70%', s: '58px', d: '-2s' },
  { left: '45%', top: '74%', s: '26px', d: '-3s' },
  { left: '66%', top: '8%', s: '22px', d: '-1.5s' },
];

export const pad = (n) => String(n).padStart(2, '0');

/** HTML string for a bag placeholder (used where the DOM is rebuilt imperatively). */
export const bagHTML = (f, label = true) =>
  `<div class="ph bag" style="--c:${f.c}" data-src="bag-${f.id}.png">${label ? `<span class="lbl">bag-${f.id}.png</span>` : ''}</div>`;
