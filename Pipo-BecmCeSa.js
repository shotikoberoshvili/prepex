import {
    a as e
} from "./rolldown-runtime-BWaJ3C7D.js";
import {
    n as t,
    t as n
} from "./jsx-runtime-DUvS0D8h.js";
import {
    i as r,
    n as i,
    r as a,
    t as o
} from "./proxy-CDbJP_nf.js";
var s = e(t(), 1);

function c() {
    !a.current && i();
    let [e] = (0, s.useState)(r.current);
    return e
}
var l = n(),
    u = {
        idle: {
            y: [0, -4, 0]
        },
        happy: {
            y: [0, -14, 0, -8, 0]
        },
        greet: {
            rotate: [0, -5, 5, -5, 0]
        },
        thinking: {
            rotate: [0, 3, 0]
        },
        celebrate: {
            y: [0, -20, 0, -20, 0],
            rotate: [0, -7, 7, 0]
        },
        encourage: {
            scale: [1, 1.04, 1]
        }
    },
    d = [null, {
        alpha: .2,
        radius: .44,
        sparkles: 0,
        rays: !1
    }, {
        alpha: .28,
        radius: .5,
        sparkles: 3,
        rays: !1
    }, {
        alpha: .36,
        radius: .56,
        sparkles: 5,
        rays: !0
    }, {
        alpha: .46,
        radius: .62,
        sparkles: 7,
        rays: !0
    }, {
        alpha: .58,
        radius: .68,
        sparkles: 9,
        rays: !0
    }],
    f = [
        [16, 24, 4],
        [84, 12, 3.2],
        [72, 82, 3.6],
        [8, 62, 3],
        [50, 4, 2.8],
        [90, 48, 4.2],
        [38, 92, 3.2],
        [4, 40, 3.4],
        [62, 94, 2.8]
    ],
    p = [96, 144];

