// Fictional pages written for this repository. They are served only by the test harness under .test names.
const document = (title, body, style = '') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><link rel="icon" href="data:,">
<style>body{font:16px system-ui;margin:24px}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.card{border:1px solid #bbb;padding:10px;min-height:90px}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}${style}</style></head><body>${body}</body></html>`;

export const perfumes = [
    ['Maison Aster', 'กลิ่นฝน', '2019', 'Woody'], ['Maison Aster', 'Paper Moon', '2020', 'Floral'], ['Studio Brine', 'Cedar Echo', '2018', 'Woody'],
    ['Studio Brine', '=Silver "Fern", No. 5', '', 'Green'], ['Maison Aster', 'Moss Postcard', '2021', 'Woody'], ['Studio Brine', 'Velvet Tide', '2022', 'ดอกไม้'],
    ['Studio Brine', 'Copper Cloud', '2017', 'ดอกไม้'], ['Maison Aster', 'Blue Lantern', '2016', 'Woody']
];
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
/** Shop cards: text in div and span, one missing year, tracking query on links, hidden text and form controls. */
export const shop = document('Shop', `<header><h1>Fictional perfumes</h1><form><input name="q" value="FORM-SECRET"><input type="password" value="PASS-SECRET"></form></header>
<div class="grid" id="list">${perfumes.map(([brand, name, year, family], i) => `<div class="card">
<img class="photo" src="/img/${i + 1}.png" alt="" width="20" height="20"><div class="brand">${brand}</div>
<h3><a href="/perfume/p${i + 1}?session=LINK-SECRET#reviews">${escape(name)}</a></h3>${year ? `<div class="year">${year}</div>` : ''}<div class="family">${family}</div>
<span class="sr">HIDDEN-SMALL</span><span style="display:none">HIDDEN-NONE</span><span hidden>HIDDEN-ATTR</span><button>Add BUTTON-TEXT</button></div>`).join('')}</div>`);
/** Same tag repeated without classes: columns can be told apart only when every card has the same number. */
export const plain = document('Plain', `<ul id="list">${[['A1', 'B1', 'C1'], ['A2', 'B2', 'C2'], ['A3', 'C3']].map(cells => `<li><b>${cells[0]}</b>${cells.map(cell => `<div>${cell}</div>`).join('')}</li>`).join('')}</ul>`);
export const even = document('Even', `<ul id="list">${[1, 2, 3].map(n => `<li><div>Brand ${n}</div><div>Name ${n}</div></li>`).join('')}</ul>`);
export const table = document('Table', `<table><thead><tr><th>Name</th><th>Maker</th><th>Code</th></tr></thead><tbody id="list">${[1, 2, 3].map(n => `<tr><td>Item ${n}</td><td>Maker ${n % 2}</td><td>00${n}</td></tr>`).join('')}</tbody></table>`);
/** Item addresses that differ only in the query. */
export const query = document('Query', `<div class="grid" id="list">${[1, 2, 3].map(n => `<article class="card"><h2>Query ${n}</h2><a class="more" href="/item?id=${n}&amp;sid=x">Details</a></article>`).join('')}</div>`);
/** Everyday page movement: sticky header class changes, and images that load late. */
export const lively = document('Lively', `<header class="top">Top</header><div class="grid" id="list">${Array.from({ length: 24 }, (_, i) => `<article class="card"><h2 class="name">Lively ${i + 1}</h2><img class="lazy" data-src="/img/${i}.png" alt="" width="10" height="10"></article>`).join('')}</div>
<script>let n=0;setInterval(()=>{n++;document.body.className=n%2?'scrolled':'';for(const i of document.querySelectorAll('.lazy')){i.className='lazy loaded'+n%2;i.setAttribute('src',i.dataset.src)}},150)</script>`);
export const large = document('Large', `<div class="grid" id="list">${Array.from({ length: 1001 }, (_, i) => `<article class="card"><h2>Large ${i + 1}</h2></article>`).join('')}</div>`);
export const thousand = document('Thousand', `<div class="grid" id="list">${Array.from({ length: 1000 }, (_, i) => `<article class="card"><h2>Row ${i + 1}</h2><div class="brand">Brand ${i % 7}</div><a class="more" href="/r/${i + 1}">Open</a></article>`).join('')}</div>`);
export const framed = document('Framed', '<iframe src="https://inner.tks.test/shop" width="900" height="600"></iframe>');
/** Layouts fixed before the field rules were written, and not changed to suit them. Same author, so not independent. */
export const holdout = {
    definition: { html: document('Definition', `<section id="list">${[1, 2, 3, 4].map(n => `<div class="entry"><dl><dt>Label</dt><dd class="scent-name">Scent ${n}</dd></dl><p>Made by <em class="house">House ${n % 2}</em></p><time>20${10 + n}</time></div>`).join('')}</section>`),
        item: '#list > .entry', count: 4, values: ['Scent 1', 'House 1', '2011'] },
    linked: { html: document('Linked', `<ul id="list">${[1, 2, 3, 4, 5].map(n => `<li><a href="/scent/${n}"><strong>Linked ${n}</strong><small>Eau de test</small></a></li>`).join('')}</ul>`),
        item: '#list > li', count: 5, values: ['Linked 1', 'Eau de test', 'https://shop.tks.test/scent/1'] },
    nested: { html: document('Nested', `<main><div class="results" id="list">${[1, 2, 3].map(n => `<article class="tile_x9f"><div><div class="tile_brand__a1">Brand ${n}</div><div class="tile_title__b2"><span>Nested ${n}</span></div></div><div class="meta"><span class="ml">50 ml</span><span class="price">฿ ${n},900</span></div></article>`).join('')}</div></main>`),
        item: '#list > article', count: 3, values: ['Brand 1', 'Nested 1', '50 ml', '฿ 1,900'] }
};
