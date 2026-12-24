import {
    a as e
} from "./rolldown-runtime-BWaJ3C7D.js";
import {
    O as t,
    S as n,
    j as r,
    l as i,
    x as a
} from "./index-BnKzpX9I.js";
import {
    n as o,
    t as s
} from "./jsx-runtime-DUvS0D8h.js";
import {
    t as c
} from "./link-Cl07LY_5.js";
import {
    t as l
} from "./x-B06ONfKS.js";
import {
    a as u,
    i as d,
    n as f,
    r as p,
    t as m
} from "./siteLinks-BdWfy7IS.js";
import {
    t as h
} from "./mail-DEEYV1To.js";
import {
    t as g
} from "./useServerFn-B9aA7elH.js";
import {
    t as _
} from "./AnimatePresence-BwCorTap.js";
import {
    t as v
} from "./proxy-CDbJP_nf.js";
import {
    t as y
} from "./loader-circle-BtVD8Ur8.js";
import {
    t as b
} from "./send-HU0ZzGKv.js";
import {
    t as x
} from "./Pipo-BecmCeSa.js";
import {
    n as S,
    t as C
} from "./createServerFn-PIEGNK4d.js";
var w = a(`Menu`, [
        [`line`, {
            x1: `4`,
            x2: `20`,
            y1: `12`,
            y2: `12`,
            key: `1e0a9i`
        }],
        [`line`, {
            x1: `4`,
            x2: `20`,
            y1: `6`,
            y2: `6`,
            key: `1owob3`
        }],
        [`line`, {
            x1: `4`,
            x2: `20`,
            y1: `18`,
            y2: `18`,
            key: `yk5zj1`
        }]
    ]),
    T = a(`MessageCircle`, [
        [`path`, {
            d: `M7.9 20A9 9 0 1 0 4 16.1L2 22Z`,
            key: `vv11sd`
        }]
    ]),
    E = e(o(), 1),
    D = s();