function m({
    mood: e = `idle`,
    size: t = 220,
    className: n = ``,
    glow: r = 0
}) {
    let i = c(),
        a = (0, s.useRef)(null),
        m = (0, s.useRef)(null),
        h = (0, s.useRef)(null),
        g = (0, s.useRef)(null);
    (0, s.useEffect)(() => {
        if (i) return;
        let e = typeof window < `u` && window.matchMedia(`(pointer: coarse)`).matches,
            t = {
                x: 0,
                y: 0
            },
            n = {
                x: 0,
                y: 0
            },
            r, o, s = e => {
                let n = a.current ? .getBoundingClientRect();
                if (!n) return;
                let r = e.clientX - (n.left + n.width / 2),
                    i = e.clientY - (n.top + n.height / 2),
                    o = Math.hypot(r, i) || 1,
                    s = Math.min(1, o / 300);
                t = {
                    x: r / o * s,
                    y: i / o * s
                }
            },
            c = () => t = {
                x: 0,
                y: 0
            };
        e ? o = setInterval(() => t = {
            x: (Math.random() - .5) * 1.6,
            y: (Math.random() - .5) * .6
        }, 2500) : (window.addEventListener(`mousemove`, s), document.addEventListener(`mouseleave`, c));
        let l = () => {
            n.x += (t.x - n.x) * .1, n.y += (t.y - n.y) * .1, m.current && (m.current.style.transform = `translate(${n.x*5}px, ${n.y*4}px)`), h.current && (h.current.style.transform = `rotate(${n.x*3}deg) translate(${n.x*2.4}px, ${n.y*1.6}px)`), r = requestAnimationFrame(l)
        };
        r = requestAnimationFrame(l);
        let u, d = () => {
            g.current && (g.current.style.transform = `scaleY(1)`, setTimeout(() => g.current && (g.current.style.transform = `scaleY(0)`), 150)), u = setTimeout(d, 2400 + Math.random() * 2800)
        };
        return u = setTimeout(d, 1600), () => {
            cancelAnimationFrame(r), clearTimeout(u), clearInterval(o), window.removeEventListener(`mousemove`, s), document.removeEventListener(`mouseleave`, c)
        }
    }, [i]);
    let _ = Math.max(0, Math.min(5, Number(r) || 0)),
        v = d[_],
        y = e === `happy` || e === `celebrate`,
        b = e === `thinking`;
    return (0, l.jsxs)(o.div, {
        ref: a,
        className: `relative ${n}`,
        style: {
            width: t,
            height: t
        },
        animate: i ? void 0 : u[e] || u.idle,
        transition: {
            duration: e === `idle` ? 4 : 1.2,
            repeat: e === `idle` || e === `thinking` ? 1 / 0 : 0,
            ease: `easeInOut`
        },
        role: `img`,
        "aria-label": `პიპო`,
        children: [v && (0, l.jsxs)(l.Fragment, {
            children: [v.rays && !i && (0, l.jsx)(o.div, {
                "aria-hidden": !0,
                className: `pointer-events-none absolute inset-0`,
                style: {
                    background: `repeating-conic-gradient(from 0deg, rgba(255,214,138,0.55) 0deg 3.5deg, transparent 3.5deg 22deg)`,
                    maskImage: `radial-gradient(circle at 50% 52%, transparent 34%, #000 60%, transparent 78%)`,
                    WebkitMaskImage: `radial-gradient(circle at 50% 52%, transparent 34%, #000 60%, transparent 78%)`
                },
                animate: {
                    rotate: 360
                },
                transition: {
                    duration: 70,
                    repeat: 1 / 0,
                    ease: `linear`
                }
            }), (0, l.jsx)(`div`, {
                "aria-hidden": !0,
                className: `pointer-events-none absolute inset-0`,
                style: {
                    background: `radial-gradient(circle at 50% 52%, rgba(255,231,168,${v.alpha}) 0%, rgba(255,206,122,${v.alpha*.45}) 40%, transparent 70%)`,
                    filter: `blur(5px)`
                }
            })]
        }), (0, l.jsxs)(`svg`, {
            viewBox: `0 0 240 240`,
            width: `100%`,
            height: `100%`,
            children: [(0, l.jsxs)(`defs`, {
                children: [(0, l.jsxs)(`linearGradient`, {
                    id: `pp-body`,
                    x1: `0.15`,
                    y1: `0`,
                    x2: `0.8`,
                    y2: `1`,
                    children: [(0, l.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `#A2BFA3`
                    }), (0, l.jsx)(`stop`, {
                        offset: `52%`,
                        stopColor: `#82A488`
                    }), (0, l.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `#5F7F66`
                    })]
                }), (0, l.jsxs)(`linearGradient`, {
                    id: `pp-muzzle`,
                    x1: `0.3`,
                    y1: `0`,
                    x2: `0.7`,
                    y2: `1`,
                    children: [(0, l.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `#FCF7EB`
                    }), (0, l.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `#EFE6D2`
                    })]
                }), (0, l.jsxs)(`radialGradient`, {
                    id: `pp-shine`,
                    cx: `0.4`,
                    cy: `0.3`,
                    r: `0.65`,
                    children: [(0, l.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `#FFFFFF`,
                        stopOpacity: `0.55`
                    }), (0, l.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `#FFFFFF`,
                        stopOpacity: `0`
                    })]
                }), (0, l.jsxs)(`radialGradient`, {
                    id: `pp-bloom`,
                    cx: `0.5`,
                    cy: `0.5`,
                    r: `0.5`,
                    children: [(0, l.jsx)(`stop`, {
                        offset: `0%`,
                        stopColor: `#FFE9B0`,
                        stopOpacity: `0.5`
                    }), (0, l.jsx)(`stop`, {
                        offset: `68%`,
                        stopColor: `#FFD37A`,
                        stopOpacity: `0.12`
                    }), (0, l.jsx)(`stop`, {
                        offset: `100%`,
                        stopColor: `#FFD37A`,
                        stopOpacity: `0`
                    })]
                })]
            }), (0, l.jsx)(`ellipse`, {
                cx: `120`,
                cy: `214`,
                rx: `52`,
                ry: `7`,
                fill: `#2F3A31`,
                opacity: `0.12`
            }), v && (0, l.jsx)(`circle`, {
                cx: `120`,
                cy: `126`,
                r: v.radius * 120,
                fill: `url(#pp-bloom)`
            }), (0, l.jsx)(`ellipse`, {
                cx: `56`,
                cy: `160`,
                rx: `17`,
                ry: `25`,
                fill: `#6E9276`
            }), (0, l.jsx)(`ellipse`, {
                cx: `184`,
                cy: `160`,
                rx: `17`,
                ry: `25`,
                fill: `#6E9276`
            }), (0, l.jsx)(`ellipse`, {
                cx: `101`,
                cy: `205`,
                rx: `16`,
                ry: `11`,
                fill: `#4E6F55`
            }), (0, l.jsx)(`ellipse`, {
                cx: `139`,
                cy: `205`,
                rx: `16`,
                ry: `11`,
                fill: `#4E6F55`
            }), (0, l.jsx)(`path`, {
                d: `M120 42 C 74 42 48 80 48 128 C 48 180 82 210 120 210 C 158 210 192 180 192 128 C 192 80 166 42 120 42 Z`,
                fill: `url(#pp-body)`
            }), (0, l.jsx)(`ellipse`, {
                cx: `120`,
                cy: `188`,
                rx: `52`,
                ry: `26`,
                fill: `#4E6F55`,
                opacity: `0.16`
            }), (0, l.jsx)(`ellipse`, {
                cx: `92`,
                cy: `80`,
                rx: `30`,
                ry: `20`,
                fill: `url(#pp-shine)`,
                transform: `rotate(-18 92 80)`
            }), (0, l.jsx)(`path`, {
                d: `M120 42 C 74 42 48 80 48 128`,
                fill: `none`,
                stroke: `#D8E9CF`,
                strokeWidth: `3`,
                strokeLinecap: `round`,
                opacity: v ? .9 : .32
            }), (0, l.jsx)(`path`, {
                d: `M120 46 L120 30`,
                stroke: `#4E6F55`,
                strokeWidth: `4.5`,
                strokeLinecap: `round`
            }), (0, l.jsx)(`path`, {
                d: `M119 34 C 112 18 96 11 84 16 C 85 32 100 41 117 41 Z`,
                fill: `#4E6F55`
            }), (0, l.jsx)(`path`, {
                d: `M123 34 C 130 16 146 9 160 14 C 159 31 143 41 126 41 Z`,
                fill: `#94B197`
            }), _ >= 2 && (0, l.jsx)(`path`, {
                d: `M176 6 l2.2 5.4 5.4 2.2 -5.4 2.2 -2.2 5.4 -2.2 -5.4 -5.4 -2.2 5.4 -2.2 Z`,
                fill: `#F2C879`,
                opacity: .55 + _ * .07
            }), _ >= 4 && (0, l.jsx)(`circle`, {
                cx: `120`,
                cy: `120`,
                r: `74`,
                fill: `none`,
                stroke: `#F2C879`,
                strokeWidth: `1.4`,
                strokeDasharray: `4 9`,
                opacity: `0.45`
            }), (0, l.jsxs)(`g`, {
                ref: h,
                style: {
                    transformOrigin: `120px 130px`,
                    transformBox: `view-box`
                },
                children: [(0, l.jsx)(`ellipse`, {
                    cx: `120`,
                    cy: `164`,
                    rx: `46`,
                    ry: `40`,
                    fill: `url(#pp-muzzle)`
                }), (0, l.jsx)(`ellipse`, {
                    cx: `68`,
                    cy: `148`,
                    rx: `12`,
                    ry: `8.5`,
                    fill: `#E4B4A3`,
                    opacity: .45 + _ * .06
                }), (0, l.jsx)(`ellipse`, {
                    cx: `172`,
                    cy: `148`,
                    rx: `12`,
                    ry: `8.5`,
                    fill: `#E4B4A3`,
                    opacity: .45 + _ * .06
                }), y ? p.map(e => (0, l.jsx)(`path`, {
                    d: `M${e-11} 118 q11 -13 22 0`,
                    fill: `none`,
                    stroke: `#2F3A31`,
                    strokeWidth: `4.2`,
                    strokeLinecap: `round`
                }, e)) : (0, l.jsxs)(l.Fragment, {
                    children: [p.map(e => (0, l.jsxs)(`g`, {
                        children: [(0, l.jsx)(`ellipse`, {
                            cx: e,
                            cy: `112`,
                            rx: `17`,
                            ry: `18.5`,
                            fill: `#FFFFFF`,
                            opacity: `0.97`
                        }), (0, l.jsx)(`ellipse`, {
                            cx: e,
                            cy: `112`,
                            rx: `17`,
                            ry: `18.5`,
                            fill: `none`,
                            stroke: `#2F3A31`,
                            strokeWidth: `1.3`,
                            opacity: `0.22`
                        })]
                    }, e)), (0, l.jsx)(`g`, {
                        ref: m,
                        children: p.map(e => (0, l.jsxs)(`g`, {
                            children: [(0, l.jsx)(`circle`, {
                                cx: e,
                                cy: `114`,
                                r: `8.6`,
                                fill: `#2F3A31`
                            }), (0, l.jsx)(`circle`, {
                                cx: e + 3,
                                cy: `109.5`,
                                r: `2.9`,
                                fill: `#FFFFFF`,
                                opacity: `0.95`
                            }), (0, l.jsx)(`circle`, {
                                cx: e - 2.6,
                                cy: `118.5`,
                                r: `1.5`,
                                fill: `#FFFFFF`,
                                opacity: `0.5`
                            })]
                        }, e))
                    }), (0, l.jsx)(`g`, {
                        ref: g,
                        style: {
                            transform: `scaleY(0)`,
                            transformOrigin: `120px 112px`,
                            transformBox: `view-box`,
                            transition: `transform 90ms ease`
                        },
                        children: p.map(e => (0, l.jsx)(`ellipse`, {
                            cx: e,
                            cy: `112`,
                            rx: `17.4`,
                            ry: `19`,
                            fill: `#82A488`
                        }, e))
                    })]
                }), b ? (0, l.jsxs)(`g`, {
                    fill: `none`,
                    stroke: `#2F3A31`,
                    strokeWidth: `3.2`,
                    strokeLinecap: `round`,
                    opacity: `0.75`,
                    children: [(0, l.jsx)(`path`, {
                        d: `M84 90 q12 -7 24 -2`
                    }), (0, l.jsx)(`path`, {
                        d: `M132 88 q12 -7 24 0`
                    })]
                }) : (0, l.jsxs)(`g`, {
                    fill: `none`,
                    stroke: `#2F3A31`,
                    strokeWidth: `3.2`,
                    strokeLinecap: `round`,
                    opacity: `0.55`,
                    children: [(0, l.jsx)(`path`, {
                        d: `M85 90 q11 -7 23 -3`
                    }), (0, l.jsx)(`path`, {
                        d: `M132 87 q12 -4 23 3`
                    })]
                }), y ? (0, l.jsx)(`path`, {
                    d: `M103 156 Q120 179 137 156 Q120 163 103 156 Z`,
                    fill: `#2F3A31`,
                    opacity: `0.85`
                }) : b ? (0, l.jsx)(`ellipse`, {
                    cx: `120`,
                    cy: `164`,
                    rx: `6`,
                    ry: `7`,
                    fill: `#2F3A31`,
                    opacity: `0.8`
                }) : (0, l.jsx)(`path`, {
                    d: `M108 158 q12 12 24 0`,
                    fill: `none`,
                    stroke: `#2F3A31`,
                    strokeWidth: `3.6`,
                    strokeLinecap: `round`
                })]
            })]
        }), v && f.slice(0, v.sparkles).map(([e, t, n], r) => (0, l.jsx)(o.span, {
            "aria-hidden": !0,
            className: `pointer-events-none absolute rounded-full bg-[#FFE9B0]`,
            style: {
                left: `${e}%`,
                top: `${t}%`,
                width: `${n}%`,
                height: `${n}%`,
                boxShadow: `0 0 10px 3px rgba(255,214,138,0.75)`
            },
            animate: i ? void 0 : {
                opacity: [.15, 1, .15],
                scale: [.7, 1.2, .7]
            },
            transition: {
                duration: 2.6,
                repeat: 1 / 0,
                delay: r * .28,
                ease: `easeInOut`
            }
        }, r))]
    })
}
export {
    m as t
};