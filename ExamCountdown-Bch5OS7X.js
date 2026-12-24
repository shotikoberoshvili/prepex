import {
    a as e
} from "./rolldown-runtime-BWaJ3C7D.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-DUvS0D8h.js";
import {
    t as r
} from "./useQuery-rTF_ki8_.js";
import {
    t as i
} from "./useServerFn-B9aA7elH.js";
import {
    t as a
} from "./link-Cl07LY_5.js";
import {
    t as o
} from "./proxy-CDbJP_nf.js";
import {
    x as s
} from "./index-BnKzpX9I.js";
import {
    i as c
} from "./exam-fns-tH0buieZ.js";
import {
    r as l
} from "./datetime-BSyej3yH.js";
import {
    t as u
} from "./PipoBubble-BTZ8AXXo.js";
var d = s(`CalendarClock`, [
        [`path`, {
            d: `M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5`,
            key: `1osxxc`
        }],
        [`path`, {
            d: `M16 2v4`,
            key: `4m81vk`
        }],
        [`path`, {
            d: `M8 2v4`,
            key: `1cmpym`
        }],
        [`path`, {
            d: `M3 10h5`,
            key: `r794hk`
        }],
        [`path`, {
            d: `M17.5 17.5 16 16.3V14`,
            key: `akvzfd`
        }],
        [`circle`, {
            cx: `16`,
            cy: `16`,
            r: `6`,
            key: `qoo3c4`
        }]
    ]),
    f = e(t(), 1),
    p = n(),
    m = ({
        value: e,
        label: t
    }) => (0, p.jsxs)(`div`, {
        className: `flex min-w-[64px] flex-col items-center rounded-2xl bg-white/70 px-3 py-2 ring-1 ring-[#214C38]/10`,
        children: [(0, p.jsx)(`span`, {
            className: `font-heading text-2xl font-bold tabular-nums text-[#214C38] sm:text-3xl`,
            children: String(e).padStart(2, `0`)
        }), (0, p.jsx)(`span`, {
            className: `text-[11px] uppercase tracking-wide text-[#778278]`,
            children: t
        })]
    });