function O({
    light: e = !1
}) {
    return (0, D.jsxs)(`span`, {
        className: `flex items-center gap-2.5`,
        children: [(0, D.jsx)(`img`, {
            src: `https://media.base44.com/images/public/user_6b259f0b88bd190fb0bc0d43/a99088558ce5949db1cbed68d275dce9_logoprepex.png`,
            alt: `PREPEX`,
            className: `h-10 w-10 rounded-xl bg-white object-contain`
        }), (0, D.jsx)(`span`, {
            className: `font-heading text-xl font-bold tracking-wide ${e?`text-white`:`text-[#214C38]`}`,
            children: `PREPEX`
        })]
    })
}
var k = [{
    to: `/`,
    label: `მთავარი`
}, {
    to: `/practice`,
    label: `პრაქტიკა`
}, {
    to: `/exam-simulator`,
    label: `გამოცდის სიმულაცია`
}, {
    to: `/about`,
    label: `ჩვენ შესახებ`
}, {
    to: `/contact`,
    label: `კონტაქტი`
}];

function A() {
    let [e, r] = (0, E.useState)(!1), {
        user: i,
        isAuthenticated: a,
        isLoadingAuth: o
    } = n(), s = `rounded-full px-3 py-2 text-sm font-medium text-[#26372D] transition hover:bg-[#DDEBDD]`;
    return (0, D.jsxs)(`header`, {
        className: `sticky top-0 z-40 border-b border-border/70 bg-[#F7F5EC]/85 backdrop-blur-md`,
        children: [(0, D.jsxs)(`div`, {
            className: `mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6`,
            children: [(0, D.jsx)(c, {
                to: `/`,
                "aria-label": `PREPEX`,
                children: (0, D.jsx)(O, {})
            }), (0, D.jsx)(`nav`, {
                className: `hidden items-center gap-1 lg:flex`,
                "aria-label": `მთავარი ნავიგაცია`,
                children: k.map(e => (0, D.jsx)(c, {
                    to: e.to,
                    className: s,
                    activeProps: {
                        className: s + ` bg-[#DDEBDD]`
                    },
                    activeOptions: {
                        exact: e.to === `/`
                    },
                    children: e.label
                }, e.to))
            }), (0, D.jsx)(`div`, {
                className: `hidden items-center gap-2 lg:flex`,
                children: !o && a ? (0, D.jsxs)(D.Fragment, {
                    children: [i ? .role === `admin` && (0, D.jsx)(t, {
                        asChild: !0,
                        variant: `outline`,
                        className: `rounded-full`,
                        children: (0, D.jsx)(c, {
                            to: `/admin`,
                            children: `ადმინი`
                        })
                    }), (0, D.jsx)(t, {
                        asChild: !0,
                        className: `rounded-full`,
                        children: (0, D.jsx)(c, {
                            to: `/dashboard`,
                            children: `ჩემი გვერდი`
                        })
                    })]
                }) : (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsx)(t, {
                        asChild: !0,
                        variant: `ghost`,
                        className: `rounded-full`,
                        children: (0, D.jsx)(c, {
                            to: `/login`,
                            children: `შესვლა`
                        })
                    }), (0, D.jsx)(t, {
                        asChild: !0,
                        className: `rounded-full`,
                        children: (0, D.jsx)(c, {
                            to: `/register`,
                            children: `რეგისტრაცია`
                        })
                    })]
                })
            }), (0, D.jsx)(`button`, {
                className: `rounded-full p-2 lg:hidden`,
                onClick: () => r(!e),
                "aria-label": `მენიუ`,
                "aria-expanded": e,
                children: e ? (0, D.jsx)(l, {}) : (0, D.jsx)(w, {})
            })]
        }), e && (0, D.jsxs)(`div`, {
            className: `border-t border-border bg-[#F7F5EC] px-4 pb-4 lg:hidden`,
            children: [(0, D.jsx)(`nav`, {
                className: `flex flex-col py-2`,
                children: k.map(e => (0, D.jsx)(c, {
                    to: e.to,
                    onClick: () => r(!1),
                    className: `rounded-xl px-3 py-3 font-medium`,
                    children: e.label
                }, e.to))
            }), (0, D.jsx)(`div`, {
                className: `flex gap-2`,
                children: a ? (0, D.jsx)(t, {
                    asChild: !0,
                    className: `w-full rounded-full`,
                    children: (0, D.jsx)(c, {
                        to: `/dashboard`,
                        children: `ჩემი გვერდი`
                    })
                }) : (0, D.jsxs)(D.Fragment, {
                    children: [(0, D.jsx)(t, {
                        asChild: !0,
                        variant: `outline`,
                        className: `flex-1 rounded-full`,
                        children: (0, D.jsx)(c, {
                            to: `/login`,
                            children: `შესვლა`
                        })
                    }), (0, D.jsx)(t, {
                        asChild: !0,
                        className: `flex-1 rounded-full`,
                        children: (0, D.jsx)(c, {
                            to: `/register`,
                            children: `რეგისტრაცია`
                        })
                    })]
                })
            })]
        })]
    })
}

