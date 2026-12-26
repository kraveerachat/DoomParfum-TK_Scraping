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

export const cards = (rows, style) => document('Cards', `<div class="grid" id="list">${rows.map(row => `<article class="card">${row}</article>`).join('')}</div>`, style);
/** Regressions from the first independent review. */
export const review = {
    // The same number of unnamed parts, but not the same parts.
    shifted: cards([['Orr', '2018', 'Women'], ['Orr', 'Men', 'A. Nose'], ['Vale', '2020', 'Men']].map(parts => `<h2>N ${parts[1]}</h2>` + parts.map(part => `<p>${part}</p>`).join(''))),
    // Look-alike optional lines that share one class.
    lookalike: cards([['Extrait', '2021'], ['2022'], ['Extrait']].map((lines, i) => `<h2>L ${i}</h2>` + lines.map(line => `<span class="meta">${line}</span>`).join(''))),
    optional: cards(['<h2>O 1</h2><p>2021</p>', '<h2>O 2</h2>', '<h2>O 3</h2><p>Women</p>']),
    mixed: cards(['<h2>M 1</h2><p class="line">2021</p>', '<h2>M 2</h2><p class="line">Women</p>']),
    terms: cards([[['Brand', 'Orr'], ['Year', '2018']], [['Year', '2020'], ['Gender', 'Women']], [['Gender', 'Men'], ['Brand', 'Vale']]].map((pairs, i) => `<h2>D ${i}</h2><dl>${pairs.map(([k, v]) => `<dt>${k}:</dt><dd>${v}</dd>`).join('')}</dl>`)),
    rows: cards([[['Brand', 'Orr'], ['Year', '2018']], [['Year', '2020'], ['Brand', 'Vale']]].map((pairs, i) => `<h2>R ${i}</h2><table><tbody>${pairs.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`)),
    glued: cards(['<h2>Hollow Oak<br>Eau de Parfum</h2><p>Note<b>s</b><del>฿3,400</del><ins>฿2,720</ins></p>', '<h2>Low <i>Tide</i></h2><p>x<span style="margin-left:8px">y</span><span style="display:block">z</span></p>']),
    hidden: cards(['<h2>Seen</h2><details><summary>More</summary><p class="a">HIDDEN-1</p><div style="display:contents">HIDDEN-9</div>HIDDEN-10</details><div style="max-height:0;overflow:hidden"><p class="b">HIDDEN-2</p></div><p class="c" style="clip-path:inset(100%)">HIDDEN-3</p><p class="d" style="position:absolute;left:-9999px">HIDDEN-4</p><p class="e" style="font-size:0">HIDDEN-5</p><p class="f" style="text-indent:-9999px">HIDDEN-6</p><p class="g" style="color:transparent">HIDDEN-7</p><p class="h">Shown<span style="font-size:0">HIDDEN-8</span></p><div class="i" style="font-size:0"><span style="font-size:16px">Reset</span></div>', '<h2>Seen too</h2>']),
    scroller: document('Scroller', `<div style="height:300px;overflow:hidden"><div style="height:300px;overflow:auto" id="list">${Array.from({ length: 30 }, (_, i) => `<article class="card"><h2>S ${i}</h2></article>`).join('')}</div></div>`),
    late: cards(Array.from({ length: 40 }, (_, i) => `<h2>T ${i}</h2>${i === 35 ? '<div class="award">Prize</div>' : ''}`)),
    wide: cards([1, 2].map(n => Array.from({ length: 20 }, (_, i) => `<div class="col${String.fromCharCode(97 + i)}">v${n}${i}</div>`).join(''))),
    swap: cards([1, 2].map(n => `<h2>W ${n}</h2><span class="now">฿${n}00</span><span class="was">฿${n}99</span>`)),
    brands: cards([1, 2, 3].map(n => `<a class="house" href="/brands/orr">Orr</a><h2><a href="/perfume/${n}">B ${n}</a></h2>`)),
    // Second review: specification tables, more ways to glue text, and off-page text on ordinary pages.
    spec: cards([[['Year', '2018'], ['Brand', 'Orr']], [['Gender', 'Women'], ['Brand', 'Vale']], [['Year', '2011'], ['Gender', 'Men']]].map((pairs, i) => `<h2>S ${i}</h2><table>${pairs.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>`)),
    unlabelled: cards([['2018', 'x'], ['Women', 'y'], ['2011', 'z']].map(([a, b], i) => `<h2>U ${i}</h2><table><tr><td>${a}</td></tr><tr><td>${b}</td></tr></table>`)),
    pairs: cards([[['Brand', 'Orr'], ['Year', '2018'], ['Size', '50 ml'], ['Nose', 'J. Vale']], [['Year', '2011'], ['Brand', 'Vale'], ['Nose', 'A. Orr'], ['Gender', 'Women']]].map((p, i) => `<h2>P ${i}</h2><table>${[p.slice(0, 2), p.slice(2)].map(row => `<tr>${row.map(([k, v]) => `<th>${k}</th><td>${v}</td>`).join('')}</tr>`).join('')}</table>`)),
    prices: cards(['<h2>A</h2><div class="price"><s>฿3,400</s><b>฿2,720</b></div>', '<h2>B</h2><div class="price"><span>3,400 ฿</span><span>2,720 ฿</span></div>', '<h2>C</h2><div class="price"><span>฿</span><span>2,720</span><span>.50</span></div>',
        '<h2><span>Hollow Oak</span><span>Eau de Parfum</span><span>50</span><span>ml</span></h2><div class="price">฿10<b>฿8</b></div>']),
    offpage: '<h2>Seen</h2><p class="year">2001<span style="position:absolute;left:-9999px">HIDDEN-1</span></p><p class="size" style="text-indent:-9999px">HIDDEN-2</p><span class="stock" style="position:absolute;top:-9999px">HIDDEN-3</span><i class="sale" style="filter:opacity(0)">HIDDEN-4</i>',
    anchors: cards([1, 2, 3].map(n => `<div><h3>First ${n}</h3></div><div><h3>Second ${n}</h3></div>`)),
    microdata: cards([1, 2, 3].map(n => `<span itemprop="name">I ${n}</span>${n === 2 ? '' : `<span itemprop="brand">Orr</span>`}<span itemprop="price">${n}00</span>`)),
    captions: cards(['Extrait', '2016', '', 'Women'].map((line, i) => `<h2>C ${i}</h2>${line && `<span class="type-caption">${line}</span>`}`)),
    hover: cards([1, 2, 3].map(n => `<h2>V ${n}</h2><div class="price"><span class="shown">฿${n}00</span><span class="swap">Add</span></div>`), '.swap{display:none}.card:hover .swap{display:inline}.card:hover .shown{display:none}'),
    // Markup of a widely used shop system: sale prices carry aria-hidden although everybody sees them.
    sale: cards([0, 1].map(i => `<h2>Q ${i}</h2><span class="price">${i ? `<del aria-hidden="true"><span class="Price-amount amount"><bdi><span class="Price-symbol">฿</span>3,400</bdi></span></del> <span class="sr">HIDDEN</span><ins aria-hidden="true"><span class="Price-amount amount"><bdi><span class="Price-symbol">฿</span>2,720</bdi></span></ins>` : '<span class="Price-amount amount"><bdi><span class="Price-symbol">฿</span>900</bdi></span>'}</span>`)),
    styled: cards(['<h2>M<span>c</span>Queen <em>N<sup>o</sup>5</em></h2>', '<h2><span>L</span><span>o</span><span>w</span></h2>', '<h2>Kite</h2>']),
    slides: document('Slides', `<div style="width:400px;overflow:hidden"><div id="list" style="display:flex;transform:translateX(-2000px)">${Array.from({ length: 12 }, (_, i) => `<article class="card" style="flex:0 0 380px"><h2>Slide ${i}</h2></article>`).join('')}</div></div>`),
    // Third review: raised cents, stacked lines in a table cell, schema.org scopes, and tables whose first cells are values.
    raised: cards(['<h2>A</h2><div class="price">$29<sup>99</sup></div>', '<h2>B</h2><div class="price">$1,145<sup>.50</sup></div>', '<h2>H<sub>2</sub>O</h2><div class="price">now<s>then</s></div>']),
    stacked: document('Stacked', `<table><thead><tr><th>Name</th><th>Details</th><th>Pair</th></tr></thead><tbody id="list">${[['Extrait', '2018'], ['2020'], ['Eau de Parfum'], ['2011']].map((lines, i) => `<tr><td>T ${i}</td><td>${lines.map(line => `<div>${line}</div>`).join('')}</td><td><i>x${i}</i><i>y${i}</i></td></tr>`).join('')}</tbody></table>`),
    properties: cards([['Year', '2018'], ['Gender', 'Women'], ['Year', '2020']].map(([k, v], i) => `<h2 itemprop="name">E ${i}</h2><div itemprop="additionalProperty" itemscope><span itemprop="name">${k}</span><span itemprop="value">${v}</span></div>`)),
    schema: cards([1, 2, 3].map(i => `<div itemprop="brand" itemscope><span itemprop="name">Orr ${i}</span></div><h2 itemprop="name">F ${i}</h2><div itemprop="offers" itemscope><span itemprop="price">${i}00</span></div>`)),
    headings: cards([1, 2, 3].map(i => `<h4 class="brand">Orr ${i}</h4><h3 class="product-title">G ${i}</h3>`)),
    twoheads: cards([1, 2, 3].map(i => `<h4>Orr ${i}</h4><h3>J ${i}</h3>`)),
    values: cards([['Orr', 'Kite'], ['Orr', 'Vane'], ['Wen', 'Plait'], ['Wen', 'Moss']].map(([a, b]) => `<table><tr><td>${a}</td><td>${b}</td></tr><tr><td>EDP</td><td>50 ml</td></tr></table>`)),
    titled: cards([1, 2].map(i => `<h2>K ${i}</h2><table><tr><td>Name</td><td>Year</td></tr><tr><td>Kite ${i}</td><td>201${i}</td></tr></table>`)),
    boxed: cards([1, 2].map(i => `<h2>L ${i}</h2><div><table><tr><th>Brand</th><td>Orr ${i}</td></tr></table></div><div><table><tr><th>Year</th><td>201${i}</td></tr></table></div>`)),
    twice: cards([1, 2].map(i => `<h2>L ${i}</h2><div><table><tr><th>Brand</th><td>Orr ${i}</td></tr></table></div><div><table><tr><th>Brand</th><td>Wen ${i}</td></tr></table></div>`)),
    holes: document('Holes', `<table><thead><tr><th>Name</th><th>Year</th></tr></thead><tbody id="list">${['2018', '', '2020'].map((year, i) => `<tr><td>N ${i}</td><td>${year}</td></tr>`).join('')}</tbody></table>`),
    onerow: cards(['2018', 'Women', '2011'].map((a, i) => `<h2>O ${i}</h2><table><tr><td>${a}</td><td>z</td></tr></table>`)),
    wordy: cards(['Women', 'Woody', 'Men'].map((v, i) => `<h2>Y ${i}</h2><div itemprop="additionalProperty" itemscope><span itemprop="value">${v}</span></div>${i ? `<span itemprop="value">w${i}</span>` : ''}`)),
    // Fourth review: values that are label words, currencies outside the number, and rows of different length.
    typed: (head, third = 'Year') => cards(['Perfume', 'Body mist', third, 'Hair mist'].map((type, i) => `<h2>T ${i}</h2><table><tr><${head}>Type</${head}><td>${type}</td></tr><tr><${head}>Brand</${head}><td>Orr</td></tr></table>`)),
    colons: cards([1, 2].map(i => `<h2>C ${i}</h2><table><tr><td>Sold by:</td><td>Shop ${i}</td></tr><tr><td>Edition:</td><td>Year</td></tr></table>`)),
    currencies: cards(['$29', '€31', '฿900'].map((price, i) => `<h2>M ${i}</h2><div class="price">${price[0]}<b>${price.slice(1)}</b></div><p class="note">x<sup>${i}</sup>2020 so\u00adft\u200bly <i class="material-icons">star</i></p>`)),
    splits: cards(['<span>฿</span><b>2,900</b><sup>.00</sup>', '<b>$29</b><sup>99</sup>', '<span>1,200</span> <span>฿</span>', '<del>฿3,400</del><ins>฿<b>2,720</b></ins>', '$29 <del>35</del>'].map((price, i) => `<h2>P ${i}</h2><div class="price">${price}</div>`)),
    reduced: cards(['29', '19'].map((price, i) => `<h2>Q ${i}</h2><div class="price">$${price} <del>${price - 5}</del></div><p>$<b itemprop="price">${price}</b></p><p class="cost">฿<ins>${price}</ins></p>`)),
    // Fifth review: a price beside another number, and cents that are really cents.
    beside: (left, right) => cards([0, 1, 2].map(i => `<h2>V ${i}</h2><div class="meta"><span class="${left[0]}">${left[1 + i]}</span> <span class="${right[0]}">${right[1 + i]}</span></div>`)),
    cents: cards(['$<b>29</b><sup>99</sup>', '<b>$145</b><sup>50</sup>', '<b>89</b><sup>31</sup> <i>€</i>'].map((price, i) => `<h2>U ${i}</h2><div class="price">${price}</div>`)),
    trailing: cards(['3,400', '900'].map((price, i) => `<h2>W ${i}</h2><p class="line"><span>${price}฿</span> <span>2,720฿</span><b>50 ml</b></p><div class="uses-material-icons"><p class="brand">Orr ${i}</p></div>`)),
    headrow: cards([1, 2].map(i => `<h2>X ${i}</h2><table><tr><td>Name:</td><td>Year:</td></tr><tr><td>Kite ${i}</td><td>201${i}</td></tr></table>`)),
    uneven: document('Uneven', `<table><thead><tr><th>Name</th><th>Kind</th><th>Year</th></tr></thead><tbody id="list"><tr><td>A</td><td><span>EDP</span></td><td>2018</td></tr><tr><td>B</td><td></td><td>2019</td></tr><tr><td>C</td><td colspan="2">2020</td></tr><tr><td>D</td><td><span>EDT</span></td><td>2021</td></tr></tbody></table>`),
    shared: cards([1, 2].map(n => `<h2>H ${n}</h2><dl><dt>Brand</dt><dt>House</dt><dd>Orr ${n}</dd></dl>`))
};
export const offpage = style => cards([review.offpage, '<h2>Seen too</h2>'], style);
/** One optional line whose class describes only its look. */
export const styledLine = cls => cards(['Extrait', '2016', '', 'Women', '2020'].map((line, i) => `<h3>Z ${i}</h3>${line && `<p class="${cls}">${line}</p>`}`));
