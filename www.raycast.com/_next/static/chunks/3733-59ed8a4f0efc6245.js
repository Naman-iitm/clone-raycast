! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            a = (new e.Error).stack;
        a && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[a] = "b1872c6a-2214-4da0-81e8-3677802cbfa6", e._sentryDebugIdIdentifier = "sentry-dbid-b1872c6a-2214-4da0-81e8-3677802cbfa6")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [3733], {
        42849: function(e, a, l) {
            "use strict";
            l.d(a, {
                a: function() {
                    return _
                },
                default: function() {
                    return x
                },
                y: function() {
                    return m
                }
            });
            var n = l(57437),
                i = l(36760),
                o = l.n(i),
                t = l(2265),
                r = l(91301),
                s = l(27094),
                d = l.n(s),
                c = l(78744);
            let m = {
                    raycast: "Raycast",
                    openai: "OpenAI",
                    mistral: "Mistral",
                    perplexity: "Perplexity",
                    meta: "Meta",
                    anthropic: "Anthropic",
                    deepseek: "DeepSeek",
                    google: "Google",
                    xai: "xAI",
                    alibaba: "Alibaba",
                    moonshotai: "Moonshot AI",
                    qwen: "Qwen"
                },
                _ = [{
                    name: m.raycast,
                    brand: "raycast",
                    modelName: "Raycast AI",
                    logo: r.drQ,
                    color: "#FA6F6F"
                }, {
                    name: m.openai,
                    brand: "openai",
                    modelName: "ChatGPT",
                    logo: r.Ru_,
                    color: "#fff"
                }, {
                    name: m.mistral,
                    brand: "mistral",
                    modelName: "Mistral",
                    logo: r.aEO,
                    color: "#50C6D8"
                }, {
                    name: m.perplexity,
                    brand: "perplexity",
                    modelName: "Perplexity",
                    logo: r.yhm,
                    color: "#50C6D8"
                }, {
                    name: m.meta,
                    brand: "meta",
                    modelName: "LLama",
                    logo: r.epo,
                    color: "#0662DE"
                }, {
                    name: m.anthropic,
                    brand: "anthropic",
                    modelName: "Claude",
                    logo: r.yNX,
                    color: "#CA775A"
                }, {
                    name: m.deepseek,
                    brand: "deepseek",
                    modelName: "DeepSeek",
                    logo: r.r6z,
                    color: "#5F74F6"
                }, {
                    name: m.google,
                    brand: "google",
                    modelName: "Gemini",
                    logo: function(e) {
                        return (0, n.jsx)("svg", {
                            viewBox: "0 0 16 16",
                            fill: "none",
                            xmlns: "http://www.w3.org/2000/svg",
                            style: {
                                transform: "scale(0.9)"
                            },
                            ...e,
                            children: (0, n.jsx)("path", {
                                d: "M5.79395 0.910599C4.27755 1.43666 2.9698 2.43514 2.06281 3.75938C1.15581 5.08362 0.697362 6.66382 0.75481 8.26787C0.812258 9.87191 1.38257 11.4153 2.38198 12.6712C3.38138 13.9272 4.75721 14.8296 6.30736 15.2458C7.5641 15.5701 8.8808 15.5843 10.1443 15.2873C11.2888 15.0302 12.347 14.4803 13.2152 13.6913C14.1188 12.8451 14.7747 11.7687 15.1123 10.5777C15.4792 9.28246 15.5445 7.92042 15.3032 6.59606H8.24597V9.52357H12.3331C12.2514 9.99049 12.0763 10.4361 11.8184 10.8338C11.5605 11.2315 11.225 11.5731 10.832 11.8381C10.3329 12.1683 9.77033 12.3905 9.18029 12.4902C8.58857 12.6003 7.98162 12.6003 7.3899 12.4902C6.79012 12.3663 6.22275 12.1188 5.724 11.7634C4.92265 11.1961 4.32094 10.3902 4.00474 9.46073C3.68329 8.5138 3.68329 7.48726 4.00474 6.54033C4.22982 5.87659 4.6019 5.27226 5.09321 4.77244C5.65546 4.18996 6.36727 3.7736 7.15057 3.56904C7.93387 3.36448 8.75838 3.37963 9.53363 3.61282C10.1393 3.79865 10.6931 4.12348 11.1509 4.56139C11.6118 4.10292 12.0718 3.64326 12.5311 3.18241C12.7682 2.9346 13.0267 2.69864 13.2603 2.4449C12.5613 1.79457 11.741 1.28849 10.8462 0.955656C9.2167 0.363977 7.43374 0.348076 5.79395 0.910599Z",
                                fill: "currentColor"
                            })
                        })
                    },
                    color: "#428EF3"
                }, {
                    name: m.xai,
                    brand: "xai",
                    modelName: "Grok",
                    logo: r.m4u,
                    color: "#fff"
                }, {
                    name: m.alibaba,
                    brand: "alibaba",
                    modelName: "Alibaba",
                    logo: r.KUn,
                    color: "#fff"
                }, {
                    name: m.moonshotai,
                    brand: "moonshotai",
                    modelName: "Moonshot AI",
                    logo: r.umN,
                    color: "#fff"
                }, {
                    name: m.qwen,
                    brand: "qwen",
                    modelName: "Qwen",
                    logo: r.bO2,
                    color: "#fff"
                }];

            function p(e) {
                let {
                    value: a,
                    of: l = 5
                } = e;
                return (0, n.jsx)("div", {
                    className: d().rating,
                    children: Array.from({
                        length: l
                    }, (e, l) => (0, n.jsx)("div", {
                        className: o()({
                            [d().active]: l < a
                        })
                    }, l))
                })
            }

            function h(e) {
                let {
                    allModels: a
                } = e, [l, i] = (0, t.useState)("openai"), r = (0, t.useMemo)(() => a.filter(e => e.provider_brand === l), [a, l]), s = Math.max(...a.map(e => {
                    let {
                        provider_brand: l
                    } = e;
                    return a.filter(e => l === e.provider_brand).length
                })), c = _.filter(e => {
                    let {
                        brand: l
                    } = e;
                    return a.some(e => e.provider_brand === l && "raycast" !== e.provider)
                });
                return (0, n.jsxs)("div", {
                    children: [(0, n.jsx)("div", {
                        className: o()(d().tabsContainer, "hide-scrollbars"),
                        children: (0, n.jsx)("div", {
                            className: d().tabs,
                            children: c.map((e, a) => {
                                let {
                                    brand: t,
                                    name: r,
                                    logo: s
                                } = e;
                                return (0, n.jsxs)("div", {
                                    className: o()(d().model, {
                                        [d().active]: l === t
                                    }),
                                    onClick: e => {
                                        e.preventDefault(), i(t)
                                    },
                                    children: [(0, n.jsx)(s, {}), (0, n.jsx)("span", {
                                        className: d().providerName,
                                        children: r
                                    })]
                                }, a)
                            })
                        })
                    }), (0, n.jsx)("div", {
                        className: o()(d().tableContainer, "hide-scrollbars"),
                        children: (0, n.jsxs)("table", {
                            className: d().table,
                            children: [(0, n.jsx)("thead", {
                                children: (0, n.jsxs)("tr", {
                                    children: [(0, n.jsx)("th", {
                                        className: d().columnSpacer,
                                        children: (0, n.jsxs)("div", {
                                            className: d().wrapper,
                                            children: [(0, n.jsx)("span", {
                                                className: d().label,
                                                children: "model"
                                            }), (0, n.jsx)("div", {
                                                className: d().spacing,
                                                children: a.map(e => {
                                                    let {
                                                        name: a,
                                                        in_better_ai_subscription: l,
                                                        provider_brand: i,
                                                        provider_name: o
                                                    } = e;
                                                    return (0, n.jsxs)("span", {
                                                        children: [a, o.toLowerCase() !== i.toLowerCase() ? " (".concat(o, ")") : "", l && "*"]
                                                    }, a)
                                                })
                                            })]
                                        })
                                    }), (0, n.jsx)("th", {
                                        children: "speed"
                                    }), (0, n.jsx)("th", {
                                        children: "intelligence"
                                    }), (0, n.jsx)("th", {
                                        children: "context"
                                    })]
                                })
                            }), (0, n.jsxs)("tbody", {
                                children: [r.map(e => (0, n.jsxs)("tr", {
                                    children: [(0, n.jsxs)("td", {
                                        children: [e.name, e.provider_name.toLowerCase() !== e.provider_brand.toLowerCase() ? " (".concat(e.provider_name, ")") : "", e.in_better_ai_subscription && "*"]
                                    }), (0, n.jsx)("td", {
                                        children: (0, n.jsx)(p, {
                                            value: e.speed
                                        })
                                    }), (0, n.jsx)("td", {
                                        children: (0, n.jsx)(p, {
                                            value: e.intelligence
                                        })
                                    }), (0, n.jsx)("td", {
                                        children: e.context > 999 ? "".concat(Math.floor(e.context / 1e3), "M") : "".concat(e.context, "k")
                                    })]
                                }, e.id)), Array.from({
                                    length: s - Object.keys(r).length
                                }).map((e, a) => (0, n.jsx)("tr", {
                                    children: (0, n.jsx)("td", {
                                        colSpan: 4
                                    })
                                }, a))]
                            })]
                        })
                    }), (0, n.jsx)("span", {
                        className: d().requiresBetterAi,
                        style: {
                            visibility: Object.values(r).filter(e => {
                                let {
                                    in_better_ai_subscription: a
                                } = e;
                                return a
                            }).length > 0 ? "visible" : "hidden"
                        },
                        children: "*requires Advanced AI add-on"
                    })]
                })
            }

            function x(e) {
                let {
                    allModels: a,
                    title: l
                } = e;
                return (0, n.jsx)(n.Fragment, {
                    children: (0, n.jsxs)("div", {
                        className: d().container,
                        id: "ai-models",
                        children: [l || (0, n.jsxs)("div", {
                            className: d().text,
                            children: [(0, n.jsx)(c.Z, {
                                title: "One Interface.",
                                subtitle: "Dozens of models.",
                                lgCenter: !0
                            }), (0, n.jsxs)("p", {
                                className: d().paragraph,
                                children: ["Choose a ", (0, n.jsx)("i", {
                                    children: "faster"
                                }), " model when speed matters and a smarter one for more complex tasks."]
                            })]
                        }), (0, n.jsx)("div", {
                            style: {
                                flexGrow: 1
                            },
                            children: (0, n.jsx)(h, {
                                allModels: a
                            })
                        })]
                    })
                })
            }
        },
        78744: function(e, a, l) {
            "use strict";
            l.d(a, {
                Z: function() {
                    return s
                }
            });
            var n = l(57437),
                i = l(36760),
                o = l.n(i),
                t = l(18094),
                r = l.n(t);

            function s(e) {
                let {
                    title: a,
                    subtitle: l,
                    className: i,
                    size: t = "lg",
                    lgCenter: s = !1,
                    smLeft: d = !1,
                    wrap: c = !1
                } = e;
                return (0, n.jsx)(n.Fragment, {
                    children: (0, n.jsxs)("div", {
                        className: o()(r().titleContainer, i, r()[t], d && r()["sm-left"], s && r()["lg-center"], {
                            [r().wrap]: c
                        }),
                        children: [(0, n.jsx)("h2", {
                            children: a
                        }), (0, n.jsx)("h5", {
                            children: l
                        })]
                    })
                })
            }
        },
        61392: function(e, a, l) {
            "use strict";
            l.d(a, {
                $N: function() {
                    return u
                },
                Dialog: function() {
                    return m
                },
                DialogContent: function() {
                    return x
                },
                DialogTrigger: function() {
                    return _
                }
            });
            var n = l(57437),
                i = l(2265),
                o = l(38546),
                t = l(36760),
                r = l.n(t),
                s = l(91301),
                d = l(82856),
                c = l.n(d);
            let m = o.fC,
                _ = o.xz,
                p = o.h_;
            o.x8;
            let h = i.forwardRef((e, a) => {
                let {
                    className: l,
                    ...i
                } = e;
                return (0, n.jsx)(o.aV, {
                    ref: a,
                    className: r()(c().overlay, l),
                    ...i
                })
            });
            h.displayName = o.aV.displayName;
            let x = i.forwardRef((e, a) => {
                let {
                    className: l,
                    children: i,
                    size: t = "medium",
                    ...d
                } = e;
                return (0, n.jsx)(p, {
                    children: (0, n.jsx)(h, {
                        children: (0, n.jsxs)(o.VY, {
                            ref: a,
                            className: r()(c().content, c()[t], l),
                            ...d,
                            children: [i, (0, n.jsx)(o.x8, {
                                "aria-label": "Close",
                                className: c().close,
                                children: (0, n.jsx)(s.wqn, {})
                            })]
                        })
                    })
                })
            });
            x.displayName = o.VY.displayName;
            let u = i.forwardRef((e, a) => {
                let {
                    className: l,
                    ...i
                } = e;
                return (0, n.jsx)(o.Dx, {
                    ref: a,
                    className: r()(c().title, l),
                    ...i
                })
            });
            u.displayName = o.Dx.displayName, i.forwardRef((e, a) => {
                let {
                    className: l,
                    ...i
                } = e;
                return (0, n.jsx)(o.dk, {
                    ref: a,
                    className: r()(c().description, l),
                    ...i
                })
            }).displayName = o.dk.displayName
        },
        64392: function(e, a, l) {
            "use strict";
            var n = l(57437),
                i = l(36760),
                o = l.n(i),
                t = l(2265),
                r = l(27648),
                s = l(14767),
                d = l.n(s);
            let c = t.forwardRef((e, a) => {
                let {
                    children: l,
                    className: i,
                    renderAs: s = "button",
                    href: c = "",
                    theme: m = "light",
                    ..._
                } = e;
                return "link" === s ? (0, n.jsx)(r.default, {
                    href: c,
                    className: o()(d().button, d()[m], i),
                    children: l
                }) : t.createElement(s, {
                    ref: a,
                    className: o()(d().button, d()[m], i),
                    "aria-disabled": "disabled" in _ && _.disabled,
                    ..."a" === s && c ? {
                        href: c
                    } : {},
                    ..._
                }, l)
            });
            c.displayName = "Button", a.Z = c
        },
        69086: function(e, a, l) {
            "use strict";
            l.d(a, {
                ModelsTable: function() {
                    return h
                },
                Z: function() {
                    return x
                }
            });
            var n = l(57437),
                i = l(2265),
                o = l(91301),
                t = l(36760),
                r = l.n(t),
                s = l(29116),
                d = l(61392),
                c = l(42849),
                m = l(32952),
                _ = l.n(m);

            function p(e) {
                let {
                    value: a,
                    of: l = 5
                } = e;
                return (0, n.jsx)("div", {
                    className: _().rating,
                    children: Array.from({
                        length: l
                    }, (e, l) => (0, n.jsx)("div", {
                        className: r()({
                            [_().active]: l < a
                        })
                    }, l))
                })
            }
            let h = e => {
                let {
                    models: a,
                    expanded: l
                } = e, t = (0, i.useMemo)(() => [...a.pro, ...a.advanced].reduce((e, a) => (e[a.provider_brand] = [...e[a.provider_brand] || [], a], e), {}), [a]);
                return (0, n.jsx)("div", {
                    className: _().container,
                    children: (0, n.jsxs)("div", {
                        className: r()(_().content, {
                            [_().expanded]: l
                        }),
                        children: [(0, n.jsxs)("div", {
                            className: r()(_().header, {
                                [_().expanded]: l
                            }),
                            children: [(0, n.jsx)("div", {
                                className: _().providerColumn,
                                children: "Brand"
                            }), (0, n.jsx)("div", {
                                className: _().modelColumn,
                                children: "Model"
                            }), l && (0, n.jsxs)(n.Fragment, {
                                children: [(0, n.jsx)("div", {
                                    className: _().expandedColumn,
                                    children: "Speed"
                                }), (0, n.jsx)("div", {
                                    className: _().expandedColumn,
                                    children: "Intelligence"
                                }), (0, n.jsx)("div", {
                                    className: _().expandedColumn,
                                    children: "Context"
                                })]
                            }), (0, n.jsx)("div", {
                                className: _().tierColumn,
                                children: "Pro"
                            }), (0, n.jsx)("div", {
                                className: _().tierColumn,
                                children: "Advanced AI"
                            })]
                        }), Object.entries(t).map(e => {
                            var a;
                            let [i, t] = e, s = null === (a = c.a.find(e => e.brand === i)) || void 0 === a ? void 0 : a.logo;
                            if (l) return t.map((e, a) => (0, n.jsxs)("div", {
                                className: r()(_().row, {
                                    [_().expanded]: l
                                }),
                                "data-first-in-provider": 0 === a ? "true" : void 0,
                                "data-last-in-provider": a === t.length - 1 ? "true" : void 0,
                                children: [(0, n.jsx)("div", {
                                    className: _().providerInfo,
                                    children: 0 === a && (0, n.jsxs)(n.Fragment, {
                                        children: [s && (0, n.jsx)(s, {
                                            width: 16,
                                            height: 16,
                                            className: _().providerIcon
                                        }), (0, n.jsx)("span", {
                                            className: _().providerName,
                                            children: c.y[e.provider_brand] || e.provider_brand
                                        })]
                                    })
                                }), (0, n.jsxs)("div", {
                                    className: _().modelNames,
                                    children: [e.name, " ", e.provider_name.toLowerCase() !== i.toLowerCase() && "(".concat(e.provider_name, ")")]
                                }), (0, n.jsx)("div", {
                                    className: _().expandedContainer,
                                    children: (0, n.jsx)(p, {
                                        value: e.speed
                                    })
                                }), (0, n.jsx)("div", {
                                    className: _().expandedContainer,
                                    children: (0, n.jsx)(p, {
                                        value: e.intelligence
                                    })
                                }), (0, n.jsx)("div", {
                                    className: _().expandedContainer,
                                    children: e.context > 999 ? "".concat(Math.floor(e.context / 1e3), "M") : "".concat(e.context, "k")
                                }), (0, n.jsx)("div", {
                                    className: _().checkContainer,
                                    children: !e.in_better_ai_subscription && (0, n.jsx)(o.nQG, {
                                        className: _().checkIcon,
                                        width: 16,
                                        height: 16
                                    })
                                }), (0, n.jsx)("div", {
                                    className: _().checkContainer,
                                    children: (0, n.jsx)(o.nQG, {
                                        className: _().checkIcon,
                                        width: 16,
                                        height: 16
                                    })
                                })]
                            }, "".concat(i, "-").concat(e.id)));
                            let d = t.filter(e => !e.in_better_ai_subscription),
                                m = t.filter(e => e.in_better_ai_subscription);
                            return (0, n.jsxs)("div", {
                                className: _().row,
                                children: [(0, n.jsxs)("div", {
                                    className: _().providerInfo,
                                    children: [s && (0, n.jsx)(s, {
                                        width: 16,
                                        height: 16,
                                        className: _().providerIcon
                                    }), (0, n.jsx)("span", {
                                        className: _().providerName,
                                        children: c.y[i] || i
                                    })]
                                }), (0, n.jsxs)("div", {
                                    className: _().modelsContainer,
                                    children: [d.length > 0 && (0, n.jsxs)("div", {
                                        className: _().modelRow,
                                        children: [(0, n.jsx)("div", {
                                            className: _().modelNames,
                                            children: d.map(e => e.provider_name.toLowerCase() !== i.toLowerCase() ? "".concat(e.name, " (").concat(e.provider_name, ")") : e.name).join(", ")
                                        }), (0, n.jsx)("div", {
                                            className: _().checkContainer,
                                            children: (0, n.jsx)(o.nQG, {
                                                className: _().checkIcon,
                                                width: 16,
                                                height: 16
                                            })
                                        }), (0, n.jsx)("div", {
                                            className: _().checkContainer,
                                            children: (0, n.jsx)(o.nQG, {
                                                className: _().checkIcon,
                                                width: 16,
                                                height: 16
                                            })
                                        })]
                                    }), m.length > 0 && (0, n.jsxs)("div", {
                                        className: "".concat(_().modelRow, " ").concat(d.length > 0 ? _().withBorder : ""),
                                        children: [(0, n.jsx)("div", {
                                            className: _().modelNames,
                                            children: m.map(e => e.provider_name.toLowerCase() !== i.toLowerCase() ? "".concat(e.name, " (").concat(e.provider_name, ")") : e.name).join(", ")
                                        }), (0, n.jsx)("div", {
                                            className: _().checkContainer
                                        }), (0, n.jsx)("div", {
                                            className: _().checkContainer,
                                            children: (0, n.jsx)(o.nQG, {
                                                className: _().checkIcon,
                                                width: 16,
                                                height: 16
                                            })
                                        })]
                                    })]
                                })]
                            }, i)
                        })]
                    })
                })
            };

            function x(e) {
                let {
                    children: a
                } = e, [l, o] = (0, i.useState)({
                    pro: [],
                    advanced: []
                });
                return (0, i.useEffect)(() => {
                    (async function() {
                        o((await (0, s.cF)()).reduce((e, a) => {
                            let l = a.in_better_ai_subscription ? "advanced" : "pro";
                            return { ...e,
                                [l]: [...e[l], a]
                            }
                        }, {
                            pro: [],
                            advanced: []
                        }))
                    })()
                }, []), (0, n.jsxs)(d.Dialog, {
                    children: [(0, n.jsx)(d.DialogTrigger, {
                        asChild: !0,
                        children: a
                    }), (0, n.jsxs)(d.DialogContent, {
                        children: [(0, n.jsx)(d.$N, {
                            className: _().title,
                            children: "Overview of AI models included in paid plans"
                        }), (0, n.jsx)(h, {
                            models: l
                        })]
                    })]
                })
            }
        },
        27094: function(e) {
            e.exports = {
                container: "AIModels_container__vVoKp",
                text: "AIModels_text__0YGHD",
                paragraph: "AIModels_paragraph__bige_",
                tabsContainer: "AIModels_tabsContainer__Y8S_6",
                tabs: "AIModels_tabs__Ch9JI",
                providerName: "AIModels_providerName__mlm4T",
                model: "AIModels_model__rdQ4I",
                active: "AIModels_active__R_XSG",
                tableContainer: "AIModels_tableContainer__9PA49",
                table: "AIModels_table__0oOp9",
                columnSpacer: "AIModels_columnSpacer__zqBiZ",
                wrapper: "AIModels_wrapper__yBp46",
                label: "AIModels_label__QJpVL",
                spacing: "AIModels_spacing__2w0cW",
                requiresBetterAi: "AIModels_requiresBetterAi__U2yq7",
                rating: "AIModels_rating__R9TUp"
            }
        },
        18094: function(e) {
            e.exports = {
                titleContainer: "TitleSubtitle_titleContainer__kowRX",
                lg: "TitleSubtitle_lg__bFvOH",
                sm: "TitleSubtitle_sm__vb492",
                "lg-center": "TitleSubtitle_lg-center__dP5OC",
                "sm-left": "TitleSubtitle_sm-left__CokNV",
                wrap: "TitleSubtitle_wrap__bHRFs"
            }
        },
        82856: function(e) {
            e.exports = {
                overlay: "Dialog_overlay__LfLCp",
                overlayShow: "Dialog_overlayShow__x16yp",
                content: "Dialog_content__GxuW7",
                contentShow: "Dialog_contentShow__Ly8HO",
                small: "Dialog_small__kDaPT",
                medium: "Dialog_medium__dvV_G",
                large: "Dialog_large__yeL4J",
                title: "Dialog_title__tyaBI",
                description: "Dialog_description__el9p3",
                close: "Dialog_close__lonzx"
            }
        },
        14767: function(e) {
            e.exports = {
                button: "Button_button__JJiqJ",
                light: "Button_light__KdYEB",
                dark: "Button_dark__dyBom",
                danger: "Button_danger___h_pQ"
            }
        },
        32952: function(e) {
            e.exports = {
                title: "AiModelsDetailsTooltip_title__voLK5",
                container: "AiModelsDetailsTooltip_container__FQXJY",
                content: "AiModelsDetailsTooltip_content__IKy7i",
                expanded: "AiModelsDetailsTooltip_expanded__ZmmtM",
                header: "AiModelsDetailsTooltip_header__jdYO8",
                providerColumn: "AiModelsDetailsTooltip_providerColumn__26Ml4",
                modelColumn: "AiModelsDetailsTooltip_modelColumn__0E_K9",
                expandedColumn: "AiModelsDetailsTooltip_expandedColumn__aSbUG",
                tierColumn: "AiModelsDetailsTooltip_tierColumn__iii_R",
                row: "AiModelsDetailsTooltip_row__8AUqA",
                providerInfo: "AiModelsDetailsTooltip_providerInfo__z7mxB",
                providerName: "AiModelsDetailsTooltip_providerName__S9HzT",
                providerIcon: "AiModelsDetailsTooltip_providerIcon__CqQxE",
                modelsContainer: "AiModelsDetailsTooltip_modelsContainer__vQhQ3",
                modelRow: "AiModelsDetailsTooltip_modelRow__wP7rr",
                withBorder: "AiModelsDetailsTooltip_withBorder__1JP9m",
                modelNames: "AiModelsDetailsTooltip_modelNames__sFOXz",
                checkContainer: "AiModelsDetailsTooltip_checkContainer__igx2m",
                expandedContainer: "AiModelsDetailsTooltip_expandedContainer__pYmoH",
                checkIcon: "AiModelsDetailsTooltip_checkIcon__grNPx",
                rating: "AiModelsDetailsTooltip_rating___m_p3",
                active: "AiModelsDetailsTooltip_active__HJMwU"
            }
        }
    }
]);