function h({
    variant: e = `home`
}) {
    let t = i(c),
        {
            data: n = []
        } = r({
            queryKey: [`exam-schedules`],
            queryFn: () => t()
        }),
        [s, h] = (0, f.useState)(null);
    (0, f.useEffect)(() => {
        h(Date.now());
        let e = setInterval(() => h(Date.now()), 1e3);
        return () => clearInterval(e)
    }, []);
    let g = (0, f.useMemo)(() => {
        let e = n.map(e => ({
            s: e,
            at: l(e.exam_date, e.exam_time, e.timezone) ? .getTime()
        })).filter(e => e.at).sort((e, t) => e.at - t.at);
        return e.length ? e.find(e => e.at > (s ? ? 0)) || e[e.length - 1] : null
    }, [n, s]);
    if (s === null) return (0, p.jsx)(`div`, {
        className: `h-44 animate-pulse rounded-[1.75rem] bg-[#DDEBDD]/60`
    });
    if (!n.length) return (0, p.jsxs)(`div`, {
        className: `rounded-[1.75rem] border border-dashed border-[#214C38]/25 bg-[#FBF8F0] p-6`,
        children: [(0, p.jsxs)(`p`, {
            className: `flex items-center gap-2 font-heading text-lg font-semibold text-[#214C38]`,
            children: [(0, p.jsx)(d, {
                className: `h-5 w-5`
            }), `გამოცდის თარიღი ჯერ არ არის გამოქვეყნებული`]
        }), (0, p.jsx)(`p`, {
            className: `mt-2 text-sm text-[#778278]`,
            children: `ადმინისტრატორმა უნდა მიუთითოს გამოცდის თარიღი, რომ აქ ზუსტი დათვლა გამოჩნდეს. მოვამზადოთ ერთად სანამ ეს დრო დადგება.`
        }), (0, p.jsx)(a, {
            to: `/exam-simulator`,
            className: `mt-3 inline-block text-sm font-semibold text-[#347653]`,
            children: `სიმულაციის გახსნა →`
        })]
    });
    let _ = g && s ? Math.max(0, g.at - s) : null,
        v = _ ? ? 0,
        y = Math.floor(v / 864e5),
        b = Math.floor(v % 864e5 / 36e5),
        x = Math.floor(v % 36e5 / 6e4),
        S = Math.floor(v % 6e4 / 1e3),
        C = _ === 0,
        w = (0, p.jsxs)(o.div, {
            initial: {
                opacity: 0,
                y: 12
            },
            whileInView: {
                opacity: 1,
                y: 0
            },
            viewport: {
                once: !0
            },
            className: `relative overflow-hidden rounded-[1.75rem] border border-[#214C38]/12 bg-gradient-to-br from-[#DDEBDD] via-[#EAF1E4] to-[#F7F5EC] p-6 shadow-[0_24px_60px_-40px_rgba(33,76,56,0.65)] sm:p-8`,
            children: [(0, p.jsx)(o.span, {
                "aria-hidden": !0,
                className: `pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#A9C3AE]/40 blur-2xl`,
                animate: {
                    scale: [1, 1.12, 1],
                    opacity: [.5, .75, .5]
                },
                transition: {
                    duration: 9,
                    repeat: 1 / 0,
                    ease: `easeInOut`
                }
            }), (0, p.jsx)(`p`, {
                className: `text-xs font-semibold uppercase tracking-[0.18em] text-[#347653]`,
                children: `გამოცდამდე დარჩა`
            }), (0, p.jsxs)(`h3`, {
                className: `mt-1 font-heading text-xl font-semibold text-[#214C38]`,
                children: [g ? .s.name, g ? .s.subject ? ` · ${g.s.subject}` : ``]
            }), s === null ? (0, p.jsx)(`div`, {
                className: `mt-4 h-16 w-56 animate-pulse rounded-2xl bg-white/60`
            }) : C ? (0, p.jsx)(`p`, {
                className: `mt-3 font-heading text-2xl font-bold text-[#214C38]`,
                children: `გამოცდის დრო დადგა — წარმატებები!`
            }) : (0, p.jsxs)(p.Fragment, {
                children: [(0, p.jsxs)(`p`, {
                    className: `mt-2 font-heading text-4xl font-bold text-[#214C38] sm:text-5xl`,
                    children: [y, ` `, (0, p.jsx)(`span`, {
                        className: `text-lg font-medium text-[#347653]`,
                        children: `დღე`
                    })]
                }), (0, p.jsxs)(`div`, {
                    className: `mt-4 flex flex-wrap gap-2`,
                    children: [(0, p.jsx)(m, {
                        value: b,
                        label: `საათი`
                    }), (0, p.jsx)(m, {
                        value: x,
                        label: `წუთი`
                    }), (0, p.jsx)(m, {
                        value: S,
                        label: `წამი`
                    })]
                })]
            }), (0, p.jsxs)(`p`, {
                className: `mt-4 text-xs text-[#778278]`,
                children: [g ? .s.exam_date, ` · `, g ? .s.exam_time, ` (`, g ? .s.timezone || `Asia/Tbilisi`, `)`]
            }), e === `home` && (0, p.jsx)(a, {
                to: `/exam-simulator`,
                className: `mt-3 inline-block text-sm font-semibold text-[#347653]`,
                children: `სრული სიმულაცია →`
            })]
        });
    return e === `dashboard` ? (0, p.jsxs)(`div`, {
        className: `space-y-3`,
        children: [w, (0, p.jsx)(u, {
            mood: `encourage`,
            size: 86,
            message: `დრო შენს მხარესაა — დაიწყე მომზადება დღეს!`
        })]
    }) : (0, p.jsxs)(`div`, {
        className: `grid items-center gap-6 md:grid-cols-[1.4fr_1fr]`,
        children: [w, (0, p.jsx)(u, {
            mood: `encourage`,
            size: 140,
            message: `დრო შენს მხარესაა — დაიწყე მომზადება დღეს!`
        })]
    })
}
export {
    h as t
};