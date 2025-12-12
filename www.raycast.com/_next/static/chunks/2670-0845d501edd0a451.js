! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = (new e.Error).stack;
        t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "f0cdfe7d-6154-4157-8a2c-791ae31a4fd1", e._sentryDebugIdIdentifier = "sentry-dbid-f0cdfe7d-6154-4157-8a2c-791ae31a4fd1")
    } catch (e) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [2670], {
        32670: function(e, t, r) {
            r.d(t, {
                ee: function() {
                    return E
                },
                Eh: function() {
                    return W
                },
                VY: function() {
                    return O
                },
                fC: function() {
                    return z
                },
                D7: function() {
                    return h
                }
            });
            var n = r(2265),
                o = r(97859),
                i = r(67686),
                a = r(66840),
                l = r(57437),
                d = n.forwardRef((e, t) => {
                    let {
                        children: r,
                        width: n = 10,
                        height: o = 5,
                        ...i
                    } = e;
                    return (0, l.jsx)(a.WV.svg, { ...i,
                        ref: t,
                        width: n,
                        height: o,
                        viewBox: "0 0 30 10",
                        preserveAspectRatio: "none",
                        children: e.asChild ? r : (0, l.jsx)("polygon", {
                            points: "0,0 30,0 15,10"
                        })
                    })
                });
            d.displayName = "Arrow";
            var s = r(98575),
                u = r(26606),
                c = r(61188),
                p = "Popper",
                [f, h] = function(e, t = []) {
                    let r = [],
                        o = () => {
                            let t = r.map(e => n.createContext(e));
                            return function(r) {
                                let o = r ? .[e] || t;
                                return n.useMemo(() => ({
                                    [`__scope${e}`]: { ...r,
                                        [e]: o
                                    }
                                }), [r, o])
                            }
                        };
                    return o.scopeName = e, [function(t, o) {
                        let i = n.createContext(o),
                            a = r.length;

                        function d(t) {
                            let {
                                scope: r,
                                children: o,
                                ...d
                            } = t, s = r ? .[e][a] || i, u = n.useMemo(() => d, Object.values(d));
                            return (0, l.jsx)(s.Provider, {
                                value: u,
                                children: o
                            })
                        }
                        return r = [...r, o], d.displayName = t + "Provider", [d, function(r, l) {
                            let d = l ? .[e][a] || i,
                                s = n.useContext(d);
                            if (s) return s;
                            if (void 0 !== o) return o;
                            throw Error(`\`${r}\` must be used within \`${t}\``)
                        }]
                    }, function(...e) {
                        let t = e[0];
                        if (1 === e.length) return t;
                        let r = () => {
                            let r = e.map(e => ({
                                useScope: e(),
                                scopeName: e.scopeName
                            }));
                            return function(e) {
                                let o = r.reduce((t, {
                                    useScope: r,
                                    scopeName: n
                                }) => {
                                    let o = r(e)[`__scope${n}`];
                                    return { ...t,
                                        ...o
                                    }
                                }, {});
                                return n.useMemo(() => ({
                                    [`__scope${t.scopeName}`]: o
                                }), [o])
                            }
                        };
                        return r.scopeName = t.scopeName, r
                    }(o, ...t)]
                }(p),
                [v, g] = f(p),
                m = e => {
                    let {
                        __scopePopper: t,
                        children: r
                    } = e, [o, i] = n.useState(null);
                    return (0, l.jsx)(v, {
                        scope: t,
                        anchor: o,
                        onAnchorChange: i,
                        children: r
                    })
                };
            m.displayName = p;
            var x = "PopperAnchor",
                y = n.forwardRef((e, t) => {
                    let {
                        __scopePopper: r,
                        virtualRef: o,
                        ...i
                    } = e, d = g(x, r), u = n.useRef(null), c = (0, s.e)(t, u);
                    return n.useEffect(() => {
                        d.onAnchorChange((null == o ? void 0 : o.current) || u.current)
                    }), o ? null : (0, l.jsx)(a.WV.div, { ...i,
                        ref: c
                    })
                });
            y.displayName = x;
            var w = "PopperContent",
                [b, A] = f(w),
                C = n.forwardRef((e, t) => {
                    var r, d, p, f, h, v, m, x;
                    let {
                        __scopePopper: y,
                        side: A = "bottom",
                        sideOffset: C = 0,
                        align: N = "center",
                        alignOffset: S = 0,
                        arrowPadding: _ = 0,
                        avoidCollisions: z = !0,
                        collisionBoundary: E = [],
                        collisionPadding: O = 0,
                        sticky: W = "partial",
                        hideWhenDetached: k = !1,
                        updatePositionStrategy: H = "optimized",
                        onPlaced: I,
                        ...Y
                    } = e, D = g(w, y), [M, $] = n.useState(null), B = (0, s.e)(t, e => $(e)), [V, F] = n.useState(null), X = function(e) {
                        let [t, r] = n.useState(void 0);
                        return (0, c.b)(() => {
                            if (e) {
                                r({
                                    width: e.offsetWidth,
                                    height: e.offsetHeight
                                });
                                let t = new ResizeObserver(t => {
                                    let n, o;
                                    if (!Array.isArray(t) || !t.length) return;
                                    let i = t[0];
                                    if ("borderBoxSize" in i) {
                                        let e = i.borderBoxSize,
                                            t = Array.isArray(e) ? e[0] : e;
                                        n = t.inlineSize, o = t.blockSize
                                    } else n = e.offsetWidth, o = e.offsetHeight;
                                    r({
                                        width: n,
                                        height: o
                                    })
                                });
                                return t.observe(e, {
                                    box: "border-box"
                                }), () => t.unobserve(e)
                            }
                            r(void 0)
                        }, [e]), t
                    }(V), q = null !== (m = null == X ? void 0 : X.width) && void 0 !== m ? m : 0, G = null !== (x = null == X ? void 0 : X.height) && void 0 !== x ? x : 0, J = "number" == typeof O ? O : {
                        top: 0,
                        right: 0,
                        bottom: 0,
                        left: 0,
                        ...O
                    }, K = Array.isArray(E) ? E : [E], L = K.length > 0, Q = {
                        padding: J,
                        boundary: K.filter(j),
                        altBoundary: L
                    }, {
                        refs: T,
                        floatingStyles: U,
                        placement: Z,
                        isPositioned: ee,
                        middlewareData: et
                    } = (0, o.YF)({
                        strategy: "fixed",
                        placement: A + ("center" !== N ? "-" + N : ""),
                        whileElementsMounted: function() {
                            for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                            return (0, i.Me)(...t, {
                                animationFrame: "always" === H
                            })
                        },
                        elements: {
                            reference: D.anchor
                        },
                        middleware: [(0, o.cv)({
                            mainAxis: C + G,
                            alignmentAxis: S
                        }), z && (0, o.uY)({
                            mainAxis: !0,
                            crossAxis: !1,
                            limiter: "partial" === W ? (0, o.dr)() : void 0,
                            ...Q
                        }), z && (0, o.RR)({ ...Q
                        }), (0, o.dp)({ ...Q,
                            apply: e => {
                                let {
                                    elements: t,
                                    rects: r,
                                    availableWidth: n,
                                    availableHeight: o
                                } = e, {
                                    width: i,
                                    height: a
                                } = r.reference, l = t.floating.style;
                                l.setProperty("--radix-popper-available-width", "".concat(n, "px")), l.setProperty("--radix-popper-available-height", "".concat(o, "px")), l.setProperty("--radix-popper-anchor-width", "".concat(i, "px")), l.setProperty("--radix-popper-anchor-height", "".concat(a, "px"))
                            }
                        }), V && (0, o.x7)({
                            element: V,
                            padding: _
                        }), P({
                            arrowWidth: q,
                            arrowHeight: G
                        }), k && (0, o.Cp)({
                            strategy: "referenceHidden",
                            ...Q
                        })]
                    }), [er, en] = R(Z), eo = (0, u.W)(I);
                    (0, c.b)(() => {
                        ee && (null == eo || eo())
                    }, [ee, eo]);
                    let ei = null === (r = et.arrow) || void 0 === r ? void 0 : r.x,
                        ea = null === (d = et.arrow) || void 0 === d ? void 0 : d.y,
                        el = (null === (p = et.arrow) || void 0 === p ? void 0 : p.centerOffset) !== 0,
                        [ed, es] = n.useState();
                    return (0, c.b)(() => {
                        M && es(window.getComputedStyle(M).zIndex)
                    }, [M]), (0, l.jsx)("div", {
                        ref: T.setFloating,
                        "data-radix-popper-content-wrapper": "",
                        style: { ...U,
                            transform: ee ? U.transform : "translate(0, -200%)",
                            minWidth: "max-content",
                            zIndex: ed,
                            "--radix-popper-transform-origin": [null === (f = et.transformOrigin) || void 0 === f ? void 0 : f.x, null === (h = et.transformOrigin) || void 0 === h ? void 0 : h.y].join(" "),
                            ...(null === (v = et.hide) || void 0 === v ? void 0 : v.referenceHidden) && {
                                visibility: "hidden",
                                pointerEvents: "none"
                            }
                        },
                        dir: e.dir,
                        children: (0, l.jsx)(b, {
                            scope: y,
                            placedSide: er,
                            onArrowChange: F,
                            arrowX: ei,
                            arrowY: ea,
                            shouldHideArrow: el,
                            children: (0, l.jsx)(a.WV.div, {
                                "data-side": er,
                                "data-align": en,
                                ...Y,
                                ref: B,
                                style: { ...Y.style,
                                    animation: ee ? void 0 : "none"
                                }
                            })
                        })
                    })
                });
            C.displayName = w;
            var N = "PopperArrow",
                S = {
                    top: "bottom",
                    right: "left",
                    bottom: "top",
                    left: "right"
                },
                _ = n.forwardRef(function(e, t) {
                    let {
                        __scopePopper: r,
                        ...n
                    } = e, o = A(N, r), i = S[o.placedSide];
                    return (0, l.jsx)("span", {
                        ref: o.onArrowChange,
                        style: {
                            position: "absolute",
                            left: o.arrowX,
                            top: o.arrowY,
                            [i]: 0,
                            transformOrigin: {
                                top: "",
                                right: "0 0",
                                bottom: "center 0",
                                left: "100% 0"
                            }[o.placedSide],
                            transform: {
                                top: "translateY(100%)",
                                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                                bottom: "rotate(180deg)",
                                left: "translateY(50%) rotate(-90deg) translateX(50%)"
                            }[o.placedSide],
                            visibility: o.shouldHideArrow ? "hidden" : void 0
                        },
                        children: (0, l.jsx)(d, { ...n,
                            ref: t,
                            style: { ...n.style,
                                display: "block"
                            }
                        })
                    })
                });

            function j(e) {
                return null !== e
            }
            _.displayName = N;
            var P = e => ({
                name: "transformOrigin",
                options: e,
                fn(t) {
                    var r, n, o, i, a;
                    let {
                        placement: l,
                        rects: d,
                        middlewareData: s
                    } = t, u = (null === (r = s.arrow) || void 0 === r ? void 0 : r.centerOffset) !== 0, c = u ? 0 : e.arrowWidth, p = u ? 0 : e.arrowHeight, [f, h] = R(l), v = {
                        start: "0%",
                        center: "50%",
                        end: "100%"
                    }[h], g = (null !== (i = null === (n = s.arrow) || void 0 === n ? void 0 : n.x) && void 0 !== i ? i : 0) + c / 2, m = (null !== (a = null === (o = s.arrow) || void 0 === o ? void 0 : o.y) && void 0 !== a ? a : 0) + p / 2, x = "", y = "";
                    return "bottom" === f ? (x = u ? v : "".concat(g, "px"), y = "".concat(-p, "px")) : "top" === f ? (x = u ? v : "".concat(g, "px"), y = "".concat(d.floating.height + p, "px")) : "right" === f ? (x = "".concat(-p, "px"), y = u ? v : "".concat(m, "px")) : "left" === f && (x = "".concat(d.floating.width + p, "px"), y = u ? v : "".concat(m, "px")), {
                        data: {
                            x,
                            y
                        }
                    }
                }
            });

            function R(e) {
                let [t, r = "center"] = e.split("-");
                return [t, r]
            }
            var z = m,
                E = y,
                O = C,
                W = _
        }
    }
]);