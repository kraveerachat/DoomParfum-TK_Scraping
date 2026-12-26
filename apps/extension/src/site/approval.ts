import { z } from 'zod';
import { Approval, blockedReason } from './policy.ts';
import type { ApprovalForm } from './policy.ts';

const element = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const input = (id: string) => element<HTMLInputElement>(id);
const Answer = z.object({ ok: z.boolean(), error: z.string().optional(), sites: z.array(z.object({ approval: Approval, revokedAt: z.number().nullable() })).optional() });
let address: URL | undefined;

async function send(command: unknown) {
    const answer = Answer.parse(await chrome.runtime.sendMessage({ channel: 'tks-site-approval', command }));
    if (!answer.ok) throw Error(answer.error || 'The request was denied.');
    return answer;
}
const note = (text: string) => { element('status').textContent = text; };
function open(url: URL, previous?: Approval) {
    address = url;
    element('form').hidden = false;
    const blocked = blockedReason(url.href);
    element('blocked').textContent = blocked;
    element('blocked').hidden = !blocked;
    element('questions').hidden = !!blocked;
    element('page-address').textContent = url.origin + url.pathname;
    if (blocked) return;
    const parts = url.pathname.split('/').filter(Boolean);
    const paths = [...new Set(['/', ...parts.map((_, i) => '/' + parts.slice(0, i + 1).join('/'))])].reverse();
    const select = element<HTMLSelectElement>('path');
    select.replaceChildren(...paths.map(path => new Option(path === '/' ? 'The whole site' : `${path} and the pages under it`, path)));
    if (previous) select.value = previous.pathPrefix;
    const keys = [...new Set([...url.searchParams.keys(), ...previous?.queryKeys ?? []])];
    element('keys').hidden = !keys.length;
    element('key-list').replaceChildren(...keys.map(key => {
        const label = document.createElement('label'), box = document.createElement('input');
        label.className = 'check';
        box.type = 'checkbox';
        box.value = key;
        box.checked = !!previous?.queryKeys.includes(key);
        label.append(box, key);
        return label;
    }));
    input('terms').value = previous?.termsUrl ?? '';
    input('read-on').value = '';
    input('read-on').max = new Date().toLocaleDateString('en-CA');
    element<HTMLSelectElement>('basis').value = previous?.basis ?? '';
    input('reference').value = previous?.reference ?? '';
    element('reference-row').hidden = previous?.basis !== 'written-permission';
    for (const action of ['extract', 'store', 'export'] as const) input(action).checked = previous?.actions[action] ?? true;
    input('typed-host').value = '';
    element('host').textContent = url.hostname;
}
async function list() {
    const { sites = [] } = await send({ op: 'list' });
    element('empty').hidden = !!sites.length;
    element('sites').replaceChildren(...sites.map(({ approval, revokedAt }) => {
        const item = document.createElement('li'), name = document.createElement('strong'), detail = document.createElement('p'), renew = document.createElement('button'), end = document.createElement('button');
        const over = revokedAt !== null || Date.now() >= approval.expiresAt;
        name.textContent = approval.origin;
        detail.textContent = `${approval.pathPrefix === '/' ? 'Whole site' : approval.pathPrefix} · ${revokedAt !== null ? `revoked ${new Date(revokedAt).toLocaleDateString()}` : `${over ? 'ended' : 'ends'} ${new Date(approval.expiresAt).toLocaleDateString()}`} · revision ${approval.revision}`;
        renew.textContent = over ? 'Approve again' : 'Change or renew';
        renew.addEventListener('click', () => {
            open(new URL(approval.pathPrefix, approval.origin), approval);
            note('Read the terms again, then complete the form.');
            element('form').scrollIntoView();
        });
        end.textContent = 'Revoke';
        end.className = 'destructive';
        end.hidden = over;
        end.addEventListener('click', async event => {
            if (!event.isTrusted) return;
            try { await send({ op: 'revoke', id: approval.id }); await list(); note('Approval revoked. Saved data is kept. Open Saved data and delete what you no longer need.'); }
            catch (error) { note((error as Error).message); }
        });
        item.append(name, detail, renew, ' ', end);
        return item;
    }));
}
element('basis').addEventListener('change', () => { element('reference-row').hidden = element<HTMLSelectElement>('basis').value !== 'written-permission'; });
element('form').addEventListener('submit', async event => {
    event.preventDefault();
    if (!event.isTrusted || !address) return;
    const form = {
        url: address.origin + address.pathname, pathPrefix: element<HTMLSelectElement>('path').value, typedHost: input('typed-host').value,
        queryKeys: [...document.querySelectorAll<HTMLInputElement>('#key-list input:checked')].map(box => box.value),
        termsUrl: input('terms').value.trim(), termsReadOn: input('read-on').value, basis: element<HTMLSelectElement>('basis').value as ApprovalForm['basis'],
        reference: input('reference').value, days: Number(input('days').value),
        actions: { inspect: true, extract: input('extract').checked, store: input('store').checked, export: input('export').checked }
    } satisfies ApprovalForm;
    try {
        await send({ op: 'create', form });
        element('form').hidden = true;
        await list();
        note('Site approved. Go back to the page and click the toolbar button again.');
    } catch (error) { note((error as Error).message); }
    window.scrollTo(0, 0);
});
try { if (location.hash.length > 1) open(new URL(decodeURIComponent(location.hash.slice(1)))); }
catch { note('This page has no web address that can be approved.'); }
void list().catch(error => note((error as Error).message));
