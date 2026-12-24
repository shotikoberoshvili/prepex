import {
    t as e
} from "./link-Cl07LY_5.js";
import {
    l as t,
    o as n,
    x as r
} from "./index-BnKzpX9I.js";
import {
    t as i
} from "./timer-C0oKAz7K.js";
import {
    t as a
} from "./proxy-CDbJP_nf.js";
import {
    t as o
} from "./ModuleIcon-DT1YI9Pp.js";
import {
    t as s
} from "./jsx-runtime-DUvS0D8h.js";
var c = r(`ArrowUpRight`, [
        [`path`, {
            d: `M7 7h10v10`,
            key: `1tivn9`
        }],
        [`path`, {
            d: `M7 17 17 7`,
            key: `1vkiza`
        }]
    ]),
    l = s();

function u({
    includeExam: r = !1
}) {
    let s = r ? [...t.map(e => ({ ...e,
        to: `/practice/${e.key}`,
        params: {
            module: e.key
        }
    })), { ...n,
        params: void 0
    }] : t.map(e => ({ ...e,
        to: `/practice/${e.key}`,
        params: {
            module: e.key
        }
    }));
    return (0, l.jsxs)(`section`, {
        className: `mx-auto max-w-7xl px-4 py-16 sm:px-6`,
        children: [(0, l.jsx)(`h2`, {
            className: `font-heading text-3xl font-bold text-[#214C38]`,
            children: `სასწავლო მიმართულებები`
        }), (0, l.jsx)(`p`, {
            className: `mt-2 max-w-2xl text-[#778278]`,
            children: r ? `ექვსი მიმართულება, რომელიც ფარავს მომზადების ყველა მნიშვნელოვან ნაწილს.` : `ხუთი მოდული, რომელიც ფარავს მომზადების ყველა მნიშვნელოვან ნაწილს.`
        }), (0, l.jsx)(`div`, {
            className: `mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3`,
            children: s.map((t, n) => (0, l.jsx)(a.div, {
                initial: {
                    opacity: 0,
                    y: 16
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                transition: {
                    delay: n * .05
                },
                children: (0, l.jsxs)(e, {
                    to: t.to,
                    params: t.params,
                    className: `group block h-full rounded-3xl border p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(33,76,56,0.45)] ${t.key===`exam`?`border-[#214C38]/20 bg-gradient-to-br from-[#DDEBDD] to-[#F7F5EC]`:`border-border bg-white`}`,
                    children: [(0, l.jsx)(`div`, {
                        className: `flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DDEBDD] text-[#347653] transition group-hover:bg-[#347653] group-hover:text-white`,
                        children: t.key === `exam` ? (0, l.jsx)(i, {
                            className: `h-7 w-7`
                        }) : (0, l.jsx)(o, {
                            name: t.icon,
                            className: `h-7 w-7`
                        })
                    }), (0, l.jsx)(`h3`, {
                        className: `mt-5 font-heading text-xl font-semibold text-[#214C38]`,
                        children: t.title
                    }), (0, l.jsx)(`p`, {
                        className: `mt-2 text-sm leading-relaxed text-[#778278]`,
                        children: t.desc
                    }), (0, l.jsxs)(`span`, {
                        className: `mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#347653]`,
                        children: [`გახსნა `, (0, l.jsx)(c, {
                            className: `h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5`
                        })]
                    })]
                })
            }, t.key))
        })]
    })
}
export {
    c as n, u as t
};