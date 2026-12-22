"use strict"
{
    // Everywhere the account is signed in: websites, and apps such as Task Proxy. One can be ended, or all of them.
    // Every value from the API is written as text, never as HTML.
    const failed = 'Your sessions could not be loaded. Please try again later.';
    const formatTime = value => {
        const date = value ? new Date(value) : null;
        return date && !Number.isNaN(date.getTime()) ? date.toLocaleString(undefined, { year: 'numeric', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '';
    };
    // A short name for a browser, from how it describes itself. Most also claim to be the ones after them here.
    const browsers = [[/Edg(e|A|iOS)?\//, 'Edge'], [/OPR\/|Opera/, 'Opera'], [/SamsungBrowser\//, 'Samsung Internet'], [/Firefox\/|FxiOS\//, 'Firefox'], [/Chrome\/|CriOS\//, 'Chrome'], [/Safari\//, 'Safari']];
    const systems = [[/Android/, 'Android'], [/iPhone/, 'iPhone'], [/iPad/, 'iPad'], [/Windows/, 'Windows'], [/CrOS/, 'ChromeOS'], [/Mac OS X|Macintosh/, 'macOS'], [/Linux/, 'Linux']];
    const named = (list, agent) => list.find(([test]) => test.test(agent))?.[1] || '';
    const browserName = agent => [named(browsers, agent) || 'Browser', named(systems, agent)].filter(v => v).join(' on ');
    const kindText = row => {
        if (row.kind === 'app') return `App${row.device ? ` on ${row.device}` : ''}`;
        if (row.kind === 'company') return 'Every website of this company';
        return row.device ? browserName(row.device) : 'Website';
    };
    const text = (tag, value, className) => webui.create(tag, { text: value, ...(className ? { class: className } : {}) });
    webui.define('app-account-sessions', {
        preload: 'button flex',
        constructor() {
            const t = this;
            t._message = t.template.querySelector('.message');
            t._list = t.template.querySelector('ul');
            t._all = t.template.querySelector('webui-flex');
            t._others = t.template.querySelector('[name="others"]');
            t._others.addEventListener('click', _ => t.confirmAll(true));
            t.template.querySelector('[name="everywhere"]').addEventListener('click', _ => t.confirmAll(false));
        },
        connected() {
            this.load();
        },
        async load() {
            const t = this;
            const load = t._load = {};
            t.showMessage('Loading your sessions...');
            let rows = null;
            let message = failed;
            try {
                const resp = await webui.fetchApi('user/sessions', null, 'get');
                const body = await resp.text();
                if (resp.status === 200) rows = JSON.parse(body); else message = body || failed;
            } catch { }
            if (load !== t._load) return;
            t._rows = Array.isArray(rows) ? rows : [];
            t.render();
            if (!Array.isArray(rows)) t.showMessage(message, true);
        },
        showMessage(value, isError) {
            const t = this;
            t._message.textContent = value;
            t._message.hidden = !value;
            t._message.toggleAttribute('error', !!isError);
        },
        render() {
            const t = this;
            t.showMessage('');
            t._list.replaceChildren(...t._rows.map(row => t.buildRow(row)));
            t._all.hidden = !t._rows.length;
            t._others.hidden = !t._rows.some(row => !row.isCurrent);
        },
        buildRow(row) {
            const t = this;
            const name = `${row.name || 'Unknown'}`;
            const item = document.createElement('li');
            const info = document.createElement('div');
            info.append(text('strong', name), text('span', `${kindText(row)}${row.isCurrent ? ' · This browser, now' : ''}`, 'detail'));
            const since = formatTime(row.signedInAt);
            const used = formatTime(row.lastUsedAt);
            info.appendChild(text('span', [since && `Signed in ${since}`, used && `Last used ${used}`].filter(v => v).join(' · '), 'detail'));
            item.toggleAttribute('current', !!row.isCurrent);
            const end = webui.create('webui-button', { theme: row.isCurrent ? 'danger' : 'warning', 'aria-label': `Sign out of ${name}${row.kind === 'app' && row.device ? ` on ${row.device}` : ''}`, text: 'Sign Out' });
            end.addEventListener('click', async _ => {
                if (end.hasAttribute('disabled')) return;
                end.setAttribute('disabled', '');
                if (await t.end('user/session', { id: row.id }, !!row.isCurrent, `Signed out of ${name}.`)) return;
                end.removeAttribute('disabled');
            });
            item.append(info, end);
            return item;
        },
        // Returns whether it was done. Ending this browser's own session signs it out here too.
        async end(path, data, endsThis, message) {
            const t = this;
            let error = '';
            try {
                const resp = await webui.fetchApi(path, data, 'DELETE');
                // One that already ended is gone from the list too.
                if (resp.status === 200 || (path === 'user/session' && resp.status === 404)) {
                    webui.alert(webui.escapeHtml(message), 'success');
                    if (endsThis) await webui.loadRoles(); else await t.load();
                    return true;
                }
                error = await resp.text();
            } catch { }
            webui.alert(webui.escapeHtml(error || 'You could not be signed out. Please try again later.'), 'warning');
            return false;
        },
        confirmAll(keepCurrent) {
            const t = this;
            webui.dialog.confirm(
                keepCurrent
                    ? '<p>Sign out everywhere but here?</p><p>Every other browser and app signed in to your account has to sign in again.</p>'
                    : '<p>Sign out everywhere, this browser included?</p><p>Every browser and app signed in to your account has to sign in again.</p>',
                async () => {
                    await t.end('user/sessions', { keepCurrent }, !keepCurrent, keepCurrent ? 'You are signed out everywhere else.' : 'You are signed out everywhere.');
                    return true;
                }
            ).catch(() => {
                // Cancelling rejects the dialog's promise, and ends nothing.
            });
        },
        shadowTemplate: `
<h3>Where You're Signed In</h3>
<p class="intro">Every website and app signed in to your account now. Sign out of any you don't recognize, then change your password.</p>
<p class="message" hidden></p>
<ul></ul>
<webui-flex wrap gap="8" hidden>
<webui-button name="others" theme="warning">Sign Out Everywhere Else</webui-button>
<webui-button name="everywhere" theme="danger">Sign Out Everywhere</webui-button>
</webui-flex>
<style type="text/css">
:host { display:block; margin-top:calc(2 * var(--padding, 1em)); }
[hidden] { display:none !important; }
h3 { margin:0; }
.message[error] { color:var(--color-danger, inherit); }
ul { list-style:none; margin:0 0 var(--padding, 1em); padding:0; display:flex; flex-direction:column; gap:var(--padding, 1em); }
li { display:flex; align-items:center; justify-content:space-between; gap:var(--padding, 1em); padding:var(--padding, 1em); border-radius:var(--corners, 4px); background-color:var(--color-surface, rgb(127 127 127 / 10%)); }
li > div { display:flex; flex-direction:column; gap:0.2em; min-width:0; }
.detail { opacity:0.8; font-size:0.9em; overflow-wrap:anywhere; }
</style>
`
    });
}
