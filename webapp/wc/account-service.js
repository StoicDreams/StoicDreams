"use strict"
{
    // One paid plan of the account, such as Task Story's, with its changes and cancelling. Set `row` to its item from
    // user/subscriptions. {service}/billing decides what can be done and what it costs, as on the service's own site.
    // Paddle.com, the seller, opens its checkout only there, so changing the card is a link to it.
    // Fires `ended` when the plan is over, so the list drops it.
    const services = { taskstory: { manage: 'https://www.taskstory.com/account/subscription' } };
    // Paddle sends amounts in the currency's smallest unit, such as cents, or whole yen.
    const money = (amount, currency) => {
        const format = new Intl.NumberFormat(undefined, { style: 'currency', currency });
        return format.format(Number(amount) / 10 ** format.resolvedOptions().maximumFractionDigits);
    };
    const dollars = amount => new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD', trailingZeroDisplay: 'stripIfInteger' }).format(amount);
    const day = value => new Date(value).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    const intervals = { month: 'monthly', year: 'yearly' };
    webui.define('app-account-service', {
        preload: 'button flex',
        constructor() {
            const t = this;
            t._name = t.template.querySelector('strong');
            t._source = t.template.querySelector('.source');
            t._status = t.template.querySelector('.status');
            t._error = t.template.querySelector('.error');
            t._actions = t.template.querySelector('webui-flex');
        },
        props: {
            row: {
                get() { return this._row; },
                set(value) {
                    const t = this;
                    t._row = value;
                    t._name.textContent = value.name || 'Service';
                    t._source.textContent = ['Paid plan', value.company, value.domain].filter(v => v).join(' · ');
                    t.load();
                }
            },
        },
        // Answers with what the API said, or throws its message.
        async request(path, data) {
            const resp = await webui.fetchApi(`${this._row.service}/${path}`, data, data ? 'POST' : 'get').catch(() => null);
            const body = await resp?.text();
            if (resp?.status === 200) return JSON.parse(body);
            throw new Error(body || 'Your plan could not be reached. Please try again later.');
        },
        async load() {
            const t = this;
            const load = t._load = {};
            t._status.textContent = 'Loading your plan...';
            try {
                const [plans, billing] = await Promise.all([t.request('plans'), t.request('billing')]);
                if (load !== t._load) return;
                Object.assign(t, { _plans: plans, _billing: billing });
            } catch (ex) {
                if (load !== t._load) return;
                t._status.textContent = '';
                t.showError(ex.message);
                t._actions.replaceChildren(...t.links());
                return;
            }
            if (!t._billing.subscription) {
                t.dispatchEvent(new CustomEvent('ended'));
                return;
            }
            t.showError('');
            t.render();
        },
        showError(message) {
            this._error.textContent = message;
            this._error.hidden = !message;
        },
        // Runs one request at a time, and shows what went wrong.
        async act(handler) {
            const t = this;
            if (t._busy) return;
            t._busy = true;
            t.showError('');
            try {
                await handler();
            } catch (ex) {
                t.showError(ex.message);
            } finally {
                t._busy = false;
            }
        },
        // Makes a change, says so, and shows the plan as it is now.
        async commit(path, data, message) {
            await this.request(path, data);
            webui.alert(webui.escapeHtml(message), 'success');
            await this.load();
        },
        ask(message, handler) {
            const t = this;
            webui.dialog.confirm(`<p>${webui.escapeHtml(message)}</p>`, () => { t.act(handler); }).catch(() => {
                // Cancelling rejects the dialog's promise, and changes nothing.
            });
        },
        button(text, theme, handler) {
            const button = webui.create('webui-button', { theme, text, wrap: '' });
            button.addEventListener('click', handler);
            return button;
        },
        links() {
            const manage = services[this._row.service]?.manage;
            return manage ? [webui.create('webui-button', { theme: 'shade', href: manage, text: 'Change Card or See Details' })] : [];
        },
        planName(key) {
            return this._plans.find(p => p.key === key)?.name || key;
        },
        render() {
            const t = this;
            const { subscription: sub } = t._billing;
            t._status.textContent = `${t.planName(sub.plan)}, paid ${intervals[sub.interval]}. ${t.describe(sub)}`;
            const actions = [];
            if (sub.endsAt) {
                actions.push(t.button('Keep My Plan', 'primary', () => t.act(() => t.commit('billing/keep', {}, 'Your plan goes on.'))));
            } else {
                if (['active', 'trialing'].includes(sub.status) && t.choices().length) actions.push(t.button('Change Plan', 'primary', () => t.showChoices()));
                actions.push(t.button('Cancel Plan', 'danger', () => t.showCancel()));
            }
            actions.push(t.button('Invoices', 'shade', () => t.act(async () => { location.assign((await t.request('billing/portal', {})).url); })));
            t._actions.replaceChildren(...actions, ...t.links());
        },
        describe(sub) {
            if (sub.status === 'past_due') return 'Your last payment did not go through. Change your card to keep your plan.';
            if (sub.status === 'paused') return 'Your plan is paused because a payment did not go through. Change your card to start it again.';
            if (sub.endsAt) return `It ends on ${day(sub.endsAt)}, and you won't be charged again.`;
            if (sub.status === 'trialing') return `Your free trial ends on ${day(sub.trialEndsAt)}. Cancel before then and you pay nothing.`;
            if (sub.switchesTo) return `It switches to ${this.planName(sub.switchesTo.plan)}, paid monthly, on ${day(sub.switchesTo.at)}.`;
            return `Your next payment is on ${day(sub.renewsAt)}.`;
        },
        // Every plan and way to pay for sale but the one it has, which is offered to undo a switch.
        choices() {
            const { subscription: sub } = this._billing;
            return this._plans.filter(plan => plan.forSale).flatMap(plan => ['month', 'year'].map(interval => ({ plan, interval })))
                .filter(({ plan, interval }) => plan.key !== sub.plan || interval !== sub.interval || !!sub.switchesTo);
        },
        price({ plan, interval }) {
            const isYearly = interval === 'year';
            const each = Number(isYearly ? plan.yearlyChargePerUser : plan.monthlyChargePerUser);
            const alone = dollars(Number(isYearly ? plan.yearlyCharge : plan.monthlyCharge));
            const time = isYearly ? 'a year' : 'a month';
            return each ? `${dollars(each)} a teammate ${time}, or ${alone} with none` : `${alone} ${time}`;
        },
        showChoices() {
            const t = this;
            t.showError('');
            t._actions.replaceChildren(
                webui.create('p', { text: 'Which plan do you want? You see what it costs before anything changes.' }),
                ...t.choices().map(choice => t.button(`${choice.plan.name}: ${t.price(choice)}`, 'info', () => t.change(choice))),
                t.button('Never mind', 'shade', () => t.render()),
            );
        },
        change({ plan, interval }) {
            const t = this;
            return t.act(async () => {
                const choice = { plan: plan.key, interval };
                const cost = await t.request('billing/change/preview', choice);
                const commit = message => () => t.commit('billing/change', choice, message);
                if (cost.when === 'stay') return commit('Your plan stays yearly.')();
                // A yearly plan going monthly switches when its year ends, so nothing paid for the year is lost.
                if (cost.when === 'end') {
                    t.ask(`Switch to ${plan.name}, paid monthly, on ${day(cost.at)}? Your yearly plan stays as it is until then.`, commit(`Your plan switches to ${plan.name}, paid monthly, on ${day(cost.at)}.`));
                    return;
                }
                const seats = Number(plan.monthlyChargePerUser) ? (cost.seats ? ` for ${cost.seats} seat${cost.seats === 1 ? '' : 's'}` : ' with no teammates yet') : '';
                const now = Number(cost.dueNow) > 0 ? `You pay ${money(cost.dueNow, cost.currency)} now.` : 'You pay nothing now.';
                const next = cost.nextAt ? ` Your next payment is on ${day(cost.nextAt)}, currently ${money(cost.nextTotal, cost.currency)}.` : '';
                t.ask(`Switch to ${plan.name}, paid ${intervals[interval]}${seats}? ${now}${next}`, commit(`You are now on the ${plan.name} plan.`));
            });
        },
        // Offers both ways to cancel, with what each means.
        showCancel() {
            const t = this;
            return t.act(async () => {
                const { isTrial, endsAt, refund, isFullRefund, currency } = await t.request('billing/cancel/preview', {});
                const hasRefund = Number(refund) > 0;
                const cancel = (when, message) => () => t.act(() => t.commit('billing/cancel', { when }, message));
                const inFull = isFullRefund && hasRefund ? ' You are within 60 days of your first payment, so ending it now refunds everything you paid.' : '';
                t._actions.replaceChildren(
                    webui.create('p', { text: isTrial ? 'You won\'t be charged either way. When should your trial end?' : `You won't be charged again.${inFull} When should your plan end?` }),
                    t.button(`End on ${day(endsAt)}`, 'warning', cancel('end', `Your plan ends on ${day(endsAt)}.`)),
                    t.button(hasRefund ? `End now and refund ${money(refund, currency)}` : 'End now', 'danger', cancel('now', 'Your plan has ended.')),
                    t.button('Never mind', 'shade', () => t.render()),
                );
            });
        },
        shadowTemplate: `
<strong></strong>
<span class="source"></span>
<span class="status"></span>
<p class="error" role="alert" hidden></p>
<webui-flex wrap gap="8" align="center"></webui-flex>
<style type="text/css">
:host { display:flex; flex-direction:column; gap:0.2em; min-width:0; width:100%; }
.source, .status { opacity:0.8; font-size:0.9em; overflow-wrap:anywhere; }
.error { margin:0.5em 0 0; color:var(--color-danger, inherit); }
webui-flex { margin-top:0.6em; }
webui-flex p { flex-basis:100%; margin:0; }
</style>
`
    });
}
