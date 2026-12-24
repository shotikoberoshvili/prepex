import {
    a as e
} from "./rolldown-runtime-BWaJ3C7D.js";
import {
    n as t,
    t as n
} from "./matchContext-Gl_s-iSA.js";
import {
    t as r
} from "./useRouter-2wwbcGxA.js";
import {
    t as i
} from "./invariant-CgFvOqN2.js";
import {
    O as a,
    n as o
} from "./link-Cl07LY_5.js";
import {
    n as s
} from "./jsx-runtime-DUvS0D8h.js";
var c = e(s(), 1),
    l = {};

function u(e, t) {
    let n = c.useRef();
    return r => {
        let i = e ? .select ? e.select(r) : r;
        return e ? .structuralSharing ? ? t.options.defaultStructuralSharing ? n.current = a(n.current, i) : i
    }
}

function d(e) {
    let a = r(),
        s = c.useContext(e.from ? n : t),
        d = e.from ? ? s,
        f = a.stores.getMatchStore(d),
        p = u(e, a),
        m = o(f, e => e ? p(e) : l);
    if (m !== l) return m;
    (e.shouldThrow ? ? !0) && i()
}
export {
    d as t
};