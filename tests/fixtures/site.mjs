const names = ['Amber Kite', 'Quiet Orbit', 'Paper Moon', 'Cedar Echo', 'Silver Fern', 'Moss Postcard', 'Velvet Tide', 'Copper Cloud', 'Blue Lantern', 'Linen Trail', 'Saffron Rain', 'Glass Garden', 'Juniper Map', 'Ivory Dawn', 'Tea Horizon', 'Olive Comet', 'Indigo Field', 'Coral Night', 'Birch Letter', 'Golden Still'];
const card = (name, i, nested = false) => `<article class="card variant-${i % 3}" data-record-id="p${String(i + 1).padStart(2, '0')}"><div class="swatch" aria-hidden="true"></div><h2><a href="/fixtures/single">${name}</a></h2><p>Fictional study ${i + 1}</p>${nested ? '<ul><li data-record-id="note-a">Imaginary leaf</li><li data-record-id="note-b">Imaginary wood</li><li data-record-id="note-c">Imaginary cloud</li></ul>' : ''}</article>`;
export function fixture(name) {
    let content;
    if (['catalogue', 'nested', 'mutation', 'large', 'stress'].includes(name)) {
        const size = name === 'large' ? 100 : name === 'stress' ? 1000 : 20;
        const cards = Array.from({ length: size }, (_, i) => card(names[i % names.length], i, name === 'nested')).join('');
        content = `<div class="layout"><section id="catalogue" class="grid" aria-label="Fictional catalogue">${cards}</section><aside><h2>Unrelated suggestions</h2>${['a', 'b', 'c'].map(x => `<article data-record-id="aside-${x}"><h3>Sidebar ${x}</h3><p>Outside catalogue scope</p></article>`).join('')}</aside></div>`;
        if (name === 'mutation')
            content = '<button id="mutate">Replace first card</button>' + content;
        if (name === 'catalogue')
            content = '<button id="same-document" type="button">Same-document navigation to alternate</button>' + content;
    }
    else if (name === 'table')
        content = '<table><thead><tr><th>Name</th><th>Study</th></tr></thead><tbody>' + ['a', 'b', 'c', 'd'].map(x => `<tr tabindex="0" data-record-id="row-${x}"><td>Fiction ${x}</td><td>Study</td></tr>`).join('') + '</tbody><tfoot><tr><td colspan="2">Footer is not a record</td></tr></tfoot></table>';
    else if (name === 'single')
        content = '<section id="single"><article tabindex="0" data-record-id="only-record"><h2>One fictional record</h2><p>No repeating siblings</p></article></section>';
    else if (name === 'navigation' || name === 'alternate')
        content = '<section><a id="next" href="/fixtures/catalogue">Open catalogue</a><button id="reload">Reload document</button><p>Navigation clears selection authorization.</p></section>';
    else
        return null;
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TKS owned fixture · ${name}</title><link rel="stylesheet" href="/fixture.css"></head><body><header><p>TK LAB / OWNED SYNTHETIC FIXTURE</p><h1>${name}</h1><nav>${['catalogue', 'table', 'single', 'nested', 'mutation', 'navigation', 'large', 'stress'].map(x => `<a href="/fixtures/${x}">${x}</a>`).join(' ')}</nav></header><main>${content}</main><form hidden><input type="password" value="fictional-negative-control"><input type="hidden" name="sentinel" value="do-not-read"></form><script src="/fixture.js"></script></body></html>`;
}
export const css = `*{box-sizing:border-box}body{font:16px system-ui;color:#20322e;background:#f6f4ee;margin:32px}header{margin-bottom:32px}header p{font-size:12px;letter-spacing:.15em}h1{text-transform:capitalize}nav{display:flex;gap:12px;flex-wrap:wrap}a{color:#235f4a}main{max-width:1200px}.layout{display:grid;grid-template-columns:1fr 220px;gap:36px}.grid{display:grid;grid-template-columns:repeat(4,minmax(130px,1fr));gap:18px}.card{background:white;padding:18px;border:1px solid #dedfd8;border-radius:12px;min-height:210px}.card h2{font-size:17px}.swatch{width:48px;height:56px;background:#b7c9ba;border-radius:6px 6px 12px 12px}.variant-1 .swatch{background:#debfa2}.variant-2 .swatch{background:#c7b9ca}aside article{border-top:1px solid #ccc;padding:12px 0}table{border-collapse:collapse;width:80%}td,th{padding:24px;border:1px solid #bbb}button{padding:10px;margin:8px}li{padding:8px}a:focus-visible,button:focus-visible{outline:3px solid #006e4c;outline-offset:3px}@media(max-width:850px){.grid{grid-template-columns:repeat(2,1fr)}.layout{grid-template-columns:1fr 180px}}`;
export const js = `document.querySelector('#mutate')?.addEventListener('click',()=>{const first=document.querySelector('#catalogue article');const replacement=first.cloneNode(true);replacement.dataset.recordId='replacement';first.replaceWith(replacement)});document.querySelector('#reload')?.addEventListener('click',()=>location.reload());document.querySelector('#same-document')?.addEventListener('click',()=>history.pushState({},'', '/fixtures/alternate'));`;
