import {
    a as e
} from "./rolldown-runtime-BWaJ3C7D.js";
import {
    n as t
} from "./jsx-runtime-DUvS0D8h.js";
import {
    n
} from "./invariant-CgFvOqN2.js";
import {
    t as r
} from "./useRouter-2wwbcGxA.js";
var i = e(t(), 1);

function a(e) {
    let t = r();
    return i.useCallback(async (...r) => {
        try {
            let t = await e(...r);
            if (n(t)) throw t;
            return t
        } catch (e) {
            if (n(e)) return e.options._fromLocation = t.stores.location.get(), t.navigate(t.resolveRedirect(e).options);
            throw e
        }
    }, [t, e])
}
export {
    a as t
};