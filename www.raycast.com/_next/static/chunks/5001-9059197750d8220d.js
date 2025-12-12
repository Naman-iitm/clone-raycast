! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "3226148a-6e15-4278-8d0b-c3e0197855d2", e._sentryDebugIdIdentifier = "sentry-dbid-3226148a-6e15-4278-8d0b-c3e0197855d2")
    } catch (e) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [5001], {
        99376: function(e, n, t) {
            var r = t(35475);
            t.o(r, "notFound") && t.d(n, {
                notFound: function() {
                    return r.notFound
                }
            }), t.o(r, "useParams") && t.d(n, {
                useParams: function() {
                    return r.useParams
                }
            }), t.o(r, "usePathname") && t.d(n, {
                usePathname: function() {
                    return r.usePathname
                }
            }), t.o(r, "useRouter") && t.d(n, {
                useRouter: function() {
                    return r.useRouter
                }
            }), t.o(r, "useSearchParams") && t.d(n, {
                useSearchParams: function() {
                    return r.useSearchParams
                }
            }), t.o(r, "useSelectedLayoutSegments") && t.d(n, {
                useSelectedLayoutSegments: function() {
                    return r.useSelectedLayoutSegments
                }
            })
        },
        49008: function(e, n, t) {
            t.d(n, {
                Close: function() {
                    return q
                },
                Content: function() {
                    return Y
                },
                Portal: function() {
                    return X
                },
                Root: function() {
                    return B
                },
                Trigger: function() {
                    return K
                }
            });
            var r = t(2265),
                o = t(6741),
                u = t(98575),
                a = t(57437),
                s = t(15278),
                i = t(86097),
                l = t(99103),
                c = t(99255),
                d = t(32670),
                p = t(83832),
                f = t(54887),
                v = t(61188),
                m = e => {
                    var n, t;
                    let o, a;
                    let {
                        present: s,
                        children: i
                    } = e, l = function(e) {
                        var n, t;
                        let [o, u] = r.useState(), a = r.useRef({}), s = r.useRef(e), i = r.useRef("none"), [l, c] = (n = e ? "mounted" : "unmounted", t = {
                            mounted: {
                                UNMOUNT: "unmounted",
                                ANIMATION_OUT: "unmountSuspended"
                            },
                            unmountSuspended: {
                                MOUNT: "mounted",
                                ANIMATION_END: "unmounted"
                            },
                            unmounted: {
                                MOUNT: "mounted"
                            }
                        }, r.useReducer((e, n) => {
                            let r = t[e][n];
                            return null != r ? r : e
                        }, n));
                        return r.useEffect(() => {
                            let e = g(a.current);
                            i.current = "mounted" === l ? e : "none"
                        }, [l]), (0, v.b)(() => {
                            let n = a.current,
                                t = s.current;
                            if (t !== e) {
                                let r = i.current,
                                    o = g(n);
                                e ? c("MOUNT") : "none" === o || (null == n ? void 0 : n.display) === "none" ? c("UNMOUNT") : t && r !== o ? c("ANIMATION_OUT") : c("UNMOUNT"), s.current = e
                            }
                        }, [e, c]), (0, v.b)(() => {
                            if (o) {
                                let e = e => {
                                        let n = g(a.current).includes(e.animationName);
                                        e.target === o && n && f.flushSync(() => c("ANIMATION_END"))
                                    },
                                    n = e => {
                                        e.target === o && (i.current = g(a.current))
                                    };
                                return o.addEventListener("animationstart", n), o.addEventListener("animationcancel", e), o.addEventListener("animationend", e), () => {
                                    o.removeEventListener("animationstart", n), o.removeEventListener("animationcancel", e), o.removeEventListener("animationend", e)
                                }
                            }
                            c("ANIMATION_END")
                        }, [o, c]), {
                            isPresent: ["mounted", "unmountSuspended"].includes(l),
                            ref: r.useCallback(e => {
                                e && (a.current = getComputedStyle(e)), u(e)
                            }, [])
                        }
                    }(s), c = "function" == typeof i ? i({
                        present: l.isPresent
                    }) : r.Children.only(i), d = (0, u.e)(l.ref, (o = null === (n = Object.getOwnPropertyDescriptor(c.props, "ref")) || void 0 === n ? void 0 : n.get) && "isReactWarning" in o && o.isReactWarning ? c.ref : (o = null === (t = Object.getOwnPropertyDescriptor(c, "ref")) || void 0 === t ? void 0 : t.get) && "isReactWarning" in o && o.isReactWarning ? c.props.ref : c.props.ref || c.ref);
                    return "function" == typeof i || l.isPresent ? r.cloneElement(c, {
                        ref: d
                    }) : null
                };

            function g(e) {
                return (null == e ? void 0 : e.animationName) || "none"
            }
            m.displayName = "Presence";
            var h = t(66840),
                N = t(37053),
                P = t(80886),
                y = t(5478),
                C = t(99157),
                x = "Popover",
                [b, O] = function(e, n = []) {
                    let t = [],
                        o = () => {
                            let n = t.map(e => r.createContext(e));
                            return function(t) {
                                let o = t ? .[e] || n;
                                return r.useMemo(() => ({
                                    [`__scope${e}`]: { ...t,
                                        [e]: o
                                    }
                                }), [t, o])
                            }
                        };
                    return o.scopeName = e, [function(n, o) {
                        let u = r.createContext(o),
                            s = t.length;

                        function i(n) {
                            let {
                                scope: t,
                                children: o,
                                ...i
                            } = n, l = t ? .[e][s] || u, c = r.useMemo(() => i, Object.values(i));
                            return (0, a.jsx)(l.Provider, {
                                value: c,
                                children: o
                            })
                        }
                        return t = [...t, o], i.displayName = n + "Provider", [i, function(t, a) {
                            let i = a ? .[e][s] || u,
                                l = r.useContext(i);
                            if (l) return l;
                            if (void 0 !== o) return o;
                            throw Error(`\`${t}\` must be used within \`${n}\``)
                        }]
                    }, function(...e) {
                        let n = e[0];
                        if (1 === e.length) return n;
                        let t = () => {
                            let t = e.map(e => ({
                                useScope: e(),
                                scopeName: e.scopeName
                            }));
                            return function(e) {
                                let o = t.reduce((n, {
                                    useScope: t,
                                    scopeName: r
                                }) => {
                                    let o = t(e)[`__scope${r}`];
                                    return { ...n,
                                        ...o
                                    }
                                }, {});
                                return r.useMemo(() => ({
                                    [`__scope${n.scopeName}`]: o
                                }), [o])
                            }
                        };
                        return t.scopeName = n.scopeName, t
                    }(o, ...n)]
                }(x, [d.D7]),
                R = (0, d.D7)(),
                [w, _] = b(x),
                E = e => {
                    let {
                        __scopePopover: n,
                        children: t,
                        open: o,
                        defaultOpen: u,
                        onOpenChange: s,
                        modal: i = !1
                    } = e, l = R(n), p = r.useRef(null), [f, v] = r.useState(!1), [m = !1, g] = (0, P.T)({
                        prop: o,
                        defaultProp: u,
                        onChange: s
                    });
                    return (0, a.jsx)(d.fC, { ...l,
                        children: (0, a.jsx)(w, {
                            scope: n,
                            contentId: (0, c.M)(),
                            triggerRef: p,
                            open: m,
                            onOpenChange: g,
                            onOpenToggle: r.useCallback(() => g(e => !e), [g]),
                            hasCustomAnchor: f,
                            onCustomAnchorAdd: r.useCallback(() => v(!0), []),
                            onCustomAnchorRemove: r.useCallback(() => v(!1), []),
                            modal: i,
                            children: t
                        })
                    })
                };
            E.displayName = x;
            var M = "PopoverAnchor";
            r.forwardRef((e, n) => {
                let {
                    __scopePopover: t,
                    ...o
                } = e, u = _(M, t), s = R(t), {
                    onCustomAnchorAdd: i,
                    onCustomAnchorRemove: l
                } = u;
                return r.useEffect(() => (i(), () => l()), [i, l]), (0, a.jsx)(d.ee, { ...s,
                    ...o,
                    ref: n
                })
            }).displayName = M;
            var j = "PopoverTrigger",
                A = r.forwardRef((e, n) => {
                    let {
                        __scopePopover: t,
                        ...r
                    } = e, s = _(j, t), i = R(t), l = (0, u.e)(n, s.triggerRef), c = (0, a.jsx)(h.WV.button, {
                        type: "button",
                        "aria-haspopup": "dialog",
                        "aria-expanded": s.open,
                        "aria-controls": s.contentId,
                        "data-state": Z(s.open),
                        ...r,
                        ref: l,
                        onClick: (0, o.M)(e.onClick, s.onOpenToggle)
                    });
                    return s.hasCustomAnchor ? c : (0, a.jsx)(d.ee, {
                        asChild: !0,
                        ...i,
                        children: c
                    })
                });
            A.displayName = j;
            var D = "PopoverPortal",
                [I, T] = b(D, {
                    forceMount: void 0
                }),
                S = e => {
                    let {
                        __scopePopover: n,
                        forceMount: t,
                        children: r,
                        container: o
                    } = e, u = _(D, n);
                    return (0, a.jsx)(I, {
                        scope: n,
                        forceMount: t,
                        children: (0, a.jsx)(m, {
                            present: t || u.open,
                            children: (0, a.jsx)(p.h, {
                                asChild: !0,
                                container: o,
                                children: r
                            })
                        })
                    })
                };
            S.displayName = D;
            var k = "PopoverContent",
                F = r.forwardRef((e, n) => {
                    let t = T(k, e.__scopePopover),
                        {
                            forceMount: r = t.forceMount,
                            ...o
                        } = e,
                        u = _(k, e.__scopePopover);
                    return (0, a.jsx)(m, {
                        present: r || u.open,
                        children: u.modal ? (0, a.jsx)(U, { ...o,
                            ref: n
                        }) : (0, a.jsx)(L, { ...o,
                            ref: n
                        })
                    })
                });
            F.displayName = k;
            var U = r.forwardRef((e, n) => {
                    let t = _(k, e.__scopePopover),
                        s = r.useRef(null),
                        i = (0, u.e)(n, s),
                        l = r.useRef(!1);
                    return r.useEffect(() => {
                        let e = s.current;
                        if (e) return (0, y.Ry)(e)
                    }, []), (0, a.jsx)(C.Z, {
                        as: N.g7,
                        allowPinchZoom: !0,
                        children: (0, a.jsx)(W, { ...e,
                            ref: i,
                            trapFocus: t.open,
                            disableOutsidePointerEvents: !0,
                            onCloseAutoFocus: (0, o.M)(e.onCloseAutoFocus, e => {
                                var n;
                                e.preventDefault(), l.current || null === (n = t.triggerRef.current) || void 0 === n || n.focus()
                            }),
                            onPointerDownOutside: (0, o.M)(e.onPointerDownOutside, e => {
                                let n = e.detail.originalEvent,
                                    t = 0 === n.button && !0 === n.ctrlKey,
                                    r = 2 === n.button || t;
                                l.current = r
                            }, {
                                checkForDefaultPrevented: !1
                            }),
                            onFocusOutside: (0, o.M)(e.onFocusOutside, e => e.preventDefault(), {
                                checkForDefaultPrevented: !1
                            })
                        })
                    })
                }),
                L = r.forwardRef((e, n) => {
                    let t = _(k, e.__scopePopover),
                        o = r.useRef(!1),
                        u = r.useRef(!1);
                    return (0, a.jsx)(W, { ...e,
                        ref: n,
                        trapFocus: !1,
                        disableOutsidePointerEvents: !1,
                        onCloseAutoFocus: n => {
                            var r, a;
                            null === (r = e.onCloseAutoFocus) || void 0 === r || r.call(e, n), n.defaultPrevented || (o.current || null === (a = t.triggerRef.current) || void 0 === a || a.focus(), n.preventDefault()), o.current = !1, u.current = !1
                        },
                        onInteractOutside: n => {
                            var r, a;
                            null === (r = e.onInteractOutside) || void 0 === r || r.call(e, n), n.defaultPrevented || (o.current = !0, "pointerdown" !== n.detail.originalEvent.type || (u.current = !0));
                            let s = n.target;
                            (null === (a = t.triggerRef.current) || void 0 === a ? void 0 : a.contains(s)) && n.preventDefault(), "focusin" === n.detail.originalEvent.type && u.current && n.preventDefault()
                        }
                    })
                }),
                W = r.forwardRef((e, n) => {
                    let {
                        __scopePopover: t,
                        trapFocus: r,
                        onOpenAutoFocus: o,
                        onCloseAutoFocus: u,
                        disableOutsidePointerEvents: c,
                        onEscapeKeyDown: p,
                        onPointerDownOutside: f,
                        onFocusOutside: v,
                        onInteractOutside: m,
                        ...g
                    } = e, h = _(k, t), N = R(t);
                    return (0, i.EW)(), (0, a.jsx)(l.M, {
                        asChild: !0,
                        loop: !0,
                        trapped: r,
                        onMountAutoFocus: o,
                        onUnmountAutoFocus: u,
                        children: (0, a.jsx)(s.XB, {
                            asChild: !0,
                            disableOutsidePointerEvents: c,
                            onInteractOutside: m,
                            onEscapeKeyDown: p,
                            onPointerDownOutside: f,
                            onFocusOutside: v,
                            onDismiss: () => h.onOpenChange(!1),
                            children: (0, a.jsx)(d.VY, {
                                "data-state": Z(h.open),
                                role: "dialog",
                                id: h.contentId,
                                ...N,
                                ...g,
                                ref: n,
                                style: { ...g.style,
                                    "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
                                    "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
                                    "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
                                    "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
                                    "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
                                }
                            })
                        })
                    })
                }),
                $ = "PopoverClose",
                V = r.forwardRef((e, n) => {
                    let {
                        __scopePopover: t,
                        ...r
                    } = e, u = _($, t);
                    return (0, a.jsx)(h.WV.button, {
                        type: "button",
                        ...r,
                        ref: n,
                        onClick: (0, o.M)(e.onClick, () => u.onOpenChange(!1))
                    })
                });

            function Z(e) {
                return e ? "open" : "closed"
            }
            V.displayName = $, r.forwardRef((e, n) => {
                let {
                    __scopePopover: t,
                    ...r
                } = e, o = R(t);
                return (0, a.jsx)(d.Eh, { ...o,
                    ...r,
                    ref: n
                })
            }).displayName = "PopoverArrow";
            var B = E,
                K = A,
                X = S,
                Y = F,
                q = V
        }
    }
]);