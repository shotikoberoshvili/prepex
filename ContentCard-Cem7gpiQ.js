import {
    t as e
} from "./link-Cl07LY_5.js";
import {
    t
} from "./image-WWAWO8TE.js";
import {
    t as n
} from "./badge-3z_7lPM5.js";
import {
    a as r,
    f as i
} from "./index-BnKzpX9I.js";
import {
    t as a
} from "./ModuleIcon-DT1YI9Pp.js";
import {
    t as o
} from "./jsx-runtime-DUvS0D8h.js";
var s = o();

function c({
    item: o
}) {
    let c = i(o.module),
        l = {
            center: `50% 50%`,
            top: `50% 0%`,
            bottom: `50% 100%`
        }[o.cover_position || `center`];
    return (0, s.jsxs)(e, {
        to: `/practice/$module/$slug`,
        params: {
            module: o.module,
            slug: o.slug
        },
        className: `group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(33,76,56,0.45)]`,
        children: [(0, s.jsx)(`div`, {
            className: `aspect-[16/10] overflow-hidden bg-[#DDEBDD]`,
            children: o.cover_image ? (0, s.jsx)(t, {
                src: o.cover_image,
                alt: o.title,
                className: `h-full w-full object-cover transition duration-500 group-hover:scale-105`,
                style: {
                    objectPosition: l
                }
            }) : (0, s.jsx)(`div`, {
                className: `flex h-full items-center justify-center text-[#347653]`,
                children: (0, s.jsx)(a, {
                    name: c ? .icon,
                    className: `h-12 w-12 opacity-60`
                })
            })
        }), (0, s.jsxs)(`div`, {
            className: `flex flex-1 flex-col p-5`,
            children: [(0, s.jsxs)(`div`, {
                className: `flex flex-wrap items-center gap-2 text-xs`,
                children: [o.category && (0, s.jsx)(n, {
                    variant: `secondary`,
                    className: `rounded-full`,
                    children: o.category
                }), o.difficulty && (0, s.jsx)(`span`, {
                    className: `text-[#778278]`,
                    children: r[o.difficulty]
                })]
            }), (0, s.jsx)(`h3`, {
                className: `mt-3 font-heading text-lg font-semibold text-[#214C38]`,
                children: o.title
            }), o.description && (0, s.jsx)(`p`, {
                className: `mt-2 line-clamp-3 text-sm text-[#778278]`,
                children: o.description
            }), (0, s.jsxs)(`span`, {
                className: `mt-auto pt-4 text-sm font-semibold text-[#347653]`,
                children: [o.module === `literary` ? `გაიგე მეტი` : `გახსნა`, ` →`]
            })]
        })]
    })
}
export {
    c as t
};