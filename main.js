const A = window.ASTRA, $ = s => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const initials = n => n.replace('Dr. ', '').split(' ').map(w => w[0]).slice(0, 2).join('');

if (!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('intro');
  const done = () => document.body.classList.remove('intro');
  $('#skip').onclick = done; setTimeout(done, 2800);
}
const menu = $('#menu'), setMenu = open => { $('header').classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!$('header').classList.contains('open'));
$('nav').onclick = () => setMenu(false);

if (A.heroImage) $('#hero').replaceChildren(el('img', { src: A.heroImage, alt: 'ASTRA Quadplane VTOL UAV' }));

const stage = $('#explorer');
if (A.heroImage) stage.append(el('img', { src: A.heroImage, alt: 'ASTRA components', loading: 'lazy' }));
const buttons = [];
const pick = i => {
  buttons.forEach(([n, b]) => b.classList.toggle('on', n === i));
  $('#panel').replaceChildren(el('h4', { textContent: A.parts[i].name }), el('p', { textContent: A.parts[i].text }));
};
A.parts.forEach((p, i) => {
  const tab = el('button', { textContent: p.name, onclick: () => pick(i) });
  $('#tabs').append(tab); buttons.push([i, tab]);
  if (A.heroImage) {
    const dot = el('button', { className: 'dot', ariaLabel: p.name, onclick: () => pick(i) });
    dot.style.left = p.x + '%'; dot.style.top = p.y + '%';
    stage.append(dot); buttons.push([i, dot]);
  }
});
pick(0);

for (const [k, v] of Object.entries(A.specs)) $('#specs').append(el('div', {}, el('dt', { textContent: k }), el('dd', { textContent: v || 'To be published' })));

for (const [id, label] of [['cad', 'CAD renders'], ['flight', 'Flight photos and videos']]) {
  const box = $('#' + id);
  if (!A[id].length) box.append(el('p', { className: 'empty', textContent: label + ' will be added soon.' }));
  for (const m of A[id]) {
    const media = m.src.endsWith('.mp4')
      ? el('video', { src: m.src, controls: true, preload: 'none', playsInline: true })
      : el('img', { src: m.src, alt: m.caption, loading: 'lazy' });
    box.append(el('figure', {}, media, el('figcaption', { textContent: m.caption })));
  }
}
if (!A.docs.length) $('#docs').append(el('li', { textContent: 'Documents will be added soon.' }));
for (const d of A.docs) $('#docs').append(el('li', {}, el('a', { href: d.file, download: '', textContent: 'Download ' + d.title })));

for (const [name, dept, year, role, link] of A.team) {
  const card = el('article', {}, el('i', { textContent: initials(name) }), el('h3', { textContent: name }),
    el('p', { textContent: `${dept}, academic year ${year}` }), el('p', { textContent: role }));
  if (link) card.append(el('a', { className: 'in', href: link, target: '_blank', rel: 'noopener', textContent: 'in', ariaLabel: name + ' on LinkedIn' }));
  $('#people').append(card);
}
for (const g of A.guides) $('#guidelist').append(el('article', {}, el('i', { textContent: initials(g) }), el('h3', { textContent: g })));
$('#mail').append(A.email ? el('a', { href: 'mailto:' + A.email, textContent: A.email }) : 'Contact email will be added soon.');
