import {
    n as e
} from "./dist-Cj712CnX.js";
var t = (e, n) => {
        let r = {
                type: `request`,
                ...n || e
            },
            i = e => t({}, Object.assign(r, {
                validator: e,
                inputValidator: e
            }));
        return {
            options: r,
            middleware: e => t({}, Object.assign(r, {
                middleware: e
            })),
            validator: i,
            inputValidator: i,
            client: e => t({}, Object.assign(r, {
                client: e
            })),
            server: e => t({}, Object.assign(r, {
                server: e
            }))
        }
    },
    n = t({
        type: `function`
    }).client(async ({
        next: t
    }) => {
        let n = typeof window > `u` ? null : e();
        return t({
            headers: n ? {
                Authorization: `Bearer ${n}`
            } : {}
        })
    }),
    r = t({
        type: `request`
    }),
    i = t({
        type: `function`
    });
t({
    type: `request`
});
export {
    t as i, r as n, i as r, n as t
};