function j() {
    return (0, D.jsxs)(`footer`, {
        className: `mt-24 bg-[#214C38] text-white`,
        children: [(0, D.jsxs)(`div`, {
            className: `mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4`,
            children: [(0, D.jsxs)(`div`, {
                className: `md:col-span-2`,
                children: [(0, D.jsx)(O, {
                    light: !0
                }), (0, D.jsx)(`p`, {
                    className: `mt-4 max-w-sm text-sm text-white/70`,
                    children: `მოემზადე უფრო ჭკვიანურად. ქართული ენისა და ლიტერატურის მომზადების პლატფორმა ერთიანი ეროვნული გამოცდებისთვის.`
                }), (0, D.jsxs)(`div`, {
                    className: `mt-5 flex items-center gap-3`,
                    children: [(0, D.jsx)(`a`, {
                        href: p,
                        target: `_blank`,
                        rel: `noreferrer`,
                        "aria-label": `PREPEX Instagram`,
                        className: `flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20`,
                        children: (0, D.jsx)(d, {
                            className: `h-5 w-5`
                        })
                    }), (0, D.jsx)(`a`, {
                        href: f,
                        target: `_blank`,
                        rel: `noreferrer`,
                        "aria-label": `PREPEX Facebook`,
                        className: `flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20`,
                        children: (0, D.jsx)(u, {
                            className: `h-5 w-5`
                        })
                    }), (0, D.jsx)(`a`, {
                        href: `mailto:${m}`,
                        "aria-label": `ელფოსტა`,
                        className: `flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20`,
                        children: (0, D.jsx)(h, {
                            className: `h-5 w-5`
                        })
                    })]
                }), (0, D.jsx)(`a`, {
                    href: `mailto:${m}`,
                    className: `mt-3 inline-block text-sm text-white/70 transition hover:text-white`,
                    children: m
                })]
            }), (0, D.jsxs)(`div`, {
                children: [(0, D.jsx)(`h3`, {
                    className: `mb-3 font-semibold`,
                    children: `მიმართულებები`
                }), (0, D.jsx)(`ul`, {
                    className: `space-y-2 text-sm text-white/70`,
                    children: i.map(e => (0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/practice/$module`,
                            params: {
                                module: e.key
                            },
                            className: `hover:text-white`,
                            children: e.title
                        })
                    }, e.key))
                })]
            }), (0, D.jsxs)(`div`, {
                children: [(0, D.jsx)(`h3`, {
                    className: `mb-3 font-semibold`,
                    children: `პლატფორმა`
                }), (0, D.jsxs)(`ul`, {
                    className: `space-y-2 text-sm text-white/70`,
                    children: [(0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/practice`,
                            className: `hover:text-white`,
                            children: `პრაქტიკა`
                        })
                    }), (0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/exam-simulator`,
                            className: `hover:text-white`,
                            children: `გამოცდის სიმულაცია`
                        })
                    }), (0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/about`,
                            className: `hover:text-white`,
                            children: `ჩვენ შესახებ`
                        })
                    }), (0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/contact`,
                            className: `hover:text-white`,
                            children: `კონტაქტი`
                        })
                    }), (0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/login`,
                            className: `hover:text-white`,
                            children: `შესვლა`
                        })
                    }), (0, D.jsx)(`li`, {
                        children: (0, D.jsx)(c, {
                            to: `/register`,
                            className: `hover:text-white`,
                            children: `რეგისტრაცია`
                        })
                    })]
                })]
            })]
        }), (0, D.jsx)(`div`, {
            className: `border-t border-white/10 py-5 text-center text-xs text-white/50`,
            children: `© PREPEX. ყველა უფლება დაცულია.`
        })]
    })
}
var M = C({
        method: `POST`
    }).handler(S(`f086b329bb9d6d8bbb0fab83d9801358fc29ea7bd599eecb06b51e5310679e10`)),
    N = `გამარჯობა! მე PIPO ვარ — PREPEX-ის ასისტენტი. მკითხე პლატფორმის, სავარჯიშოების, Streak-ის, რეგისტრაციის ან პროფილის შესახებ.`,
    P = [`როგორ დავიწყო?`, `რა არის Streak?`, `სად არის გამოცდის სიმულატორი?`];

