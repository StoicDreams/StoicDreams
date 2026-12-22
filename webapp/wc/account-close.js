"use strict"
{
    // Closes the account for good, after showing what goes with it and asking for the password. The API cancels and refunds
    // paid plans, ends every subscription and session, and deletes what is kept about the account.
    // Every value from the API is written as text, never as HTML.
    const failed = 'Your account could not be read. Please try again later.';
    const count = (number, one, many) => `${number} ${number === 1 ? one : many}`;
    const list = names => names.join(', ');
    const money = (amount, currency) => {
        const format = new Intl.NumberFormat(undefined, { style: 'currency', currency });
        return format.format(Number(amount) / 10 ** format.resolvedOptions().maximumFractionDigits);
    };
    const ask = `
<p>This closes your Stoic Dreams account on every site, and <strong>can't be undone</strong>.</p>
<p>Enter your password to close it.</p>
<webui-input-text theme="danger" name="password" type="password" label="Password" autofocus></webui-input-text>
`;
    webui.define('app-account-close', {
        preload: 'button input-text',
        constructor() {
            const t = this;
            t._message = t.template.querySelector('.message');
            t._list = t.template.querySelector('.ends');
            t._button = t.template.querySelector('webui-button');
            t._button.addEventListener('click', _ => t.ask());
        },
        connected() {
            this.load();
        },
        async load() {
            const t = this;
            const load = t._load = {};
            t.showMessage('Loading what your account has...');
            t._button.hidden = true;
            let closing;
            let message = failed;
            try {
                const resp = await webui.fetchApi('user/closing', null, 'get');
                const body = await resp.text();
                if (resp.status === 200) closing = JSON.parse(body); else message = body || failed;
            } catch { }
            if (load !== t._load) return;
            if (!closing) {
                t._list.replaceChildren();
                t.showMessage(message, true);
                return;
            }
            const plans = await Promise.all((closing.services || []).map(service => t.planText(service)));
            if (load !== t._load) return;
            t.showMessage('');
            t._list.replaceChildren(...[...plans, ...t.describe(closing)].map(text => webui.create('li', { text })));
            t._button.hidden = false;
        },
        // What happens to a paid plan, with its refund when Paddle can be asked for it now.
        async planText(service) {
            const name = `Your ${[service.name, service.plan].filter(v => v).join(' ')} plan`;
            try {
                const resp = await webui.fetchApi(`${service.service}/billing/cancel/preview`, {});
                if (resp.status === 200) {
                    const { isTrial, refund, currency } = JSON.parse(await resp.text());
                    if (isTrial) return `${name} ends now, and its trial is never charged.`;
                    return Number(refund) > 0 ? `${name} is cancelled now, and ${money(refund, currency)} is refunded.` : `${name} is cancelled now, with nothing left to refund.`;
                }
            } catch { }
            return `${name} is cancelled now, and refunded as our refund policy says.`;
        },
        describe({ newsletters, companies = [], teams = [] }) {
            const items = [];
            if (newsletters) items.push(`You are unsubscribed from ${count(newsletters, 'newsletter', 'newsletters')}.`);
            teams.forEach(team => {
                items.push(`Your Task Story team ${team.name} is deleted with everything in it${team.others ? `, for its ${count(team.others, 'other member', 'other members')} too. To keep it, hand it over to a member in Task Story first` : ''}.`);
            });
            companies.forEach(company => {
                const holds = [
                    company.domains?.length && `its domains (${list(company.domains)})`,
                    company.apps?.length && `its apps (${list(company.apps)})`,
                    company.newsletters?.length && `its newsletters with their subscribers (${list(company.newsletters)})`,
                ].filter(v => v);
                items.push(`Your company ${company.name} is deleted${holds.length ? `, with ${holds.join(', ')}` : ''}.`);
            });
            items.push(
                'Every website and app is signed out.',
                'Your name, email, password, personal Task Story items, feature requests, comments, votes, and short links are deleted.',
            );
            return items;
        },
        showMessage(value, isError) {
            const t = this;
            t._message.textContent = value;
            t._message.hidden = !value;
            t._message.toggleAttribute('error', !!isError);
        },
        ask() {
            webui.dialog({
                title: 'Close My Account',
                content: ask,
                confirm: 'Close My Account',
                cancel: 'Keep My Account',
                onconfirm: async (data, content) => {
                    const password = `${data.get('password') || ''}`;
                    if (!password) {
                        content.alert('Please enter your password');
                        return false;
                    }
                    let message = '';
                    try {
                        const resp = await webui.fetchApi('myaccount', { password }, 'DELETE');
                        if (resp.status === 200) {
                            webui.alert('Your account is closed. Thank you for the time you spent with us.', 'success');
                            await webui.loadRoles();
                            webui.navigateTo('/');
                            return true;
                        }
                        message = await resp.text();
                    } catch { }
                    content.alert(webui.escapeHtml(message || 'Your account could not be closed. Please try again later.'));
                    return false;
                }
            }).catch(() => {
                // Cancelling rejects the dialog's promise, and closes nothing.
            });
        },
        shadowTemplate: `
<h3>Close Your Account</h3>
<p>This deletes your Stoic Dreams account, which signs you in to every Stoic Dreams site and app. It can't be undone. To keep a copy of anything, get it from My Data first.</p>
<p class="message" hidden></p>
<h4>What Happens</h4>
<ul class="ends"></ul>
<h4>What We Keep</h4>
<ul>
<li>That a free trial was used, by your old account number, a code made from your email, and Paddle's customer number, so each person gets one.</li>
<li>Records of your paid plans and refunds, by those same numbers, without your name or email. Paddle.com, our reseller, keeps its own.</li>
<li>Projects, problems, solutions, and stories you added to other people's Task Story teams, and feedback you sent us, without your name.</li>
<li>Whether your email address is blocked from our emails, so it stays blocked.</li>
</ul>
<webui-button theme="danger" hidden>Close My Account</webui-button>
<style type="text/css">
:host { display:block; }
[hidden] { display:none !important; }
h3 { margin-top:0; }
h4 { margin:1.5em 0 0.5em; }
ul { padding-left:1.5em; margin-top:0; }
li { overflow-wrap:anywhere; margin-bottom:0.3em; }
.message[error] { color:var(--color-danger, inherit); }
webui-button { margin-top:var(--padding, 1em); }
</style>
`
    });
}
