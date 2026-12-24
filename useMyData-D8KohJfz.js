import {
    t as e
} from "./useQuery-rTF_ki8_.js";
import {
    S as t,
    T as n
} from "./index-BnKzpX9I.js";

function r() {
    let {
        user: r
    } = t();
    return e({
        queryKey: [`my-attempts`, r ? .id],
        enabled: !!r,
        queryFn: async () => (await n.entities.Attempt.filter({
            created_by_id: r.id
        }, {
            sort: `-created_date`,
            limit: 300
        })).items
    })
}

function i() {
    return e({
        queryKey: [`published-counts`],
        queryFn: async () => {
            let e = await n.entities.ContentItem.aggregate({
                query: {
                    status: `published`
                },
                groupBy: `module`
            });
            return Object.fromEntries(e.rows.map(e => [e.module, e.count]))
        }
    })
}

function a(e = [], t = {}) {
    let n = {};
    return e.forEach(e => {
        (n[e.module] || = new Set).add(e.content_id)
    }), Object.fromEntries(Object.keys(t).map(e => [e, {
        done: Math.min(n[e] ? .size || 0, t[e]),
        total: t[e]
    }]))
}
export {
    r as n, i as r, a as t
};