function a0(a) {
    return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a
}
var Qo = {
    exports: {}
}
  , Ti = {};
var Om;
function l0() {
    if (Om)
        return Ti;
    Om = 1;
    var a = Symbol.for("react.transitional.element")
      , i = Symbol.for("react.fragment");
    function u(r, c, d) {
        var h = null;
        if (d !== void 0 && (h = "" + d),
        c.key !== void 0 && (h = "" + c.key),
        "key"in c) {
            d = {};
            for (var p in c)
                p !== "key" && (d[p] = c[p])
        } else
            d = c;
        return c = d.ref,
        {
            $$typeof: a,
            type: r,
            key: h,
            ref: c !== void 0 ? c : null,
            props: d
        }
    }
    return Ti.Fragment = i,
    Ti.jsx = u,
    Ti.jsxs = u,
    Ti
}
var zm;
function i0() {
    return zm || (zm = 1,
    Qo.exports = l0()),
    Qo.exports
}
var C = i0()
  , Zo = {
    exports: {}
}
  , rt = {};
var Cm;
function u0() {
    if (Cm)
        return rt;
    Cm = 1;
    var a = Symbol.for("react.transitional.element")
      , i = Symbol.for("react.portal")
      , u = Symbol.for("react.fragment")
      , r = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , d = Symbol.for("react.consumer")
      , h = Symbol.for("react.context")
      , p = Symbol.for("react.forward_ref")
      , y = Symbol.for("react.suspense")
      , m = Symbol.for("react.memo")
      , S = Symbol.for("react.lazy")
      , g = Symbol.for("react.activity")
      , x = Symbol.iterator;
    function _(M) {
        return M === null || typeof M != "object" ? null : (M = x && M[x] || M["@@iterator"],
        typeof M == "function" ? M : null)
    }
    var w = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , N = Object.assign
      , R = {};
    function O(M, Y, P) {
        this.props = M,
        this.context = Y,
        this.refs = R,
        this.updater = P || w
    }
    O.prototype.isReactComponent = {},
    O.prototype.setState = function(M, Y) {
        if (typeof M != "object" && typeof M != "function" && M != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, M, Y, "setState")
    }
    ,
    O.prototype.forceUpdate = function(M) {
        this.updater.enqueueForceUpdate(this, M, "forceUpdate")
    }
    ;
    function Q() {}
    Q.prototype = O.prototype;
    function V(M, Y, P) {
        this.props = M,
        this.context = Y,
        this.refs = R,
        this.updater = P || w
    }
    var Z = V.prototype = new Q;
    Z.constructor = V,
    N(Z, O.prototype),
    Z.isPureReactComponent = !0;
    var J = Array.isArray;
    function W() {}
    var X = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , k = Object.prototype.hasOwnProperty;
    function F(M, Y, P) {
        var I = P.ref;
        return {
            $$typeof: a,
            type: M,
            key: Y,
            ref: I !== void 0 ? I : null,
            props: P
        }
    }
    function ut(M, Y) {
        return F(M.type, Y, M.props)
    }
    function tt(M) {
        return typeof M == "object" && M !== null && M.$$typeof === a
    }
    function dt(M) {
        var Y = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + M.replace(/[=:]/g, function(P) {
            return Y[P]
        })
    }
    var St = /\/+/g;
    function Yt(M, Y) {
        return typeof M == "object" && M !== null && M.key != null ? dt("" + M.key) : Y.toString(36)
    }
    function Ot(M) {
        switch (M.status) {
        case "fulfilled":
            return M.value;
        case "rejected":
            throw M.reason;
        default:
            switch (typeof M.status == "string" ? M.then(W, W) : (M.status = "pending",
            M.then(function(Y) {
                M.status === "pending" && (M.status = "fulfilled",
                M.value = Y)
            }, function(Y) {
                M.status === "pending" && (M.status = "rejected",
                M.reason = Y)
            })),
            M.status) {
            case "fulfilled":
                return M.value;
            case "rejected":
                throw M.reason
            }
        }
        throw M
    }
    function B(M, Y, P, I, st) {
        var ft = typeof M;
        (ft === "undefined" || ft === "boolean") && (M = null);
        var yt = !1;
        if (M === null)
            yt = !0;
        else
            switch (ft) {
            case "bigint":
            case "string":
            case "number":
                yt = !0;
                break;
            case "object":
                switch (M.$$typeof) {
                case a:
                case i:
                    yt = !0;
                    break;
                case S:
                    return yt = M._init,
                    B(yt(M._payload), Y, P, I, st)
                }
            }
        if (yt)
            return st = st(M),
            yt = I === "" ? "." + Yt(M, 0) : I,
            J(st) ? (P = "",
            yt != null && (P = yt.replace(St, "$&/") + "/"),
            B(st, Y, P, "", function(Ze) {
                return Ze
            })) : st != null && (tt(st) && (st = ut(st, P + (st.key == null || M && M.key === st.key ? "" : ("" + st.key).replace(St, "$&/") + "/") + yt)),
            Y.push(st)),
            1;
        yt = 0;
        var Vt = I === "" ? "." : I + ":";
        if (J(M))
            for (var Lt = 0; Lt < M.length; Lt++)
                I = M[Lt],
                ft = Vt + Yt(I, Lt),
                yt += B(I, Y, P, ft, st);
        else if (Lt = _(M),
        typeof Lt == "function")
            for (M = Lt.call(M),
            Lt = 0; !(I = M.next()).done; )
                I = I.value,
                ft = Vt + Yt(I, Lt++),
                yt += B(I, Y, P, ft, st);
        else if (ft === "object") {
            if (typeof M.then == "function")
                return B(Ot(M), Y, P, I, st);
            throw Y = String(M),
            Error("Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(M).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead.")
        }
        return yt
    }
    function K(M, Y, P) {
        if (M == null)
            return M;
        var I = []
          , st = 0;
        return B(M, I, "", "", function(ft) {
            return Y.call(P, ft, st++)
        }),
        I
    }
    function lt(M) {
        if (M._status === -1) {
            var Y = M._result;
            Y = Y(),
            Y.then(function(P) {
                (M._status === 0 || M._status === -1) && (M._status = 1,
                M._result = P)
            }, function(P) {
                (M._status === 0 || M._status === -1) && (M._status = 2,
                M._result = P)
            }),
            M._status === -1 && (M._status = 0,
            M._result = Y)
        }
        if (M._status === 1)
            return M._result.default;
        throw M._result
    }
    var Tt = typeof reportError == "function" ? reportError : function(M) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var Y = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof M == "object" && M !== null && typeof M.message == "string" ? String(M.message) : String(M),
                error: M
            });
            if (!window.dispatchEvent(Y))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", M);
            return
        }
        console.error(M)
    }
      , xt = {
        map: K,
        forEach: function(M, Y, P) {
            K(M, function() {
                Y.apply(this, arguments)
            }, P)
        },
        count: function(M) {
            var Y = 0;
            return K(M, function() {
                Y++
            }),
            Y
        },
        toArray: function(M) {
            return K(M, function(Y) {
                return Y
            }) || []
        },
        only: function(M) {
            if (!tt(M))
                throw Error("React.Children.only expected to receive a single React element child.");
            return M
        }
    };
    return rt.Activity = g,
    rt.Children = xt,
    rt.Component = O,
    rt.Fragment = u,
    rt.Profiler = c,
    rt.PureComponent = V,
    rt.StrictMode = r,
    rt.Suspense = y,
    rt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X,
    rt.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(M) {
            return X.H.useMemoCache(M)
        }
    },
    rt.cache = function(M) {
        return function() {
            return M.apply(null, arguments)
        }
    }
    ,
    rt.cacheSignal = function() {
        return null
    }
    ,
    rt.cloneElement = function(M, Y, P) {
        if (M == null)
            throw Error("The argument must be a React element, but you passed " + M + ".");
        var I = N({}, M.props)
          , st = M.key;
        if (Y != null)
            for (ft in Y.key !== void 0 && (st = "" + Y.key),
            Y)
                !k.call(Y, ft) || ft === "key" || ft === "__self" || ft === "__source" || ft === "ref" && Y.ref === void 0 || (I[ft] = Y[ft]);
        var ft = arguments.length - 2;
        if (ft === 1)
            I.children = P;
        else if (1 < ft) {
            for (var yt = Array(ft), Vt = 0; Vt < ft; Vt++)
                yt[Vt] = arguments[Vt + 2];
            I.children = yt
        }
        return F(M.type, st, I)
    }
    ,
    rt.createContext = function(M) {
        return M = {
            $$typeof: h,
            _currentValue: M,
            _currentValue2: M,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        M.Provider = M,
        M.Consumer = {
            $$typeof: d,
            _context: M
        },
        M
    }
    ,
    rt.createElement = function(M, Y, P) {
        var I, st = {}, ft = null;
        if (Y != null)
            for (I in Y.key !== void 0 && (ft = "" + Y.key),
            Y)
                k.call(Y, I) && I !== "key" && I !== "__self" && I !== "__source" && (st[I] = Y[I]);
        var yt = arguments.length - 2;
        if (yt === 1)
            st.children = P;
        else if (1 < yt) {
            for (var Vt = Array(yt), Lt = 0; Lt < yt; Lt++)
                Vt[Lt] = arguments[Lt + 2];
            st.children = Vt
        }
        if (M && M.defaultProps)
            for (I in yt = M.defaultProps,
            yt)
                st[I] === void 0 && (st[I] = yt[I]);
        return F(M, ft, st)
    }
    ,
    rt.createRef = function() {
        return {
            current: null
        }
    }
    ,
    rt.forwardRef = function(M) {
        return {
            $$typeof: p,
            render: M
        }
    }
    ,
    rt.isValidElement = tt,
    rt.lazy = function(M) {
        return {
            $$typeof: S,
            _payload: {
                _status: -1,
                _result: M
            },
            _init: lt
        }
    }
    ,
    rt.memo = function(M, Y) {
        return {
            $$typeof: m,
            type: M,
            compare: Y === void 0 ? null : Y
        }
    }
    ,
    rt.startTransition = function(M) {
        var Y = X.T
          , P = {};
        X.T = P;
        try {
            var I = M()
              , st = X.S;
            st !== null && st(P, I),
            typeof I == "object" && I !== null && typeof I.then == "function" && I.then(W, Tt)
        } catch (ft) {
            Tt(ft)
        } finally {
            Y !== null && P.types !== null && (Y.types = P.types),
            X.T = Y
        }
    }
    ,
    rt.unstable_useCacheRefresh = function() {
        return X.H.useCacheRefresh()
    }
    ,
    rt.use = function(M) {
        return X.H.use(M)
    }
    ,
    rt.useActionState = function(M, Y, P) {
        return X.H.useActionState(M, Y, P)
    }
    ,
    rt.useCallback = function(M, Y) {
        return X.H.useCallback(M, Y)
    }
    ,
    rt.useContext = function(M) {
        return X.H.useContext(M)
    }
    ,
    rt.useDebugValue = function() {}
    ,
    rt.useDeferredValue = function(M, Y) {
        return X.H.useDeferredValue(M, Y)
    }
    ,
    rt.useEffect = function(M, Y) {
        return X.H.useEffect(M, Y)
    }
    ,
    rt.useEffectEvent = function(M) {
        return X.H.useEffectEvent(M)
    }
    ,
    rt.useId = function() {
        return X.H.useId()
    }
    ,
    rt.useImperativeHandle = function(M, Y, P) {
        return X.H.useImperativeHandle(M, Y, P)
    }
    ,
    rt.useInsertionEffect = function(M, Y) {
        return X.H.useInsertionEffect(M, Y)
    }
    ,
    rt.useLayoutEffect = function(M, Y) {
        return X.H.useLayoutEffect(M, Y)
    }
    ,
    rt.useMemo = function(M, Y) {
        return X.H.useMemo(M, Y)
    }
    ,
    rt.useOptimistic = function(M, Y) {
        return X.H.useOptimistic(M, Y)
    }
    ,
    rt.useReducer = function(M, Y, P) {
        return X.H.useReducer(M, Y, P)
    }
    ,
    rt.useRef = function(M) {
        return X.H.useRef(M)
    }
    ,
    rt.useState = function(M) {
        return X.H.useState(M)
    }
    ,
    rt.useSyncExternalStore = function(M, Y, P) {
        return X.H.useSyncExternalStore(M, Y, P)
    }
    ,
    rt.useTransition = function() {
        return X.H.useTransition()
    }
    ,
    rt.version = "19.2.4",
    rt
}
var Nm;
function Yi() {
    return Nm || (Nm = 1,
    Zo.exports = u0()),
    Zo.exports
}
var nt = Yi();
const Li = a0(nt);
var Ko = {
    exports: {}
}
  , Mi = {}
  , Jo = {
    exports: {}
}
  , ko = {};
var Dm;
function s0() {
    return Dm || (Dm = 1,
    (function(a) {
        function i(B, K) {
            var lt = B.length;
            B.push(K);
            t: for (; 0 < lt; ) {
                var Tt = lt - 1 >>> 1
                  , xt = B[Tt];
                if (0 < c(xt, K))
                    B[Tt] = K,
                    B[lt] = xt,
                    lt = Tt;
                else
                    break t
            }
        }
        function u(B) {
            return B.length === 0 ? null : B[0]
        }
        function r(B) {
            if (B.length === 0)
                return null;
            var K = B[0]
              , lt = B.pop();
            if (lt !== K) {
                B[0] = lt;
                t: for (var Tt = 0, xt = B.length, M = xt >>> 1; Tt < M; ) {
                    var Y = 2 * (Tt + 1) - 1
                      , P = B[Y]
                      , I = Y + 1
                      , st = B[I];
                    if (0 > c(P, lt))
                        I < xt && 0 > c(st, P) ? (B[Tt] = st,
                        B[I] = lt,
                        Tt = I) : (B[Tt] = P,
                        B[Y] = lt,
                        Tt = Y);
                    else if (I < xt && 0 > c(st, lt))
                        B[Tt] = st,
                        B[I] = lt,
                        Tt = I;
                    else
                        break t
                }
            }
            return K
        }
        function c(B, K) {
            var lt = B.sortIndex - K.sortIndex;
            return lt !== 0 ? lt : B.id - K.id
        }
        if (a.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var d = performance;
            a.unstable_now = function() {
                return d.now()
            }
        } else {
            var h = Date
              , p = h.now();
            a.unstable_now = function() {
                return h.now() - p
            }
        }
        var y = []
          , m = []
          , S = 1
          , g = null
          , x = 3
          , _ = !1
          , w = !1
          , N = !1
          , R = !1
          , O = typeof setTimeout == "function" ? setTimeout : null
          , Q = typeof clearTimeout == "function" ? clearTimeout : null
          , V = typeof setImmediate < "u" ? setImmediate : null;
        function Z(B) {
            for (var K = u(m); K !== null; ) {
                if (K.callback === null)
                    r(m);
                else if (K.startTime <= B)
                    r(m),
                    K.sortIndex = K.expirationTime,
                    i(y, K);
                else
                    break;
                K = u(m)
            }
        }
        function J(B) {
            if (N = !1,
            Z(B),
            !w)
                if (u(y) !== null)
                    w = !0,
                    W || (W = !0,
                    dt());
                else {
                    var K = u(m);
                    K !== null && Ot(J, K.startTime - B)
                }
        }
        var W = !1
          , X = -1
          , k = 5
          , F = -1;
        function ut() {
            return R ? !0 : !(a.unstable_now() - F < k)
        }
        function tt() {
            if (R = !1,
            W) {
                var B = a.unstable_now();
                F = B;
                var K = !0;
                try {
                    t: {
                        w = !1,
                        N && (N = !1,
                        Q(X),
                        X = -1),
                        _ = !0;
                        var lt = x;
                        try {
                            e: {
                                for (Z(B),
                                g = u(y); g !== null && !(g.expirationTime > B && ut()); ) {
                                    var Tt = g.callback;
                                    if (typeof Tt == "function") {
                                        g.callback = null,
                                        x = g.priorityLevel;
                                        var xt = Tt(g.expirationTime <= B);
                                        if (B = a.unstable_now(),
                                        typeof xt == "function") {
                                            g.callback = xt,
                                            Z(B),
                                            K = !0;
                                            break e
                                        }
                                        g === u(y) && r(y),
                                        Z(B)
                                    } else
                                        r(y);
                                    g = u(y)
                                }
                                if (g !== null)
                                    K = !0;
                                else {
                                    var M = u(m);
                                    M !== null && Ot(J, M.startTime - B),
                                    K = !1
                                }
                            }
                            break t
                        } finally {
                            g = null,
                            x = lt,
                            _ = !1
                        }
                        K = void 0
                    }
                } finally {
                    K ? dt() : W = !1
                }
            }
        }
        var dt;
        if (typeof V == "function")
            dt = function() {
                V(tt)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var St = new MessageChannel
              , Yt = St.port2;
            St.port1.onmessage = tt,
            dt = function() {
                Yt.postMessage(null)
            }
        } else
            dt = function() {
                O(tt, 0)
            }
            ;
        function Ot(B, K) {
            X = O(function() {
                B(a.unstable_now())
            }, K)
        }
        a.unstable_IdlePriority = 5,
        a.unstable_ImmediatePriority = 1,
        a.unstable_LowPriority = 4,
        a.unstable_NormalPriority = 3,
        a.unstable_Profiling = null,
        a.unstable_UserBlockingPriority = 2,
        a.unstable_cancelCallback = function(B) {
            B.callback = null
        }
        ,
        a.unstable_forceFrameRate = function(B) {
            0 > B || 125 < B ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : k = 0 < B ? Math.floor(1e3 / B) : 5
        }
        ,
        a.unstable_getCurrentPriorityLevel = function() {
            return x
        }
        ,
        a.unstable_next = function(B) {
            switch (x) {
            case 1:
            case 2:
            case 3:
                var K = 3;
                break;
            default:
                K = x
            }
            var lt = x;
            x = K;
            try {
                return B()
            } finally {
                x = lt
            }
        }
        ,
        a.unstable_requestPaint = function() {
            R = !0
        }
        ,
        a.unstable_runWithPriority = function(B, K) {
            switch (B) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                B = 3
            }
            var lt = x;
            x = B;
            try {
                return K()
            } finally {
                x = lt
            }
        }
        ,
        a.unstable_scheduleCallback = function(B, K, lt) {
            var Tt = a.unstable_now();
            switch (typeof lt == "object" && lt !== null ? (lt = lt.delay,
            lt = typeof lt == "number" && 0 < lt ? Tt + lt : Tt) : lt = Tt,
            B) {
            case 1:
                var xt = -1;
                break;
            case 2:
                xt = 250;
                break;
            case 5:
                xt = 1073741823;
                break;
            case 4:
                xt = 1e4;
                break;
            default:
                xt = 5e3
            }
            return xt = lt + xt,
            B = {
                id: S++,
                callback: K,
                priorityLevel: B,
                startTime: lt,
                expirationTime: xt,
                sortIndex: -1
            },
            lt > Tt ? (B.sortIndex = lt,
            i(m, B),
            u(y) === null && B === u(m) && (N ? (Q(X),
            X = -1) : N = !0,
            Ot(J, lt - Tt))) : (B.sortIndex = xt,
            i(y, B),
            w || _ || (w = !0,
            W || (W = !0,
            dt()))),
            B
        }
        ,
        a.unstable_shouldYield = ut,
        a.unstable_wrapCallback = function(B) {
            var K = x;
            return function() {
                var lt = x;
                x = K;
                try {
                    return B.apply(this, arguments)
                } finally {
                    x = lt
                }
            }
        }
    }
    )(ko)),
    ko
}
var jm;
function r0() {
    return jm || (jm = 1,
    Jo.exports = s0()),
    Jo.exports
}
var Po = {
    exports: {}
}
  , oe = {};
var Lm;
function o0() {
    if (Lm)
        return oe;
    Lm = 1;
    var a = Yi();
    function i(y) {
        var m = "https://react.dev/errors/" + y;
        if (1 < arguments.length) {
            m += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var S = 2; S < arguments.length; S++)
                m += "&args[]=" + encodeURIComponent(arguments[S])
        }
        return "Minified React error #" + y + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function u() {}
    var r = {
        d: {
            f: u,
            r: function() {
                throw Error(i(522))
            },
            D: u,
            C: u,
            L: u,
            m: u,
            X: u,
            S: u,
            M: u
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function d(y, m, S) {
        var g = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: g == null ? null : "" + g,
            children: y,
            containerInfo: m,
            implementation: S
        }
    }
    var h = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function p(y, m) {
        if (y === "font")
            return "";
        if (typeof m == "string")
            return m === "use-credentials" ? m : ""
    }
    return oe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r,
    oe.createPortal = function(y, m) {
        var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11)
            throw Error(i(299));
        return d(y, m, null, S)
    }
    ,
    oe.flushSync = function(y) {
        var m = h.T
          , S = r.p;
        try {
            if (h.T = null,
            r.p = 2,
            y)
                return y()
        } finally {
            h.T = m,
            r.p = S,
            r.d.f()
        }
    }
    ,
    oe.preconnect = function(y, m) {
        typeof y == "string" && (m ? (m = m.crossOrigin,
        m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null,
        r.d.C(y, m))
    }
    ,
    oe.prefetchDNS = function(y) {
        typeof y == "string" && r.d.D(y)
    }
    ,
    oe.preinit = function(y, m) {
        if (typeof y == "string" && m && typeof m.as == "string") {
            var S = m.as
              , g = p(S, m.crossOrigin)
              , x = typeof m.integrity == "string" ? m.integrity : void 0
              , _ = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
            S === "style" ? r.d.S(y, typeof m.precedence == "string" ? m.precedence : void 0, {
                crossOrigin: g,
                integrity: x,
                fetchPriority: _
            }) : S === "script" && r.d.X(y, {
                crossOrigin: g,
                integrity: x,
                fetchPriority: _,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0
            })
        }
    }
    ,
    oe.preinitModule = function(y, m) {
        if (typeof y == "string")
            if (typeof m == "object" && m !== null) {
                if (m.as == null || m.as === "script") {
                    var S = p(m.as, m.crossOrigin);
                    r.d.M(y, {
                        crossOrigin: S,
                        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                        nonce: typeof m.nonce == "string" ? m.nonce : void 0
                    })
                }
            } else
                m == null && r.d.M(y)
    }
    ,
    oe.preload = function(y, m) {
        if (typeof y == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
            var S = m.as
              , g = p(S, m.crossOrigin);
            r.d.L(y, S, {
                crossOrigin: g,
                integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0,
                type: typeof m.type == "string" ? m.type : void 0,
                fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
                referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
                imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
                imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
                media: typeof m.media == "string" ? m.media : void 0
            })
        }
    }
    ,
    oe.preloadModule = function(y, m) {
        if (typeof y == "string")
            if (m) {
                var S = p(m.as, m.crossOrigin);
                r.d.m(y, {
                    as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
                    crossOrigin: S,
                    integrity: typeof m.integrity == "string" ? m.integrity : void 0
                })
            } else
                r.d.m(y)
    }
    ,
    oe.requestFormReset = function(y) {
        r.d.r(y)
    }
    ,
    oe.unstable_batchedUpdates = function(y, m) {
        return y(m)
    }
    ,
    oe.useFormState = function(y, m, S) {
        return h.H.useFormState(y, m, S)
    }
    ,
    oe.useFormStatus = function() {
        return h.H.useHostTransitionStatus()
    }
    ,
    oe.version = "19.2.4",
    oe
}
var Um;
function Mp() {
    if (Um)
        return Po.exports;
    Um = 1;
    function a() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
            } catch (i) {
                console.error(i)
            }
    }
    return a(),
    Po.exports = o0(),
    Po.exports
}
var Bm;
function c0() {
    if (Bm)
        return Mi;
    Bm = 1;
    var a = r0()
      , i = Yi()
      , u = Mp();
    function r(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++)
                e += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }
    function d(t) {
        var e = t
          , n = t;
        if (t.alternate)
            for (; e.return; )
                e = e.return;
        else {
            t = e;
            do
                e = t,
                (e.flags & 4098) !== 0 && (n = e.return),
                t = e.return;
            while (t)
        }
        return e.tag === 3 ? n : null
    }
    function h(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
            t !== null && (e = t.memoizedState)),
            e !== null)
                return e.dehydrated
        }
        return null
    }
    function p(t) {
        if (t.tag === 31) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate,
            t !== null && (e = t.memoizedState)),
            e !== null)
                return e.dehydrated
        }
        return null
    }
    function y(t) {
        if (d(t) !== t)
            throw Error(r(188))
    }
    function m(t) {
        var e = t.alternate;
        if (!e) {
            if (e = d(t),
            e === null)
                throw Error(r(188));
            return e !== t ? null : t
        }
        for (var n = t, l = e; ; ) {
            var s = n.return;
            if (s === null)
                break;
            var o = s.alternate;
            if (o === null) {
                if (l = s.return,
                l !== null) {
                    n = l;
                    continue
                }
                break
            }
            if (s.child === o.child) {
                for (o = s.child; o; ) {
                    if (o === n)
                        return y(s),
                        t;
                    if (o === l)
                        return y(s),
                        e;
                    o = o.sibling
                }
                throw Error(r(188))
            }
            if (n.return !== l.return)
                n = s,
                l = o;
            else {
                for (var f = !1, v = s.child; v; ) {
                    if (v === n) {
                        f = !0,
                        n = s,
                        l = o;
                        break
                    }
                    if (v === l) {
                        f = !0,
                        l = s,
                        n = o;
                        break
                    }
                    v = v.sibling
                }
                if (!f) {
                    for (v = o.child; v; ) {
                        if (v === n) {
                            f = !0,
                            n = o,
                            l = s;
                            break
                        }
                        if (v === l) {
                            f = !0,
                            l = o,
                            n = s;
                            break
                        }
                        v = v.sibling
                    }
                    if (!f)
                        throw Error(r(189))
                }
            }
            if (n.alternate !== l)
                throw Error(r(190))
        }
        if (n.tag !== 3)
            throw Error(r(188));
        return n.stateNode.current === n ? t : e
    }
    function S(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t;
        for (t = t.child; t !== null; ) {
            if (e = S(t),
            e !== null)
                return e;
            t = t.sibling
        }
        return null
    }
    var g = Object.assign
      , x = Symbol.for("react.element")
      , _ = Symbol.for("react.transitional.element")
      , w = Symbol.for("react.portal")
      , N = Symbol.for("react.fragment")
      , R = Symbol.for("react.strict_mode")
      , O = Symbol.for("react.profiler")
      , Q = Symbol.for("react.consumer")
      , V = Symbol.for("react.context")
      , Z = Symbol.for("react.forward_ref")
      , J = Symbol.for("react.suspense")
      , W = Symbol.for("react.suspense_list")
      , X = Symbol.for("react.memo")
      , k = Symbol.for("react.lazy")
      , F = Symbol.for("react.activity")
      , ut = Symbol.for("react.memo_cache_sentinel")
      , tt = Symbol.iterator;
    function dt(t) {
        return t === null || typeof t != "object" ? null : (t = tt && t[tt] || t["@@iterator"],
        typeof t == "function" ? t : null)
    }
    var St = Symbol.for("react.client.reference");
    function Yt(t) {
        if (t == null)
            return null;
        if (typeof t == "function")
            return t.$$typeof === St ? null : t.displayName || t.name || null;
        if (typeof t == "string")
            return t;
        switch (t) {
        case N:
            return "Fragment";
        case O:
            return "Profiler";
        case R:
            return "StrictMode";
        case J:
            return "Suspense";
        case W:
            return "SuspenseList";
        case F:
            return "Activity"
        }
        if (typeof t == "object")
            switch (t.$$typeof) {
            case w:
                return "Portal";
            case V:
                return t.displayName || "Context";
            case Q:
                return (t._context.displayName || "Context") + ".Consumer";
            case Z:
                var e = t.render;
                return t = t.displayName,
                t || (t = e.displayName || e.name || "",
                t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"),
                t;
            case X:
                return e = t.displayName || null,
                e !== null ? e : Yt(t.type) || "Memo";
            case k:
                e = t._payload,
                t = t._init;
                try {
                    return Yt(t(e))
                } catch {}
            }
        return null
    }
    var Ot = Array.isArray
      , B = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , K = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , lt = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , Tt = []
      , xt = -1;
    function M(t) {
        return {
            current: t
        }
    }
    function Y(t) {
        0 > xt || (t.current = Tt[xt],
        Tt[xt] = null,
        xt--)
    }
    function P(t, e) {
        xt++,
        Tt[xt] = t.current,
        t.current = e
    }
    var I = M(null)
      , st = M(null)
      , ft = M(null)
      , yt = M(null);
    function Vt(t, e) {
        switch (P(ft, e),
        P(st, t),
        P(I, null),
        e.nodeType) {
        case 9:
        case 11:
            t = (t = e.documentElement) && (t = t.namespaceURI) ? Wh(t) : 0;
            break;
        default:
            if (t = e.tagName,
            e = e.namespaceURI)
                e = Wh(e),
                t = $h(e, t);
            else
                switch (t) {
                case "svg":
                    t = 1;
                    break;
                case "math":
                    t = 2;
                    break;
                default:
                    t = 0
                }
        }
        Y(I),
        P(I, t)
    }
    function Lt() {
        Y(I),
        Y(st),
        Y(ft)
    }
    function Ze(t) {
        t.memoizedState !== null && P(yt, t);
        var e = I.current
          , n = $h(e, t.type);
        e !== n && (P(st, t),
        P(I, n))
    }
    function $e(t) {
        st.current === t && (Y(I),
        Y(st)),
        yt.current === t && (Y(yt),
        xi._currentValue = lt)
    }
    var ja, Cl;
    function tn(t) {
        if (ja === void 0)
            try {
                throw Error()
            } catch (n) {
                var e = n.stack.trim().match(/\n( *(at )?)/);
                ja = e && e[1] || "",
                Cl = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + ja + t + Cl
    }
    var La = !1;
    function Ua(t, e) {
        if (!t || La)
            return "";
        La = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (e) {
                            var G = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(G.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(G, [])
                                } catch (U) {
                                    var L = U
                                }
                                Reflect.construct(t, [], G)
                            } else {
                                try {
                                    G.call()
                                } catch (U) {
                                    L = U
                                }
                                t.call(G.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (U) {
                                L = U
                            }
                            (G = t()) && typeof G.catch == "function" && G.catch(function() {})
                        }
                    } catch (U) {
                        if (U && L && typeof U.stack == "string")
                            return [U.stack, L.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var s = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            s && s.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var o = l.DetermineComponentFrameRoot()
              , f = o[0]
              , v = o[1];
            if (f && v) {
                var E = f.split(`
`)
                  , j = v.split(`
`);
                for (s = l = 0; l < E.length && !E[l].includes("DetermineComponentFrameRoot"); )
                    l++;
                for (; s < j.length && !j[s].includes("DetermineComponentFrameRoot"); )
                    s++;
                if (l === E.length || s === j.length)
                    for (l = E.length - 1,
                    s = j.length - 1; 1 <= l && 0 <= s && E[l] !== j[s]; )
                        s--;
                for (; 1 <= l && 0 <= s; l--,
                s--)
                    if (E[l] !== j[s]) {
                        if (l !== 1 || s !== 1)
                            do
                                if (l--,
                                s--,
                                0 > s || E[l] !== j[s]) {
                                    var H = `
` + E[l].replace(" at new ", " at ");
                                    return t.displayName && H.includes("<anonymous>") && (H = H.replace("<anonymous>", t.displayName)),
                                    H
                                }
                            while (1 <= l && 0 <= s);
                        break
                    }
            }
        } finally {
            La = !1,
            Error.prepareStackTrace = n
        }
        return (n = t ? t.displayName || t.name : "") ? tn(n) : ""
    }
    function Rn(t, e) {
        switch (t.tag) {
        case 26:
        case 27:
        case 5:
            return tn(t.type);
        case 16:
            return tn("Lazy");
        case 13:
            return t.child !== e && e !== null ? tn("Suspense Fallback") : tn("Suspense");
        case 19:
            return tn("SuspenseList");
        case 0:
        case 15:
            return Ua(t.type, !1);
        case 11:
            return Ua(t.type.render, !1);
        case 1:
            return Ua(t.type, !0);
        case 31:
            return tn("Activity");
        default:
            return ""
        }
    }
    function Ba(t) {
        try {
            var e = ""
              , n = null;
            do
                e += Rn(t, n),
                n = t,
                t = t.return;
            while (t);
            return e
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    var Ge = Object.prototype.hasOwnProperty
      , Nl = a.unstable_scheduleCallback
      , Ha = a.unstable_cancelCallback
      , zs = a.unstable_shouldYield
      , Xi = a.unstable_requestPaint
      , ht = a.unstable_now
      , re = a.unstable_getCurrentPriorityLevel
      , Ke = a.unstable_ImmediatePriority
      , Vi = a.unstable_UserBlockingPriority
      , Qi = a.unstable_NormalPriority
      , Hy = a.unstable_LowPriority
      , Cc = a.unstable_IdlePriority
      , qy = a.log
      , Yy = a.unstable_setDisableYieldValue
      , Dl = null
      , _e = null;
    function Tn(t) {
        if (typeof qy == "function" && Yy(t),
        _e && typeof _e.setStrictMode == "function")
            try {
                _e.setStrictMode(Dl, t)
            } catch {}
    }
    var Ee = Math.clz32 ? Math.clz32 : Vy
      , Gy = Math.log
      , Xy = Math.LN2;
    function Vy(t) {
        return t >>>= 0,
        t === 0 ? 32 : 31 - (Gy(t) / Xy | 0) | 0
    }
    var Zi = 256
      , Ki = 262144
      , Ji = 4194304;
    function ia(t) {
        var e = t & 42;
        if (e !== 0)
            return e;
        switch (t & -t) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return t & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return t & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return t
        }
    }
    function ki(t, e, n) {
        var l = t.pendingLanes;
        if (l === 0)
            return 0;
        var s = 0
          , o = t.suspendedLanes
          , f = t.pingedLanes;
        t = t.warmLanes;
        var v = l & 134217727;
        return v !== 0 ? (l = v & ~o,
        l !== 0 ? s = ia(l) : (f &= v,
        f !== 0 ? s = ia(f) : n || (n = v & ~t,
        n !== 0 && (s = ia(n))))) : (v = l & ~o,
        v !== 0 ? s = ia(v) : f !== 0 ? s = ia(f) : n || (n = l & ~t,
        n !== 0 && (s = ia(n)))),
        s === 0 ? 0 : e !== 0 && e !== s && (e & o) === 0 && (o = s & -s,
        n = e & -e,
        o >= n || o === 32 && (n & 4194048) !== 0) ? e : s
    }
    function jl(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }
    function Qy(t, e) {
        switch (t) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return e + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function Nc() {
        var t = Ji;
        return Ji <<= 1,
        (Ji & 62914560) === 0 && (Ji = 4194304),
        t
    }
    function Cs(t) {
        for (var e = [], n = 0; 31 > n; n++)
            e.push(t);
        return e
    }
    function Ll(t, e) {
        t.pendingLanes |= e,
        e !== 268435456 && (t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0)
    }
    function Zy(t, e, n, l, s, o) {
        var f = t.pendingLanes;
        t.pendingLanes = n,
        t.suspendedLanes = 0,
        t.pingedLanes = 0,
        t.warmLanes = 0,
        t.expiredLanes &= n,
        t.entangledLanes &= n,
        t.errorRecoveryDisabledLanes &= n,
        t.shellSuspendCounter = 0;
        var v = t.entanglements
          , E = t.expirationTimes
          , j = t.hiddenUpdates;
        for (n = f & ~n; 0 < n; ) {
            var H = 31 - Ee(n)
              , G = 1 << H;
            v[H] = 0,
            E[H] = -1;
            var L = j[H];
            if (L !== null)
                for (j[H] = null,
                H = 0; H < L.length; H++) {
                    var U = L[H];
                    U !== null && (U.lane &= -536870913)
                }
            n &= ~G
        }
        l !== 0 && Dc(t, l, 0),
        o !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= o & ~(f & ~e))
    }
    function Dc(t, e, n) {
        t.pendingLanes |= e,
        t.suspendedLanes &= ~e;
        var l = 31 - Ee(e);
        t.entangledLanes |= e,
        t.entanglements[l] = t.entanglements[l] | 1073741824 | n & 261930
    }
    function jc(t, e) {
        var n = t.entangledLanes |= e;
        for (t = t.entanglements; n; ) {
            var l = 31 - Ee(n)
              , s = 1 << l;
            s & e | t[l] & e && (t[l] |= e),
            n &= ~s
        }
    }
    function Lc(t, e) {
        var n = e & -e;
        return n = (n & 42) !== 0 ? 1 : Ns(n),
        (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
    }
    function Ns(t) {
        switch (t) {
        case 2:
            t = 1;
            break;
        case 8:
            t = 4;
            break;
        case 32:
            t = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            t = 128;
            break;
        case 268435456:
            t = 134217728;
            break;
        default:
            t = 0
        }
        return t
    }
    function Ds(t) {
        return t &= -t,
        2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function Uc() {
        var t = K.p;
        return t !== 0 ? t : (t = window.event,
        t === void 0 ? 32 : _m(t.type))
    }
    function Bc(t, e) {
        var n = K.p;
        try {
            return K.p = t,
            e()
        } finally {
            K.p = n
        }
    }
    var Mn = Math.random().toString(36).slice(2)
      , ne = "__reactFiber$" + Mn
      , de = "__reactProps$" + Mn
      , qa = "__reactContainer$" + Mn
      , js = "__reactEvents$" + Mn
      , Ky = "__reactListeners$" + Mn
      , Jy = "__reactHandles$" + Mn
      , Hc = "__reactResources$" + Mn
      , Ul = "__reactMarker$" + Mn;
    function Ls(t) {
        delete t[ne],
        delete t[de],
        delete t[js],
        delete t[Ky],
        delete t[Jy]
    }
    function Ya(t) {
        var e = t[ne];
        if (e)
            return e;
        for (var n = t.parentNode; n; ) {
            if (e = n[qa] || n[ne]) {
                if (n = e.alternate,
                e.child !== null || n !== null && n.child !== null)
                    for (t = um(t); t !== null; ) {
                        if (n = t[ne])
                            return n;
                        t = um(t)
                    }
                return e
            }
            t = n,
            n = t.parentNode
        }
        return null
    }
    function Ga(t) {
        if (t = t[ne] || t[qa]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3)
                return t
        }
        return null
    }
    function Bl(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6)
            return t.stateNode;
        throw Error(r(33))
    }
    function Xa(t) {
        var e = t[Hc];
        return e || (e = t[Hc] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        e
    }
    function te(t) {
        t[Ul] = !0
    }
    var qc = new Set
      , Yc = {};
    function ua(t, e) {
        Va(t, e),
        Va(t + "Capture", e)
    }
    function Va(t, e) {
        for (Yc[t] = e,
        t = 0; t < e.length; t++)
            qc.add(e[t])
    }
    var ky = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , Gc = {}
      , Xc = {};
    function Py(t) {
        return Ge.call(Xc, t) ? !0 : Ge.call(Gc, t) ? !1 : ky.test(t) ? Xc[t] = !0 : (Gc[t] = !0,
        !1)
    }
    function Pi(t, e, n) {
        if (Py(e))
            if (n === null)
                t.removeAttribute(e);
            else {
                switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                    t.removeAttribute(e);
                    return;
                case "boolean":
                    var l = e.toLowerCase().slice(0, 5);
                    if (l !== "data-" && l !== "aria-") {
                        t.removeAttribute(e);
                        return
                    }
                }
                t.setAttribute(e, "" + n)
            }
    }
    function Fi(t, e, n) {
        if (n === null)
            t.removeAttribute(e);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(e);
                return
            }
            t.setAttribute(e, "" + n)
        }
    }
    function en(t, e, n, l) {
        if (l === null)
            t.removeAttribute(n);
        else {
            switch (typeof l) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                t.removeAttribute(n);
                return
            }
            t.setAttributeNS(e, n, "" + l)
        }
    }
    function Ce(t) {
        switch (typeof t) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return t;
        case "object":
            return t;
        default:
            return ""
        }
    }
    function Vc(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }
    function Fy(t, e, n) {
        var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
        if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var s = l.get
              , o = l.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function() {
                    return s.call(this)
                },
                set: function(f) {
                    n = "" + f,
                    o.call(this, f)
                }
            }),
            Object.defineProperty(t, e, {
                enumerable: l.enumerable
            }),
            {
                getValue: function() {
                    return n
                },
                setValue: function(f) {
                    n = "" + f
                },
                stopTracking: function() {
                    t._valueTracker = null,
                    delete t[e]
                }
            }
        }
    }
    function Us(t) {
        if (!t._valueTracker) {
            var e = Vc(t) ? "checked" : "value";
            t._valueTracker = Fy(t, e, "" + t[e])
        }
    }
    function Qc(t) {
        if (!t)
            return !1;
        var e = t._valueTracker;
        if (!e)
            return !0;
        var n = e.getValue()
          , l = "";
        return t && (l = Vc(t) ? t.checked ? "true" : "false" : t.value),
        t = l,
        t !== n ? (e.setValue(t),
        !0) : !1
    }
    function Ii(t) {
        if (t = t || (typeof document < "u" ? document : void 0),
        typeof t > "u")
            return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var Iy = /[\n"\\]/g;
    function Ne(t) {
        return t.replace(Iy, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }
    function Bs(t, e, n, l, s, o, f, v) {
        t.name = "",
        f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" ? t.type = f : t.removeAttribute("type"),
        e != null ? f === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ce(e)) : t.value !== "" + Ce(e) && (t.value = "" + Ce(e)) : f !== "submit" && f !== "reset" || t.removeAttribute("value"),
        e != null ? Hs(t, f, Ce(e)) : n != null ? Hs(t, f, Ce(n)) : l != null && t.removeAttribute("value"),
        s == null && o != null && (t.defaultChecked = !!o),
        s != null && (t.checked = s && typeof s != "function" && typeof s != "symbol"),
        v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? t.name = "" + Ce(v) : t.removeAttribute("name")
    }
    function Zc(t, e, n, l, s, o, f, v) {
        if (o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (t.type = o),
        e != null || n != null) {
            if (!(o !== "submit" && o !== "reset" || e != null)) {
                Us(t);
                return
            }
            n = n != null ? "" + Ce(n) : "",
            e = e != null ? "" + Ce(e) : n,
            v || e === t.value || (t.value = e),
            t.defaultValue = e
        }
        l = l ?? s,
        l = typeof l != "function" && typeof l != "symbol" && !!l,
        t.checked = v ? t.checked : !!l,
        t.defaultChecked = !!l,
        f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (t.name = f),
        Us(t)
    }
    function Hs(t, e, n) {
        e === "number" && Ii(t.ownerDocument) === t || t.defaultValue === "" + n || (t.defaultValue = "" + n)
    }
    function Qa(t, e, n, l) {
        if (t = t.options,
        e) {
            e = {};
            for (var s = 0; s < n.length; s++)
                e["$" + n[s]] = !0;
            for (n = 0; n < t.length; n++)
                s = e.hasOwnProperty("$" + t[n].value),
                t[n].selected !== s && (t[n].selected = s),
                s && l && (t[n].defaultSelected = !0)
        } else {
            for (n = "" + Ce(n),
            e = null,
            s = 0; s < t.length; s++) {
                if (t[s].value === n) {
                    t[s].selected = !0,
                    l && (t[s].defaultSelected = !0);
                    return
                }
                e !== null || t[s].disabled || (e = t[s])
            }
            e !== null && (e.selected = !0)
        }
    }
    function Kc(t, e, n) {
        if (e != null && (e = "" + Ce(e),
        e !== t.value && (t.value = e),
        n == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = n != null ? "" + Ce(n) : ""
    }
    function Jc(t, e, n, l) {
        if (e == null) {
            if (l != null) {
                if (n != null)
                    throw Error(r(92));
                if (Ot(l)) {
                    if (1 < l.length)
                        throw Error(r(93));
                    l = l[0]
                }
                n = l
            }
            n == null && (n = ""),
            e = n
        }
        n = Ce(e),
        t.defaultValue = n,
        l = t.textContent,
        l === n && l !== "" && l !== null && (t.value = l),
        Us(t)
    }
    function Za(t, e) {
        if (e) {
            var n = t.firstChild;
            if (n && n === t.lastChild && n.nodeType === 3) {
                n.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var Wy = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function kc(t, e, n) {
        var l = e.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, n) : typeof n != "number" || n === 0 || Wy.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px"
    }
    function Pc(t, e, n) {
        if (e != null && typeof e != "object")
            throw Error(r(62));
        if (t = t.style,
        n != null) {
            for (var l in n)
                !n.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "");
            for (var s in e)
                l = e[s],
                e.hasOwnProperty(s) && n[s] !== l && kc(t, s, l)
        } else
            for (var o in e)
                e.hasOwnProperty(o) && kc(t, o, e[o])
    }
    function qs(t) {
        if (t.indexOf("-") === -1)
            return !1;
        switch (t) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var $y = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , tv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function Wi(t) {
        return tv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    function nn() {}
    var Ys = null;
    function Gs(t) {
        return t = t.target || t.srcElement || window,
        t.correspondingUseElement && (t = t.correspondingUseElement),
        t.nodeType === 3 ? t.parentNode : t
    }
    var Ka = null
      , Ja = null;
    function Fc(t) {
        var e = Ga(t);
        if (e && (t = e.stateNode)) {
            var n = t[de] || null;
            t: switch (t = e.stateNode,
            e.type) {
            case "input":
                if (Bs(t, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name),
                e = n.name,
                n.type === "radio" && e != null) {
                    for (n = t; n.parentNode; )
                        n = n.parentNode;
                    for (n = n.querySelectorAll('input[name="' + Ne("" + e) + '"][type="radio"]'),
                    e = 0; e < n.length; e++) {
                        var l = n[e];
                        if (l !== t && l.form === t.form) {
                            var s = l[de] || null;
                            if (!s)
                                throw Error(r(90));
                            Bs(l, s.value, s.defaultValue, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name)
                        }
                    }
                    for (e = 0; e < n.length; e++)
                        l = n[e],
                        l.form === t.form && Qc(l)
                }
                break t;
            case "textarea":
                Kc(t, n.value, n.defaultValue);
                break t;
            case "select":
                e = n.value,
                e != null && Qa(t, !!n.multiple, e, !1)
            }
        }
    }
    var Xs = !1;
    function Ic(t, e, n) {
        if (Xs)
            return t(e, n);
        Xs = !0;
        try {
            var l = t(e);
            return l
        } finally {
            if (Xs = !1,
            (Ka !== null || Ja !== null) && (qu(),
            Ka && (e = Ka,
            t = Ja,
            Ja = Ka = null,
            Fc(e),
            t)))
                for (e = 0; e < t.length; e++)
                    Fc(t[e])
        }
    }
    function Hl(t, e) {
        var n = t.stateNode;
        if (n === null)
            return null;
        var l = n[de] || null;
        if (l === null)
            return null;
        n = l[e];
        t: switch (e) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (l = !l.disabled) || (t = t.type,
            l = !(t === "button" || t === "input" || t === "select" || t === "textarea")),
            t = !l;
            break t;
        default:
            t = !1
        }
        if (t)
            return null;
        if (n && typeof n != "function")
            throw Error(r(231, e, typeof n));
        return n
    }
    var an = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , Vs = !1;
    if (an)
        try {
            var ql = {};
            Object.defineProperty(ql, "passive", {
                get: function() {
                    Vs = !0
                }
            }),
            window.addEventListener("test", ql, ql),
            window.removeEventListener("test", ql, ql)
        } catch {
            Vs = !1
        }
    var An = null
      , Qs = null
      , $i = null;
    function Wc() {
        if ($i)
            return $i;
        var t, e = Qs, n = e.length, l, s = "value"in An ? An.value : An.textContent, o = s.length;
        for (t = 0; t < n && e[t] === s[t]; t++)
            ;
        var f = n - t;
        for (l = 1; l <= f && e[n - l] === s[o - l]; l++)
            ;
        return $i = s.slice(t, 1 < l ? 1 - l : void 0)
    }
    function tu(t) {
        var e = t.keyCode;
        return "charCode"in t ? (t = t.charCode,
        t === 0 && e === 13 && (t = 13)) : t = e,
        t === 10 && (t = 13),
        32 <= t || t === 13 ? t : 0
    }
    function eu() {
        return !0
    }
    function $c() {
        return !1
    }
    function he(t) {
        function e(n, l, s, o, f) {
            this._reactName = n,
            this._targetInst = s,
            this.type = l,
            this.nativeEvent = o,
            this.target = f,
            this.currentTarget = null;
            for (var v in t)
                t.hasOwnProperty(v) && (n = t[v],
                this[v] = n ? n(o) : o[v]);
            return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? eu : $c,
            this.isPropagationStopped = $c,
            this
        }
        return g(e.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
                this.isDefaultPrevented = eu)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
                this.isPropagationStopped = eu)
            },
            persist: function() {},
            isPersistent: eu
        }),
        e
    }
    var sa = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(t) {
            return t.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, nu = he(sa), Yl = g({}, sa, {
        view: 0,
        detail: 0
    }), ev = he(Yl), Zs, Ks, Gl, au = g({}, Yl, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: ks,
        button: 0,
        buttons: 0,
        relatedTarget: function(t) {
            return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
        },
        movementX: function(t) {
            return "movementX"in t ? t.movementX : (t !== Gl && (Gl && t.type === "mousemove" ? (Zs = t.screenX - Gl.screenX,
            Ks = t.screenY - Gl.screenY) : Ks = Zs = 0,
            Gl = t),
            Zs)
        },
        movementY: function(t) {
            return "movementY"in t ? t.movementY : Ks
        }
    }), tf = he(au), nv = g({}, au, {
        dataTransfer: 0
    }), av = he(nv), lv = g({}, Yl, {
        relatedTarget: 0
    }), Js = he(lv), iv = g({}, sa, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), uv = he(iv), sv = g({}, sa, {
        clipboardData: function(t) {
            return "clipboardData"in t ? t.clipboardData : window.clipboardData
        }
    }), rv = he(sv), ov = g({}, sa, {
        data: 0
    }), ef = he(ov), cv = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, fv = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, dv = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function hv(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = dv[t]) ? !!e[t] : !1
    }
    function ks() {
        return hv
    }
    var mv = g({}, Yl, {
        key: function(t) {
            if (t.key) {
                var e = cv[t.key] || t.key;
                if (e !== "Unidentified")
                    return e
            }
            return t.type === "keypress" ? (t = tu(t),
            t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? fv[t.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: ks,
        charCode: function(t) {
            return t.type === "keypress" ? tu(t) : 0
        },
        keyCode: function(t) {
            return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        },
        which: function(t) {
            return t.type === "keypress" ? tu(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
        }
    })
      , pv = he(mv)
      , yv = g({}, au, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , nf = he(yv)
      , vv = g({}, Yl, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: ks
    })
      , gv = he(vv)
      , Sv = g({}, sa, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , bv = he(Sv)
      , xv = g({}, au, {
        deltaX: function(t) {
            return "deltaX"in t ? t.deltaX : "wheelDeltaX"in t ? -t.wheelDeltaX : 0
        },
        deltaY: function(t) {
            return "deltaY"in t ? t.deltaY : "wheelDeltaY"in t ? -t.wheelDeltaY : "wheelDelta"in t ? -t.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , _v = he(xv)
      , Ev = g({}, sa, {
        newState: 0,
        oldState: 0
    })
      , Rv = he(Ev)
      , Tv = [9, 13, 27, 32]
      , Ps = an && "CompositionEvent"in window
      , Xl = null;
    an && "documentMode"in document && (Xl = document.documentMode);
    var Mv = an && "TextEvent"in window && !Xl
      , af = an && (!Ps || Xl && 8 < Xl && 11 >= Xl)
      , lf = " "
      , uf = !1;
    function sf(t, e) {
        switch (t) {
        case "keyup":
            return Tv.indexOf(e.keyCode) !== -1;
        case "keydown":
            return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function rf(t) {
        return t = t.detail,
        typeof t == "object" && "data"in t ? t.data : null
    }
    var ka = !1;
    function Av(t, e) {
        switch (t) {
        case "compositionend":
            return rf(e);
        case "keypress":
            return e.which !== 32 ? null : (uf = !0,
            lf);
        case "textInput":
            return t = e.data,
            t === lf && uf ? null : t;
        default:
            return null
        }
    }
    function wv(t, e) {
        if (ka)
            return t === "compositionend" || !Ps && sf(t, e) ? (t = Wc(),
            $i = Qs = An = null,
            ka = !1,
            t) : null;
        switch (t) {
        case "paste":
            return null;
        case "keypress":
            if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                if (e.char && 1 < e.char.length)
                    return e.char;
                if (e.which)
                    return String.fromCharCode(e.which)
            }
            return null;
        case "compositionend":
            return af && e.locale !== "ko" ? null : e.data;
        default:
            return null
        }
    }
    var Ov = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function of(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!Ov[t.type] : e === "textarea"
    }
    function cf(t, e, n, l) {
        Ka ? Ja ? Ja.push(l) : Ja = [l] : Ka = l,
        e = Ku(e, "onChange"),
        0 < e.length && (n = new nu("onChange","change",null,n,l),
        t.push({
            event: n,
            listeners: e
        }))
    }
    var Vl = null
      , Ql = null;
    function zv(t) {
        Kh(t, 0)
    }
    function lu(t) {
        var e = Bl(t);
        if (Qc(e))
            return t
    }
    function ff(t, e) {
        if (t === "change")
            return e
    }
    var df = !1;
    if (an) {
        var Fs;
        if (an) {
            var Is = "oninput"in document;
            if (!Is) {
                var hf = document.createElement("div");
                hf.setAttribute("oninput", "return;"),
                Is = typeof hf.oninput == "function"
            }
            Fs = Is
        } else
            Fs = !1;
        df = Fs && (!document.documentMode || 9 < document.documentMode)
    }
    function mf() {
        Vl && (Vl.detachEvent("onpropertychange", pf),
        Ql = Vl = null)
    }
    function pf(t) {
        if (t.propertyName === "value" && lu(Ql)) {
            var e = [];
            cf(e, Ql, t, Gs(t)),
            Ic(zv, e)
        }
    }
    function Cv(t, e, n) {
        t === "focusin" ? (mf(),
        Vl = e,
        Ql = n,
        Vl.attachEvent("onpropertychange", pf)) : t === "focusout" && mf()
    }
    function Nv(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown")
            return lu(Ql)
    }
    function Dv(t, e) {
        if (t === "click")
            return lu(e)
    }
    function jv(t, e) {
        if (t === "input" || t === "change")
            return lu(e)
    }
    function Lv(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var Re = typeof Object.is == "function" ? Object.is : Lv;
    function Zl(t, e) {
        if (Re(t, e))
            return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null)
            return !1;
        var n = Object.keys(t)
          , l = Object.keys(e);
        if (n.length !== l.length)
            return !1;
        for (l = 0; l < n.length; l++) {
            var s = n[l];
            if (!Ge.call(e, s) || !Re(t[s], e[s]))
                return !1
        }
        return !0
    }
    function yf(t) {
        for (; t && t.firstChild; )
            t = t.firstChild;
        return t
    }
    function vf(t, e) {
        var n = yf(t);
        t = 0;
        for (var l; n; ) {
            if (n.nodeType === 3) {
                if (l = t + n.textContent.length,
                t <= e && l >= e)
                    return {
                        node: n,
                        offset: e - t
                    };
                t = l
            }
            t: {
                for (; n; ) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break t
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = yf(n)
        }
    }
    function gf(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? gf(t, e.parentNode) : "contains"in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }
    function Sf(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = Ii(t.document); e instanceof t.HTMLIFrameElement; ) {
            try {
                var n = typeof e.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n)
                t = e.contentWindow;
            else
                break;
            e = Ii(t.document)
        }
        return e
    }
    function Ws(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var Uv = an && "documentMode"in document && 11 >= document.documentMode
      , Pa = null
      , $s = null
      , Kl = null
      , tr = !1;
    function bf(t, e, n) {
        var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        tr || Pa == null || Pa !== Ii(l) || (l = Pa,
        "selectionStart"in l && Ws(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(),
        l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }),
        Kl && Zl(Kl, l) || (Kl = l,
        l = Ku($s, "onSelect"),
        0 < l.length && (e = new nu("onSelect","select",null,e,n),
        t.push({
            event: e,
            listeners: l
        }),
        e.target = Pa)))
    }
    function ra(t, e) {
        var n = {};
        return n[t.toLowerCase()] = e.toLowerCase(),
        n["Webkit" + t] = "webkit" + e,
        n["Moz" + t] = "moz" + e,
        n
    }
    var Fa = {
        animationend: ra("Animation", "AnimationEnd"),
        animationiteration: ra("Animation", "AnimationIteration"),
        animationstart: ra("Animation", "AnimationStart"),
        transitionrun: ra("Transition", "TransitionRun"),
        transitionstart: ra("Transition", "TransitionStart"),
        transitioncancel: ra("Transition", "TransitionCancel"),
        transitionend: ra("Transition", "TransitionEnd")
    }
      , er = {}
      , xf = {};
    an && (xf = document.createElement("div").style,
    "AnimationEvent"in window || (delete Fa.animationend.animation,
    delete Fa.animationiteration.animation,
    delete Fa.animationstart.animation),
    "TransitionEvent"in window || delete Fa.transitionend.transition);
    function oa(t) {
        if (er[t])
            return er[t];
        if (!Fa[t])
            return t;
        var e = Fa[t], n;
        for (n in e)
            if (e.hasOwnProperty(n) && n in xf)
                return er[t] = e[n];
        return t
    }
    var _f = oa("animationend")
      , Ef = oa("animationiteration")
      , Rf = oa("animationstart")
      , Bv = oa("transitionrun")
      , Hv = oa("transitionstart")
      , qv = oa("transitioncancel")
      , Tf = oa("transitionend")
      , Mf = new Map
      , nr = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    nr.push("scrollEnd");
    function Xe(t, e) {
        Mf.set(t, e),
        ua(e, [t])
    }
    var iu = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var e = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(e))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    }
      , De = []
      , Ia = 0
      , ar = 0;
    function uu() {
        for (var t = Ia, e = ar = Ia = 0; e < t; ) {
            var n = De[e];
            De[e++] = null;
            var l = De[e];
            De[e++] = null;
            var s = De[e];
            De[e++] = null;
            var o = De[e];
            if (De[e++] = null,
            l !== null && s !== null) {
                var f = l.pending;
                f === null ? s.next = s : (s.next = f.next,
                f.next = s),
                l.pending = s
            }
            o !== 0 && Af(n, s, o)
        }
    }
    function su(t, e, n, l) {
        De[Ia++] = t,
        De[Ia++] = e,
        De[Ia++] = n,
        De[Ia++] = l,
        ar |= l,
        t.lanes |= l,
        t = t.alternate,
        t !== null && (t.lanes |= l)
    }
    function lr(t, e, n, l) {
        return su(t, e, n, l),
        ru(t)
    }
    function ca(t, e) {
        return su(t, null, null, e),
        ru(t)
    }
    function Af(t, e, n) {
        t.lanes |= n;
        var l = t.alternate;
        l !== null && (l.lanes |= n);
        for (var s = !1, o = t.return; o !== null; )
            o.childLanes |= n,
            l = o.alternate,
            l !== null && (l.childLanes |= n),
            o.tag === 22 && (t = o.stateNode,
            t === null || t._visibility & 1 || (s = !0)),
            t = o,
            o = o.return;
        return t.tag === 3 ? (o = t.stateNode,
        s && e !== null && (s = 31 - Ee(n),
        t = o.hiddenUpdates,
        l = t[s],
        l === null ? t[s] = [e] : l.push(e),
        e.lane = n | 536870912),
        o) : null
    }
    function ru(t) {
        if (50 < mi)
            throw mi = 0,
            mo = null,
            Error(r(185));
        for (var e = t.return; e !== null; )
            t = e,
            e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var Wa = {};
    function Yv(t, e, n, l) {
        this.tag = t,
        this.key = n,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = e,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = l,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function Te(t, e, n, l) {
        return new Yv(t,e,n,l)
    }
    function ir(t) {
        return t = t.prototype,
        !(!t || !t.isReactComponent)
    }
    function ln(t, e) {
        var n = t.alternate;
        return n === null ? (n = Te(t.tag, e, t.key, t.mode),
        n.elementType = t.elementType,
        n.type = t.type,
        n.stateNode = t.stateNode,
        n.alternate = t,
        t.alternate = n) : (n.pendingProps = e,
        n.type = t.type,
        n.flags = 0,
        n.subtreeFlags = 0,
        n.deletions = null),
        n.flags = t.flags & 65011712,
        n.childLanes = t.childLanes,
        n.lanes = t.lanes,
        n.child = t.child,
        n.memoizedProps = t.memoizedProps,
        n.memoizedState = t.memoizedState,
        n.updateQueue = t.updateQueue,
        e = t.dependencies,
        n.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        },
        n.sibling = t.sibling,
        n.index = t.index,
        n.ref = t.ref,
        n.refCleanup = t.refCleanup,
        n
    }
    function wf(t, e) {
        t.flags &= 65011714;
        var n = t.alternate;
        return n === null ? (t.childLanes = 0,
        t.lanes = e,
        t.child = null,
        t.subtreeFlags = 0,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.updateQueue = null,
        t.dependencies = null,
        t.stateNode = null) : (t.childLanes = n.childLanes,
        t.lanes = n.lanes,
        t.child = n.child,
        t.subtreeFlags = 0,
        t.deletions = null,
        t.memoizedProps = n.memoizedProps,
        t.memoizedState = n.memoizedState,
        t.updateQueue = n.updateQueue,
        t.type = n.type,
        e = n.dependencies,
        t.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }),
        t
    }
    function ou(t, e, n, l, s, o) {
        var f = 0;
        if (l = t,
        typeof t == "function")
            ir(t) && (f = 1);
        else if (typeof t == "string")
            f = Zg(t, n, I.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else
            t: switch (t) {
            case F:
                return t = Te(31, n, e, s),
                t.elementType = F,
                t.lanes = o,
                t;
            case N:
                return fa(n.children, s, o, e);
            case R:
                f = 8,
                s |= 24;
                break;
            case O:
                return t = Te(12, n, e, s | 2),
                t.elementType = O,
                t.lanes = o,
                t;
            case J:
                return t = Te(13, n, e, s),
                t.elementType = J,
                t.lanes = o,
                t;
            case W:
                return t = Te(19, n, e, s),
                t.elementType = W,
                t.lanes = o,
                t;
            default:
                if (typeof t == "object" && t !== null)
                    switch (t.$$typeof) {
                    case V:
                        f = 10;
                        break t;
                    case Q:
                        f = 9;
                        break t;
                    case Z:
                        f = 11;
                        break t;
                    case X:
                        f = 14;
                        break t;
                    case k:
                        f = 16,
                        l = null;
                        break t
                    }
                f = 29,
                n = Error(r(130, t === null ? "null" : typeof t, "")),
                l = null
            }
        return e = Te(f, n, e, s),
        e.elementType = t,
        e.type = l,
        e.lanes = o,
        e
    }
    function fa(t, e, n, l) {
        return t = Te(7, t, l, e),
        t.lanes = n,
        t
    }
    function ur(t, e, n) {
        return t = Te(6, t, null, e),
        t.lanes = n,
        t
    }
    function Of(t) {
        var e = Te(18, null, null, 0);
        return e.stateNode = t,
        e
    }
    function sr(t, e, n) {
        return e = Te(4, t.children !== null ? t.children : [], t.key, e),
        e.lanes = n,
        e.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        },
        e
    }
    var zf = new WeakMap;
    function je(t, e) {
        if (typeof t == "object" && t !== null) {
            var n = zf.get(t);
            return n !== void 0 ? n : (e = {
                value: t,
                source: e,
                stack: Ba(e)
            },
            zf.set(t, e),
            e)
        }
        return {
            value: t,
            source: e,
            stack: Ba(e)
        }
    }
    var $a = []
      , tl = 0
      , cu = null
      , Jl = 0
      , Le = []
      , Ue = 0
      , wn = null
      , Je = 1
      , ke = "";
    function un(t, e) {
        $a[tl++] = Jl,
        $a[tl++] = cu,
        cu = t,
        Jl = e
    }
    function Cf(t, e, n) {
        Le[Ue++] = Je,
        Le[Ue++] = ke,
        Le[Ue++] = wn,
        wn = t;
        var l = Je;
        t = ke;
        var s = 32 - Ee(l) - 1;
        l &= ~(1 << s),
        n += 1;
        var o = 32 - Ee(e) + s;
        if (30 < o) {
            var f = s - s % 5;
            o = (l & (1 << f) - 1).toString(32),
            l >>= f,
            s -= f,
            Je = 1 << 32 - Ee(e) + s | n << s | l,
            ke = o + t
        } else
            Je = 1 << o | n << s | l,
            ke = t
    }
    function rr(t) {
        t.return !== null && (un(t, 1),
        Cf(t, 1, 0))
    }
    function or(t) {
        for (; t === cu; )
            cu = $a[--tl],
            $a[tl] = null,
            Jl = $a[--tl],
            $a[tl] = null;
        for (; t === wn; )
            wn = Le[--Ue],
            Le[Ue] = null,
            ke = Le[--Ue],
            Le[Ue] = null,
            Je = Le[--Ue],
            Le[Ue] = null
    }
    function Nf(t, e) {
        Le[Ue++] = Je,
        Le[Ue++] = ke,
        Le[Ue++] = wn,
        Je = e.id,
        ke = e.overflow,
        wn = t
    }
    var ae = null
      , Ut = null
      , bt = !1
      , On = null
      , Be = !1
      , cr = Error(r(519));
    function zn(t) {
        var e = Error(r(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw kl(je(e, t)),
        cr
    }
    function Df(t) {
        var e = t.stateNode
          , n = t.type
          , l = t.memoizedProps;
        switch (e[ne] = t,
        e[de] = l,
        n) {
        case "dialog":
            pt("cancel", e),
            pt("close", e);
            break;
        case "iframe":
        case "object":
        case "embed":
            pt("load", e);
            break;
        case "video":
        case "audio":
            for (n = 0; n < yi.length; n++)
                pt(yi[n], e);
            break;
        case "source":
            pt("error", e);
            break;
        case "img":
        case "image":
        case "link":
            pt("error", e),
            pt("load", e);
            break;
        case "details":
            pt("toggle", e);
            break;
        case "input":
            pt("invalid", e),
            Zc(e, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
            break;
        case "select":
            pt("invalid", e);
            break;
        case "textarea":
            pt("invalid", e),
            Jc(e, l.value, l.defaultValue, l.children)
        }
        n = l.children,
        typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || l.suppressHydrationWarning === !0 || Fh(e.textContent, n) ? (l.popover != null && (pt("beforetoggle", e),
        pt("toggle", e)),
        l.onScroll != null && pt("scroll", e),
        l.onScrollEnd != null && pt("scrollend", e),
        l.onClick != null && (e.onclick = nn),
        e = !0) : e = !1,
        e || zn(t, !0)
    }
    function jf(t) {
        for (ae = t.return; ae; )
            switch (ae.tag) {
            case 5:
            case 31:
            case 13:
                Be = !1;
                return;
            case 27:
            case 3:
                Be = !0;
                return;
            default:
                ae = ae.return
            }
    }
    function el(t) {
        if (t !== ae)
            return !1;
        if (!bt)
            return jf(t),
            bt = !0,
            !1;
        var e = t.tag, n;
        if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type,
        n = !(n !== "form" && n !== "button") || Oo(t.type, t.memoizedProps)),
        n = !n),
        n && Ut && zn(t),
        jf(t),
        e === 13) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(r(317));
            Ut = im(t)
        } else if (e === 31) {
            if (t = t.memoizedState,
            t = t !== null ? t.dehydrated : null,
            !t)
                throw Error(r(317));
            Ut = im(t)
        } else
            e === 27 ? (e = Ut,
            Qn(t.type) ? (t = jo,
            jo = null,
            Ut = t) : Ut = e) : Ut = ae ? qe(t.stateNode.nextSibling) : null;
        return !0
    }
    function da() {
        Ut = ae = null,
        bt = !1
    }
    function fr() {
        var t = On;
        return t !== null && (ve === null ? ve = t : ve.push.apply(ve, t),
        On = null),
        t
    }
    function kl(t) {
        On === null ? On = [t] : On.push(t)
    }
    var dr = M(null)
      , ha = null
      , sn = null;
    function Cn(t, e, n) {
        P(dr, e._currentValue),
        e._currentValue = n
    }
    function rn(t) {
        t._currentValue = dr.current,
        Y(dr)
    }
    function hr(t, e, n) {
        for (; t !== null; ) {
            var l = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e,
            l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e),
            t === n)
                break;
            t = t.return
        }
    }
    function mr(t, e, n, l) {
        var s = t.child;
        for (s !== null && (s.return = t); s !== null; ) {
            var o = s.dependencies;
            if (o !== null) {
                var f = s.child;
                o = o.firstContext;
                t: for (; o !== null; ) {
                    var v = o;
                    o = s;
                    for (var E = 0; E < e.length; E++)
                        if (v.context === e[E]) {
                            o.lanes |= n,
                            v = o.alternate,
                            v !== null && (v.lanes |= n),
                            hr(o.return, n, t),
                            l || (f = null);
                            break t
                        }
                    o = v.next
                }
            } else if (s.tag === 18) {
                if (f = s.return,
                f === null)
                    throw Error(r(341));
                f.lanes |= n,
                o = f.alternate,
                o !== null && (o.lanes |= n),
                hr(f, n, t),
                f = null
            } else
                f = s.child;
            if (f !== null)
                f.return = s;
            else
                for (f = s; f !== null; ) {
                    if (f === t) {
                        f = null;
                        break
                    }
                    if (s = f.sibling,
                    s !== null) {
                        s.return = f.return,
                        f = s;
                        break
                    }
                    f = f.return
                }
            s = f
        }
    }
    function nl(t, e, n, l) {
        t = null;
        for (var s = e, o = !1; s !== null; ) {
            if (!o) {
                if ((s.flags & 524288) !== 0)
                    o = !0;
                else if ((s.flags & 262144) !== 0)
                    break
            }
            if (s.tag === 10) {
                var f = s.alternate;
                if (f === null)
                    throw Error(r(387));
                if (f = f.memoizedProps,
                f !== null) {
                    var v = s.type;
                    Re(s.pendingProps.value, f.value) || (t !== null ? t.push(v) : t = [v])
                }
            } else if (s === yt.current) {
                if (f = s.alternate,
                f === null)
                    throw Error(r(387));
                f.memoizedState.memoizedState !== s.memoizedState.memoizedState && (t !== null ? t.push(xi) : t = [xi])
            }
            s = s.return
        }
        t !== null && mr(e, t, n, l),
        e.flags |= 262144
    }
    function fu(t) {
        for (t = t.firstContext; t !== null; ) {
            if (!Re(t.context._currentValue, t.memoizedValue))
                return !0;
            t = t.next
        }
        return !1
    }
    function ma(t) {
        ha = t,
        sn = null,
        t = t.dependencies,
        t !== null && (t.firstContext = null)
    }
    function le(t) {
        return Lf(ha, t)
    }
    function du(t, e) {
        return ha === null && ma(t),
        Lf(t, e)
    }
    function Lf(t, e) {
        var n = e._currentValue;
        if (e = {
            context: e,
            memoizedValue: n,
            next: null
        },
        sn === null) {
            if (t === null)
                throw Error(r(308));
            sn = e,
            t.dependencies = {
                lanes: 0,
                firstContext: e
            },
            t.flags |= 524288
        } else
            sn = sn.next = e;
        return n
    }
    var Gv = typeof AbortController < "u" ? AbortController : function() {
        var t = []
          , e = this.signal = {
            aborted: !1,
            addEventListener: function(n, l) {
                t.push(l)
            }
        };
        this.abort = function() {
            e.aborted = !0,
            t.forEach(function(n) {
                return n()
            })
        }
    }
      , Xv = a.unstable_scheduleCallback
      , Vv = a.unstable_NormalPriority
      , Kt = {
        $$typeof: V,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function pr() {
        return {
            controller: new Gv,
            data: new Map,
            refCount: 0
        }
    }
    function Pl(t) {
        t.refCount--,
        t.refCount === 0 && Xv(Vv, function() {
            t.controller.abort()
        })
    }
    var Fl = null
      , yr = 0
      , al = 0
      , ll = null;
    function Qv(t, e) {
        if (Fl === null) {
            var n = Fl = [];
            yr = 0,
            al = bo(),
            ll = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    n.push(l)
                }
            }
        }
        return yr++,
        e.then(Uf, Uf),
        e
    }
    function Uf() {
        if (--yr === 0 && Fl !== null) {
            ll !== null && (ll.status = "fulfilled");
            var t = Fl;
            Fl = null,
            al = 0,
            ll = null;
            for (var e = 0; e < t.length; e++)
                (0,
                t[e])()
        }
    }
    function Zv(t, e) {
        var n = []
          , l = {
            status: "pending",
            value: null,
            reason: null,
            then: function(s) {
                n.push(s)
            }
        };
        return t.then(function() {
            l.status = "fulfilled",
            l.value = e;
            for (var s = 0; s < n.length; s++)
                (0,
                n[s])(e)
        }, function(s) {
            for (l.status = "rejected",
            l.reason = s,
            s = 0; s < n.length; s++)
                (0,
                n[s])(void 0)
        }),
        l
    }
    var Bf = B.S;
    B.S = function(t, e) {
        bh = ht(),
        typeof e == "object" && e !== null && typeof e.then == "function" && Qv(t, e),
        Bf !== null && Bf(t, e)
    }
    ;
    var pa = M(null);
    function vr() {
        var t = pa.current;
        return t !== null ? t : Dt.pooledCache
    }
    function hu(t, e) {
        e === null ? P(pa, pa.current) : P(pa, e.pool)
    }
    function Hf() {
        var t = vr();
        return t === null ? null : {
            parent: Kt._currentValue,
            pool: t
        }
    }
    var il = Error(r(460))
      , gr = Error(r(474))
      , mu = Error(r(542))
      , pu = {
        then: function() {}
    };
    function qf(t) {
        return t = t.status,
        t === "fulfilled" || t === "rejected"
    }
    function Yf(t, e, n) {
        switch (n = t[n],
        n === void 0 ? t.push(e) : n !== e && (e.then(nn, nn),
        e = n),
        e.status) {
        case "fulfilled":
            return e.value;
        case "rejected":
            throw t = e.reason,
            Xf(t),
            t;
        default:
            if (typeof e.status == "string")
                e.then(nn, nn);
            else {
                if (t = Dt,
                t !== null && 100 < t.shellSuspendCounter)
                    throw Error(r(482));
                t = e,
                t.status = "pending",
                t.then(function(l) {
                    if (e.status === "pending") {
                        var s = e;
                        s.status = "fulfilled",
                        s.value = l
                    }
                }, function(l) {
                    if (e.status === "pending") {
                        var s = e;
                        s.status = "rejected",
                        s.reason = l
                    }
                })
            }
            switch (e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason,
                Xf(t),
                t
            }
            throw va = e,
            il
        }
    }
    function ya(t) {
        try {
            var e = t._init;
            return e(t._payload)
        } catch (n) {
            throw n !== null && typeof n == "object" && typeof n.then == "function" ? (va = n,
            il) : n
        }
    }
    var va = null;
    function Gf() {
        if (va === null)
            throw Error(r(459));
        var t = va;
        return va = null,
        t
    }
    function Xf(t) {
        if (t === il || t === mu)
            throw Error(r(483))
    }
    var ul = null
      , Il = 0;
    function yu(t) {
        var e = Il;
        return Il += 1,
        ul === null && (ul = []),
        Yf(ul, t, e)
    }
    function Wl(t, e) {
        e = e.props.ref,
        t.ref = e !== void 0 ? e : null
    }
    function vu(t, e) {
        throw e.$$typeof === x ? Error(r(525)) : (t = Object.prototype.toString.call(e),
        Error(r(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }
    function Vf(t) {
        function e(z, A) {
            if (t) {
                var D = z.deletions;
                D === null ? (z.deletions = [A],
                z.flags |= 16) : D.push(A)
            }
        }
        function n(z, A) {
            if (!t)
                return null;
            for (; A !== null; )
                e(z, A),
                A = A.sibling;
            return null
        }
        function l(z) {
            for (var A = new Map; z !== null; )
                z.key !== null ? A.set(z.key, z) : A.set(z.index, z),
                z = z.sibling;
            return A
        }
        function s(z, A) {
            return z = ln(z, A),
            z.index = 0,
            z.sibling = null,
            z
        }
        function o(z, A, D) {
            return z.index = D,
            t ? (D = z.alternate,
            D !== null ? (D = D.index,
            D < A ? (z.flags |= 67108866,
            A) : D) : (z.flags |= 67108866,
            A)) : (z.flags |= 1048576,
            A)
        }
        function f(z) {
            return t && z.alternate === null && (z.flags |= 67108866),
            z
        }
        function v(z, A, D, q) {
            return A === null || A.tag !== 6 ? (A = ur(D, z.mode, q),
            A.return = z,
            A) : (A = s(A, D),
            A.return = z,
            A)
        }
        function E(z, A, D, q) {
            var at = D.type;
            return at === N ? H(z, A, D.props.children, q, D.key) : A !== null && (A.elementType === at || typeof at == "object" && at !== null && at.$$typeof === k && ya(at) === A.type) ? (A = s(A, D.props),
            Wl(A, D),
            A.return = z,
            A) : (A = ou(D.type, D.key, D.props, null, z.mode, q),
            Wl(A, D),
            A.return = z,
            A)
        }
        function j(z, A, D, q) {
            return A === null || A.tag !== 4 || A.stateNode.containerInfo !== D.containerInfo || A.stateNode.implementation !== D.implementation ? (A = sr(D, z.mode, q),
            A.return = z,
            A) : (A = s(A, D.children || []),
            A.return = z,
            A)
        }
        function H(z, A, D, q, at) {
            return A === null || A.tag !== 7 ? (A = fa(D, z.mode, q, at),
            A.return = z,
            A) : (A = s(A, D),
            A.return = z,
            A)
        }
        function G(z, A, D) {
            if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
                return A = ur("" + A, z.mode, D),
                A.return = z,
                A;
            if (typeof A == "object" && A !== null) {
                switch (A.$$typeof) {
                case _:
                    return D = ou(A.type, A.key, A.props, null, z.mode, D),
                    Wl(D, A),
                    D.return = z,
                    D;
                case w:
                    return A = sr(A, z.mode, D),
                    A.return = z,
                    A;
                case k:
                    return A = ya(A),
                    G(z, A, D)
                }
                if (Ot(A) || dt(A))
                    return A = fa(A, z.mode, D, null),
                    A.return = z,
                    A;
                if (typeof A.then == "function")
                    return G(z, yu(A), D);
                if (A.$$typeof === V)
                    return G(z, du(z, A), D);
                vu(z, A)
            }
            return null
        }
        function L(z, A, D, q) {
            var at = A !== null ? A.key : null;
            if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
                return at !== null ? null : v(z, A, "" + D, q);
            if (typeof D == "object" && D !== null) {
                switch (D.$$typeof) {
                case _:
                    return D.key === at ? E(z, A, D, q) : null;
                case w:
                    return D.key === at ? j(z, A, D, q) : null;
                case k:
                    return D = ya(D),
                    L(z, A, D, q)
                }
                if (Ot(D) || dt(D))
                    return at !== null ? null : H(z, A, D, q, null);
                if (typeof D.then == "function")
                    return L(z, A, yu(D), q);
                if (D.$$typeof === V)
                    return L(z, A, du(z, D), q);
                vu(z, D)
            }
            return null
        }
        function U(z, A, D, q, at) {
            if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint")
                return z = z.get(D) || null,
                v(A, z, "" + q, at);
            if (typeof q == "object" && q !== null) {
                switch (q.$$typeof) {
                case _:
                    return z = z.get(q.key === null ? D : q.key) || null,
                    E(A, z, q, at);
                case w:
                    return z = z.get(q.key === null ? D : q.key) || null,
                    j(A, z, q, at);
                case k:
                    return q = ya(q),
                    U(z, A, D, q, at)
                }
                if (Ot(q) || dt(q))
                    return z = z.get(D) || null,
                    H(A, z, q, at, null);
                if (typeof q.then == "function")
                    return U(z, A, D, yu(q), at);
                if (q.$$typeof === V)
                    return U(z, A, D, du(A, q), at);
                vu(A, q)
            }
            return null
        }
        function $(z, A, D, q) {
            for (var at = null, _t = null, et = A, ct = A = 0, gt = null; et !== null && ct < D.length; ct++) {
                et.index > ct ? (gt = et,
                et = null) : gt = et.sibling;
                var Et = L(z, et, D[ct], q);
                if (Et === null) {
                    et === null && (et = gt);
                    break
                }
                t && et && Et.alternate === null && e(z, et),
                A = o(Et, A, ct),
                _t === null ? at = Et : _t.sibling = Et,
                _t = Et,
                et = gt
            }
            if (ct === D.length)
                return n(z, et),
                bt && un(z, ct),
                at;
            if (et === null) {
                for (; ct < D.length; ct++)
                    et = G(z, D[ct], q),
                    et !== null && (A = o(et, A, ct),
                    _t === null ? at = et : _t.sibling = et,
                    _t = et);
                return bt && un(z, ct),
                at
            }
            for (et = l(et); ct < D.length; ct++)
                gt = U(et, z, ct, D[ct], q),
                gt !== null && (t && gt.alternate !== null && et.delete(gt.key === null ? ct : gt.key),
                A = o(gt, A, ct),
                _t === null ? at = gt : _t.sibling = gt,
                _t = gt);
            return t && et.forEach(function(Pn) {
                return e(z, Pn)
            }),
            bt && un(z, ct),
            at
        }
        function it(z, A, D, q) {
            if (D == null)
                throw Error(r(151));
            for (var at = null, _t = null, et = A, ct = A = 0, gt = null, Et = D.next(); et !== null && !Et.done; ct++,
            Et = D.next()) {
                et.index > ct ? (gt = et,
                et = null) : gt = et.sibling;
                var Pn = L(z, et, Et.value, q);
                if (Pn === null) {
                    et === null && (et = gt);
                    break
                }
                t && et && Pn.alternate === null && e(z, et),
                A = o(Pn, A, ct),
                _t === null ? at = Pn : _t.sibling = Pn,
                _t = Pn,
                et = gt
            }
            if (Et.done)
                return n(z, et),
                bt && un(z, ct),
                at;
            if (et === null) {
                for (; !Et.done; ct++,
                Et = D.next())
                    Et = G(z, Et.value, q),
                    Et !== null && (A = o(Et, A, ct),
                    _t === null ? at = Et : _t.sibling = Et,
                    _t = Et);
                return bt && un(z, ct),
                at
            }
            for (et = l(et); !Et.done; ct++,
            Et = D.next())
                Et = U(et, z, ct, Et.value, q),
                Et !== null && (t && Et.alternate !== null && et.delete(Et.key === null ? ct : Et.key),
                A = o(Et, A, ct),
                _t === null ? at = Et : _t.sibling = Et,
                _t = Et);
            return t && et.forEach(function(n0) {
                return e(z, n0)
            }),
            bt && un(z, ct),
            at
        }
        function Nt(z, A, D, q) {
            if (typeof D == "object" && D !== null && D.type === N && D.key === null && (D = D.props.children),
            typeof D == "object" && D !== null) {
                switch (D.$$typeof) {
                case _:
                    t: {
                        for (var at = D.key; A !== null; ) {
                            if (A.key === at) {
                                if (at = D.type,
                                at === N) {
                                    if (A.tag === 7) {
                                        n(z, A.sibling),
                                        q = s(A, D.props.children),
                                        q.return = z,
                                        z = q;
                                        break t
                                    }
                                } else if (A.elementType === at || typeof at == "object" && at !== null && at.$$typeof === k && ya(at) === A.type) {
                                    n(z, A.sibling),
                                    q = s(A, D.props),
                                    Wl(q, D),
                                    q.return = z,
                                    z = q;
                                    break t
                                }
                                n(z, A);
                                break
                            } else
                                e(z, A);
                            A = A.sibling
                        }
                        D.type === N ? (q = fa(D.props.children, z.mode, q, D.key),
                        q.return = z,
                        z = q) : (q = ou(D.type, D.key, D.props, null, z.mode, q),
                        Wl(q, D),
                        q.return = z,
                        z = q)
                    }
                    return f(z);
                case w:
                    t: {
                        for (at = D.key; A !== null; ) {
                            if (A.key === at)
                                if (A.tag === 4 && A.stateNode.containerInfo === D.containerInfo && A.stateNode.implementation === D.implementation) {
                                    n(z, A.sibling),
                                    q = s(A, D.children || []),
                                    q.return = z,
                                    z = q;
                                    break t
                                } else {
                                    n(z, A);
                                    break
                                }
                            else
                                e(z, A);
                            A = A.sibling
                        }
                        q = sr(D, z.mode, q),
                        q.return = z,
                        z = q
                    }
                    return f(z);
                case k:
                    return D = ya(D),
                    Nt(z, A, D, q)
                }
                if (Ot(D))
                    return $(z, A, D, q);
                if (dt(D)) {
                    if (at = dt(D),
                    typeof at != "function")
                        throw Error(r(150));
                    return D = at.call(D),
                    it(z, A, D, q)
                }
                if (typeof D.then == "function")
                    return Nt(z, A, yu(D), q);
                if (D.$$typeof === V)
                    return Nt(z, A, du(z, D), q);
                vu(z, D)
            }
            return typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint" ? (D = "" + D,
            A !== null && A.tag === 6 ? (n(z, A.sibling),
            q = s(A, D),
            q.return = z,
            z = q) : (n(z, A),
            q = ur(D, z.mode, q),
            q.return = z,
            z = q),
            f(z)) : n(z, A)
        }
        return function(z, A, D, q) {
            try {
                Il = 0;
                var at = Nt(z, A, D, q);
                return ul = null,
                at
            } catch (et) {
                if (et === il || et === mu)
                    throw et;
                var _t = Te(29, et, null, z.mode);
                return _t.lanes = q,
                _t.return = z,
                _t
            }
        }
    }
    var ga = Vf(!0)
      , Qf = Vf(!1)
      , Nn = !1;
    function Sr(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function br(t, e) {
        t = t.updateQueue,
        e.updateQueue === t && (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }
    function Dn(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function jn(t, e, n) {
        var l = t.updateQueue;
        if (l === null)
            return null;
        if (l = l.shared,
        (Mt & 2) !== 0) {
            var s = l.pending;
            return s === null ? e.next = e : (e.next = s.next,
            s.next = e),
            l.pending = e,
            e = ru(t),
            Af(t, null, n),
            e
        }
        return su(t, l, e, n),
        ru(t)
    }
    function $l(t, e, n) {
        if (e = e.updateQueue,
        e !== null && (e = e.shared,
        (n & 4194048) !== 0)) {
            var l = e.lanes;
            l &= t.pendingLanes,
            n |= l,
            e.lanes = n,
            jc(t, n)
        }
    }
    function xr(t, e) {
        var n = t.updateQueue
          , l = t.alternate;
        if (l !== null && (l = l.updateQueue,
        n === l)) {
            var s = null
              , o = null;
            if (n = n.firstBaseUpdate,
            n !== null) {
                do {
                    var f = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    o === null ? s = o = f : o = o.next = f,
                    n = n.next
                } while (n !== null);
                o === null ? s = o = e : o = o.next = e
            } else
                s = o = e;
            n = {
                baseState: l.baseState,
                firstBaseUpdate: s,
                lastBaseUpdate: o,
                shared: l.shared,
                callbacks: l.callbacks
            },
            t.updateQueue = n;
            return
        }
        t = n.lastBaseUpdate,
        t === null ? n.firstBaseUpdate = e : t.next = e,
        n.lastBaseUpdate = e
    }
    var _r = !1;
    function ti() {
        if (_r) {
            var t = ll;
            if (t !== null)
                throw t
        }
    }
    function ei(t, e, n, l) {
        _r = !1;
        var s = t.updateQueue;
        Nn = !1;
        var o = s.firstBaseUpdate
          , f = s.lastBaseUpdate
          , v = s.shared.pending;
        if (v !== null) {
            s.shared.pending = null;
            var E = v
              , j = E.next;
            E.next = null,
            f === null ? o = j : f.next = j,
            f = E;
            var H = t.alternate;
            H !== null && (H = H.updateQueue,
            v = H.lastBaseUpdate,
            v !== f && (v === null ? H.firstBaseUpdate = j : v.next = j,
            H.lastBaseUpdate = E))
        }
        if (o !== null) {
            var G = s.baseState;
            f = 0,
            H = j = E = null,
            v = o;
            do {
                var L = v.lane & -536870913
                  , U = L !== v.lane;
                if (U ? (vt & L) === L : (l & L) === L) {
                    L !== 0 && L === al && (_r = !0),
                    H !== null && (H = H.next = {
                        lane: 0,
                        tag: v.tag,
                        payload: v.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var $ = t
                          , it = v;
                        L = e;
                        var Nt = n;
                        switch (it.tag) {
                        case 1:
                            if ($ = it.payload,
                            typeof $ == "function") {
                                G = $.call(Nt, G, L);
                                break t
                            }
                            G = $;
                            break t;
                        case 3:
                            $.flags = $.flags & -65537 | 128;
                        case 0:
                            if ($ = it.payload,
                            L = typeof $ == "function" ? $.call(Nt, G, L) : $,
                            L == null)
                                break t;
                            G = g({}, G, L);
                            break t;
                        case 2:
                            Nn = !0
                        }
                    }
                    L = v.callback,
                    L !== null && (t.flags |= 64,
                    U && (t.flags |= 8192),
                    U = s.callbacks,
                    U === null ? s.callbacks = [L] : U.push(L))
                } else
                    U = {
                        lane: L,
                        tag: v.tag,
                        payload: v.payload,
                        callback: v.callback,
                        next: null
                    },
                    H === null ? (j = H = U,
                    E = G) : H = H.next = U,
                    f |= L;
                if (v = v.next,
                v === null) {
                    if (v = s.shared.pending,
                    v === null)
                        break;
                    U = v,
                    v = U.next,
                    U.next = null,
                    s.lastBaseUpdate = U,
                    s.shared.pending = null
                }
            } while (!0);
            H === null && (E = G),
            s.baseState = E,
            s.firstBaseUpdate = j,
            s.lastBaseUpdate = H,
            o === null && (s.shared.lanes = 0),
            qn |= f,
            t.lanes = f,
            t.memoizedState = G
        }
    }
    function Zf(t, e) {
        if (typeof t != "function")
            throw Error(r(191, t));
        t.call(e)
    }
    function Kf(t, e) {
        var n = t.callbacks;
        if (n !== null)
            for (t.callbacks = null,
            t = 0; t < n.length; t++)
                Zf(n[t], e)
    }
    var sl = M(null)
      , gu = M(0);
    function Jf(t, e) {
        t = vn,
        P(gu, t),
        P(sl, e),
        vn = t | e.baseLanes
    }
    function Er() {
        P(gu, vn),
        P(sl, sl.current)
    }
    function Rr() {
        vn = gu.current,
        Y(sl),
        Y(gu)
    }
    var Me = M(null)
      , He = null;
    function Ln(t) {
        var e = t.alternate;
        P(Qt, Qt.current & 1),
        P(Me, t),
        He === null && (e === null || sl.current !== null || e.memoizedState !== null) && (He = t)
    }
    function Tr(t) {
        P(Qt, Qt.current),
        P(Me, t),
        He === null && (He = t)
    }
    function kf(t) {
        t.tag === 22 ? (P(Qt, Qt.current),
        P(Me, t),
        He === null && (He = t)) : Un()
    }
    function Un() {
        P(Qt, Qt.current),
        P(Me, Me.current)
    }
    function Ae(t) {
        Y(Me),
        He === t && (He = null),
        Y(Qt)
    }
    var Qt = M(0);
    function Su(t) {
        for (var e = t; e !== null; ) {
            if (e.tag === 13) {
                var n = e.memoizedState;
                if (n !== null && (n = n.dehydrated,
                n === null || No(n) || Do(n)))
                    return e
            } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
                if ((e.flags & 128) !== 0)
                    return e
            } else if (e.child !== null) {
                e.child.return = e,
                e = e.child;
                continue
            }
            if (e === t)
                break;
            for (; e.sibling === null; ) {
                if (e.return === null || e.return === t)
                    return null;
                e = e.return
            }
            e.sibling.return = e.return,
            e = e.sibling
        }
        return null
    }
    var on = 0
      , ot = null
      , zt = null
      , Jt = null
      , bu = !1
      , rl = !1
      , Sa = !1
      , xu = 0
      , ni = 0
      , ol = null
      , Kv = 0;
    function Gt() {
        throw Error(r(321))
    }
    function Mr(t, e) {
        if (e === null)
            return !1;
        for (var n = 0; n < e.length && n < t.length; n++)
            if (!Re(t[n], e[n]))
                return !1;
        return !0
    }
    function Ar(t, e, n, l, s, o) {
        return on = o,
        ot = e,
        e.memoizedState = null,
        e.updateQueue = null,
        e.lanes = 0,
        B.H = t === null || t.memoizedState === null ? Cd : Xr,
        Sa = !1,
        o = n(l, s),
        Sa = !1,
        rl && (o = Ff(e, n, l, s)),
        Pf(t),
        o
    }
    function Pf(t) {
        B.H = ii;
        var e = zt !== null && zt.next !== null;
        if (on = 0,
        Jt = zt = ot = null,
        bu = !1,
        ni = 0,
        ol = null,
        e)
            throw Error(r(300));
        t === null || kt || (t = t.dependencies,
        t !== null && fu(t) && (kt = !0))
    }
    function Ff(t, e, n, l) {
        ot = t;
        var s = 0;
        do {
            if (rl && (ol = null),
            ni = 0,
            rl = !1,
            25 <= s)
                throw Error(r(301));
            if (s += 1,
            Jt = zt = null,
            t.updateQueue != null) {
                var o = t.updateQueue;
                o.lastEffect = null,
                o.events = null,
                o.stores = null,
                o.memoCache != null && (o.memoCache.index = 0)
            }
            B.H = Nd,
            o = e(n, l)
        } while (rl);
        return o
    }
    function Jv() {
        var t = B.H
          , e = t.useState()[0];
        return e = typeof e.then == "function" ? ai(e) : e,
        t = t.useState()[0],
        (zt !== null ? zt.memoizedState : null) !== t && (ot.flags |= 1024),
        e
    }
    function wr() {
        var t = xu !== 0;
        return xu = 0,
        t
    }
    function Or(t, e, n) {
        e.updateQueue = t.updateQueue,
        e.flags &= -2053,
        t.lanes &= ~n
    }
    function zr(t) {
        if (bu) {
            for (t = t.memoizedState; t !== null; ) {
                var e = t.queue;
                e !== null && (e.pending = null),
                t = t.next
            }
            bu = !1
        }
        on = 0,
        Jt = zt = ot = null,
        rl = !1,
        ni = xu = 0,
        ol = null
    }
    function fe() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Jt === null ? ot.memoizedState = Jt = t : Jt = Jt.next = t,
        Jt
    }
    function Zt() {
        if (zt === null) {
            var t = ot.alternate;
            t = t !== null ? t.memoizedState : null
        } else
            t = zt.next;
        var e = Jt === null ? ot.memoizedState : Jt.next;
        if (e !== null)
            Jt = e,
            zt = t;
        else {
            if (t === null)
                throw ot.alternate === null ? Error(r(467)) : Error(r(310));
            zt = t,
            t = {
                memoizedState: zt.memoizedState,
                baseState: zt.baseState,
                baseQueue: zt.baseQueue,
                queue: zt.queue,
                next: null
            },
            Jt === null ? ot.memoizedState = Jt = t : Jt = Jt.next = t
        }
        return Jt
    }
    function _u() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function ai(t) {
        var e = ni;
        return ni += 1,
        ol === null && (ol = []),
        t = Yf(ol, t, e),
        e = ot,
        (Jt === null ? e.memoizedState : Jt.next) === null && (e = e.alternate,
        B.H = e === null || e.memoizedState === null ? Cd : Xr),
        t
    }
    function Eu(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function")
                return ai(t);
            if (t.$$typeof === V)
                return le(t)
        }
        throw Error(r(438, String(t)))
    }
    function Cr(t) {
        var e = null
          , n = ot.updateQueue;
        if (n !== null && (e = n.memoCache),
        e == null) {
            var l = ot.alternate;
            l !== null && (l = l.updateQueue,
            l !== null && (l = l.memoCache,
            l != null && (e = {
                data: l.data.map(function(s) {
                    return s.slice()
                }),
                index: 0
            })))
        }
        if (e == null && (e = {
            data: [],
            index: 0
        }),
        n === null && (n = _u(),
        ot.updateQueue = n),
        n.memoCache = e,
        n = e.data[e.index],
        n === void 0)
            for (n = e.data[e.index] = Array(t),
            l = 0; l < t; l++)
                n[l] = ut;
        return e.index++,
        n
    }
    function cn(t, e) {
        return typeof e == "function" ? e(t) : e
    }
    function Ru(t) {
        var e = Zt();
        return Nr(e, zt, t)
    }
    function Nr(t, e, n) {
        var l = t.queue;
        if (l === null)
            throw Error(r(311));
        l.lastRenderedReducer = n;
        var s = t.baseQueue
          , o = l.pending;
        if (o !== null) {
            if (s !== null) {
                var f = s.next;
                s.next = o.next,
                o.next = f
            }
            e.baseQueue = s = o,
            l.pending = null
        }
        if (o = t.baseState,
        s === null)
            t.memoizedState = o;
        else {
            e = s.next;
            var v = f = null
              , E = null
              , j = e
              , H = !1;
            do {
                var G = j.lane & -536870913;
                if (G !== j.lane ? (vt & G) === G : (on & G) === G) {
                    var L = j.revertLane;
                    if (L === 0)
                        E !== null && (E = E.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: j.action,
                            hasEagerState: j.hasEagerState,
                            eagerState: j.eagerState,
                            next: null
                        }),
                        G === al && (H = !0);
                    else if ((on & L) === L) {
                        j = j.next,
                        L === al && (H = !0);
                        continue
                    } else
                        G = {
                            lane: 0,
                            revertLane: j.revertLane,
                            gesture: null,
                            action: j.action,
                            hasEagerState: j.hasEagerState,
                            eagerState: j.eagerState,
                            next: null
                        },
                        E === null ? (v = E = G,
                        f = o) : E = E.next = G,
                        ot.lanes |= L,
                        qn |= L;
                    G = j.action,
                    Sa && n(o, G),
                    o = j.hasEagerState ? j.eagerState : n(o, G)
                } else
                    L = {
                        lane: G,
                        revertLane: j.revertLane,
                        gesture: j.gesture,
                        action: j.action,
                        hasEagerState: j.hasEagerState,
                        eagerState: j.eagerState,
                        next: null
                    },
                    E === null ? (v = E = L,
                    f = o) : E = E.next = L,
                    ot.lanes |= G,
                    qn |= G;
                j = j.next
            } while (j !== null && j !== e);
            if (E === null ? f = o : E.next = v,
            !Re(o, t.memoizedState) && (kt = !0,
            H && (n = ll,
            n !== null)))
                throw n;
            t.memoizedState = o,
            t.baseState = f,
            t.baseQueue = E,
            l.lastRenderedState = o
        }
        return s === null && (l.lanes = 0),
        [t.memoizedState, l.dispatch]
    }
    function Dr(t) {
        var e = Zt()
          , n = e.queue;
        if (n === null)
            throw Error(r(311));
        n.lastRenderedReducer = t;
        var l = n.dispatch
          , s = n.pending
          , o = e.memoizedState;
        if (s !== null) {
            n.pending = null;
            var f = s = s.next;
            do
                o = t(o, f.action),
                f = f.next;
            while (f !== s);
            Re(o, e.memoizedState) || (kt = !0),
            e.memoizedState = o,
            e.baseQueue === null && (e.baseState = o),
            n.lastRenderedState = o
        }
        return [o, l]
    }
    function If(t, e, n) {
        var l = ot
          , s = Zt()
          , o = bt;
        if (o) {
            if (n === void 0)
                throw Error(r(407));
            n = n()
        } else
            n = e();
        var f = !Re((zt || s).memoizedState, n);
        if (f && (s.memoizedState = n,
        kt = !0),
        s = s.queue,
        Ur(td.bind(null, l, s, t), [t]),
        s.getSnapshot !== e || f || Jt !== null && Jt.memoizedState.tag & 1) {
            if (l.flags |= 2048,
            cl(9, {
                destroy: void 0
            }, $f.bind(null, l, s, n, e), null),
            Dt === null)
                throw Error(r(349));
            o || (on & 127) !== 0 || Wf(l, e, n)
        }
        return n
    }
    function Wf(t, e, n) {
        t.flags |= 16384,
        t = {
            getSnapshot: e,
            value: n
        },
        e = ot.updateQueue,
        e === null ? (e = _u(),
        ot.updateQueue = e,
        e.stores = [t]) : (n = e.stores,
        n === null ? e.stores = [t] : n.push(t))
    }
    function $f(t, e, n, l) {
        e.value = n,
        e.getSnapshot = l,
        ed(e) && nd(t)
    }
    function td(t, e, n) {
        return n(function() {
            ed(e) && nd(t)
        })
    }
    function ed(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var n = e();
            return !Re(t, n)
        } catch {
            return !0
        }
    }
    function nd(t) {
        var e = ca(t, 2);
        e !== null && ge(e, t, 2)
    }
    function jr(t) {
        var e = fe();
        if (typeof t == "function") {
            var n = t;
            if (t = n(),
            Sa) {
                Tn(!0);
                try {
                    n()
                } finally {
                    Tn(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t,
        e.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: cn,
            lastRenderedState: t
        },
        e
    }
    function ad(t, e, n, l) {
        return t.baseState = n,
        Nr(t, zt, typeof l == "function" ? l : cn)
    }
    function kv(t, e, n, l, s) {
        if (Au(t))
            throw Error(r(485));
        if (t = e.action,
        t !== null) {
            var o = {
                payload: s,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(f) {
                    o.listeners.push(f)
                }
            };
            B.T !== null ? n(!0) : o.isTransition = !1,
            l(o),
            n = e.pending,
            n === null ? (o.next = e.pending = o,
            ld(e, o)) : (o.next = n.next,
            e.pending = n.next = o)
        }
    }
    function ld(t, e) {
        var n = e.action
          , l = e.payload
          , s = t.state;
        if (e.isTransition) {
            var o = B.T
              , f = {};
            B.T = f;
            try {
                var v = n(s, l)
                  , E = B.S;
                E !== null && E(f, v),
                id(t, e, v)
            } catch (j) {
                Lr(t, e, j)
            } finally {
                o !== null && f.types !== null && (o.types = f.types),
                B.T = o
            }
        } else
            try {
                o = n(s, l),
                id(t, e, o)
            } catch (j) {
                Lr(t, e, j)
            }
    }
    function id(t, e, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
            ud(t, e, l)
        }, function(l) {
            return Lr(t, e, l)
        }) : ud(t, e, n)
    }
    function ud(t, e, n) {
        e.status = "fulfilled",
        e.value = n,
        sd(e),
        t.state = n,
        e = t.pending,
        e !== null && (n = e.next,
        n === e ? t.pending = null : (n = n.next,
        e.next = n,
        ld(t, n)))
    }
    function Lr(t, e, n) {
        var l = t.pending;
        if (t.pending = null,
        l !== null) {
            l = l.next;
            do
                e.status = "rejected",
                e.reason = n,
                sd(e),
                e = e.next;
            while (e !== l)
        }
        t.action = null
    }
    function sd(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)
            (0,
            t[e])()
    }
    function rd(t, e) {
        return e
    }
    function od(t, e) {
        if (bt) {
            var n = Dt.formState;
            if (n !== null) {
                t: {
                    var l = ot;
                    if (bt) {
                        if (Ut) {
                            e: {
                                for (var s = Ut, o = Be; s.nodeType !== 8; ) {
                                    if (!o) {
                                        s = null;
                                        break e
                                    }
                                    if (s = qe(s.nextSibling),
                                    s === null) {
                                        s = null;
                                        break e
                                    }
                                }
                                o = s.data,
                                s = o === "F!" || o === "F" ? s : null
                            }
                            if (s) {
                                Ut = qe(s.nextSibling),
                                l = s.data === "F!";
                                break t
                            }
                        }
                        zn(l)
                    }
                    l = !1
                }
                l && (e = n[0])
            }
        }
        return n = fe(),
        n.memoizedState = n.baseState = e,
        l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: rd,
            lastRenderedState: e
        },
        n.queue = l,
        n = wd.bind(null, ot, l),
        l.dispatch = n,
        l = jr(!1),
        o = Gr.bind(null, ot, !1, l.queue),
        l = fe(),
        s = {
            state: e,
            dispatch: null,
            action: t,
            pending: null
        },
        l.queue = s,
        n = kv.bind(null, ot, s, o, n),
        s.dispatch = n,
        l.memoizedState = t,
        [e, n, !1]
    }
    function cd(t) {
        var e = Zt();
        return fd(e, zt, t)
    }
    function fd(t, e, n) {
        if (e = Nr(t, e, rd)[0],
        t = Ru(cn)[0],
        typeof e == "object" && e !== null && typeof e.then == "function")
            try {
                var l = ai(e)
            } catch (f) {
                throw f === il ? mu : f
            }
        else
            l = e;
        e = Zt();
        var s = e.queue
          , o = s.dispatch;
        return n !== e.memoizedState && (ot.flags |= 2048,
        cl(9, {
            destroy: void 0
        }, Pv.bind(null, s, n), null)),
        [l, o, t]
    }
    function Pv(t, e) {
        t.action = e
    }
    function dd(t) {
        var e = Zt()
          , n = zt;
        if (n !== null)
            return fd(e, n, t);
        Zt(),
        e = e.memoizedState,
        n = Zt();
        var l = n.queue.dispatch;
        return n.memoizedState = t,
        [e, l, !1]
    }
    function cl(t, e, n, l) {
        return t = {
            tag: t,
            create: n,
            deps: l,
            inst: e,
            next: null
        },
        e = ot.updateQueue,
        e === null && (e = _u(),
        ot.updateQueue = e),
        n = e.lastEffect,
        n === null ? e.lastEffect = t.next = t : (l = n.next,
        n.next = t,
        t.next = l,
        e.lastEffect = t),
        t
    }
    function hd() {
        return Zt().memoizedState
    }
    function Tu(t, e, n, l) {
        var s = fe();
        ot.flags |= t,
        s.memoizedState = cl(1 | e, {
            destroy: void 0
        }, n, l === void 0 ? null : l)
    }
    function Mu(t, e, n, l) {
        var s = Zt();
        l = l === void 0 ? null : l;
        var o = s.memoizedState.inst;
        zt !== null && l !== null && Mr(l, zt.memoizedState.deps) ? s.memoizedState = cl(e, o, n, l) : (ot.flags |= t,
        s.memoizedState = cl(1 | e, o, n, l))
    }
    function md(t, e) {
        Tu(8390656, 8, t, e)
    }
    function Ur(t, e) {
        Mu(2048, 8, t, e)
    }
    function Fv(t) {
        ot.flags |= 4;
        var e = ot.updateQueue;
        if (e === null)
            e = _u(),
            ot.updateQueue = e,
            e.events = [t];
        else {
            var n = e.events;
            n === null ? e.events = [t] : n.push(t)
        }
    }
    function pd(t) {
        var e = Zt().memoizedState;
        return Fv({
            ref: e,
            nextImpl: t
        }),
        function() {
            if ((Mt & 2) !== 0)
                throw Error(r(440));
            return e.impl.apply(void 0, arguments)
        }
    }
    function yd(t, e) {
        return Mu(4, 2, t, e)
    }
    function vd(t, e) {
        return Mu(4, 4, t, e)
    }
    function gd(t, e) {
        if (typeof e == "function") {
            t = t();
            var n = e(t);
            return function() {
                typeof n == "function" ? n() : e(null)
            }
        }
        if (e != null)
            return t = t(),
            e.current = t,
            function() {
                e.current = null
            }
    }
    function Sd(t, e, n) {
        n = n != null ? n.concat([t]) : null,
        Mu(4, 4, gd.bind(null, e, t), n)
    }
    function Br() {}
    function bd(t, e) {
        var n = Zt();
        e = e === void 0 ? null : e;
        var l = n.memoizedState;
        return e !== null && Mr(e, l[1]) ? l[0] : (n.memoizedState = [t, e],
        t)
    }
    function xd(t, e) {
        var n = Zt();
        e = e === void 0 ? null : e;
        var l = n.memoizedState;
        if (e !== null && Mr(e, l[1]))
            return l[0];
        if (l = t(),
        Sa) {
            Tn(!0);
            try {
                t()
            } finally {
                Tn(!1)
            }
        }
        return n.memoizedState = [l, e],
        l
    }
    function Hr(t, e, n) {
        return n === void 0 || (on & 1073741824) !== 0 && (vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = n,
        t = _h(),
        ot.lanes |= t,
        qn |= t,
        n)
    }
    function _d(t, e, n, l) {
        return Re(n, e) ? n : sl.current !== null ? (t = Hr(t, n, l),
        Re(t, e) || (kt = !0),
        t) : (on & 42) === 0 || (on & 1073741824) !== 0 && (vt & 261930) === 0 ? (kt = !0,
        t.memoizedState = n) : (t = _h(),
        ot.lanes |= t,
        qn |= t,
        e)
    }
    function Ed(t, e, n, l, s) {
        var o = K.p;
        K.p = o !== 0 && 8 > o ? o : 8;
        var f = B.T
          , v = {};
        B.T = v,
        Gr(t, !1, e, n);
        try {
            var E = s()
              , j = B.S;
            if (j !== null && j(v, E),
            E !== null && typeof E == "object" && typeof E.then == "function") {
                var H = Zv(E, l);
                li(t, e, H, ze(t))
            } else
                li(t, e, l, ze(t))
        } catch (G) {
            li(t, e, {
                then: function() {},
                status: "rejected",
                reason: G
            }, ze())
        } finally {
            K.p = o,
            f !== null && v.types !== null && (f.types = v.types),
            B.T = f
        }
    }
    function Iv() {}
    function qr(t, e, n, l) {
        if (t.tag !== 5)
            throw Error(r(476));
        var s = Rd(t).queue;
        Ed(t, s, e, lt, n === null ? Iv : function() {
            return Td(t),
            n(l)
        }
        )
    }
    function Rd(t) {
        var e = t.memoizedState;
        if (e !== null)
            return e;
        e = {
            memoizedState: lt,
            baseState: lt,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: cn,
                lastRenderedState: lt
            },
            next: null
        };
        var n = {};
        return e.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: cn,
                lastRenderedState: n
            },
            next: null
        },
        t.memoizedState = e,
        t = t.alternate,
        t !== null && (t.memoizedState = e),
        e
    }
    function Td(t) {
        var e = Rd(t);
        e.next === null && (e = t.alternate.memoizedState),
        li(t, e.next.queue, {}, ze())
    }
    function Yr() {
        return le(xi)
    }
    function Md() {
        return Zt().memoizedState
    }
    function Ad() {
        return Zt().memoizedState
    }
    function Wv(t) {
        for (var e = t.return; e !== null; ) {
            switch (e.tag) {
            case 24:
            case 3:
                var n = ze();
                t = Dn(n);
                var l = jn(e, t, n);
                l !== null && (ge(l, e, n),
                $l(l, e, n)),
                e = {
                    cache: pr()
                },
                t.payload = e;
                return
            }
            e = e.return
        }
    }
    function $v(t, e, n) {
        var l = ze();
        n = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Au(t) ? Od(e, n) : (n = lr(t, e, n, l),
        n !== null && (ge(n, t, l),
        zd(n, e, l)))
    }
    function wd(t, e, n) {
        var l = ze();
        li(t, e, n, l)
    }
    function li(t, e, n, l) {
        var s = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Au(t))
            Od(e, s);
        else {
            var o = t.alternate;
            if (t.lanes === 0 && (o === null || o.lanes === 0) && (o = e.lastRenderedReducer,
            o !== null))
                try {
                    var f = e.lastRenderedState
                      , v = o(f, n);
                    if (s.hasEagerState = !0,
                    s.eagerState = v,
                    Re(v, f))
                        return su(t, e, s, 0),
                        Dt === null && uu(),
                        !1
                } catch {}
            if (n = lr(t, e, s, l),
            n !== null)
                return ge(n, t, l),
                zd(n, e, l),
                !0
        }
        return !1
    }
    function Gr(t, e, n, l) {
        if (l = {
            lane: 2,
            revertLane: bo(),
            gesture: null,
            action: l,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Au(t)) {
            if (e)
                throw Error(r(479))
        } else
            e = lr(t, n, l, 2),
            e !== null && ge(e, t, 2)
    }
    function Au(t) {
        var e = t.alternate;
        return t === ot || e !== null && e === ot
    }
    function Od(t, e) {
        rl = bu = !0;
        var n = t.pending;
        n === null ? e.next = e : (e.next = n.next,
        n.next = e),
        t.pending = e
    }
    function zd(t, e, n) {
        if ((n & 4194048) !== 0) {
            var l = e.lanes;
            l &= t.pendingLanes,
            n |= l,
            e.lanes = n,
            jc(t, n)
        }
    }
    var ii = {
        readContext: le,
        use: Eu,
        useCallback: Gt,
        useContext: Gt,
        useEffect: Gt,
        useImperativeHandle: Gt,
        useLayoutEffect: Gt,
        useInsertionEffect: Gt,
        useMemo: Gt,
        useReducer: Gt,
        useRef: Gt,
        useState: Gt,
        useDebugValue: Gt,
        useDeferredValue: Gt,
        useTransition: Gt,
        useSyncExternalStore: Gt,
        useId: Gt,
        useHostTransitionStatus: Gt,
        useFormState: Gt,
        useActionState: Gt,
        useOptimistic: Gt,
        useMemoCache: Gt,
        useCacheRefresh: Gt
    };
    ii.useEffectEvent = Gt;
    var Cd = {
        readContext: le,
        use: Eu,
        useCallback: function(t, e) {
            return fe().memoizedState = [t, e === void 0 ? null : e],
            t
        },
        useContext: le,
        useEffect: md,
        useImperativeHandle: function(t, e, n) {
            n = n != null ? n.concat([t]) : null,
            Tu(4194308, 4, gd.bind(null, e, t), n)
        },
        useLayoutEffect: function(t, e) {
            return Tu(4194308, 4, t, e)
        },
        useInsertionEffect: function(t, e) {
            Tu(4, 2, t, e)
        },
        useMemo: function(t, e) {
            var n = fe();
            e = e === void 0 ? null : e;
            var l = t();
            if (Sa) {
                Tn(!0);
                try {
                    t()
                } finally {
                    Tn(!1)
                }
            }
            return n.memoizedState = [l, e],
            l
        },
        useReducer: function(t, e, n) {
            var l = fe();
            if (n !== void 0) {
                var s = n(e);
                if (Sa) {
                    Tn(!0);
                    try {
                        n(e)
                    } finally {
                        Tn(!1)
                    }
                }
            } else
                s = e;
            return l.memoizedState = l.baseState = s,
            t = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: t,
                lastRenderedState: s
            },
            l.queue = t,
            t = t.dispatch = $v.bind(null, ot, t),
            [l.memoizedState, t]
        },
        useRef: function(t) {
            var e = fe();
            return t = {
                current: t
            },
            e.memoizedState = t
        },
        useState: function(t) {
            t = jr(t);
            var e = t.queue
              , n = wd.bind(null, ot, e);
            return e.dispatch = n,
            [t.memoizedState, n]
        },
        useDebugValue: Br,
        useDeferredValue: function(t, e) {
            var n = fe();
            return Hr(n, t, e)
        },
        useTransition: function() {
            var t = jr(!1);
            return t = Ed.bind(null, ot, t.queue, !0, !1),
            fe().memoizedState = t,
            [!1, t]
        },
        useSyncExternalStore: function(t, e, n) {
            var l = ot
              , s = fe();
            if (bt) {
                if (n === void 0)
                    throw Error(r(407));
                n = n()
            } else {
                if (n = e(),
                Dt === null)
                    throw Error(r(349));
                (vt & 127) !== 0 || Wf(l, e, n)
            }
            s.memoizedState = n;
            var o = {
                value: n,
                getSnapshot: e
            };
            return s.queue = o,
            md(td.bind(null, l, o, t), [t]),
            l.flags |= 2048,
            cl(9, {
                destroy: void 0
            }, $f.bind(null, l, o, n, e), null),
            n
        },
        useId: function() {
            var t = fe()
              , e = Dt.identifierPrefix;
            if (bt) {
                var n = ke
                  , l = Je;
                n = (l & ~(1 << 32 - Ee(l) - 1)).toString(32) + n,
                e = "_" + e + "R_" + n,
                n = xu++,
                0 < n && (e += "H" + n.toString(32)),
                e += "_"
            } else
                n = Kv++,
                e = "_" + e + "r_" + n.toString(32) + "_";
            return t.memoizedState = e
        },
        useHostTransitionStatus: Yr,
        useFormState: od,
        useActionState: od,
        useOptimistic: function(t) {
            var e = fe();
            e.memoizedState = e.baseState = t;
            var n = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return e.queue = n,
            e = Gr.bind(null, ot, !0, n),
            n.dispatch = e,
            [t, e]
        },
        useMemoCache: Cr,
        useCacheRefresh: function() {
            return fe().memoizedState = Wv.bind(null, ot)
        },
        useEffectEvent: function(t) {
            var e = fe()
              , n = {
                impl: t
            };
            return e.memoizedState = n,
            function() {
                if ((Mt & 2) !== 0)
                    throw Error(r(440));
                return n.impl.apply(void 0, arguments)
            }
        }
    }
      , Xr = {
        readContext: le,
        use: Eu,
        useCallback: bd,
        useContext: le,
        useEffect: Ur,
        useImperativeHandle: Sd,
        useInsertionEffect: yd,
        useLayoutEffect: vd,
        useMemo: xd,
        useReducer: Ru,
        useRef: hd,
        useState: function() {
            return Ru(cn)
        },
        useDebugValue: Br,
        useDeferredValue: function(t, e) {
            var n = Zt();
            return _d(n, zt.memoizedState, t, e)
        },
        useTransition: function() {
            var t = Ru(cn)[0]
              , e = Zt().memoizedState;
            return [typeof t == "boolean" ? t : ai(t), e]
        },
        useSyncExternalStore: If,
        useId: Md,
        useHostTransitionStatus: Yr,
        useFormState: cd,
        useActionState: cd,
        useOptimistic: function(t, e) {
            var n = Zt();
            return ad(n, zt, t, e)
        },
        useMemoCache: Cr,
        useCacheRefresh: Ad
    };
    Xr.useEffectEvent = pd;
    var Nd = {
        readContext: le,
        use: Eu,
        useCallback: bd,
        useContext: le,
        useEffect: Ur,
        useImperativeHandle: Sd,
        useInsertionEffect: yd,
        useLayoutEffect: vd,
        useMemo: xd,
        useReducer: Dr,
        useRef: hd,
        useState: function() {
            return Dr(cn)
        },
        useDebugValue: Br,
        useDeferredValue: function(t, e) {
            var n = Zt();
            return zt === null ? Hr(n, t, e) : _d(n, zt.memoizedState, t, e)
        },
        useTransition: function() {
            var t = Dr(cn)[0]
              , e = Zt().memoizedState;
            return [typeof t == "boolean" ? t : ai(t), e]
        },
        useSyncExternalStore: If,
        useId: Md,
        useHostTransitionStatus: Yr,
        useFormState: dd,
        useActionState: dd,
        useOptimistic: function(t, e) {
            var n = Zt();
            return zt !== null ? ad(n, zt, t, e) : (n.baseState = t,
            [t, n.queue.dispatch])
        },
        useMemoCache: Cr,
        useCacheRefresh: Ad
    };
    Nd.useEffectEvent = pd;
    function Vr(t, e, n, l) {
        e = t.memoizedState,
        n = n(l, e),
        n = n == null ? e : g({}, e, n),
        t.memoizedState = n,
        t.lanes === 0 && (t.updateQueue.baseState = n)
    }
    var Qr = {
        enqueueSetState: function(t, e, n) {
            t = t._reactInternals;
            var l = ze()
              , s = Dn(l);
            s.payload = e,
            n != null && (s.callback = n),
            e = jn(t, s, l),
            e !== null && (ge(e, t, l),
            $l(e, t, l))
        },
        enqueueReplaceState: function(t, e, n) {
            t = t._reactInternals;
            var l = ze()
              , s = Dn(l);
            s.tag = 1,
            s.payload = e,
            n != null && (s.callback = n),
            e = jn(t, s, l),
            e !== null && (ge(e, t, l),
            $l(e, t, l))
        },
        enqueueForceUpdate: function(t, e) {
            t = t._reactInternals;
            var n = ze()
              , l = Dn(n);
            l.tag = 2,
            e != null && (l.callback = e),
            e = jn(t, l, n),
            e !== null && (ge(e, t, n),
            $l(e, t, n))
        }
    };
    function Dd(t, e, n, l, s, o, f) {
        return t = t.stateNode,
        typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, o, f) : e.prototype && e.prototype.isPureReactComponent ? !Zl(n, l) || !Zl(s, o) : !0
    }
    function jd(t, e, n, l) {
        t = e.state,
        typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, l),
        typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, l),
        e.state !== t && Qr.enqueueReplaceState(e, e.state, null)
    }
    function ba(t, e) {
        var n = e;
        if ("ref"in e) {
            n = {};
            for (var l in e)
                l !== "ref" && (n[l] = e[l])
        }
        if (t = t.defaultProps) {
            n === e && (n = g({}, n));
            for (var s in t)
                n[s] === void 0 && (n[s] = t[s])
        }
        return n
    }
    function Ld(t) {
        iu(t)
    }
    function Ud(t) {
        console.error(t)
    }
    function Bd(t) {
        iu(t)
    }
    function wu(t, e) {
        try {
            var n = t.onUncaughtError;
            n(e.value, {
                componentStack: e.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }
    function Hd(t, e, n) {
        try {
            var l = t.onCaughtError;
            l(n.value, {
                componentStack: n.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (s) {
            setTimeout(function() {
                throw s
            })
        }
    }
    function Zr(t, e, n) {
        return n = Dn(n),
        n.tag = 3,
        n.payload = {
            element: null
        },
        n.callback = function() {
            wu(t, e)
        }
        ,
        n
    }
    function qd(t) {
        return t = Dn(t),
        t.tag = 3,
        t
    }
    function Yd(t, e, n, l) {
        var s = n.type.getDerivedStateFromError;
        if (typeof s == "function") {
            var o = l.value;
            t.payload = function() {
                return s(o)
            }
            ,
            t.callback = function() {
                Hd(e, n, l)
            }
        }
        var f = n.stateNode;
        f !== null && typeof f.componentDidCatch == "function" && (t.callback = function() {
            Hd(e, n, l),
            typeof s != "function" && (Yn === null ? Yn = new Set([this]) : Yn.add(this));
            var v = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: v !== null ? v : ""
            })
        }
        )
    }
    function tg(t, e, n, l, s) {
        if (n.flags |= 32768,
        l !== null && typeof l == "object" && typeof l.then == "function") {
            if (e = n.alternate,
            e !== null && nl(e, n, s, !0),
            n = Me.current,
            n !== null) {
                switch (n.tag) {
                case 31:
                case 13:
                    return He === null ? Yu() : n.alternate === null && Xt === 0 && (Xt = 3),
                    n.flags &= -257,
                    n.flags |= 65536,
                    n.lanes = s,
                    l === pu ? n.flags |= 16384 : (e = n.updateQueue,
                    e === null ? n.updateQueue = new Set([l]) : e.add(l),
                    vo(t, l, s)),
                    !1;
                case 22:
                    return n.flags |= 65536,
                    l === pu ? n.flags |= 16384 : (e = n.updateQueue,
                    e === null ? (e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([l])
                    },
                    n.updateQueue = e) : (n = e.retryQueue,
                    n === null ? e.retryQueue = new Set([l]) : n.add(l)),
                    vo(t, l, s)),
                    !1
                }
                throw Error(r(435, n.tag))
            }
            return vo(t, l, s),
            Yu(),
            !1
        }
        if (bt)
            return e = Me.current,
            e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            e.flags |= 65536,
            e.lanes = s,
            l !== cr && (t = Error(r(422), {
                cause: l
            }),
            kl(je(t, n)))) : (l !== cr && (e = Error(r(423), {
                cause: l
            }),
            kl(je(e, n))),
            t = t.current.alternate,
            t.flags |= 65536,
            s &= -s,
            t.lanes |= s,
            l = je(l, n),
            s = Zr(t.stateNode, l, s),
            xr(t, s),
            Xt !== 4 && (Xt = 2)),
            !1;
        var o = Error(r(520), {
            cause: l
        });
        if (o = je(o, n),
        hi === null ? hi = [o] : hi.push(o),
        Xt !== 4 && (Xt = 2),
        e === null)
            return !0;
        l = je(l, n),
        n = e;
        do {
            switch (n.tag) {
            case 3:
                return n.flags |= 65536,
                t = s & -s,
                n.lanes |= t,
                t = Zr(n.stateNode, l, t),
                xr(n, t),
                !1;
            case 1:
                if (e = n.type,
                o = n.stateNode,
                (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (Yn === null || !Yn.has(o))))
                    return n.flags |= 65536,
                    s &= -s,
                    n.lanes |= s,
                    s = qd(s),
                    Yd(s, t, n, l),
                    xr(n, s),
                    !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var Kr = Error(r(461))
      , kt = !1;
    function ie(t, e, n, l) {
        e.child = t === null ? Qf(e, null, n, l) : ga(e, t.child, n, l)
    }
    function Gd(t, e, n, l, s) {
        n = n.render;
        var o = e.ref;
        if ("ref"in l) {
            var f = {};
            for (var v in l)
                v !== "ref" && (f[v] = l[v])
        } else
            f = l;
        return ma(e),
        l = Ar(t, e, n, f, o, s),
        v = wr(),
        t !== null && !kt ? (Or(t, e, s),
        fn(t, e, s)) : (bt && v && rr(e),
        e.flags |= 1,
        ie(t, e, l, s),
        e.child)
    }
    function Xd(t, e, n, l, s) {
        if (t === null) {
            var o = n.type;
            return typeof o == "function" && !ir(o) && o.defaultProps === void 0 && n.compare === null ? (e.tag = 15,
            e.type = o,
            Vd(t, e, o, l, s)) : (t = ou(n.type, null, l, e, e.mode, s),
            t.ref = e.ref,
            t.return = e,
            e.child = t)
        }
        if (o = t.child,
        !to(t, s)) {
            var f = o.memoizedProps;
            if (n = n.compare,
            n = n !== null ? n : Zl,
            n(f, l) && t.ref === e.ref)
                return fn(t, e, s)
        }
        return e.flags |= 1,
        t = ln(o, l),
        t.ref = e.ref,
        t.return = e,
        e.child = t
    }
    function Vd(t, e, n, l, s) {
        if (t !== null) {
            var o = t.memoizedProps;
            if (Zl(o, l) && t.ref === e.ref)
                if (kt = !1,
                e.pendingProps = l = o,
                to(t, s))
                    (t.flags & 131072) !== 0 && (kt = !0);
                else
                    return e.lanes = t.lanes,
                    fn(t, e, s)
        }
        return Jr(t, e, n, l, s)
    }
    function Qd(t, e, n, l) {
        var s = l.children
          , o = t !== null ? t.memoizedState : null;
        if (t === null && e.stateNode === null && (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        l.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (o = o !== null ? o.baseLanes | n : n,
                t !== null) {
                    for (l = e.child = t.child,
                    s = 0; l !== null; )
                        s = s | l.lanes | l.childLanes,
                        l = l.sibling;
                    l = s & ~o
                } else
                    l = 0,
                    e.child = null;
                return Zd(t, e, o, n, l)
            }
            if ((n & 536870912) !== 0)
                e.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                t !== null && hu(e, o !== null ? o.cachePool : null),
                o !== null ? Jf(e, o) : Er(),
                kf(e);
            else
                return l = e.lanes = 536870912,
                Zd(t, e, o !== null ? o.baseLanes | n : n, n, l)
        } else
            o !== null ? (hu(e, o.cachePool),
            Jf(e, o),
            Un(),
            e.memoizedState = null) : (t !== null && hu(e, null),
            Er(),
            Un());
        return ie(t, e, s, n),
        e.child
    }
    function ui(t, e) {
        return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        e.sibling
    }
    function Zd(t, e, n, l, s) {
        var o = vr();
        return o = o === null ? null : {
            parent: Kt._currentValue,
            pool: o
        },
        e.memoizedState = {
            baseLanes: n,
            cachePool: o
        },
        t !== null && hu(e, null),
        Er(),
        kf(e),
        t !== null && nl(t, e, l, !0),
        e.childLanes = s,
        null
    }
    function Ou(t, e) {
        return e = Cu({
            mode: e.mode,
            children: e.children
        }, t.mode),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function Kd(t, e, n) {
        return ga(e, t.child, null, n),
        t = Ou(e, e.pendingProps),
        t.flags |= 2,
        Ae(e),
        e.memoizedState = null,
        t
    }
    function eg(t, e, n) {
        var l = e.pendingProps
          , s = (e.flags & 128) !== 0;
        if (e.flags &= -129,
        t === null) {
            if (bt) {
                if (l.mode === "hidden")
                    return t = Ou(e, l),
                    e.lanes = 536870912,
                    ui(null, t);
                if (Tr(e),
                (t = Ut) ? (t = lm(t, Be),
                t = t !== null && t.data === "&" ? t : null,
                t !== null && (e.memoizedState = {
                    dehydrated: t,
                    treeContext: wn !== null ? {
                        id: Je,
                        overflow: ke
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Of(t),
                n.return = e,
                e.child = n,
                ae = e,
                Ut = null)) : t = null,
                t === null)
                    throw zn(e);
                return e.lanes = 536870912,
                null
            }
            return Ou(e, l)
        }
        var o = t.memoizedState;
        if (o !== null) {
            var f = o.dehydrated;
            if (Tr(e),
            s)
                if (e.flags & 256)
                    e.flags &= -257,
                    e = Kd(t, e, n);
                else if (e.memoizedState !== null)
                    e.child = t.child,
                    e.flags |= 128,
                    e = null;
                else
                    throw Error(r(558));
            else if (kt || nl(t, e, n, !1),
            s = (n & t.childLanes) !== 0,
            kt || s) {
                if (l = Dt,
                l !== null && (f = Lc(l, n),
                f !== 0 && f !== o.retryLane))
                    throw o.retryLane = f,
                    ca(t, f),
                    ge(l, t, f),
                    Kr;
                Yu(),
                e = Kd(t, e, n)
            } else
                t = o.treeContext,
                Ut = qe(f.nextSibling),
                ae = e,
                bt = !0,
                On = null,
                Be = !1,
                t !== null && Nf(e, t),
                e = Ou(e, l),
                e.flags |= 4096;
            return e
        }
        return t = ln(t.child, {
            mode: l.mode,
            children: l.children
        }),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function zu(t, e) {
        var n = e.ref;
        if (n === null)
            t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object")
                throw Error(r(284));
            (t === null || t.ref !== n) && (e.flags |= 4194816)
        }
    }
    function Jr(t, e, n, l, s) {
        return ma(e),
        n = Ar(t, e, n, l, void 0, s),
        l = wr(),
        t !== null && !kt ? (Or(t, e, s),
        fn(t, e, s)) : (bt && l && rr(e),
        e.flags |= 1,
        ie(t, e, n, s),
        e.child)
    }
    function Jd(t, e, n, l, s, o) {
        return ma(e),
        e.updateQueue = null,
        n = Ff(e, l, n, s),
        Pf(t),
        l = wr(),
        t !== null && !kt ? (Or(t, e, o),
        fn(t, e, o)) : (bt && l && rr(e),
        e.flags |= 1,
        ie(t, e, n, o),
        e.child)
    }
    function kd(t, e, n, l, s) {
        if (ma(e),
        e.stateNode === null) {
            var o = Wa
              , f = n.contextType;
            typeof f == "object" && f !== null && (o = le(f)),
            o = new n(l,o),
            e.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
            o.updater = Qr,
            e.stateNode = o,
            o._reactInternals = e,
            o = e.stateNode,
            o.props = l,
            o.state = e.memoizedState,
            o.refs = {},
            Sr(e),
            f = n.contextType,
            o.context = typeof f == "object" && f !== null ? le(f) : Wa,
            o.state = e.memoizedState,
            f = n.getDerivedStateFromProps,
            typeof f == "function" && (Vr(e, n, f, l),
            o.state = e.memoizedState),
            typeof n.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (f = o.state,
            typeof o.componentWillMount == "function" && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
            f !== o.state && Qr.enqueueReplaceState(o, o.state, null),
            ei(e, l, o, s),
            ti(),
            o.state = e.memoizedState),
            typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            l = !0
        } else if (t === null) {
            o = e.stateNode;
            var v = e.memoizedProps
              , E = ba(n, v);
            o.props = E;
            var j = o.context
              , H = n.contextType;
            f = Wa,
            typeof H == "object" && H !== null && (f = le(H));
            var G = n.getDerivedStateFromProps;
            H = typeof G == "function" || typeof o.getSnapshotBeforeUpdate == "function",
            v = e.pendingProps !== v,
            H || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (v || j !== f) && jd(e, o, l, f),
            Nn = !1;
            var L = e.memoizedState;
            o.state = L,
            ei(e, l, o, s),
            ti(),
            j = e.memoizedState,
            v || L !== j || Nn ? (typeof G == "function" && (Vr(e, n, G, l),
            j = e.memoizedState),
            (E = Nn || Dd(e, n, E, l, L, j, f)) ? (H || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
            typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
            typeof o.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            e.memoizedProps = l,
            e.memoizedState = j),
            o.props = l,
            o.state = j,
            o.context = f,
            l = E) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            l = !1)
        } else {
            o = e.stateNode,
            br(t, e),
            f = e.memoizedProps,
            H = ba(n, f),
            o.props = H,
            G = e.pendingProps,
            L = o.context,
            j = n.contextType,
            E = Wa,
            typeof j == "object" && j !== null && (E = le(j)),
            v = n.getDerivedStateFromProps,
            (j = typeof v == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (f !== G || L !== E) && jd(e, o, l, E),
            Nn = !1,
            L = e.memoizedState,
            o.state = L,
            ei(e, l, o, s),
            ti();
            var U = e.memoizedState;
            f !== G || L !== U || Nn || t !== null && t.dependencies !== null && fu(t.dependencies) ? (typeof v == "function" && (Vr(e, n, v, l),
            U = e.memoizedState),
            (H = Nn || Dd(e, n, H, l, L, U, E) || t !== null && t.dependencies !== null && fu(t.dependencies)) ? (j || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(l, U, E),
            typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(l, U, E)),
            typeof o.componentDidUpdate == "function" && (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && L === t.memoizedState || (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && L === t.memoizedState || (e.flags |= 1024),
            e.memoizedProps = l,
            e.memoizedState = U),
            o.props = l,
            o.state = U,
            o.context = E,
            l = H) : (typeof o.componentDidUpdate != "function" || f === t.memoizedProps && L === t.memoizedState || (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" || f === t.memoizedProps && L === t.memoizedState || (e.flags |= 1024),
            l = !1)
        }
        return o = l,
        zu(t, e),
        l = (e.flags & 128) !== 0,
        o || l ? (o = e.stateNode,
        n = l && typeof n.getDerivedStateFromError != "function" ? null : o.render(),
        e.flags |= 1,
        t !== null && l ? (e.child = ga(e, t.child, null, s),
        e.child = ga(e, null, n, s)) : ie(t, e, n, s),
        e.memoizedState = o.state,
        t = e.child) : t = fn(t, e, s),
        t
    }
    function Pd(t, e, n, l) {
        return da(),
        e.flags |= 256,
        ie(t, e, n, l),
        e.child
    }
    var kr = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function Pr(t) {
        return {
            baseLanes: t,
            cachePool: Hf()
        }
    }
    function Fr(t, e, n) {
        return t = t !== null ? t.childLanes & ~n : 0,
        e && (t |= Oe),
        t
    }
    function Fd(t, e, n) {
        var l = e.pendingProps, s = !1, o = (e.flags & 128) !== 0, f;
        if ((f = o) || (f = t !== null && t.memoizedState === null ? !1 : (Qt.current & 2) !== 0),
        f && (s = !0,
        e.flags &= -129),
        f = (e.flags & 32) !== 0,
        e.flags &= -33,
        t === null) {
            if (bt) {
                if (s ? Ln(e) : Un(),
                (t = Ut) ? (t = lm(t, Be),
                t = t !== null && t.data !== "&" ? t : null,
                t !== null && (e.memoizedState = {
                    dehydrated: t,
                    treeContext: wn !== null ? {
                        id: Je,
                        overflow: ke
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                n = Of(t),
                n.return = e,
                e.child = n,
                ae = e,
                Ut = null)) : t = null,
                t === null)
                    throw zn(e);
                return Do(t) ? e.lanes = 32 : e.lanes = 536870912,
                null
            }
            var v = l.children;
            return l = l.fallback,
            s ? (Un(),
            s = e.mode,
            v = Cu({
                mode: "hidden",
                children: v
            }, s),
            l = fa(l, s, n, null),
            v.return = e,
            l.return = e,
            v.sibling = l,
            e.child = v,
            l = e.child,
            l.memoizedState = Pr(n),
            l.childLanes = Fr(t, f, n),
            e.memoizedState = kr,
            ui(null, l)) : (Ln(e),
            Ir(e, v))
        }
        var E = t.memoizedState;
        if (E !== null && (v = E.dehydrated,
        v !== null)) {
            if (o)
                e.flags & 256 ? (Ln(e),
                e.flags &= -257,
                e = Wr(t, e, n)) : e.memoizedState !== null ? (Un(),
                e.child = t.child,
                e.flags |= 128,
                e = null) : (Un(),
                v = l.fallback,
                s = e.mode,
                l = Cu({
                    mode: "visible",
                    children: l.children
                }, s),
                v = fa(v, s, n, null),
                v.flags |= 2,
                l.return = e,
                v.return = e,
                l.sibling = v,
                e.child = l,
                ga(e, t.child, null, n),
                l = e.child,
                l.memoizedState = Pr(n),
                l.childLanes = Fr(t, f, n),
                e.memoizedState = kr,
                e = ui(null, l));
            else if (Ln(e),
            Do(v)) {
                if (f = v.nextSibling && v.nextSibling.dataset,
                f)
                    var j = f.dgst;
                f = j,
                l = Error(r(419)),
                l.stack = "",
                l.digest = f,
                kl({
                    value: l,
                    source: null,
                    stack: null
                }),
                e = Wr(t, e, n)
            } else if (kt || nl(t, e, n, !1),
            f = (n & t.childLanes) !== 0,
            kt || f) {
                if (f = Dt,
                f !== null && (l = Lc(f, n),
                l !== 0 && l !== E.retryLane))
                    throw E.retryLane = l,
                    ca(t, l),
                    ge(f, t, l),
                    Kr;
                No(v) || Yu(),
                e = Wr(t, e, n)
            } else
                No(v) ? (e.flags |= 192,
                e.child = t.child,
                e = null) : (t = E.treeContext,
                Ut = qe(v.nextSibling),
                ae = e,
                bt = !0,
                On = null,
                Be = !1,
                t !== null && Nf(e, t),
                e = Ir(e, l.children),
                e.flags |= 4096);
            return e
        }
        return s ? (Un(),
        v = l.fallback,
        s = e.mode,
        E = t.child,
        j = E.sibling,
        l = ln(E, {
            mode: "hidden",
            children: l.children
        }),
        l.subtreeFlags = E.subtreeFlags & 65011712,
        j !== null ? v = ln(j, v) : (v = fa(v, s, n, null),
        v.flags |= 2),
        v.return = e,
        l.return = e,
        l.sibling = v,
        e.child = l,
        ui(null, l),
        l = e.child,
        v = t.child.memoizedState,
        v === null ? v = Pr(n) : (s = v.cachePool,
        s !== null ? (E = Kt._currentValue,
        s = s.parent !== E ? {
            parent: E,
            pool: E
        } : s) : s = Hf(),
        v = {
            baseLanes: v.baseLanes | n,
            cachePool: s
        }),
        l.memoizedState = v,
        l.childLanes = Fr(t, f, n),
        e.memoizedState = kr,
        ui(t.child, l)) : (Ln(e),
        n = t.child,
        t = n.sibling,
        n = ln(n, {
            mode: "visible",
            children: l.children
        }),
        n.return = e,
        n.sibling = null,
        t !== null && (f = e.deletions,
        f === null ? (e.deletions = [t],
        e.flags |= 16) : f.push(t)),
        e.child = n,
        e.memoizedState = null,
        n)
    }
    function Ir(t, e) {
        return e = Cu({
            mode: "visible",
            children: e
        }, t.mode),
        e.return = t,
        t.child = e
    }
    function Cu(t, e) {
        return t = Te(22, t, null, e),
        t.lanes = 0,
        t
    }
    function Wr(t, e, n) {
        return ga(e, t.child, null, n),
        t = Ir(e, e.pendingProps.children),
        t.flags |= 2,
        e.memoizedState = null,
        t
    }
    function Id(t, e, n) {
        t.lanes |= e;
        var l = t.alternate;
        l !== null && (l.lanes |= e),
        hr(t.return, e, n)
    }
    function $r(t, e, n, l, s, o) {
        var f = t.memoizedState;
        f === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: s,
            treeForkCount: o
        } : (f.isBackwards = e,
        f.rendering = null,
        f.renderingStartTime = 0,
        f.last = l,
        f.tail = n,
        f.tailMode = s,
        f.treeForkCount = o)
    }
    function Wd(t, e, n) {
        var l = e.pendingProps
          , s = l.revealOrder
          , o = l.tail;
        l = l.children;
        var f = Qt.current
          , v = (f & 2) !== 0;
        if (v ? (f = f & 1 | 2,
        e.flags |= 128) : f &= 1,
        P(Qt, f),
        ie(t, e, l, n),
        l = bt ? Jl : 0,
        !v && t !== null && (t.flags & 128) !== 0)
            t: for (t = e.child; t !== null; ) {
                if (t.tag === 13)
                    t.memoizedState !== null && Id(t, n, e);
                else if (t.tag === 19)
                    Id(t, n, e);
                else if (t.child !== null) {
                    t.child.return = t,
                    t = t.child;
                    continue
                }
                if (t === e)
                    break t;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        break t;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        switch (s) {
        case "forwards":
            for (n = e.child,
            s = null; n !== null; )
                t = n.alternate,
                t !== null && Su(t) === null && (s = n),
                n = n.sibling;
            n = s,
            n === null ? (s = e.child,
            e.child = null) : (s = n.sibling,
            n.sibling = null),
            $r(e, !1, s, n, o, l);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (n = null,
            s = e.child,
            e.child = null; s !== null; ) {
                if (t = s.alternate,
                t !== null && Su(t) === null) {
                    e.child = s;
                    break
                }
                t = s.sibling,
                s.sibling = n,
                n = s,
                s = t
            }
            $r(e, !0, n, null, o, l);
            break;
        case "together":
            $r(e, !1, null, null, void 0, l);
            break;
        default:
            e.memoizedState = null
        }
        return e.child
    }
    function fn(t, e, n) {
        if (t !== null && (e.dependencies = t.dependencies),
        qn |= e.lanes,
        (n & e.childLanes) === 0)
            if (t !== null) {
                if (nl(t, e, n, !1),
                (n & e.childLanes) === 0)
                    return null
            } else
                return null;
        if (t !== null && e.child !== t.child)
            throw Error(r(153));
        if (e.child !== null) {
            for (t = e.child,
            n = ln(t, t.pendingProps),
            e.child = n,
            n.return = e; t.sibling !== null; )
                t = t.sibling,
                n = n.sibling = ln(t, t.pendingProps),
                n.return = e;
            n.sibling = null
        }
        return e.child
    }
    function to(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies,
        !!(t !== null && fu(t)))
    }
    function ng(t, e, n) {
        switch (e.tag) {
        case 3:
            Vt(e, e.stateNode.containerInfo),
            Cn(e, Kt, t.memoizedState.cache),
            da();
            break;
        case 27:
        case 5:
            Ze(e);
            break;
        case 4:
            Vt(e, e.stateNode.containerInfo);
            break;
        case 10:
            Cn(e, e.type, e.memoizedProps.value);
            break;
        case 31:
            if (e.memoizedState !== null)
                return e.flags |= 128,
                Tr(e),
                null;
            break;
        case 13:
            var l = e.memoizedState;
            if (l !== null)
                return l.dehydrated !== null ? (Ln(e),
                e.flags |= 128,
                null) : (n & e.child.childLanes) !== 0 ? Fd(t, e, n) : (Ln(e),
                t = fn(t, e, n),
                t !== null ? t.sibling : null);
            Ln(e);
            break;
        case 19:
            var s = (t.flags & 128) !== 0;
            if (l = (n & e.childLanes) !== 0,
            l || (nl(t, e, n, !1),
            l = (n & e.childLanes) !== 0),
            s) {
                if (l)
                    return Wd(t, e, n);
                e.flags |= 128
            }
            if (s = e.memoizedState,
            s !== null && (s.rendering = null,
            s.tail = null,
            s.lastEffect = null),
            P(Qt, Qt.current),
            l)
                break;
            return null;
        case 22:
            return e.lanes = 0,
            Qd(t, e, n, e.pendingProps);
        case 24:
            Cn(e, Kt, t.memoizedState.cache)
        }
        return fn(t, e, n)
    }
    function $d(t, e, n) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps)
                kt = !0;
            else {
                if (!to(t, n) && (e.flags & 128) === 0)
                    return kt = !1,
                    ng(t, e, n);
                kt = (t.flags & 131072) !== 0
            }
        else
            kt = !1,
            bt && (e.flags & 1048576) !== 0 && Cf(e, Jl, e.index);
        switch (e.lanes = 0,
        e.tag) {
        case 16:
            t: {
                var l = e.pendingProps;
                if (t = ya(e.elementType),
                e.type = t,
                typeof t == "function")
                    ir(t) ? (l = ba(t, l),
                    e.tag = 1,
                    e = kd(null, e, t, l, n)) : (e.tag = 0,
                    e = Jr(null, e, t, l, n));
                else {
                    if (t != null) {
                        var s = t.$$typeof;
                        if (s === Z) {
                            e.tag = 11,
                            e = Gd(null, e, t, l, n);
                            break t
                        } else if (s === X) {
                            e.tag = 14,
                            e = Xd(null, e, t, l, n);
                            break t
                        }
                    }
                    throw e = Yt(t) || t,
                    Error(r(306, e, ""))
                }
            }
            return e;
        case 0:
            return Jr(t, e, e.type, e.pendingProps, n);
        case 1:
            return l = e.type,
            s = ba(l, e.pendingProps),
            kd(t, e, l, s, n);
        case 3:
            t: {
                if (Vt(e, e.stateNode.containerInfo),
                t === null)
                    throw Error(r(387));
                l = e.pendingProps;
                var o = e.memoizedState;
                s = o.element,
                br(t, e),
                ei(e, l, null, n);
                var f = e.memoizedState;
                if (l = f.cache,
                Cn(e, Kt, l),
                l !== o.cache && mr(e, [Kt], n, !0),
                ti(),
                l = f.element,
                o.isDehydrated)
                    if (o = {
                        element: l,
                        isDehydrated: !1,
                        cache: f.cache
                    },
                    e.updateQueue.baseState = o,
                    e.memoizedState = o,
                    e.flags & 256) {
                        e = Pd(t, e, l, n);
                        break t
                    } else if (l !== s) {
                        s = je(Error(r(424)), e),
                        kl(s),
                        e = Pd(t, e, l, n);
                        break t
                    } else
                        for (t = e.stateNode.containerInfo,
                        t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t,
                        Ut = qe(t.firstChild),
                        ae = e,
                        bt = !0,
                        On = null,
                        Be = !0,
                        n = Qf(e, null, l, n),
                        e.child = n; n; )
                            n.flags = n.flags & -3 | 4096,
                            n = n.sibling;
                else {
                    if (da(),
                    l === s) {
                        e = fn(t, e, n);
                        break t
                    }
                    ie(t, e, l, n)
                }
                e = e.child
            }
            return e;
        case 26:
            return zu(t, e),
            t === null ? (n = cm(e.type, null, e.pendingProps, null)) ? e.memoizedState = n : bt || (n = e.type,
            t = e.pendingProps,
            l = Ju(ft.current).createElement(n),
            l[ne] = e,
            l[de] = t,
            ue(l, n, t),
            te(l),
            e.stateNode = l) : e.memoizedState = cm(e.type, t.memoizedProps, e.pendingProps, t.memoizedState),
            null;
        case 27:
            return Ze(e),
            t === null && bt && (l = e.stateNode = sm(e.type, e.pendingProps, ft.current),
            ae = e,
            Be = !0,
            s = Ut,
            Qn(e.type) ? (jo = s,
            Ut = qe(l.firstChild)) : Ut = s),
            ie(t, e, e.pendingProps.children, n),
            zu(t, e),
            t === null && (e.flags |= 4194304),
            e.child;
        case 5:
            return t === null && bt && ((s = l = Ut) && (l = Ng(l, e.type, e.pendingProps, Be),
            l !== null ? (e.stateNode = l,
            ae = e,
            Ut = qe(l.firstChild),
            Be = !1,
            s = !0) : s = !1),
            s || zn(e)),
            Ze(e),
            s = e.type,
            o = e.pendingProps,
            f = t !== null ? t.memoizedProps : null,
            l = o.children,
            Oo(s, o) ? l = null : f !== null && Oo(s, f) && (e.flags |= 32),
            e.memoizedState !== null && (s = Ar(t, e, Jv, null, null, n),
            xi._currentValue = s),
            zu(t, e),
            ie(t, e, l, n),
            e.child;
        case 6:
            return t === null && bt && ((t = n = Ut) && (n = Dg(n, e.pendingProps, Be),
            n !== null ? (e.stateNode = n,
            ae = e,
            Ut = null,
            t = !0) : t = !1),
            t || zn(e)),
            null;
        case 13:
            return Fd(t, e, n);
        case 4:
            return Vt(e, e.stateNode.containerInfo),
            l = e.pendingProps,
            t === null ? e.child = ga(e, null, l, n) : ie(t, e, l, n),
            e.child;
        case 11:
            return Gd(t, e, e.type, e.pendingProps, n);
        case 7:
            return ie(t, e, e.pendingProps, n),
            e.child;
        case 8:
            return ie(t, e, e.pendingProps.children, n),
            e.child;
        case 12:
            return ie(t, e, e.pendingProps.children, n),
            e.child;
        case 10:
            return l = e.pendingProps,
            Cn(e, e.type, l.value),
            ie(t, e, l.children, n),
            e.child;
        case 9:
            return s = e.type._context,
            l = e.pendingProps.children,
            ma(e),
            s = le(s),
            l = l(s),
            e.flags |= 1,
            ie(t, e, l, n),
            e.child;
        case 14:
            return Xd(t, e, e.type, e.pendingProps, n);
        case 15:
            return Vd(t, e, e.type, e.pendingProps, n);
        case 19:
            return Wd(t, e, n);
        case 31:
            return eg(t, e, n);
        case 22:
            return Qd(t, e, n, e.pendingProps);
        case 24:
            return ma(e),
            l = le(Kt),
            t === null ? (s = vr(),
            s === null && (s = Dt,
            o = pr(),
            s.pooledCache = o,
            o.refCount++,
            o !== null && (s.pooledCacheLanes |= n),
            s = o),
            e.memoizedState = {
                parent: l,
                cache: s
            },
            Sr(e),
            Cn(e, Kt, s)) : ((t.lanes & n) !== 0 && (br(t, e),
            ei(e, null, null, n),
            ti()),
            s = t.memoizedState,
            o = e.memoizedState,
            s.parent !== l ? (s = {
                parent: l,
                cache: l
            },
            e.memoizedState = s,
            e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = s),
            Cn(e, Kt, l)) : (l = o.cache,
            Cn(e, Kt, l),
            l !== s.cache && mr(e, [Kt], n, !0))),
            ie(t, e, e.pendingProps.children, n),
            e.child;
        case 29:
            throw e.pendingProps
        }
        throw Error(r(156, e.tag))
    }
    function dn(t) {
        t.flags |= 4
    }
    function eo(t, e, n, l, s) {
        if ((e = (t.mode & 32) !== 0) && (e = !1),
        e) {
            if (t.flags |= 16777216,
            (s & 335544128) === s)
                if (t.stateNode.complete)
                    t.flags |= 8192;
                else if (Mh())
                    t.flags |= 8192;
                else
                    throw va = pu,
                    gr
        } else
            t.flags &= -16777217
    }
    function th(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
            t.flags &= -16777217;
        else if (t.flags |= 16777216,
        !pm(e))
            if (Mh())
                t.flags |= 8192;
            else
                throw va = pu,
                gr
    }
    function Nu(t, e) {
        e !== null && (t.flags |= 4),
        t.flags & 16384 && (e = t.tag !== 22 ? Nc() : 536870912,
        t.lanes |= e,
        ml |= e)
    }
    function si(t, e) {
        if (!bt)
            switch (t.tailMode) {
            case "hidden":
                e = t.tail;
                for (var n = null; e !== null; )
                    e.alternate !== null && (n = e),
                    e = e.sibling;
                n === null ? t.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = t.tail;
                for (var l = null; n !== null; )
                    n.alternate !== null && (l = n),
                    n = n.sibling;
                l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null
            }
    }
    function Bt(t) {
        var e = t.alternate !== null && t.alternate.child === t.child
          , n = 0
          , l = 0;
        if (e)
            for (var s = t.child; s !== null; )
                n |= s.lanes | s.childLanes,
                l |= s.subtreeFlags & 65011712,
                l |= s.flags & 65011712,
                s.return = t,
                s = s.sibling;
        else
            for (s = t.child; s !== null; )
                n |= s.lanes | s.childLanes,
                l |= s.subtreeFlags,
                l |= s.flags,
                s.return = t,
                s = s.sibling;
        return t.subtreeFlags |= l,
        t.childLanes = n,
        e
    }
    function ag(t, e, n) {
        var l = e.pendingProps;
        switch (or(e),
        e.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return Bt(e),
            null;
        case 1:
            return Bt(e),
            null;
        case 3:
            return n = e.stateNode,
            l = null,
            t !== null && (l = t.memoizedState.cache),
            e.memoizedState.cache !== l && (e.flags |= 2048),
            rn(Kt),
            Lt(),
            n.pendingContext && (n.context = n.pendingContext,
            n.pendingContext = null),
            (t === null || t.child === null) && (el(e) ? dn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024,
            fr())),
            Bt(e),
            null;
        case 26:
            var s = e.type
              , o = e.memoizedState;
            return t === null ? (dn(e),
            o !== null ? (Bt(e),
            th(e, o)) : (Bt(e),
            eo(e, s, null, l, n))) : o ? o !== t.memoizedState ? (dn(e),
            Bt(e),
            th(e, o)) : (Bt(e),
            e.flags &= -16777217) : (t = t.memoizedProps,
            t !== l && dn(e),
            Bt(e),
            eo(e, s, t, l, n)),
            null;
        case 27:
            if ($e(e),
            n = ft.current,
            s = e.type,
            t !== null && e.stateNode != null)
                t.memoizedProps !== l && dn(e);
            else {
                if (!l) {
                    if (e.stateNode === null)
                        throw Error(r(166));
                    return Bt(e),
                    null
                }
                t = I.current,
                el(e) ? Df(e) : (t = sm(s, l, n),
                e.stateNode = t,
                dn(e))
            }
            return Bt(e),
            null;
        case 5:
            if ($e(e),
            s = e.type,
            t !== null && e.stateNode != null)
                t.memoizedProps !== l && dn(e);
            else {
                if (!l) {
                    if (e.stateNode === null)
                        throw Error(r(166));
                    return Bt(e),
                    null
                }
                if (o = I.current,
                el(e))
                    Df(e);
                else {
                    var f = Ju(ft.current);
                    switch (o) {
                    case 1:
                        o = f.createElementNS("http://www.w3.org/2000/svg", s);
                        break;
                    case 2:
                        o = f.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                        break;
                    default:
                        switch (s) {
                        case "svg":
                            o = f.createElementNS("http://www.w3.org/2000/svg", s);
                            break;
                        case "math":
                            o = f.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                            break;
                        case "script":
                            o = f.createElement("div"),
                            o.innerHTML = "<script><\/script>",
                            o = o.removeChild(o.firstChild);
                            break;
                        case "select":
                            o = typeof l.is == "string" ? f.createElement("select", {
                                is: l.is
                            }) : f.createElement("select"),
                            l.multiple ? o.multiple = !0 : l.size && (o.size = l.size);
                            break;
                        default:
                            o = typeof l.is == "string" ? f.createElement(s, {
                                is: l.is
                            }) : f.createElement(s)
                        }
                    }
                    o[ne] = e,
                    o[de] = l;
                    t: for (f = e.child; f !== null; ) {
                        if (f.tag === 5 || f.tag === 6)
                            o.appendChild(f.stateNode);
                        else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                            f.child.return = f,
                            f = f.child;
                            continue
                        }
                        if (f === e)
                            break t;
                        for (; f.sibling === null; ) {
                            if (f.return === null || f.return === e)
                                break t;
                            f = f.return
                        }
                        f.sibling.return = f.return,
                        f = f.sibling
                    }
                    e.stateNode = o;
                    t: switch (ue(o, s, l),
                    s) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        l = !!l.autoFocus;
                        break t;
                    case "img":
                        l = !0;
                        break t;
                    default:
                        l = !1
                    }
                    l && dn(e)
                }
            }
            return Bt(e),
            eo(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, n),
            null;
        case 6:
            if (t && e.stateNode != null)
                t.memoizedProps !== l && dn(e);
            else {
                if (typeof l != "string" && e.stateNode === null)
                    throw Error(r(166));
                if (t = ft.current,
                el(e)) {
                    if (t = e.stateNode,
                    n = e.memoizedProps,
                    l = null,
                    s = ae,
                    s !== null)
                        switch (s.tag) {
                        case 27:
                        case 5:
                            l = s.memoizedProps
                        }
                    t[ne] = e,
                    t = !!(t.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || Fh(t.nodeValue, n)),
                    t || zn(e, !0)
                } else
                    t = Ju(t).createTextNode(l),
                    t[ne] = e,
                    e.stateNode = t
            }
            return Bt(e),
            null;
        case 31:
            if (n = e.memoizedState,
            t === null || t.memoizedState !== null) {
                if (l = el(e),
                n !== null) {
                    if (t === null) {
                        if (!l)
                            throw Error(r(318));
                        if (t = e.memoizedState,
                        t = t !== null ? t.dehydrated : null,
                        !t)
                            throw Error(r(557));
                        t[ne] = e
                    } else
                        da(),
                        (e.flags & 128) === 0 && (e.memoizedState = null),
                        e.flags |= 4;
                    Bt(e),
                    t = !1
                } else
                    n = fr(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = n),
                    t = !0;
                if (!t)
                    return e.flags & 256 ? (Ae(e),
                    e) : (Ae(e),
                    null);
                if ((e.flags & 128) !== 0)
                    throw Error(r(558))
            }
            return Bt(e),
            null;
        case 13:
            if (l = e.memoizedState,
            t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                if (s = el(e),
                l !== null && l.dehydrated !== null) {
                    if (t === null) {
                        if (!s)
                            throw Error(r(318));
                        if (s = e.memoizedState,
                        s = s !== null ? s.dehydrated : null,
                        !s)
                            throw Error(r(317));
                        s[ne] = e
                    } else
                        da(),
                        (e.flags & 128) === 0 && (e.memoizedState = null),
                        e.flags |= 4;
                    Bt(e),
                    s = !1
                } else
                    s = fr(),
                    t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = s),
                    s = !0;
                if (!s)
                    return e.flags & 256 ? (Ae(e),
                    e) : (Ae(e),
                    null)
            }
            return Ae(e),
            (e.flags & 128) !== 0 ? (e.lanes = n,
            e) : (n = l !== null,
            t = t !== null && t.memoizedState !== null,
            n && (l = e.child,
            s = null,
            l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (s = l.alternate.memoizedState.cachePool.pool),
            o = null,
            l.memoizedState !== null && l.memoizedState.cachePool !== null && (o = l.memoizedState.cachePool.pool),
            o !== s && (l.flags |= 2048)),
            n !== t && n && (e.child.flags |= 8192),
            Nu(e, e.updateQueue),
            Bt(e),
            null);
        case 4:
            return Lt(),
            t === null && Ro(e.stateNode.containerInfo),
            Bt(e),
            null;
        case 10:
            return rn(e.type),
            Bt(e),
            null;
        case 19:
            if (Y(Qt),
            l = e.memoizedState,
            l === null)
                return Bt(e),
                null;
            if (s = (e.flags & 128) !== 0,
            o = l.rendering,
            o === null)
                if (s)
                    si(l, !1);
                else {
                    if (Xt !== 0 || t !== null && (t.flags & 128) !== 0)
                        for (t = e.child; t !== null; ) {
                            if (o = Su(t),
                            o !== null) {
                                for (e.flags |= 128,
                                si(l, !1),
                                t = o.updateQueue,
                                e.updateQueue = t,
                                Nu(e, t),
                                e.subtreeFlags = 0,
                                t = n,
                                n = e.child; n !== null; )
                                    wf(n, t),
                                    n = n.sibling;
                                return P(Qt, Qt.current & 1 | 2),
                                bt && un(e, l.treeForkCount),
                                e.child
                            }
                            t = t.sibling
                        }
                    l.tail !== null && ht() > Bu && (e.flags |= 128,
                    s = !0,
                    si(l, !1),
                    e.lanes = 4194304)
                }
            else {
                if (!s)
                    if (t = Su(o),
                    t !== null) {
                        if (e.flags |= 128,
                        s = !0,
                        t = t.updateQueue,
                        e.updateQueue = t,
                        Nu(e, t),
                        si(l, !0),
                        l.tail === null && l.tailMode === "hidden" && !o.alternate && !bt)
                            return Bt(e),
                            null
                    } else
                        2 * ht() - l.renderingStartTime > Bu && n !== 536870912 && (e.flags |= 128,
                        s = !0,
                        si(l, !1),
                        e.lanes = 4194304);
                l.isBackwards ? (o.sibling = e.child,
                e.child = o) : (t = l.last,
                t !== null ? t.sibling = o : e.child = o,
                l.last = o)
            }
            return l.tail !== null ? (t = l.tail,
            l.rendering = t,
            l.tail = t.sibling,
            l.renderingStartTime = ht(),
            t.sibling = null,
            n = Qt.current,
            P(Qt, s ? n & 1 | 2 : n & 1),
            bt && un(e, l.treeForkCount),
            t) : (Bt(e),
            null);
        case 22:
        case 23:
            return Ae(e),
            Rr(),
            l = e.memoizedState !== null,
            t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192),
            l ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Bt(e),
            e.subtreeFlags & 6 && (e.flags |= 8192)) : Bt(e),
            n = e.updateQueue,
            n !== null && Nu(e, n.retryQueue),
            n = null,
            t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool),
            l = null,
            e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool),
            l !== n && (e.flags |= 2048),
            t !== null && Y(pa),
            null;
        case 24:
            return n = null,
            t !== null && (n = t.memoizedState.cache),
            e.memoizedState.cache !== n && (e.flags |= 2048),
            rn(Kt),
            Bt(e),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(r(156, e.tag))
    }
    function lg(t, e) {
        switch (or(e),
        e.tag) {
        case 1:
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 3:
            return rn(Kt),
            Lt(),
            t = e.flags,
            (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 26:
        case 27:
        case 5:
            return $e(e),
            null;
        case 31:
            if (e.memoizedState !== null) {
                if (Ae(e),
                e.alternate === null)
                    throw Error(r(340));
                da()
            }
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 13:
            if (Ae(e),
            t = e.memoizedState,
            t !== null && t.dehydrated !== null) {
                if (e.alternate === null)
                    throw Error(r(340));
                da()
            }
            return t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 19:
            return Y(Qt),
            null;
        case 4:
            return Lt(),
            null;
        case 10:
            return rn(e.type),
            null;
        case 22:
        case 23:
            return Ae(e),
            Rr(),
            t !== null && Y(pa),
            t = e.flags,
            t & 65536 ? (e.flags = t & -65537 | 128,
            e) : null;
        case 24:
            return rn(Kt),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function eh(t, e) {
        switch (or(e),
        e.tag) {
        case 3:
            rn(Kt),
            Lt();
            break;
        case 26:
        case 27:
        case 5:
            $e(e);
            break;
        case 4:
            Lt();
            break;
        case 31:
            e.memoizedState !== null && Ae(e);
            break;
        case 13:
            Ae(e);
            break;
        case 19:
            Y(Qt);
            break;
        case 10:
            rn(e.type);
            break;
        case 22:
        case 23:
            Ae(e),
            Rr(),
            t !== null && Y(pa);
            break;
        case 24:
            rn(Kt)
        }
    }
    function ri(t, e) {
        try {
            var n = e.updateQueue
              , l = n !== null ? n.lastEffect : null;
            if (l !== null) {
                var s = l.next;
                n = s;
                do {
                    if ((n.tag & t) === t) {
                        l = void 0;
                        var o = n.create
                          , f = n.inst;
                        l = o(),
                        f.destroy = l
                    }
                    n = n.next
                } while (n !== s)
            }
        } catch (v) {
            wt(e, e.return, v)
        }
    }
    function Bn(t, e, n) {
        try {
            var l = e.updateQueue
              , s = l !== null ? l.lastEffect : null;
            if (s !== null) {
                var o = s.next;
                l = o;
                do {
                    if ((l.tag & t) === t) {
                        var f = l.inst
                          , v = f.destroy;
                        if (v !== void 0) {
                            f.destroy = void 0,
                            s = e;
                            var E = n
                              , j = v;
                            try {
                                j()
                            } catch (H) {
                                wt(s, E, H)
                            }
                        }
                    }
                    l = l.next
                } while (l !== o)
            }
        } catch (H) {
            wt(e, e.return, H)
        }
    }
    function nh(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var n = t.stateNode;
            try {
                Kf(e, n)
            } catch (l) {
                wt(t, t.return, l)
            }
        }
    }
    function ah(t, e, n) {
        n.props = ba(t.type, t.memoizedProps),
        n.state = t.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (l) {
            wt(t, e, l)
        }
    }
    function oi(t, e) {
        try {
            var n = t.ref;
            if (n !== null) {
                switch (t.tag) {
                case 26:
                case 27:
                case 5:
                    var l = t.stateNode;
                    break;
                case 30:
                    l = t.stateNode;
                    break;
                default:
                    l = t.stateNode
                }
                typeof n == "function" ? t.refCleanup = n(l) : n.current = l
            }
        } catch (s) {
            wt(t, e, s)
        }
    }
    function Pe(t, e) {
        var n = t.ref
          , l = t.refCleanup;
        if (n !== null)
            if (typeof l == "function")
                try {
                    l()
                } catch (s) {
                    wt(t, e, s)
                } finally {
                    t.refCleanup = null,
                    t = t.alternate,
                    t != null && (t.refCleanup = null)
                }
            else if (typeof n == "function")
                try {
                    n(null)
                } catch (s) {
                    wt(t, e, s)
                }
            else
                n.current = null
    }
    function lh(t) {
        var e = t.type
          , n = t.memoizedProps
          , l = t.stateNode;
        try {
            t: switch (e) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                n.autoFocus && l.focus();
                break t;
            case "img":
                n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
            }
        } catch (s) {
            wt(t, t.return, s)
        }
    }
    function no(t, e, n) {
        try {
            var l = t.stateNode;
            Mg(l, t.type, n, e),
            l[de] = e
        } catch (s) {
            wt(t, t.return, s)
        }
    }
    function ih(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Qn(t.type) || t.tag === 4
    }
    function ao(t) {
        t: for (; ; ) {
            for (; t.sibling === null; ) {
                if (t.return === null || ih(t.return))
                    return null;
                t = t.return
            }
            for (t.sibling.return = t.return,
            t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18; ) {
                if (t.tag === 27 && Qn(t.type) || t.flags & 2 || t.child === null || t.tag === 4)
                    continue t;
                t.child.return = t,
                t = t.child
            }
            if (!(t.flags & 2))
                return t.stateNode
        }
    }
    function lo(t, e, n) {
        var l = t.tag;
        if (l === 5 || l === 6)
            t = t.stateNode,
            e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(t, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n,
            e.appendChild(t),
            n = n._reactRootContainer,
            n != null || e.onclick !== null || (e.onclick = nn));
        else if (l !== 4 && (l === 27 && Qn(t.type) && (n = t.stateNode,
        e = null),
        t = t.child,
        t !== null))
            for (lo(t, e, n),
            t = t.sibling; t !== null; )
                lo(t, e, n),
                t = t.sibling
    }
    function Du(t, e, n) {
        var l = t.tag;
        if (l === 5 || l === 6)
            t = t.stateNode,
            e ? n.insertBefore(t, e) : n.appendChild(t);
        else if (l !== 4 && (l === 27 && Qn(t.type) && (n = t.stateNode),
        t = t.child,
        t !== null))
            for (Du(t, e, n),
            t = t.sibling; t !== null; )
                Du(t, e, n),
                t = t.sibling
    }
    function uh(t) {
        var e = t.stateNode
          , n = t.memoizedProps;
        try {
            for (var l = t.type, s = e.attributes; s.length; )
                e.removeAttributeNode(s[0]);
            ue(e, l, n),
            e[ne] = t,
            e[de] = n
        } catch (o) {
            wt(t, t.return, o)
        }
    }
    var hn = !1
      , Pt = !1
      , io = !1
      , sh = typeof WeakSet == "function" ? WeakSet : Set
      , ee = null;
    function ig(t, e) {
        if (t = t.containerInfo,
        Ao = ts,
        t = Sf(t),
        Ws(t)) {
            if ("selectionStart"in t)
                var n = {
                    start: t.selectionStart,
                    end: t.selectionEnd
                };
            else
                t: {
                    n = (n = t.ownerDocument) && n.defaultView || window;
                    var l = n.getSelection && n.getSelection();
                    if (l && l.rangeCount !== 0) {
                        n = l.anchorNode;
                        var s = l.anchorOffset
                          , o = l.focusNode;
                        l = l.focusOffset;
                        try {
                            n.nodeType,
                            o.nodeType
                        } catch {
                            n = null;
                            break t
                        }
                        var f = 0
                          , v = -1
                          , E = -1
                          , j = 0
                          , H = 0
                          , G = t
                          , L = null;
                        e: for (; ; ) {
                            for (var U; G !== n || s !== 0 && G.nodeType !== 3 || (v = f + s),
                            G !== o || l !== 0 && G.nodeType !== 3 || (E = f + l),
                            G.nodeType === 3 && (f += G.nodeValue.length),
                            (U = G.firstChild) !== null; )
                                L = G,
                                G = U;
                            for (; ; ) {
                                if (G === t)
                                    break e;
                                if (L === n && ++j === s && (v = f),
                                L === o && ++H === l && (E = f),
                                (U = G.nextSibling) !== null)
                                    break;
                                G = L,
                                L = G.parentNode
                            }
                            G = U
                        }
                        n = v === -1 || E === -1 ? null : {
                            start: v,
                            end: E
                        }
                    } else
                        n = null
                }
            n = n || {
                start: 0,
                end: 0
            }
        } else
            n = null;
        for (wo = {
            focusedElem: t,
            selectionRange: n
        },
        ts = !1,
        ee = e; ee !== null; )
            if (e = ee,
            t = e.child,
            (e.subtreeFlags & 1028) !== 0 && t !== null)
                t.return = e,
                ee = t;
            else
                for (; ee !== null; ) {
                    switch (e = ee,
                    o = e.alternate,
                    t = e.flags,
                    e.tag) {
                    case 0:
                        if ((t & 4) !== 0 && (t = e.updateQueue,
                        t = t !== null ? t.events : null,
                        t !== null))
                            for (n = 0; n < t.length; n++)
                                s = t[n],
                                s.ref.impl = s.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((t & 1024) !== 0 && o !== null) {
                            t = void 0,
                            n = e,
                            s = o.memoizedProps,
                            o = o.memoizedState,
                            l = n.stateNode;
                            try {
                                var $ = ba(n.type, s);
                                t = l.getSnapshotBeforeUpdate($, o),
                                l.__reactInternalSnapshotBeforeUpdate = t
                            } catch (it) {
                                wt(n, n.return, it)
                            }
                        }
                        break;
                    case 3:
                        if ((t & 1024) !== 0) {
                            if (t = e.stateNode.containerInfo,
                            n = t.nodeType,
                            n === 9)
                                Co(t);
                            else if (n === 1)
                                switch (t.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Co(t);
                                    break;
                                default:
                                    t.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((t & 1024) !== 0)
                            throw Error(r(163))
                    }
                    if (t = e.sibling,
                    t !== null) {
                        t.return = e.return,
                        ee = t;
                        break
                    }
                    ee = e.return
                }
    }
    function rh(t, e, n) {
        var l = n.flags;
        switch (n.tag) {
        case 0:
        case 11:
        case 15:
            pn(t, n),
            l & 4 && ri(5, n);
            break;
        case 1:
            if (pn(t, n),
            l & 4)
                if (t = n.stateNode,
                e === null)
                    try {
                        t.componentDidMount()
                    } catch (f) {
                        wt(n, n.return, f)
                    }
                else {
                    var s = ba(n.type, e.memoizedProps);
                    e = e.memoizedState;
                    try {
                        t.componentDidUpdate(s, e, t.__reactInternalSnapshotBeforeUpdate)
                    } catch (f) {
                        wt(n, n.return, f)
                    }
                }
            l & 64 && nh(n),
            l & 512 && oi(n, n.return);
            break;
        case 3:
            if (pn(t, n),
            l & 64 && (t = n.updateQueue,
            t !== null)) {
                if (e = null,
                n.child !== null)
                    switch (n.child.tag) {
                    case 27:
                    case 5:
                        e = n.child.stateNode;
                        break;
                    case 1:
                        e = n.child.stateNode
                    }
                try {
                    Kf(t, e)
                } catch (f) {
                    wt(n, n.return, f)
                }
            }
            break;
        case 27:
            e === null && l & 4 && uh(n);
        case 26:
        case 5:
            pn(t, n),
            e === null && l & 4 && lh(n),
            l & 512 && oi(n, n.return);
            break;
        case 12:
            pn(t, n);
            break;
        case 31:
            pn(t, n),
            l & 4 && fh(t, n);
            break;
        case 13:
            pn(t, n),
            l & 4 && dh(t, n),
            l & 64 && (t = n.memoizedState,
            t !== null && (t = t.dehydrated,
            t !== null && (n = mg.bind(null, n),
            jg(t, n))));
            break;
        case 22:
            if (l = n.memoizedState !== null || hn,
            !l) {
                e = e !== null && e.memoizedState !== null || Pt,
                s = hn;
                var o = Pt;
                hn = l,
                (Pt = e) && !o ? yn(t, n, (n.subtreeFlags & 8772) !== 0) : pn(t, n),
                hn = s,
                Pt = o
            }
            break;
        case 30:
            break;
        default:
            pn(t, n)
        }
    }
    function oh(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null,
        oh(e)),
        t.child = null,
        t.deletions = null,
        t.sibling = null,
        t.tag === 5 && (e = t.stateNode,
        e !== null && Ls(e)),
        t.stateNode = null,
        t.return = null,
        t.dependencies = null,
        t.memoizedProps = null,
        t.memoizedState = null,
        t.pendingProps = null,
        t.stateNode = null,
        t.updateQueue = null
    }
    var Ht = null
      , me = !1;
    function mn(t, e, n) {
        for (n = n.child; n !== null; )
            ch(t, e, n),
            n = n.sibling
    }
    function ch(t, e, n) {
        if (_e && typeof _e.onCommitFiberUnmount == "function")
            try {
                _e.onCommitFiberUnmount(Dl, n)
            } catch {}
        switch (n.tag) {
        case 26:
            Pt || Pe(n, e),
            mn(t, e, n),
            n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode,
            n.parentNode.removeChild(n));
            break;
        case 27:
            Pt || Pe(n, e);
            var l = Ht
              , s = me;
            Qn(n.type) && (Ht = n.stateNode,
            me = !1),
            mn(t, e, n),
            gi(n.stateNode),
            Ht = l,
            me = s;
            break;
        case 5:
            Pt || Pe(n, e);
        case 6:
            if (l = Ht,
            s = me,
            Ht = null,
            mn(t, e, n),
            Ht = l,
            me = s,
            Ht !== null)
                if (me)
                    try {
                        (Ht.nodeType === 9 ? Ht.body : Ht.nodeName === "HTML" ? Ht.ownerDocument.body : Ht).removeChild(n.stateNode)
                    } catch (o) {
                        wt(n, e, o)
                    }
                else
                    try {
                        Ht.removeChild(n.stateNode)
                    } catch (o) {
                        wt(n, e, o)
                    }
            break;
        case 18:
            Ht !== null && (me ? (t = Ht,
            nm(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, n.stateNode),
            _l(t)) : nm(Ht, n.stateNode));
            break;
        case 4:
            l = Ht,
            s = me,
            Ht = n.stateNode.containerInfo,
            me = !0,
            mn(t, e, n),
            Ht = l,
            me = s;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            Bn(2, n, e),
            Pt || Bn(4, n, e),
            mn(t, e, n);
            break;
        case 1:
            Pt || (Pe(n, e),
            l = n.stateNode,
            typeof l.componentWillUnmount == "function" && ah(n, e, l)),
            mn(t, e, n);
            break;
        case 21:
            mn(t, e, n);
            break;
        case 22:
            Pt = (l = Pt) || n.memoizedState !== null,
            mn(t, e, n),
            Pt = l;
            break;
        default:
            mn(t, e, n)
        }
    }
    function fh(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
        t !== null && (t = t.memoizedState,
        t !== null))) {
            t = t.dehydrated;
            try {
                _l(t)
            } catch (n) {
                wt(e, e.return, n)
            }
        }
    }
    function dh(t, e) {
        if (e.memoizedState === null && (t = e.alternate,
        t !== null && (t = t.memoizedState,
        t !== null && (t = t.dehydrated,
        t !== null))))
            try {
                _l(t)
            } catch (n) {
                wt(e, e.return, n)
            }
    }
    function ug(t) {
        switch (t.tag) {
        case 31:
        case 13:
        case 19:
            var e = t.stateNode;
            return e === null && (e = t.stateNode = new sh),
            e;
        case 22:
            return t = t.stateNode,
            e = t._retryCache,
            e === null && (e = t._retryCache = new sh),
            e;
        default:
            throw Error(r(435, t.tag))
        }
    }
    function ju(t, e) {
        var n = ug(t);
        e.forEach(function(l) {
            if (!n.has(l)) {
                n.add(l);
                var s = pg.bind(null, t, l);
                l.then(s, s)
            }
        })
    }
    function pe(t, e) {
        var n = e.deletions;
        if (n !== null)
            for (var l = 0; l < n.length; l++) {
                var s = n[l]
                  , o = t
                  , f = e
                  , v = f;
                t: for (; v !== null; ) {
                    switch (v.tag) {
                    case 27:
                        if (Qn(v.type)) {
                            Ht = v.stateNode,
                            me = !1;
                            break t
                        }
                        break;
                    case 5:
                        Ht = v.stateNode,
                        me = !1;
                        break t;
                    case 3:
                    case 4:
                        Ht = v.stateNode.containerInfo,
                        me = !0;
                        break t
                    }
                    v = v.return
                }
                if (Ht === null)
                    throw Error(r(160));
                ch(o, f, s),
                Ht = null,
                me = !1,
                o = s.alternate,
                o !== null && (o.return = null),
                s.return = null
            }
        if (e.subtreeFlags & 13886)
            for (e = e.child; e !== null; )
                hh(e, t),
                e = e.sibling
    }
    var Ve = null;
    function hh(t, e) {
        var n = t.alternate
          , l = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            pe(e, t),
            ye(t),
            l & 4 && (Bn(3, t, t.return),
            ri(3, t),
            Bn(5, t, t.return));
            break;
        case 1:
            pe(e, t),
            ye(t),
            l & 512 && (Pt || n === null || Pe(n, n.return)),
            l & 64 && hn && (t = t.updateQueue,
            t !== null && (l = t.callbacks,
            l !== null && (n = t.shared.hiddenCallbacks,
            t.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
            break;
        case 26:
            var s = Ve;
            if (pe(e, t),
            ye(t),
            l & 512 && (Pt || n === null || Pe(n, n.return)),
            l & 4) {
                var o = n !== null ? n.memoizedState : null;
                if (l = t.memoizedState,
                n === null)
                    if (l === null)
                        if (t.stateNode === null) {
                            t: {
                                l = t.type,
                                n = t.memoizedProps,
                                s = s.ownerDocument || s;
                                e: switch (l) {
                                case "title":
                                    o = s.getElementsByTagName("title")[0],
                                    (!o || o[Ul] || o[ne] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = s.createElement(l),
                                    s.head.insertBefore(o, s.querySelector("head > title"))),
                                    ue(o, l, n),
                                    o[ne] = t,
                                    te(o),
                                    l = o;
                                    break t;
                                case "link":
                                    var f = hm("link", "href", s).get(l + (n.href || ""));
                                    if (f) {
                                        for (var v = 0; v < f.length; v++)
                                            if (o = f[v],
                                            o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                f.splice(v, 1);
                                                break e
                                            }
                                    }
                                    o = s.createElement(l),
                                    ue(o, l, n),
                                    s.head.appendChild(o);
                                    break;
                                case "meta":
                                    if (f = hm("meta", "content", s).get(l + (n.content || ""))) {
                                        for (v = 0; v < f.length; v++)
                                            if (o = f[v],
                                            o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                f.splice(v, 1);
                                                break e
                                            }
                                    }
                                    o = s.createElement(l),
                                    ue(o, l, n),
                                    s.head.appendChild(o);
                                    break;
                                default:
                                    throw Error(r(468, l))
                                }
                                o[ne] = t,
                                te(o),
                                l = o
                            }
                            t.stateNode = l
                        } else
                            mm(s, t.type, t.stateNode);
                    else
                        t.stateNode = dm(s, l, t.memoizedProps);
                else
                    o !== l ? (o === null ? n.stateNode !== null && (n = n.stateNode,
                    n.parentNode.removeChild(n)) : o.count--,
                    l === null ? mm(s, t.type, t.stateNode) : dm(s, l, t.memoizedProps)) : l === null && t.stateNode !== null && no(t, t.memoizedProps, n.memoizedProps)
            }
            break;
        case 27:
            pe(e, t),
            ye(t),
            l & 512 && (Pt || n === null || Pe(n, n.return)),
            n !== null && l & 4 && no(t, t.memoizedProps, n.memoizedProps);
            break;
        case 5:
            if (pe(e, t),
            ye(t),
            l & 512 && (Pt || n === null || Pe(n, n.return)),
            t.flags & 32) {
                s = t.stateNode;
                try {
                    Za(s, "")
                } catch ($) {
                    wt(t, t.return, $)
                }
            }
            l & 4 && t.stateNode != null && (s = t.memoizedProps,
            no(t, s, n !== null ? n.memoizedProps : s)),
            l & 1024 && (io = !0);
            break;
        case 6:
            if (pe(e, t),
            ye(t),
            l & 4) {
                if (t.stateNode === null)
                    throw Error(r(162));
                l = t.memoizedProps,
                n = t.stateNode;
                try {
                    n.nodeValue = l
                } catch ($) {
                    wt(t, t.return, $)
                }
            }
            break;
        case 3:
            if (Fu = null,
            s = Ve,
            Ve = ku(e.containerInfo),
            pe(e, t),
            Ve = s,
            ye(t),
            l & 4 && n !== null && n.memoizedState.isDehydrated)
                try {
                    _l(e.containerInfo)
                } catch ($) {
                    wt(t, t.return, $)
                }
            io && (io = !1,
            mh(t));
            break;
        case 4:
            l = Ve,
            Ve = ku(t.stateNode.containerInfo),
            pe(e, t),
            ye(t),
            Ve = l;
            break;
        case 12:
            pe(e, t),
            ye(t);
            break;
        case 31:
            pe(e, t),
            ye(t),
            l & 4 && (l = t.updateQueue,
            l !== null && (t.updateQueue = null,
            ju(t, l)));
            break;
        case 13:
            pe(e, t),
            ye(t),
            t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Uu = ht()),
            l & 4 && (l = t.updateQueue,
            l !== null && (t.updateQueue = null,
            ju(t, l)));
            break;
        case 22:
            s = t.memoizedState !== null;
            var E = n !== null && n.memoizedState !== null
              , j = hn
              , H = Pt;
            if (hn = j || s,
            Pt = H || E,
            pe(e, t),
            Pt = H,
            hn = j,
            ye(t),
            l & 8192)
                t: for (e = t.stateNode,
                e._visibility = s ? e._visibility & -2 : e._visibility | 1,
                s && (n === null || E || hn || Pt || xa(t)),
                n = null,
                e = t; ; ) {
                    if (e.tag === 5 || e.tag === 26) {
                        if (n === null) {
                            E = n = e;
                            try {
                                if (o = E.stateNode,
                                s)
                                    f = o.style,
                                    typeof f.setProperty == "function" ? f.setProperty("display", "none", "important") : f.display = "none";
                                else {
                                    v = E.stateNode;
                                    var G = E.memoizedProps.style
                                      , L = G != null && G.hasOwnProperty("display") ? G.display : null;
                                    v.style.display = L == null || typeof L == "boolean" ? "" : ("" + L).trim()
                                }
                            } catch ($) {
                                wt(E, E.return, $)
                            }
                        }
                    } else if (e.tag === 6) {
                        if (n === null) {
                            E = e;
                            try {
                                E.stateNode.nodeValue = s ? "" : E.memoizedProps
                            } catch ($) {
                                wt(E, E.return, $)
                            }
                        }
                    } else if (e.tag === 18) {
                        if (n === null) {
                            E = e;
                            try {
                                var U = E.stateNode;
                                s ? am(U, !0) : am(E.stateNode, !1)
                            } catch ($) {
                                wt(E, E.return, $)
                            }
                        }
                    } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                        e.child.return = e,
                        e = e.child;
                        continue
                    }
                    if (e === t)
                        break t;
                    for (; e.sibling === null; ) {
                        if (e.return === null || e.return === t)
                            break t;
                        n === e && (n = null),
                        e = e.return
                    }
                    n === e && (n = null),
                    e.sibling.return = e.return,
                    e = e.sibling
                }
            l & 4 && (l = t.updateQueue,
            l !== null && (n = l.retryQueue,
            n !== null && (l.retryQueue = null,
            ju(t, n))));
            break;
        case 19:
            pe(e, t),
            ye(t),
            l & 4 && (l = t.updateQueue,
            l !== null && (t.updateQueue = null,
            ju(t, l)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            pe(e, t),
            ye(t)
        }
    }
    function ye(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var n, l = t.return; l !== null; ) {
                    if (ih(l)) {
                        n = l;
                        break
                    }
                    l = l.return
                }
                if (n == null)
                    throw Error(r(160));
                switch (n.tag) {
                case 27:
                    var s = n.stateNode
                      , o = ao(t);
                    Du(t, o, s);
                    break;
                case 5:
                    var f = n.stateNode;
                    n.flags & 32 && (Za(f, ""),
                    n.flags &= -33);
                    var v = ao(t);
                    Du(t, v, f);
                    break;
                case 3:
                case 4:
                    var E = n.stateNode.containerInfo
                      , j = ao(t);
                    lo(t, j, E);
                    break;
                default:
                    throw Error(r(161))
                }
            } catch (H) {
                wt(t, t.return, H)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }
    function mh(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null; ) {
                var e = t;
                mh(e),
                e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
                t = t.sibling
            }
    }
    function pn(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null; )
                rh(t, e.alternate, e),
                e = e.sibling
    }
    function xa(t) {
        for (t = t.child; t !== null; ) {
            var e = t;
            switch (e.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Bn(4, e, e.return),
                xa(e);
                break;
            case 1:
                Pe(e, e.return);
                var n = e.stateNode;
                typeof n.componentWillUnmount == "function" && ah(e, e.return, n),
                xa(e);
                break;
            case 27:
                gi(e.stateNode);
            case 26:
            case 5:
                Pe(e, e.return),
                xa(e);
                break;
            case 22:
                e.memoizedState === null && xa(e);
                break;
            case 30:
                xa(e);
                break;
            default:
                xa(e)
            }
            t = t.sibling
        }
    }
    function yn(t, e, n) {
        for (n = n && (e.subtreeFlags & 8772) !== 0,
        e = e.child; e !== null; ) {
            var l = e.alternate
              , s = t
              , o = e
              , f = o.flags;
            switch (o.tag) {
            case 0:
            case 11:
            case 15:
                yn(s, o, n),
                ri(4, o);
                break;
            case 1:
                if (yn(s, o, n),
                l = o,
                s = l.stateNode,
                typeof s.componentDidMount == "function")
                    try {
                        s.componentDidMount()
                    } catch (j) {
                        wt(l, l.return, j)
                    }
                if (l = o,
                s = l.updateQueue,
                s !== null) {
                    var v = l.stateNode;
                    try {
                        var E = s.shared.hiddenCallbacks;
                        if (E !== null)
                            for (s.shared.hiddenCallbacks = null,
                            s = 0; s < E.length; s++)
                                Zf(E[s], v)
                    } catch (j) {
                        wt(l, l.return, j)
                    }
                }
                n && f & 64 && nh(o),
                oi(o, o.return);
                break;
            case 27:
                uh(o);
            case 26:
            case 5:
                yn(s, o, n),
                n && l === null && f & 4 && lh(o),
                oi(o, o.return);
                break;
            case 12:
                yn(s, o, n);
                break;
            case 31:
                yn(s, o, n),
                n && f & 4 && fh(s, o);
                break;
            case 13:
                yn(s, o, n),
                n && f & 4 && dh(s, o);
                break;
            case 22:
                o.memoizedState === null && yn(s, o, n),
                oi(o, o.return);
                break;
            case 30:
                break;
            default:
                yn(s, o, n)
            }
            e = e.sibling
        }
    }
    function uo(t, e) {
        var n = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool),
        t = null,
        e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool),
        t !== n && (t != null && t.refCount++,
        n != null && Pl(n))
    }
    function so(t, e) {
        t = null,
        e.alternate !== null && (t = e.alternate.memoizedState.cache),
        e = e.memoizedState.cache,
        e !== t && (e.refCount++,
        t != null && Pl(t))
    }
    function Qe(t, e, n, l) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                ph(t, e, n, l),
                e = e.sibling
    }
    function ph(t, e, n, l) {
        var s = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            Qe(t, e, n, l),
            s & 2048 && ri(9, e);
            break;
        case 1:
            Qe(t, e, n, l);
            break;
        case 3:
            Qe(t, e, n, l),
            s & 2048 && (t = null,
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            e = e.memoizedState.cache,
            e !== t && (e.refCount++,
            t != null && Pl(t)));
            break;
        case 12:
            if (s & 2048) {
                Qe(t, e, n, l),
                t = e.stateNode;
                try {
                    var o = e.memoizedProps
                      , f = o.id
                      , v = o.onPostCommit;
                    typeof v == "function" && v(f, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                } catch (E) {
                    wt(e, e.return, E)
                }
            } else
                Qe(t, e, n, l);
            break;
        case 31:
            Qe(t, e, n, l);
            break;
        case 13:
            Qe(t, e, n, l);
            break;
        case 23:
            break;
        case 22:
            o = e.stateNode,
            f = e.alternate,
            e.memoizedState !== null ? o._visibility & 2 ? Qe(t, e, n, l) : ci(t, e) : o._visibility & 2 ? Qe(t, e, n, l) : (o._visibility |= 2,
            fl(t, e, n, l, (e.subtreeFlags & 10256) !== 0 || !1)),
            s & 2048 && uo(f, e);
            break;
        case 24:
            Qe(t, e, n, l),
            s & 2048 && so(e.alternate, e);
            break;
        default:
            Qe(t, e, n, l)
        }
    }
    function fl(t, e, n, l, s) {
        for (s = s && ((e.subtreeFlags & 10256) !== 0 || !1),
        e = e.child; e !== null; ) {
            var o = t
              , f = e
              , v = n
              , E = l
              , j = f.flags;
            switch (f.tag) {
            case 0:
            case 11:
            case 15:
                fl(o, f, v, E, s),
                ri(8, f);
                break;
            case 23:
                break;
            case 22:
                var H = f.stateNode;
                f.memoizedState !== null ? H._visibility & 2 ? fl(o, f, v, E, s) : ci(o, f) : (H._visibility |= 2,
                fl(o, f, v, E, s)),
                s && j & 2048 && uo(f.alternate, f);
                break;
            case 24:
                fl(o, f, v, E, s),
                s && j & 2048 && so(f.alternate, f);
                break;
            default:
                fl(o, f, v, E, s)
            }
            e = e.sibling
        }
    }
    function ci(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; ) {
                var n = t
                  , l = e
                  , s = l.flags;
                switch (l.tag) {
                case 22:
                    ci(n, l),
                    s & 2048 && uo(l.alternate, l);
                    break;
                case 24:
                    ci(n, l),
                    s & 2048 && so(l.alternate, l);
                    break;
                default:
                    ci(n, l)
                }
                e = e.sibling
            }
    }
    var fi = 8192;
    function dl(t, e, n) {
        if (t.subtreeFlags & fi)
            for (t = t.child; t !== null; )
                yh(t, e, n),
                t = t.sibling
    }
    function yh(t, e, n) {
        switch (t.tag) {
        case 26:
            dl(t, e, n),
            t.flags & fi && t.memoizedState !== null && Kg(n, Ve, t.memoizedState, t.memoizedProps);
            break;
        case 5:
            dl(t, e, n);
            break;
        case 3:
        case 4:
            var l = Ve;
            Ve = ku(t.stateNode.containerInfo),
            dl(t, e, n),
            Ve = l;
            break;
        case 22:
            t.memoizedState === null && (l = t.alternate,
            l !== null && l.memoizedState !== null ? (l = fi,
            fi = 16777216,
            dl(t, e, n),
            fi = l) : dl(t, e, n));
            break;
        default:
            dl(t, e, n)
        }
    }
    function vh(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child,
        t !== null)) {
            e.child = null;
            do
                e = t.sibling,
                t.sibling = null,
                t = e;
            while (t !== null)
        }
    }
    function di(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var l = e[n];
                    ee = l,
                    Sh(l, t)
                }
            vh(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                gh(t),
                t = t.sibling
    }
    function gh(t) {
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            di(t),
            t.flags & 2048 && Bn(9, t, t.return);
            break;
        case 3:
            di(t);
            break;
        case 12:
            di(t);
            break;
        case 22:
            var e = t.stateNode;
            t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3,
            Lu(t)) : di(t);
            break;
        default:
            di(t)
        }
    }
    function Lu(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var l = e[n];
                    ee = l,
                    Sh(l, t)
                }
            vh(t)
        }
        for (t = t.child; t !== null; ) {
            switch (e = t,
            e.tag) {
            case 0:
            case 11:
            case 15:
                Bn(8, e, e.return),
                Lu(e);
                break;
            case 22:
                n = e.stateNode,
                n._visibility & 2 && (n._visibility &= -3,
                Lu(e));
                break;
            default:
                Lu(e)
            }
            t = t.sibling
        }
    }
    function Sh(t, e) {
        for (; ee !== null; ) {
            var n = ee;
            switch (n.tag) {
            case 0:
            case 11:
            case 15:
                Bn(8, n, e);
                break;
            case 23:
            case 22:
                if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                    var l = n.memoizedState.cachePool.pool;
                    l != null && l.refCount++
                }
                break;
            case 24:
                Pl(n.memoizedState.cache)
            }
            if (l = n.child,
            l !== null)
                l.return = n,
                ee = l;
            else
                t: for (n = t; ee !== null; ) {
                    l = ee;
                    var s = l.sibling
                      , o = l.return;
                    if (oh(l),
                    l === n) {
                        ee = null;
                        break t
                    }
                    if (s !== null) {
                        s.return = o,
                        ee = s;
                        break t
                    }
                    ee = o
                }
        }
    }
    var sg = {
        getCacheForType: function(t) {
            var e = le(Kt)
              , n = e.data.get(t);
            return n === void 0 && (n = t(),
            e.data.set(t, n)),
            n
        },
        cacheSignal: function() {
            return le(Kt).controller.signal
        }
    }
      , rg = typeof WeakMap == "function" ? WeakMap : Map
      , Mt = 0
      , Dt = null
      , mt = null
      , vt = 0
      , At = 0
      , we = null
      , Hn = !1
      , hl = !1
      , ro = !1
      , vn = 0
      , Xt = 0
      , qn = 0
      , _a = 0
      , oo = 0
      , Oe = 0
      , ml = 0
      , hi = null
      , ve = null
      , co = !1
      , Uu = 0
      , bh = 0
      , Bu = 1 / 0
      , Hu = null
      , Yn = null
      , It = 0
      , Gn = null
      , pl = null
      , gn = 0
      , fo = 0
      , ho = null
      , xh = null
      , mi = 0
      , mo = null;
    function ze() {
        return (Mt & 2) !== 0 && vt !== 0 ? vt & -vt : B.T !== null ? bo() : Uc()
    }
    function _h() {
        if (Oe === 0)
            if ((vt & 536870912) === 0 || bt) {
                var t = Ki;
                Ki <<= 1,
                (Ki & 3932160) === 0 && (Ki = 262144),
                Oe = t
            } else
                Oe = 536870912;
        return t = Me.current,
        t !== null && (t.flags |= 32),
        Oe
    }
    function ge(t, e, n) {
        (t === Dt && (At === 2 || At === 9) || t.cancelPendingCommit !== null) && (yl(t, 0),
        Xn(t, vt, Oe, !1)),
        Ll(t, n),
        ((Mt & 2) === 0 || t !== Dt) && (t === Dt && ((Mt & 2) === 0 && (_a |= n),
        Xt === 4 && Xn(t, vt, Oe, !1)),
        Fe(t))
    }
    function Eh(t, e, n) {
        if ((Mt & 6) !== 0)
            throw Error(r(327));
        var l = !n && (e & 127) === 0 && (e & t.expiredLanes) === 0 || jl(t, e)
          , s = l ? fg(t, e) : yo(t, e, !0)
          , o = l;
        do {
            if (s === 0) {
                hl && !l && Xn(t, e, 0, !1);
                break
            } else {
                if (n = t.current.alternate,
                o && !og(n)) {
                    s = yo(t, e, !1),
                    o = !1;
                    continue
                }
                if (s === 2) {
                    if (o = e,
                    t.errorRecoveryDisabledLanes & o)
                        var f = 0;
                    else
                        f = t.pendingLanes & -536870913,
                        f = f !== 0 ? f : f & 536870912 ? 536870912 : 0;
                    if (f !== 0) {
                        e = f;
                        t: {
                            var v = t;
                            s = hi;
                            var E = v.current.memoizedState.isDehydrated;
                            if (E && (yl(v, f).flags |= 256),
                            f = yo(v, f, !1),
                            f !== 2) {
                                if (ro && !E) {
                                    v.errorRecoveryDisabledLanes |= o,
                                    _a |= o,
                                    s = 4;
                                    break t
                                }
                                o = ve,
                                ve = s,
                                o !== null && (ve === null ? ve = o : ve.push.apply(ve, o))
                            }
                            s = f
                        }
                        if (o = !1,
                        s !== 2)
                            continue
                    }
                }
                if (s === 1) {
                    yl(t, 0),
                    Xn(t, e, 0, !0);
                    break
                }
                t: {
                    switch (l = t,
                    o = s,
                    o) {
                    case 0:
                    case 1:
                        throw Error(r(345));
                    case 4:
                        if ((e & 4194048) !== e)
                            break;
                    case 6:
                        Xn(l, e, Oe, !Hn);
                        break t;
                    case 2:
                        ve = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(r(329))
                    }
                    if ((e & 62914560) === e && (s = Uu + 300 - ht(),
                    10 < s)) {
                        if (Xn(l, e, Oe, !Hn),
                        ki(l, 0, !0) !== 0)
                            break t;
                        gn = e,
                        l.timeoutHandle = tm(Rh.bind(null, l, n, ve, Hu, co, e, Oe, _a, ml, Hn, o, "Throttled", -0, 0), s);
                        break t
                    }
                    Rh(l, n, ve, Hu, co, e, Oe, _a, ml, Hn, o, null, -0, 0)
                }
            }
            break
        } while (!0);
        Fe(t)
    }
    function Rh(t, e, n, l, s, o, f, v, E, j, H, G, L, U) {
        if (t.timeoutHandle = -1,
        G = e.subtreeFlags,
        G & 8192 || (G & 16785408) === 16785408) {
            G = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: nn
            },
            yh(e, o, G);
            var $ = (o & 62914560) === o ? Uu - ht() : (o & 4194048) === o ? bh - ht() : 0;
            if ($ = Jg(G, $),
            $ !== null) {
                gn = o,
                t.cancelPendingCommit = $(Nh.bind(null, t, e, o, n, l, s, f, v, E, H, G, null, L, U)),
                Xn(t, o, f, !j);
                return
            }
        }
        Nh(t, e, o, n, l, s, f, v, E)
    }
    function og(t) {
        for (var e = t; ; ) {
            var n = e.tag;
            if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue,
            n !== null && (n = n.stores,
            n !== null)))
                for (var l = 0; l < n.length; l++) {
                    var s = n[l]
                      , o = s.getSnapshot;
                    s = s.value;
                    try {
                        if (!Re(o(), s))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (n = e.child,
            e.subtreeFlags & 16384 && n !== null)
                n.return = e,
                e = n;
            else {
                if (e === t)
                    break;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        return !0;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        }
        return !0
    }
    function Xn(t, e, n, l) {
        e &= ~oo,
        e &= ~_a,
        t.suspendedLanes |= e,
        t.pingedLanes &= ~e,
        l && (t.warmLanes |= e),
        l = t.expirationTimes;
        for (var s = e; 0 < s; ) {
            var o = 31 - Ee(s)
              , f = 1 << o;
            l[o] = -1,
            s &= ~f
        }
        n !== 0 && Dc(t, n, e)
    }
    function qu() {
        return (Mt & 6) === 0 ? (pi(0),
        !1) : !0
    }
    function po() {
        if (mt !== null) {
            if (At === 0)
                var t = mt.return;
            else
                t = mt,
                sn = ha = null,
                zr(t),
                ul = null,
                Il = 0,
                t = mt;
            for (; t !== null; )
                eh(t.alternate, t),
                t = t.return;
            mt = null
        }
    }
    function yl(t, e) {
        var n = t.timeoutHandle;
        n !== -1 && (t.timeoutHandle = -1,
        Og(n)),
        n = t.cancelPendingCommit,
        n !== null && (t.cancelPendingCommit = null,
        n()),
        gn = 0,
        po(),
        Dt = t,
        mt = n = ln(t.current, null),
        vt = e,
        At = 0,
        we = null,
        Hn = !1,
        hl = jl(t, e),
        ro = !1,
        ml = Oe = oo = _a = qn = Xt = 0,
        ve = hi = null,
        co = !1,
        (e & 8) !== 0 && (e |= e & 32);
        var l = t.entangledLanes;
        if (l !== 0)
            for (t = t.entanglements,
            l &= e; 0 < l; ) {
                var s = 31 - Ee(l)
                  , o = 1 << s;
                e |= t[s],
                l &= ~o
            }
        return vn = e,
        uu(),
        n
    }
    function Th(t, e) {
        ot = null,
        B.H = ii,
        e === il || e === mu ? (e = Gf(),
        At = 3) : e === gr ? (e = Gf(),
        At = 4) : At = e === Kr ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1,
        we = e,
        mt === null && (Xt = 1,
        wu(t, je(e, t.current)))
    }
    function Mh() {
        var t = Me.current;
        return t === null ? !0 : (vt & 4194048) === vt ? He === null : (vt & 62914560) === vt || (vt & 536870912) !== 0 ? t === He : !1
    }
    function Ah() {
        var t = B.H;
        return B.H = ii,
        t === null ? ii : t
    }
    function wh() {
        var t = B.A;
        return B.A = sg,
        t
    }
    function Yu() {
        Xt = 4,
        Hn || (vt & 4194048) !== vt && Me.current !== null || (hl = !0),
        (qn & 134217727) === 0 && (_a & 134217727) === 0 || Dt === null || Xn(Dt, vt, Oe, !1)
    }
    function yo(t, e, n) {
        var l = Mt;
        Mt |= 2;
        var s = Ah()
          , o = wh();
        (Dt !== t || vt !== e) && (Hu = null,
        yl(t, e)),
        e = !1;
        var f = Xt;
        t: do
            try {
                if (At !== 0 && mt !== null) {
                    var v = mt
                      , E = we;
                    switch (At) {
                    case 8:
                        po(),
                        f = 6;
                        break t;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        Me.current === null && (e = !0);
                        var j = At;
                        if (At = 0,
                        we = null,
                        vl(t, v, E, j),
                        n && hl) {
                            f = 0;
                            break t
                        }
                        break;
                    default:
                        j = At,
                        At = 0,
                        we = null,
                        vl(t, v, E, j)
                    }
                }
                cg(),
                f = Xt;
                break
            } catch (H) {
                Th(t, H)
            }
        while (!0);
        return e && t.shellSuspendCounter++,
        sn = ha = null,
        Mt = l,
        B.H = s,
        B.A = o,
        mt === null && (Dt = null,
        vt = 0,
        uu()),
        f
    }
    function cg() {
        for (; mt !== null; )
            Oh(mt)
    }
    function fg(t, e) {
        var n = Mt;
        Mt |= 2;
        var l = Ah()
          , s = wh();
        Dt !== t || vt !== e ? (Hu = null,
        Bu = ht() + 500,
        yl(t, e)) : hl = jl(t, e);
        t: do
            try {
                if (At !== 0 && mt !== null) {
                    e = mt;
                    var o = we;
                    e: switch (At) {
                    case 1:
                        At = 0,
                        we = null,
                        vl(t, e, o, 1);
                        break;
                    case 2:
                    case 9:
                        if (qf(o)) {
                            At = 0,
                            we = null,
                            zh(e);
                            break
                        }
                        e = function() {
                            At !== 2 && At !== 9 || Dt !== t || (At = 7),
                            Fe(t)
                        }
                        ,
                        o.then(e, e);
                        break t;
                    case 3:
                        At = 7;
                        break t;
                    case 4:
                        At = 5;
                        break t;
                    case 7:
                        qf(o) ? (At = 0,
                        we = null,
                        zh(e)) : (At = 0,
                        we = null,
                        vl(t, e, o, 7));
                        break;
                    case 5:
                        var f = null;
                        switch (mt.tag) {
                        case 26:
                            f = mt.memoizedState;
                        case 5:
                        case 27:
                            var v = mt;
                            if (f ? pm(f) : v.stateNode.complete) {
                                At = 0,
                                we = null;
                                var E = v.sibling;
                                if (E !== null)
                                    mt = E;
                                else {
                                    var j = v.return;
                                    j !== null ? (mt = j,
                                    Gu(j)) : mt = null
                                }
                                break e
                            }
                        }
                        At = 0,
                        we = null,
                        vl(t, e, o, 5);
                        break;
                    case 6:
                        At = 0,
                        we = null,
                        vl(t, e, o, 6);
                        break;
                    case 8:
                        po(),
                        Xt = 6;
                        break t;
                    default:
                        throw Error(r(462))
                    }
                }
                dg();
                break
            } catch (H) {
                Th(t, H)
            }
        while (!0);
        return sn = ha = null,
        B.H = l,
        B.A = s,
        Mt = n,
        mt !== null ? 0 : (Dt = null,
        vt = 0,
        uu(),
        Xt)
    }
    function dg() {
        for (; mt !== null && !zs(); )
            Oh(mt)
    }
    function Oh(t) {
        var e = $d(t.alternate, t, vn);
        t.memoizedProps = t.pendingProps,
        e === null ? Gu(t) : mt = e
    }
    function zh(t) {
        var e = t
          , n = e.alternate;
        switch (e.tag) {
        case 15:
        case 0:
            e = Jd(n, e, e.pendingProps, e.type, void 0, vt);
            break;
        case 11:
            e = Jd(n, e, e.pendingProps, e.type.render, e.ref, vt);
            break;
        case 5:
            zr(e);
        default:
            eh(n, e),
            e = mt = wf(e, vn),
            e = $d(n, e, vn)
        }
        t.memoizedProps = t.pendingProps,
        e === null ? Gu(t) : mt = e
    }
    function vl(t, e, n, l) {
        sn = ha = null,
        zr(e),
        ul = null,
        Il = 0;
        var s = e.return;
        try {
            if (tg(t, s, e, n, vt)) {
                Xt = 1,
                wu(t, je(n, t.current)),
                mt = null;
                return
            }
        } catch (o) {
            if (s !== null)
                throw mt = s,
                o;
            Xt = 1,
            wu(t, je(n, t.current)),
            mt = null;
            return
        }
        e.flags & 32768 ? (bt || l === 1 ? t = !0 : hl || (vt & 536870912) !== 0 ? t = !1 : (Hn = t = !0,
        (l === 2 || l === 9 || l === 3 || l === 6) && (l = Me.current,
        l !== null && l.tag === 13 && (l.flags |= 16384))),
        Ch(e, t)) : Gu(e)
    }
    function Gu(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                Ch(e, Hn);
                return
            }
            t = e.return;
            var n = ag(e.alternate, e, vn);
            if (n !== null) {
                mt = n;
                return
            }
            if (e = e.sibling,
            e !== null) {
                mt = e;
                return
            }
            mt = e = t
        } while (e !== null);
        Xt === 0 && (Xt = 5)
    }
    function Ch(t, e) {
        do {
            var n = lg(t.alternate, t);
            if (n !== null) {
                n.flags &= 32767,
                mt = n;
                return
            }
            if (n = t.return,
            n !== null && (n.flags |= 32768,
            n.subtreeFlags = 0,
            n.deletions = null),
            !e && (t = t.sibling,
            t !== null)) {
                mt = t;
                return
            }
            mt = t = n
        } while (t !== null);
        Xt = 6,
        mt = null
    }
    function Nh(t, e, n, l, s, o, f, v, E) {
        t.cancelPendingCommit = null;
        do
            Xu();
        while (It !== 0);
        if ((Mt & 6) !== 0)
            throw Error(r(327));
        if (e !== null) {
            if (e === t.current)
                throw Error(r(177));
            if (o = e.lanes | e.childLanes,
            o |= ar,
            Zy(t, n, o, f, v, E),
            t === Dt && (mt = Dt = null,
            vt = 0),
            pl = e,
            Gn = t,
            gn = n,
            fo = o,
            ho = s,
            xh = l,
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null,
            t.callbackPriority = 0,
            yg(Qi, function() {
                return Bh(),
                null
            })) : (t.callbackNode = null,
            t.callbackPriority = 0),
            l = (e.flags & 13878) !== 0,
            (e.subtreeFlags & 13878) !== 0 || l) {
                l = B.T,
                B.T = null,
                s = K.p,
                K.p = 2,
                f = Mt,
                Mt |= 4;
                try {
                    ig(t, e, n)
                } finally {
                    Mt = f,
                    K.p = s,
                    B.T = l
                }
            }
            It = 1,
            Dh(),
            jh(),
            Lh()
        }
    }
    function Dh() {
        if (It === 1) {
            It = 0;
            var t = Gn
              , e = pl
              , n = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || n) {
                n = B.T,
                B.T = null;
                var l = K.p;
                K.p = 2;
                var s = Mt;
                Mt |= 4;
                try {
                    hh(e, t);
                    var o = wo
                      , f = Sf(t.containerInfo)
                      , v = o.focusedElem
                      , E = o.selectionRange;
                    if (f !== v && v && v.ownerDocument && gf(v.ownerDocument.documentElement, v)) {
                        if (E !== null && Ws(v)) {
                            var j = E.start
                              , H = E.end;
                            if (H === void 0 && (H = j),
                            "selectionStart"in v)
                                v.selectionStart = j,
                                v.selectionEnd = Math.min(H, v.value.length);
                            else {
                                var G = v.ownerDocument || document
                                  , L = G && G.defaultView || window;
                                if (L.getSelection) {
                                    var U = L.getSelection()
                                      , $ = v.textContent.length
                                      , it = Math.min(E.start, $)
                                      , Nt = E.end === void 0 ? it : Math.min(E.end, $);
                                    !U.extend && it > Nt && (f = Nt,
                                    Nt = it,
                                    it = f);
                                    var z = vf(v, it)
                                      , A = vf(v, Nt);
                                    if (z && A && (U.rangeCount !== 1 || U.anchorNode !== z.node || U.anchorOffset !== z.offset || U.focusNode !== A.node || U.focusOffset !== A.offset)) {
                                        var D = G.createRange();
                                        D.setStart(z.node, z.offset),
                                        U.removeAllRanges(),
                                        it > Nt ? (U.addRange(D),
                                        U.extend(A.node, A.offset)) : (D.setEnd(A.node, A.offset),
                                        U.addRange(D))
                                    }
                                }
                            }
                        }
                        for (G = [],
                        U = v; U = U.parentNode; )
                            U.nodeType === 1 && G.push({
                                element: U,
                                left: U.scrollLeft,
                                top: U.scrollTop
                            });
                        for (typeof v.focus == "function" && v.focus(),
                        v = 0; v < G.length; v++) {
                            var q = G[v];
                            q.element.scrollLeft = q.left,
                            q.element.scrollTop = q.top
                        }
                    }
                    ts = !!Ao,
                    wo = Ao = null
                } finally {
                    Mt = s,
                    K.p = l,
                    B.T = n
                }
            }
            t.current = e,
            It = 2
        }
    }
    function jh() {
        if (It === 2) {
            It = 0;
            var t = Gn
              , e = pl
              , n = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || n) {
                n = B.T,
                B.T = null;
                var l = K.p;
                K.p = 2;
                var s = Mt;
                Mt |= 4;
                try {
                    rh(t, e.alternate, e)
                } finally {
                    Mt = s,
                    K.p = l,
                    B.T = n
                }
            }
            It = 3
        }
    }
    function Lh() {
        if (It === 4 || It === 3) {
            It = 0,
            Xi();
            var t = Gn
              , e = pl
              , n = gn
              , l = xh;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? It = 5 : (It = 0,
            pl = Gn = null,
            Uh(t, t.pendingLanes));
            var s = t.pendingLanes;
            if (s === 0 && (Yn = null),
            Ds(n),
            e = e.stateNode,
            _e && typeof _e.onCommitFiberRoot == "function")
                try {
                    _e.onCommitFiberRoot(Dl, e, void 0, (e.current.flags & 128) === 128)
                } catch {}
            if (l !== null) {
                e = B.T,
                s = K.p,
                K.p = 2,
                B.T = null;
                try {
                    for (var o = t.onRecoverableError, f = 0; f < l.length; f++) {
                        var v = l[f];
                        o(v.value, {
                            componentStack: v.stack
                        })
                    }
                } finally {
                    B.T = e,
                    K.p = s
                }
            }
            (gn & 3) !== 0 && Xu(),
            Fe(t),
            s = t.pendingLanes,
            (n & 261930) !== 0 && (s & 42) !== 0 ? t === mo ? mi++ : (mi = 0,
            mo = t) : mi = 0,
            pi(0)
        }
    }
    function Uh(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache,
        e != null && (t.pooledCache = null,
        Pl(e)))
    }
    function Xu() {
        return Dh(),
        jh(),
        Lh(),
        Bh()
    }
    function Bh() {
        if (It !== 5)
            return !1;
        var t = Gn
          , e = fo;
        fo = 0;
        var n = Ds(gn)
          , l = B.T
          , s = K.p;
        try {
            K.p = 32 > n ? 32 : n,
            B.T = null,
            n = ho,
            ho = null;
            var o = Gn
              , f = gn;
            if (It = 0,
            pl = Gn = null,
            gn = 0,
            (Mt & 6) !== 0)
                throw Error(r(331));
            var v = Mt;
            if (Mt |= 4,
            gh(o.current),
            ph(o, o.current, f, n),
            Mt = v,
            pi(0, !1),
            _e && typeof _e.onPostCommitFiberRoot == "function")
                try {
                    _e.onPostCommitFiberRoot(Dl, o)
                } catch {}
            return !0
        } finally {
            K.p = s,
            B.T = l,
            Uh(t, e)
        }
    }
    function Hh(t, e, n) {
        e = je(n, e),
        e = Zr(t.stateNode, e, 2),
        t = jn(t, e, 2),
        t !== null && (Ll(t, 2),
        Fe(t))
    }
    function wt(t, e, n) {
        if (t.tag === 3)
            Hh(t, t, n);
        else
            for (; e !== null; ) {
                if (e.tag === 3) {
                    Hh(e, t, n);
                    break
                } else if (e.tag === 1) {
                    var l = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Yn === null || !Yn.has(l))) {
                        t = je(n, t),
                        n = qd(2),
                        l = jn(e, n, 2),
                        l !== null && (Yd(n, l, e, t),
                        Ll(l, 2),
                        Fe(l));
                        break
                    }
                }
                e = e.return
            }
    }
    function vo(t, e, n) {
        var l = t.pingCache;
        if (l === null) {
            l = t.pingCache = new rg;
            var s = new Set;
            l.set(e, s)
        } else
            s = l.get(e),
            s === void 0 && (s = new Set,
            l.set(e, s));
        s.has(n) || (ro = !0,
        s.add(n),
        t = hg.bind(null, t, e, n),
        e.then(t, t))
    }
    function hg(t, e, n) {
        var l = t.pingCache;
        l !== null && l.delete(e),
        t.pingedLanes |= t.suspendedLanes & n,
        t.warmLanes &= ~n,
        Dt === t && (vt & n) === n && (Xt === 4 || Xt === 3 && (vt & 62914560) === vt && 300 > ht() - Uu ? (Mt & 2) === 0 && yl(t, 0) : oo |= n,
        ml === vt && (ml = 0)),
        Fe(t)
    }
    function qh(t, e) {
        e === 0 && (e = Nc()),
        t = ca(t, e),
        t !== null && (Ll(t, e),
        Fe(t))
    }
    function mg(t) {
        var e = t.memoizedState
          , n = 0;
        e !== null && (n = e.retryLane),
        qh(t, n)
    }
    function pg(t, e) {
        var n = 0;
        switch (t.tag) {
        case 31:
        case 13:
            var l = t.stateNode
              , s = t.memoizedState;
            s !== null && (n = s.retryLane);
            break;
        case 19:
            l = t.stateNode;
            break;
        case 22:
            l = t.stateNode._retryCache;
            break;
        default:
            throw Error(r(314))
        }
        l !== null && l.delete(e),
        qh(t, n)
    }
    function yg(t, e) {
        return Nl(t, e)
    }
    var Vu = null
      , gl = null
      , go = !1
      , Qu = !1
      , So = !1
      , Vn = 0;
    function Fe(t) {
        t !== gl && t.next === null && (gl === null ? Vu = gl = t : gl = gl.next = t),
        Qu = !0,
        go || (go = !0,
        gg())
    }
    function pi(t, e) {
        if (!So && Qu) {
            So = !0;
            do
                for (var n = !1, l = Vu; l !== null; ) {
                    if (t !== 0) {
                        var s = l.pendingLanes;
                        if (s === 0)
                            var o = 0;
                        else {
                            var f = l.suspendedLanes
                              , v = l.pingedLanes;
                            o = (1 << 31 - Ee(42 | t) + 1) - 1,
                            o &= s & ~(f & ~v),
                            o = o & 201326741 ? o & 201326741 | 1 : o ? o | 2 : 0
                        }
                        o !== 0 && (n = !0,
                        Vh(l, o))
                    } else
                        o = vt,
                        o = ki(l, l === Dt ? o : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1),
                        (o & 3) === 0 || jl(l, o) || (n = !0,
                        Vh(l, o));
                    l = l.next
                }
            while (n);
            So = !1
        }
    }
    function vg() {
        Yh()
    }
    function Yh() {
        Qu = go = !1;
        var t = 0;
        Vn !== 0 && wg() && (t = Vn);
        for (var e = ht(), n = null, l = Vu; l !== null; ) {
            var s = l.next
              , o = Gh(l, e);
            o === 0 ? (l.next = null,
            n === null ? Vu = s : n.next = s,
            s === null && (gl = n)) : (n = l,
            (t !== 0 || (o & 3) !== 0) && (Qu = !0)),
            l = s
        }
        It !== 0 && It !== 5 || pi(t),
        Vn !== 0 && (Vn = 0)
    }
    function Gh(t, e) {
        for (var n = t.suspendedLanes, l = t.pingedLanes, s = t.expirationTimes, o = t.pendingLanes & -62914561; 0 < o; ) {
            var f = 31 - Ee(o)
              , v = 1 << f
              , E = s[f];
            E === -1 ? ((v & n) === 0 || (v & l) !== 0) && (s[f] = Qy(v, e)) : E <= e && (t.expiredLanes |= v),
            o &= ~v
        }
        if (e = Dt,
        n = vt,
        n = ki(t, t === e ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        l = t.callbackNode,
        n === 0 || t === e && (At === 2 || At === 9) || t.cancelPendingCommit !== null)
            return l !== null && l !== null && Ha(l),
            t.callbackNode = null,
            t.callbackPriority = 0;
        if ((n & 3) === 0 || jl(t, n)) {
            if (e = n & -n,
            e === t.callbackPriority)
                return e;
            switch (l !== null && Ha(l),
            Ds(n)) {
            case 2:
            case 8:
                n = Vi;
                break;
            case 32:
                n = Qi;
                break;
            case 268435456:
                n = Cc;
                break;
            default:
                n = Qi
            }
            return l = Xh.bind(null, t),
            n = Nl(n, l),
            t.callbackPriority = e,
            t.callbackNode = n,
            e
        }
        return l !== null && l !== null && Ha(l),
        t.callbackPriority = 2,
        t.callbackNode = null,
        2
    }
    function Xh(t, e) {
        if (It !== 0 && It !== 5)
            return t.callbackNode = null,
            t.callbackPriority = 0,
            null;
        var n = t.callbackNode;
        if (Xu() && t.callbackNode !== n)
            return null;
        var l = vt;
        return l = ki(t, t === Dt ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1),
        l === 0 ? null : (Eh(t, l, e),
        Gh(t, ht()),
        t.callbackNode != null && t.callbackNode === n ? Xh.bind(null, t) : null)
    }
    function Vh(t, e) {
        if (Xu())
            return null;
        Eh(t, e, !0)
    }
    function gg() {
        zg(function() {
            (Mt & 6) !== 0 ? Nl(Ke, vg) : Yh()
        })
    }
    function bo() {
        if (Vn === 0) {
            var t = al;
            t === 0 && (t = Zi,
            Zi <<= 1,
            (Zi & 261888) === 0 && (Zi = 256)),
            Vn = t
        }
        return Vn
    }
    function Qh(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Wi("" + t)
    }
    function Zh(t, e) {
        var n = e.ownerDocument.createElement("input");
        return n.name = e.name,
        n.value = e.value,
        t.id && n.setAttribute("form", t.id),
        e.parentNode.insertBefore(n, e),
        t = new FormData(t),
        n.parentNode.removeChild(n),
        t
    }
    function Sg(t, e, n, l, s) {
        if (e === "submit" && n && n.stateNode === s) {
            var o = Qh((s[de] || null).action)
              , f = l.submitter;
            f && (e = (e = f[de] || null) ? Qh(e.formAction) : f.getAttribute("formAction"),
            e !== null && (o = e,
            f = null));
            var v = new nu("action","action",null,l,s);
            t.push({
                event: v,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (Vn !== 0) {
                                var E = f ? Zh(s, f) : new FormData(s);
                                qr(n, {
                                    pending: !0,
                                    data: E,
                                    method: s.method,
                                    action: o
                                }, null, E)
                            }
                        } else
                            typeof o == "function" && (v.preventDefault(),
                            E = f ? Zh(s, f) : new FormData(s),
                            qr(n, {
                                pending: !0,
                                data: E,
                                method: s.method,
                                action: o
                            }, o, E))
                    },
                    currentTarget: s
                }]
            })
        }
    }
    for (var xo = 0; xo < nr.length; xo++) {
        var _o = nr[xo]
          , bg = _o.toLowerCase()
          , xg = _o[0].toUpperCase() + _o.slice(1);
        Xe(bg, "on" + xg)
    }
    Xe(_f, "onAnimationEnd"),
    Xe(Ef, "onAnimationIteration"),
    Xe(Rf, "onAnimationStart"),
    Xe("dblclick", "onDoubleClick"),
    Xe("focusin", "onFocus"),
    Xe("focusout", "onBlur"),
    Xe(Bv, "onTransitionRun"),
    Xe(Hv, "onTransitionStart"),
    Xe(qv, "onTransitionCancel"),
    Xe(Tf, "onTransitionEnd"),
    Va("onMouseEnter", ["mouseout", "mouseover"]),
    Va("onMouseLeave", ["mouseout", "mouseover"]),
    Va("onPointerEnter", ["pointerout", "pointerover"]),
    Va("onPointerLeave", ["pointerout", "pointerover"]),
    ua("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    ua("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    ua("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    ua("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    ua("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    ua("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var yi = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , _g = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(yi));
    function Kh(t, e) {
        e = (e & 4) !== 0;
        for (var n = 0; n < t.length; n++) {
            var l = t[n]
              , s = l.event;
            l = l.listeners;
            t: {
                var o = void 0;
                if (e)
                    for (var f = l.length - 1; 0 <= f; f--) {
                        var v = l[f]
                          , E = v.instance
                          , j = v.currentTarget;
                        if (v = v.listener,
                        E !== o && s.isPropagationStopped())
                            break t;
                        o = v,
                        s.currentTarget = j;
                        try {
                            o(s)
                        } catch (H) {
                            iu(H)
                        }
                        s.currentTarget = null,
                        o = E
                    }
                else
                    for (f = 0; f < l.length; f++) {
                        if (v = l[f],
                        E = v.instance,
                        j = v.currentTarget,
                        v = v.listener,
                        E !== o && s.isPropagationStopped())
                            break t;
                        o = v,
                        s.currentTarget = j;
                        try {
                            o(s)
                        } catch (H) {
                            iu(H)
                        }
                        s.currentTarget = null,
                        o = E
                    }
            }
        }
    }
    function pt(t, e) {
        var n = e[js];
        n === void 0 && (n = e[js] = new Set);
        var l = t + "__bubble";
        n.has(l) || (Jh(e, t, 2, !1),
        n.add(l))
    }
    function Eo(t, e, n) {
        var l = 0;
        e && (l |= 4),
        Jh(n, t, l, e)
    }
    var Zu = "_reactListening" + Math.random().toString(36).slice(2);
    function Ro(t) {
        if (!t[Zu]) {
            t[Zu] = !0,
            qc.forEach(function(n) {
                n !== "selectionchange" && (_g.has(n) || Eo(n, !1, t),
                Eo(n, !0, t))
            });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[Zu] || (e[Zu] = !0,
            Eo("selectionchange", !1, e))
        }
    }
    function Jh(t, e, n, l) {
        switch (_m(e)) {
        case 2:
            var s = Fg;
            break;
        case 8:
            s = Ig;
            break;
        default:
            s = qo
        }
        n = s.bind(null, e, n, t),
        s = void 0,
        !Vs || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (s = !0),
        l ? s !== void 0 ? t.addEventListener(e, n, {
            capture: !0,
            passive: s
        }) : t.addEventListener(e, n, !0) : s !== void 0 ? t.addEventListener(e, n, {
            passive: s
        }) : t.addEventListener(e, n, !1)
    }
    function To(t, e, n, l, s) {
        var o = l;
        if ((e & 1) === 0 && (e & 2) === 0 && l !== null)
            t: for (; ; ) {
                if (l === null)
                    return;
                var f = l.tag;
                if (f === 3 || f === 4) {
                    var v = l.stateNode.containerInfo;
                    if (v === s)
                        break;
                    if (f === 4)
                        for (f = l.return; f !== null; ) {
                            var E = f.tag;
                            if ((E === 3 || E === 4) && f.stateNode.containerInfo === s)
                                return;
                            f = f.return
                        }
                    for (; v !== null; ) {
                        if (f = Ya(v),
                        f === null)
                            return;
                        if (E = f.tag,
                        E === 5 || E === 6 || E === 26 || E === 27) {
                            l = o = f;
                            continue t
                        }
                        v = v.parentNode
                    }
                }
                l = l.return
            }
        Ic(function() {
            var j = o
              , H = Gs(n)
              , G = [];
            t: {
                var L = Mf.get(t);
                if (L !== void 0) {
                    var U = nu
                      , $ = t;
                    switch (t) {
                    case "keypress":
                        if (tu(n) === 0)
                            break t;
                    case "keydown":
                    case "keyup":
                        U = pv;
                        break;
                    case "focusin":
                        $ = "focus",
                        U = Js;
                        break;
                    case "focusout":
                        $ = "blur",
                        U = Js;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        U = Js;
                        break;
                    case "click":
                        if (n.button === 2)
                            break t;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        U = tf;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        U = av;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        U = gv;
                        break;
                    case _f:
                    case Ef:
                    case Rf:
                        U = uv;
                        break;
                    case Tf:
                        U = bv;
                        break;
                    case "scroll":
                    case "scrollend":
                        U = ev;
                        break;
                    case "wheel":
                        U = _v;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        U = rv;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        U = nf;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        U = Rv
                    }
                    var it = (e & 4) !== 0
                      , Nt = !it && (t === "scroll" || t === "scrollend")
                      , z = it ? L !== null ? L + "Capture" : null : L;
                    it = [];
                    for (var A = j, D; A !== null; ) {
                        var q = A;
                        if (D = q.stateNode,
                        q = q.tag,
                        q !== 5 && q !== 26 && q !== 27 || D === null || z === null || (q = Hl(A, z),
                        q != null && it.push(vi(A, q, D))),
                        Nt)
                            break;
                        A = A.return
                    }
                    0 < it.length && (L = new U(L,$,null,n,H),
                    G.push({
                        event: L,
                        listeners: it
                    }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (L = t === "mouseover" || t === "pointerover",
                    U = t === "mouseout" || t === "pointerout",
                    L && n !== Ys && ($ = n.relatedTarget || n.fromElement) && (Ya($) || $[qa]))
                        break t;
                    if ((U || L) && (L = H.window === H ? H : (L = H.ownerDocument) ? L.defaultView || L.parentWindow : window,
                    U ? ($ = n.relatedTarget || n.toElement,
                    U = j,
                    $ = $ ? Ya($) : null,
                    $ !== null && (Nt = d($),
                    it = $.tag,
                    $ !== Nt || it !== 5 && it !== 27 && it !== 6) && ($ = null)) : (U = null,
                    $ = j),
                    U !== $)) {
                        if (it = tf,
                        q = "onMouseLeave",
                        z = "onMouseEnter",
                        A = "mouse",
                        (t === "pointerout" || t === "pointerover") && (it = nf,
                        q = "onPointerLeave",
                        z = "onPointerEnter",
                        A = "pointer"),
                        Nt = U == null ? L : Bl(U),
                        D = $ == null ? L : Bl($),
                        L = new it(q,A + "leave",U,n,H),
                        L.target = Nt,
                        L.relatedTarget = D,
                        q = null,
                        Ya(H) === j && (it = new it(z,A + "enter",$,n,H),
                        it.target = D,
                        it.relatedTarget = Nt,
                        q = it),
                        Nt = q,
                        U && $)
                            e: {
                                for (it = Eg,
                                z = U,
                                A = $,
                                D = 0,
                                q = z; q; q = it(q))
                                    D++;
                                q = 0;
                                for (var at = A; at; at = it(at))
                                    q++;
                                for (; 0 < D - q; )
                                    z = it(z),
                                    D--;
                                for (; 0 < q - D; )
                                    A = it(A),
                                    q--;
                                for (; D--; ) {
                                    if (z === A || A !== null && z === A.alternate) {
                                        it = z;
                                        break e
                                    }
                                    z = it(z),
                                    A = it(A)
                                }
                                it = null
                            }
                        else
                            it = null;
                        U !== null && kh(G, L, U, it, !1),
                        $ !== null && Nt !== null && kh(G, Nt, $, it, !0)
                    }
                }
                t: {
                    if (L = j ? Bl(j) : window,
                    U = L.nodeName && L.nodeName.toLowerCase(),
                    U === "select" || U === "input" && L.type === "file")
                        var _t = ff;
                    else if (of(L))
                        if (df)
                            _t = jv;
                        else {
                            _t = Nv;
                            var et = Cv
                        }
                    else
                        U = L.nodeName,
                        !U || U.toLowerCase() !== "input" || L.type !== "checkbox" && L.type !== "radio" ? j && qs(j.elementType) && (_t = ff) : _t = Dv;
                    if (_t && (_t = _t(t, j))) {
                        cf(G, _t, n, H);
                        break t
                    }
                    et && et(t, L, j),
                    t === "focusout" && j && L.type === "number" && j.memoizedProps.value != null && Hs(L, "number", L.value)
                }
                switch (et = j ? Bl(j) : window,
                t) {
                case "focusin":
                    (of(et) || et.contentEditable === "true") && (Pa = et,
                    $s = j,
                    Kl = null);
                    break;
                case "focusout":
                    Kl = $s = Pa = null;
                    break;
                case "mousedown":
                    tr = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    tr = !1,
                    bf(G, n, H);
                    break;
                case "selectionchange":
                    if (Uv)
                        break;
                case "keydown":
                case "keyup":
                    bf(G, n, H)
                }
                var ct;
                if (Ps)
                    t: {
                        switch (t) {
                        case "compositionstart":
                            var gt = "onCompositionStart";
                            break t;
                        case "compositionend":
                            gt = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            gt = "onCompositionUpdate";
                            break t
                        }
                        gt = void 0
                    }
                else
                    ka ? sf(t, n) && (gt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (gt = "onCompositionStart");
                gt && (af && n.locale !== "ko" && (ka || gt !== "onCompositionStart" ? gt === "onCompositionEnd" && ka && (ct = Wc()) : (An = H,
                Qs = "value"in An ? An.value : An.textContent,
                ka = !0)),
                et = Ku(j, gt),
                0 < et.length && (gt = new ef(gt,t,null,n,H),
                G.push({
                    event: gt,
                    listeners: et
                }),
                ct ? gt.data = ct : (ct = rf(n),
                ct !== null && (gt.data = ct)))),
                (ct = Mv ? Av(t, n) : wv(t, n)) && (gt = Ku(j, "onBeforeInput"),
                0 < gt.length && (et = new ef("onBeforeInput","beforeinput",null,n,H),
                G.push({
                    event: et,
                    listeners: gt
                }),
                et.data = ct)),
                Sg(G, t, j, n, H)
            }
            Kh(G, e)
        })
    }
    function vi(t, e, n) {
        return {
            instance: t,
            listener: e,
            currentTarget: n
        }
    }
    function Ku(t, e) {
        for (var n = e + "Capture", l = []; t !== null; ) {
            var s = t
              , o = s.stateNode;
            if (s = s.tag,
            s !== 5 && s !== 26 && s !== 27 || o === null || (s = Hl(t, n),
            s != null && l.unshift(vi(t, s, o)),
            s = Hl(t, e),
            s != null && l.push(vi(t, s, o))),
            t.tag === 3)
                return l;
            t = t.return
        }
        return []
    }
    function Eg(t) {
        if (t === null)
            return null;
        do
            t = t.return;
        while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }
    function kh(t, e, n, l, s) {
        for (var o = e._reactName, f = []; n !== null && n !== l; ) {
            var v = n
              , E = v.alternate
              , j = v.stateNode;
            if (v = v.tag,
            E !== null && E === l)
                break;
            v !== 5 && v !== 26 && v !== 27 || j === null || (E = j,
            s ? (j = Hl(n, o),
            j != null && f.unshift(vi(n, j, E))) : s || (j = Hl(n, o),
            j != null && f.push(vi(n, j, E)))),
            n = n.return
        }
        f.length !== 0 && t.push({
            event: e,
            listeners: f
        })
    }
    var Rg = /\r\n?/g
      , Tg = /\u0000|\uFFFD/g;
    function Ph(t) {
        return (typeof t == "string" ? t : "" + t).replace(Rg, `
`).replace(Tg, "")
    }
    function Fh(t, e) {
        return e = Ph(e),
        Ph(t) === e
    }
    function Ct(t, e, n, l, s, o) {
        switch (n) {
        case "children":
            typeof l == "string" ? e === "body" || e === "textarea" && l === "" || Za(t, l) : (typeof l == "number" || typeof l == "bigint") && e !== "body" && Za(t, "" + l);
            break;
        case "className":
            Fi(t, "class", l);
            break;
        case "tabIndex":
            Fi(t, "tabindex", l);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            Fi(t, n, l);
            break;
        case "style":
            Pc(t, l, o);
            break;
        case "data":
            if (e !== "object") {
                Fi(t, "data", l);
                break
            }
        case "src":
        case "href":
            if (l === "" && (e !== "a" || n !== "href")) {
                t.removeAttribute(n);
                break
            }
            if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                t.removeAttribute(n);
                break
            }
            l = Wi("" + l),
            t.setAttribute(n, l);
            break;
        case "action":
        case "formAction":
            if (typeof l == "function") {
                t.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof o == "function" && (n === "formAction" ? (e !== "input" && Ct(t, e, "name", s.name, s, null),
                Ct(t, e, "formEncType", s.formEncType, s, null),
                Ct(t, e, "formMethod", s.formMethod, s, null),
                Ct(t, e, "formTarget", s.formTarget, s, null)) : (Ct(t, e, "encType", s.encType, s, null),
                Ct(t, e, "method", s.method, s, null),
                Ct(t, e, "target", s.target, s, null)));
            if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                t.removeAttribute(n);
                break
            }
            l = Wi("" + l),
            t.setAttribute(n, l);
            break;
        case "onClick":
            l != null && (t.onclick = nn);
            break;
        case "onScroll":
            l != null && pt("scroll", t);
            break;
        case "onScrollEnd":
            l != null && pt("scrollend", t);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(r(61));
                if (n = l.__html,
                n != null) {
                    if (s.children != null)
                        throw Error(r(60));
                    t.innerHTML = n
                }
            }
            break;
        case "multiple":
            t.multiple = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "muted":
            t.muted = l && typeof l != "function" && typeof l != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                t.removeAttribute("xlink:href");
                break
            }
            n = Wi("" + l),
            t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, "" + l) : t.removeAttribute(n);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
            break;
        case "capture":
        case "download":
            l === !0 ? t.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, l) : t.removeAttribute(n);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(n, l) : t.removeAttribute(n);
            break;
        case "rowSpan":
        case "start":
            l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(n) : t.setAttribute(n, l);
            break;
        case "popover":
            pt("beforetoggle", t),
            pt("toggle", t),
            Pi(t, "popover", l);
            break;
        case "xlinkActuate":
            en(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
            break;
        case "xlinkArcrole":
            en(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
            break;
        case "xlinkRole":
            en(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
            break;
        case "xlinkShow":
            en(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
            break;
        case "xlinkTitle":
            en(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
            break;
        case "xlinkType":
            en(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
            break;
        case "xmlBase":
            en(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
            break;
        case "xmlLang":
            en(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
            break;
        case "xmlSpace":
            en(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
            break;
        case "is":
            Pi(t, "is", l);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = $y.get(n) || n,
            Pi(t, n, l))
        }
    }
    function Mo(t, e, n, l, s, o) {
        switch (n) {
        case "style":
            Pc(t, l, o);
            break;
        case "dangerouslySetInnerHTML":
            if (l != null) {
                if (typeof l != "object" || !("__html"in l))
                    throw Error(r(61));
                if (n = l.__html,
                n != null) {
                    if (s.children != null)
                        throw Error(r(60));
                    t.innerHTML = n
                }
            }
            break;
        case "children":
            typeof l == "string" ? Za(t, l) : (typeof l == "number" || typeof l == "bigint") && Za(t, "" + l);
            break;
        case "onScroll":
            l != null && pt("scroll", t);
            break;
        case "onScrollEnd":
            l != null && pt("scrollend", t);
            break;
        case "onClick":
            l != null && (t.onclick = nn);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!Yc.hasOwnProperty(n))
                t: {
                    if (n[0] === "o" && n[1] === "n" && (s = n.endsWith("Capture"),
                    e = n.slice(2, s ? n.length - 7 : void 0),
                    o = t[de] || null,
                    o = o != null ? o[n] : null,
                    typeof o == "function" && t.removeEventListener(e, o, s),
                    typeof l == "function")) {
                        typeof o != "function" && o !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)),
                        t.addEventListener(e, l, s);
                        break t
                    }
                    n in t ? t[n] = l : l === !0 ? t.setAttribute(n, "") : Pi(t, n, l)
                }
        }
    }
    function ue(t, e, n) {
        switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            pt("error", t),
            pt("load", t);
            var l = !1, s = !1, o;
            for (o in n)
                if (n.hasOwnProperty(o)) {
                    var f = n[o];
                    if (f != null)
                        switch (o) {
                        case "src":
                            l = !0;
                            break;
                        case "srcSet":
                            s = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(r(137, e));
                        default:
                            Ct(t, e, o, f, n, null)
                        }
                }
            s && Ct(t, e, "srcSet", n.srcSet, n, null),
            l && Ct(t, e, "src", n.src, n, null);
            return;
        case "input":
            pt("invalid", t);
            var v = o = f = s = null
              , E = null
              , j = null;
            for (l in n)
                if (n.hasOwnProperty(l)) {
                    var H = n[l];
                    if (H != null)
                        switch (l) {
                        case "name":
                            s = H;
                            break;
                        case "type":
                            f = H;
                            break;
                        case "checked":
                            E = H;
                            break;
                        case "defaultChecked":
                            j = H;
                            break;
                        case "value":
                            o = H;
                            break;
                        case "defaultValue":
                            v = H;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (H != null)
                                throw Error(r(137, e));
                            break;
                        default:
                            Ct(t, e, l, H, n, null)
                        }
                }
            Zc(t, o, v, E, j, f, s, !1);
            return;
        case "select":
            pt("invalid", t),
            l = f = o = null;
            for (s in n)
                if (n.hasOwnProperty(s) && (v = n[s],
                v != null))
                    switch (s) {
                    case "value":
                        o = v;
                        break;
                    case "defaultValue":
                        f = v;
                        break;
                    case "multiple":
                        l = v;
                    default:
                        Ct(t, e, s, v, n, null)
                    }
            e = o,
            n = f,
            t.multiple = !!l,
            e != null ? Qa(t, !!l, e, !1) : n != null && Qa(t, !!l, n, !0);
            return;
        case "textarea":
            pt("invalid", t),
            o = s = l = null;
            for (f in n)
                if (n.hasOwnProperty(f) && (v = n[f],
                v != null))
                    switch (f) {
                    case "value":
                        l = v;
                        break;
                    case "defaultValue":
                        s = v;
                        break;
                    case "children":
                        o = v;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (v != null)
                            throw Error(r(91));
                        break;
                    default:
                        Ct(t, e, f, v, n, null)
                    }
            Jc(t, l, s, o);
            return;
        case "option":
            for (E in n)
                n.hasOwnProperty(E) && (l = n[E],
                l != null) && (E === "selected" ? t.selected = l && typeof l != "function" && typeof l != "symbol" : Ct(t, e, E, l, n, null));
            return;
        case "dialog":
            pt("beforetoggle", t),
            pt("toggle", t),
            pt("cancel", t),
            pt("close", t);
            break;
        case "iframe":
        case "object":
            pt("load", t);
            break;
        case "video":
        case "audio":
            for (l = 0; l < yi.length; l++)
                pt(yi[l], t);
            break;
        case "image":
            pt("error", t),
            pt("load", t);
            break;
        case "details":
            pt("toggle", t);
            break;
        case "embed":
        case "source":
        case "link":
            pt("error", t),
            pt("load", t);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (j in n)
                if (n.hasOwnProperty(j) && (l = n[j],
                l != null))
                    switch (j) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(r(137, e));
                    default:
                        Ct(t, e, j, l, n, null)
                    }
            return;
        default:
            if (qs(e)) {
                for (H in n)
                    n.hasOwnProperty(H) && (l = n[H],
                    l !== void 0 && Mo(t, e, H, l, n, void 0));
                return
            }
        }
        for (v in n)
            n.hasOwnProperty(v) && (l = n[v],
            l != null && Ct(t, e, v, l, n, null))
    }
    function Mg(t, e, n, l) {
        switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var s = null
              , o = null
              , f = null
              , v = null
              , E = null
              , j = null
              , H = null;
            for (U in n) {
                var G = n[U];
                if (n.hasOwnProperty(U) && G != null)
                    switch (U) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        E = G;
                    default:
                        l.hasOwnProperty(U) || Ct(t, e, U, null, l, G)
                    }
            }
            for (var L in l) {
                var U = l[L];
                if (G = n[L],
                l.hasOwnProperty(L) && (U != null || G != null))
                    switch (L) {
                    case "type":
                        o = U;
                        break;
                    case "name":
                        s = U;
                        break;
                    case "checked":
                        j = U;
                        break;
                    case "defaultChecked":
                        H = U;
                        break;
                    case "value":
                        f = U;
                        break;
                    case "defaultValue":
                        v = U;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (U != null)
                            throw Error(r(137, e));
                        break;
                    default:
                        U !== G && Ct(t, e, L, U, l, G)
                    }
            }
            Bs(t, f, v, E, j, H, o, s);
            return;
        case "select":
            U = f = v = L = null;
            for (o in n)
                if (E = n[o],
                n.hasOwnProperty(o) && E != null)
                    switch (o) {
                    case "value":
                        break;
                    case "multiple":
                        U = E;
                    default:
                        l.hasOwnProperty(o) || Ct(t, e, o, null, l, E)
                    }
            for (s in l)
                if (o = l[s],
                E = n[s],
                l.hasOwnProperty(s) && (o != null || E != null))
                    switch (s) {
                    case "value":
                        L = o;
                        break;
                    case "defaultValue":
                        v = o;
                        break;
                    case "multiple":
                        f = o;
                    default:
                        o !== E && Ct(t, e, s, o, l, E)
                    }
            e = v,
            n = f,
            l = U,
            L != null ? Qa(t, !!n, L, !1) : !!l != !!n && (e != null ? Qa(t, !!n, e, !0) : Qa(t, !!n, n ? [] : "", !1));
            return;
        case "textarea":
            U = L = null;
            for (v in n)
                if (s = n[v],
                n.hasOwnProperty(v) && s != null && !l.hasOwnProperty(v))
                    switch (v) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        Ct(t, e, v, null, l, s)
                    }
            for (f in l)
                if (s = l[f],
                o = n[f],
                l.hasOwnProperty(f) && (s != null || o != null))
                    switch (f) {
                    case "value":
                        L = s;
                        break;
                    case "defaultValue":
                        U = s;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (s != null)
                            throw Error(r(91));
                        break;
                    default:
                        s !== o && Ct(t, e, f, s, l, o)
                    }
            Kc(t, L, U);
            return;
        case "option":
            for (var $ in n)
                L = n[$],
                n.hasOwnProperty($) && L != null && !l.hasOwnProperty($) && ($ === "selected" ? t.selected = !1 : Ct(t, e, $, null, l, L));
            for (E in l)
                L = l[E],
                U = n[E],
                l.hasOwnProperty(E) && L !== U && (L != null || U != null) && (E === "selected" ? t.selected = L && typeof L != "function" && typeof L != "symbol" : Ct(t, e, E, L, l, U));
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var it in n)
                L = n[it],
                n.hasOwnProperty(it) && L != null && !l.hasOwnProperty(it) && Ct(t, e, it, null, l, L);
            for (j in l)
                if (L = l[j],
                U = n[j],
                l.hasOwnProperty(j) && L !== U && (L != null || U != null))
                    switch (j) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (L != null)
                            throw Error(r(137, e));
                        break;
                    default:
                        Ct(t, e, j, L, l, U)
                    }
            return;
        default:
            if (qs(e)) {
                for (var Nt in n)
                    L = n[Nt],
                    n.hasOwnProperty(Nt) && L !== void 0 && !l.hasOwnProperty(Nt) && Mo(t, e, Nt, void 0, l, L);
                for (H in l)
                    L = l[H],
                    U = n[H],
                    !l.hasOwnProperty(H) || L === U || L === void 0 && U === void 0 || Mo(t, e, H, L, l, U);
                return
            }
        }
        for (var z in n)
            L = n[z],
            n.hasOwnProperty(z) && L != null && !l.hasOwnProperty(z) && Ct(t, e, z, null, l, L);
        for (G in l)
            L = l[G],
            U = n[G],
            !l.hasOwnProperty(G) || L === U || L == null && U == null || Ct(t, e, G, L, l, U)
    }
    function Ih(t) {
        switch (t) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function Ag() {
        if (typeof performance.getEntriesByType == "function") {
            for (var t = 0, e = 0, n = performance.getEntriesByType("resource"), l = 0; l < n.length; l++) {
                var s = n[l]
                  , o = s.transferSize
                  , f = s.initiatorType
                  , v = s.duration;
                if (o && v && Ih(f)) {
                    for (f = 0,
                    v = s.responseEnd,
                    l += 1; l < n.length; l++) {
                        var E = n[l]
                          , j = E.startTime;
                        if (j > v)
                            break;
                        var H = E.transferSize
                          , G = E.initiatorType;
                        H && Ih(G) && (E = E.responseEnd,
                        f += H * (E < v ? 1 : (v - j) / (E - j)))
                    }
                    if (--l,
                    e += 8 * (o + f) / (s.duration / 1e3),
                    t++,
                    10 < t)
                        break
                }
            }
            if (0 < t)
                return e / t / 1e6
        }
        return navigator.connection && (t = navigator.connection.downlink,
        typeof t == "number") ? t : 5
    }
    var Ao = null
      , wo = null;
    function Ju(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }
    function Wh(t) {
        switch (t) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function $h(t, e) {
        if (t === 0)
            switch (e) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return t === 1 && e === "foreignObject" ? 0 : t
    }
    function Oo(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var zo = null;
    function wg() {
        var t = window.event;
        return t && t.type === "popstate" ? t === zo ? !1 : (zo = t,
        !0) : (zo = null,
        !1)
    }
    var tm = typeof setTimeout == "function" ? setTimeout : void 0
      , Og = typeof clearTimeout == "function" ? clearTimeout : void 0
      , em = typeof Promise == "function" ? Promise : void 0
      , zg = typeof queueMicrotask == "function" ? queueMicrotask : typeof em < "u" ? function(t) {
        return em.resolve(null).then(t).catch(Cg)
    }
    : tm;
    function Cg(t) {
        setTimeout(function() {
            throw t
        })
    }
    function Qn(t) {
        return t === "head"
    }
    function nm(t, e) {
        var n = e
          , l = 0;
        do {
            var s = n.nextSibling;
            if (t.removeChild(n),
            s && s.nodeType === 8)
                if (n = s.data,
                n === "/$" || n === "/&") {
                    if (l === 0) {
                        t.removeChild(s),
                        _l(e);
                        return
                    }
                    l--
                } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
                    l++;
                else if (n === "html")
                    gi(t.ownerDocument.documentElement);
                else if (n === "head") {
                    n = t.ownerDocument.head,
                    gi(n);
                    for (var o = n.firstChild; o; ) {
                        var f = o.nextSibling
                          , v = o.nodeName;
                        o[Ul] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && o.rel.toLowerCase() === "stylesheet" || n.removeChild(o),
                        o = f
                    }
                } else
                    n === "body" && gi(t.ownerDocument.body);
            n = s
        } while (n);
        _l(e)
    }
    function am(t, e) {
        var n = t;
        t = 0;
        do {
            var l = n.nextSibling;
            if (n.nodeType === 1 ? e ? (n._stashedDisplay = n.style.display,
            n.style.display = "none") : (n.style.display = n._stashedDisplay || "",
            n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (e ? (n._stashedText = n.nodeValue,
            n.nodeValue = "") : n.nodeValue = n._stashedText || ""),
            l && l.nodeType === 8)
                if (n = l.data,
                n === "/$") {
                    if (t === 0)
                        break;
                    t--
                } else
                    n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || t++;
            n = l
        } while (n)
    }
    function Co(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
            var n = e;
            switch (e = e.nextSibling,
            n.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Co(n),
                Ls(n);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (n.rel.toLowerCase() === "stylesheet")
                    continue
            }
            t.removeChild(n)
        }
    }
    function Ng(t, e, n, l) {
        for (; t.nodeType === 1; ) {
            var s = n;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden"))
                    break
            } else if (l) {
                if (!t[Ul])
                    switch (e) {
                    case "meta":
                        if (!t.hasAttribute("itemprop"))
                            break;
                        return t;
                    case "link":
                        if (o = t.getAttribute("rel"),
                        o === "stylesheet" && t.hasAttribute("data-precedence"))
                            break;
                        if (o !== s.rel || t.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || t.getAttribute("title") !== (s.title == null ? null : s.title))
                            break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence"))
                            break;
                        return t;
                    case "script":
                        if (o = t.getAttribute("src"),
                        (o !== (s.src == null ? null : s.src) || t.getAttribute("type") !== (s.type == null ? null : s.type) || t.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && o && t.hasAttribute("async") && !t.hasAttribute("itemprop"))
                            break;
                        return t;
                    default:
                        return t
                    }
            } else if (e === "input" && t.type === "hidden") {
                var o = s.name == null ? null : "" + s.name;
                if (s.type === "hidden" && t.getAttribute("name") === o)
                    return t
            } else
                return t;
            if (t = qe(t.nextSibling),
            t === null)
                break
        }
        return null
    }
    function Dg(t, e, n) {
        if (e === "")
            return null;
        for (; t.nodeType !== 3; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = qe(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function lm(t, e) {
        for (; t.nodeType !== 8; )
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = qe(t.nextSibling),
            t === null))
                return null;
        return t
    }
    function No(t) {
        return t.data === "$?" || t.data === "$~"
    }
    function Do(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }
    function jg(t, e) {
        var n = t.ownerDocument;
        if (t.data === "$~")
            t._reactRetry = e;
        else if (t.data !== "$?" || n.readyState !== "loading")
            e();
        else {
            var l = function() {
                e(),
                n.removeEventListener("DOMContentLoaded", l)
            };
            n.addEventListener("DOMContentLoaded", l),
            t._reactRetry = l
        }
    }
    function qe(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3)
                break;
            if (e === 8) {
                if (e = t.data,
                e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F")
                    break;
                if (e === "/$" || e === "/&")
                    return null
            }
        }
        return t
    }
    var jo = null;
    function im(t) {
        t = t.nextSibling;
        for (var e = 0; t; ) {
            if (t.nodeType === 8) {
                var n = t.data;
                if (n === "/$" || n === "/&") {
                    if (e === 0)
                        return qe(t.nextSibling);
                    e--
                } else
                    n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || e++
            }
            t = t.nextSibling
        }
        return null
    }
    function um(t) {
        t = t.previousSibling;
        for (var e = 0; t; ) {
            if (t.nodeType === 8) {
                var n = t.data;
                if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
                    if (e === 0)
                        return t;
                    e--
                } else
                    n !== "/$" && n !== "/&" || e++
            }
            t = t.previousSibling
        }
        return null
    }
    function sm(t, e, n) {
        switch (e = Ju(n),
        t) {
        case "html":
            if (t = e.documentElement,
            !t)
                throw Error(r(452));
            return t;
        case "head":
            if (t = e.head,
            !t)
                throw Error(r(453));
            return t;
        case "body":
            if (t = e.body,
            !t)
                throw Error(r(454));
            return t;
        default:
            throw Error(r(451))
        }
    }
    function gi(t) {
        for (var e = t.attributes; e.length; )
            t.removeAttributeNode(e[0]);
        Ls(t)
    }
    var Ye = new Map
      , rm = new Set;
    function ku(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var Sn = K.d;
    K.d = {
        f: Lg,
        r: Ug,
        D: Bg,
        C: Hg,
        L: qg,
        m: Yg,
        X: Xg,
        S: Gg,
        M: Vg
    };
    function Lg() {
        var t = Sn.f()
          , e = qu();
        return t || e
    }
    function Ug(t) {
        var e = Ga(t);
        e !== null && e.tag === 5 && e.type === "form" ? Td(e) : Sn.r(t)
    }
    var Sl = typeof document > "u" ? null : document;
    function om(t, e, n) {
        var l = Sl;
        if (l && typeof e == "string" && e) {
            var s = Ne(e);
            s = 'link[rel="' + t + '"][href="' + s + '"]',
            typeof n == "string" && (s += '[crossorigin="' + n + '"]'),
            rm.has(s) || (rm.add(s),
            t = {
                rel: t,
                crossOrigin: n,
                href: e
            },
            l.querySelector(s) === null && (e = l.createElement("link"),
            ue(e, "link", t),
            te(e),
            l.head.appendChild(e)))
        }
    }
    function Bg(t) {
        Sn.D(t),
        om("dns-prefetch", t, null)
    }
    function Hg(t, e) {
        Sn.C(t, e),
        om("preconnect", t, e)
    }
    function qg(t, e, n) {
        Sn.L(t, e, n);
        var l = Sl;
        if (l && t && e) {
            var s = 'link[rel="preload"][as="' + Ne(e) + '"]';
            e === "image" && n && n.imageSrcSet ? (s += '[imagesrcset="' + Ne(n.imageSrcSet) + '"]',
            typeof n.imageSizes == "string" && (s += '[imagesizes="' + Ne(n.imageSizes) + '"]')) : s += '[href="' + Ne(t) + '"]';
            var o = s;
            switch (e) {
            case "style":
                o = bl(t);
                break;
            case "script":
                o = xl(t)
            }
            Ye.has(o) || (t = g({
                rel: "preload",
                href: e === "image" && n && n.imageSrcSet ? void 0 : t,
                as: e
            }, n),
            Ye.set(o, t),
            l.querySelector(s) !== null || e === "style" && l.querySelector(Si(o)) || e === "script" && l.querySelector(bi(o)) || (e = l.createElement("link"),
            ue(e, "link", t),
            te(e),
            l.head.appendChild(e)))
        }
    }
    function Yg(t, e) {
        Sn.m(t, e);
        var n = Sl;
        if (n && t) {
            var l = e && typeof e.as == "string" ? e.as : "script"
              , s = 'link[rel="modulepreload"][as="' + Ne(l) + '"][href="' + Ne(t) + '"]'
              , o = s;
            switch (l) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                o = xl(t)
            }
            if (!Ye.has(o) && (t = g({
                rel: "modulepreload",
                href: t
            }, e),
            Ye.set(o, t),
            n.querySelector(s) === null)) {
                switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (n.querySelector(bi(o)))
                        return
                }
                l = n.createElement("link"),
                ue(l, "link", t),
                te(l),
                n.head.appendChild(l)
            }
        }
    }
    function Gg(t, e, n) {
        Sn.S(t, e, n);
        var l = Sl;
        if (l && t) {
            var s = Xa(l).hoistableStyles
              , o = bl(t);
            e = e || "default";
            var f = s.get(o);
            if (!f) {
                var v = {
                    loading: 0,
                    preload: null
                };
                if (f = l.querySelector(Si(o)))
                    v.loading = 5;
                else {
                    t = g({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, n),
                    (n = Ye.get(o)) && Lo(t, n);
                    var E = f = l.createElement("link");
                    te(E),
                    ue(E, "link", t),
                    E._p = new Promise(function(j, H) {
                        E.onload = j,
                        E.onerror = H
                    }
                    ),
                    E.addEventListener("load", function() {
                        v.loading |= 1
                    }),
                    E.addEventListener("error", function() {
                        v.loading |= 2
                    }),
                    v.loading |= 4,
                    Pu(f, e, l)
                }
                f = {
                    type: "stylesheet",
                    instance: f,
                    count: 1,
                    state: v
                },
                s.set(o, f)
            }
        }
    }
    function Xg(t, e) {
        Sn.X(t, e);
        var n = Sl;
        if (n && t) {
            var l = Xa(n).hoistableScripts
              , s = xl(t)
              , o = l.get(s);
            o || (o = n.querySelector(bi(s)),
            o || (t = g({
                src: t,
                async: !0
            }, e),
            (e = Ye.get(s)) && Uo(t, e),
            o = n.createElement("script"),
            te(o),
            ue(o, "link", t),
            n.head.appendChild(o)),
            o = {
                type: "script",
                instance: o,
                count: 1,
                state: null
            },
            l.set(s, o))
        }
    }
    function Vg(t, e) {
        Sn.M(t, e);
        var n = Sl;
        if (n && t) {
            var l = Xa(n).hoistableScripts
              , s = xl(t)
              , o = l.get(s);
            o || (o = n.querySelector(bi(s)),
            o || (t = g({
                src: t,
                async: !0,
                type: "module"
            }, e),
            (e = Ye.get(s)) && Uo(t, e),
            o = n.createElement("script"),
            te(o),
            ue(o, "link", t),
            n.head.appendChild(o)),
            o = {
                type: "script",
                instance: o,
                count: 1,
                state: null
            },
            l.set(s, o))
        }
    }
    function cm(t, e, n, l) {
        var s = (s = ft.current) ? ku(s) : null;
        if (!s)
            throw Error(r(446));
        switch (t) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof n.precedence == "string" && typeof n.href == "string" ? (e = bl(n.href),
            n = Xa(s).hoistableStyles,
            l = n.get(e),
            l || (l = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            n.set(e, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                t = bl(n.href);
                var o = Xa(s).hoistableStyles
                  , f = o.get(t);
                if (f || (s = s.ownerDocument || s,
                f = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                o.set(t, f),
                (o = s.querySelector(Si(t))) && !o._p && (f.instance = o,
                f.state.loading = 5),
                Ye.has(t) || (n = {
                    rel: "preload",
                    as: "style",
                    href: n.href,
                    crossOrigin: n.crossOrigin,
                    integrity: n.integrity,
                    media: n.media,
                    hrefLang: n.hrefLang,
                    referrerPolicy: n.referrerPolicy
                },
                Ye.set(t, n),
                o || Qg(s, t, n, f.state))),
                e && l === null)
                    throw Error(r(528, ""));
                return f
            }
            if (e && l !== null)
                throw Error(r(529, ""));
            return null;
        case "script":
            return e = n.async,
            n = n.src,
            typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = xl(n),
            n = Xa(s).hoistableScripts,
            l = n.get(e),
            l || (l = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            n.set(e, l)),
            l) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(r(444, t))
        }
    }
    function bl(t) {
        return 'href="' + Ne(t) + '"'
    }
    function Si(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }
    function fm(t) {
        return g({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }
    function Qg(t, e, n, l) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? l.loading = 1 : (e = t.createElement("link"),
        l.preload = e,
        e.addEventListener("load", function() {
            return l.loading |= 1
        }),
        e.addEventListener("error", function() {
            return l.loading |= 2
        }),
        ue(e, "link", n),
        te(e),
        t.head.appendChild(e))
    }
    function xl(t) {
        return '[src="' + Ne(t) + '"]'
    }
    function bi(t) {
        return "script[async]" + t
    }
    function dm(t, e, n) {
        if (e.count++,
        e.instance === null)
            switch (e.type) {
            case "style":
                var l = t.querySelector('style[data-href~="' + Ne(n.href) + '"]');
                if (l)
                    return e.instance = l,
                    te(l),
                    l;
                var s = g({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return l = (t.ownerDocument || t).createElement("style"),
                te(l),
                ue(l, "style", s),
                Pu(l, n.precedence, t),
                e.instance = l;
            case "stylesheet":
                s = bl(n.href);
                var o = t.querySelector(Si(s));
                if (o)
                    return e.state.loading |= 4,
                    e.instance = o,
                    te(o),
                    o;
                l = fm(n),
                (s = Ye.get(s)) && Lo(l, s),
                o = (t.ownerDocument || t).createElement("link"),
                te(o);
                var f = o;
                return f._p = new Promise(function(v, E) {
                    f.onload = v,
                    f.onerror = E
                }
                ),
                ue(o, "link", l),
                e.state.loading |= 4,
                Pu(o, n.precedence, t),
                e.instance = o;
            case "script":
                return o = xl(n.src),
                (s = t.querySelector(bi(o))) ? (e.instance = s,
                te(s),
                s) : (l = n,
                (s = Ye.get(o)) && (l = g({}, n),
                Uo(l, s)),
                t = t.ownerDocument || t,
                s = t.createElement("script"),
                te(s),
                ue(s, "link", l),
                t.head.appendChild(s),
                e.instance = s);
            case "void":
                return null;
            default:
                throw Error(r(443, e.type))
            }
        else
            e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance,
            e.state.loading |= 4,
            Pu(l, n.precedence, t));
        return e.instance
    }
    function Pu(t, e, n) {
        for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), s = l.length ? l[l.length - 1] : null, o = s, f = 0; f < l.length; f++) {
            var v = l[f];
            if (v.dataset.precedence === e)
                o = v;
            else if (o !== s)
                break
        }
        o ? o.parentNode.insertBefore(t, o.nextSibling) : (e = n.nodeType === 9 ? n.head : n,
        e.insertBefore(t, e.firstChild))
    }
    function Lo(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.title == null && (t.title = e.title)
    }
    function Uo(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
        t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
        t.integrity == null && (t.integrity = e.integrity)
    }
    var Fu = null;
    function hm(t, e, n) {
        if (Fu === null) {
            var l = new Map
              , s = Fu = new Map;
            s.set(n, l)
        } else
            s = Fu,
            l = s.get(n),
            l || (l = new Map,
            s.set(n, l));
        if (l.has(t))
            return l;
        for (l.set(t, null),
        n = n.getElementsByTagName(t),
        s = 0; s < n.length; s++) {
            var o = n[s];
            if (!(o[Ul] || o[ne] || t === "link" && o.getAttribute("rel") === "stylesheet") && o.namespaceURI !== "http://www.w3.org/2000/svg") {
                var f = o.getAttribute(e) || "";
                f = t + f;
                var v = l.get(f);
                v ? v.push(o) : l.set(f, [o])
            }
        }
        return l
    }
    function mm(t, e, n) {
        t = t.ownerDocument || t,
        t.head.insertBefore(n, e === "title" ? t.querySelector("head > title") : null)
    }
    function Zg(t, e, n) {
        if (n === 1 || e.itemProp != null)
            return !1;
        switch (t) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "")
                break;
            return !0;
        case "link":
            if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError)
                break;
            return e.rel === "stylesheet" ? (t = e.disabled,
            typeof e.precedence == "string" && t == null) : !0;
        case "script":
            if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string")
                return !0
        }
        return !1
    }
    function pm(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    function Kg(t, e, n, l) {
        if (n.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var s = bl(l.href)
                  , o = e.querySelector(Si(s));
                if (o) {
                    e = o._p,
                    e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++,
                    t = Iu.bind(t),
                    e.then(t, t)),
                    n.state.loading |= 4,
                    n.instance = o,
                    te(o);
                    return
                }
                o = e.ownerDocument || e,
                l = fm(l),
                (s = Ye.get(s)) && Lo(l, s),
                o = o.createElement("link"),
                te(o);
                var f = o;
                f._p = new Promise(function(v, E) {
                    f.onload = v,
                    f.onerror = E
                }
                ),
                ue(o, "link", l),
                n.instance = o
            }
            t.stylesheets === null && (t.stylesheets = new Map),
            t.stylesheets.set(n, e),
            (e = n.state.preload) && (n.state.loading & 3) === 0 && (t.count++,
            n = Iu.bind(t),
            e.addEventListener("load", n),
            e.addEventListener("error", n))
        }
    }
    var Bo = 0;
    function Jg(t, e) {
        return t.stylesheets && t.count === 0 && $u(t, t.stylesheets),
        0 < t.count || 0 < t.imgCount ? function(n) {
            var l = setTimeout(function() {
                if (t.stylesheets && $u(t, t.stylesheets),
                t.unsuspend) {
                    var o = t.unsuspend;
                    t.unsuspend = null,
                    o()
                }
            }, 6e4 + e);
            0 < t.imgBytes && Bo === 0 && (Bo = 62500 * Ag());
            var s = setTimeout(function() {
                if (t.waitingForImages = !1,
                t.count === 0 && (t.stylesheets && $u(t, t.stylesheets),
                t.unsuspend)) {
                    var o = t.unsuspend;
                    t.unsuspend = null,
                    o()
                }
            }, (t.imgBytes > Bo ? 50 : 800) + e);
            return t.unsuspend = n,
            function() {
                t.unsuspend = null,
                clearTimeout(l),
                clearTimeout(s)
            }
        }
        : null
    }
    function Iu() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                $u(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null,
                t()
            }
        }
    }
    var Wu = null;
    function $u(t, e) {
        t.stylesheets = null,
        t.unsuspend !== null && (t.count++,
        Wu = new Map,
        e.forEach(kg, t),
        Wu = null,
        Iu.call(t))
    }
    function kg(t, e) {
        if (!(e.state.loading & 4)) {
            var n = Wu.get(t);
            if (n)
                var l = n.get(null);
            else {
                n = new Map,
                Wu.set(t, n);
                for (var s = t.querySelectorAll("link[data-precedence],style[data-precedence]"), o = 0; o < s.length; o++) {
                    var f = s[o];
                    (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") && (n.set(f.dataset.precedence, f),
                    l = f)
                }
                l && n.set(null, l)
            }
            s = e.instance,
            f = s.getAttribute("data-precedence"),
            o = n.get(f) || l,
            o === l && n.set(null, s),
            n.set(f, s),
            this.count++,
            l = Iu.bind(this),
            s.addEventListener("load", l),
            s.addEventListener("error", l),
            o ? o.parentNode.insertBefore(s, o.nextSibling) : (t = t.nodeType === 9 ? t.head : t,
            t.insertBefore(s, t.firstChild)),
            e.state.loading |= 4
        }
    }
    var xi = {
        $$typeof: V,
        Provider: null,
        Consumer: null,
        _currentValue: lt,
        _currentValue2: lt,
        _threadCount: 0
    };
    function Pg(t, e, n, l, s, o, f, v, E) {
        this.tag = 1,
        this.containerInfo = t,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = Cs(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Cs(0),
        this.hiddenUpdates = Cs(null),
        this.identifierPrefix = l,
        this.onUncaughtError = s,
        this.onCaughtError = o,
        this.onRecoverableError = f,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = E,
        this.incompleteTransitions = new Map
    }
    function ym(t, e, n, l, s, o, f, v, E, j, H, G) {
        return t = new Pg(t,e,n,f,E,j,H,G,v),
        e = 1,
        o === !0 && (e |= 24),
        o = Te(3, null, null, e),
        t.current = o,
        o.stateNode = t,
        e = pr(),
        e.refCount++,
        t.pooledCache = e,
        e.refCount++,
        o.memoizedState = {
            element: l,
            isDehydrated: n,
            cache: e
        },
        Sr(o),
        t
    }
    function vm(t) {
        return t ? (t = Wa,
        t) : Wa
    }
    function gm(t, e, n, l, s, o) {
        s = vm(s),
        l.context === null ? l.context = s : l.pendingContext = s,
        l = Dn(e),
        l.payload = {
            element: n
        },
        o = o === void 0 ? null : o,
        o !== null && (l.callback = o),
        n = jn(t, l, e),
        n !== null && (ge(n, t, e),
        $l(n, t, e))
    }
    function Sm(t, e) {
        if (t = t.memoizedState,
        t !== null && t.dehydrated !== null) {
            var n = t.retryLane;
            t.retryLane = n !== 0 && n < e ? n : e
        }
    }
    function Ho(t, e) {
        Sm(t, e),
        (t = t.alternate) && Sm(t, e)
    }
    function bm(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = ca(t, 67108864);
            e !== null && ge(e, t, 67108864),
            Ho(t, 67108864)
        }
    }
    function xm(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = ze();
            e = Ns(e);
            var n = ca(t, e);
            n !== null && ge(n, t, e),
            Ho(t, e)
        }
    }
    var ts = !0;
    function Fg(t, e, n, l) {
        var s = B.T;
        B.T = null;
        var o = K.p;
        try {
            K.p = 2,
            qo(t, e, n, l)
        } finally {
            K.p = o,
            B.T = s
        }
    }
    function Ig(t, e, n, l) {
        var s = B.T;
        B.T = null;
        var o = K.p;
        try {
            K.p = 8,
            qo(t, e, n, l)
        } finally {
            K.p = o,
            B.T = s
        }
    }
    function qo(t, e, n, l) {
        if (ts) {
            var s = Yo(l);
            if (s === null)
                To(t, e, l, es, n),
                Em(t, l);
            else if ($g(s, t, e, n, l))
                l.stopPropagation();
            else if (Em(t, l),
            e & 4 && -1 < Wg.indexOf(t)) {
                for (; s !== null; ) {
                    var o = Ga(s);
                    if (o !== null)
                        switch (o.tag) {
                        case 3:
                            if (o = o.stateNode,
                            o.current.memoizedState.isDehydrated) {
                                var f = ia(o.pendingLanes);
                                if (f !== 0) {
                                    var v = o;
                                    for (v.pendingLanes |= 2,
                                    v.entangledLanes |= 2; f; ) {
                                        var E = 1 << 31 - Ee(f);
                                        v.entanglements[1] |= E,
                                        f &= ~E
                                    }
                                    Fe(o),
                                    (Mt & 6) === 0 && (Bu = ht() + 500,
                                    pi(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            v = ca(o, 2),
                            v !== null && ge(v, o, 2),
                            qu(),
                            Ho(o, 2)
                        }
                    if (o = Yo(l),
                    o === null && To(t, e, l, es, n),
                    o === s)
                        break;
                    s = o
                }
                s !== null && l.stopPropagation()
            } else
                To(t, e, l, null, n)
        }
    }
    function Yo(t) {
        return t = Gs(t),
        Go(t)
    }
    var es = null;
    function Go(t) {
        if (es = null,
        t = Ya(t),
        t !== null) {
            var e = d(t);
            if (e === null)
                t = null;
            else {
                var n = e.tag;
                if (n === 13) {
                    if (t = h(e),
                    t !== null)
                        return t;
                    t = null
                } else if (n === 31) {
                    if (t = p(e),
                    t !== null)
                        return t;
                    t = null
                } else if (n === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated)
                        return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else
                    e !== t && (t = null)
            }
        }
        return es = t,
        null
    }
    function _m(t) {
        switch (t) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch (re()) {
            case Ke:
                return 2;
            case Vi:
                return 8;
            case Qi:
            case Hy:
                return 32;
            case Cc:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var Xo = !1
      , Zn = null
      , Kn = null
      , Jn = null
      , _i = new Map
      , Ei = new Map
      , kn = []
      , Wg = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function Em(t, e) {
        switch (t) {
        case "focusin":
        case "focusout":
            Zn = null;
            break;
        case "dragenter":
        case "dragleave":
            Kn = null;
            break;
        case "mouseover":
        case "mouseout":
            Jn = null;
            break;
        case "pointerover":
        case "pointerout":
            _i.delete(e.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Ei.delete(e.pointerId)
        }
    }
    function Ri(t, e, n, l, s, o) {
        return t === null || t.nativeEvent !== o ? (t = {
            blockedOn: e,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: o,
            targetContainers: [s]
        },
        e !== null && (e = Ga(e),
        e !== null && bm(e)),
        t) : (t.eventSystemFlags |= l,
        e = t.targetContainers,
        s !== null && e.indexOf(s) === -1 && e.push(s),
        t)
    }
    function $g(t, e, n, l, s) {
        switch (e) {
        case "focusin":
            return Zn = Ri(Zn, t, e, n, l, s),
            !0;
        case "dragenter":
            return Kn = Ri(Kn, t, e, n, l, s),
            !0;
        case "mouseover":
            return Jn = Ri(Jn, t, e, n, l, s),
            !0;
        case "pointerover":
            var o = s.pointerId;
            return _i.set(o, Ri(_i.get(o) || null, t, e, n, l, s)),
            !0;
        case "gotpointercapture":
            return o = s.pointerId,
            Ei.set(o, Ri(Ei.get(o) || null, t, e, n, l, s)),
            !0
        }
        return !1
    }
    function Rm(t) {
        var e = Ya(t.target);
        if (e !== null) {
            var n = d(e);
            if (n !== null) {
                if (e = n.tag,
                e === 13) {
                    if (e = h(n),
                    e !== null) {
                        t.blockedOn = e,
                        Bc(t.priority, function() {
                            xm(n)
                        });
                        return
                    }
                } else if (e === 31) {
                    if (e = p(n),
                    e !== null) {
                        t.blockedOn = e,
                        Bc(t.priority, function() {
                            xm(n)
                        });
                        return
                    }
                } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }
    function ns(t) {
        if (t.blockedOn !== null)
            return !1;
        for (var e = t.targetContainers; 0 < e.length; ) {
            var n = Yo(t.nativeEvent);
            if (n === null) {
                n = t.nativeEvent;
                var l = new n.constructor(n.type,n);
                Ys = l,
                n.target.dispatchEvent(l),
                Ys = null
            } else
                return e = Ga(n),
                e !== null && bm(e),
                t.blockedOn = n,
                !1;
            e.shift()
        }
        return !0
    }
    function Tm(t, e, n) {
        ns(t) && n.delete(e)
    }
    function t0() {
        Xo = !1,
        Zn !== null && ns(Zn) && (Zn = null),
        Kn !== null && ns(Kn) && (Kn = null),
        Jn !== null && ns(Jn) && (Jn = null),
        _i.forEach(Tm),
        Ei.forEach(Tm)
    }
    function as(t, e) {
        t.blockedOn === e && (t.blockedOn = null,
        Xo || (Xo = !0,
        a.unstable_scheduleCallback(a.unstable_NormalPriority, t0)))
    }
    var ls = null;
    function Mm(t) {
        ls !== t && (ls = t,
        a.unstable_scheduleCallback(a.unstable_NormalPriority, function() {
            ls === t && (ls = null);
            for (var e = 0; e < t.length; e += 3) {
                var n = t[e]
                  , l = t[e + 1]
                  , s = t[e + 2];
                if (typeof l != "function") {
                    if (Go(l || n) === null)
                        continue;
                    break
                }
                var o = Ga(n);
                o !== null && (t.splice(e, 3),
                e -= 3,
                qr(o, {
                    pending: !0,
                    data: s,
                    method: n.method,
                    action: l
                }, l, s))
            }
        }))
    }
    function _l(t) {
        function e(E) {
            return as(E, t)
        }
        Zn !== null && as(Zn, t),
        Kn !== null && as(Kn, t),
        Jn !== null && as(Jn, t),
        _i.forEach(e),
        Ei.forEach(e);
        for (var n = 0; n < kn.length; n++) {
            var l = kn[n];
            l.blockedOn === t && (l.blockedOn = null)
        }
        for (; 0 < kn.length && (n = kn[0],
        n.blockedOn === null); )
            Rm(n),
            n.blockedOn === null && kn.shift();
        if (n = (t.ownerDocument || t).$$reactFormReplay,
        n != null)
            for (l = 0; l < n.length; l += 3) {
                var s = n[l]
                  , o = n[l + 1]
                  , f = s[de] || null;
                if (typeof o == "function")
                    f || Mm(n);
                else if (f) {
                    var v = null;
                    if (o && o.hasAttribute("formAction")) {
                        if (s = o,
                        f = o[de] || null)
                            v = f.formAction;
                        else if (Go(s) !== null)
                            continue
                    } else
                        v = f.action;
                    typeof v == "function" ? n[l + 1] = v : (n.splice(l, 3),
                    l -= 3),
                    Mm(n)
                }
            }
    }
    function Am() {
        function t(o) {
            o.canIntercept && o.info === "react-transition" && o.intercept({
                handler: function() {
                    return new Promise(function(f) {
                        return s = f
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function e() {
            s !== null && (s(),
            s = null),
            l || setTimeout(n, 20)
        }
        function n() {
            if (!l && !navigation.transition) {
                var o = navigation.currentEntry;
                o && o.url != null && navigation.navigate(o.url, {
                    state: o.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var l = !1
              , s = null;
            return navigation.addEventListener("navigate", t),
            navigation.addEventListener("navigatesuccess", e),
            navigation.addEventListener("navigateerror", e),
            setTimeout(n, 100),
            function() {
                l = !0,
                navigation.removeEventListener("navigate", t),
                navigation.removeEventListener("navigatesuccess", e),
                navigation.removeEventListener("navigateerror", e),
                s !== null && (s(),
                s = null)
            }
        }
    }
    function Vo(t) {
        this._internalRoot = t
    }
    is.prototype.render = Vo.prototype.render = function(t) {
        var e = this._internalRoot;
        if (e === null)
            throw Error(r(409));
        var n = e.current
          , l = ze();
        gm(n, l, t, e, null, null)
    }
    ,
    is.prototype.unmount = Vo.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            gm(t.current, 2, null, t, null, null),
            qu(),
            e[qa] = null
        }
    }
    ;
    function is(t) {
        this._internalRoot = t
    }
    is.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var e = Uc();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var n = 0; n < kn.length && e !== 0 && e < kn[n].priority; n++)
                ;
            kn.splice(n, 0, t),
            n === 0 && Rm(t)
        }
    }
    ;
    var wm = i.version;
    if (wm !== "19.2.4")
        throw Error(r(527, wm, "19.2.4"));
    K.findDOMNode = function(t) {
        var e = t._reactInternals;
        if (e === void 0)
            throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","),
            Error(r(268, t)));
        return t = m(e),
        t = t !== null ? S(t) : null,
        t = t === null ? null : t.stateNode,
        t
    }
    ;
    var e0 = {
        bundleType: 0,
        version: "19.2.4",
        rendererPackageName: "react-dom",
        currentDispatcherRef: B,
        reconcilerVersion: "19.2.4"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var us = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!us.isDisabled && us.supportsFiber)
            try {
                Dl = us.inject(e0),
                _e = us
            } catch {}
    }
    return Mi.createRoot = function(t, e) {
        if (!c(t))
            throw Error(r(299));
        var n = !1
          , l = ""
          , s = Ld
          , o = Ud
          , f = Bd;
        return e != null && (e.unstable_strictMode === !0 && (n = !0),
        e.identifierPrefix !== void 0 && (l = e.identifierPrefix),
        e.onUncaughtError !== void 0 && (s = e.onUncaughtError),
        e.onCaughtError !== void 0 && (o = e.onCaughtError),
        e.onRecoverableError !== void 0 && (f = e.onRecoverableError)),
        e = ym(t, 1, !1, null, null, n, l, null, s, o, f, Am),
        t[qa] = e.current,
        Ro(t),
        new Vo(e)
    }
    ,
    Mi.hydrateRoot = function(t, e, n) {
        if (!c(t))
            throw Error(r(299));
        var l = !1
          , s = ""
          , o = Ld
          , f = Ud
          , v = Bd
          , E = null;
        return n != null && (n.unstable_strictMode === !0 && (l = !0),
        n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
        n.onUncaughtError !== void 0 && (o = n.onUncaughtError),
        n.onCaughtError !== void 0 && (f = n.onCaughtError),
        n.onRecoverableError !== void 0 && (v = n.onRecoverableError),
        n.formState !== void 0 && (E = n.formState)),
        e = ym(t, 1, !0, e, n ?? null, l, s, E, o, f, v, Am),
        e.context = vm(null),
        n = e.current,
        l = ze(),
        l = Ns(l),
        s = Dn(l),
        s.callback = null,
        jn(n, s, l),
        n = l,
        e.current.lanes = n,
        Ll(e, n),
        Fe(e),
        t[qa] = e.current,
        Ro(t),
        new is(e)
    }
    ,
    Mi.version = "19.2.4",
    Mi
}
var Hm;
function f0() {
    if (Hm)
        return Ko.exports;
    Hm = 1;
    function a() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
            } catch (i) {
                console.error(i)
            }
    }
    return a(),
    Ko.exports = c0(),
    Ko.exports
}
var d0 = f0()
  , h0 = "__TSS_CONTEXT"
  , dc = Symbol.for("TSS_SERVER_FUNCTION")
  , m0 = "application/x-tss-framed"
  , bn = {
    JSON: 0,
    CHUNK: 1,
    END: 2,
    ERROR: 3
}
  , p0 = /;\s*v=(\d+)/;
function y0(a) {
    const i = a.match(p0);
    return i ? parseInt(i[1], 10) : void 0
}
function v0(a) {
    const i = y0(a);
    if (i !== void 0 && i !== 1)
        throw new Error(`Incompatible framed protocol version: server=${i}, client=1. Please ensure client and server are using compatible versions.`)
}
var Ap = () => window.__TSS_START_OPTIONS__
  , wp = !1;
function Ui(a) {
    return a[a.length - 1]
}
function g0(a) {
    return typeof a == "function"
}
function Wn(a, i) {
    return g0(a) ? a(i) : a
}
var S0 = Object.prototype.hasOwnProperty
  , qm = Object.prototype.propertyIsEnumerable
  , b0 = () => Object.create(null)
  , Ea = (a, i) => Ra(a, i, b0);
function Ra(a, i, u= () => ({}), r=0) {
    if (a === i)
        return a;
    if (r > 500)
        return i;
    const c = i
      , d = Xm(a) && Xm(c);
    if (!d && !(zl(a) && zl(c)))
        return c;
    const h = d ? a : Ym(a);
    if (!h)
        return c;
    const p = d ? c : Ym(c);
    if (!p)
        return c;
    const y = h.length
      , m = p.length
      , S = d ? new Array(m) : u();
    let g = 0;
    for (let x = 0; x < m; x++) {
        const _ = d ? x : p[x]
          , w = a[_]
          , N = c[_];
        if (w === N) {
            S[_] = w,
            (d ? x < y : S0.call(a, _)) && g++;
            continue
        }
        if (w === null || N === null || typeof w != "object" || typeof N != "object") {
            S[_] = N;
            continue
        }
        const R = Ra(w, N, u, r + 1);
        S[_] = R,
        R === w && g++
    }
    return y === m && g === y ? a : S
}
function Ym(a) {
    const i = Object.getOwnPropertyNames(a);
    for (const c of i)
        if (!qm.call(a, c))
            return !1;
    const u = Object.getOwnPropertySymbols(a);
    if (u.length === 0)
        return i;
    const r = i;
    for (const c of u) {
        if (!qm.call(a, c))
            return !1;
        r.push(c)
    }
    return r
}
function zl(a) {
    if (!Gm(a))
        return !1;
    const i = a.constructor;
    if (typeof i > "u")
        return !0;
    const u = i.prototype;
    return !(!Gm(u) || !u.hasOwnProperty("isPrototypeOf"))
}
function Gm(a) {
    return Object.prototype.toString.call(a) === "[object Object]"
}
function Xm(a) {
    return Array.isArray(a) && a.length === Object.keys(a).length
}
function Se(a, i, u) {
    if (a === i)
        return !0;
    if (typeof a != typeof i)
        return !1;
    if (Array.isArray(a) && Array.isArray(i)) {
        if (a.length !== i.length)
            return !1;
        for (let r = 0, c = a.length; r < c; r++)
            if (!Se(a[r], i[r], u))
                return !1;
        return !0
    }
    if (zl(a) && zl(i)) {
        const r = u?.ignoreUndefined ?? !0;
        if (u?.partial) {
            for (const h in i)
                if ((!r || i[h] !== void 0) && !Se(a[h], i[h], u))
                    return !1;
            return !0
        }
        let c = 0;
        if (!r)
            c = Object.keys(a).length;
        else
            for (const h in a)
                a[h] !== void 0 && c++;
        let d = 0;
        for (const h in i)
            if ((!r || i[h] !== void 0) && (d++,
            d > c || !Se(a[h], i[h], u)))
                return !1;
        return c === d
    }
    return !1
}
function za(a) {
    let i, u;
    const r = new Promise( (c, d) => {
        i = c,
        u = d
    }
    );
    return r.status = "pending",
    r.resolve = c => {
        r.status = "resolved",
        r.value = c,
        i(c),
        a?.(c)
    }
    ,
    r.reject = c => {
        r.status = "rejected",
        u(c)
    }
    ,
    r
}
function x0(a) {
    return typeof a?.message != "string" ? !1 : a.message.startsWith("Failed to fetch dynamically imported module") || a.message.startsWith("error loading dynamically imported module") || a.message.startsWith("Importing a module script failed")
}
function Bi(a) {
    return !!(a && typeof a == "object" && typeof a.then == "function")
}
function _0(a) {
    return a.replace(/[\x00-\x1f\x7f]/g, "")
}
function Vm(a) {
    let i;
    try {
        i = decodeURI(a)
    } catch {
        i = a.replaceAll(/%[0-9A-F]{2}/gi, u => {
            try {
                return decodeURI(u)
            } catch {
                return u
            }
        }
        )
    }
    return _0(i)
}
var E0 = ["http:", "https:", "mailto:", "tel:"];
function ps(a, i) {
    if (!a)
        return !1;
    try {
        const u = new URL(a);
        return !i.has(u.protocol)
    } catch {
        return !1
    }
}
var R0 = {
    "&": "\\u0026",
    ">": "\\u003e",
    "<": "\\u003c",
    "\u2028": "\\u2028",
    "\u2029": "\\u2029"
}
  , T0 = /[&><\u2028\u2029]/g;
function M0(a) {
    return a.replace(T0, i => R0[i])
}
function Ai(a) {
    if (!a)
        return {
            path: a,
            handledProtocolRelativeURL: !1
        };
    if (!/[%\\\x00-\x1f\x7f]/.test(a) && !a.startsWith("//"))
        return {
            path: a,
            handledProtocolRelativeURL: !1
        };
    const i = /%25|%5C/gi;
    let u = 0, r = "", c;
    for (; (c = i.exec(a)) !== null; )
        r += Vm(a.slice(u, c.index)) + c[0],
        u = i.lastIndex;
    r = r + Vm(u ? a.slice(u) : a);
    let d = !1;
    return r.startsWith("//") && (d = !0,
    r = "/" + r.replace(/^\/+/, "")),
    {
        path: r,
        handledProtocolRelativeURL: d
    }
}
function A0(a) {
    return /\s|[^\u0000-\u007F]/.test(a) ? a.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : a
}
function w0(a, i) {
    if (a === i)
        return !0;
    if (a.length !== i.length)
        return !1;
    for (let u = 0; u < a.length; u++)
        if (a[u] !== i[u])
            return !1;
    return !0
}
function xe() {
    throw new Error("Invariant failed")
}
function Hi(a) {
    const i = new Map;
    let u, r;
    const c = d => {
        d.next && (d.prev ? (d.prev.next = d.next,
        d.next.prev = d.prev,
        d.next = void 0,
        r && (r.next = d,
        d.prev = r)) : (d.next.prev = void 0,
        u = d.next,
        d.next = void 0,
        r && (d.prev = r,
        r.next = d)),
        r = d)
    }
    ;
    return {
        get(d) {
            const h = i.get(d);
            if (h)
                return c(h),
                h.value
        },
        set(d, h) {
            if (i.size >= a && u) {
                const y = u;
                i.delete(y.key),
                y.next && (u = y.next,
                y.next.prev = void 0),
                y === r && (r = void 0)
            }
            const p = i.get(d);
            if (p)
                p.value = h,
                c(p);
            else {
                const y = {
                    key: d,
                    value: h,
                    prev: r
                };
                r && (r.next = y),
                r = y,
                u || (u = y),
                i.set(d, y)
            }
        },
        clear() {
            i.clear(),
            u = void 0,
            r = void 0
        }
    }
}
var Ta = 4
  , Op = 5;
function O0(a) {
    const i = a.indexOf("{");
    if (i === -1)
        return null;
    const u = a.indexOf("}", i);
    return u === -1 || i + 1 >= a.length ? null : [i, u]
}
function Sc(a, i, u=new Uint16Array(6)) {
    const r = a.indexOf("/", i)
      , c = r === -1 ? a.length : r
      , d = a.substring(i, c);
    if (!d || !d.includes("$"))
        return u[0] = 0,
        u[1] = i,
        u[2] = i,
        u[3] = c,
        u[4] = c,
        u[5] = c,
        u;
    if (d === "$") {
        const p = a.length;
        return u[0] = 2,
        u[1] = i,
        u[2] = i,
        u[3] = p,
        u[4] = p,
        u[5] = p,
        u
    }
    if (d.charCodeAt(0) === 36)
        return u[0] = 1,
        u[1] = i,
        u[2] = i + 1,
        u[3] = c,
        u[4] = c,
        u[5] = c,
        u;
    const h = O0(d);
    if (h) {
        const [p,y] = h
          , m = d.charCodeAt(p + 1);
        if (m === 45) {
            if (p + 2 < d.length && d.charCodeAt(p + 2) === 36) {
                const S = p + 3
                  , g = y;
                if (S < g)
                    return u[0] = 3,
                    u[1] = i + p,
                    u[2] = i + S,
                    u[3] = i + g,
                    u[4] = i + y + 1,
                    u[5] = c,
                    u
            }
        } else if (m === 36) {
            const S = p + 1
              , g = p + 2;
            return g === y ? (u[0] = 2,
            u[1] = i + p,
            u[2] = i + S,
            u[3] = i + g,
            u[4] = i + y + 1,
            u[5] = a.length,
            u) : (u[0] = 1,
            u[1] = i + p,
            u[2] = i + g,
            u[3] = i + y,
            u[4] = i + y + 1,
            u[5] = c,
            u)
        }
    }
    return u[0] = 0,
    u[1] = i,
    u[2] = i,
    u[3] = c,
    u[4] = c,
    u[5] = c,
    u
}
function _s(a, i, u, r, c, d, h) {
    h?.(u);
    let p = r;
    {
        const y = u.fullPath ?? u.from
          , m = y.length
          , S = u.options?.caseSensitive ?? a
          , g = !!(u.options?.params?.parse && u.options?.skipRouteOnParseError?.params);
        for (; p < m; ) {
            const _ = Sc(y, p, i);
            let w;
            const N = p
              , R = _[5];
            switch (p = R + 1,
            d++,
            _[0]) {
            case 0:
                {
                    const O = y.substring(_[2], _[3]);
                    if (S) {
                        const Q = c.static?.get(O);
                        if (Q)
                            w = Q;
                        else {
                            c.static ??= new Map;
                            const V = Ma(u.fullPath ?? u.from);
                            V.parent = c,
                            V.depth = d,
                            w = V,
                            c.static.set(O, V)
                        }
                    } else {
                        const Q = O.toLowerCase()
                          , V = c.staticInsensitive?.get(Q);
                        if (V)
                            w = V;
                        else {
                            c.staticInsensitive ??= new Map;
                            const Z = Ma(u.fullPath ?? u.from);
                            Z.parent = c,
                            Z.depth = d,
                            w = Z,
                            c.staticInsensitive.set(Q, Z)
                        }
                    }
                    break
                }
            case 1:
                {
                    const O = y.substring(N, _[1])
                      , Q = y.substring(_[4], R)
                      , V = S && !!(O || Q)
                      , Z = O ? V ? O : O.toLowerCase() : void 0
                      , J = Q ? V ? Q : Q.toLowerCase() : void 0
                      , W = !g && c.dynamic?.find(X => !X.skipOnParamError && X.caseSensitive === V && X.prefix === Z && X.suffix === J);
                    if (W)
                        w = W;
                    else {
                        const X = Io(1, u.fullPath ?? u.from, V, Z, J);
                        w = X,
                        X.depth = d,
                        X.parent = c,
                        c.dynamic ??= [],
                        c.dynamic.push(X)
                    }
                    break
                }
            case 3:
                {
                    const O = y.substring(N, _[1])
                      , Q = y.substring(_[4], R)
                      , V = S && !!(O || Q)
                      , Z = O ? V ? O : O.toLowerCase() : void 0
                      , J = Q ? V ? Q : Q.toLowerCase() : void 0
                      , W = !g && c.optional?.find(X => !X.skipOnParamError && X.caseSensitive === V && X.prefix === Z && X.suffix === J);
                    if (W)
                        w = W;
                    else {
                        const X = Io(3, u.fullPath ?? u.from, V, Z, J);
                        w = X,
                        X.parent = c,
                        X.depth = d,
                        c.optional ??= [],
                        c.optional.push(X)
                    }
                    break
                }
            case 2:
                {
                    const O = y.substring(N, _[1])
                      , Q = y.substring(_[4], R)
                      , V = S && !!(O || Q)
                      , Z = O ? V ? O : O.toLowerCase() : void 0
                      , J = Q ? V ? Q : Q.toLowerCase() : void 0
                      , W = Io(2, u.fullPath ?? u.from, V, Z, J);
                    w = W,
                    W.parent = c,
                    W.depth = d,
                    c.wildcard ??= [],
                    c.wildcard.push(W)
                }
            }
            c = w
        }
        if (g && u.children && !u.isRoot && u.id && u.id.charCodeAt(u.id.lastIndexOf("/") + 1) === 95) {
            const _ = Ma(u.fullPath ?? u.from);
            _.kind = Op,
            _.parent = c,
            d++,
            _.depth = d,
            c.pathless ??= [],
            c.pathless.push(_),
            c = _
        }
        const x = (u.path || !u.children) && !u.isRoot;
        if (x && y.endsWith("/")) {
            const _ = Ma(u.fullPath ?? u.from);
            _.kind = Ta,
            _.parent = c,
            d++,
            _.depth = d,
            c.index = _,
            c = _
        }
        c.parse = u.options?.params?.parse ?? null,
        c.skipOnParamError = g,
        c.parsingPriority = u.options?.skipRouteOnParseError?.priority ?? 0,
        x && !c.route && (c.route = u,
        c.fullPath = u.fullPath ?? u.from)
    }
    if (u.children)
        for (const y of u.children)
            _s(a, i, y, p, c, d, h)
}
function Fo(a, i) {
    if (a.skipOnParamError && !i.skipOnParamError)
        return -1;
    if (!a.skipOnParamError && i.skipOnParamError)
        return 1;
    if (a.skipOnParamError && i.skipOnParamError && (a.parsingPriority || i.parsingPriority))
        return i.parsingPriority - a.parsingPriority;
    if (a.prefix && i.prefix && a.prefix !== i.prefix) {
        if (a.prefix.startsWith(i.prefix))
            return -1;
        if (i.prefix.startsWith(a.prefix))
            return 1
    }
    if (a.suffix && i.suffix && a.suffix !== i.suffix) {
        if (a.suffix.endsWith(i.suffix))
            return -1;
        if (i.suffix.endsWith(a.suffix))
            return 1
    }
    return a.prefix && !i.prefix ? -1 : !a.prefix && i.prefix ? 1 : a.suffix && !i.suffix ? -1 : !a.suffix && i.suffix ? 1 : a.caseSensitive && !i.caseSensitive ? -1 : !a.caseSensitive && i.caseSensitive ? 1 : 0
}
function Fn(a) {
    if (a.pathless)
        for (const i of a.pathless)
            Fn(i);
    if (a.static)
        for (const i of a.static.values())
            Fn(i);
    if (a.staticInsensitive)
        for (const i of a.staticInsensitive.values())
            Fn(i);
    if (a.dynamic?.length) {
        a.dynamic.sort(Fo);
        for (const i of a.dynamic)
            Fn(i)
    }
    if (a.optional?.length) {
        a.optional.sort(Fo);
        for (const i of a.optional)
            Fn(i)
    }
    if (a.wildcard?.length) {
        a.wildcard.sort(Fo);
        for (const i of a.wildcard)
            Fn(i)
    }
}
function Ma(a) {
    return {
        kind: 0,
        depth: 0,
        pathless: null,
        index: null,
        static: null,
        staticInsensitive: null,
        dynamic: null,
        optional: null,
        wildcard: null,
        route: null,
        fullPath: a,
        parent: null,
        parse: null,
        skipOnParamError: !1,
        parsingPriority: 0
    }
}
function Io(a, i, u, r, c) {
    return {
        kind: a,
        depth: 0,
        pathless: null,
        index: null,
        static: null,
        staticInsensitive: null,
        dynamic: null,
        optional: null,
        wildcard: null,
        route: null,
        fullPath: i,
        parent: null,
        parse: null,
        skipOnParamError: !1,
        parsingPriority: 0,
        caseSensitive: u,
        prefix: r,
        suffix: c
    }
}
function z0(a, i) {
    const u = Ma("/")
      , r = new Uint16Array(6);
    for (const c of a)
        _s(!1, r, c, 1, u, 0);
    Fn(u),
    i.masksTree = u,
    i.flatCache = Hi(1e3)
}
function C0(a, i) {
    a ||= "/";
    const u = i.flatCache.get(a);
    if (u)
        return u;
    const r = bc(a, i.masksTree);
    return i.flatCache.set(a, r),
    r
}
function N0(a, i, u, r, c) {
    a ||= "/",
    r ||= "/";
    const d = i ? `case\0${a}` : a;
    let h = c.singleCache.get(d);
    return h || (h = Ma("/"),
    _s(i, new Uint16Array(6), {
        from: a
    }, 1, h, 0),
    c.singleCache.set(d, h)),
    bc(r, h, u)
}
function D0(a, i, u=!1) {
    const r = u ? a : `nofuzz\0${a}`
      , c = i.matchCache.get(r);
    if (c !== void 0)
        return c;
    a ||= "/";
    let d;
    try {
        d = bc(a, i.segmentTree, u)
    } catch (h) {
        if (h instanceof URIError)
            d = null;
        else
            throw h
    }
    return d && (d.branch = U0(d.route)),
    i.matchCache.set(r, d),
    d
}
function j0(a) {
    return a === "/" ? a : a.replace(/\/{1,}$/, "")
}
function L0(a, i=!1, u) {
    const r = Ma(a.fullPath)
      , c = new Uint16Array(6)
      , d = {}
      , h = {};
    let p = 0;
    return _s(i, c, a, 1, r, 0, y => {
        if (u?.(y, p),
        y.id in d && xe(),
        d[y.id] = y,
        p !== 0 && y.path) {
            const m = j0(y.fullPath);
            (!h[m] || y.fullPath.endsWith("/")) && (h[m] = y)
        }
        p++
    }
    ),
    Fn(r),
    {
        processedTree: {
            segmentTree: r,
            singleCache: Hi(1e3),
            matchCache: Hi(1e3),
            flatCache: null,
            masksTree: null
        },
        routesById: d,
        routesByPath: h
    }
}
function bc(a, i, u=!1) {
    const r = a.split("/")
      , c = H0(a, r, i, u);
    if (!c)
        return null;
    const [d] = zp(a, r, c);
    return {
        route: c.node.route,
        rawParams: d,
        parsedParams: c.parsedParams
    }
}
function zp(a, i, u) {
    const r = B0(u.node);
    let c = null;
    const d = Object.create(null);
    let h = u.extract?.part ?? 0
      , p = u.extract?.node ?? 0
      , y = u.extract?.path ?? 0
      , m = u.extract?.segment ?? 0;
    for (; p < r.length; h++,
    p++,
    y++,
    m++) {
        const S = r[p];
        if (S.kind === Ta)
            break;
        if (S.kind === Op) {
            m--,
            h--,
            y--;
            continue
        }
        const g = i[h]
          , x = y;
        if (g && (y += g.length),
        S.kind === 1) {
            c ??= u.node.fullPath.split("/");
            const _ = c[m]
              , w = S.prefix?.length ?? 0;
            if (_.charCodeAt(w) === 123) {
                const N = S.suffix?.length ?? 0
                  , R = _.substring(w + 2, _.length - N - 1)
                  , O = g.substring(w, g.length - N);
                d[R] = decodeURIComponent(O)
            } else {
                const N = _.substring(1);
                d[N] = decodeURIComponent(g)
            }
        } else if (S.kind === 3) {
            if (u.skipped & 1 << p) {
                h--,
                y = x - 1;
                continue
            }
            c ??= u.node.fullPath.split("/");
            const _ = c[m]
              , w = S.prefix?.length ?? 0
              , N = S.suffix?.length ?? 0
              , R = _.substring(w + 3, _.length - N - 1)
              , O = S.suffix || S.prefix ? g.substring(w, g.length - N) : g;
            O && (d[R] = decodeURIComponent(O))
        } else if (S.kind === 2) {
            const _ = S
              , w = a.substring(x + (_.prefix?.length ?? 0), a.length - (_.suffix?.length ?? 0))
              , N = decodeURIComponent(w);
            d["*"] = N,
            d._splat = N;
            break
        }
    }
    return u.rawParams && Object.assign(d, u.rawParams),
    [d, {
        part: h,
        node: p,
        path: y,
        segment: m
    }]
}
function U0(a) {
    const i = [a];
    for (; a.parentRoute; )
        a = a.parentRoute,
        i.push(a);
    return i.reverse(),
    i
}
function B0(a) {
    const i = Array(a.depth + 1);
    do
        i[a.depth] = a,
        a = a.parent;
    while (a);
    return i
}
function H0(a, i, u, r) {
    if (a === "/" && u.index)
        return {
            node: u.index,
            skipped: 0
        };
    const c = !Ui(i)
      , d = c && a !== "/"
      , h = i.length - (c ? 1 : 0)
      , p = [{
        node: u,
        index: 1,
        skipped: 0,
        depth: 1,
        statics: 1,
        dynamics: 0,
        optionals: 0
    }];
    let y = null
      , m = null
      , S = null;
    for (; p.length; ) {
        const g = p.pop()
          , {node: x, index: _, skipped: w, depth: N, statics: R, dynamics: O, optionals: Q} = g;
        let {extract: V, rawParams: Z, parsedParams: J} = g;
        if (x.skipOnParamError) {
            if (!Wo(a, i, g))
                continue;
            Z = g.rawParams,
            V = g.extract,
            J = g.parsedParams
        }
        r && x.route && x.kind !== Ta && wi(m, g) && (m = g);
        const W = _ === h;
        if (W && (x.route && !d && wi(S, g) && (S = g),
        !x.optional && !x.wildcard && !x.index && !x.pathless))
            continue;
        const X = W ? void 0 : i[_];
        let k;
        if (W && x.index) {
            const F = {
                node: x.index,
                index: _,
                skipped: w,
                depth: N + 1,
                statics: R,
                dynamics: O,
                optionals: Q,
                extract: V,
                rawParams: Z,
                parsedParams: J
            };
            let ut = !0;
            if (x.index.skipOnParamError && (Wo(a, i, F) || (ut = !1)),
            ut) {
                if (R === h && !O && !Q && !w)
                    return F;
                wi(S, F) && (S = F)
            }
        }
        if (x.wildcard && wi(y, g))
            for (const F of x.wildcard) {
                const {prefix: ut, suffix: tt} = F;
                if (ut && (W || !(F.caseSensitive ? X : k ??= X.toLowerCase()).startsWith(ut)))
                    continue;
                if (tt) {
                    if (W)
                        continue;
                    const St = i.slice(_).join("/").slice(-tt.length);
                    if ((F.caseSensitive ? St : St.toLowerCase()) !== tt)
                        continue
                }
                const dt = {
                    node: F,
                    index: h,
                    skipped: w,
                    depth: N,
                    statics: R,
                    dynamics: O,
                    optionals: Q,
                    extract: V,
                    rawParams: Z,
                    parsedParams: J
                };
                if (!(F.skipOnParamError && !Wo(a, i, dt))) {
                    y = dt;
                    break
                }
            }
        if (x.optional) {
            const F = w | 1 << N
              , ut = N + 1;
            for (let tt = x.optional.length - 1; tt >= 0; tt--) {
                const dt = x.optional[tt];
                p.push({
                    node: dt,
                    index: _,
                    skipped: F,
                    depth: ut,
                    statics: R,
                    dynamics: O,
                    optionals: Q,
                    extract: V,
                    rawParams: Z,
                    parsedParams: J
                })
            }
            if (!W)
                for (let tt = x.optional.length - 1; tt >= 0; tt--) {
                    const dt = x.optional[tt]
                      , {prefix: St, suffix: Yt} = dt;
                    if (St || Yt) {
                        const Ot = dt.caseSensitive ? X : k ??= X.toLowerCase();
                        if (St && !Ot.startsWith(St) || Yt && !Ot.endsWith(Yt))
                            continue
                    }
                    p.push({
                        node: dt,
                        index: _ + 1,
                        skipped: w,
                        depth: ut,
                        statics: R,
                        dynamics: O,
                        optionals: Q + 1,
                        extract: V,
                        rawParams: Z,
                        parsedParams: J
                    })
                }
        }
        if (!W && x.dynamic && X)
            for (let F = x.dynamic.length - 1; F >= 0; F--) {
                const ut = x.dynamic[F]
                  , {prefix: tt, suffix: dt} = ut;
                if (tt || dt) {
                    const St = ut.caseSensitive ? X : k ??= X.toLowerCase();
                    if (tt && !St.startsWith(tt) || dt && !St.endsWith(dt))
                        continue
                }
                p.push({
                    node: ut,
                    index: _ + 1,
                    skipped: w,
                    depth: N + 1,
                    statics: R,
                    dynamics: O + 1,
                    optionals: Q,
                    extract: V,
                    rawParams: Z,
                    parsedParams: J
                })
            }
        if (!W && x.staticInsensitive) {
            const F = x.staticInsensitive.get(k ??= X.toLowerCase());
            F && p.push({
                node: F,
                index: _ + 1,
                skipped: w,
                depth: N + 1,
                statics: R + 1,
                dynamics: O,
                optionals: Q,
                extract: V,
                rawParams: Z,
                parsedParams: J
            })
        }
        if (!W && x.static) {
            const F = x.static.get(X);
            F && p.push({
                node: F,
                index: _ + 1,
                skipped: w,
                depth: N + 1,
                statics: R + 1,
                dynamics: O,
                optionals: Q,
                extract: V,
                rawParams: Z,
                parsedParams: J
            })
        }
        if (x.pathless) {
            const F = N + 1;
            for (let ut = x.pathless.length - 1; ut >= 0; ut--) {
                const tt = x.pathless[ut];
                p.push({
                    node: tt,
                    index: _,
                    skipped: w,
                    depth: F,
                    statics: R,
                    dynamics: O,
                    optionals: Q,
                    extract: V,
                    rawParams: Z,
                    parsedParams: J
                })
            }
        }
    }
    if (S && y)
        return wi(y, S) ? S : y;
    if (S)
        return S;
    if (y)
        return y;
    if (r && m) {
        let g = m.index;
        for (let _ = 0; _ < m.index; _++)
            g += i[_].length;
        const x = g === a.length ? "/" : a.slice(g);
        return m.rawParams ??= Object.create(null),
        m.rawParams["**"] = decodeURIComponent(x),
        m
    }
    return null
}
function Wo(a, i, u) {
    try {
        const [r,c] = zp(a, i, u);
        u.rawParams = r,
        u.extract = c;
        const d = u.node.parse(r);
        return u.parsedParams = Object.assign(Object.create(null), u.parsedParams, d),
        !0
    } catch {
        return null
    }
}
function wi(a, i) {
    return a ? i.statics > a.statics || i.statics === a.statics && (i.dynamics > a.dynamics || i.dynamics === a.dynamics && (i.optionals > a.optionals || i.optionals === a.optionals && ((i.node.kind === Ta) > (a.node.kind === Ta) || i.node.kind === Ta == (a.node.kind === Ta) && i.depth > a.depth))) : !0
}
function cs(a) {
    return xc(a.filter(i => i !== void 0).join("/"))
}
function xc(a) {
    return a.replace(/\/{2,}/g, "/")
}
function Cp(a) {
    return a === "/" ? a : a.replace(/^\/{1,}/, "")
}
function ta(a) {
    const i = a.length;
    return i > 1 && a[i - 1] === "/" ? a.replace(/\/{1,}$/, "") : a
}
function Np(a) {
    return ta(Cp(a))
}
function ys(a, i) {
    return a?.endsWith("/") && a !== "/" && a !== `${i}/` ? a.slice(0, -1) : a
}
function q0(a, i, u) {
    return ys(a, u) === ys(i, u)
}
function Y0({base: a, to: i, trailingSlash: u="never", cache: r}) {
    const c = i.startsWith("/")
      , d = !c && i === ".";
    let h;
    if (r) {
        h = c ? i : d ? a : a + "\0" + i;
        const g = r.get(h);
        if (g)
            return g
    }
    let p;
    if (d)
        p = a.split("/");
    else if (c)
        p = i.split("/");
    else {
        for (p = a.split("/"); p.length > 1 && Ui(p) === ""; )
            p.pop();
        const g = i.split("/");
        for (let x = 0, _ = g.length; x < _; x++) {
            const w = g[x];
            w === "" ? x ? x === _ - 1 && p.push(w) : p = [w] : w === ".." ? p.pop() : w === "." || p.push(w)
        }
    }
    p.length > 1 && (Ui(p) === "" ? u === "never" && p.pop() : u === "always" && p.push(""));
    let y, m = "";
    for (let g = 0; g < p.length; g++) {
        g > 0 && (m += "/");
        const x = p[g];
        if (!x)
            continue;
        y = Sc(x, 0, y);
        const _ = y[0];
        if (_ === 0) {
            m += x;
            continue
        }
        const w = y[5]
          , N = x.substring(0, y[1])
          , R = x.substring(y[4], w)
          , O = x.substring(y[2], y[3]);
        _ === 1 ? m += N || R ? `${N}{$${O}}${R}` : `$${O}` : _ === 2 ? m += N || R ? `${N}{$}${R}` : "$" : m += `${N}{-$${O}}${R}`
    }
    m = xc(m);
    const S = m || "/";
    return h && r && r.set(h, S),
    S
}
function G0(a) {
    const i = new Map(a.map(c => [encodeURIComponent(c), c]))
      , u = Array.from(i.keys()).map(c => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")
      , r = new RegExp(u,"g");
    return c => c.replace(r, d => i.get(d) ?? d)
}
function $o(a, i, u) {
    const r = i[a];
    return typeof r != "string" ? r : a === "_splat" ? /^[a-zA-Z0-9\-._~!/]*$/.test(r) ? r : r.split("/").map(c => Zm(c, u)).join("/") : Zm(r, u)
}
function Qm({path: a, params: i, decoder: u, ...r}) {
    let c = !1;
    const d = Object.create(null);
    if (!a || a === "/")
        return {
            interpolatedPath: "/",
            usedParams: d,
            isMissingParams: c
        };
    if (!a.includes("$"))
        return {
            interpolatedPath: a,
            usedParams: d,
            isMissingParams: c
        };
    const h = a.length;
    let p = 0, y, m = "";
    for (; p < h; ) {
        const S = p;
        y = Sc(a, S, y);
        const g = y[5];
        if (p = g + 1,
        S === g)
            continue;
        const x = y[0];
        if (x === 0) {
            m += "/" + a.substring(S, g);
            continue
        }
        if (x === 2) {
            const _ = i._splat;
            d._splat = _,
            d["*"] = _;
            const w = a.substring(S, y[1])
              , N = a.substring(y[4], g);
            if (!_) {
                c = !0,
                (w || N) && (m += "/" + w + N);
                continue
            }
            const R = $o("_splat", i, u);
            m += "/" + w + R + N;
            continue
        }
        if (x === 1) {
            const _ = a.substring(y[2], y[3]);
            !c && !(_ in i) && (c = !0),
            d[_] = i[_];
            const w = a.substring(S, y[1])
              , N = a.substring(y[4], g)
              , R = $o(_, i, u) ?? "undefined";
            m += "/" + w + R + N;
            continue
        }
        if (x === 3) {
            const _ = a.substring(y[2], y[3])
              , w = i[_];
            if (w == null)
                continue;
            d[_] = w;
            const N = a.substring(S, y[1])
              , R = a.substring(y[4], g)
              , O = $o(_, i, u) ?? "";
            m += "/" + N + O + R;
            continue
        }
    }
    return a.endsWith("/") && (m += "/"),
    {
        usedParams: d,
        interpolatedPath: m || "/",
        isMissingParams: c
    }
}
function Zm(a, i) {
    const u = encodeURIComponent(a);
    return i?.(u) ?? u
}
function se(a) {
    return !!a?.isNotFound
}
function X0() {
    try {
        return typeof window < "u" && typeof window.sessionStorage == "object" ? window.sessionStorage : void 0
    } catch {
        return
    }
}
var V0 = "tsr-scroll-restoration-v1_3";
function Q0() {
    const a = X0();
    if (!a)
        return null;
    let i = {};
    try {
        const r = JSON.parse(a.getItem("tsr-scroll-restoration-v1_3") || "{}");
        zl(r) && (i = r)
    } catch {}
    return {
        get state() {
            return i
        },
        set: r => {
            i = Wn(r, i) || i
        }
        ,
        persist: () => {
            try {
                a.setItem(V0, JSON.stringify(i))
            } catch {}
        }
    }
}
var Km = Q0()
  , Z0 = a => a.state.__TSR_key || a.href;
function K0(a) {
    const i = [];
    let u;
    for (; u = a.parentNode; )
        i.push(`${a.tagName}:nth-child(${Array.prototype.indexOf.call(u.children, a) + 1})`),
        a = u;
    return `${i.reverse().join(" > ")}`.toLowerCase()
}
var ss = !1
  , Oi = "window"
  , Jm = "data-scroll-restoration-id";
function J0(a, i) {
    if (!Km)
        return;
    const u = Km;
    if ((a.options.scrollRestoration ?? !1) && (a.isScrollRestoring = !0),
    a.isScrollRestorationSetup || !u)
        return;
    a.isScrollRestorationSetup = !0,
    ss = !1;
    const r = a.options.getScrollRestorationKey || Z0
      , c = new Map;
    window.history.scrollRestoration = "manual";
    const d = p => {
        if (!(ss || !a.isScrollRestoring))
            if (p.target === document || p.target === window)
                c.set(Oi, {
                    scrollX: window.scrollX || 0,
                    scrollY: window.scrollY || 0
                });
            else {
                const y = p.target;
                c.set(y, {
                    scrollX: y.scrollLeft || 0,
                    scrollY: y.scrollTop || 0
                })
            }
    }
      , h = p => {
        if (!a.isScrollRestoring || !p || c.size === 0 || !u)
            return;
        const y = u.state[p] ||= {};
        for (const [m,S] of c) {
            let g;
            if (m === Oi)
                g = Oi;
            else if (m.isConnected) {
                const x = m.getAttribute(Jm);
                g = x ? `[${Jm}="${x}"]` : K0(m)
            }
            g && (y[g] = S)
        }
    }
    ;
    document.addEventListener("scroll", d, !0),
    a.subscribe("onBeforeLoad", p => {
        h(p.fromLocation ? r(p.fromLocation) : void 0),
        c.clear()
    }
    ),
    window.addEventListener("pagehide", () => {
        h(r(a.stores.resolvedLocation.state ?? a.stores.location.state)),
        u.persist()
    }
    ),
    a.subscribe("onRendered", p => {
        const y = r(p.toLocation)
          , m = a.options.scrollRestorationBehavior
          , S = a.options.scrollToTopSelectors;
        if (c.clear(),
        !a.resetNextScroll) {
            a.resetNextScroll = !0;
            return
        }
        if (!(typeof a.options.scrollRestoration == "function" && !a.options.scrollRestoration({
            location: a.latestLocation
        }))) {
            ss = !0;
            try {
                const g = a.isScrollRestoring ? u.state[y] : void 0;
                let x = !1;
                if (g)
                    for (const _ in g) {
                        const w = g[_];
                        if (!zl(w))
                            continue;
                        const {scrollX: N, scrollY: R} = w;
                        if (!(!Number.isFinite(N) || !Number.isFinite(R))) {
                            if (_ === Oi)
                                window.scrollTo({
                                    top: R,
                                    left: N,
                                    behavior: m
                                }),
                                x = !0;
                            else if (_) {
                                let O;
                                try {
                                    O = document.querySelector(_)
                                } catch {
                                    continue
                                }
                                O && (O.scrollLeft = N,
                                O.scrollTop = R,
                                x = !0)
                            }
                        }
                    }
                if (!x) {
                    const _ = a.history.location.hash.slice(1);
                    if (_) {
                        const w = window.history.state?.__hashScrollIntoViewOptions ?? !0;
                        if (w) {
                            const N = document.getElementById(_);
                            N && N.scrollIntoView(w)
                        }
                    } else {
                        const w = {
                            top: 0,
                            left: 0,
                            behavior: m
                        };
                        if (window.scrollTo(w),
                        S)
                            for (const N of S) {
                                if (N === Oi)
                                    continue;
                                const R = typeof N == "function" ? N() : document.querySelector(N);
                                R && R.scrollTo(w)
                            }
                    }
                }
            } finally {
                ss = !1
            }
            a.isScrollRestoring && u.set(g => (g[y] ||= {},
            g))
        }
    }
    )
}
function Dp(a, i=String) {
    const u = new URLSearchParams;
    for (const r in a) {
        const c = a[r];
        c !== void 0 && u.set(r, i(c))
    }
    return u.toString()
}
function tc(a) {
    return a ? a === "false" ? !1 : a === "true" ? !0 : +a * 0 === 0 && +a + "" === a ? +a : a : ""
}
function k0(a) {
    const i = new URLSearchParams(a)
      , u = Object.create(null);
    for (const [r,c] of i.entries()) {
        const d = u[r];
        d == null ? u[r] = tc(c) : Array.isArray(d) ? d.push(tc(c)) : u[r] = [d, tc(c)]
    }
    return u
}
var P0 = I0(JSON.parse)
  , F0 = W0(JSON.stringify, JSON.parse);
function I0(a) {
    return i => {
        i[0] === "?" && (i = i.substring(1));
        const u = k0(i);
        for (const r in u) {
            const c = u[r];
            if (typeof c == "string")
                try {
                    u[r] = a(c)
                } catch {}
        }
        return u
    }
}
function W0(a, i) {
    const u = typeof i == "function";
    function r(c) {
        if (typeof c == "object" && c !== null)
            try {
                return a(c)
            } catch {}
        else if (u && typeof c == "string")
            try {
                return i(c),
                a(c)
            } catch {}
        return c
    }
    return c => {
        const d = Dp(c, r);
        return d ? `?${d}` : ""
    }
}
var wa = "__root__";
function jp(a) {
    if (a.statusCode = a.statusCode || a.code || 307,
    !a._builtLocation && !a.reloadDocument && typeof a.href == "string")
        try {
            new URL(a.href),
            a.reloadDocument = !0
        } catch {}
    const i = new Headers(a.headers);
    a.href && i.get("Location") === null && i.set("Location", a.href);
    const u = new Response(null,{
        status: a.statusCode,
        headers: i
    });
    if (u.options = a,
    a.throw)
        throw u;
    return u
}
function be(a) {
    return a instanceof Response && !!a.options
}
function $0(a) {
    if (a !== null && typeof a == "object" && a.isSerializedRedirect)
        return jp(a)
}
function tS(a) {
    return {
        input: ({url: i}) => {
            for (const u of a)
                i = hc(u, i);
            return i
        }
        ,
        output: ({url: i}) => {
            for (let u = a.length - 1; u >= 0; u--)
                i = Lp(a[u], i);
            return i
        }
    }
}
function eS(a) {
    const i = Np(a.basepath)
      , u = `/${i}`
      , r = `${u}/`
      , c = a.caseSensitive ? u : u.toLowerCase()
      , d = a.caseSensitive ? r : r.toLowerCase();
    return {
        input: ({url: h}) => {
            const p = a.caseSensitive ? h.pathname : h.pathname.toLowerCase();
            return p === c ? h.pathname = "/" : p.startsWith(d) && (h.pathname = h.pathname.slice(u.length)),
            h
        }
        ,
        output: ({url: h}) => (h.pathname = cs(["/", i, h.pathname]),
        h)
    }
}
function hc(a, i) {
    const u = a?.input?.({
        url: i
    });
    if (u) {
        if (typeof u == "string")
            return new URL(u);
        if (u instanceof URL)
            return u
    }
    return i
}
function Lp(a, i) {
    const u = a?.output?.({
        url: i
    });
    if (u) {
        if (typeof u == "string")
            return new URL(u);
        if (u instanceof URL)
            return u
    }
    return i
}
function nS(a, i) {
    const {createMutableStore: u, createReadonlyStore: r, batch: c, init: d} = i
      , h = new Map
      , p = new Map
      , y = new Map
      , m = u(a.status)
      , S = u(a.loadedAt)
      , g = u(a.isLoading)
      , x = u(a.isTransitioning)
      , _ = u(a.location)
      , w = u(a.resolvedLocation)
      , N = u(a.statusCode)
      , R = u(a.redirect)
      , O = u([])
      , Q = u([])
      , V = u([])
      , Z = r( () => ec(h, O.state))
      , J = r( () => ec(p, Q.state))
      , W = r( () => ec(y, V.state))
      , X = r( () => O.state[0])
      , k = r( () => O.state.some(K => h.get(K)?.state.status === "pending"))
      , F = r( () => ({
        locationHref: _.state.href,
        resolvedLocationHref: w.state?.href,
        status: m.state
    }))
      , ut = r( () => ({
        status: m.state,
        loadedAt: S.state,
        isLoading: g.state,
        isTransitioning: x.state,
        matches: Z.state,
        location: _.state,
        resolvedLocation: w.state,
        statusCode: N.state,
        redirect: R.state
    }))
      , tt = Hi(64);
    function dt(K) {
        let lt = tt.get(K);
        return lt || (lt = r( () => {
            const Tt = O.state;
            for (const xt of Tt) {
                const M = h.get(xt);
                if (M && M.routeId === K)
                    return M.state
            }
        }
        ),
        tt.set(K, lt)),
        lt
    }
    const St = {
        status: m,
        loadedAt: S,
        isLoading: g,
        isTransitioning: x,
        location: _,
        resolvedLocation: w,
        statusCode: N,
        redirect: R,
        matchesId: O,
        pendingMatchesId: Q,
        cachedMatchesId: V,
        activeMatchesSnapshot: Z,
        pendingMatchesSnapshot: J,
        cachedMatchesSnapshot: W,
        firstMatchId: X,
        hasPendingMatches: k,
        matchRouteReactivity: F,
        activeMatchStoresById: h,
        pendingMatchStoresById: p,
        cachedMatchStoresById: y,
        __store: ut,
        getMatchStoreByRouteId: dt,
        setActiveMatches: Yt,
        setPendingMatches: Ot,
        setCachedMatches: B
    };
    Yt(a.matches),
    d?.(St);
    function Yt(K) {
        nc(K, h, O, u, c)
    }
    function Ot(K) {
        nc(K, p, Q, u, c)
    }
    function B(K) {
        nc(K, y, V, u, c)
    }
    return St
}
function ec(a, i) {
    const u = [];
    for (const r of i) {
        const c = a.get(r);
        c && u.push(c.state)
    }
    return u
}
function nc(a, i, u, r, c) {
    const d = a.map(p => p.id)
      , h = new Set(d);
    c( () => {
        for (const p of i.keys())
            h.has(p) || i.delete(p);
        for (const p of a) {
            const y = i.get(p.id);
            if (!y) {
                const m = r(p);
                m.routeId = p.routeId,
                i.set(p.id, m);
                continue
            }
            y.routeId = p.routeId,
            y.state !== p && y.setState( () => p)
        }
        w0(u.state, d) || u.setState( () => d)
    }
    )
}
var mc = a => {
    if (!a.rendered)
        return a.rendered = !0,
        a.onReady?.()
}
  , aS = a => a.stores.matchesId.state.some(i => a.stores.activeMatchStoresById.get(i)?.state._forcePending)
  , Es = (a, i) => !!(a.preload && !a.router.stores.activeMatchStoresById.has(i))
  , Oa = (a, i, u=!0) => {
    const r = {
        ...a.router.options.context ?? {}
    }
      , c = u ? i : i - 1;
    for (let d = 0; d <= c; d++) {
        const h = a.matches[d];
        if (!h)
            continue;
        const p = a.router.getMatch(h.id);
        p && Object.assign(r, p.__routeContext, p.__beforeLoadContext)
    }
    return r
}
  , km = (a, i) => {
    if (!a.matches.length)
        return;
    const u = i.routeId
      , r = a.matches.findIndex(h => h.routeId === a.router.routeTree.id)
      , c = r >= 0 ? r : 0;
    let d = u ? a.matches.findIndex(h => h.routeId === u) : a.firstBadMatchIndex ?? a.matches.length - 1;
    d < 0 && (d = c);
    for (let h = d; h >= 0; h--) {
        const p = a.matches[h];
        if (a.router.looseRoutesById[p.routeId].options.notFoundComponent)
            return h
    }
    return u ? d : c
}
  , $n = (a, i, u) => {
    if (!(!be(u) && !se(u)))
        throw be(u) && u.redirectHandled && !u.options.reloadDocument || (i && (i._nonReactive.beforeLoadPromise?.resolve(),
        i._nonReactive.loaderPromise?.resolve(),
        i._nonReactive.beforeLoadPromise = void 0,
        i._nonReactive.loaderPromise = void 0,
        i._nonReactive.error = u,
        a.updateMatch(i.id, r => ({
            ...r,
            status: be(u) ? "redirected" : r.status === "pending" ? "success" : r.status,
            context: Oa(a, i.index),
            isFetching: !1,
            error: u
        })),
        se(u) && !u.routeId && (u.routeId = i.routeId),
        i._nonReactive.loadPromise?.resolve()),
        be(u) && (a.rendered = !0,
        u.options._fromLocation = a.location,
        u.redirectHandled = !0,
        u = a.router.resolveRedirect(u))),
        u
}
  , Up = (a, i) => {
    const u = a.router.getMatch(i);
    return !!(!u || u._nonReactive.dehydrated)
}
  , Pm = (a, i, u) => {
    const r = Oa(a, u);
    a.updateMatch(i, c => ({
        ...c,
        context: r
    }))
}
  , zi = (a, i, u, r) => {
    const {id: c, routeId: d} = a.matches[i]
      , h = a.router.looseRoutesById[d];
    if (u instanceof Promise)
        throw u;
    u.routerCode = r,
    a.firstBadMatchIndex ??= i,
    $n(a, a.router.getMatch(c), u);
    try {
        h.options.onError?.(u)
    } catch (p) {
        u = p,
        $n(a, a.router.getMatch(c), u)
    }
    a.updateMatch(c, p => (p._nonReactive.beforeLoadPromise?.resolve(),
    p._nonReactive.beforeLoadPromise = void 0,
    p._nonReactive.loadPromise?.resolve(),
    {
        ...p,
        error: u,
        status: "error",
        isFetching: !1,
        updatedAt: Date.now(),
        abortController: new AbortController
    })),
    !a.preload && !be(u) && !se(u) && (a.serialError ??= u)
}
  , Bp = (a, i, u, r) => {
    if (r._nonReactive.pendingTimeout !== void 0)
        return;
    const c = u.options.pendingMs ?? a.router.options.defaultPendingMs;
    if (a.onReady && !Es(a, i) && (u.options.loader || u.options.beforeLoad || qp(u)) && typeof c == "number" && c !== 1 / 0 && (u.options.pendingComponent ?? a.router.options?.defaultPendingComponent)) {
        const d = setTimeout( () => {
            mc(a)
        }
        , c);
        r._nonReactive.pendingTimeout = d
    }
}
  , lS = (a, i, u) => {
    const r = a.router.getMatch(i);
    if (!r._nonReactive.beforeLoadPromise && !r._nonReactive.loaderPromise)
        return;
    Bp(a, i, u, r);
    const c = () => {
        const d = a.router.getMatch(i);
        d.preload && (d.status === "redirected" || d.status === "notFound") && $n(a, d, d.error)
    }
    ;
    return r._nonReactive.beforeLoadPromise ? r._nonReactive.beforeLoadPromise.then(c) : c()
}
  , iS = (a, i, u, r) => {
    const c = a.router.getMatch(i);
    let d = c._nonReactive.loadPromise;
    c._nonReactive.loadPromise = za( () => {
        d?.resolve(),
        d = void 0
    }
    );
    const {paramsError: h, searchError: p} = c;
    h && zi(a, u, h, "PARSE_PARAMS"),
    p && zi(a, u, p, "VALIDATE_SEARCH"),
    Bp(a, i, r, c);
    const y = new AbortController;
    let m = !1;
    const S = () => {
        m || (m = !0,
        a.updateMatch(i, Z => ({
            ...Z,
            isFetching: "beforeLoad",
            fetchCount: Z.fetchCount + 1,
            abortController: y
        })))
    }
      , g = () => {
        c._nonReactive.beforeLoadPromise?.resolve(),
        c._nonReactive.beforeLoadPromise = void 0,
        a.updateMatch(i, Z => ({
            ...Z,
            isFetching: !1
        }))
    }
    ;
    if (!r.options.beforeLoad) {
        a.router.batch( () => {
            S(),
            g()
        }
        );
        return
    }
    c._nonReactive.beforeLoadPromise = za();
    const x = {
        ...Oa(a, u, !1),
        ...c.__routeContext
    }
      , {search: _, params: w, cause: N} = c
      , R = Es(a, i)
      , O = {
        search: _,
        abortController: y,
        params: w,
        preload: R,
        context: x,
        location: a.location,
        navigate: Z => a.router.navigate({
            ...Z,
            _fromLocation: a.location
        }),
        buildLocation: a.router.buildLocation,
        cause: R ? "preload" : N,
        matches: a.matches,
        routeId: r.id,
        ...a.router.options.additionalContext
    }
      , Q = Z => {
        if (Z === void 0) {
            a.router.batch( () => {
                S(),
                g()
            }
            );
            return
        }
        (be(Z) || se(Z)) && (S(),
        zi(a, u, Z, "BEFORE_LOAD")),
        a.router.batch( () => {
            S(),
            a.updateMatch(i, J => ({
                ...J,
                __beforeLoadContext: Z
            })),
            g()
        }
        )
    }
    ;
    let V;
    try {
        if (V = r.options.beforeLoad(O),
        Bi(V))
            return S(),
            V.catch(Z => {
                zi(a, u, Z, "BEFORE_LOAD")
            }
            ).then(Q)
    } catch (Z) {
        S(),
        zi(a, u, Z, "BEFORE_LOAD")
    }
    Q(V)
}
  , uS = (a, i) => {
    const {id: u, routeId: r} = a.matches[i]
      , c = a.router.looseRoutesById[r]
      , d = () => p()
      , h = () => iS(a, u, i, c)
      , p = () => {
        if (Up(a, u))
            return;
        const y = lS(a, u, c);
        return Bi(y) ? y.then(h) : h()
    }
    ;
    return d()
}
  , sS = (a, i, u) => {
    const r = a.router.getMatch(i);
    if (!r || !u.options.head && !u.options.scripts && !u.options.headers)
        return;
    const c = {
        ssr: a.router.options.ssr,
        matches: a.matches,
        match: r,
        params: r.params,
        loaderData: r.loaderData
    };
    return Promise.all([u.options.head?.(c), u.options.scripts?.(c), u.options.headers?.(c)]).then( ([d,h,p]) => ({
        meta: d?.meta,
        links: d?.links,
        headScripts: d?.scripts,
        headers: p,
        scripts: h,
        styles: d?.styles
    }))
}
  , Hp = (a, i, u, r, c) => {
    const d = i[r - 1]
      , {params: h, loaderDeps: p, abortController: y, cause: m} = a.router.getMatch(u)
      , S = Oa(a, r)
      , g = Es(a, u);
    return {
        params: h,
        deps: p,
        preload: !!g,
        parentMatchPromise: d,
        abortController: y,
        context: S,
        location: a.location,
        navigate: x => a.router.navigate({
            ...x,
            _fromLocation: a.location
        }),
        cause: g ? "preload" : m,
        route: c,
        ...a.router.options.additionalContext
    }
}
  , Fm = async (a, i, u, r, c) => {
    try {
        const d = a.router.getMatch(u);
        try {
            (!(wp ?? a.router.isServer) || d.ssr === !0) && qi(c);
            const h = c.options.loader
              , p = typeof h == "function" ? h : h?.handler
              , y = p?.(Hp(a, i, u, r, c))
              , m = !!p && Bi(y);
            if ((m || c._lazyPromise || c._componentsPromise || c.options.head || c.options.scripts || c.options.headers || d._nonReactive.minPendingPromise) && a.updateMatch(u, g => ({
                ...g,
                isFetching: "loader"
            })),
            p) {
                const g = m ? await y : y;
                $n(a, a.router.getMatch(u), g),
                g !== void 0 && a.updateMatch(u, x => ({
                    ...x,
                    loaderData: g
                }))
            }
            c._lazyPromise && await c._lazyPromise;
            const S = d._nonReactive.minPendingPromise;
            S && await S,
            c._componentsPromise && await c._componentsPromise,
            a.updateMatch(u, g => ({
                ...g,
                error: void 0,
                context: Oa(a, r),
                status: "success",
                isFetching: !1,
                updatedAt: Date.now()
            }))
        } catch (h) {
            let p = h;
            if (p?.name === "AbortError") {
                if (d.abortController.signal.aborted) {
                    d._nonReactive.loaderPromise?.resolve(),
                    d._nonReactive.loaderPromise = void 0;
                    return
                }
                a.updateMatch(u, m => ({
                    ...m,
                    status: m.status === "pending" ? "success" : m.status,
                    isFetching: !1,
                    context: Oa(a, r)
                }));
                return
            }
            const y = d._nonReactive.minPendingPromise;
            y && await y,
            se(h) && await c.options.notFoundComponent?.preload?.(),
            $n(a, a.router.getMatch(u), h);
            try {
                c.options.onError?.(h)
            } catch (m) {
                p = m,
                $n(a, a.router.getMatch(u), m)
            }
            !be(p) && !se(p) && await qi(c, ["errorComponent"]),
            a.updateMatch(u, m => ({
                ...m,
                error: p,
                context: Oa(a, r),
                status: "error",
                isFetching: !1
            }))
        }
    } catch (d) {
        const h = a.router.getMatch(u);
        h && (h._nonReactive.loaderPromise = void 0),
        $n(a, h, d)
    }
}
  , rS = async (a, i, u) => {
    async function r(_, w, N, R, O) {
        const Q = Date.now() - w.updatedAt
          , V = _ ? O.options.preloadStaleTime ?? a.router.options.defaultPreloadStaleTime ?? 3e4 : O.options.staleTime ?? a.router.options.defaultStaleTime ?? 0
          , Z = O.options.shouldReload
          , J = typeof Z == "function" ? Z(Hp(a, i, c, u, O)) : Z
          , {status: W, invalid: X} = R
          , k = Q >= V && (!!a.forceStaleReload || R.cause === "enter" || N !== void 0 && N !== R.id);
        h = W === "success" && (X || (J ?? k)),
        _ && O.options.preload === !1 || (h && !a.sync && S ? (p = !0,
        (async () => {
            try {
                await Fm(a, i, c, u, O);
                const F = a.router.getMatch(c);
                F._nonReactive.loaderPromise?.resolve(),
                F._nonReactive.loadPromise?.resolve(),
                F._nonReactive.loaderPromise = void 0,
                F._nonReactive.loadPromise = void 0
            } catch (F) {
                be(F) && await a.router.navigate(F.options)
            }
        }
        )()) : W !== "success" || h ? await Fm(a, i, c, u, O) : Pm(a, c, u))
    }
    const {id: c, routeId: d} = a.matches[u];
    let h = !1
      , p = !1;
    const y = a.router.looseRoutesById[d]
      , m = y.options.loader
      , S = ((typeof m == "function" ? void 0 : m?.staleReloadMode) ?? a.router.options.defaultStaleReloadMode) !== "blocking";
    if (Up(a, c)) {
        if (!a.router.getMatch(c))
            return a.matches[u];
        Pm(a, c, u)
    } else {
        const _ = a.router.getMatch(c)
          , w = a.router.stores.matchesId.state[u]
          , N = (w && a.router.stores.activeMatchStoresById.get(w) || null)?.routeId === d ? w : a.router.stores.activeMatchesSnapshot.state.find(O => O.routeId === d)?.id
          , R = Es(a, c);
        if (_._nonReactive.loaderPromise) {
            if (_.status === "success" && !a.sync && !_.preload && S)
                return _;
            await _._nonReactive.loaderPromise;
            const O = a.router.getMatch(c)
              , Q = O._nonReactive.error || O.error;
            Q && $n(a, O, Q),
            O.status === "pending" && await r(R, _, N, O, y)
        } else {
            const O = R && !a.router.stores.activeMatchStoresById.has(c)
              , Q = a.router.getMatch(c);
            Q._nonReactive.loaderPromise = za(),
            O !== Q.preload && a.updateMatch(c, V => ({
                ...V,
                preload: O
            })),
            await r(R, _, N, Q, y)
        }
    }
    const g = a.router.getMatch(c);
    p || (g._nonReactive.loaderPromise?.resolve(),
    g._nonReactive.loadPromise?.resolve(),
    g._nonReactive.loadPromise = void 0),
    clearTimeout(g._nonReactive.pendingTimeout),
    g._nonReactive.pendingTimeout = void 0,
    p || (g._nonReactive.loaderPromise = void 0),
    g._nonReactive.dehydrated = void 0;
    const x = p ? g.isFetching : !1;
    return x !== g.isFetching || g.invalid !== !1 ? (a.updateMatch(c, _ => ({
        ..._,
        isFetching: x,
        invalid: !1
    })),
    a.router.getMatch(c)) : g
}
;
async function Im(a) {
    const i = a
      , u = [];
    aS(i.router) && mc(i);
    let r;
    for (let x = 0; x < i.matches.length; x++) {
        try {
            const _ = uS(i, x);
            Bi(_) && await _
        } catch (_) {
            if (be(_))
                throw _;
            if (se(_))
                r = _;
            else if (!i.preload)
                throw _;
            break
        }
        if (i.serialError || i.firstBadMatchIndex != null)
            break
    }
    const c = i.firstBadMatchIndex ?? i.matches.length
      , d = r && !i.preload ? km(i, r) : void 0
      , h = r && i.preload ? 0 : d !== void 0 ? Math.min(d + 1, c) : c;
    let p, y;
    for (let x = 0; x < h; x++)
        u.push(rS(i, u, x));
    try {
        await Promise.all(u)
    } catch {
        const x = await Promise.allSettled(u);
        for (const _ of x) {
            if (_.status !== "rejected")
                continue;
            const w = _.reason;
            if (be(w))
                throw w;
            se(w) ? p ??= w : y ??= w
        }
        if (y !== void 0)
            throw y
    }
    const m = p ?? (r && !i.preload ? r : void 0);
    let S = i.firstBadMatchIndex !== void 0 ? i.firstBadMatchIndex : i.matches.length - 1;
    if (!m && r && i.preload)
        return i.matches;
    if (m) {
        const x = km(i, m);
        x === void 0 && xe();
        const _ = i.matches[x]
          , w = i.router.looseRoutesById[_.routeId]
          , N = i.router.options?.defaultNotFoundComponent;
        !w.options.notFoundComponent && N && (w.options.notFoundComponent = N),
        m.routeId = _.routeId;
        const R = _.routeId === i.router.routeTree.id;
        i.updateMatch(_.id, O => ({
            ...O,
            ...R ? {
                status: "success",
                globalNotFound: !0,
                error: void 0
            } : {
                status: "notFound",
                error: m
            },
            isFetching: !1
        })),
        S = x,
        await qi(w, ["notFoundComponent"])
    } else if (!i.preload) {
        const x = i.matches[0];
        x.globalNotFound || i.router.getMatch(x.id)?.globalNotFound && i.updateMatch(x.id, _ => ({
            ..._,
            globalNotFound: !1,
            error: void 0
        }))
    }
    if (i.serialError && i.firstBadMatchIndex !== void 0) {
        const x = i.router.looseRoutesById[i.matches[i.firstBadMatchIndex].routeId];
        await qi(x, ["errorComponent"])
    }
    for (let x = 0; x <= S; x++) {
        const {id: _, routeId: w} = i.matches[x]
          , N = i.router.looseRoutesById[w];
        try {
            const R = sS(i, _, N);
            if (R) {
                const O = await R;
                i.updateMatch(_, Q => ({
                    ...Q,
                    ...O
                }))
            }
        } catch (R) {
            console.error(`Error executing head for route ${w}:`, R)
        }
    }
    const g = mc(i);
    if (Bi(g) && await g,
    m)
        throw m;
    if (i.serialError && !i.preload && !i.onReady)
        throw i.serialError;
    return i.matches
}
function Wm(a, i) {
    const u = i.map(r => a.options[r]?.preload?.()).filter(Boolean);
    if (u.length !== 0)
        return Promise.all(u)
}
function qi(a, i=fs) {
    !a._lazyLoaded && a._lazyPromise === void 0 && (a.lazyFn ? a._lazyPromise = a.lazyFn().then(r => {
        const {id: c, ...d} = r.options;
        Object.assign(a.options, d),
        a._lazyLoaded = !0,
        a._lazyPromise = void 0
    }
    ) : a._lazyLoaded = !0);
    const u = () => a._componentsLoaded ? void 0 : i === fs ? ( () => {
        if (a._componentsPromise === void 0) {
            const r = Wm(a, fs);
            r ? a._componentsPromise = r.then( () => {
                a._componentsLoaded = !0,
                a._componentsPromise = void 0
            }
            ) : a._componentsLoaded = !0
        }
        return a._componentsPromise
    }
    )() : Wm(a, i);
    return a._lazyPromise ? a._lazyPromise.then(u) : u()
}
function qp(a) {
    for (const i of fs)
        if (a.options[i]?.preload)
            return !0;
    return !1
}
var fs = ["component", "errorComponent", "pendingComponent", "notFoundComponent"]
  , ea = "__TSR_index"
  , $m = "popstate"
  , tp = "beforeunload";
function oS(a) {
    let i = a.getLocation();
    const u = new Set
      , r = h => {
        i = a.getLocation(),
        u.forEach(p => p({
            location: i,
            action: h
        }))
    }
      , c = h => {
        a.notifyOnIndexChange ?? !0 ? r(h) : i = a.getLocation()
    }
      , d = async ({task: h, navigateOpts: p, ...y}) => {
        if (p?.ignoreBlocker ?? !1) {
            h();
            return
        }
        const m = a.getBlockers?.() ?? []
          , S = y.type === "PUSH" || y.type === "REPLACE";
        if (typeof document < "u" && m.length && S)
            for (const g of m) {
                const x = vs(y.path, y.state);
                if (await g.blockerFn({
                    currentLocation: i,
                    nextLocation: x,
                    action: y.type
                })) {
                    a.onBlocked?.();
                    return
                }
            }
        h()
    }
    ;
    return {
        get location() {
            return i
        },
        get length() {
            return a.getLength()
        },
        subscribers: u,
        subscribe: h => (u.add(h),
        () => {
            u.delete(h)
        }
        ),
        push: (h, p, y) => {
            const m = i.state[ea];
            p = ep(m + 1, p),
            d({
                task: () => {
                    a.pushState(h, p),
                    r({
                        type: "PUSH"
                    })
                }
                ,
                navigateOpts: y,
                type: "PUSH",
                path: h,
                state: p
            })
        }
        ,
        replace: (h, p, y) => {
            const m = i.state[ea];
            p = ep(m, p),
            d({
                task: () => {
                    a.replaceState(h, p),
                    r({
                        type: "REPLACE"
                    })
                }
                ,
                navigateOpts: y,
                type: "REPLACE",
                path: h,
                state: p
            })
        }
        ,
        go: (h, p) => {
            d({
                task: () => {
                    a.go(h),
                    c({
                        type: "GO",
                        index: h
                    })
                }
                ,
                navigateOpts: p,
                type: "GO"
            })
        }
        ,
        back: h => {
            d({
                task: () => {
                    a.back(h?.ignoreBlocker ?? !1),
                    c({
                        type: "BACK"
                    })
                }
                ,
                navigateOpts: h,
                type: "BACK"
            })
        }
        ,
        forward: h => {
            d({
                task: () => {
                    a.forward(h?.ignoreBlocker ?? !1),
                    c({
                        type: "FORWARD"
                    })
                }
                ,
                navigateOpts: h,
                type: "FORWARD"
            })
        }
        ,
        canGoBack: () => i.state[ea] !== 0,
        createHref: h => a.createHref(h),
        block: h => {
            if (!a.setBlockers)
                return () => {}
                ;
            const p = a.getBlockers?.() ?? [];
            return a.setBlockers([...p, h]),
            () => {
                const y = a.getBlockers?.() ?? [];
                a.setBlockers?.(y.filter(m => m !== h))
            }
        }
        ,
        flush: () => a.flush?.(),
        destroy: () => a.destroy?.(),
        notify: r
    }
}
function ep(a, i) {
    i || (i = {});
    const u = _c();
    return {
        ...i,
        key: u,
        __TSR_key: u,
        [ea]: a
    }
}
function cS(a) {
    const i = typeof document < "u" ? window : void 0
      , u = i.history.pushState
      , r = i.history.replaceState;
    let c = [];
    const d = () => c
      , h = k => c = k
      , p = (k => k)
      , y = ( () => vs(`${i.location.pathname}${i.location.search}${i.location.hash}`, i.history.state));
    if (!i.history.state?.__TSR_key && !i.history.state?.key) {
        const k = _c();
        i.history.replaceState({
            [ea]: 0,
            key: k,
            __TSR_key: k
        }, "")
    }
    let m = y(), S, g = !1, x = !1, _ = !1, w = !1;
    const N = () => m;
    let R, O;
    const Q = () => {
        R && (X._ignoreSubscribers = !0,
        (R.isPush ? i.history.pushState : i.history.replaceState)(R.state, "", R.href),
        X._ignoreSubscribers = !1,
        R = void 0,
        O = void 0,
        S = void 0)
    }
      , V = (k, F, ut) => {
        const tt = p(F);
        O || (S = m),
        m = vs(F, ut),
        R = {
            href: tt,
            state: ut,
            isPush: R?.isPush || k === "push"
        },
        O || (O = Promise.resolve().then( () => Q()))
    }
      , Z = k => {
        m = y(),
        X.notify({
            type: k
        })
    }
      , J = async () => {
        if (x) {
            x = !1;
            return
        }
        const k = y()
          , F = k.state[ea] - m.state[ea]
          , ut = F === 1
          , tt = F === -1
          , dt = !ut && !tt || g;
        g = !1;
        const St = dt ? "GO" : tt ? "BACK" : "FORWARD"
          , Yt = dt ? {
            type: "GO",
            index: F
        } : {
            type: tt ? "BACK" : "FORWARD"
        };
        if (_)
            _ = !1;
        else {
            const Ot = d();
            if (typeof document < "u" && Ot.length) {
                for (const B of Ot)
                    if (await B.blockerFn({
                        currentLocation: m,
                        nextLocation: k,
                        action: St
                    })) {
                        x = !0,
                        i.history.go(1),
                        X.notify(Yt);
                        return
                    }
            }
        }
        m = y(),
        X.notify(Yt)
    }
      , W = k => {
        if (w) {
            w = !1;
            return
        }
        let F = !1;
        const ut = d();
        if (typeof document < "u" && ut.length)
            for (const tt of ut) {
                const dt = tt.enableBeforeUnload ?? !0;
                if (dt === !0) {
                    F = !0;
                    break
                }
                if (typeof dt == "function" && dt() === !0) {
                    F = !0;
                    break
                }
            }
        if (F)
            return k.preventDefault(),
            k.returnValue = ""
    }
      , X = oS({
        getLocation: N,
        getLength: () => i.history.length,
        pushState: (k, F) => V("push", k, F),
        replaceState: (k, F) => V("replace", k, F),
        back: k => (k && (_ = !0),
        w = !0,
        i.history.back()),
        forward: k => {
            k && (_ = !0),
            w = !0,
            i.history.forward()
        }
        ,
        go: k => {
            g = !0,
            i.history.go(k)
        }
        ,
        createHref: k => p(k),
        flush: Q,
        destroy: () => {
            i.history.pushState = u,
            i.history.replaceState = r,
            i.removeEventListener(tp, W, {
                capture: !0
            }),
            i.removeEventListener($m, J)
        }
        ,
        onBlocked: () => {
            S && m !== S && (m = S)
        }
        ,
        getBlockers: d,
        setBlockers: h,
        notifyOnIndexChange: !1
    });
    return i.addEventListener(tp, W, {
        capture: !0
    }),
    i.addEventListener($m, J),
    i.history.pushState = function(...k) {
        const F = u.apply(i.history, k);
        return X._ignoreSubscribers || Z("PUSH"),
        F
    }
    ,
    i.history.replaceState = function(...k) {
        const F = r.apply(i.history, k);
        return X._ignoreSubscribers || Z("REPLACE"),
        F
    }
    ,
    X
}
function fS(a) {
    let i = a.replace(/[\x00-\x1f\x7f]/g, "");
    return i.startsWith("//") && (i = "/" + i.replace(/^\/+/, "")),
    i
}
function vs(a, i) {
    const u = fS(a)
      , r = u.indexOf("#")
      , c = u.indexOf("?")
      , d = _c();
    return {
        href: u,
        pathname: u.substring(0, r > 0 ? c > 0 ? Math.min(r, c) : r : c > 0 ? c : u.length),
        hash: r > -1 ? u.substring(r) : "",
        search: c > -1 ? u.slice(c, r === -1 ? void 0 : r) : "",
        state: i || {
            [ea]: 0,
            key: d,
            __TSR_key: d
        }
    }
}
function _c() {
    return (Math.random() + 1).toString(36).substring(7)
}
function dS(a) {
    return a instanceof Error ? {
        name: a.name,
        message: a.message
    } : {
        data: a
    }
}
function Ml(a, i) {
    const u = i
      , r = a;
    return {
        fromLocation: u,
        toLocation: r,
        pathChanged: u?.pathname !== r.pathname,
        hrefChanged: u?.href !== r.href,
        hashChanged: u?.hash !== r.hash
    }
}
var hS = class {
    constructor(a, i) {
        this.tempLocationKey = `${Math.round(Math.random() * 1e7)}`,
        this.resetNextScroll = !0,
        this.shouldViewTransition = void 0,
        this.isViewTransitionTypesSupported = void 0,
        this.subscribers = new Set,
        this.isScrollRestoring = !1,
        this.isScrollRestorationSetup = !1,
        this.startTransition = u => u(),
        this.update = u => {
            const r = this.options
              , c = this.basepath ?? r?.basepath ?? "/"
              , d = this.basepath === void 0
              , h = r?.rewrite;
            if (this.options = {
                ...r,
                ...u
            },
            this.isServer = this.options.isServer ?? typeof document > "u",
            this.protocolAllowlist = new Set(this.options.protocolAllowlist),
            this.options.pathParamsAllowedCharacters && (this.pathParamsDecoder = G0(this.options.pathParamsAllowedCharacters)),
            (!this.history || this.options.history && this.options.history !== this.history) && (this.options.history ? this.history = this.options.history : this.history = cS()),
            this.origin = this.options.origin,
            this.origin || (window?.origin && window.origin !== "null" ? this.origin = window.origin : this.origin = "http://localhost"),
            this.history && this.updateLatestLocation(),
            this.options.routeTree !== this.routeTree) {
                this.routeTree = this.options.routeTree;
                let S;
                this.resolvePathCache = Hi(1e3),
                S = this.buildRouteTree(),
                this.setRoutes(S)
            }
            if (!this.stores && this.latestLocation) {
                const S = this.getStoreConfig(this);
                this.batch = S.batch,
                this.stores = nS(pS(this.latestLocation), S),
                J0(this)
            }
            let p = !1;
            const y = this.options.basepath ?? "/"
              , m = this.options.rewrite;
            if (d || c !== y || h !== m) {
                this.basepath = y;
                const S = []
                  , g = Np(y);
                g && g !== "/" && S.push(eS({
                    basepath: y
                })),
                m && S.push(m),
                this.rewrite = S.length === 0 ? void 0 : S.length === 1 ? S[0] : tS(S),
                this.history && this.updateLatestLocation(),
                p = !0
            }
            p && this.stores && this.stores.location.setState( () => this.latestLocation),
            typeof window < "u" && "CSS"in window && typeof window.CSS?.supports == "function" && (this.isViewTransitionTypesSupported = window.CSS.supports("selector(:active-view-transition-type(a)"))
        }
        ,
        this.updateLatestLocation = () => {
            this.latestLocation = this.parseLocation(this.history.location, this.latestLocation)
        }
        ,
        this.buildRouteTree = () => {
            const u = L0(this.routeTree, this.options.caseSensitive, (r, c) => {
                r.init({
                    originalIndex: c
                })
            }
            );
            return this.options.routeMasks && z0(this.options.routeMasks, u.processedTree),
            u
        }
        ,
        this.subscribe = (u, r) => {
            const c = {
                eventType: u,
                fn: r
            };
            return this.subscribers.add(c),
            () => {
                this.subscribers.delete(c)
            }
        }
        ,
        this.emit = u => {
            this.subscribers.forEach(r => {
                r.eventType === u.type && r.fn(u)
            }
            )
        }
        ,
        this.parseLocation = (u, r) => {
            const c = ({pathname: y, search: m, hash: S, href: g, state: x}) => {
                if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(y)) {
                    const O = this.options.parseSearch(m)
                      , Q = this.options.stringifySearch(O);
                    return {
                        href: y + Q + S,
                        publicHref: y + Q + S,
                        pathname: Ai(y).path,
                        external: !1,
                        searchStr: Q,
                        search: Ea(r?.search, O),
                        hash: Ai(S.slice(1)).path,
                        state: Ra(r?.state, x)
                    }
                }
                const _ = new URL(g,this.origin)
                  , w = hc(this.rewrite, _)
                  , N = this.options.parseSearch(w.search)
                  , R = this.options.stringifySearch(N);
                return w.search = R,
                {
                    href: w.href.replace(w.origin, ""),
                    publicHref: g,
                    pathname: Ai(w.pathname).path,
                    external: !!this.rewrite && w.origin !== this.origin,
                    searchStr: R,
                    search: Ea(r?.search, N),
                    hash: Ai(w.hash.slice(1)).path,
                    state: Ra(r?.state, x)
                }
            }
              , d = c(u)
              , {__tempLocation: h, __tempKey: p} = d.state;
            if (h && (!p || p === this.tempLocationKey)) {
                const y = c(h);
                return y.state.key = d.state.key,
                y.state.__TSR_key = d.state.__TSR_key,
                delete y.state.__tempLocation,
                {
                    ...y,
                    maskedLocation: d
                }
            }
            return d
        }
        ,
        this.resolvePathWithBase = (u, r) => Y0({
            base: u,
            to: xc(r),
            trailingSlash: this.options.trailingSlash,
            cache: this.resolvePathCache
        }),
        this.matchRoutes = (u, r, c) => typeof u == "string" ? this.matchRoutesInternal({
            pathname: u,
            search: r
        }, c) : this.matchRoutesInternal(u, r),
        this.getMatchedRoutes = u => yS({
            pathname: u,
            routesById: this.routesById,
            processedTree: this.processedTree
        }),
        this.cancelMatch = u => {
            const r = this.getMatch(u);
            r && (r.abortController.abort(),
            clearTimeout(r._nonReactive.pendingTimeout),
            r._nonReactive.pendingTimeout = void 0)
        }
        ,
        this.cancelMatches = () => {
            this.stores.pendingMatchesId.state.forEach(u => {
                this.cancelMatch(u)
            }
            ),
            this.stores.matchesId.state.forEach(u => {
                if (this.stores.pendingMatchStoresById.has(u))
                    return;
                const r = this.stores.activeMatchStoresById.get(u)?.state;
                r && (r.status === "pending" || r.isFetching === "loader") && this.cancelMatch(u)
            }
            )
        }
        ,
        this.buildLocation = u => {
            const r = (d={}) => {
                const h = d._fromLocation || this.pendingBuiltLocation || this.latestLocation
                  , p = this.matchRoutesLightweight(h);
                d.from;
                const y = d.unsafeRelative === "path" ? h.pathname : d.from ?? p.fullPath
                  , m = this.resolvePathWithBase(y, ".")
                  , S = p.search
                  , g = Object.assign(Object.create(null), p.params)
                  , x = d.to ? this.resolvePathWithBase(m, `${d.to}`) : this.resolvePathWithBase(m, ".")
                  , _ = d.params === !1 || d.params === null ? Object.create(null) : (d.params ?? !0) === !0 ? g : Object.assign(g, Wn(d.params, g))
                  , w = this.getMatchedRoutes(x);
                let N = w.matchedRoutes;
                if ((!w.foundRoute || w.foundRoute.path !== "/" && w.routeParams["**"]) && this.options.notFoundRoute && (N = [...N, this.options.notFoundRoute]),
                Object.keys(_).length > 0)
                    for (const ut of N) {
                        const tt = ut.options.params?.stringify ?? ut.options.stringifyParams;
                        if (tt)
                            try {
                                Object.assign(_, tt(_))
                            } catch {}
                    }
                const R = u.leaveParams ? x : Ai(Qm({
                    path: x,
                    params: _,
                    decoder: this.pathParamsDecoder,
                    server: this.isServer
                }).interpolatedPath).path;
                let O = S;
                if (u._includeValidateSearch && this.options.search?.strict) {
                    const ut = {};
                    N.forEach(tt => {
                        if (tt.options.validateSearch)
                            try {
                                Object.assign(ut, ds(tt.options.validateSearch, {
                                    ...ut,
                                    ...O
                                }))
                            } catch {}
                    }
                    ),
                    O = ut
                }
                O = vS({
                    search: O,
                    dest: d,
                    destRoutes: N,
                    _includeValidateSearch: u._includeValidateSearch
                }),
                O = Ea(S, O);
                const Q = this.options.stringifySearch(O)
                  , V = d.hash === !0 ? h.hash : d.hash ? Wn(d.hash, h.hash) : void 0
                  , Z = V ? `#${V}` : "";
                let J = d.state === !0 ? h.state : d.state ? Wn(d.state, h.state) : {};
                J = Ra(h.state, J);
                const W = `${R}${Q}${Z}`;
                let X, k, F = !1;
                if (this.rewrite) {
                    const ut = new URL(W,this.origin)
                      , tt = Lp(this.rewrite, ut);
                    X = ut.href.replace(ut.origin, ""),
                    tt.origin !== this.origin ? (k = tt.href,
                    F = !0) : k = tt.pathname + tt.search + tt.hash
                } else
                    X = A0(W),
                    k = X;
                return {
                    publicHref: k,
                    href: X,
                    pathname: R,
                    search: O,
                    searchStr: Q,
                    state: J,
                    hash: V ?? "",
                    external: F,
                    unmaskOnReload: d.unmaskOnReload
                }
            }
              , c = (d={}, h) => {
                const p = r(d);
                let y = h ? r(h) : void 0;
                if (!y) {
                    const m = Object.create(null);
                    if (this.options.routeMasks) {
                        const S = C0(p.pathname, this.processedTree);
                        if (S) {
                            Object.assign(m, S.rawParams);
                            const {from: g, params: x, ..._} = S.route
                              , w = x === !1 || x === null ? Object.create(null) : (x ?? !0) === !0 ? m : Object.assign(m, Wn(x, m));
                            h = {
                                from: u.from,
                                ..._,
                                params: w
                            },
                            y = r(h)
                        }
                    }
                }
                return y && (p.maskedLocation = y),
                p
            }
            ;
            return u.mask ? c(u, {
                from: u.from,
                ...u.mask
            }) : c(u)
        }
        ,
        this.commitLocation = async ({viewTransition: u, ignoreBlocker: r, ...c}) => {
            const d = () => {
                const y = ["key", "__TSR_key", "__TSR_index", "__hashScrollIntoViewOptions"];
                y.forEach(S => {
                    c.state[S] = this.latestLocation.state[S]
                }
                );
                const m = Se(c.state, this.latestLocation.state);
                return y.forEach(S => {
                    delete c.state[S]
                }
                ),
                m
            }
              , h = ta(this.latestLocation.href) === ta(c.href);
            let p = this.commitLocationPromise;
            if (this.commitLocationPromise = za( () => {
                p?.resolve(),
                p = void 0
            }
            ),
            h && d())
                this.load();
            else {
                let {maskedLocation: y, hashScrollIntoView: m, ...S} = c;
                y && (S = {
                    ...y,
                    state: {
                        ...y.state,
                        __tempKey: void 0,
                        __tempLocation: {
                            ...S,
                            search: S.searchStr,
                            state: {
                                ...S.state,
                                __tempKey: void 0,
                                __tempLocation: void 0,
                                __TSR_key: void 0,
                                key: void 0
                            }
                        }
                    }
                },
                (S.unmaskOnReload ?? this.options.unmaskOnReload ?? !1) && (S.state.__tempKey = this.tempLocationKey)),
                S.state.__hashScrollIntoViewOptions = m ?? this.options.defaultHashScrollIntoView ?? !0,
                this.shouldViewTransition = u,
                this.history[c.replace ? "replace" : "push"](S.publicHref, S.state, {
                    ignoreBlocker: r
                })
            }
            return this.resetNextScroll = c.resetScroll ?? !0,
            this.history.subscribers.size || this.load(),
            this.commitLocationPromise
        }
        ,
        this.buildAndCommitLocation = ({replace: u, resetScroll: r, hashScrollIntoView: c, viewTransition: d, ignoreBlocker: h, href: p, ...y}={}) => {
            if (p) {
                const g = this.history.location.state.__TSR_index
                  , x = vs(p, {
                    __TSR_index: u ? g : g + 1
                })
                  , _ = new URL(x.pathname,this.origin);
                y.to = hc(this.rewrite, _).pathname,
                y.search = this.options.parseSearch(x.search),
                y.hash = x.hash.slice(1)
            }
            const m = this.buildLocation({
                ...y,
                _includeValidateSearch: !0
            });
            this.pendingBuiltLocation = m;
            const S = this.commitLocation({
                ...m,
                viewTransition: d,
                replace: u,
                resetScroll: r,
                hashScrollIntoView: c,
                ignoreBlocker: h
            });
            return Promise.resolve().then( () => {
                this.pendingBuiltLocation === m && (this.pendingBuiltLocation = void 0)
            }
            ),
            S
        }
        ,
        this.navigate = async ({to: u, reloadDocument: r, href: c, publicHref: d, ...h}) => {
            let p = !1;
            if (c)
                try {
                    new URL(`${c}`),
                    p = !0
                } catch {}
            if (p && !r && (r = !0),
            r) {
                if (u !== void 0 || !c) {
                    const m = this.buildLocation({
                        to: u,
                        ...h
                    });
                    c = c ?? m.publicHref,
                    d = d ?? m.publicHref
                }
                const y = !p && d ? d : c;
                if (ps(y, this.protocolAllowlist))
                    return Promise.resolve();
                if (!h.ignoreBlocker) {
                    const m = this.history.getBlockers?.() ?? [];
                    for (const S of m)
                        if (S?.blockerFn && await S.blockerFn({
                            currentLocation: this.latestLocation,
                            nextLocation: this.latestLocation,
                            action: "PUSH"
                        }))
                            return Promise.resolve()
                }
                return h.replace ? window.location.replace(y) : window.location.href = y,
                Promise.resolve()
            }
            return this.buildAndCommitLocation({
                ...h,
                href: c,
                to: u,
                _isNavigate: !0
            })
        }
        ,
        this.beforeLoad = () => {
            this.cancelMatches(),
            this.updateLatestLocation();
            const u = this.matchRoutes(this.latestLocation)
              , r = this.stores.cachedMatchesSnapshot.state.filter(c => !u.some(d => d.id === c.id));
            this.batch( () => {
                this.stores.status.setState( () => "pending"),
                this.stores.statusCode.setState( () => 200),
                this.stores.isLoading.setState( () => !0),
                this.stores.location.setState( () => this.latestLocation),
                this.stores.setPendingMatches(u),
                this.stores.setCachedMatches(r)
            }
            )
        }
        ,
        this.load = async u => {
            let r, c, d;
            const h = this.stores.resolvedLocation.state ?? this.stores.location.state;
            for (d = new Promise(y => {
                this.startTransition(async () => {
                    try {
                        this.beforeLoad();
                        const m = this.latestLocation
                          , S = this.stores.resolvedLocation.state
                          , g = Ml(m, S);
                        this.stores.redirect.state || this.emit({
                            type: "onBeforeNavigate",
                            ...g
                        }),
                        this.emit({
                            type: "onBeforeLoad",
                            ...g
                        }),
                        await Im({
                            router: this,
                            sync: u?.sync,
                            forceStaleReload: h.href === m.href,
                            matches: this.stores.pendingMatchesSnapshot.state,
                            location: m,
                            updateMatch: this.updateMatch,
                            onReady: async () => {
                                this.startTransition( () => {
                                    this.startViewTransition(async () => {
                                        let x = null
                                          , _ = null
                                          , w = null
                                          , N = null;
                                        this.batch( () => {
                                            const R = this.stores.pendingMatchesSnapshot.state
                                              , O = R.length
                                              , Q = this.stores.activeMatchesSnapshot.state;
                                            x = O ? Q.filter(J => !this.stores.pendingMatchStoresById.has(J.id)) : null;
                                            const V = new Set;
                                            for (const J of this.stores.pendingMatchStoresById.values())
                                                J.routeId && V.add(J.routeId);
                                            const Z = new Set;
                                            for (const J of this.stores.activeMatchStoresById.values())
                                                J.routeId && Z.add(J.routeId);
                                            _ = O ? Q.filter(J => !V.has(J.routeId)) : null,
                                            w = O ? R.filter(J => !Z.has(J.routeId)) : null,
                                            N = O ? R.filter(J => Z.has(J.routeId)) : Q,
                                            this.stores.isLoading.setState( () => !1),
                                            this.stores.loadedAt.setState( () => Date.now()),
                                            O && (this.stores.setActiveMatches(R),
                                            this.stores.setPendingMatches([]),
                                            this.stores.setCachedMatches([...this.stores.cachedMatchesSnapshot.state, ...x.filter(J => J.status !== "error" && J.status !== "notFound" && J.status !== "redirected")]),
                                            this.clearExpiredCache())
                                        }
                                        );
                                        for (const [R,O] of [[_, "onLeave"], [w, "onEnter"], [N, "onStay"]])
                                            if (R)
                                                for (const Q of R)
                                                    this.looseRoutesById[Q.routeId].options[O]?.(Q)
                                    }
                                    )
                                }
                                )
                            }
                        })
                    } catch (m) {
                        be(m) ? (r = m,
                        this.navigate({
                            ...r.options,
                            replace: !0,
                            ignoreBlocker: !0
                        })) : se(m) && (c = m);
                        const S = r ? r.status : c ? 404 : this.stores.activeMatchesSnapshot.state.some(g => g.status === "error") ? 500 : 200;
                        this.batch( () => {
                            this.stores.statusCode.setState( () => S),
                            this.stores.redirect.setState( () => r)
                        }
                        )
                    }
                    this.latestLoadPromise === d && (this.commitLocationPromise?.resolve(),
                    this.latestLoadPromise = void 0,
                    this.commitLocationPromise = void 0),
                    y()
                }
                )
            }
            ),
            this.latestLoadPromise = d,
            await d; this.latestLoadPromise && d !== this.latestLoadPromise; )
                await this.latestLoadPromise;
            let p;
            this.hasNotFoundMatch() ? p = 404 : this.stores.activeMatchesSnapshot.state.some(y => y.status === "error") && (p = 500),
            p !== void 0 && this.stores.statusCode.setState( () => p)
        }
        ,
        this.startViewTransition = u => {
            const r = this.shouldViewTransition ?? this.options.defaultViewTransition;
            if (this.shouldViewTransition = void 0,
            r && typeof document < "u" && "startViewTransition"in document && typeof document.startViewTransition == "function") {
                let c;
                if (typeof r == "object" && this.isViewTransitionTypesSupported) {
                    const d = this.latestLocation
                      , h = this.stores.resolvedLocation.state
                      , p = typeof r.types == "function" ? r.types(Ml(d, h)) : r.types;
                    if (p === !1) {
                        u();
                        return
                    }
                    c = {
                        update: u,
                        types: p
                    }
                } else
                    c = u;
                document.startViewTransition(c)
            } else
                u()
        }
        ,
        this.updateMatch = (u, r) => {
            this.startTransition( () => {
                const c = this.stores.pendingMatchStoresById.get(u);
                if (c) {
                    c.setState(r);
                    return
                }
                const d = this.stores.activeMatchStoresById.get(u);
                if (d) {
                    d.setState(r);
                    return
                }
                const h = this.stores.cachedMatchStoresById.get(u);
                if (h) {
                    const p = r(h.state);
                    p.status === "redirected" ? this.stores.cachedMatchStoresById.delete(u) && this.stores.cachedMatchesId.setState(y => y.filter(m => m !== u)) : h.setState( () => p)
                }
            }
            )
        }
        ,
        this.getMatch = u => this.stores.cachedMatchStoresById.get(u)?.state ?? this.stores.pendingMatchStoresById.get(u)?.state ?? this.stores.activeMatchStoresById.get(u)?.state,
        this.invalidate = u => {
            const r = c => u?.filter?.(c) ?? !0 ? {
                ...c,
                invalid: !0,
                ...u?.forcePending || c.status === "error" || c.status === "notFound" ? {
                    status: "pending",
                    error: void 0
                } : void 0
            } : c;
            return this.batch( () => {
                this.stores.setActiveMatches(this.stores.activeMatchesSnapshot.state.map(r)),
                this.stores.setCachedMatches(this.stores.cachedMatchesSnapshot.state.map(r)),
                this.stores.setPendingMatches(this.stores.pendingMatchesSnapshot.state.map(r))
            }
            ),
            this.shouldViewTransition = !1,
            this.load({
                sync: u?.sync
            })
        }
        ,
        this.getParsedLocationHref = u => u.publicHref || "/",
        this.resolveRedirect = u => {
            const r = u.headers.get("Location");
            if (!u.options.href || u.options._builtLocation) {
                const c = u.options._builtLocation ?? this.buildLocation(u.options)
                  , d = this.getParsedLocationHref(c);
                u.options.href = d,
                u.headers.set("Location", d)
            } else if (r)
                try {
                    const c = new URL(r);
                    if (this.origin && c.origin === this.origin) {
                        const d = c.pathname + c.search + c.hash;
                        u.options.href = d,
                        u.headers.set("Location", d)
                    }
                } catch {}
            if (u.options.href && !u.options._builtLocation && ps(u.options.href, this.protocolAllowlist))
                throw new Error("Redirect blocked: unsafe protocol");
            return u.headers.get("Location") || u.headers.set("Location", u.options.href),
            u
        }
        ,
        this.clearCache = u => {
            const r = u?.filter;
            r !== void 0 ? this.stores.setCachedMatches(this.stores.cachedMatchesSnapshot.state.filter(c => !r(c))) : this.stores.setCachedMatches([])
        }
        ,
        this.clearExpiredCache = () => {
            const u = Date.now()
              , r = c => {
                const d = this.looseRoutesById[c.routeId];
                if (!d.options.loader)
                    return !0;
                const h = (c.preload ? d.options.preloadGcTime ?? this.options.defaultPreloadGcTime : d.options.gcTime ?? this.options.defaultGcTime) ?? 300 * 1e3;
                return c.status === "error" ? !0 : u - c.updatedAt >= h
            }
            ;
            this.clearCache({
                filter: r
            })
        }
        ,
        this.loadRouteChunk = qi,
        this.preloadRoute = async u => {
            const r = u._builtLocation ?? this.buildLocation(u);
            let c = this.matchRoutes(r, {
                throwOnError: !0,
                preload: !0,
                dest: u
            });
            const d = new Set([...this.stores.matchesId.state, ...this.stores.pendingMatchesId.state])
              , h = new Set([...d, ...this.stores.cachedMatchesId.state])
              , p = c.filter(y => !h.has(y.id));
            if (p.length) {
                const y = this.stores.cachedMatchesSnapshot.state;
                this.stores.setCachedMatches([...y, ...p])
            }
            try {
                return c = await Im({
                    router: this,
                    matches: c,
                    location: r,
                    preload: !0,
                    updateMatch: (y, m) => {
                        d.has(y) ? c = c.map(S => S.id === y ? m(S) : S) : this.updateMatch(y, m)
                    }
                }),
                c
            } catch (y) {
                if (be(y))
                    return y.options.reloadDocument ? void 0 : await this.preloadRoute({
                        ...y.options,
                        _fromLocation: r
                    });
                se(y) || console.error(y);
                return
            }
        }
        ,
        this.matchRoute = (u, r) => {
            const c = {
                ...u,
                to: u.to ? this.resolvePathWithBase(u.from || "", u.to) : void 0,
                params: u.params || {},
                leaveParams: !0
            }
              , d = this.buildLocation(c);
            if (r?.pending && this.stores.status.state !== "pending")
                return !1;
            const h = (r?.pending === void 0 ? !this.stores.isLoading.state : r.pending) ? this.latestLocation : this.stores.resolvedLocation.state || this.stores.location.state
              , p = N0(d.pathname, r?.caseSensitive ?? !1, r?.fuzzy ?? !1, h.pathname, this.processedTree);
            return !p || u.params && !Se(p.rawParams, u.params, {
                partial: !0
            }) ? !1 : r?.includeSearch ?? !0 ? Se(h.search, d.search, {
                partial: !0
            }) ? p.rawParams : !1 : p.rawParams
        }
        ,
        this.hasNotFoundMatch = () => this.stores.activeMatchesSnapshot.state.some(u => u.status === "notFound" || u.globalNotFound),
        this.getStoreConfig = i,
        this.update({
            defaultPreloadDelay: 50,
            defaultPendingMs: 1e3,
            defaultPendingMinMs: 500,
            context: void 0,
            ...a,
            caseSensitive: a.caseSensitive ?? !1,
            notFoundMode: a.notFoundMode ?? "fuzzy",
            stringifySearch: a.stringifySearch ?? F0,
            parseSearch: a.parseSearch ?? P0,
            protocolAllowlist: a.protocolAllowlist ?? E0
        }),
        typeof document < "u" && (self.__TSR_ROUTER__ = this)
    }
    isShell() {
        return !!this.options.isShell
    }
    isPrerendering() {
        return !!this.options.isPrerendering
    }
    get state() {
        return this.stores.__store.state
    }
    setRoutes({routesById: a, routesByPath: i, processedTree: u}) {
        this.routesById = a,
        this.routesByPath = i,
        this.processedTree = u;
        const r = this.options.notFoundRoute;
        r && (r.init({
            originalIndex: 99999999999
        }),
        this.routesById[r.id] = r)
    }
    get looseRoutesById() {
        return this.routesById
    }
    getParentContext(a) {
        return a?.id ? a.context ?? this.options.context ?? void 0 : this.options.context ?? void 0
    }
    matchRoutesInternal(a, i) {
        const u = this.getMatchedRoutes(a.pathname)
          , {foundRoute: r, routeParams: c, parsedParams: d} = u;
        let {matchedRoutes: h} = u
          , p = !1;
        (r ? r.path !== "/" && c["**"] : ta(a.pathname)) && (this.options.notFoundRoute ? h = [...h, this.options.notFoundRoute] : p = !0);
        const y = p ? SS(this.options.notFoundMode, h) : void 0
          , m = new Array(h.length)
          , S = new Map;
        for (const g of this.stores.activeMatchStoresById.values())
            g.routeId && S.set(g.routeId, g.state);
        for (let g = 0; g < h.length; g++) {
            const x = h[g]
              , _ = m[g - 1];
            let w, N, R;
            {
                const St = _?.search ?? a.search
                  , Yt = _?._strictSearch ?? void 0;
                try {
                    const Ot = ds(x.options.validateSearch, {
                        ...St
                    }) ?? void 0;
                    w = {
                        ...St,
                        ...Ot
                    },
                    N = {
                        ...Yt,
                        ...Ot
                    },
                    R = void 0
                } catch (Ot) {
                    let B = Ot;
                    if (Ot instanceof gs || (B = new gs(Ot.message,{
                        cause: Ot
                    })),
                    i?.throwOnError)
                        throw B;
                    w = St,
                    N = {},
                    R = B
                }
            }
            const O = x.options.loaderDeps?.({
                search: w
            }) ?? ""
              , Q = O ? JSON.stringify(O) : ""
              , {interpolatedPath: V, usedParams: Z} = Qm({
                path: x.fullPath,
                params: c,
                decoder: this.pathParamsDecoder,
                server: this.isServer
            })
              , J = x.id + V + Q
              , W = this.getMatch(J)
              , X = S.get(x.id)
              , k = W?._strictParams ?? Z;
            let F;
            if (!W)
                try {
                    np(x, Z, d, k)
                } catch (St) {
                    if (se(St) || be(St) ? F = St : F = new mS(St.message,{
                        cause: St
                    }),
                    i?.throwOnError)
                        throw F
                }
            Object.assign(c, k);
            const ut = X ? "stay" : "enter";
            let tt;
            if (W)
                tt = {
                    ...W,
                    cause: ut,
                    params: X?.params ?? c,
                    _strictParams: k,
                    search: Ea(X ? X.search : W.search, w),
                    _strictSearch: N
                };
            else {
                const St = x.options.loader || x.options.beforeLoad || x.lazyFn || qp(x) ? "pending" : "success";
                tt = {
                    id: J,
                    ssr: x.options.ssr,
                    index: g,
                    routeId: x.id,
                    params: X?.params ?? c,
                    _strictParams: k,
                    pathname: V,
                    updatedAt: Date.now(),
                    search: X ? Ea(X.search, w) : w,
                    _strictSearch: N,
                    searchError: void 0,
                    status: St,
                    isFetching: !1,
                    error: void 0,
                    paramsError: F,
                    __routeContext: void 0,
                    _nonReactive: {
                        loadPromise: za()
                    },
                    __beforeLoadContext: void 0,
                    context: {},
                    abortController: new AbortController,
                    fetchCount: 0,
                    cause: ut,
                    loaderDeps: X ? Ra(X.loaderDeps, O) : O,
                    invalid: !1,
                    preload: !1,
                    links: void 0,
                    scripts: void 0,
                    headScripts: void 0,
                    meta: void 0,
                    staticData: x.options.staticData || {},
                    fullPath: x.fullPath
                }
            }
            i?.preload || (tt.globalNotFound = y === x.id),
            tt.searchError = R;
            const dt = this.getParentContext(_);
            tt.context = {
                ...dt,
                ...tt.__routeContext,
                ...tt.__beforeLoadContext
            },
            m[g] = tt
        }
        for (let g = 0; g < m.length; g++) {
            const x = m[g]
              , _ = this.looseRoutesById[x.routeId]
              , w = this.getMatch(x.id)
              , N = S.get(x.routeId);
            if (x.params = N ? Ea(N.params, c) : c,
            !w) {
                const R = m[g - 1]
                  , O = this.getParentContext(R);
                if (_.options.context) {
                    const Q = {
                        deps: x.loaderDeps,
                        params: x.params,
                        context: O ?? {},
                        location: a,
                        navigate: V => this.navigate({
                            ...V,
                            _fromLocation: a
                        }),
                        buildLocation: this.buildLocation,
                        cause: x.cause,
                        abortController: x.abortController,
                        preload: !!x.preload,
                        matches: m,
                        routeId: _.id
                    };
                    x.__routeContext = _.options.context(Q) ?? void 0
                }
                x.context = {
                    ...O,
                    ...x.__routeContext,
                    ...x.__beforeLoadContext
                }
            }
        }
        return m
    }
    matchRoutesLightweight(a) {
        const {matchedRoutes: i, routeParams: u, parsedParams: r} = this.getMatchedRoutes(a.pathname)
          , c = Ui(i)
          , d = {
            ...a.search
        };
        for (const S of i)
            try {
                Object.assign(d, ds(S.options.validateSearch, d))
            } catch {}
        const h = Ui(this.stores.matchesId.state)
          , p = h && this.stores.activeMatchStoresById.get(h)?.state
          , y = p && p.routeId === c.id && p.pathname === a.pathname;
        let m;
        if (y)
            m = p.params;
        else {
            const S = Object.assign(Object.create(null), u);
            for (const g of i)
                try {
                    np(g, u, r ?? {}, S)
                } catch {}
            m = S
        }
        return {
            matchedRoutes: i,
            fullPath: c.fullPath,
            search: d,
            params: m
        }
    }
}
  , gs = class extends Error {
}
  , mS = class extends Error {
}
;
function pS(a) {
    return {
        loadedAt: 0,
        isLoading: !1,
        isTransitioning: !1,
        status: "idle",
        resolvedLocation: void 0,
        location: a,
        matches: [],
        statusCode: 200
    }
}
function ds(a, i) {
    if (a == null)
        return {};
    if ("~standard"in a) {
        const u = a["~standard"].validate(i);
        if (u instanceof Promise)
            throw new gs("Async validation not supported");
        if (u.issues)
            throw new gs(JSON.stringify(u.issues, void 0, 2),{
                cause: u
            });
        return u.value
    }
    return "parse"in a ? a.parse(i) : typeof a == "function" ? a(i) : {}
}
function yS({pathname: a, routesById: i, processedTree: u}) {
    const r = Object.create(null)
      , c = ta(a);
    let d, h;
    const p = D0(c, u, !0);
    return p && (d = p.route,
    Object.assign(r, p.rawParams),
    h = Object.assign(Object.create(null), p.parsedParams)),
    {
        matchedRoutes: p?.branch || [i.__root__],
        routeParams: r,
        foundRoute: d,
        parsedParams: h
    }
}
function vS({search: a, dest: i, destRoutes: u, _includeValidateSearch: r}) {
    return gS(u)(a, i, r ?? !1)
}
function gS(a) {
    const i = {
        dest: null,
        _includeValidateSearch: !1,
        middlewares: []
    };
    for (const c of a) {
        if ("search"in c.options)
            c.options.search?.middlewares && i.middlewares.push(...c.options.search.middlewares);
        else if (c.options.preSearchFilters || c.options.postSearchFilters) {
            const d = ({search: h, next: p}) => {
                let y = h;
                "preSearchFilters"in c.options && c.options.preSearchFilters && (y = c.options.preSearchFilters.reduce( (S, g) => g(S), h));
                const m = p(y);
                return "postSearchFilters"in c.options && c.options.postSearchFilters ? c.options.postSearchFilters.reduce( (S, g) => g(S), m) : m
            }
            ;
            i.middlewares.push(d)
        }
        if (c.options.validateSearch) {
            const d = ({search: h, next: p}) => {
                const y = p(h);
                if (!i._includeValidateSearch)
                    return y;
                try {
                    return {
                        ...y,
                        ...ds(c.options.validateSearch, y) ?? void 0
                    }
                } catch {
                    return y
                }
            }
            ;
            i.middlewares.push(d)
        }
    }
    const u = ({search: c}) => {
        const d = i.dest;
        return d.search ? d.search === !0 ? c : Wn(d.search, c) : {}
    }
    ;
    i.middlewares.push(u);
    const r = (c, d, h) => {
        if (c >= h.length)
            return d;
        const p = h[c];
        return p({
            search: d,
            next: m => r(c + 1, m, h)
        })
    }
    ;
    return function(d, h, p) {
        return i.dest = h,
        i._includeValidateSearch = p,
        r(0, d, i.middlewares)
    }
}
function SS(a, i) {
    if (a !== "root")
        for (let u = i.length - 1; u >= 0; u--) {
            const r = i[u];
            if (r.children)
                return r.id
        }
    return wa
}
function np(a, i, u, r) {
    const c = a.options.params?.parse ?? a.options.parseParams;
    if (c)
        if (a.options.skipRouteOnParseError)
            for (const d in i)
                d in u && (r[d] = u[d]);
        else {
            const d = c(r);
            Object.assign(r, d)
        }
}
var We = Symbol.for("TSR_DEFERRED_PROMISE");
function bS(a, i) {
    const u = a;
    return u[We] || (u[We] = {
        status: "pending"
    },
    u.then(r => {
        u[We].status = "success",
        u[We].data = r
    }
    ).catch(r => {
        u[We].status = "error",
        u[We].error = {
            data: dS(r),
            __isServerError: !0
        }
    }
    )),
    u
}
var xS = "Error preloading route! ☝️";
function ap(a, i) {
    if (a)
        return typeof a == "string" ? a : a[i]
}
function _S(a) {
    return typeof a == "string" ? {
        href: a,
        crossOrigin: void 0
    } : a
}
var Yp = class {
    get to() {
        return this._to
    }
    get id() {
        return this._id
    }
    get path() {
        return this._path
    }
    get fullPath() {
        return this._fullPath
    }
    constructor(a) {
        if (this.init = i => {
            this.originalIndex = i.originalIndex;
            const u = this.options
              , r = !u?.path && !u?.id;
            this.parentRoute = this.options.getParentRoute?.(),
            r ? this._path = wa : this.parentRoute || xe();
            let c = r ? wa : u?.path;
            c && c !== "/" && (c = Cp(c));
            const d = u?.id || c;
            let h = r ? wa : cs([this.parentRoute.id === "__root__" ? "" : this.parentRoute.id, d]);
            c === "__root__" && (c = "/"),
            h !== "__root__" && (h = cs(["/", h]));
            const p = h === "__root__" ? "/" : cs([this.parentRoute.fullPath, c]);
            this._path = c,
            this._id = h,
            this._fullPath = p,
            this._to = ta(p)
        }
        ,
        this.addChildren = i => this._addFileChildren(i),
        this._addFileChildren = i => (Array.isArray(i) && (this.children = i),
        typeof i == "object" && i !== null && (this.children = Object.values(i)),
        this),
        this._addFileTypes = () => this,
        this.updateLoader = i => (Object.assign(this.options, i),
        this),
        this.update = i => (Object.assign(this.options, i),
        this),
        this.lazy = i => (this.lazyFn = i,
        this),
        this.redirect = i => jp({
            from: this.fullPath,
            ...i
        }),
        this.options = a || {},
        this.isRoot = !a?.getParentRoute,
        a?.id && a?.path)
            throw new Error("Route cannot have both an 'id' and a 'path' option.")
    }
}
  , ES = class extends Yp {
    constructor(a) {
        super(a)
    }
}
;
function RS(a) {
    if (typeof document < "u" && document.querySelector) {
        const i = a.stores.location.state
          , u = i.state.__hashScrollIntoViewOptions ?? !0;
        if (u && i.hash !== "") {
            const r = document.getElementById(i.hash);
            r && r.scrollIntoView(u)
        }
    }
}
var TS = (a => (a[a.AggregateError = 1] = "AggregateError",
a[a.ArrowFunction = 2] = "ArrowFunction",
a[a.ErrorPrototypeStack = 4] = "ErrorPrototypeStack",
a[a.ObjectAssign = 8] = "ObjectAssign",
a[a.BigIntTypedArray = 16] = "BigIntTypedArray",
a[a.RegExp = 32] = "RegExp",
a))(TS || {})
  , xn = Symbol.asyncIterator
  , Gp = Symbol.hasInstance
  , Al = Symbol.isConcatSpreadable
  , _n = Symbol.iterator
  , Xp = Symbol.match
  , Vp = Symbol.matchAll
  , Qp = Symbol.replace
  , Zp = Symbol.search
  , Kp = Symbol.species
  , Jp = Symbol.split
  , kp = Symbol.toPrimitive
  , wl = Symbol.toStringTag
  , Pp = Symbol.unscopables
  , Fp = {
    [xn]: 0,
    [Gp]: 1,
    [Al]: 2,
    [_n]: 3,
    [Xp]: 4,
    [Vp]: 5,
    [Qp]: 6,
    [Zp]: 7,
    [Kp]: 8,
    [Jp]: 9,
    [kp]: 10,
    [wl]: 11,
    [Pp]: 12
}
  , MS = {
    0: xn,
    1: Gp,
    2: Al,
    3: _n,
    4: Xp,
    5: Vp,
    6: Qp,
    7: Zp,
    8: Kp,
    9: Jp,
    10: kp,
    11: wl,
    12: Pp
}
  , b = void 0
  , AS = {
    2: !0,
    3: !1,
    1: b,
    0: null,
    4: -0,
    5: Number.POSITIVE_INFINITY,
    6: Number.NEGATIVE_INFINITY,
    7: Number.NaN
}
  , wS = {
    0: "Error",
    1: "EvalError",
    2: "RangeError",
    3: "ReferenceError",
    4: "SyntaxError",
    5: "TypeError",
    6: "URIError"
}
  , OS = {
    0: Error,
    1: EvalError,
    2: RangeError,
    3: ReferenceError,
    4: SyntaxError,
    5: TypeError,
    6: URIError
};
function Rt(a, i, u, r, c, d, h, p, y, m, S, g) {
    return {
        t: a,
        i,
        s: u,
        c: r,
        m: c,
        p: d,
        e: h,
        a: p,
        f: y,
        b: m,
        o: S,
        l: g
    }
}
function na(a) {
    return Rt(2, b, a, b, b, b, b, b, b, b, b, b)
}
var Ip = na(2)
  , Wp = na(3)
  , zS = na(1)
  , CS = na(0)
  , NS = na(4)
  , DS = na(5)
  , jS = na(6)
  , LS = na(7);
function US(a) {
    switch (a) {
    case '"':
        return '\\"';
    case "\\":
        return "\\\\";
    case `
`:
        return "\\n";
    case "\r":
        return "\\r";
    case "\b":
        return "\\b";
    case "	":
        return "\\t";
    case "\f":
        return "\\f";
    case "<":
        return "\\x3C";
    case "\u2028":
        return "\\u2028";
    case "\u2029":
        return "\\u2029";
    default:
        return b
    }
}
function aa(a) {
    let i = "", u = 0, r;
    for (let c = 0, d = a.length; c < d; c++)
        r = US(a[c]),
        r && (i += a.slice(u, c) + r,
        u = c + 1);
    return u === 0 ? i = a : i += a.slice(u),
    i
}
function BS(a) {
    switch (a) {
    case "\\\\":
        return "\\";
    case '\\"':
        return '"';
    case "\\n":
        return `
`;
    case "\\r":
        return "\r";
    case "\\b":
        return "\b";
    case "\\t":
        return "	";
    case "\\f":
        return "\f";
    case "\\x3C":
        return "<";
    case "\\u2028":
        return "\u2028";
    case "\\u2029":
        return "\u2029";
    default:
        return a
    }
}
function Ca(a) {
    return a.replace(/(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g, BS)
}
var rs = "__SEROVAL_REFS__"
  , $p = new Map
  , Tl = new Map;
function ty(a) {
    return $p.has(a)
}
function HS(a) {
    return Tl.has(a)
}
function qS(a) {
    if (ty(a))
        return $p.get(a);
    throw new y1(a)
}
function YS(a) {
    if (HS(a))
        return Tl.get(a);
    throw new v1(a)
}
typeof globalThis < "u" ? Object.defineProperty(globalThis, rs, {
    value: Tl,
    configurable: !0,
    writable: !1,
    enumerable: !1
}) : typeof window < "u" ? Object.defineProperty(window, rs, {
    value: Tl,
    configurable: !0,
    writable: !1,
    enumerable: !1
}) : typeof self < "u" ? Object.defineProperty(self, rs, {
    value: Tl,
    configurable: !0,
    writable: !1,
    enumerable: !1
}) : typeof global < "u" && Object.defineProperty(global, rs, {
    value: Tl,
    configurable: !0,
    writable: !1,
    enumerable: !1
});
function Ec(a) {
    return a instanceof EvalError ? 1 : a instanceof RangeError ? 2 : a instanceof ReferenceError ? 3 : a instanceof SyntaxError ? 4 : a instanceof TypeError ? 5 : a instanceof URIError ? 6 : 0
}
function GS(a) {
    let i = wS[Ec(a)];
    return a.name !== i ? {
        name: a.name
    } : a.constructor.name !== i ? {
        name: a.constructor.name
    } : {}
}
function ey(a, i) {
    let u = GS(a)
      , r = Object.getOwnPropertyNames(a);
    for (let c = 0, d = r.length, h; c < d; c++)
        h = r[c],
        h !== "name" && h !== "message" && (h === "stack" ? i & 4 && (u = u || {},
        u[h] = a[h]) : (u = u || {},
        u[h] = a[h]));
    return u
}
function ny(a) {
    return Object.isFrozen(a) ? 3 : Object.isSealed(a) ? 2 : Object.isExtensible(a) ? 0 : 1
}
function XS(a) {
    switch (a) {
    case Number.POSITIVE_INFINITY:
        return DS;
    case Number.NEGATIVE_INFINITY:
        return jS
    }
    return a !== a ? LS : Object.is(a, -0) ? NS : Rt(0, b, a, b, b, b, b, b, b, b, b, b)
}
function ay(a) {
    return Rt(1, b, aa(a), b, b, b, b, b, b, b, b, b)
}
function VS(a) {
    return Rt(3, b, "" + a, b, b, b, b, b, b, b, b, b)
}
function QS(a) {
    return Rt(4, a, b, b, b, b, b, b, b, b, b, b)
}
function ZS(a, i) {
    let u = i.valueOf();
    return Rt(5, a, u !== u ? "" : i.toISOString(), b, b, b, b, b, b, b, b, b)
}
function KS(a, i) {
    return Rt(6, a, b, aa(i.source), i.flags, b, b, b, b, b, b, b)
}
function JS(a, i) {
    return Rt(17, a, Fp[i], b, b, b, b, b, b, b, b, b)
}
function kS(a, i) {
    return Rt(18, a, aa(qS(i)), b, b, b, b, b, b, b, b, b)
}
function PS(a, i, u) {
    return Rt(25, a, u, aa(i), b, b, b, b, b, b, b, b)
}
function FS(a, i, u) {
    return Rt(9, a, b, b, b, b, b, u, b, b, ny(i), b)
}
function IS(a, i) {
    return Rt(21, a, b, b, b, b, b, b, i, b, b, b)
}
function WS(a, i, u) {
    return Rt(15, a, b, i.constructor.name, b, b, b, b, u, i.byteOffset, b, i.length)
}
function $S(a, i, u) {
    return Rt(16, a, b, i.constructor.name, b, b, b, b, u, i.byteOffset, b, i.byteLength)
}
function t1(a, i, u) {
    return Rt(20, a, b, b, b, b, b, b, u, i.byteOffset, b, i.byteLength)
}
function e1(a, i, u) {
    return Rt(13, a, Ec(i), b, aa(i.message), u, b, b, b, b, b, b)
}
function n1(a, i, u) {
    return Rt(14, a, Ec(i), b, aa(i.message), u, b, b, b, b, b, b)
}
function a1(a, i) {
    return Rt(7, a, b, b, b, b, b, i, b, b, b, b)
}
function l1(a, i) {
    return Rt(28, b, b, b, b, b, b, [a, i], b, b, b, b)
}
function i1(a, i) {
    return Rt(30, b, b, b, b, b, b, [a, i], b, b, b, b)
}
function u1(a, i, u) {
    return Rt(31, a, b, b, b, b, b, u, i, b, b, b)
}
function s1(a, i) {
    return Rt(32, a, b, b, b, b, b, b, i, b, b, b)
}
function r1(a, i) {
    return Rt(33, a, b, b, b, b, b, b, i, b, b, b)
}
function o1(a, i) {
    return Rt(34, a, b, b, b, b, b, b, i, b, b, b)
}
function c1(a, i, u, r) {
    return Rt(35, a, u, b, b, b, b, i, b, b, b, r)
}
var f1 = {
    parsing: 1,
    serialization: 2,
    deserialization: 3
};
function d1(a) {
    return `Seroval Error (step: ${f1[a]})`
}
var h1 = (a, i) => d1(a)
  , ly = class extends Error {
    constructor(a, i) {
        super(h1(a)),
        this.cause = i
    }
}
  , lp = class extends ly {
    constructor(a) {
        super("parsing", a)
    }
}
  , m1 = class extends ly {
    constructor(a) {
        super("deserialization", a)
    }
}
;
function En(a) {
    return `Seroval Error (specific: ${a})`
}
var Rs = class extends Error {
    constructor(i) {
        super(En(1)),
        this.value = i
    }
}
  , iy = class extends Error {
    constructor(i) {
        super(En(2))
    }
}
  , p1 = class extends Error {
    constructor(a) {
        super(En(3))
    }
}
  , Gi = class extends Error {
    constructor(a) {
        super(En(4))
    }
}
  , y1 = class extends Error {
    constructor(a) {
        super(En(5)),
        this.value = a
    }
}
  , v1 = class extends Error {
    constructor(a) {
        super(En(6))
    }
}
  , g1 = class extends Error {
    constructor(a) {
        super(En(7))
    }
}
  , la = class extends Error {
    constructor(a) {
        super(En(8))
    }
}
  , S1 = class extends Error {
    constructor(i) {
        super(En(9))
    }
}
  , b1 = class {
    constructor(a, i) {
        this.value = a,
        this.replacement = i
    }
}
  , Ts = () => {
    let a = {
        p: 0,
        s: 0,
        f: 0
    };
    return a.p = new Promise( (i, u) => {
        a.s = i,
        a.f = u
    }
    ),
    a
}
  , x1 = (a, i) => {
    a.s(i),
    a.p.s = 1,
    a.p.v = i
}
  , _1 = (a, i) => {
    a.f(i),
    a.p.s = 2,
    a.p.v = i
}
;
Ts.toString();
x1.toString();
_1.toString();
var E1 = () => {
    let a = []
      , i = []
      , u = !0
      , r = !1
      , c = 0
      , d = (y, m, S) => {
        for (S = 0; S < c; S++)
            i[S] && i[S][m](y)
    }
      , h = (y, m, S, g) => {
        for (m = 0,
        S = a.length; m < S; m++)
            g = a[m],
            !u && m === S - 1 ? y[r ? "return" : "throw"](g) : y.next(g)
    }
      , p = (y, m) => (u && (m = c++,
    i[m] = y),
    h(y),
    () => {
        u && (i[m] = i[c],
        i[c--] = void 0)
    }
    );
    return {
        __SEROVAL_STREAM__: !0,
        on: y => p(y),
        next: y => {
            u && (a.push(y),
            d(y, "next"))
        }
        ,
        throw: y => {
            u && (a.push(y),
            d(y, "throw"),
            u = !1,
            r = !1,
            i.length = 0)
        }
        ,
        return: y => {
            u && (a.push(y),
            d(y, "return"),
            u = !1,
            r = !0,
            i.length = 0)
        }
    }
}
  , R1 = a => i => () => {
    let u = 0
      , r = {
        [a]: () => r,
        next: () => {
            if (u > i.d)
                return {
                    done: !0,
                    value: void 0
                };
            let c = u++
              , d = i.v[c];
            if (c === i.t)
                throw d;
            return {
                done: c === i.d,
                value: d
            }
        }
    };
    return r
}
  , T1 = (a, i) => u => () => {
    let r = 0
      , c = -1
      , d = !1
      , h = []
      , p = []
      , y = (S=0, g=p.length) => {
        for (; S < g; S++)
            p[S].s({
                done: !0,
                value: void 0
            })
    }
    ;
    u.on({
        next: S => {
            let g = p.shift();
            g && g.s({
                done: !1,
                value: S
            }),
            h.push(S)
        }
        ,
        throw: S => {
            let g = p.shift();
            g && g.f(S),
            y(),
            c = h.length,
            d = !0,
            h.push(S)
        }
        ,
        return: S => {
            let g = p.shift();
            g && g.s({
                done: !0,
                value: S
            }),
            y(),
            c = h.length,
            h.push(S)
        }
    });
    let m = {
        [a]: () => m,
        next: () => {
            if (c === -1) {
                let x = r++;
                if (x >= h.length) {
                    let _ = i();
                    return p.push(_),
                    _.p
                }
                return {
                    done: !1,
                    value: h[x]
                }
            }
            if (r > c)
                return {
                    done: !0,
                    value: void 0
                };
            let S = r++
              , g = h[S];
            if (S !== c)
                return {
                    done: !1,
                    value: g
                };
            if (d)
                throw g;
            return {
                done: !0,
                value: g
            }
        }
    };
    return m
}
  , uy = a => {
    let i = atob(a)
      , u = i.length
      , r = new Uint8Array(u);
    for (let c = 0; c < u; c++)
        r[c] = i.charCodeAt(c);
    return r.buffer
}
;
uy.toString();
function M1(a) {
    return "__SEROVAL_SEQUENCE__"in a
}
function sy(a, i, u) {
    return {
        __SEROVAL_SEQUENCE__: !0,
        v: a,
        t: i,
        d: u
    }
}
function A1(a) {
    let i = []
      , u = -1
      , r = -1
      , c = a[_n]();
    for (; ; )
        try {
            let d = c.next();
            if (i.push(d.value),
            d.done) {
                r = i.length - 1;
                break
            }
        } catch (d) {
            u = i.length,
            i.push(d)
        }
    return sy(i, u, r)
}
var w1 = R1(_n);
function O1(a) {
    return w1(a)
}
var z1 = {}
  , C1 = {}
  , N1 = {
    0: {},
    1: {},
    2: {},
    3: {},
    4: {},
    5: {}
};
function Ms(a) {
    return "__SEROVAL_STREAM__"in a
}
function Na() {
    return E1()
}
function D1(a) {
    let i = Na()
      , u = a[xn]();
    async function r() {
        try {
            let c = await u.next();
            c.done ? i.return(c.value) : (i.next(c.value),
            await r())
        } catch (c) {
            i.throw(c)
        }
    }
    return r().catch( () => {}
    ),
    i
}
var j1 = T1(xn, Ts);
function L1(a) {
    return j1(a)
}
async function U1(a) {
    try {
        return [1, await a]
    } catch (i) {
        return [0, i]
    }
}
function B1(a, i) {
    return {
        plugins: i.plugins,
        mode: a,
        marked: new Set,
        features: 63 ^ (i.disabledFeatures || 0),
        refs: i.refs || new Map,
        depthLimit: i.depthLimit || 1e3
    }
}
function hs(a, i) {
    a.marked.add(i)
}
function H1(a, i) {
    let u = a.refs.size;
    return a.refs.set(i, u),
    u
}
function As(a, i) {
    let u = a.refs.get(i);
    return u != null ? (hs(a, u),
    {
        type: 1,
        value: QS(u)
    }) : {
        type: 0,
        value: H1(a, i)
    }
}
function Rc(a, i) {
    let u = As(a, i);
    return u.type === 1 ? u : ty(i) ? {
        type: 2,
        value: kS(u.value, i)
    } : u
}
function Aa(a, i) {
    let u = Rc(a, i);
    if (u.type !== 0)
        return u.value;
    if (i in Fp)
        return JS(u.value, i);
    throw new Rs(i)
}
function ws(a, i) {
    let u = As(a, N1[i]);
    return u.type === 1 ? u.value : Rt(26, u.value, i, b, b, b, b, b, b, b, b, b)
}
function q1(a) {
    let i = As(a, z1);
    return i.type === 1 ? i.value : Rt(27, i.value, b, b, b, b, b, b, Aa(a, _n), b, b, b)
}
function Y1(a) {
    let i = As(a, C1);
    return i.type === 1 ? i.value : Rt(29, i.value, b, b, b, b, b, [ws(a, 1), Aa(a, xn)], b, b, b, b)
}
function G1(a, i, u, r) {
    return Rt(u ? 11 : 10, a, b, b, b, r, b, b, b, b, ny(i), b)
}
function X1(a, i, u, r) {
    return Rt(8, i, b, b, b, b, {
        k: u,
        v: r
    }, b, ws(a, 0), b, b, b)
}
function V1(a, i, u) {
    let r = new Uint8Array(u)
      , c = "";
    for (let d = 0, h = r.length; d < h; d++)
        c += String.fromCharCode(r[d]);
    return Rt(19, i, aa(btoa(c)), b, b, b, b, b, ws(a, 5), b, b, b)
}
function Q1(a, i) {
    return {
        base: B1(a, i),
        child: void 0
    }
}
var Z1 = class {
    constructor(a, i) {
        this._p = a,
        this.depth = i
    }
    parse(a) {
        return Wt(this._p, this.depth, a)
    }
}
;
async function K1(a, i, u) {
    let r = [];
    for (let c = 0, d = u.length; c < d; c++)
        c in u ? r[c] = await Wt(a, i, u[c]) : r[c] = 0;
    return r
}
async function J1(a, i, u, r) {
    return FS(u, r, await K1(a, i, r))
}
async function Tc(a, i, u) {
    let r = Object.entries(u)
      , c = []
      , d = [];
    for (let h = 0, p = r.length; h < p; h++)
        c.push(aa(r[h][0])),
        d.push(await Wt(a, i, r[h][1]));
    return _n in u && (c.push(Aa(a.base, _n)),
    d.push(l1(q1(a.base), await Wt(a, i, A1(u))))),
    xn in u && (c.push(Aa(a.base, xn)),
    d.push(i1(Y1(a.base), await Wt(a, i, D1(u))))),
    wl in u && (c.push(Aa(a.base, wl)),
    d.push(ay(u[wl]))),
    Al in u && (c.push(Aa(a.base, Al)),
    d.push(u[Al] ? Ip : Wp)),
    {
        k: c,
        v: d
    }
}
async function ac(a, i, u, r, c) {
    return G1(u, r, c, await Tc(a, i, r))
}
async function k1(a, i, u, r) {
    return IS(u, await Wt(a, i, r.valueOf()))
}
async function P1(a, i, u, r) {
    return WS(u, r, await Wt(a, i, r.buffer))
}
async function F1(a, i, u, r) {
    return $S(u, r, await Wt(a, i, r.buffer))
}
async function I1(a, i, u, r) {
    return t1(u, r, await Wt(a, i, r.buffer))
}
async function ip(a, i, u, r) {
    let c = ey(r, a.base.features);
    return e1(u, r, c ? await Tc(a, i, c) : b)
}
async function W1(a, i, u, r) {
    let c = ey(r, a.base.features);
    return n1(u, r, c ? await Tc(a, i, c) : b)
}
async function $1(a, i, u, r) {
    let c = []
      , d = [];
    for (let[h,p] of r.entries())
        c.push(await Wt(a, i, h)),
        d.push(await Wt(a, i, p));
    return X1(a.base, u, c, d)
}
async function tb(a, i, u, r) {
    let c = [];
    for (let d of r.keys())
        c.push(await Wt(a, i, d));
    return a1(u, c)
}
async function ry(a, i, u, r) {
    let c = a.base.plugins;
    if (c)
        for (let d = 0, h = c.length; d < h; d++) {
            let p = c[d];
            if (p.parse.async && p.test(r))
                return PS(u, p.tag, await p.parse.async(r, new Z1(a,i), {
                    id: u
                }))
        }
    return b
}
async function eb(a, i, u, r) {
    let[c,d] = await U1(r);
    return Rt(12, u, c, b, b, b, b, b, await Wt(a, i, d), b, b, b)
}
function nb(a, i, u, r, c) {
    let d = []
      , h = u.on({
        next: p => {
            hs(this.base, i),
            Wt(this, a, p).then(y => {
                d.push(s1(i, y))
            }
            , y => {
                c(y),
                h()
            }
            )
        }
        ,
        throw: p => {
            hs(this.base, i),
            Wt(this, a, p).then(y => {
                d.push(r1(i, y)),
                r(d),
                h()
            }
            , y => {
                c(y),
                h()
            }
            )
        }
        ,
        return: p => {
            hs(this.base, i),
            Wt(this, a, p).then(y => {
                d.push(o1(i, y)),
                r(d),
                h()
            }
            , y => {
                c(y),
                h()
            }
            )
        }
    })
}
async function ab(a, i, u, r) {
    return u1(u, ws(a.base, 4), await new Promise(nb.bind(a, i, u, r)))
}
async function lb(a, i, u, r) {
    let c = [];
    for (let d = 0, h = r.v.length; d < h; d++)
        c[d] = await Wt(a, i, r.v[d]);
    return c1(u, c, r.t, r.d)
}
async function ib(a, i, u, r) {
    if (Array.isArray(r))
        return J1(a, i, u, r);
    if (Ms(r))
        return ab(a, i, u, r);
    if (M1(r))
        return lb(a, i, u, r);
    let c = r.constructor;
    if (c === b1)
        return Wt(a, i, r.replacement);
    let d = await ry(a, i, u, r);
    if (d)
        return d;
    switch (c) {
    case Object:
        return ac(a, i, u, r, !1);
    case b:
        return ac(a, i, u, r, !0);
    case Date:
        return ZS(u, r);
    case Error:
    case EvalError:
    case RangeError:
    case ReferenceError:
    case SyntaxError:
    case TypeError:
    case URIError:
        return ip(a, i, u, r);
    case Number:
    case Boolean:
    case String:
    case BigInt:
        return k1(a, i, u, r);
    case ArrayBuffer:
        return V1(a.base, u, r);
    case Int8Array:
    case Int16Array:
    case Int32Array:
    case Uint8Array:
    case Uint16Array:
    case Uint32Array:
    case Uint8ClampedArray:
    case Float32Array:
    case Float64Array:
        return P1(a, i, u, r);
    case DataView:
        return I1(a, i, u, r);
    case Map:
        return $1(a, i, u, r);
    case Set:
        return tb(a, i, u, r)
    }
    if (c === Promise || r instanceof Promise)
        return eb(a, i, u, r);
    let h = a.base.features;
    if (h & 32 && c === RegExp)
        return KS(u, r);
    if (h & 16)
        switch (c) {
        case BigInt64Array:
        case BigUint64Array:
            return F1(a, i, u, r)
        }
    if (h & 1 && typeof AggregateError < "u" && (c === AggregateError || r instanceof AggregateError))
        return W1(a, i, u, r);
    if (r instanceof Error)
        return ip(a, i, u, r);
    if (_n in r || xn in r)
        return ac(a, i, u, r, !!c);
    throw new Rs(r)
}
async function ub(a, i, u) {
    let r = Rc(a.base, u);
    if (r.type !== 0)
        return r.value;
    let c = await ry(a, i, r.value, u);
    if (c)
        return c;
    throw new Rs(u)
}
async function Wt(a, i, u) {
    switch (typeof u) {
    case "boolean":
        return u ? Ip : Wp;
    case "undefined":
        return zS;
    case "string":
        return ay(u);
    case "number":
        return XS(u);
    case "bigint":
        return VS(u);
    case "object":
        {
            if (u) {
                let r = Rc(a.base, u);
                return r.type === 0 ? await ib(a, i + 1, r.value, u) : r.value
            }
            return CS
        }
    case "symbol":
        return Aa(a.base, u);
    case "function":
        return ub(a, i, u);
    default:
        throw new Rs(u)
    }
}
async function sb(a, i) {
    try {
        return await Wt(a, 0, i)
    } catch (u) {
        throw u instanceof lp ? u : new lp(u)
    }
}
var rb = (a => (a[a.Vanilla = 1] = "Vanilla",
a[a.Cross = 2] = "Cross",
a))(rb || {});
function oy(a, i) {
    for (let u = 0, r = i.length; u < r; u++) {
        let c = i[u];
        a.has(c) || (a.add(c),
        c.extends && oy(a, c.extends))
    }
}
function cy(a) {
    if (a) {
        let i = new Set;
        return oy(i, a),
        [...i]
    }
}
function ob(a) {
    switch (a) {
    case "Int8Array":
        return Int8Array;
    case "Int16Array":
        return Int16Array;
    case "Int32Array":
        return Int32Array;
    case "Uint8Array":
        return Uint8Array;
    case "Uint16Array":
        return Uint16Array;
    case "Uint32Array":
        return Uint32Array;
    case "Uint8ClampedArray":
        return Uint8ClampedArray;
    case "Float32Array":
        return Float32Array;
    case "Float64Array":
        return Float64Array;
    case "BigInt64Array":
        return BigInt64Array;
    case "BigUint64Array":
        return BigUint64Array;
    default:
        throw new g1(a)
    }
}
var cb = 1e6
  , fb = 1e4
  , db = 2e4;
function fy(a, i) {
    switch (i) {
    case 3:
        return Object.freeze(a);
    case 1:
        return Object.preventExtensions(a);
    case 2:
        return Object.seal(a);
    default:
        return a
    }
}
var hb = 1e3;
function mb(a, i) {
    var u;
    return {
        mode: a,
        plugins: i.plugins,
        refs: i.refs || new Map,
        features: (u = i.features) != null ? u : 63 ^ (i.disabledFeatures || 0),
        depthLimit: i.depthLimit || hb
    }
}
function pb(a) {
    return {
        mode: 2,
        base: mb(2, a),
        child: b
    }
}
var yb = class {
    constructor(a, i) {
        this._p = a,
        this.depth = i
    }
    deserialize(a) {
        return jt(this._p, this.depth, a)
    }
}
;
function dy(a, i) {
    if (i < 0 || !Number.isFinite(i) || !Number.isInteger(i))
        throw new la({
            t: 4,
            i
        });
    if (a.refs.has(i))
        throw new Error("Conflicted ref id: " + i)
}
function vb(a, i, u) {
    return dy(a.base, i),
    a.state.marked.has(i) && a.base.refs.set(i, u),
    u
}
function gb(a, i, u) {
    return dy(a.base, i),
    a.base.refs.set(i, u),
    u
}
function $t(a, i, u) {
    return a.mode === 1 ? vb(a, i, u) : gb(a, i, u)
}
function pc(a, i, u) {
    if (Object.hasOwn(i, u))
        return i[u];
    throw new la(a)
}
function Sb(a, i) {
    return $t(a, i.i, YS(Ca(i.s)))
}
function bb(a, i, u) {
    let r = u.a
      , c = r.length
      , d = $t(a, u.i, new Array(c));
    for (let h = 0, p; h < c; h++)
        p = r[h],
        p && (d[h] = jt(a, i, p));
    return fy(d, u.o),
    d
}
function xb(a) {
    switch (a) {
    case "constructor":
    case "__proto__":
    case "prototype":
    case "__defineGetter__":
    case "__defineSetter__":
    case "__lookupGetter__":
    case "__lookupSetter__":
        return !1;
    default:
        return !0
    }
}
function _b(a) {
    switch (a) {
    case xn:
    case Al:
    case wl:
    case _n:
        return !0;
    default:
        return !1
    }
}
function up(a, i, u) {
    xb(i) ? a[i] = u : Object.defineProperty(a, i, {
        value: u,
        configurable: !0,
        enumerable: !0,
        writable: !0
    })
}
function Eb(a, i, u, r, c) {
    if (typeof r == "string")
        up(u, r, jt(a, i, c));
    else {
        let d = jt(a, i, r);
        switch (typeof d) {
        case "string":
            up(u, d, jt(a, i, c));
            break;
        case "symbol":
            _b(d) && (u[d] = jt(a, i, c));
            break;
        default:
            throw new la(r)
        }
    }
}
function hy(a, i, u, r) {
    let c = u.k;
    if (c.length > 0)
        for (let d = 0, h = u.v, p = c.length; d < p; d++)
            Eb(a, i, r, c[d], h[d]);
    return r
}
function Rb(a, i, u) {
    let r = $t(a, u.i, u.t === 10 ? {} : Object.create(null));
    return hy(a, i, u.p, r),
    fy(r, u.o),
    r
}
function Tb(a, i) {
    return $t(a, i.i, new Date(i.s))
}
function Mb(a, i) {
    if (a.base.features & 32) {
        let u = Ca(i.c);
        if (u.length > db)
            throw new la(i);
        return $t(a, i.i, new RegExp(u,i.m))
    }
    throw new iy(i)
}
function Ab(a, i, u) {
    let r = $t(a, u.i, new Set);
    for (let c = 0, d = u.a, h = d.length; c < h; c++)
        r.add(jt(a, i, d[c]));
    return r
}
function wb(a, i, u) {
    let r = $t(a, u.i, new Map);
    for (let c = 0, d = u.e.k, h = u.e.v, p = d.length; c < p; c++)
        r.set(jt(a, i, d[c]), jt(a, i, h[c]));
    return r
}
function Ob(a, i) {
    if (i.s.length > cb)
        throw new la(i);
    return $t(a, i.i, uy(Ca(i.s)))
}
function zb(a, i, u) {
    var r;
    let c = ob(u.c)
      , d = jt(a, i, u.f)
      , h = (r = u.b) != null ? r : 0;
    if (h < 0 || h > d.byteLength)
        throw new la(u);
    return $t(a, u.i, new c(d,h,u.l))
}
function Cb(a, i, u) {
    var r;
    let c = jt(a, i, u.f)
      , d = (r = u.b) != null ? r : 0;
    if (d < 0 || d > c.byteLength)
        throw new la(u);
    return $t(a, u.i, new DataView(c,d,u.l))
}
function my(a, i, u, r) {
    if (u.p) {
        let c = hy(a, i, u.p, {});
        Object.defineProperties(r, Object.getOwnPropertyDescriptors(c))
    }
    return r
}
function Nb(a, i, u) {
    let r = $t(a, u.i, new AggregateError([],Ca(u.m)));
    return my(a, i, u, r)
}
function Db(a, i, u) {
    let r = pc(u, OS, u.s)
      , c = $t(a, u.i, new r(Ca(u.m)));
    return my(a, i, u, c)
}
function jb(a, i, u) {
    let r = Ts()
      , c = $t(a, u.i, r.p)
      , d = jt(a, i, u.f);
    return u.s ? r.s(d) : r.f(d),
    c
}
function Lb(a, i, u) {
    return $t(a, u.i, Object(jt(a, i, u.f)))
}
function Ub(a, i, u) {
    let r = a.base.plugins;
    if (r) {
        let c = Ca(u.c);
        for (let d = 0, h = r.length; d < h; d++) {
            let p = r[d];
            if (p.tag === c)
                return $t(a, u.i, p.deserialize(u.s, new yb(a,i), {
                    id: u.i
                }))
        }
    }
    throw new p1(u.c)
}
function Bb(a, i) {
    return $t(a, i.i, $t(a, i.s, Ts()).p)
}
function Hb(a, i, u) {
    let r = a.base.refs.get(u.i);
    if (r)
        return r.s(jt(a, i, u.a[1])),
        b;
    throw new Gi("Promise")
}
function qb(a, i, u) {
    let r = a.base.refs.get(u.i);
    if (r)
        return r.f(jt(a, i, u.a[1])),
        b;
    throw new Gi("Promise")
}
function Yb(a, i, u) {
    jt(a, i, u.a[0]);
    let r = jt(a, i, u.a[1]);
    return O1(r)
}
function Gb(a, i, u) {
    jt(a, i, u.a[0]);
    let r = jt(a, i, u.a[1]);
    return L1(r)
}
function Xb(a, i, u) {
    let r = $t(a, u.i, Na())
      , c = u.a
      , d = c.length;
    if (d)
        for (let h = 0; h < d; h++)
            jt(a, i, c[h]);
    return r
}
function Vb(a, i, u) {
    let r = a.base.refs.get(u.i);
    if (r && Ms(r))
        return r.next(jt(a, i, u.f)),
        b;
    throw new Gi("Stream")
}
function Qb(a, i, u) {
    let r = a.base.refs.get(u.i);
    if (r && Ms(r))
        return r.throw(jt(a, i, u.f)),
        b;
    throw new Gi("Stream")
}
function Zb(a, i, u) {
    let r = a.base.refs.get(u.i);
    if (r && Ms(r))
        return r.return(jt(a, i, u.f)),
        b;
    throw new Gi("Stream")
}
function Kb(a, i, u) {
    return jt(a, i, u.f),
    b
}
function Jb(a, i, u) {
    return jt(a, i, u.a[1]),
    b
}
function kb(a, i, u) {
    let r = $t(a, u.i, sy([], u.s, u.l));
    for (let c = 0, d = u.a.length; c < d; c++)
        r.v[c] = jt(a, i, u.a[c]);
    return r
}
function jt(a, i, u) {
    if (i > a.base.depthLimit)
        throw new S1(a.base.depthLimit);
    switch (i += 1,
    u.t) {
    case 2:
        return pc(u, AS, u.s);
    case 0:
        return Number(u.s);
    case 1:
        return Ca(String(u.s));
    case 3:
        if (String(u.s).length > fb)
            throw new la(u);
        return BigInt(u.s);
    case 4:
        return a.base.refs.get(u.i);
    case 18:
        return Sb(a, u);
    case 9:
        return bb(a, i, u);
    case 10:
    case 11:
        return Rb(a, i, u);
    case 5:
        return Tb(a, u);
    case 6:
        return Mb(a, u);
    case 7:
        return Ab(a, i, u);
    case 8:
        return wb(a, i, u);
    case 19:
        return Ob(a, u);
    case 16:
    case 15:
        return zb(a, i, u);
    case 20:
        return Cb(a, i, u);
    case 14:
        return Nb(a, i, u);
    case 13:
        return Db(a, i, u);
    case 12:
        return jb(a, i, u);
    case 17:
        return pc(u, MS, u.s);
    case 21:
        return Lb(a, i, u);
    case 25:
        return Ub(a, i, u);
    case 22:
        return Bb(a, u);
    case 23:
        return Hb(a, i, u);
    case 24:
        return qb(a, i, u);
    case 28:
        return Yb(a, i, u);
    case 30:
        return Gb(a, i, u);
    case 31:
        return Xb(a, i, u);
    case 32:
        return Vb(a, i, u);
    case 33:
        return Qb(a, i, u);
    case 34:
        return Zb(a, i, u);
    case 27:
        return Kb(a, i, u);
    case 29:
        return Jb(a, i, u);
    case 35:
        return kb(a, i, u);
    default:
        throw new iy(u)
    }
}
function Pb(a, i) {
    try {
        return jt(a, 0, i)
    } catch (u) {
        throw new m1(u)
    }
}
var Fb = () => T;
Fb.toString();
function lc(a, i) {
    let u = cy(i.plugins)
      , r = pb({
        plugins: u,
        refs: i.refs,
        features: i.features,
        disabledFeatures: i.disabledFeatures,
        depthLimit: i.depthLimit
    });
    return Pb(r, a)
}
async function Ib(a, i={}) {
    let u = cy(i.plugins)
      , r = Q1(1, {
        plugins: u,
        disabledFeatures: i.disabledFeatures
    });
    return {
        t: await sb(r, a),
        f: r.base.features,
        m: Array.from(r.base.marked)
    }
}
function Wb(a) {
    return {
        tag: "$TSR/t/" + a.key,
        test: a.test,
        parse: {
            sync(i, u) {
                return u.parse(a.toSerializable(i))
            },
            async async(i, u) {
                return await u.parse(a.toSerializable(i))
            },
            stream(i, u) {
                return u.parse(a.toSerializable(i))
            }
        },
        serialize: void 0,
        deserialize(i, u) {
            return a.fromSerializable(u.deserialize(i))
        }
    }
}
var $b = class {
    constructor(a, i) {
        this.stream = a,
        this.hint = i?.hint ?? "binary"
    }
}
  , Ss = globalThis.Buffer
  , py = !!Ss && typeof Ss.from == "function";
function yy(a) {
    if (a.length === 0)
        return "";
    if (py)
        return Ss.from(a).toString("base64");
    const i = 32768
      , u = [];
    for (let r = 0; r < a.length; r += i) {
        const c = a.subarray(r, r + i);
        u.push(String.fromCharCode.apply(null, c))
    }
    return btoa(u.join(""))
}
function vy(a) {
    if (a.length === 0)
        return new Uint8Array(0);
    if (py) {
        const r = Ss.from(a, "base64");
        return new Uint8Array(r.buffer,r.byteOffset,r.byteLength)
    }
    const i = atob(a)
      , u = new Uint8Array(i.length);
    for (let r = 0; r < i.length; r++)
        u[r] = i.charCodeAt(r);
    return u
}
var Ci = Object.create(null)
  , Ni = Object.create(null)
  , tx = a => new ReadableStream({
    start(i) {
        a.on({
            next(u) {
                try {
                    i.enqueue(vy(u))
                } catch {}
            },
            throw(u) {
                i.error(u)
            },
            return() {
                try {
                    i.close()
                } catch {}
            }
        })
    }
})
  , ex = new TextEncoder
  , nx = a => new ReadableStream({
    start(i) {
        a.on({
            next(u) {
                try {
                    typeof u == "string" ? i.enqueue(ex.encode(u)) : i.enqueue(vy(u.$b64))
                } catch {}
            },
            throw(u) {
                i.error(u)
            },
            return() {
                try {
                    i.close()
                } catch {}
            }
        })
    }
})
  , ax = "(s=>new ReadableStream({start(c){s.on({next(b){try{const d=atob(b),a=new Uint8Array(d.length);for(let i=0;i<d.length;i++)a[i]=d.charCodeAt(i);c.enqueue(a)}catch(_){}},throw(e){c.error(e)},return(){try{c.close()}catch(_){}}})}}))"
  , lx = "(s=>{const e=new TextEncoder();return new ReadableStream({start(c){s.on({next(v){try{if(typeof v==='string'){c.enqueue(e.encode(v))}else{const d=atob(v.$b64),a=new Uint8Array(d.length);for(let i=0;i<d.length;i++)a[i]=d.charCodeAt(i);c.enqueue(a)}}catch(_){}},throw(x){c.error(x)},return(){try{c.close()}catch(_){}}})}})})";
function sp(a) {
    const i = Na()
      , u = a.getReader();
    return (async () => {
        try {
            for (; ; ) {
                const {done: r, value: c} = await u.read();
                if (r) {
                    i.return(void 0);
                    break
                }
                i.next(yy(c))
            }
        } catch (r) {
            i.throw(r)
        } finally {
            u.releaseLock()
        }
    }
    )(),
    i
}
function rp(a) {
    const i = Na()
      , u = a.getReader()
      , r = new TextDecoder("utf-8",{
        fatal: !0
    });
    return (async () => {
        try {
            for (; ; ) {
                const {done: c, value: d} = await u.read();
                if (c) {
                    try {
                        const h = r.decode();
                        h.length > 0 && i.next(h)
                    } catch {}
                    i.return(void 0);
                    break
                }
                try {
                    const h = r.decode(d, {
                        stream: !0
                    });
                    h.length > 0 && i.next(h)
                } catch {
                    i.next({
                        $b64: yy(d)
                    })
                }
            }
        } catch (c) {
            i.throw(c)
        } finally {
            u.releaseLock()
        }
    }
    )(),
    i
}
var ix = {
    tag: "tss/RawStream",
    extends: [{
        tag: "tss/RawStreamFactory",
        test(a) {
            return a === Ci
        },
        parse: {
            sync() {},
            async() {
                return Promise.resolve(void 0)
            },
            stream() {}
        },
        serialize() {
            return ax
        },
        deserialize() {
            return Ci
        }
    }, {
        tag: "tss/RawStreamFactoryText",
        test(a) {
            return a === Ni
        },
        parse: {
            sync() {},
            async() {
                return Promise.resolve(void 0)
            },
            stream() {}
        },
        serialize() {
            return lx
        },
        deserialize() {
            return Ni
        }
    }],
    test(a) {
        return a instanceof $b
    },
    parse: {
        sync(a, i) {
            const u = a.hint === "text" ? Ni : Ci;
            return {
                hint: a.hint,
                factory: i.parse(u),
                stream: i.parse(Na())
            }
        },
        async async(a, i) {
            const u = a.hint === "text" ? Ni : Ci
              , r = a.hint === "text" ? rp(a.stream) : sp(a.stream);
            return {
                hint: a.hint,
                factory: await i.parse(u),
                stream: await i.parse(r)
            }
        },
        stream(a, i) {
            const u = a.hint === "text" ? Ni : Ci
              , r = a.hint === "text" ? rp(a.stream) : sp(a.stream);
            return {
                hint: a.hint,
                factory: i.parse(u),
                stream: i.parse(r)
            }
        }
    },
    serialize(a, i) {
        return "(" + i.serialize(a.factory) + ")(" + i.serialize(a.stream) + ")"
    },
    deserialize(a, i) {
        const u = i.deserialize(a.stream);
        return a.hint === "text" ? nx(u) : tx(u)
    }
};
function ux(a) {
    return {
        tag: "tss/RawStream",
        test: () => !1,
        parse: {},
        serialize() {
            throw new Error("RawStreamDeserializePlugin.serialize should not be called. Client only deserializes.")
        },
        deserialize(i) {
            return a(i.streamId)
        }
    }
}
var sx = {
    tag: "$TSR/Error",
    test(a) {
        return a instanceof Error
    },
    parse: {
        sync(a, i) {
            return {
                message: i.parse(a.message)
            }
        },
        async async(a, i) {
            return {
                message: await i.parse(a.message)
            }
        },
        stream(a, i) {
            return {
                message: i.parse(a.message)
            }
        }
    },
    serialize(a, i) {
        return "new Error(" + i.serialize(a.message) + ")"
    },
    deserialize(a, i) {
        return new Error(i.deserialize(a.message))
    }
}
  , In = {}
  , gy = a => new ReadableStream({
    start: i => {
        a.on({
            next: u => {
                try {
                    i.enqueue(u)
                } catch {}
            }
            ,
            throw: u => {
                i.error(u)
            }
            ,
            return: () => {
                try {
                    i.close()
                } catch {}
            }
        })
    }
})
  , rx = {
    tag: "seroval-plugins/web/ReadableStreamFactory",
    test(a) {
        return a === In
    },
    parse: {
        sync() {
            return In
        },
        async async() {
            return await Promise.resolve(In)
        },
        stream() {
            return In
        }
    },
    serialize() {
        return gy.toString()
    },
    deserialize() {
        return In
    }
};
function op(a) {
    let i = Na()
      , u = a.getReader();
    async function r() {
        try {
            let c = await u.read();
            c.done ? i.return(c.value) : (i.next(c.value),
            await r())
        } catch (c) {
            i.throw(c)
        }
    }
    return r().catch( () => {}
    ),
    i
}
var ox = {
    tag: "seroval/plugins/web/ReadableStream",
    extends: [rx],
    test(a) {
        return typeof ReadableStream > "u" ? !1 : a instanceof ReadableStream
    },
    parse: {
        sync(a, i) {
            return {
                factory: i.parse(In),
                stream: i.parse(Na())
            }
        },
        async async(a, i) {
            return {
                factory: await i.parse(In),
                stream: await i.parse(op(a))
            }
        },
        stream(a, i) {
            return {
                factory: i.parse(In),
                stream: i.parse(op(a))
            }
        }
    },
    serialize(a, i) {
        return "(" + i.serialize(a.factory) + ")(" + i.serialize(a.stream) + ")"
    },
    deserialize(a, i) {
        let u = i.deserialize(a.stream);
        return gy(u)
    }
}
  , cx = ox
  , fx = [sx, ix, cx];
function dx() {
    return [...Ap()?.serializationAdapters?.map(Wb) ?? [], ...fx]
}
var cp = new TextDecoder
  , hx = new Uint8Array(0)
  , fp = 16 * 1024 * 1024
  , dp = 32 * 1024 * 1024
  , hp = 1024
  , mp = 1e5;
function mx(a) {
    const i = new Map
      , u = new Map
      , r = new Set;
    let c = !1, d = null, h = 0, p;
    const y = new ReadableStream({
        start(g) {
            p = g
        },
        cancel() {
            c = !0;
            try {
                d?.cancel()
            } catch {}
            i.forEach(g => {
                try {
                    g.error(new Error("Framed response cancelled"))
                } catch {}
            }
            ),
            i.clear(),
            u.clear(),
            r.clear()
        }
    });
    function m(g) {
        const x = u.get(g);
        if (x)
            return x;
        if (r.has(g))
            return new ReadableStream({
                start(w) {
                    w.close()
                }
            });
        if (u.size >= hp)
            throw new Error(`Too many raw streams in framed response (max ${hp})`);
        const _ = new ReadableStream({
            start(w) {
                i.set(g, w)
            },
            cancel() {
                r.add(g),
                i.delete(g),
                u.delete(g)
            }
        });
        return u.set(g, _),
        _
    }
    function S(g) {
        return m(g),
        i.get(g)
    }
    return (async () => {
        const g = a.getReader();
        d = g;
        const x = [];
        let _ = 0;
        function w() {
            if (_ < 9)
                return null;
            const R = x[0];
            if (R.length >= 9)
                return {
                    type: R[0],
                    streamId: (R[1] << 24 | R[2] << 16 | R[3] << 8 | R[4]) >>> 0,
                    length: (R[5] << 24 | R[6] << 16 | R[7] << 8 | R[8]) >>> 0
                };
            const O = new Uint8Array(9);
            let Q = 0
              , V = 9;
            for (let Z = 0; Z < x.length && V > 0; Z++) {
                const J = x[Z]
                  , W = Math.min(J.length, V);
                O.set(J.subarray(0, W), Q),
                Q += W,
                V -= W
            }
            return {
                type: O[0],
                streamId: (O[1] << 24 | O[2] << 16 | O[3] << 8 | O[4]) >>> 0,
                length: (O[5] << 24 | O[6] << 16 | O[7] << 8 | O[8]) >>> 0
            }
        }
        function N(R) {
            if (R === 0)
                return hx;
            const O = new Uint8Array(R);
            let Q = 0
              , V = R;
            for (; V > 0 && x.length > 0; ) {
                const Z = x[0];
                if (!Z)
                    break;
                const J = Math.min(Z.length, V);
                O.set(Z.subarray(0, J), Q),
                Q += J,
                V -= J,
                J === Z.length ? x.shift() : x[0] = Z.subarray(J)
            }
            return _ -= R,
            O
        }
        try {
            for (; ; ) {
                const {done: R, value: O} = await g.read();
                if (c || R)
                    break;
                if (O) {
                    if (_ + O.length > dp)
                        throw new Error(`Framed response buffer exceeded ${dp} bytes`);
                    for (x.push(O),
                    _ += O.length; ; ) {
                        const Q = w();
                        if (!Q)
                            break;
                        const {type: V, streamId: Z, length: J} = Q;
                        if (V !== bn.JSON && V !== bn.CHUNK && V !== bn.END && V !== bn.ERROR)
                            throw new Error(`Unknown frame type: ${V}`);
                        if (V === bn.JSON) {
                            if (Z !== 0)
                                throw new Error("Invalid JSON frame streamId (expected 0)")
                        } else if (Z === 0)
                            throw new Error("Invalid raw frame streamId (expected non-zero)");
                        if (J > fp)
                            throw new Error(`Frame payload too large: ${J} bytes (max ${fp})`);
                        const W = 9 + J;
                        if (_ < W)
                            break;
                        if (++h > mp)
                            throw new Error(`Too many frames in framed response (max ${mp})`);
                        N(9);
                        const X = N(J);
                        switch (V) {
                        case bn.JSON:
                            try {
                                p.enqueue(cp.decode(X))
                            } catch {}
                            break;
                        case bn.CHUNK:
                            {
                                const k = S(Z);
                                k && k.enqueue(X);
                                break
                            }
                        case bn.END:
                            {
                                const k = S(Z);
                                if (r.add(Z),
                                k) {
                                    try {
                                        k.close()
                                    } catch {}
                                    i.delete(Z)
                                }
                                break
                            }
                        case bn.ERROR:
                            {
                                const k = S(Z);
                                if (r.add(Z),
                                k) {
                                    const F = cp.decode(X);
                                    k.error(new Error(F)),
                                    i.delete(Z)
                                }
                                break
                            }
                        }
                    }
                }
            }
            if (_ !== 0)
                throw new Error("Incomplete frame at end of framed response");
            try {
                p.close()
            } catch {}
            i.forEach(R => {
                try {
                    R.close()
                } catch {}
            }
            ),
            i.clear()
        } catch (R) {
            try {
                p.error(R)
            } catch {}
            i.forEach(O => {
                try {
                    O.error(R)
                } catch {}
            }
            ),
            i.clear()
        } finally {
            try {
                g.releaseLock()
            } catch {}
            d = null
        }
    }
    )(),
    {
        getOrCreateStream: m,
        jsonChunks: y
    }
}
var Ol = null
  , px = Object.prototype.hasOwnProperty;
function Sy(a) {
    for (const i in a)
        if (px.call(a, i))
            return !0;
    return !1
}
async function yx(a, i, u) {
    Ol || (Ol = dx());
    const r = i[0]
      , c = r.fetch ?? u
      , d = r.data instanceof FormData ? "formData" : "payload"
      , h = r.headers ? new Headers(r.headers) : new Headers;
    if (h.set("x-tsr-serverFn", "true"),
    d === "payload" && h.set("accept", `${m0}, application/x-ndjson, application/json`),
    r.method === "GET") {
        if (d === "formData")
            throw new Error("FormData is not supported with GET requests");
        const y = await by(r);
        if (y !== void 0) {
            const m = Dp({
                payload: y
            });
            a.includes("?") ? a += `&${m}` : a += `?${m}`
        }
    }
    let p;
    if (r.method === "POST") {
        const y = await vx(r);
        y?.contentType && h.set("content-type", y.contentType),
        p = y?.body
    }
    return await gx(async () => c(a, {
        method: r.method,
        headers: h,
        signal: r.signal,
        body: p
    }))
}
async function by(a) {
    let i = !1;
    const u = {};
    if (a.data !== void 0 && (i = !0,
    u.data = a.data),
    a.context && Sy(a.context) && (i = !0,
    u.context = a.context),
    i)
        return xy(u)
}
async function xy(a) {
    return JSON.stringify(await Promise.resolve(Ib(a, {
        plugins: Ol
    })))
}
async function vx(a) {
    if (a.data instanceof FormData) {
        let u;
        return a.context && Sy(a.context) && (u = await xy(a.context)),
        u !== void 0 && a.data.set(h0, u),
        {
            body: a.data
        }
    }
    const i = await by(a);
    if (i)
        return {
            body: i,
            contentType: "application/json"
        }
}
async function gx(a) {
    let i;
    try {
        i = await a()
    } catch (r) {
        if (r instanceof Response)
            i = r;
        else
            throw console.log(r),
            r
    }
    if (i.headers.get("x-tss-raw") === "true")
        return i;
    const u = i.headers.get("content-type");
    if (u || xe(),
    i.headers.get("x-tss-serialized")) {
        let r;
        if (u.includes("application/x-tss-framed")) {
            if (v0(u),
            !i.body)
                throw new Error("No response body for framed response");
            const {getOrCreateStream: c, jsonChunks: d} = mx(i.body)
              , h = [ux(c), ...Ol || []]
              , p = new Map;
            r = await bx({
                jsonStream: d,
                onMessage: y => lc(y, {
                    refs: p,
                    plugins: h
                }),
                onError(y, m) {
                    console.error(y, m)
                }
            })
        } else if (u.includes("application/x-ndjson")) {
            const c = new Map;
            r = await Sx({
                response: i,
                onMessage: d => lc(d, {
                    refs: c,
                    plugins: Ol
                }),
                onError(d, h) {
                    console.error(d, h)
                }
            })
        } else
            u.includes("application/json") && (r = lc(await i.json(), {
                plugins: Ol
            }));
        if (r || xe(),
        r instanceof Error)
            throw r;
        return r
    }
    if (u.includes("application/json")) {
        const r = await i.json()
          , c = $0(r);
        if (c)
            throw c;
        if (se(r))
            throw r;
        return r
    }
    if (!i.ok)
        throw new Error(await i.text());
    return i
}
async function Sx({response: a, onMessage: i, onError: u}) {
    if (!a.body)
        throw new Error("No response body");
    const r = a.body.pipeThrough(new TextDecoderStream).getReader();
    let c = "", d = !1, h;
    for (; !d; ) {
        const {value: p, done: y} = await r.read();
        if (p && (c += p),
        c.length === 0 && y)
            throw new Error("Stream ended before first object");
        if (c.endsWith(`
`)) {
            const m = c.split(`
`).filter(Boolean)
              , S = m[0];
            if (!S)
                throw new Error("No JSON line in the first chunk");
            h = JSON.parse(S),
            d = !0,
            c = m.slice(1).join(`
`)
        } else {
            const m = c.indexOf(`
`);
            if (m >= 0) {
                const S = c.slice(0, m).trim();
                c = c.slice(m + 1),
                S.length > 0 && (h = JSON.parse(S),
                d = !0)
            }
        }
    }
    return (async () => {
        try {
            for (; ; ) {
                const {value: p, done: y} = await r.read();
                p && (c += p);
                const m = c.lastIndexOf(`
`);
                if (m >= 0) {
                    const S = c.slice(0, m);
                    c = c.slice(m + 1);
                    const g = S.split(`
`).filter(Boolean);
                    for (const x of g)
                        try {
                            i(JSON.parse(x))
                        } catch (_) {
                            u?.(`Invalid JSON line: ${x}`, _)
                        }
                }
                if (y)
                    break
            }
        } catch (p) {
            u?.("Stream processing error:", p)
        }
    }
    )(),
    i(h)
}
async function bx({jsonStream: a, onMessage: i, onError: u}) {
    const r = a.getReader()
      , {value: c, done: d} = await r.read();
    if (d || !c)
        throw new Error("Stream ended before first object");
    const h = JSON.parse(c);
    return (async () => {
        try {
            for (; ; ) {
                const {value: p, done: y} = await r.read();
                if (y)
                    break;
                if (p)
                    try {
                        i(JSON.parse(p))
                    } catch (m) {
                        u?.(`Invalid JSON: ${p}`, m)
                    }
            }
        } catch (p) {
            u?.("Stream processing error:", p)
        }
    }
    )(),
    i(h)
}
function xx(a) {
    const i = "/_serverFn/" + a;
    return Object.assign( (...c) => {
        const d = Ap()?.serverFns?.fetch;
        return yx(i, c, d ?? fetch)
    }
    , {
        url: i,
        serverFnMeta: {
            id: a
        },
        [dc]: !0
    })
}
var _x = {
    key: "$TSS/serverfn",
    test: a => typeof a != "function" || !(dc in a) ? !1 : !!a[dc],
    toSerializable: ({serverFnMeta: a}) => ({
        functionId: a.id
    }),
    fromSerializable: ({functionId: a}) => xx(a)
};
function pp(a) {
    return a.replaceAll("\0", "/").replaceAll("�", "/")
}
function Ex(a, i) {
    a.id = i.i,
    a.__beforeLoadContext = i.b,
    a.loaderData = i.l,
    a.status = i.s,
    a.ssr = i.ssr,
    a.updatedAt = i.u,
    a.error = i.e,
    i.g !== void 0 && (a.globalNotFound = i.g)
}
async function Rx(a) {
    window.$_TSR || xe();
    const i = a.options.serializationAdapters;
    if (i?.length) {
        const R = new Map;
        i.forEach(O => {
            R.set(O.key, O.fromSerializable)
        }
        ),
        window.$_TSR.t = R,
        window.$_TSR.buffer.forEach(O => O())
    }
    window.$_TSR.initialized = !0,
    window.$_TSR.router || xe();
    const u = window.$_TSR.router;
    u.matches.forEach(R => {
        R.i = pp(R.i)
    }
    ),
    u.lastMatchId && (u.lastMatchId = pp(u.lastMatchId));
    const {manifest: r, dehydratedData: c, lastMatchId: d} = u;
    a.ssr = {
        manifest: r
    };
    const h = document.querySelector('meta[property="csp-nonce"]')?.content;
    a.options.ssr = {
        nonce: h
    };
    const p = a.matchRoutes(a.stores.location.state)
      , y = Promise.all(p.map(R => a.loadRouteChunk(a.looseRoutesById[R.routeId])));
    function m(R) {
        const O = a.looseRoutesById[R.routeId].options.pendingMinMs ?? a.options.defaultPendingMinMs;
        if (O) {
            const Q = za();
            R._nonReactive.minPendingPromise = Q,
            R._forcePending = !0,
            setTimeout( () => {
                Q.resolve(),
                a.updateMatch(R.id, V => (V._nonReactive.minPendingPromise = void 0,
                {
                    ...V,
                    _forcePending: void 0
                }))
            }
            , O)
        }
    }
    function S(R) {
        const O = a.looseRoutesById[R.routeId];
        O && (O.options.ssr = R.ssr)
    }
    let g;
    p.forEach(R => {
        const O = u.matches.find(Q => Q.i === R.id);
        if (!O) {
            R._nonReactive.dehydrated = !1,
            R.ssr = !1,
            S(R);
            return
        }
        Ex(R, O),
        S(R),
        R._nonReactive.dehydrated = R.ssr !== !1,
        (R.ssr === "data-only" || R.ssr === !1) && g === void 0 && (g = R.index,
        m(R))
    }
    ),
    a.stores.setActiveMatches(p),
    await a.options.hydrate?.(c);
    const x = a.stores.activeMatchesSnapshot.state
      , _ = a.stores.location.state;
    await Promise.all(x.map(async R => {
        try {
            const O = a.looseRoutesById[R.routeId]
              , Q = x[R.index - 1]?.context ?? a.options.context;
            if (O.options.context) {
                const W = {
                    deps: R.loaderDeps,
                    params: R.params,
                    context: Q ?? {},
                    location: _,
                    navigate: X => a.navigate({
                        ...X,
                        _fromLocation: _
                    }),
                    buildLocation: a.buildLocation,
                    cause: R.cause,
                    abortController: R.abortController,
                    preload: !1,
                    matches: p,
                    routeId: O.id
                };
                R.__routeContext = O.options.context(W) ?? void 0
            }
            R.context = {
                ...Q,
                ...R.__routeContext,
                ...R.__beforeLoadContext
            };
            const V = {
                ssr: a.options.ssr,
                matches: x,
                match: R,
                params: R.params,
                loaderData: R.loaderData
            }
              , Z = await O.options.head?.(V)
              , J = await O.options.scripts?.(V);
            R.meta = Z?.meta,
            R.links = Z?.links,
            R.headScripts = Z?.scripts,
            R.styles = Z?.styles,
            R.scripts = J
        } catch (O) {
            if (se(O))
                R.error = {
                    isNotFound: !0
                },
                console.error(`NotFound error during hydration for routeId: ${R.routeId}`, O);
            else
                throw R.error = O,
                console.error(`Error during hydration for route ${R.routeId}:`, O),
                O
        }
    }
    ));
    const w = p[p.length - 1].id !== d;
    if (!p.some(R => R.ssr === !1) && !w)
        return p.forEach(R => {
            R._nonReactive.dehydrated = void 0
        }
        ),
        a.stores.resolvedLocation.setState( () => a.stores.location.state),
        y;
    const N = Promise.resolve().then( () => a.load()).catch(R => {
        console.error("Error during router hydration:", R)
    }
    );
    if (w) {
        const R = p[1];
        R || xe(),
        m(R),
        R._displayPending = !0,
        R._nonReactive.displayPendingPromise = N,
        N.then( () => {
            a.batch( () => {
                a.stores.status.state === "pending" && a.batch( () => {
                    a.stores.status.setState( () => "idle"),
                    a.stores.resolvedLocation.setState( () => a.stores.location.state)
                }
                ),
                a.updateMatch(R.id, O => ({
                    ...O,
                    _displayPending: void 0,
                    displayPendingPromise: void 0
                }))
            }
            )
        }
        )
    }
    return y
}
var bs = nt.use
  , ji = typeof window < "u" ? nt.useLayoutEffect : nt.useEffect;
function ic(a) {
    const i = nt.useRef({
        value: a,
        prev: null
    })
      , u = i.current.value;
    return a !== u && (i.current = {
        value: a,
        prev: u
    }),
    i.current.prev
}
function Tx(a, i, u={}, r={}) {
    nt.useEffect( () => {
        if (!a.current || r.disabled || typeof IntersectionObserver != "function")
            return;
        const c = new IntersectionObserver( ([d]) => {
            i(d)
        }
        ,u);
        return c.observe(a.current),
        () => {
            c.disconnect()
        }
    }
    , [i, u, r.disabled, a])
}
function Mx(a) {
    const i = nt.useRef(null);
    return nt.useImperativeHandle(a, () => i.current, []),
    i
}
function Ax({promise: a}) {
    if (bs)
        return bs(a);
    const i = bS(a);
    if (i[We].status === "pending")
        throw i;
    if (i[We].status === "error")
        throw i[We].error;
    return i[We].data
}
function wx(a) {
    const i = C.jsx(Ox, {
        ...a
    });
    return a.fallback ? C.jsx(nt.Suspense, {
        fallback: a.fallback,
        children: i
    }) : i
}
function Ox(a) {
    const i = Ax(a);
    return a.children(i)
}
function Mc(a) {
    const i = a.errorComponent ?? Ac;
    return C.jsx(zx, {
        getResetKey: a.getResetKey,
        onCatch: a.onCatch,
        children: ({error: u, reset: r}) => u ? nt.createElement(i, {
            error: u,
            reset: r
        }) : a.children
    })
}
var zx = class extends nt.Component {
    constructor(...a) {
        super(...a),
        this.state = {
            error: null
        }
    }
    static getDerivedStateFromProps(a) {
        return {
            resetKey: a.getResetKey()
        }
    }
    static getDerivedStateFromError(a) {
        return {
            error: a
        }
    }
    reset() {
        this.setState({
            error: null
        })
    }
    componentDidUpdate(a, i) {
        i.error && i.resetKey !== this.state.resetKey && this.reset()
    }
    componentDidCatch(a, i) {
        this.props.onCatch && this.props.onCatch(a, i)
    }
    render() {
        return this.props.children({
            error: this.state.resetKey !== this.props.getResetKey() ? null : this.state.error,
            reset: () => {
                this.reset()
            }
        })
    }
}
;
function Ac({error: a}) {
    const [i,u] = nt.useState(!1);
    return C.jsxs("div", {
        style: {
            padding: ".5rem",
            maxWidth: "100%"
        },
        children: [C.jsxs("div", {
            style: {
                display: "flex",
                alignItems: "center",
                gap: ".5rem"
            },
            children: [C.jsx("strong", {
                style: {
                    fontSize: "1rem"
                },
                children: "Something went wrong!"
            }), C.jsx("button", {
                style: {
                    appearance: "none",
                    fontSize: ".6em",
                    border: "1px solid currentColor",
                    padding: ".1rem .2rem",
                    fontWeight: "bold",
                    borderRadius: ".25rem"
                },
                onClick: () => u(r => !r),
                children: i ? "Hide Error" : "Show Error"
            })]
        }), C.jsx("div", {
            style: {
                height: ".25rem"
            }
        }), i ? C.jsx("div", {
            children: C.jsx("pre", {
                style: {
                    fontSize: ".7em",
                    border: "1px solid red",
                    borderRadius: ".25rem",
                    padding: ".3rem",
                    color: "red",
                    overflow: "auto"
                },
                children: a.message ? C.jsx("code", {
                    children: a.message
                }) : null
            })
        }) : null]
    })
}
function Cx({children: a, fallback: i=null}) {
    return wc() ? C.jsx(Li.Fragment, {
        children: a
    }) : C.jsx(Li.Fragment, {
        children: i
    })
}
function wc() {
    return Li.useSyncExternalStore(Nx, () => !0, () => !1)
}
function Nx() {
    return () => {}
}
var _y = nt.createContext(null);
function ce(a) {
    return nt.useContext(_y)
}
var Os = nt.createContext(void 0)
  , Dx = nt.createContext(void 0)
  , qt = (a => (a[a.None = 0] = "None",
a[a.Mutable = 1] = "Mutable",
a[a.Watching = 2] = "Watching",
a[a.RecursedCheck = 4] = "RecursedCheck",
a[a.Recursed = 8] = "Recursed",
a[a.Dirty = 16] = "Dirty",
a[a.Pending = 32] = "Pending",
a))(qt || {});
function jx({update: a, notify: i, unwatched: u}) {
    return {
        link: r,
        unlink: c,
        propagate: d,
        checkDirty: h,
        shallowPropagate: p
    };
    function r(m, S, g) {
        const x = S.depsTail;
        if (x !== void 0 && x.dep === m)
            return;
        const _ = x !== void 0 ? x.nextDep : S.deps;
        if (_ !== void 0 && _.dep === m) {
            _.version = g,
            S.depsTail = _;
            return
        }
        const w = m.subsTail;
        if (w !== void 0 && w.version === g && w.sub === S)
            return;
        const N = S.depsTail = m.subsTail = {
            version: g,
            dep: m,
            sub: S,
            prevDep: x,
            nextDep: _,
            prevSub: w,
            nextSub: void 0
        };
        _ !== void 0 && (_.prevDep = N),
        x !== void 0 ? x.nextDep = N : S.deps = N,
        w !== void 0 ? w.nextSub = N : m.subs = N
    }
    function c(m, S=m.sub) {
        const g = m.dep
          , x = m.prevDep
          , _ = m.nextDep
          , w = m.nextSub
          , N = m.prevSub;
        return _ !== void 0 ? _.prevDep = x : S.depsTail = x,
        x !== void 0 ? x.nextDep = _ : S.deps = _,
        w !== void 0 ? w.prevSub = N : g.subsTail = N,
        N !== void 0 ? N.nextSub = w : (g.subs = w) === void 0 && u(g),
        _
    }
    function d(m) {
        let S = m.nextSub, g;
        t: do {
            const x = m.sub;
            let _ = x.flags;
            if (_ & 60 ? _ & 12 ? _ & 4 ? !(_ & 48) && y(m, x) ? (x.flags = _ | 40,
            _ &= 1) : _ = 0 : x.flags = _ & -9 | 32 : _ = 0 : x.flags = _ | 32,
            _ & 2 && i(x),
            _ & 1) {
                const w = x.subs;
                if (w !== void 0) {
                    const N = (m = w).nextSub;
                    N !== void 0 && (g = {
                        value: S,
                        prev: g
                    },
                    S = N);
                    continue
                }
            }
            if ((m = S) !== void 0) {
                S = m.nextSub;
                continue
            }
            for (; g !== void 0; )
                if (m = g.value,
                g = g.prev,
                m !== void 0) {
                    S = m.nextSub;
                    continue t
                }
            break
        } while (!0)
    }
    function h(m, S) {
        let g, x = 0, _ = !1;
        t: do {
            const w = m.dep
              , N = w.flags;
            if (S.flags & 16)
                _ = !0;
            else if ((N & 17) === 17) {
                if (a(w)) {
                    const R = w.subs;
                    R.nextSub !== void 0 && p(R),
                    _ = !0
                }
            } else if ((N & 33) === 33) {
                (m.nextSub !== void 0 || m.prevSub !== void 0) && (g = {
                    value: m,
                    prev: g
                }),
                m = w.deps,
                S = w,
                ++x;
                continue
            }
            if (!_) {
                const R = m.nextDep;
                if (R !== void 0) {
                    m = R;
                    continue
                }
            }
            for (; x--; ) {
                const R = S.subs
                  , O = R.nextSub !== void 0;
                if (O ? (m = g.value,
                g = g.prev) : m = R,
                _) {
                    if (a(S)) {
                        O && p(R),
                        S = m.sub;
                        continue
                    }
                    _ = !1
                } else
                    S.flags &= -33;
                S = m.sub;
                const Q = m.nextDep;
                if (Q !== void 0) {
                    m = Q;
                    continue t
                }
            }
            return _
        } while (!0)
    }
    function p(m) {
        do {
            const S = m.sub
              , g = S.flags;
            (g & 48) === 32 && (S.flags = g | 16,
            (g & 6) === 2 && i(S))
        } while ((m = m.nextSub) !== void 0)
    }
    function y(m, S) {
        let g = S.depsTail;
        for (; g !== void 0; ) {
            if (g === m)
                return !0;
            g = g.prevDep
        }
        return !1
    }
}
function Oc(a, i, u) {
    const r = typeof a == "object"
      , c = r ? a : void 0;
    return {
        next: (r ? a.next : a)?.bind(c),
        error: (r ? a.error : i)?.bind(c),
        complete: (r ? a.complete : u)?.bind(c)
    }
}
const yc = [];
let ms = 0;
const {link: yp, unlink: Lx, propagate: Ux, checkDirty: Ey, shallowPropagate: vp} = jx({
    update(a) {
        return a._update()
    },
    notify(a) {
        yc[vc++] = a,
        a.flags &= ~qt.Watching
    },
    unwatched(a) {
        a.depsTail !== void 0 && (a.depsTail = void 0,
        a.flags = qt.Mutable | qt.Dirty,
        xs(a))
    }
});
let os = 0, vc = 0, Ie, gc = 0;
function Ry(a) {
    try {
        ++gc,
        a()
    } finally {
        --gc || Ty()
    }
}
function xs(a) {
    const i = a.depsTail;
    let u = i !== void 0 ? i.nextDep : a.deps;
    for (; u !== void 0; )
        u = Lx(u, a)
}
function Ty() {
    if (!(gc > 0)) {
        for (; os < vc; ) {
            const a = yc[os];
            yc[os++] = void 0,
            a.notify()
        }
        os = 0,
        vc = 0
    }
}
function My(a, i) {
    const u = typeof a == "function"
      , r = a
      , c = {
        _snapshot: u ? void 0 : a,
        subs: void 0,
        subsTail: void 0,
        deps: void 0,
        depsTail: void 0,
        flags: u ? qt.None : qt.Mutable,
        get() {
            return Ie !== void 0 && yp(c, Ie, ms),
            c._snapshot
        },
        subscribe(d) {
            const h = Oc(d)
              , p = {
                current: !1
            }
              , y = Bx( () => {
                c.get(),
                p.current ? h.next?.(c._snapshot) : p.current = !0
            }
            );
            return {
                unsubscribe: () => {
                    y.stop()
                }
            }
        },
        _update(d) {
            const h = Ie
              , p = Object.is;
            if (u)
                Ie = c,
                ++ms,
                c.depsTail = void 0;
            else if (d === void 0)
                return !1;
            u && (c.flags = qt.Mutable | qt.RecursedCheck);
            try {
                const y = c._snapshot
                  , m = typeof d == "function" ? d(y) : d === void 0 && u ? r(y) : d;
                return y === void 0 || !p(y, m) ? (c._snapshot = m,
                !0) : !1
            } finally {
                Ie = h,
                u && (c.flags &= ~qt.RecursedCheck),
                xs(c)
            }
        }
    };
    return u ? (c.flags = qt.Mutable | qt.Dirty,
    c.get = function() {
        const d = c.flags;
        if (d & qt.Dirty || d & qt.Pending && Ey(c.deps, c)) {
            if (c._update()) {
                const h = c.subs;
                h !== void 0 && vp(h)
            }
        } else
            d & qt.Pending && (c.flags = d & ~qt.Pending);
        return Ie !== void 0 && yp(c, Ie, ms),
        c._snapshot
    }
    ) : c.set = function(d) {
        if (c._update(d)) {
            const h = c.subs;
            h !== void 0 && (Ux(h),
            vp(h),
            Ty())
        }
    }
    ,
    c
}
function Bx(a) {
    const i = () => {
        const r = Ie;
        Ie = u,
        ++ms,
        u.depsTail = void 0,
        u.flags = qt.Watching | qt.RecursedCheck;
        try {
            return a()
        } finally {
            Ie = r,
            u.flags &= ~qt.RecursedCheck,
            xs(u)
        }
    }
      , u = {
        deps: void 0,
        depsTail: void 0,
        subs: void 0,
        subsTail: void 0,
        flags: qt.Watching | qt.RecursedCheck,
        notify() {
            const r = this.flags;
            r & qt.Dirty || r & qt.Pending && Ey(this.deps, this) ? i() : this.flags = qt.Watching
        },
        stop() {
            this.flags = qt.None,
            this.depsTail = void 0,
            xs(this)
        }
    };
    return i(),
    u
}
class Hx {
    constructor(i) {
        this.atom = My(i)
    }
    setState(i) {
        this.atom.set(i)
    }
    get state() {
        return this.atom.get()
    }
    get() {
        return this.state
    }
    subscribe(i) {
        return this.atom.subscribe(Oc(i))
    }
}
class qx {
    constructor(i) {
        this.atom = My(i)
    }
    get state() {
        return this.atom.get()
    }
    get() {
        return this.state
    }
    subscribe(i) {
        return this.atom.subscribe(Oc(i))
    }
}
function gp(a) {
    return typeof a == "function" ? new qx(a) : new Hx(a)
}
var uc = {
    exports: {}
}
  , sc = {}
  , rc = {
    exports: {}
}
  , oc = {};
var Sp;
function Yx() {
    if (Sp)
        return oc;
    Sp = 1;
    var a = Yi();
    function i(g, x) {
        return g === x && (g !== 0 || 1 / g === 1 / x) || g !== g && x !== x
    }
    var u = typeof Object.is == "function" ? Object.is : i
      , r = a.useState
      , c = a.useEffect
      , d = a.useLayoutEffect
      , h = a.useDebugValue;
    function p(g, x) {
        var _ = x()
          , w = r({
            inst: {
                value: _,
                getSnapshot: x
            }
        })
          , N = w[0].inst
          , R = w[1];
        return d(function() {
            N.value = _,
            N.getSnapshot = x,
            y(N) && R({
                inst: N
            })
        }, [g, _, x]),
        c(function() {
            return y(N) && R({
                inst: N
            }),
            g(function() {
                y(N) && R({
                    inst: N
                })
            })
        }, [g]),
        h(_),
        _
    }
    function y(g) {
        var x = g.getSnapshot;
        g = g.value;
        try {
            var _ = x();
            return !u(g, _)
        } catch {
            return !0
        }
    }
    function m(g, x) {
        return x()
    }
    var S = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? m : p;
    return oc.useSyncExternalStore = a.useSyncExternalStore !== void 0 ? a.useSyncExternalStore : S,
    oc
}
var bp;
function Gx() {
    return bp || (bp = 1,
    rc.exports = Yx()),
    rc.exports
}
var xp;
function Xx() {
    if (xp)
        return sc;
    xp = 1;
    var a = Yi()
      , i = Gx();
    function u(m, S) {
        return m === S && (m !== 0 || 1 / m === 1 / S) || m !== m && S !== S
    }
    var r = typeof Object.is == "function" ? Object.is : u
      , c = i.useSyncExternalStore
      , d = a.useRef
      , h = a.useEffect
      , p = a.useMemo
      , y = a.useDebugValue;
    return sc.useSyncExternalStoreWithSelector = function(m, S, g, x, _) {
        var w = d(null);
        if (w.current === null) {
            var N = {
                hasValue: !1,
                value: null
            };
            w.current = N
        } else
            N = w.current;
        w = p(function() {
            function O(W) {
                if (!Q) {
                    if (Q = !0,
                    V = W,
                    W = x(W),
                    _ !== void 0 && N.hasValue) {
                        var X = N.value;
                        if (_(X, W))
                            return Z = X
                    }
                    return Z = W
                }
                if (X = Z,
                r(V, W))
                    return X;
                var k = x(W);
                return _ !== void 0 && _(X, k) ? (V = W,
                X) : (V = W,
                Z = k)
            }
            var Q = !1, V, Z, J = g === void 0 ? null : g;
            return [function() {
                return O(S())
            }
            , J === null ? void 0 : function() {
                return O(J())
            }
            ]
        }, [S, g, x, _]);
        var R = c(m, w[0], w[1]);
        return h(function() {
            N.hasValue = !0,
            N.value = R
        }, [R]),
        y(R),
        R
    }
    ,
    sc
}
var _p;
function Vx() {
    return _p || (_p = 1,
    uc.exports = Xx()),
    uc.exports
}
var Qx = Vx();
function Zx(a, i) {
    return a === i
}
function Ft(a, i, u=Zx) {
    const r = nt.useCallback(h => {
        if (!a)
            return () => {}
            ;
        const {unsubscribe: p} = a.subscribe(h);
        return p
    }
    , [a])
      , c = nt.useCallback( () => a?.get(), [a]);
    return Qx.useSyncExternalStoreWithSelector(r, c, c, i, u)
}
var Kx = {
    state: void 0,
    get: () => {}
    ,
    subscribe: () => () => {}
};
function Da(a) {
    const i = ce()
      , u = nt.useContext(a.from ? Dx : Os)
      , r = a.from ?? u
      , c = r ? a.from ? i.stores.getMatchStoreByRouteId(r) : i.stores.activeMatchStoresById.get(r) : void 0
      , d = nt.useRef(void 0);
    return Ft(c ?? Kx, h => {
        if ((a.shouldThrow ?? !0) && !h && xe(),
        h === void 0)
            return;
        const p = a.select ? a.select(h) : h;
        if (a.structuralSharing ?? i.options.defaultStructuralSharing) {
            const y = Ra(d.current, p);
            return d.current = y,
            y
        }
        return p
    }
    )
}
function Ay(a) {
    return Da({
        from: a.from,
        strict: a.strict,
        structuralSharing: a.structuralSharing,
        select: i => a.select ? a.select(i.loaderData) : i.loaderData
    })
}
function wy(a) {
    const {select: i, ...u} = a;
    return Da({
        ...u,
        select: r => i ? i(r.loaderDeps) : r.loaderDeps
    })
}
function Oy(a) {
    return Da({
        from: a.from,
        shouldThrow: a.shouldThrow,
        structuralSharing: a.structuralSharing,
        strict: a.strict,
        select: i => {
            const u = a.strict === !1 ? i.params : i._strictParams;
            return a.select ? a.select(u) : u
        }
    })
}
function zy(a) {
    return Da({
        from: a.from,
        strict: a.strict,
        shouldThrow: a.shouldThrow,
        structuralSharing: a.structuralSharing,
        select: i => a.select ? a.select(i.search) : i.search
    })
}
function Cy(a) {
    const i = ce();
    return nt.useCallback(u => i.navigate({
        ...u,
        from: u.from ?? a?.from
    }), [a?.from, i])
}
function Ny(a) {
    return Da({
        ...a,
        select: i => a.select ? a.select(i.context) : i.context
    })
}
var Jx = Mp();
function kx(a, i) {
    const u = ce()
      , r = Mx(i)
      , {activeProps: c, inactiveProps: d, activeOptions: h, to: p, preload: y, preloadDelay: m, hashScrollIntoView: S, replace: g, startTransition: x, resetScroll: _, viewTransition: w, children: N, target: R, disabled: O, style: Q, className: V, onClick: Z, onBlur: J, onFocus: W, onMouseEnter: X, onMouseLeave: k, onTouchStart: F, ignoreBlocker: ut, params: tt, search: dt, hash: St, state: Yt, mask: Ot, reloadDocument: B, unsafeRelative: K, from: lt, _fromLocation: Tt, ...xt} = a
      , M = wc()
      , Y = nt.useMemo( () => a, [u, a.from, a._fromLocation, a.hash, a.to, a.search, a.params, a.state, a.mask, a.unsafeRelative])
      , P = Ft(u.stores.location, ht => ht, (ht, re) => ht.href === re.href)
      , I = nt.useMemo( () => {
        const ht = {
            _fromLocation: P,
            ...Y
        };
        return u.buildLocation(ht)
    }
    , [u, P, Y])
      , st = I.maskedLocation ? I.maskedLocation.publicHref : I.publicHref
      , ft = I.maskedLocation ? I.maskedLocation.external : I.external
      , yt = nt.useMemo( () => t_(st, ft, u.history, O), [O, ft, st, u.history])
      , Vt = nt.useMemo( () => {
        if (yt?.external)
            return ps(yt.href, u.protocolAllowlist) ? void 0 : yt.href;
        if (!e_(p) && !(typeof p != "string" || p.indexOf(":") === -1))
            try {
                return new URL(p),
                ps(p, u.protocolAllowlist) ? void 0 : p
            } catch {}
    }
    , [p, yt, u.protocolAllowlist])
      , Lt = nt.useMemo( () => {
        if (Vt)
            return !1;
        if (h?.exact) {
            if (!q0(P.pathname, I.pathname, u.basepath))
                return !1
        } else {
            const ht = ys(P.pathname, u.basepath)
              , re = ys(I.pathname, u.basepath);
            if (!(ht.startsWith(re) && (ht.length === re.length || ht[re.length] === "/")))
                return !1
        }
        return (h?.includeSearch ?? !0) && !Se(P.search, I.search, {
            partial: !h?.exact,
            ignoreUndefined: !h?.explicitUndefined
        }) ? !1 : h?.includeHash ? M && P.hash === I.hash : !0
    }
    , [h?.exact, h?.explicitUndefined, h?.includeHash, h?.includeSearch, P, Vt, M, I.hash, I.pathname, I.search, u.basepath])
      , Ze = Lt ? Wn(c, {}) ?? Px : cc
      , $e = Lt ? cc : Wn(d, {}) ?? cc
      , ja = [V, Ze.className, $e.className].filter(Boolean).join(" ")
      , Cl = (Q || Ze.style || $e.style) && {
        ...Q,
        ...Ze.style,
        ...$e.style
    }
      , [tn,La] = nt.useState(!1)
      , Ua = nt.useRef(!1)
      , Rn = a.reloadDocument || Vt ? !1 : y ?? u.options.defaultPreload
      , Ba = m ?? u.options.defaultPreloadDelay ?? 0
      , Ge = nt.useCallback( () => {
        u.preloadRoute({
            ...Y,
            _builtLocation: I
        }).catch(ht => {
            console.warn(ht),
            console.warn(xS)
        }
        )
    }
    , [u, Y, I]);
    Tx(r, nt.useCallback(ht => {
        ht?.isIntersecting && Ge()
    }
    , [Ge]), $x, {
        disabled: !!O || Rn !== "viewport"
    }),
    nt.useEffect( () => {
        Ua.current || !O && Rn === "render" && (Ge(),
        Ua.current = !0)
    }
    , [O, Ge, Rn]);
    const Nl = ht => {
        const re = ht.currentTarget.getAttribute("target")
          , Ke = R !== void 0 ? R : re;
        if (!O && !n_(ht) && !ht.defaultPrevented && (!Ke || Ke === "_self") && ht.button === 0) {
            ht.preventDefault(),
            Jx.flushSync( () => {
                La(!0)
            }
            );
            const Vi = u.subscribe("onResolved", () => {
                Vi(),
                La(!1)
            }
            );
            u.navigate({
                ...Y,
                replace: g,
                resetScroll: _,
                hashScrollIntoView: S,
                startTransition: x,
                viewTransition: w,
                ignoreBlocker: ut
            })
        }
    }
    ;
    if (Vt)
        return {
            ...xt,
            ref: r,
            href: Vt,
            ...N && {
                children: N
            },
            ...R && {
                target: R
            },
            ...O && {
                disabled: O
            },
            ...Q && {
                style: Q
            },
            ...V && {
                className: V
            },
            ...Z && {
                onClick: Z
            },
            ...J && {
                onBlur: J
            },
            ...W && {
                onFocus: W
            },
            ...X && {
                onMouseEnter: X
            },
            ...k && {
                onMouseLeave: k
            },
            ...F && {
                onTouchStart: F
            }
        };
    const Ha = ht => {
        if (O || Rn !== "intent")
            return;
        if (!Ba) {
            Ge();
            return
        }
        const re = ht.currentTarget;
        if (Di.has(re))
            return;
        const Ke = setTimeout( () => {
            Di.delete(re),
            Ge()
        }
        , Ba);
        Di.set(re, Ke)
    }
      , zs = ht => {
        O || Rn !== "intent" || Ge()
    }
      , Xi = ht => {
        if (O || !Rn || !Ba)
            return;
        const re = ht.currentTarget
          , Ke = Di.get(re);
        Ke && (clearTimeout(Ke),
        Di.delete(re))
    }
    ;
    return {
        ...xt,
        ...Ze,
        ...$e,
        href: yt?.href,
        ref: r,
        onClick: El([Z, Nl]),
        onBlur: El([J, Xi]),
        onFocus: El([W, Ha]),
        onMouseEnter: El([X, Ha]),
        onMouseLeave: El([k, Xi]),
        onTouchStart: El([F, zs]),
        disabled: !!O,
        target: R,
        ...Cl && {
            style: Cl
        },
        ...ja && {
            className: ja
        },
        ...O && Fx,
        ...Lt && Ix,
        ...M && tn && Wx
    }
}
var cc = {}
  , Px = {
    className: "active"
}
  , Fx = {
    role: "link",
    "aria-disabled": !0
}
  , Ix = {
    "data-status": "active",
    "aria-current": "page"
}
  , Wx = {
    "data-transitioning": "transitioning"
}
  , Di = new WeakMap
  , $x = {
    rootMargin: "100px"
}
  , El = a => i => {
    for (const u of a)
        if (u) {
            if (i.defaultPrevented)
                return;
            u(i)
        }
}
;
function t_(a, i, u, r) {
    if (!r)
        return i ? {
            href: a,
            external: !0
        } : {
            href: u.createHref(a) || "/",
            external: !1
        }
}
function e_(a) {
    if (typeof a != "string")
        return !1;
    const i = a.charCodeAt(0);
    return i === 47 ? a.charCodeAt(1) !== 47 : i === 46
}
var Dy = nt.forwardRef( (a, i) => {
    const {_asChild: u, ...r} = a
      , {type: c, ...d} = kx(r, i)
      , h = typeof r.children == "function" ? r.children({
        isActive: d["data-status"] === "active"
    }) : r.children;
    if (!u) {
        const {disabled: p, ...y} = d;
        return nt.createElement("a", y, h)
    }
    return nt.createElement(u, d, h)
}
);
function n_(a) {
    return !!(a.metaKey || a.altKey || a.ctrlKey || a.shiftKey)
}
var a_ = class extends Yp {
    constructor(i) {
        super(i),
        this.useMatch = u => Da({
            select: u?.select,
            from: this.id,
            structuralSharing: u?.structuralSharing
        }),
        this.useRouteContext = u => Ny({
            ...u,
            from: this.id
        }),
        this.useSearch = u => zy({
            select: u?.select,
            structuralSharing: u?.structuralSharing,
            from: this.id
        }),
        this.useParams = u => Oy({
            select: u?.select,
            structuralSharing: u?.structuralSharing,
            from: this.id
        }),
        this.useLoaderDeps = u => wy({
            ...u,
            from: this.id
        }),
        this.useLoaderData = u => Ay({
            ...u,
            from: this.id
        }),
        this.useNavigate = () => Cy({
            from: this.fullPath
        }),
        this.Link = Li.forwardRef( (u, r) => C.jsx(Dy, {
            ref: r,
            from: this.fullPath,
            ...u
        }))
    }
}
;
function l_(a) {
    return new a_(a)
}
var i_ = class extends ES {
    constructor(a) {
        super(a),
        this.useMatch = i => Da({
            select: i?.select,
            from: this.id,
            structuralSharing: i?.structuralSharing
        }),
        this.useRouteContext = i => Ny({
            ...i,
            from: this.id
        }),
        this.useSearch = i => zy({
            select: i?.select,
            structuralSharing: i?.structuralSharing,
            from: this.id
        }),
        this.useParams = i => Oy({
            select: i?.select,
            structuralSharing: i?.structuralSharing,
            from: this.id
        }),
        this.useLoaderDeps = i => wy({
            ...i,
            from: this.id
        }),
        this.useLoaderData = i => Ay({
            ...i,
            from: this.id
        }),
        this.useNavigate = () => Cy({
            from: this.fullPath
        }),
        this.Link = Li.forwardRef( (i, u) => C.jsx(Dy, {
            ref: u,
            from: this.fullPath,
            ...i
        }))
    }
}
;
function u_(a) {
    return new i_(a)
}
function jy(a) {
    return typeof a == "object" ? new Ep(a,{
        silent: !0
    }).createRoute(a) : new Ep(a,{
        silent: !0
    }).createRoute
}
var Ep = class {
    constructor(a, i) {
        this.path = a,
        this.createRoute = u => {
            const r = l_(u);
            return r.isRoot = !1,
            r
        }
        ,
        this.silent = i?.silent
    }
}
;
function s_(a, i) {
    let u, r, c, d;
    const h = () => (u || (u = a().then(y => {
        u = void 0,
        r = y[i]
    }
    ).catch(y => {
        if (c = y,
        x0(c) && c instanceof Error && typeof window < "u" && typeof sessionStorage < "u") {
            const m = `tanstack_router_reload:${c.message}`;
            sessionStorage.getItem(m) || (sessionStorage.setItem(m, "1"),
            d = !0)
        }
    }
    )),
    u)
      , p = function(m) {
        if (d)
            throw window.location.reload(),
            new Promise( () => {}
            );
        if (c)
            throw c;
        if (!r)
            if (bs)
                bs(h());
            else
                throw h();
        return nt.createElement(r, m)
    };
    return p.preload = h,
    p
}
function r_(a) {
    const i = ce()
      , u = `not-found-${Ft(i.stores.location, r => r.pathname)}-${Ft(i.stores.status, r => r)}`;
    return C.jsx(Mc, {
        getResetKey: () => u,
        onCatch: (r, c) => {
            if (se(r))
                a.onCatch?.(r, c);
            else
                throw r
        }
        ,
        errorComponent: ({error: r}) => {
            if (se(r))
                return a.fallback?.(r);
            throw r
        }
        ,
        children: a.children
    })
}
function o_() {
    return C.jsx("p", {
        children: "Not Found"
    })
}
function Rl(a) {
    return C.jsx(C.Fragment, {
        children: a.children
    })
}
function Ly(a, i, u) {
    return i.options.notFoundComponent ? C.jsx(i.options.notFoundComponent, {
        ...u
    }) : a.options.defaultNotFoundComponent ? C.jsx(a.options.defaultNotFoundComponent, {
        ...u
    }) : C.jsx(o_, {})
}
function c_(a) {
    return null
}
function f_() {
    return c_(ce()),
    null
}
var Uy = nt.memo(function({matchId: i}) {
    const u = ce()
      , r = u.stores.activeMatchStoresById.get(i);
    r || xe();
    const c = Ft(u.stores.loadedAt, h => h)
      , d = Ft(r, h => h);
    return C.jsx(d_, {
        router: u,
        matchId: i,
        resetKey: c,
        matchState: nt.useMemo( () => {
            const h = d.routeId
              , p = u.routesById[h].parentRoute?.id;
            return {
                routeId: h,
                ssr: d.ssr,
                _displayPending: d._displayPending,
                parentRouteId: p
            }
        }
        , [d._displayPending, d.routeId, d.ssr, u.routesById])
    })
});
function d_({router: a, matchId: i, resetKey: u, matchState: r}) {
    const c = a.routesById[r.routeId]
      , d = c.options.pendingComponent ?? a.options.defaultPendingComponent
      , h = d ? C.jsx(d, {}) : null
      , p = c.options.errorComponent ?? a.options.defaultErrorComponent
      , y = c.options.onCatch ?? a.options.defaultOnCatch
      , m = c.isRoot ? c.options.notFoundComponent ?? a.options.notFoundRoute?.options.component : c.options.notFoundComponent
      , S = r.ssr === !1 || r.ssr === "data-only"
      , g = (!c.isRoot || c.options.wrapInSuspense || S) && (c.options.wrapInSuspense ?? d ?? (c.options.errorComponent?.preload || S)) ? nt.Suspense : Rl
      , x = p ? Mc : Rl
      , _ = m ? r_ : Rl;
    return C.jsxs(c.isRoot ? c.options.shellComponent ?? Rl : Rl, {
        children: [C.jsx(Os.Provider, {
            value: i,
            children: C.jsx(g, {
                fallback: h,
                children: C.jsx(x, {
                    getResetKey: () => u,
                    errorComponent: p || Ac,
                    onCatch: (w, N) => {
                        if (se(w))
                            throw w.routeId ??= r.routeId,
                            w;
                        y?.(w, N)
                    }
                    ,
                    children: C.jsx(_, {
                        fallback: w => {
                            if (w.routeId ??= r.routeId,
                            !m || w.routeId && w.routeId !== r.routeId || !w.routeId && !c.isRoot)
                                throw w;
                            return nt.createElement(m, w)
                        }
                        ,
                        children: S || r._displayPending ? C.jsx(Cx, {
                            fallback: h,
                            children: C.jsx(Rp, {
                                matchId: i
                            })
                        }) : C.jsx(Rp, {
                            matchId: i
                        })
                    })
                })
            })
        }), r.parentRouteId === wa ? C.jsxs(C.Fragment, {
            children: [C.jsx(h_, {
                resetKey: u
            }), a.options.scrollRestoration && wp ? C.jsx(f_, {}) : null]
        }) : null]
    })
}
function h_({resetKey: a}) {
    const i = ce()
      , u = nt.useRef(void 0);
    return ji( () => {
        const r = i.latestLocation.href;
        (u.current === void 0 || u.current !== r) && (i.emit({
            type: "onRendered",
            ...Ml(i.stores.location.state, i.stores.resolvedLocation.state)
        }),
        u.current = r)
    }
    , [i.latestLocation.state.__TSR_key, a, i]),
    null
}
var Rp = nt.memo(function({matchId: i}) {
    const u = ce()
      , r = u.stores.activeMatchStoresById.get(i);
    r || xe();
    const c = Ft(r, m => m)
      , d = c.routeId
      , h = u.routesById[d]
      , p = nt.useMemo( () => {
        const m = (u.routesById[d].options.remountDeps ?? u.options.defaultRemountDeps)?.({
            routeId: d,
            loaderDeps: c.loaderDeps,
            params: c._strictParams,
            search: c._strictSearch
        });
        return m ? JSON.stringify(m) : void 0
    }
    , [d, c.loaderDeps, c._strictParams, c._strictSearch, u.options.defaultRemountDeps, u.routesById])
      , y = nt.useMemo( () => {
        const m = h.options.component ?? u.options.defaultComponent;
        return m ? C.jsx(m, {}, p) : C.jsx(m_, {})
    }
    , [p, h.options.component, u.options.defaultComponent]);
    if (c._displayPending)
        throw u.getMatch(c.id)?._nonReactive.displayPendingPromise;
    if (c._forcePending)
        throw u.getMatch(c.id)?._nonReactive.minPendingPromise;
    if (c.status === "pending") {
        const m = h.options.pendingMinMs ?? u.options.defaultPendingMinMs;
        if (m) {
            const S = u.getMatch(c.id);
            if (S && !S._nonReactive.minPendingPromise) {
                const g = za();
                S._nonReactive.minPendingPromise = g,
                setTimeout( () => {
                    g.resolve(),
                    S._nonReactive.minPendingPromise = void 0
                }
                , m)
            }
        }
        throw u.getMatch(c.id)?._nonReactive.loadPromise
    }
    if (c.status === "notFound")
        return se(c.error) || xe(),
        Ly(u, h, c.error);
    if (c.status === "redirected")
        throw be(c.error) || xe(),
        u.getMatch(c.id)?._nonReactive.loadPromise;
    if (c.status === "error")
        throw c.error;
    return y
})
  , m_ = nt.memo(function() {
    const i = ce()
      , u = nt.useContext(Os);
    let r, c = !1, d;
    {
        const m = u ? i.stores.activeMatchStoresById.get(u) : void 0;
        [r,c] = Ft(m, S => [S?.routeId, S?.globalNotFound ?? !1]),
        d = Ft(i.stores.matchesId, S => S[S.findIndex(g => g === u) + 1])
    }
    const h = r ? i.routesById[r] : void 0
      , p = i.options.defaultPendingComponent ? C.jsx(i.options.defaultPendingComponent, {}) : null;
    if (c)
        return h || xe(),
        Ly(i, h, void 0);
    if (!d)
        return null;
    const y = C.jsx(Uy, {
        matchId: d
    });
    return r === wa ? C.jsx(nt.Suspense, {
        fallback: p,
        children: y
    }) : y
});
function p_() {
    const a = ce()
      , i = nt.useRef({
        router: a,
        mounted: !1
    })
      , [u,r] = nt.useState(!1)
      , c = Ft(a.stores.isLoading, g => g)
      , d = Ft(a.stores.hasPendingMatches, g => g)
      , h = ic(c)
      , p = c || u || d
      , y = ic(p)
      , m = c || d
      , S = ic(m);
    return a.startTransition = g => {
        r(!0),
        nt.startTransition( () => {
            g(),
            r(!1)
        }
        )
    }
    ,
    nt.useEffect( () => {
        const g = a.history.subscribe(a.load)
          , x = a.buildLocation({
            to: a.latestLocation.pathname,
            search: !0,
            params: !0,
            hash: !0,
            state: !0,
            _includeValidateSearch: !0
        });
        return ta(a.latestLocation.publicHref) !== ta(x.publicHref) && a.commitLocation({
            ...x,
            replace: !0
        }),
        () => {
            g()
        }
    }
    , [a, a.history]),
    ji( () => {
        if (typeof window < "u" && a.ssr || i.current.router === a && i.current.mounted)
            return;
        i.current = {
            router: a,
            mounted: !0
        },
        (async () => {
            try {
                await a.load()
            } catch (x) {
                console.error(x)
            }
        }
        )()
    }
    , [a]),
    ji( () => {
        h && !c && a.emit({
            type: "onLoad",
            ...Ml(a.stores.location.state, a.stores.resolvedLocation.state)
        })
    }
    , [h, a, c]),
    ji( () => {
        S && !m && a.emit({
            type: "onBeforeRouteMount",
            ...Ml(a.stores.location.state, a.stores.resolvedLocation.state)
        })
    }
    , [m, S, a]),
    ji( () => {
        if (y && !p) {
            const g = Ml(a.stores.location.state, a.stores.resolvedLocation.state);
            a.emit({
                type: "onResolved",
                ...g
            }),
            Ry( () => {
                a.stores.status.setState( () => "idle"),
                a.stores.resolvedLocation.setState( () => a.stores.location.state)
            }
            ),
            g.hrefChanged && RS(a)
        }
    }
    , [p, y, a]),
    null
}
function y_() {
    const a = ce()
      , i = a.routesById[wa].options.pendingComponent ?? a.options.defaultPendingComponent
      , u = i ? C.jsx(i, {}) : null
      , r = C.jsxs(typeof document < "u" && a.ssr ? Rl : nt.Suspense, {
        fallback: u,
        children: [C.jsx(p_, {}), C.jsx(v_, {})]
    });
    return a.options.InnerWrap ? C.jsx(a.options.InnerWrap, {
        children: r
    }) : r
}
function v_() {
    const a = ce()
      , i = Ft(a.stores.firstMatchId, c => c)
      , u = Ft(a.stores.loadedAt, c => c)
      , r = i ? C.jsx(Uy, {
        matchId: i
    }) : null;
    return C.jsx(Os.Provider, {
        value: i,
        children: a.options.disableGlobalCatchBoundary ? r : C.jsx(Mc, {
            getResetKey: () => u,
            errorComponent: Ac,
            onCatch: void 0,
            children: r
        })
    })
}
var g_ = a => ({
    createMutableStore: gp,
    createReadonlyStore: gp,
    batch: Ry
})
  , S_ = a => new b_(a)
  , b_ = class extends hS {
    constructor(a) {
        super(a, g_)
    }
}
;
function x_({router: a, children: i, ...u}) {
    Object.keys(u).length > 0 && a.update({
        ...a.options,
        ...u,
        context: {
            ...a.options.context,
            ...u.context
        }
    });
    const r = C.jsx(_y.Provider, {
        value: a,
        children: i
    });
    return a.options.Wrap ? C.jsx(a.options.Wrap, {
        children: r
    }) : r
}
function __({router: a, ...i}) {
    return C.jsx(x_, {
        router: a,
        ...i,
        children: C.jsx(y_, {})
    })
}
function By({tag: a, attrs: i, children: u, nonce: r}) {
    switch (a) {
    case "title":
        return C.jsx("title", {
            ...i,
            suppressHydrationWarning: !0,
            children: u
        });
    case "meta":
        return C.jsx("meta", {
            ...i,
            suppressHydrationWarning: !0
        });
    case "link":
        return C.jsx("link", {
            ...i,
            nonce: r,
            suppressHydrationWarning: !0
        });
    case "style":
        return C.jsx("style", {
            ...i,
            dangerouslySetInnerHTML: {
                __html: u
            },
            nonce: r
        });
    case "script":
        return C.jsx(E_, {
            attrs: i,
            children: u
        });
    default:
        return null
    }
}
function E_({attrs: a, children: i}) {
    ce();
    const u = wc()
      , r = typeof a?.type == "string" && a.type !== "" && a.type !== "text/javascript" && a.type !== "module";
    if (nt.useEffect( () => {
        if (!r) {
            if (a?.src) {
                const c = ( () => {
                    try {
                        const h = document.baseURI || window.location.href;
                        return new URL(a.src,h).href
                    } catch {
                        return a.src
                    }
                }
                )();
                if (Array.from(document.querySelectorAll("script[src]")).find(h => h.src === c))
                    return;
                const d = document.createElement("script");
                for (const [h,p] of Object.entries(a))
                    h !== "suppressHydrationWarning" && p !== void 0 && p !== !1 && d.setAttribute(h, typeof p == "boolean" ? "" : String(p));
                return document.head.appendChild(d),
                () => {
                    d.parentNode && d.parentNode.removeChild(d)
                }
            }
            if (typeof i == "string") {
                const c = typeof a?.type == "string" ? a.type : "text/javascript"
                  , d = typeof a?.nonce == "string" ? a.nonce : void 0;
                if (Array.from(document.querySelectorAll("script:not([src])")).find(p => {
                    if (!(p instanceof HTMLScriptElement))
                        return !1;
                    const y = p.getAttribute("type") ?? "text/javascript"
                      , m = p.getAttribute("nonce") ?? void 0;
                    return p.textContent === i && y === c && m === d
                }
                ))
                    return;
                const h = document.createElement("script");
                if (h.textContent = i,
                a)
                    for (const [p,y] of Object.entries(a))
                        p !== "suppressHydrationWarning" && y !== void 0 && y !== !1 && h.setAttribute(p, typeof y == "boolean" ? "" : String(y));
                return document.head.appendChild(h),
                () => {
                    h.parentNode && h.parentNode.removeChild(h)
                }
            }
        }
    }
    , [a, i, r]),
    r && typeof i == "string")
        return C.jsx("script", {
            ...a,
            suppressHydrationWarning: !0,
            dangerouslySetInnerHTML: {
                __html: i
            }
        });
    if (!u) {
        if (a?.src)
            return C.jsx("script", {
                ...a,
                suppressHydrationWarning: !0
            });
        if (typeof i == "string")
            return C.jsx("script", {
                ...a,
                dangerouslySetInnerHTML: {
                    __html: i
                },
                suppressHydrationWarning: !0
            })
    }
    return null
}
var R_ = a => {
    const i = ce()
      , u = i.options.ssr?.nonce
      , r = Ft(i.stores.activeMatchesSnapshot, m => m.map(S => S.meta).filter(Boolean), Se)
      , c = nt.useMemo( () => {
        const m = []
          , S = {};
        let g;
        for (let x = r.length - 1; x >= 0; x--) {
            const _ = r[x];
            for (let w = _.length - 1; w >= 0; w--) {
                const N = _[w];
                if (N)
                    if (N.title)
                        g || (g = {
                            tag: "title",
                            children: N.title
                        });
                    else if ("script:ld+json"in N)
                        try {
                            const R = JSON.stringify(N["script:ld+json"]);
                            m.push({
                                tag: "script",
                                attrs: {
                                    type: "application/ld+json"
                                },
                                children: M0(R)
                            })
                        } catch {}
                    else {
                        const R = N.name ?? N.property;
                        if (R) {
                            if (S[R])
                                continue;
                            S[R] = !0
                        }
                        m.push({
                            tag: "meta",
                            attrs: {
                                ...N,
                                nonce: u
                            }
                        })
                    }
            }
        }
        return g && m.push(g),
        u && m.push({
            tag: "meta",
            attrs: {
                property: "csp-nonce",
                content: u
            }
        }),
        m.reverse(),
        m
    }
    , [r, u])
      , d = Ft(i.stores.activeMatchesSnapshot, m => {
        const S = m.map(_ => _.links).filter(Boolean).flat(1).map(_ => ({
            tag: "link",
            attrs: {
                ..._,
                nonce: u
            }
        }))
          , g = i.ssr?.manifest
          , x = m.map(_ => g?.routes[_.routeId]?.assets ?? []).filter(Boolean).flat(1).filter(_ => _.tag === "link").map(_ => ({
            tag: "link",
            attrs: {
                ..._.attrs,
                crossOrigin: ap(a, "stylesheet") ?? _.attrs?.crossOrigin,
                suppressHydrationWarning: !0,
                nonce: u
            }
        }));
        return [...S, ...x]
    }
    , Se)
      , h = Ft(i.stores.activeMatchesSnapshot, m => {
        const S = [];
        return m.map(g => i.looseRoutesById[g.routeId]).forEach(g => i.ssr?.manifest?.routes[g.id]?.preloads?.filter(Boolean).forEach(x => {
            const _ = _S(x);
            S.push({
                tag: "link",
                attrs: {
                    rel: "modulepreload",
                    href: _.href,
                    crossOrigin: ap(a, "modulepreload") ?? _.crossOrigin,
                    nonce: u
                }
            })
        }
        )),
        S
    }
    , Se)
      , p = Ft(i.stores.activeMatchesSnapshot, m => m.map(S => S.styles).flat(1).filter(Boolean).map( ({children: S, ...g}) => ({
        tag: "style",
        attrs: {
            ...g,
            nonce: u
        },
        children: S
    })), Se)
      , y = Ft(i.stores.activeMatchesSnapshot, m => m.map(S => S.headScripts).flat(1).filter(Boolean).map( ({children: S, ...g}) => ({
        tag: "script",
        attrs: {
            ...g,
            nonce: u
        },
        children: S
    })), Se);
    return T_([...c, ...h, ...d, ...p, ...y], m => JSON.stringify(m))
}
;
function T_(a, i) {
    const u = new Set;
    return a.filter(r => {
        const c = i(r);
        return u.has(c) ? !1 : (u.add(c),
        !0)
    }
    )
}
function M_(a) {
    const i = R_(a.assetCrossOrigin)
      , u = ce().options.ssr?.nonce;
    return C.jsx(C.Fragment, {
        children: i.map(r => nt.createElement(By, {
            ...r,
            key: `tsr-meta-${JSON.stringify(r)}`,
            nonce: u
        }))
    })
}
var A_ = () => {
    const a = ce()
      , i = a.options.ssr?.nonce
      , u = d => {
        const h = []
          , p = a.ssr?.manifest;
        return p ? (d.map(y => a.looseRoutesById[y.routeId]).forEach(y => p.routes[y.id]?.assets?.filter(m => m.tag === "script").forEach(m => {
            h.push({
                tag: "script",
                attrs: {
                    ...m.attrs,
                    nonce: i
                },
                children: m.children
            })
        }
        )),
        h) : []
    }
      , r = d => d.map(h => h.scripts).flat(1).filter(Boolean).map( ({children: h, ...p}) => ({
        tag: "script",
        attrs: {
            ...p,
            suppressHydrationWarning: !0,
            nonce: i
        },
        children: h
    }))
      , c = Ft(a.stores.activeMatchesSnapshot, u, Se);
    return w_(a, Ft(a.stores.activeMatchesSnapshot, r, Se), c)
}
;
function w_(a, i, u) {
    let r;
    a.serverSsr && (r = a.serverSsr.takeBufferedScripts());
    const c = [...i, ...u];
    return r && c.unshift(r),
    C.jsx(C.Fragment, {
        children: c.map( (d, h) => nt.createElement(By, {
            ...d,
            key: `tsr-scripts-${d.tag}-${h}`
        }))
    })
}
const zc = u_({
    head: () => ({
        meta: [{
            charSet: "utf-8"
        }, {
            name: "viewport",
            content: "width=device-width, initial-scale=1"
        }, {
            title: "HomeTaste Kitchen – Authentic Nigerian Meals in London"
        }]
    }),
    shellComponent: O_
});
function O_({children: a}) {
    return C.jsxs("html", {
        lang: "en",
        children: [C.jsx("head", {
            children: C.jsx(M_, {})
        }), C.jsxs("body", {
            children: [a, C.jsx(A_, {})]
        })]
    })
}
const z_ = jy("/")({
    component: D_
})
  , C_ = [{
    name: "Jollof Rice & Chicken",
    img: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80"
}, {
    name: "Egusi Soup & Pounded Yam",
    img: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80"
}, {
    name: "Suya Skewers",
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80"
}, {
    name: "Pepper Soup",
    img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80"
}, {
    name: "Fried Plantain & Beans",
    img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&q=80"
}, {
    name: "Moi Moi",
    img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80"
}]
  , N_ = [{
    title: "Weekly Meal Prep",
    description: "Freshly prepared Nigerian dishes portioned and delivered to your door every week. No fuss, just flavour.",
    img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80"
}, {
    title: "In-Home Cooking",
    description: "Our experienced chefs come to your home and cook a full Nigerian feast for you and your family or guests.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80"
}, {
    title: "Custom Meal Plans",
    description: "Tailored nutrition-conscious Nigerian meal plans designed around your dietary needs and taste preferences.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80"
}];
function D_() {
    const [a,i] = nt.useState(!1);
    return C.jsxs("div", {
        style: {
            background: "linear-gradient(135deg, #fff7ed 0%, #ffe4d6 100%)",
            minHeight: "100vh"
        },
        children: [C.jsxs("header", {
            style: {
                background: "#7c2d12"
            },
            className: "sticky top-0 z-50 shadow-lg",
            children: [C.jsxs("div", {
                className: "max-w-7xl mx-auto px-6 py-4 flex items-center justify-between",
                children: [C.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [C.jsx("span", {
                        className: "text-2xl",
                        children: "🍲"
                    }), C.jsx("span", {
                        className: "text-white font-bold text-xl tracking-wide",
                        children: "HomeTaste Kitchen"
                    })]
                }), C.jsxs("nav", {
                    className: "hidden md:flex items-center gap-8",
                    children: [["About", "Services", "Meals"].map(u => C.jsx("a", {
                        href: `#${u.toLowerCase()}`,
                        className: "text-orange-200 hover:text-white font-medium transition-colors duration-200",
                        children: u
                    }, u)), C.jsx("a", {
                        href: "#services",
                        style: {
                            background: "#ea580c"
                        },
                        className: "px-5 py-2 rounded-full text-white font-semibold hover:opacity-90 transition-opacity",
                        children: "Order Now"
                    })]
                }), C.jsx("button", {
                    className: "md:hidden text-white text-2xl",
                    onClick: () => i(!a),
                    "aria-label": "Toggle menu",
                    children: a ? "✕" : "☰"
                })]
            }), a && C.jsx("div", {
                style: {
                    background: "#6b1f0a"
                },
                className: "md:hidden px-6 pb-4 flex flex-col gap-4",
                children: ["About", "Services", "Meals"].map(u => C.jsx("a", {
                    href: `#${u.toLowerCase()}`,
                    className: "text-orange-200 font-medium",
                    onClick: () => i(!1),
                    children: u
                }, u))
            })]
        }), C.jsxs("section", {
            className: "relative min-h-screen flex items-center justify-center text-center overflow-hidden",
            style: {
                minHeight: "90vh"
            },
            children: [C.jsx("div", {
                className: "absolute inset-0 bg-cover bg-center",
                style: {
                    backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80')"
                }
            }), C.jsx("div", {
                className: "absolute inset-0",
                style: {
                    background: "rgba(60, 10, 0, 0.62)"
                }
            }), C.jsxs("div", {
                className: "relative z-10 px-6 max-w-3xl mx-auto",
                children: [C.jsx("p", {
                    className: "animate-fade-in-up text-orange-300 font-semibold uppercase tracking-widest mb-4 text-sm",
                    children: "London's #1 Nigerian Food Service"
                }), C.jsxs("h1", {
                    className: "animate-fade-in-up-delay-1 text-white font-extrabold leading-tight mb-6",
                    style: {
                        fontSize: "clamp(2rem, 5vw, 3.5rem)"
                    },
                    children: ["Authentic Nigerian Meals", C.jsx("br", {}), "Delivered to Your Door"]
                }), C.jsx("p", {
                    className: "animate-fade-in-up-delay-2 text-orange-100 text-lg mb-10 leading-relaxed",
                    children: "Fresh, home-style Nigerian dishes crafted with love and delivered weekly across London. Experience the taste of home, wherever you are."
                }), C.jsxs("div", {
                    className: "animate-fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center",
                    children: [C.jsx("a", {
                        href: "#services",
                        style: {
                            background: "#ea580c"
                        },
                        className: "px-8 py-4 rounded-full text-white font-bold text-lg hover:opacity-90 transition-all hover:scale-105 shadow-lg",
                        children: "Subscribe Now"
                    }), C.jsx("a", {
                        href: "#services",
                        className: "px-8 py-4 rounded-full text-white font-bold text-lg border-2 border-white hover:bg-white hover:text-orange-900 transition-all hover:scale-105",
                        children: "Book Cooking Service"
                    })]
                })]
            })]
        }), C.jsx("section", {
            id: "about",
            className: "py-24 px-6 max-w-7xl mx-auto",
            children: C.jsxs("div", {
                className: "flex flex-col md:flex-row items-center gap-16",
                children: [C.jsx("div", {
                    className: "w-full md:w-1/2 rounded-3xl overflow-hidden shadow-2xl",
                    children: C.jsx("img", {
                        src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
                        alt: "Nigerian home cooking",
                        className: "w-full h-96 object-cover"
                    })
                }), C.jsxs("div", {
                    className: "w-full md:w-1/2",
                    children: [C.jsx("p", {
                        className: "text-orange-600 font-semibold uppercase tracking-widest text-sm mb-3",
                        children: "Our Story"
                    }), C.jsx("h2", {
                        className: "font-extrabold leading-tight mb-6",
                        style: {
                            color: "#7c2d12",
                            fontSize: "clamp(1.75rem, 3vw, 2.75rem)"
                        },
                        children: "Home-Cooked Nigerian Food for Busy Londoners"
                    }), C.jsx("p", {
                        className: "text-gray-700 text-lg leading-relaxed mb-5",
                        children: "HomeTaste Kitchen was born from a simple desire: to bring the warmth and richness of Nigerian home cooking to busy professionals and families across London. We know how hard it is to find food that truly tastes like home."
                    }), C.jsx("p", {
                        className: "text-gray-700 text-lg leading-relaxed mb-8",
                        children: "Our chefs use traditional recipes, fresh ingredients sourced locally and from trusted suppliers, and cook every meal with the same care your grandmother would. Whether you're a Nigerian living abroad longing for familiar flavours, or someone curious to explore West African cuisine — we've got you covered."
                    }), C.jsx("div", {
                        className: "flex gap-10",
                        children: [["500+", "Happy Customers"], ["5★", "Average Rating"], ["3 yrs", "Serving London"]].map( ([u,r]) => C.jsxs("div", {
                            className: "text-center",
                            children: [C.jsx("div", {
                                className: "text-3xl font-extrabold",
                                style: {
                                    color: "#ea580c"
                                },
                                children: u
                            }), C.jsx("div", {
                                className: "text-gray-500 text-sm mt-1",
                                children: r
                            })]
                        }, r))
                    })]
                })]
            })
        }), C.jsx("section", {
            id: "services",
            className: "py-24 px-6",
            style: {
                background: "rgba(124,45,18,0.05)"
            },
            children: C.jsxs("div", {
                className: "max-w-7xl mx-auto",
                children: [C.jsxs("div", {
                    className: "text-center mb-16",
                    children: [C.jsx("p", {
                        className: "text-orange-600 font-semibold uppercase tracking-widest text-sm mb-3",
                        children: "What We Offer"
                    }), C.jsx("h2", {
                        className: "font-extrabold",
                        style: {
                            color: "#7c2d12",
                            fontSize: "clamp(1.75rem, 3vw, 2.75rem)"
                        },
                        children: "Our Services"
                    })]
                }), C.jsx("div", {
                    className: "grid md:grid-cols-3 gap-8",
                    children: N_.map(u => C.jsxs("div", {
                        className: "bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group",
                        children: [C.jsx("div", {
                            className: "overflow-hidden h-52",
                            children: C.jsx("img", {
                                src: u.img,
                                alt: u.title,
                                className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            })
                        }), C.jsxs("div", {
                            className: "p-7",
                            children: [C.jsx("h3", {
                                className: "text-xl font-bold mb-3",
                                style: {
                                    color: "#7c2d12"
                                },
                                children: u.title
                            }), C.jsx("p", {
                                className: "text-gray-600 leading-relaxed mb-5",
                                children: u.description
                            }), C.jsx("a", {
                                href: "#contact",
                                style: {
                                    color: "#ea580c"
                                },
                                className: "font-semibold hover:underline",
                                children: "Learn more →"
                            })]
                        })]
                    }, u.title))
                })]
            })
        }), C.jsxs("section", {
            id: "meals",
            className: "py-24 px-6 max-w-7xl mx-auto",
            children: [C.jsxs("div", {
                className: "text-center mb-16",
                children: [C.jsx("p", {
                    className: "text-orange-600 font-semibold uppercase tracking-widest text-sm mb-3",
                    children: "This Week's Menu"
                }), C.jsx("h2", {
                    className: "font-extrabold",
                    style: {
                        color: "#7c2d12",
                        fontSize: "clamp(1.75rem, 3vw, 2.75rem)"
                    },
                    children: "Taste the Flavours of Nigeria"
                })]
            }), C.jsx("div", {
                className: "grid grid-cols-2 md:grid-cols-3 gap-5",
                children: C_.map(u => C.jsxs("div", {
                    className: "relative rounded-2xl overflow-hidden shadow-md group cursor-pointer",
                    style: {
                        aspectRatio: "4/3"
                    },
                    children: [C.jsx("img", {
                        src: u.img,
                        alt: u.name,
                        className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    }), C.jsx("div", {
                        className: "absolute inset-0 flex items-end p-4",
                        style: {
                            background: "linear-gradient(to top, rgba(60,10,0,0.75) 0%, transparent 60%)"
                        },
                        children: C.jsx("span", {
                            className: "text-white font-semibold text-sm",
                            children: u.name
                        })
                    })]
                }, u.name))
            })]
        }), C.jsx("section", {
            className: "py-24 px-6",
            style: {
                background: "#7c2d12"
            },
            children: C.jsxs("div", {
                className: "max-w-3xl mx-auto text-center",
                children: [C.jsx("p", {
                    className: "text-orange-300 font-semibold uppercase tracking-widest text-sm mb-8",
                    children: "What Our Customers Say"
                }), C.jsx("blockquote", {
                    className: "text-white text-2xl md:text-3xl font-light leading-relaxed mb-8 italic",
                    children: `"HomeTaste Kitchen is the closest thing to my mum's cooking I've found in London. The jollof rice is absolutely perfect — smoky, rich, and full of flavour. My whole family looks forward to our weekly delivery!"`
                }), C.jsxs("div", {
                    className: "flex items-center justify-center gap-4",
                    children: [C.jsx("div", {
                        className: "w-12 h-12 rounded-full bg-orange-400 flex items-center justify-center text-white font-bold text-lg",
                        children: "A"
                    }), C.jsxs("div", {
                        className: "text-left",
                        children: [C.jsx("div", {
                            className: "text-orange-200 font-semibold",
                            children: "Adaeze O."
                        }), C.jsx("div", {
                            className: "text-orange-300 text-sm",
                            children: "Subscriber · Peckham, London"
                        })]
                    })]
                }), C.jsx("div", {
                    className: "flex justify-center gap-1 mt-6",
                    children: Array.from({
                        length: 5
                    }).map( (u, r) => C.jsx("span", {
                        className: "text-orange-400 text-xl",
                        children: "★"
                    }, r))
                })]
            })
        }), C.jsx("section", {
            className: "py-20 px-6",
            style: {
                background: "linear-gradient(135deg, #ea580c, #c2410c)"
            },
            children: C.jsxs("div", {
                className: "max-w-3xl mx-auto text-center",
                children: [C.jsx("h2", {
                    className: "text-white font-extrabold text-3xl md:text-4xl mb-5",
                    children: "Ready to Taste Home?"
                }), C.jsx("p", {
                    className: "text-orange-100 text-lg mb-8",
                    children: "Join hundreds of happy customers across London enjoying authentic Nigerian meals every week."
                }), C.jsx("a", {
                    href: "#services",
                    className: "inline-block bg-white font-bold text-lg px-10 py-4 rounded-full hover:opacity-90 transition-all hover:scale-105 shadow-lg",
                    style: {
                        color: "#7c2d12"
                    },
                    children: "Get Started Today"
                })]
            })
        }), C.jsx("footer", {
            style: {
                background: "#7c2d12"
            },
            className: "py-12 px-6",
            children: C.jsxs("div", {
                className: "max-w-7xl mx-auto",
                children: [C.jsxs("div", {
                    className: "flex flex-col md:flex-row justify-between items-start gap-10 mb-10",
                    children: [C.jsxs("div", {
                        className: "max-w-xs",
                        children: [C.jsxs("div", {
                            className: "flex items-center gap-2 mb-4",
                            children: [C.jsx("span", {
                                className: "text-2xl",
                                children: "🍲"
                            }), C.jsx("span", {
                                className: "text-white font-bold text-xl",
                                children: "HomeTaste Kitchen"
                            })]
                        }), C.jsx("p", {
                            className: "text-orange-200 text-sm leading-relaxed",
                            children: "Authentic Nigerian meals delivered to your door across London. Freshly made, full of flavour."
                        })]
                    }), C.jsxs("div", {
                        children: [C.jsx("h4", {
                            className: "text-white font-semibold mb-4",
                            children: "Quick Links"
                        }), C.jsx("ul", {
                            className: "space-y-2",
                            children: ["About", "Services", "Meals"].map(u => C.jsx("li", {
                                children: C.jsx("a", {
                                    href: `#${u.toLowerCase()}`,
                                    className: "text-orange-200 hover:text-white text-sm transition-colors",
                                    children: u
                                })
                            }, u))
                        })]
                    }), C.jsxs("div", {
                        children: [C.jsx("h4", {
                            className: "text-white font-semibold mb-4",
                            children: "Contact"
                        }), C.jsxs("ul", {
                            className: "space-y-2 text-orange-200 text-sm",
                            children: [C.jsx("li", {
                                children: "📧 hello@hometastekitchen.co.uk"
                            }), C.jsx("li", {
                                children: "📞 +44 20 7946 0958"
                            }), C.jsx("li", {
                                children: "📍 London, United Kingdom"
                            })]
                        })]
                    })]
                }), C.jsxs("div", {
                    className: "border-t border-orange-900 pt-6 text-center text-orange-300 text-sm",
                    children: ["© ", new Date().getFullYear(), " HomeTaste Kitchen. All rights reserved. Made with ❤️ in London."]
                })]
            })
        })]
    })
}
const j_ = "modulepreload"
  , L_ = function(a) {
    return "/" + a
}
  , Tp = {}
  , U_ = function(i, u, r) {
    let c = Promise.resolve();
    if (u && u.length > 0) {
        let y = function(m) {
            return Promise.all(m.map(S => Promise.resolve(S).then(g => ({
                status: "fulfilled",
                value: g
            }), g => ({
                status: "rejected",
                reason: g
            }))))
        };
        document.getElementsByTagName("link");
        const h = document.querySelector("meta[property=csp-nonce]")
          , p = h?.nonce || h?.getAttribute("nonce");
        c = y(u.map(m => {
            if (m = L_(m),
            m in Tp)
                return;
            Tp[m] = !0;
            const S = m.endsWith(".css")
              , g = S ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${m}"]${g}`))
                return;
            const x = document.createElement("link");
            if (x.rel = S ? "stylesheet" : j_,
            S || (x.as = "script"),
            x.crossOrigin = "",
            x.href = m,
            p && x.setAttribute("nonce", p),
            document.head.appendChild(x),
            S)
                return new Promise( (_, w) => {
                    x.addEventListener("load", _),
                    x.addEventListener("error", () => w(new Error(`Unable to preload CSS for ${m}`)))
                }
                )
        }
        ))
    }
    function d(h) {
        const p = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (p.payload = h,
        window.dispatchEvent(p),
        !p.defaultPrevented)
            throw h
    }
    return c.then(h => {
        for (const p of h || [])
            p.status === "rejected" && d(p.reason);
        return i().catch(d)
    }
    )
}
  , B_ = [{
    id: 1,
    name: "Product 1",
    image: "/placeholder.png",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    shortDescription: "A generic product description for your first product.",
    price: 3e3
}]
  , H_ = () => U_( () => import("./_productId-DApv18J8.js"), [])
  , q_ = jy("/products/$productId")({
    component: s_(H_, "component"),
    loader: async ({params: a}) => {
        const i = B_.find(u => u.id === +a.productId);
        if (!i)
            throw new Error("Product not found");
        return i
    }
})
  , Y_ = z_.update({
    id: "/",
    path: "/",
    getParentRoute: () => zc
})
  , G_ = q_.update({
    id: "/products/$productId",
    path: "/products/$productId",
    getParentRoute: () => zc
})
  , X_ = {
    IndexRoute: Y_,
    ProductsProductIdRoute: G_
}
  , V_ = zc._addFileChildren(X_)
  , Q_ = () => S_({
    routeTree: V_,
    scrollRestoration: !0,
    defaultPreloadStaleTime: 0
});
async function Z_() {
    const a = await Q_();
    let i;
    return i = [],
    window.__TSS_START_OPTIONS__ = {
        serializationAdapters: i
    },
    i.push(_x),
    a.options.serializationAdapters && i.push(...a.options.serializationAdapters),
    a.update({
        basepath: "",
        serializationAdapters: i
    }),
    a.stores.matchesId.state.length || await Rx(a),
    a
}
async function K_() {
    const a = await Z_();
    return window.$_TSR?.h(),
    a
}
var fc;
function J_() {
    return fc || (fc = K_()),
    C.jsx(wx, {
        promise: fc,
        children: a => C.jsx(__, {
            router: a
        })
    })
}
nt.startTransition( () => {
    d0.hydrateRoot(document, C.jsx(nt.StrictMode, {
        children: C.jsx(J_, {})
    }))
}
);
export {Dy as L, q_ as R, C as j};
