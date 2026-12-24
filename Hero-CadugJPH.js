import {
    t as e
} from "./link-Cl07LY_5.js";
import {
    t
} from "./proxy-CDbJP_nf.js";
import {
    O as n,
    x as r
} from "./index-BnKzpX9I.js";
import {
    t as i
} from "./image-WWAWO8TE.js";
import {
    t as a
} from "./PipoBubble-BTZ8AXXo.js";
import {
    t as o
} from "./jsx-runtime-DUvS0D8h.js";
var s = r(`BookOpen`, [
        [`path`, {
            d: `M12 7v14`,
            key: `1akyts`
        }],
        [`path`, {
            d: `M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,
            key: `ruj8y`
        }]
    ]),
    c = r(`Sparkles`, [
        [`path`, {
            d: `M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z`,
            key: `4pj2yx`
        }],
        [`path`, {
            d: `M20 3v4`,
            key: `1olli1`
        }],
        [`path`, {
            d: `M22 5h-4`,
            key: `1gvqau`
        }],
        [`path`, {
            d: `M4 17v2`,
            key: `vumght`
        }],
        [`path`, {
            d: `M5 18H3`,
            key: `zchphs`
        }]
    ]),
    l = r(`Star`, [
        [`path`, {
            d: `M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,
            key: `r04s7s`
        }]
    ]),
    u = {
        subtitle: `მოემზადე უფრო ჭკვიანურად`,
        title: `მოემზადე გამოცდებისთვის უფრო ჭკვიანურად.`,
        description: `PREPEX გეხმარება ქართულ ენასა და ლიტერატურაში მომზადებაში — ივარჯიშე, გაიაზრე, აღმოაჩინე შეცდომები და მიუახლოვდი შენს მიზანს.`,
        primary_label: `დაიწყე სწავლა`,
        primary_href: `/register`,
        secondary_label: `გაიგე მეტი`,
        secondary_href: `/about`,
        image_url: ``,
        image_alt: ``,
        show_image: !1,
        show_character: !0,
        align: `left`,
        image_side: `right`
    },
    d = o(),
    f = e => /^https?:\/\//i.test(e || ``),
    p = e => typeof e == `string` && e.startsWith(`/`) && !e.startsWith(`//`);

function m({
    href: t,
    label: r,
    variant: i,
    className: a
}) {
    return !r || !t ? null : p(t) ? (0, d.jsx)(n, {
        asChild: !0,
        size: `lg`,
        variant: i,
        className: a,
        children: (0, d.jsx)(e, {
            to: t,
            children: r
        })
    }) : (0, d.jsx)(n, {
        asChild: !0,
        size: `lg`,
        variant: i,
        className: a,
        children: (0, d.jsx)(`a`, {
            href: t,
            target: f(t) ? `_blank` : void 0,
            rel: f(t) ? `noreferrer` : void 0,
            children: r
        })
    })
}

function h({
    url: e,
    alt: n
}) {
    return (0, d.jsxs)(`div`, {
        className: `relative flex items-center justify-center`,
        children: [(0, d.jsx)(`div`, {
            className: `absolute h-72 w-72 rounded-full bg-[#DDEBDD] sm:h-96 sm:w-96`,
            "aria-hidden": !0
        }), (0, d.jsx)(t.div, {
            initial: {
                opacity: 0,
                scale: .95
            },
            animate: {
                opacity: 1,
                scale: 1
            },
            transition: {
                duration: .7
            },
            className: `relative h-72 w-72 overflow-hidden rounded-full border-4 border-white shadow-[0_30px_60px_-30px_rgba(33,76,56,0.5)] sm:h-96 sm:w-96`,
            children: (0, d.jsx)(i, {
                src: e,
                alt: n || ``,
                fittingType: `fill`,
                className: `h-full w-full`
            })
        })]
    })
}

function g() {
    return (0, d.jsxs)(`div`, {
        className: `relative flex min-h-[340px] items-center justify-center`,
        children: [(0, d.jsx)(`div`, {
            className: `absolute h-72 w-72 rounded-full bg-[#DDEBDD] sm:h-96 sm:w-96`,
            "aria-hidden": !0
        }), (0, d.jsx)(t.div, {
            className: `absolute left-4 top-8 rounded-2xl bg-white p-3 shadow-lg`,
            animate: {
                y: [0, -8, 0]
            },
            transition: {
                repeat: 1 / 0,
                duration: 4
            },
            "aria-hidden": !0,
            children: (0, d.jsx)(s, {
                className: `h-6 w-6 text-[#347653]`
            })
        }), (0, d.jsx)(t.div, {
            className: `absolute bottom-10 right-4 rounded-2xl bg-white p-3 shadow-lg`,
            animate: {
                y: [0, 8, 0]
            },
            transition: {
                repeat: 1 / 0,
                duration: 5
            },
            "aria-hidden": !0,
            children: (0, d.jsx)(l, {
                className: `h-6 w-6 text-[#347653]`
            })
        }), (0, d.jsx)(a, {
            mood: `greet`,
            size: 260,
            message: `გამარჯობა! მე პიპო ვარ. ერთად მოვემზადოთ?`,
            className: `relative flex-col items-center sm:flex-row`
        })]
    })
}

function _({
    content: e
}) {
    let n = { ...u,
            ...e || {}
        },
        r = n.align === `center`,
        i = n.show_image && n.image_url ? (0, d.jsx)(h, {
            url: n.image_url,
            alt: n.image_alt
        }) : n.show_character ? (0, d.jsx)(g, {}) : null;
    return (0, d.jsxs)(`section`, {
        className: `relative overflow-hidden`,
        children: [(0, d.jsx)(`div`, {
            className: `absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#DDEBDD] blur-3xl`,
            "aria-hidden": !0
        }), (0, d.jsxs)(`div`, {
            className: `relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-24 ${r?``:`grid items-center gap-8 lg:grid-cols-2`}`,
            children: [(0, d.jsxs)(t.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .6
                },
                className: r ? `mx-auto max-w-3xl text-center` : ``,
                children: [n.subtitle && (0, d.jsxs)(`span`, {
                    className: `inline-flex items-center gap-2 rounded-full bg-[#DDEBDD] px-4 py-1.5 text-sm font-medium text-[#214C38]`,
                    children: [(0, d.jsx)(c, {
                        className: `h-4 w-4`
                    }), n.subtitle]
                }), (0, d.jsx)(`h1`, {
                    className: `mt-5 font-heading text-4xl font-bold leading-tight text-[#214C38] sm:text-5xl lg:text-[3.4rem]`,
                    children: n.title
                }), n.description && (0, d.jsx)(`p`, {
                    className: `mt-5 text-lg leading-relaxed text-[#778278] ${r?`mx-auto max-w-2xl`:`max-w-xl`}`,
                    children: n.description
                }), (0, d.jsxs)(`div`, {
                    className: `mt-8 flex flex-wrap gap-3 ${r?`justify-center`:``}`,
                    children: [(0, d.jsx)(m, {
                        href: n.primary_href,
                        label: n.primary_label,
                        className: `rounded-full px-7`
                    }), (0, d.jsx)(m, {
                        href: n.secondary_href,
                        label: n.secondary_label,
                        variant: `outline`,
                        className: `rounded-full border-[#347653]/40 bg-white/60 px-7`
                    })]
                })]
            }), i && (r ? (0, d.jsx)(`div`, {
                className: `mt-12 flex justify-center`,
                children: i
            }) : (0, d.jsx)(`div`, {
                className: n.image_side === `left` ? `lg:order-first` : ``,
                children: i
            }))]
        })]
    })
}
export {
    u as n, _ as t
};