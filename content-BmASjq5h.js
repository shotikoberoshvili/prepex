import {
    T as e
} from "./index-BnKzpX9I.js";
var t = e => (e || ``).toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, `-`).replace(/^-+|-+$/g, ``);
async function n(n, r) {
    let i = t(n) || `item`,
        a = i,
        o = 1;
    for (;;) {
        if (!(await e.entities.ContentItem.filter({
                slug: a
            }, {
                limit: 2
            })).items.some(e => e.id !== r)) return a;
        o += 1, a = `${i}-${o}`
    }
}
async function r(t, n, r, i) {
    await e.entities.AuditLog.create({
        action: t,
        entity: n,
        entity_id: r,
        summary: i
    })
}

function i(e, t) {
    if (!t ? .trim()) return e;
    let n = t.trim().replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
    return { ...e,
        $or: [{
            title: {
                $regex: n,
                $options: `i`
            }
        }, {
            description: {
                $regex: n,
                $options: `i`
            }
        }, {
            category: {
                $regex: n,
                $options: `i`
            }
        }]
    }
}
var a = async (t, n = `sort_order`, r = 200) => (await e.entities.ContentItem.filter(t, {
        sort: n,
        limit: r
    })).items,
    o = e => e ? .display_name || e ? .full_name || e ? .email || ``;
export {
    n as a, i, a as n, r, o as t
};