import {
    t as e
} from "./Pipo-BecmCeSa.js";
import {
    t
} from "./proxy-CDbJP_nf.js";
import {
    t as n
} from "./AnimatePresence-BwCorTap.js";
import {
    t as r
} from "./jsx-runtime-DUvS0D8h.js";
var i = r();

function a({
    message: r,
    mood: a = `idle`,
    size: o = 110,
    className: s = ``
}) {
    return (0, i.jsxs)(`div`, {
        className: `flex items-end gap-2 ${s}`,
        children: [(0, i.jsx)(e, {
            mood: a,
            size: o,
            className: `shrink-0`
        }), (0, i.jsx)(n, {
            mode: `wait`,
            children: (0, i.jsx)(t.div, {
                initial: {
                    opacity: 0,
                    y: 8,
                    scale: .96
                },
                animate: {
                    opacity: 1,
                    y: 0,
                    scale: 1
                },
                exit: {
                    opacity: 0
                },
                className: `relative mb-8 max-w-xs rounded-[1.25rem] rounded-bl-sm border border-[#3F4440]/15 bg-[#FBF8F0] px-4 py-3 font-heading text-sm font-medium leading-relaxed text-[#26372D] shadow-[0_10px_28px_-18px_rgba(33,76,56,0.55)]`,
                children: r
            }, r)
        })]
    })
}
export {
    a as t
};