function F() {
    let [e, t] = (0, E.useState)(!1), [n, r] = (0, E.useState)(!0), [i, a] = (0, E.useState)(``), [o, s] = (0, E.useState)(!1), [c, u] = (0, E.useState)([{
        role: `assistant`,
        content: N
    }]), d = g(M), f = (0, E.useRef)(null), p = (0, E.useRef)(null);
    (0, E.useEffect)(() => {
        e && f.current ? .scrollIntoView({
            block: `end`,
            behavior: `smooth`
        })
    }, [c, o, e]), (0, E.useEffect)(() => {
        e && p.current ? .focus()
    }, [e]), (0, E.useEffect)(() => {
        let e = e => e.key === `Escape` && t(!1);
        return window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e)
    }, []);
    let m = async e => {
        let t = (e ? ? i).trim();
        if (!t || o) return;
        a(``), r(!1);
        let n = [...c, {
            role: `user`,
            content: t
        }];
        u(n), s(!0);
        try {
            let e = n.slice(-7, -1).map(e => ({
                    role: e.role,
                    content: e.content
                })),
                r = await d({
                    data: {
                        message: t.slice(0, 500),
                        history: e
                    }
                });
            u(e => [...e, {
                role: `assistant`,
                content: r ? .reply || `ბოდიში, ვერ ვუპასუხე. სცადე თავიდან.`
            }])
        } catch {
            u(e => [...e, {
                role: `assistant`,
                content: `ბოდიში, კავშირი ვერ დავამყარე. სცადე ცოტა ხანში.`
            }])
        } finally {
            s(!1)
        }
    };
    return (0, D.jsxs)(D.Fragment, {
        children: [(0, D.jsx)(_, {
            children: e && (0, D.jsxs)(v.div, {
                initial: {
                    opacity: 0,
                    y: 16,
                    scale: .98
                },
                animate: {
                    opacity: 1,
                    y: 0,
                    scale: 1
                },
                exit: {
                    opacity: 0,
                    y: 16,
                    scale: .98
                },
                transition: {
                    duration: .22
                },
                className: `fixed inset-x-3 bottom-3 z-50 flex h-[min(74vh,560px)] flex-col overflow-hidden rounded-[1.5rem] border border-[#214C38]/15 bg-[#FBF8F0] shadow-[0_30px_70px_-30px_rgba(33,76,56,0.55)] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:h-[540px] sm:w-[380px]`,
                role: `dialog`,
                "aria-label": `PIPO ასისტენტი`,
                children: [(0, D.jsxs)(`div`, {
                    className: `flex items-center gap-3 border-b border-[#214C38]/10 bg-[#214C38] px-4 py-3 text-white`,
                    children: [(0, D.jsx)(`div`, {
                        className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7F5EC]`,
                        children: (0, D.jsx)(x, {
                            size: 34,
                            mood: `happy`,
                            glow: 1
                        })
                    }), (0, D.jsxs)(`div`, {
                        className: `min-w-0 flex-1`,
                        children: [(0, D.jsx)(`p`, {
                            className: `font-heading text-sm font-semibold`,
                            children: `PIPO`
                        }), (0, D.jsx)(`p`, {
                            className: `truncate text-[11px] text-white/70`,
                            children: `PREPEX-ის ასისტენტი · ონლაინ`
                        })]
                    }), (0, D.jsx)(`button`, {
                        onClick: () => t(!1),
                        className: `rounded-full p-1.5 transition hover:bg-white/10`,
                        "aria-label": `ჩატის დახურვა`,
                        children: (0, D.jsx)(l, {
                            className: `h-5 w-5`
                        })
                    })]
                }), (0, D.jsxs)(`div`, {
                    className: `flex-1 space-y-3 overflow-y-auto px-3 py-4`,
                    children: [c.map((e, t) => (0, D.jsx)(`div`, {
                        className: `flex ${e.role===`user`?`justify-end`:`justify-start`}`,
                        children: (0, D.jsx)(`div`, {
                            className: `max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${e.role===`user`?`rounded-br-sm bg-[#347653] text-white`:`rounded-bl-sm border border-[#214C38]/10 bg-white text-[#26372D]`}`,
                            children: e.content
                        })
                    }, t)), o && (0, D.jsx)(`div`, {
                        className: `flex justify-start`,
                        children: (0, D.jsxs)(`div`, {
                            className: `flex items-center gap-2 rounded-2xl rounded-bl-sm border border-[#214C38]/10 bg-white px-3.5 py-2.5 text-sm text-[#778278]`,
                            children: [(0, D.jsx)(y, {
                                className: `h-4 w-4 animate-spin`
                            }), ` PIPO ფიქრობს…`]
                        })
                    }), c.length === 1 && !o && (0, D.jsx)(`div`, {
                        className: `flex flex-wrap gap-2 pt-1`,
                        children: P.map(e => (0, D.jsx)(`button`, {
                            onClick: () => m(e),
                            className: `rounded-full border border-[#347653]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#214C38] transition hover:bg-[#DDEBDD]`,
                            children: e
                        }, e))
                    }), (0, D.jsx)(`div`, {
                        ref: f
                    })]
                }), (0, D.jsxs)(`form`, {
                    onSubmit: e => {
                        e.preventDefault(), m()
                    },
                    className: `flex items-end gap-2 border-t border-[#214C38]/10 bg-white px-3 py-3`,
                    children: [(0, D.jsx)(`textarea`, {
                        ref: p,
                        value: i,
                        onChange: e => a(e.target.value),
                        onKeyDown: e => {
                            e.key === `Enter` && !e.shiftKey && (e.preventDefault(), m())
                        },
                        rows: 1,
                        maxLength: 500,
                        placeholder: `დაწერე კითხვა…`,
                        "aria-label": `შეტყობინება`,
                        className: `max-h-24 min-h-[42px] flex-1 resize-none rounded-2xl border border-input bg-[#FBF8F0] px-3 py-2.5 text-sm outline-none focus-visible:ring-1 focus-visible:ring-ring`
                    }), (0, D.jsx)(`button`, {
                        type: `submit`,
                        disabled: o || !i.trim(),
                        "aria-label": `გაგზავნა`,
                        className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#347653] text-white transition hover:bg-[#214C38] disabled:opacity-40`,
                        children: (0, D.jsx)(b, {
                            className: `h-4 w-4`
                        })
                    })]
                })]
            })
        }), !e && (0, D.jsxs)(`div`, {
            className: `fixed bottom-4 left-4 z-50 flex items-end gap-2 sm:bottom-6 sm:left-6`,
            children: [(0, D.jsxs)(`button`, {
                onClick: () => {
                    t(!0), r(!1)
                },
                "aria-label": e ? `PIPO-ს ჩატის დახურვა` : `PIPO-ს გახსნა`,
                "aria-expanded": e,
                className: `relative flex h-16 w-16 items-center justify-center rounded-full border border-[#214C38]/15 bg-[#FBF8F0] shadow-[0_14px_30px_-12px_rgba(33,76,56,0.6)] transition hover:scale-105 active:scale-95`,
                children: [(0, D.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: `absolute inset-0 animate-ping rounded-full bg-[#DDEBDD]/60`
                }), (0, D.jsx)(x, {
                    size: 54,
                    mood: e ? `happy` : `greet`,
                    glow: 1
                }), !e && (0, D.jsx)(`span`, {
                    className: `absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#347653] text-[10px] font-bold text-white`,
                    children: `1`
                })]
            }), n && (0, D.jsxs)(`button`, {
                onClick: () => {
                    t(!0), r(!1)
                },
                className: `mb-1 hidden max-w-[190px] rounded-2xl rounded-bl-sm border border-[#214C38]/10 bg-white px-3 py-2 text-left text-xs font-medium leading-snug text-[#26372D] shadow-md sm:block`,
                children: [(0, D.jsx)(T, {
                    className: `mb-1 h-3.5 w-3.5 text-[#347653]`
                }), `გაქვს კითხვა? მე აქ ვარ!`]
            })]
        })]
    })
}

function I() {
    return (0, D.jsxs)(`div`, {
        className: `min-h-screen bg-background`,
        children: [(0, D.jsx)(A, {}), (0, D.jsx)(`main`, {
            children: (0, D.jsx)(r, {})
        }), (0, D.jsx)(j, {}), (0, D.jsx)(F, {})]
    })
}
export {
    I as t
};