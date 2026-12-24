var e = (e, t) => {
    let n = {};
    return new Intl.DateTimeFormat(`en-US`, {
        timeZone: t,
        hour12: !1,
        year: `numeric`,
        month: `2-digit`,
        day: `2-digit`,
        hour: `2-digit`,
        minute: `2-digit`,
        second: `2-digit`
    }).formatToParts(e).forEach(e => n[e.type] = e.value), n
};

function t(t, n, r = `Asia/Tbilisi`) {
    let [i, a, o] = (t || ``).split(`-`).map(Number), [s, c] = (n || `00:00`).split(`:`).map(Number);
    if (!i || !a || !o) return null;
    let l = Date.UTC(i, a - 1, o, s || 0, c || 0, 0),
        u = t => {
            let n = e(new Date(t), r);
            return Date.UTC(+n.year, n.month - 1, +n.day, +(n.hour % 24), +n.minute, +n.second) - t
        },
        d = l - u(l);
    return d = l - u(d), new Date(d)
}

function n(e) {
    let t = Math.max(0, Math.floor(e));
    return [Math.floor(t / 3600), Math.floor(t % 3600 / 60), t % 60].map(e => String(e).padStart(2, `0`)).join(`:`)
}

function r(e) {
    let t = Math.floor(Math.max(0, Math.round(e)) / 60),
        n = Math.floor(t / 60);
    return n ? `${n} სთ ${t%60} წთ` : `${t} წთ`
}
export {
    r as n, t as r, n as t
};