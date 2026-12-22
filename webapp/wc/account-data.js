"use strict"
{
    // Gives a signed-in user a copy of everything kept about their account, as a JSON file.
    const failed = 'Your data could not be prepared. Please try again later.';
    const ask = `
<p>Enter your password to get a copy of your data.</p>
<webui-input-text theme="primary" name="password" type="password" label="Password" autofocus></webui-input-text>
`;
    webui.define('app-account-data', {
        preload: 'button input-text',
        constructor() {
            const t = this;
            t.template.querySelector('webui-button').addEventListener('click', _ => t.ask());
        },
        ask() {
            const t = this;
            webui.dialog({
                title: 'Get My Data',
                content: ask,
                confirm: 'Get My Data',
                cancel: 'Cancel',
                onconfirm: async (data, content) => {
                    const password = `${data.get('password') || ''}`;
                    if (!password) {
                        content.alert('Please enter your password');
                        return false;
                    }
                    let message = failed;
                    try {
                        const resp = await webui.fetchApi('user/data', { password });
                        const body = await resp.text();
                        if (resp.status === 200) {
                            t.save(body);
                            webui.alert('Your data was saved to your downloads.', 'success');
                            return true;
                        }
                        message = body || failed;
                    } catch { }
                    content.alert(webui.escapeHtml(message));
                    return false;
                }
            }).catch(() => {
                // Cancelling rejects the dialog's promise.
            });
        },
        save(body) {
            const url = URL.createObjectURL(new Blob([JSON.stringify(JSON.parse(body), null, 2)], { type: 'application/json' }));
            const link = webui.create('a', { href: url, download: `stoic-dreams-data-${new Date().toISOString().slice(0, 10)}.json` });
            document.body.appendChild(link);
            link.click();
            link.remove();
            // The browser reads it after the click, so it is let go once this page is left.
            window.addEventListener('pagehide', () => URL.revokeObjectURL(url), { once: true });
        },
        shadowTemplate: `
<h3>Get a Copy of Your Data</h3>
<p>Download everything we keep about your account, from every Stoic Dreams site, as one file you can read or give to another service. It is ready right away.</p>
<p>It has:</p>
<ul>
<li>Your name, email, sign-ins, and the sites and apps you allowed</li>
<li>Your newsletters, paid plans, and refunds</li>
<li>Your companies with their domains, apps, and newsletters, and your short links</li>
<li>Your Task Story teams, projects, problems, solutions, tasks, and stories</li>
<li>Your feature requests, comments, votes, and feedback</li>
<li>Where your account was used from in the last 90 days</li>
</ul>
<p>Passwords and other people's details are left out. Paddle.com, which sells our paid plans, keeps your payment details itself.</p>
<webui-button theme="primary">Get My Data</webui-button>
<style type="text/css">
:host { display:block; }
h3 { margin-top:0; }
ul { padding-left:1.5em; }
</style>
`
    });
}
