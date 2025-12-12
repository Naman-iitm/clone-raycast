! function() {
    try {
        var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            n = (new e.Error).stack;
        n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "ecfc3ee5-e049-4726-a100-11aca77c8278", e._sentryDebugIdIdentifier = "sentry-dbid-ecfc3ee5-e049-4726-a100-11aca77c8278")
    } catch (e) {}
}(), (self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9581], {
        60559: function(e, n, s) {
            "use strict";
            var r, a = s(94746);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l() {
                return (l = Object.assign ? Object.assign.bind() : function(e) {
                    for (var n = 1; n < arguments.length; n++) {
                        var s = arguments[n];
                        for (var r in s)({}).hasOwnProperty.call(s, r) && (e[r] = s[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function t(e, n, s) {
                var r;
                return (r = function(e, n) {
                    if ("object" != i(e) || !e) return e;
                    var s = e[Symbol.toPrimitive];
                    if (void 0 !== s) {
                        var r = s.call(e, n || "default");
                        if ("object" != i(r)) return r;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === n ? String : Number)(e)
                }(n, "string"), (n = "symbol" == i(r) ? r : r + "") in e) ? Object.defineProperty(e, n, {
                    value: s,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = s, e
            }
            n.Z = function(e) {
                return a.createElement("svg", l({
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 54 54"
                }, e), a.createElement("g", {
                    filter: "url(#check-rosette-team_svg__a)"
                }, a.createElement("path", {
                    fill: "#96B3FF",
                    fillRule: "evenodd",
                    d: "m33.121 12.082-1.648-1.764a6.125 6.125 0 0 0-8.95 0l-1.648 1.764a.13.13 0 0 1-.095.04l-2.413-.082a6.125 6.125 0 0 0-6.328 6.328l.082 2.412a.13.13 0 0 1-.04.096l-1.763 1.648a6.125 6.125 0 0 0 0 8.95l1.763 1.648c.026.025.04.06.04.095l-.082 2.413a6.125 6.125 0 0 0 6.328 6.328l2.413-.081a.13.13 0 0 1 .095.04l1.648 1.762a6.125 6.125 0 0 0 8.95 0l1.648-1.763a.13.13 0 0 1 .096-.04l2.412.082a6.125 6.125 0 0 0 6.328-6.328l-.081-2.413a.13.13 0 0 1 .04-.095l1.763-1.648a6.125 6.125 0 0 0 0-8.95l-1.764-1.648a.13.13 0 0 1-.04-.096l.082-2.412a6.125 6.125 0 0 0-6.328-6.328l-2.412.081a.13.13 0 0 1-.096-.04m-8.406.285a3.125 3.125 0 0 1 4.566 0l1.648 1.763a3.13 3.13 0 0 0 2.389.99l2.412-.082a3.125 3.125 0 0 1 3.23 3.229l-.083 2.412c-.03.902.33 1.773.99 2.389l1.763 1.648a3.125 3.125 0 0 1 0 4.566l-1.763 1.648a3.13 3.13 0 0 0-.99 2.389l.082 2.412a3.125 3.125 0 0 1-3.229 3.229l-2.412-.082a3.13 3.13 0 0 0-2.389.99l-1.648 1.763a3.125 3.125 0 0 1-4.566 0l-1.648-1.763a3.13 3.13 0 0 0-2.389-.99l-2.412.082a3.125 3.125 0 0 1-3.229-3.229l.082-2.412a3.13 3.13 0 0 0-.99-2.389l-1.763-1.648a3.125 3.125 0 0 1 0-4.566l1.763-1.648a3.13 3.13 0 0 0 .99-2.389l-.082-2.412a3.125 3.125 0 0 1 3.229-3.229l2.412.082c.902.03 1.773-.33 2.389-.99zm5.558 9.24a1.5 1.5 0 0 1 2.204 2.036h-.002l-.007.01-.035.037-.14.158c-.124.14-.306.348-.53.615a40 40 0 0 0-1.723 2.205c-1.339 1.845-2.788 4.188-3.484 6.406a1.5 1.5 0 0 1-2.492.611l-3.75-3.75a1.5 1.5 0 1 1 2.121-2.12l2.135 2.134c.88-1.884 2.033-3.652 3.043-5.043a43 43 0 0 1 2.433-3.046l.163-.183.045-.05.013-.014z",
                    clipRule: "evenodd",
                    style: t(t({
                        fill: "#96b3ff"
                    }, "fill", "color(display-p3 .5882 .702 1)"), "fillOpacity", 1)
                })), r || (r = a.createElement("defs", null, a.createElement("filter", {
                    id: "check-rosette-team_svg__a",
                    width: 52.672,
                    height: 52.672,
                    x: .662,
                    y: .663,
                    colorInterpolationFilters: "sRGB",
                    filterUnits: "userSpaceOnUse"
                }, a.createElement("feFlood", {
                    floodOpacity: 0,
                    result: "BackgroundImageFix"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", null), a.createElement("feGaussianBlur", {
                    stdDeviation: 3.856
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    operator: "out"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0.588235 0 0 0 0 0.701961 0 0 0 0 1 0 0 0 0.71 0"
                }), a.createElement("feBlend", {
                    in2: "BackgroundImageFix",
                    result: "effect1_dropShadow_2739_27975"
                }), a.createElement("feBlend", { in: "SourceGraphic",
                    in2: "effect1_dropShadow_2739_27975",
                    result: "shape"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: -.964
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: 1.928
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0"
                }), a.createElement("feBlend", {
                    in2: "shape",
                    mode: "overlay",
                    result: "effect2_innerShadow_2739_27975"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: .89
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: .482
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                }), a.createElement("feBlend", {
                    in2: "effect2_innerShadow_2739_27975",
                    mode: "overlay",
                    result: "effect3_innerShadow_2739_27975"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: -.964
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: 1.928
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0"
                }), a.createElement("feBlend", {
                    in2: "effect3_innerShadow_2739_27975",
                    mode: "overlay",
                    result: "effect4_innerShadow_2739_27975"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: .89
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: .482
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                }), a.createElement("feBlend", {
                    in2: "effect4_innerShadow_2739_27975",
                    mode: "overlay",
                    result: "effect5_innerShadow_2739_27975"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: .89
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: .482
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                }), a.createElement("feBlend", {
                    in2: "effect5_innerShadow_2739_27975",
                    mode: "overlay",
                    result: "effect6_innerShadow_2739_27975"
                })))))
            }
        },
        38131: function(e, n, s) {
            "use strict";
            s.r(n);
            var r, a = s(94746);

            function i(e) {
                return (i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e) {
                    return typeof e
                } : function(e) {
                    return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e
                })(e)
            }

            function l() {
                return (l = Object.assign ? Object.assign.bind() : function(e) {
                    for (var n = 1; n < arguments.length; n++) {
                        var s = arguments[n];
                        for (var r in s)({}).hasOwnProperty.call(s, r) && (e[r] = s[r])
                    }
                    return e
                }).apply(null, arguments)
            }

            function t(e, n, s) {
                var r;
                return (r = function(e, n) {
                    if ("object" != i(e) || !e) return e;
                    var s = e[Symbol.toPrimitive];
                    if (void 0 !== s) {
                        var r = s.call(e, n || "default");
                        if ("object" != i(r)) return r;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === n ? String : Number)(e)
                }(n, "string"), (n = "symbol" == i(r) ? r : r + "") in e) ? Object.defineProperty(e, n, {
                    value: s,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : e[n] = s, e
            }
            n.default = function(e) {
                return a.createElement("svg", l({
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 54 54"
                }, e), a.createElement("g", {
                    filter: "url(#check-rossette_svg__a)"
                }, a.createElement("path", {
                    fill: "#A2DFFD",
                    fillRule: "evenodd",
                    d: "m33.121 12.082-1.648-1.764a6.125 6.125 0 0 0-8.95 0l-1.648 1.764a.13.13 0 0 1-.095.04l-2.413-.082a6.125 6.125 0 0 0-6.328 6.328l.082 2.412a.13.13 0 0 1-.04.096l-1.763 1.648a6.125 6.125 0 0 0 0 8.95l1.763 1.648c.026.025.04.06.04.095l-.082 2.413a6.125 6.125 0 0 0 6.328 6.328l2.413-.081a.13.13 0 0 1 .095.04l1.648 1.762a6.125 6.125 0 0 0 8.95 0l1.648-1.763a.13.13 0 0 1 .096-.04l2.412.082a6.125 6.125 0 0 0 6.328-6.328l-.081-2.413a.13.13 0 0 1 .04-.095l1.763-1.648a6.125 6.125 0 0 0 0-8.95l-1.764-1.648a.13.13 0 0 1-.04-.096l.082-2.412a6.125 6.125 0 0 0-6.328-6.328l-2.412.081a.13.13 0 0 1-.096-.04m-8.406.285a3.125 3.125 0 0 1 4.566 0l1.648 1.763a3.13 3.13 0 0 0 2.389.99l2.412-.082a3.125 3.125 0 0 1 3.23 3.229l-.083 2.412c-.03.902.33 1.773.99 2.389l1.763 1.648a3.125 3.125 0 0 1 0 4.566l-1.763 1.648a3.13 3.13 0 0 0-.99 2.389l.082 2.412a3.125 3.125 0 0 1-3.229 3.229l-2.412-.082a3.13 3.13 0 0 0-2.389.99l-1.648 1.763a3.125 3.125 0 0 1-4.566 0l-1.648-1.763a3.13 3.13 0 0 0-2.389-.99l-2.412.082a3.125 3.125 0 0 1-3.229-3.229l.082-2.412a3.13 3.13 0 0 0-.99-2.389l-1.763-1.648a3.125 3.125 0 0 1 0-4.566l1.763-1.648a3.13 3.13 0 0 0 .99-2.389l-.082-2.412a3.125 3.125 0 0 1 3.229-3.229l2.412.082c.902.03 1.773-.33 2.389-.99zm5.558 9.24a1.5 1.5 0 0 1 2.204 2.036h-.002l-.007.01-.035.037-.14.158c-.124.14-.306.348-.53.615a40 40 0 0 0-1.723 2.205c-1.339 1.845-2.788 4.188-3.484 6.406a1.5 1.5 0 0 1-2.492.611l-3.75-3.75a1.5 1.5 0 1 1 2.121-2.12l2.135 2.134c.88-1.884 2.033-3.652 3.043-5.043a43 43 0 0 1 2.433-3.046l.163-.183.045-.05.013-.014z",
                    clipRule: "evenodd",
                    style: t(t({
                        fill: "#a2dffd"
                    }, "fill", "color(display-p3 .6363 .874 .9917)"), "fillOpacity", 1)
                })), r || (r = a.createElement("defs", null, a.createElement("filter", {
                    id: "check-rossette_svg__a",
                    width: 52.672,
                    height: 52.672,
                    x: .662,
                    y: .663,
                    colorInterpolationFilters: "sRGB",
                    filterUnits: "userSpaceOnUse"
                }, a.createElement("feFlood", {
                    floodOpacity: 0,
                    result: "BackgroundImageFix"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", null), a.createElement("feGaussianBlur", {
                    stdDeviation: 3.856
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    operator: "out"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0.388235 0 0 0 0 0.8 0 0 0 0 1 0 0 0 0.71 0"
                }), a.createElement("feBlend", {
                    in2: "BackgroundImageFix",
                    result: "effect1_dropShadow_2739_27959"
                }), a.createElement("feBlend", { in: "SourceGraphic",
                    in2: "effect1_dropShadow_2739_27959",
                    result: "shape"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: -.964
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: 1.928
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0"
                }), a.createElement("feBlend", {
                    in2: "shape",
                    mode: "overlay",
                    result: "effect2_innerShadow_2739_27959"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: .89
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: .482
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                }), a.createElement("feBlend", {
                    in2: "effect2_innerShadow_2739_27959",
                    mode: "overlay",
                    result: "effect3_innerShadow_2739_27959"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: -.964
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: 1.928
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0"
                }), a.createElement("feBlend", {
                    in2: "effect3_innerShadow_2739_27959",
                    mode: "overlay",
                    result: "effect4_innerShadow_2739_27959"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: .89
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: .482
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                }), a.createElement("feBlend", {
                    in2: "effect4_innerShadow_2739_27959",
                    mode: "overlay",
                    result: "effect5_innerShadow_2739_27959"
                }), a.createElement("feColorMatrix", { in: "SourceAlpha",
                    result: "hardAlpha",
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                }), a.createElement("feOffset", {
                    dy: .89
                }), a.createElement("feGaussianBlur", {
                    stdDeviation: .482
                }), a.createElement("feComposite", {
                    in2: "hardAlpha",
                    k2: -1,
                    k3: 1,
                    operator: "arithmetic"
                }), a.createElement("feColorMatrix", {
                    values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                }), a.createElement("feBlend", {
                    in2: "effect5_innerShadow_2739_27959",
                    mode: "overlay",
                    result: "effect6_innerShadow_2739_27959"
                })))))
            }
        },
        1902: function(e, n, s) {
            "use strict";
            s.r(n);
            var r, a = s(94746);

            function i() {
                return (i = Object.assign ? Object.assign.bind() : function(e) {
                    for (var n = 1; n < arguments.length; n++) {
                        var s = arguments[n];
                        for (var r in s)({}).hasOwnProperty.call(s, r) && (e[r] = s[r])
                    }
                    return e
                }).apply(null, arguments)
            }
            n.default = function(e) {
                return a.createElement("svg", i({
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 16 16"
                }, e), r || (r = a.createElement("path", {
                    fill: "currentColor",
                    d: "M12.665 15.358c-.905.844-1.893.711-2.843.311-1.006-.409-1.93-.427-2.991 0-1.33.551-2.03.391-2.825-.31C-.498 10.886.166 4.078 5.28 3.83c1.246.062 2.114.657 2.843.71 1.09-.213 2.133-.826 3.296-.746 1.393.107 2.446.64 3.138 1.6-2.88 1.662-2.197 5.315.443 6.337-.526 1.333-1.21 2.657-2.345 3.635zM8.03 3.778C7.892 1.794 9.563.16 11.483 0c.268 2.293-2.16 4-3.452 3.777"
                })))
            }
        },
        55669: function(e, n, s) {
            "use strict";
            s.r(n);
            var r, a = s(94746);

            function i() {
                return (i = Object.assign ? Object.assign.bind() : function(e) {
                    for (var n = 1; n < arguments.length; n++) {
                        var s = arguments[n];
                        for (var r in s)({}).hasOwnProperty.call(s, r) && (e[r] = s[r])
                    }
                    return e
                }).apply(null, arguments)
            }
            n.default = function(e) {
                return a.createElement("svg", i({
                    xmlns: "http://www.w3.org/2000/svg",
                    fill: "none",
                    viewBox: "0 0 16 16"
                }, e), r || (r = a.createElement("path", {
                    fill: "currentColor",
                    fillRule: "evenodd",
                    d: "M0 0h7.584v7.584H0zm8.416 0h7.583v7.584H8.416zm-.832 8.416H0V16h7.584zm.832 0h7.583V16H8.416z",
                    clipRule: "evenodd"
                })))
            }
        },
        51267: function(e, n, s) {
            "use strict";
            s.r(n), s.d(n, {
                default: function() {
                    return l
                }
            });
            var r = s(57437),
                a = s(64392),
                i = s(1902);

            function l(e) {
                return (0, r.jsx)(a.Z, {
                    theme: e.theme || "light",
                    renderAs: "a",
                    onClick: n => {
                        n.preventDefault(), location.href = e.href || "https://releases.raycast.com/download"
                    },
                    ...e,
                    children: e.children || (0, r.jsxs)(r.Fragment, {
                        children: [(0, r.jsx)(i.default, {}), "Download"]
                    })
                })
            }
        },
        26301: function(e, n, s) {
            "use strict";
            s.d(n, {
                Z: function() {
                    return c
                }
            });
            var r = s(57437),
                a = s(36760),
                i = s.n(a),
                l = s(16784),
                t = s.n(l);

            function c(e) {
                let {
                    id: n,
                    tag: s,
                    title: a,
                    subtitle: l,
                    className: c,
                    align: d = "center",
                    inline: o = !1,
                    style: h,
                    variant: u = "default"
                } = e;
                return (0, r.jsxs)("div", {
                    className: i()(t().container, c, {
                        [t().center]: "center" === d,
                        [t().inline]: o,
                        [t().large]: "large" === u
                    }),
                    style: h,
                    id: n,
                    children: [s && (0, r.jsx)("span", {
                        className: t().tag,
                        children: s
                    }), (0, r.jsx)("h2", {
                        children: a
                    }), l && (0, r.jsx)("p", {
                        children: l
                    })]
                })
            }
        },
        96546: function(e, n, s) {
            "use strict";
            s.d(n, {
                s: function() {
                    return _
                },
                default: function() {
                    return N
                }
            });
            var r = s(57437),
                a = s(91301),
                i = s(36760),
                l = s.n(i),
                t = s(51267),
                c = s(64392),
                d = s(93579),
                o = s(49008),
                h = s(358),
                u = s.n(h);

            function m(e) {
                let {
                    trigger: n,
                    children: s,
                    ...i
                } = e;
                return (0, r.jsxs)(o.Root, {
                    children: [(0, r.jsx)(o.Trigger, {
                        asChild: !0,
                        className: u().trigger,
                        children: n
                    }), (0, r.jsx)(o.Portal, {
                        children: (0, r.jsxs)(o.Content, {
                            sideOffset: 5,
                            className: u().popoverContent,
                            ...i,
                            children: [s, (0, r.jsx)(o.Close, {
                                "aria-label": "Close",
                                className: u().popoverClose,
                                children: (0, r.jsx)(a.Se_, {
                                    width: 16
                                })
                            })]
                        })
                    })]
                })
            }
            var x = s(38131),
                j = s(60559),
                f = s(28492),
                p = s.n(f);
            let _ = 50,
                v = e => {
                    let {
                        children: n,
                        tooltip: s
                    } = e;
                    return (0, r.jsxs)("div", {
                        className: p().tableCell,
                        children: [(0, r.jsx)("div", {
                            className: p().cellContent,
                            children: n
                        }), s && (0, r.jsx)(m, {
                            trigger: (0, r.jsx)("span", {
                                className: p().tooltipAnchor,
                                children: (0, r.jsx)(a.zqj, {})
                            }),
                            children: s
                        })]
                    })
                },
                g = e => {
                    let {
                        children: n
                    } = e;
                    return (0, r.jsx)("div", {
                        className: p().row,
                        children: n
                    })
                };

            function N() {
                let e = (0, d.Z)(),
                    n = () => {
                        let e = document.getElementById("pricing"),
                            n = document.getElementById("navbar"),
                            s = parseInt(getComputedStyle(n).height, 10) + 2 * parseInt(getComputedStyle(n).paddingTop, 10);
                        if (!e) return;
                        let r = e.getBoundingClientRect().top + window.scrollY - s;
                        window.scrollTo({
                            top: r,
                            behavior: "smooth"
                        })
                    },
                    s = () => {
                        let e = document.getElementById("enterprise"),
                            n = document.getElementById("navbar"),
                            s = parseInt(getComputedStyle(n).height, 10) + 2 * parseInt(getComputedStyle(n).paddingTop, 10);
                        if (!e) return;
                        let r = e.getBoundingClientRect().top + window.scrollY - s;
                        window.scrollTo({
                            top: r,
                            behavior: "smooth"
                        })
                    };
                return (0, r.jsx)("div", {
                    className: p().container,
                    children: (0, r.jsxs)("div", {
                        className: p().table,
                        children: [(0, r.jsxs)(g, {
                            children: [(0, r.jsx)("div", {
                                className: p().tableHead
                            }), (0, r.jsx)("div", {
                                className: p().tableHead,
                                children: (0, r.jsx)("div", {
                                    className: p().headWrapper,
                                    children: "Free"
                                })
                            }), (0, r.jsx)("div", {
                                className: p().tableHead,
                                children: (0, r.jsxs)("div", {
                                    className: p().headWrapper,
                                    children: [(0, r.jsx)(x.default, {}), "Pro"]
                                })
                            }), (0, r.jsx)("div", {
                                className: p().tableHead,
                                children: (0, r.jsx)("div", {
                                    className: p().headWrapper,
                                    children: "Team"
                                })
                            }), (0, r.jsx)("div", {
                                className: p().tableHead,
                                children: (0, r.jsxs)("div", {
                                    className: p().headWrapper,
                                    children: [(0, r.jsx)(j.Z, {}), "Team Pro"]
                                })
                            }), (0, r.jsx)("div", {
                                className: p().tableHead,
                                children: (0, r.jsx)("div", {
                                    className: p().headWrapper,
                                    children: "Enterprise"
                                })
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsxs)(v, {
                                children: ["Core features", (0, r.jsx)("span", {
                                    className: p().noMobile,
                                    children: ", including: "
                                }), (0, r.jsx)("span", {
                                    className: l()(p().faded, p().noMobile),
                                    children: "Clipboard History, Quicklinks, Calculator, Snippets, Window Management + more"
                                })]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Thousands of extensions"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Custom Extensions"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Developer Tooling"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                tooltip: "Clipboard History size depends on available disk space.",
                                children: "Clipboard History Size"
                            }), (0, r.jsx)(v, {
                                children: "3 months"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "3 months"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {})]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                tooltip: "Includes Quick AI, AI Chat, AI Commands and other AI enhanced features like AI emoji search.",
                                children: "Raycast AI"
                            }), (0, r.jsxs)(v, {
                                children: [_, " messages"]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsxs)(v, {
                                children: [_, " messages"]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                tooltip: "The Advanced AI Add-on gives you access to the most cutting edge, advanced models from providers like Open AI, Meta, Perplexity and Mistral.",
                                children: "Advanced AI Add-on"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsxs)(v, {
                                children: ["+ $8 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ month"
                                })]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsxs)(v, {
                                children: ["+ $8 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ user / month"
                                })]
                            }), (0, r.jsx)(v, {
                                children: "Custom"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                tooltip: "Cloud Sync keeps Raycast synced across multiple Macs. Some features that can contain sensitive information, like Clipboard History, are not synced for security reasons.",
                                children: "Cloud Sync"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Custom Themes"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Translator"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Raycast Notes"
                            }), (0, r.jsx)(v, {
                                children: "5 notes"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "5 notes"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Custom Window Management Commands"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {})]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Team Members"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Shared Commands"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: "Up to 5"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Shared Quicklinks"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: "Up to 30"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Shared Snippets"
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: "Up to 30"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            }), (0, r.jsx)(v, {
                                children: "Unlimited"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {})]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsxs)(v, {
                                children: [(0, r.jsxs)("div", {
                                    children: ["AI Control Center", (0, r.jsx)("span", {
                                        className: p().noMobile,
                                        children: ", including:"
                                    })]
                                }), (0, r.jsx)("span", {
                                    className: l()(p().faded, p().noMobile),
                                    children: "Organization-Wide Toggle, Bring Your Own Keys, AI Provider Allow-List"
                                })]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsxs)(v, {
                                children: [(0, r.jsxs)("div", {
                                    children: ["Organization Admin Controls", (0, r.jsx)("span", {
                                        className: p().noMobile,
                                        children: ", including:"
                                    })]
                                }), (0, r.jsx)("span", {
                                    className: l()(p().faded, p().noMobile),
                                    children: "SAML and SCIM, Domain Capture, Full Cloud Sync Control, 2FA Enforcemen"
                                })]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.nQG, {})
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {}), (0, r.jsx)(v, {})]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: "Monthly Subscription"
                            }), (0, r.jsx)(v, {
                                children: "Free, Forever."
                            }), (0, r.jsxs)(v, {
                                children: ["$10 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ month"
                                })]
                            }), (0, r.jsxs)(v, {
                                children: ["$0 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ user / month"
                                })]
                            }), (0, r.jsxs)(v, {
                                children: ["$15 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ user / month"
                                })]
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsx)(a.ZNd, {
                                    className: p().faded
                                })
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {
                                children: (0, r.jsxs)("span", {
                                    style: {
                                        display: "flex",
                                        gap: "var(--spacing-1)",
                                        alignItems: "center"
                                    },
                                    children: ["Annual Subscription ", (0, r.jsx)("span", {
                                        className: p().badge,
                                        children: "-20%"
                                    })]
                                })
                            }), (0, r.jsx)(v, {
                                children: "Free, Forever."
                            }), (0, r.jsxs)(v, {
                                children: ["$8 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ month"
                                })]
                            }), (0, r.jsxs)(v, {
                                children: ["$0 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ user / month"
                                })]
                            }), (0, r.jsxs)(v, {
                                children: ["$12 ", (0, r.jsx)("span", {
                                    className: p().faded,
                                    children: "/ user / month"
                                })]
                            }), (0, r.jsx)(v, {
                                children: "Custom"
                            })]
                        }), (0, r.jsxs)(g, {
                            children: [(0, r.jsx)(v, {}), (0, r.jsx)(v, {
                                children: (0, r.jsx)(t.default, {
                                    className: p().cta
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsxs)(c.Z, {
                                    className: p().cta,
                                    onClick: e => {
                                        e.preventDefault(), n()
                                    },
                                    children: [(0, r.jsx)(a.DhE, {}), " Select Plan"]
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsxs)(c.Z, {
                                    className: p().cta,
                                    renderAs: "a",
                                    href: "".concat(e, "://organization/create"),
                                    children: [(0, r.jsx)(a.NL4, {}), " Create Organization"]
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsxs)(c.Z, {
                                    className: p().cta,
                                    onClick: e => {
                                        e.preventDefault(), n()
                                    },
                                    children: [(0, r.jsx)(a.NL4, {}), " Select Plan"]
                                })
                            }), (0, r.jsx)(v, {
                                children: (0, r.jsxs)(c.Z, {
                                    className: p().cta,
                                    onClick: e => {
                                        e.preventDefault(), s()
                                    },
                                    children: [(0, r.jsx)(a.NL4, {}), " Select Plan"]
                                })
                            })]
                        })]
                    })
                })
            }
        },
        77705: function(e, n, s) {
            "use strict";
            s.d(n, {
                C: function() {
                    return h
                }
            });
            var r = s(57437),
                a = s(27648),
                i = s(36760),
                l = s.n(i),
                t = s(91301),
                c = s(64392),
                d = s(37395),
                o = s.n(d);

            function h(e) {
                let {
                    subscriptionInterval: n,
                    teams: s = !1
                } = e;
                return (0, r.jsxs)("div", {
                    className: l()(o().enterprisePlan, s && o().teams),
                    id: "enterprise",
                    children: [(0, r.jsxs)("div", {
                        className: o().enterprisePlanInfo,
                        children: [(0, r.jsx)("div", {
                            className: o().planHead,
                            children: (0, r.jsxs)("div", {
                                className: o().planTitle,
                                children: [(0, r.jsx)("strong", {
                                    children: "Raycast for Enterprise"
                                }), (0, r.jsx)("span", {
                                    children: "For advanced security and control"
                                })]
                            })
                        }), (0, r.jsxs)("div", {
                            className: o().enterpriseBenefits,
                            children: [(0, r.jsxs)("div", {
                                className: o().benefits,
                                children: [(0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.wl8, {
                                        width: 16
                                    }), "Everything in Teams Pro"]
                                }), (0, r.jsx)("div", {
                                    className: o().more,
                                    children: (0, r.jsxs)(a.default, {
                                        href: "https://trust.raycast.com/",
                                        target: "_blank",
                                        className: o().enterpriseTrust,
                                        children: [(0, r.jsx)(t.F$w, {
                                            width: 16
                                        }), " SOC2 Type II Compliant ", (0, r.jsx)(t.LZ3, {
                                            width: 16
                                        })]
                                    })
                                }), (0, r.jsx)("div", {
                                    className: o().enterpriseBenefitsTitle,
                                    children: "AI Control Center:"
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "Organization-Wide Toggle"]
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "Bring Your Own Keys"]
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "AI Provider Allow-List"]
                                })]
                            }), (0, r.jsxs)("div", {
                                className: o().benefits,
                                children: [(0, r.jsx)("div", {
                                    className: o().enterpriseBenefitsTitle,
                                    children: "Organization Admin Controls:"
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "SAML and SCIM"]
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "Domain Capture"]
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "Full Cloud Sync Control"]
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "2FA Enforcement"]
                                }), (0, r.jsxs)("div", {
                                    className: o().more,
                                    children: [(0, r.jsx)(t.rE2, {
                                        width: 16
                                    }), "Extensions Allow-List"]
                                })]
                            })]
                        })]
                    }), (0, r.jsxs)("div", {
                        className: o().enterprisePricing,
                        children: [(0, r.jsxs)("div", {
                            className: o().enterprisePlanTitle,
                            children: [(0, r.jsx)("strong", {
                                children: "Custom Pricing"
                            }), (0, r.jsx)("span", {
                                className: "month" === n ? o().enterprisePlanNotice : "",
                                children: "Only billed annually"
                            })]
                        }), (0, r.jsx)("div", {
                            className: o().planFooter,
                            children: (0, r.jsxs)(c.Z, {
                                theme: "dark",
                                href: "mailto:enterprise@raycast.com",
                                renderAs: "a",
                                children: [(0, r.jsx)(t._XJ, {
                                    width: 16
                                }), "Contact Us"]
                            })
                        })]
                    })]
                })
            }
        },
        41133: function(e, n, s) {
            "use strict";
            s.d(n, {
                default: function() {
                    return W
                }
            });
            var r, a, i = s(57437),
                l = s(2265),
                t = s(36760),
                c = s.n(t),
                d = s(22048),
                o = s(91301),
                h = s(27648),
                u = s(50408),
                m = s(99376),
                x = s(32377),
                j = s(29116),
                f = s(67383),
                p = s(64392),
                _ = s(39148),
                v = s.n(_),
                g = s(48520),
                N = s(60693);

            function b() {
                let [e, n] = (0, l.useState)(null), [s, r] = (0, l.useState)(null);
                return (0, l.useEffect)(() => {
                    try {
                        rewardful("ready", function() {
                            var e;
                            n(Rewardful.referral), r(null === (e = Rewardful.coupon) || void 0 === e ? void 0 : e.id)
                        })
                    } catch (e) {
                        d.Tb(e)
                    }
                }, []), {
                    referral: e,
                    coupon: s
                }
            }
            var y = s(69086),
                w = s(38131),
                E = s(60559),
                P = s(94746);

            function A() {
                return (A = Object.assign ? Object.assign.bind() : function(e) {
                    for (var n = 1; n < arguments.length; n++) {
                        var s = arguments[n];
                        for (var r in s)({}).hasOwnProperty.call(s, r) && (e[r] = s[r])
                    }
                    return e
                }).apply(null, arguments)
            }
            var C = function(e) {
                    return P.createElement("svg", A({
                        xmlns: "http://www.w3.org/2000/svg",
                        width: 48,
                        height: 49,
                        fill: "none"
                    }, e), r || (r = P.createElement("g", {
                        filter: "url(#advanced-ai_svg__a)"
                    }, P.createElement("g", {
                        filter: "url(#advanced-ai_svg__filter1_di_4246_16756)"
                    }, P.createElement("path", {
                        fill: "#FF383B",
                        fillRule: "evenodd",
                        d: "M21.145 15.716q.203.01.414.01-.213 0-.415.008a7.5 7.5 0 0 0-1.662.26c-2.392.679-3.422 2.514-3.866 3.97a7.888 7.888 0 0 0-.328 1.778c-.009.133-.009.208-.009.208l-.001-.063-.007-.146a8 8 0 0 0-.328-1.777c-.444-1.456-1.475-3.291-3.866-3.97a6 6 0 0 0-.261-.069 7.8 7.8 0 0 0-1.816-.2c.675 0 1.278-.072 1.816-.2a6 6 0 0 0 .26-.069c2.393-.679 3.423-2.514 3.867-3.97q.053-.17.093-.331c.243-.943.243-1.655.243-1.655s0 .712.243 1.655q.042.162.094.332c.444 1.455 1.474 3.29 3.866 3.97q.127.035.261.068c.426.101.892.168 1.402.19M30.849 30.6c1.756-1.647 4.342-2.86 8.151-2.86-3.81 0-6.395-1.212-8.15-2.859a10 10 0 0 1-.91-.976c-1.768-2.165-2.42-4.753-2.66-6.367-.141-.944-.141-1.556-.141-1.556s0 1.13-.354 2.69c-.35 1.55-1.05 3.523-2.446 5.233q-.413.508-.91.976c-1.438 1.349-3.434 2.407-6.203 2.745a16 16 0 0 1-1.948.114q.708.001 1.36.055c3.077.253 5.253 1.362 6.79 2.805q.498.47.91.976C27.14 35.008 27.14 39.5 27.14 39.5s0-4.492 2.8-7.923q.413-.507.91-.976M32.75 13.5a.75.75 0 0 1 .75-.75h2.25V10.5a.75.75 0 0 1 1.5 0v2.25h2.25a.75.75 0 0 1 0 1.5h-2.25v2.25a.75.75 0 0 1-1.5 0v-2.25H33.5a.75.75 0 0 1-.75-.75",
                        clipRule: "evenodd"
                    })))), a || (a = P.createElement("defs", null, P.createElement("filter", {
                        id: "advanced-ai_svg__a",
                        width: 48,
                        height: 49.855,
                        x: 0,
                        y: -.464,
                        colorInterpolationFilters: "sRGB",
                        filterUnits: "userSpaceOnUse"
                    }, P.createElement("feFlood", {
                        floodOpacity: 0,
                        result: "BackgroundImageFix"
                    }), P.createElement("feBlend", { in: "SourceGraphic",
                        in2: "BackgroundImageFix",
                        result: "shape"
                    }), P.createElement("feColorMatrix", { in: "SourceAlpha",
                        result: "hardAlpha",
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    }), P.createElement("feOffset", {
                        dy: -.964
                    }), P.createElement("feGaussianBlur", {
                        stdDeviation: 1.928
                    }), P.createElement("feComposite", {
                        in2: "hardAlpha",
                        k2: -1,
                        k3: 1,
                        operator: "arithmetic"
                    }), P.createElement("feColorMatrix", {
                        values: "0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.55 0"
                    }), P.createElement("feBlend", {
                        in2: "shape",
                        mode: "overlay",
                        result: "effect1_innerShadow_4246_16756"
                    }), P.createElement("feColorMatrix", { in: "SourceAlpha",
                        result: "hardAlpha",
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    }), P.createElement("feOffset", {
                        dy: .89
                    }), P.createElement("feGaussianBlur", {
                        stdDeviation: .482
                    }), P.createElement("feComposite", {
                        in2: "hardAlpha",
                        k2: -1,
                        k3: 1,
                        operator: "arithmetic"
                    }), P.createElement("feColorMatrix", {
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                    }), P.createElement("feBlend", {
                        in2: "effect1_innerShadow_4246_16756",
                        mode: "overlay",
                        result: "effect2_innerShadow_4246_16756"
                    }), P.createElement("feColorMatrix", { in: "SourceAlpha",
                        result: "hardAlpha",
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    }), P.createElement("feOffset", {
                        dy: .89
                    }), P.createElement("feGaussianBlur", {
                        stdDeviation: .482
                    }), P.createElement("feComposite", {
                        in2: "hardAlpha",
                        k2: -1,
                        k3: 1,
                        operator: "arithmetic"
                    }), P.createElement("feColorMatrix", {
                        values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                    }), P.createElement("feBlend", {
                        in2: "effect2_innerShadow_4246_16756",
                        mode: "overlay",
                        result: "effect3_innerShadow_4246_16756"
                    })))))
                },
                S = s(51267),
                k = s(96546),
                T = s(55669),
                I = s(99085),
                B = s.n(I);

            function Z() {
                return (0, i.jsx)("div", {
                    className: B().container,
                    children: (0, i.jsxs)("div", {
                        className: B().innerContainer,
                        children: [(0, i.jsx)("div", {
                            className: B().windowsLogo,
                            children: (0, i.jsx)(T.default, {
                                width: 24,
                                height: 24
                            })
                        }), (0, i.jsxs)("div", {
                            className: B().windowsBetaNote,
                            children: [(0, i.jsx)("h3", {
                                children: "Windows Beta Features"
                            }), (0, i.jsx)("p", {
                                children: "In Windows beta, Pro subscribers have access to all Pro AI models in QuickAI and unlimited Clipboard History, while Pro + Advanced subscribers will also benefit from our advanced AI models in QuickAI."
                            })]
                        })]
                    })
                })
            }
            var M = s(91947),
                D = s.n(M),
                G = s(77705),
                O = s(42849);
            let F = e => {
                    let {
                        models: n
                    } = e, s = n.reduce((e, n) => (e[n.provider_name] = [...e[n.provider_name] || [], n], e), {});
                    return (0, i.jsxs)("div", {
                        className: D().modelsList,
                        children: [Object.entries(s).map(e => {
                            var n;
                            let [s, r] = e, a = null === (n = O.a.find(e => e.name === s)) || void 0 === n ? void 0 : n.logo;
                            if (!a) return null;
                            let l = r[0].provider_name;
                            return (0, i.jsxs)("div", {
                                className: D().modelsListGroup,
                                children: [(0, i.jsx)(a, {
                                    width: 16,
                                    height: 16
                                }), l]
                            }, s)
                        }), (0, i.jsx)("div", {
                            children: "and more"
                        })]
                    })
                },
                z = e => {
                    let {
                        organizations: n,
                        subscriptionInterval: s,
                        includeBetterAi: r
                    } = e, [a, t] = (0, l.useState)(null);
                    return (0, l.useEffect)(() => {
                        t(n[0])
                    }, [n]), (0, i.jsxs)(u.fC, {
                        children: [(0, i.jsx)(u.xz, {
                            asChild: !0,
                            children: (0, i.jsxs)(p.Z, {
                                theme: "dark",
                                onClick: () => {},
                                children: [(0, i.jsx)(o.DhE, {
                                    width: 16
                                }), r ? "Subscribe to Teams + Advanced AI" : "Subscribe to Teams Pro"]
                            })
                        }), (0, i.jsxs)(u.h_, {
                            children: [(0, i.jsx)(u.aV, {
                                className: v().AlertDialogOverlay
                            }), (0, i.jsxs)(u.VY, {
                                className: v().AlertDialogContent,
                                children: [(0, i.jsx)(u.Dx, {
                                    className: v().AlertDialogTitle,
                                    children: "Select an Organization"
                                }), (0, i.jsxs)(u.dk, {
                                    className: c()(v().AlertDialogDescription),
                                    children: ["Which organization would you like to upgrade to Raycast for Teams Pro", r ? " + Advanced AI" : "", "?"]
                                }), (0, i.jsxs)("div", {
                                    className: D().organizationPicker,
                                    children: [(0, i.jsx)("h3", {
                                        children: "Organizations:"
                                    }), (0, i.jsx)("div", {
                                        className: D().organizations,
                                        children: n.map(e => (0, i.jsxs)("label", {
                                            className: c()(D().organization, {
                                                [D().checked]: (null == a ? void 0 : a.handle) === e.handle
                                            }),
                                            children: [(0, i.jsx)("input", {
                                                type: "radio",
                                                name: "organizationRadio",
                                                checked: (null == a ? void 0 : a.handle) === e.handle,
                                                onChange: () => t(e)
                                            }), (0, i.jsx)(g.Z, { ...e,
                                                size: 32
                                            }), (0, i.jsx)("span", {
                                                className: D().organizationName,
                                                children: e.name
                                            }), (0, i.jsx)(o.nQG, {
                                                className: D().checkIcon
                                            })]
                                        }, e.handle))
                                    })]
                                }), (0, i.jsxs)("div", {
                                    className: v().AlertDialogButtons,
                                    children: [(0, i.jsx)(u.$j, {
                                        asChild: !0,
                                        children: (0, i.jsx)(p.Z, {
                                            theme: "dark",
                                            children: "Cancel"
                                        })
                                    }), (0, i.jsx)(u.aU, {
                                        asChild: !0,
                                        children: (0, i.jsx)(p.Z, {
                                            renderAs: "link",
                                            href: "/upgrade/".concat(null == a ? void 0 : a.handle, "?interval=").concat(s, "&gpt4=").concat(r),
                                            theme: "light",
                                            children: "Select Team"
                                        })
                                    })]
                                })]
                            })]
                        })]
                    })
                };

            function Q(e) {
                var n, s, r;
                let {
                    subscriptionInterval: a
                } = e, l = (0, f.Z)(), t = (0, x.t)(), d = (null == l ? void 0 : null === (n = l.user) || void 0 === n ? void 0 : n.organizations.some(e => {
                    var n;
                    return null === (n = e.subscription) || void 0 === n ? void 0 : n.running
                })) || !1, u = (null == l ? void 0 : null === (s = l.user) || void 0 === s ? void 0 : s.organizations.filter(e => e.can_upgrade_to_pro)) || [], m = (null == l ? void 0 : null === (r = l.user) || void 0 === r ? void 0 : r.organizations.some(e => {
                    var n, s;
                    return (null === (n = e.subscription) || void 0 === n ? void 0 : n.running) && (null === (s = e.subscription) || void 0 === s ? void 0 : s.has_better_ai)
                })) || !1, j = 0, _ = 0, v = 0, g = 0;
                return t && (j = t.team[a], _ = t.team.month, v = t.team[a] + t.better_ai[a], g = t.team.month + t.better_ai.month), (0, i.jsxs)("div", {
                    className: c()(D().teamPlan),
                    children: [(0, i.jsxs)("div", {
                        className: D().teamPlanInfo,
                        children: [(0, i.jsx)("div", {
                            className: D().planHead,
                            children: (0, i.jsxs)("div", {
                                className: D().planTitle,
                                children: [(0, i.jsx)("strong", {
                                    children: "Raycast for Teams"
                                }), (0, i.jsx)("span", {
                                    children: "Level up your team's productivity"
                                })]
                            })
                        }), (0, i.jsxs)("div", {
                            className: D().benefits,
                            children: [(0, i.jsxs)("div", {
                                className: D().more,
                                children: [(0, i.jsx)(o.wl8, {
                                    width: 16
                                }), "Everything in Pro"]
                            }), (0, i.jsxs)("div", {
                                className: D().more,
                                children: [(0, i.jsx)(o.rE2, {
                                    width: 16
                                }), "Shared Commands, Snippets, and Quicklinks"]
                            }), (0, i.jsxs)("div", {
                                className: D().more,
                                children: [(0, i.jsx)(o.rE2, {
                                    width: 16
                                }), "Private Store"]
                            })]
                        }), (0, i.jsxs)(h.default, {
                            href: "/teams",
                            passHref: !0,
                            className: D().moreAboutTeams,
                            children: [(0, i.jsx)(o.NL4, {
                                width: 16,
                                className: D().moreAboutTeamsIcon
                            }), " More about teams", " ", (0, i.jsx)(o.LZ3, {
                                width: 16
                            })]
                        })]
                    }), (0, i.jsxs)("ul", {
                        className: D().teamPlans,
                        children: [(0, i.jsxs)("li", {
                            className: D().teamPlanItem,
                            children: [(0, i.jsxs)("div", {
                                className: D().planHead,
                                children: [(0, i.jsxs)("div", {
                                    className: D().planTitle,
                                    children: [(0, i.jsx)("strong", {
                                        children: "Teams Pro"
                                    }), (0, i.jsx)("span", {
                                        children: "AI and everything in Pro for your whole team"
                                    })]
                                }), (0, i.jsx)(E.Z, {
                                    width: 58,
                                    style: {
                                        margin: -9
                                    }
                                })]
                            }), (0, i.jsxs)("div", {
                                className: D().perMonth,
                                children: [(0, i.jsxs)("span", {
                                    className: D().price,
                                    children: ["$", j]
                                }), (0, i.jsx)("div", {
                                    children: (0, i.jsx)("span", {
                                        children: "/ user / month"
                                    })
                                })]
                            }), (0, i.jsxs)("div", {
                                className: c()(D().annualPrice, "year" != a && D().annualPriceHidden),
                                children: [(0, i.jsxs)("span", {
                                    className: D().strikethrough,
                                    children: ["$", 12 * _]
                                }), " $", 12 * j, " ", "billed annually"]
                            }), (0, i.jsx)("div", {
                                className: D().planFooter,
                                children: d ? (0, i.jsx)(p.Z, {
                                    theme: "dark",
                                    disabled: !0,
                                    children: "Already Subscribed"
                                }) : 1 === u.length ? (0, i.jsx)(h.default, {
                                    href: "/upgrade/".concat(u[0].handle, "?interval=").concat(a, "&gpt4=", !1),
                                    passHref: !0,
                                    children: (0, i.jsxs)(p.Z, {
                                        renderAs: "a",
                                        theme: "dark",
                                        children: [(0, i.jsx)(o.DhE, {
                                            width: 16
                                        }), "Subscribe to Teams Pro"]
                                    })
                                }) : u.length > 1 ? (0, i.jsx)(z, {
                                    organizations: u,
                                    subscriptionInterval: a,
                                    includeBetterAi: !1
                                }) : (0, i.jsx)(h.default, {
                                    href: "/settings/organizations/new?open=true",
                                    passHref: !0,
                                    legacyBehavior: !0,
                                    children: (0, i.jsxs)(p.Z, {
                                        renderAs: "a",
                                        theme: "dark",
                                        children: [(0, i.jsx)(o.DhE, {
                                            width: 16
                                        }), "Subscribe to Teams Pro"]
                                    })
                                })
                            })]
                        }), (0, i.jsxs)("li", {
                            className: D().teamPlanItem,
                            children: [(0, i.jsxs)("div", {
                                className: D().planHead,
                                children: [(0, i.jsxs)("div", {
                                    className: D().planTitle,
                                    children: [(0, i.jsx)("strong", {
                                        children: "Teams + Advanced AI"
                                    }), (0, i.jsx)("span", {
                                        children: "The best AI and everything in Pro for your whole team"
                                    })]
                                }), (0, i.jsx)(C, {
                                    width: 58,
                                    style: {
                                        margin: -9
                                    }
                                })]
                            }), (0, i.jsxs)("div", {
                                className: D().perMonth,
                                children: [(0, i.jsxs)("span", {
                                    className: D().price,
                                    children: ["$", v]
                                }), (0, i.jsx)("div", {
                                    children: (0, i.jsx)("span", {
                                        children: "/ user / month"
                                    })
                                })]
                            }), (0, i.jsxs)("div", {
                                className: c()(D().annualPrice, "year" != a && D().annualPriceHidden),
                                children: [(0, i.jsxs)("span", {
                                    className: D().strikethrough,
                                    children: ["$", 12 * g]
                                }), " $", 12 * v, " billed annually"]
                            }), (0, i.jsx)("div", {
                                className: D().planFooter,
                                children: m ? (0, i.jsx)(p.Z, {
                                    theme: "dark",
                                    disabled: !0,
                                    children: "Already Subscribed"
                                }) : 1 === u.length ? (0, i.jsx)(h.default, {
                                    href: "/upgrade/".concat(u[0].handle, "?interval=").concat(a, "&gpt4=", !0),
                                    passHref: !0,
                                    children: (0, i.jsxs)(p.Z, {
                                        renderAs: "a",
                                        theme: "dark",
                                        children: [(0, i.jsx)(o.DhE, {
                                            width: 16
                                        }), "Subscribe to Teams + Advanced AI"]
                                    })
                                }) : u.length > 1 ? (0, i.jsx)(z, {
                                    organizations: u,
                                    subscriptionInterval: a,
                                    includeBetterAi: !0
                                }) : (0, i.jsx)(h.default, {
                                    href: "/settings/organizations/new?open=true",
                                    passHref: !0,
                                    legacyBehavior: !0,
                                    children: (0, i.jsxs)(p.Z, {
                                        renderAs: "a",
                                        theme: "dark",
                                        children: [(0, i.jsx)(o.DhE, {
                                            width: 16
                                        }), "Subscribe to Teams + Advanced AI"]
                                    })
                                })
                            })]
                        })]
                    })]
                })
            }

            function R(e) {
                var n, s, r, a, l, t, h;
                let {
                    subscriptionInterval: u,
                    models: _
                } = e, v = (0, m.useRouter)(), g = (0, m.usePathname)(), w = (0, f.Z)(), {
                    setFlash: E
                } = (0, N.Z)(), {
                    referral: P,
                    coupon: A
                } = b(), S = null == w ? void 0 : w.user, k = (0, x.t)(), T = 0, I = 0;
                k && (I = k.pro.month + k.better_ai.month, T = k.pro[u] + k.better_ai[u]);
                let B = async () => {
                    if (null == w ? void 0 : w.user) {
                        let {
                            url: n
                        } = await (0, j.et)({
                            subscriptionInterval: u,
                            includeBetterAi: !0,
                            rewardfulReferral: P,
                            rewardfulCoupon: A
                        });
                        if (n) window.location.href = n;
                        else {
                            var e;
                            d.uT("Failed to get checkout session url, redirecting to account"), !w.user.eligible_for_pro_features || (null === (e = w.user.mobile_subscription) || void 0 === e ? void 0 : e.running) ? window.location.href = "/settings/account" : window.location.href = "/upgrade/gpt4?subscriptionInterval=".concat(u)
                        }
                    } else E({
                        message: "Please sign in",
                        timeout: 5e3
                    }), await (0, j.Gg)({
                        redirectTo: "".concat(g, "?include_better_ai=", !0, "&subscriptionInterval=").concat(u, "#pricing")
                    }), v.push("/users/sign_in")
                };
                return (0, i.jsxs)("div", {
                    className: c()(D().advancedAiPlan, D().plan),
                    children: [(0, i.jsxs)("div", {
                        className: D().planHead,
                        children: [(0, i.jsxs)("div", {
                            className: D().planTitle,
                            children: [(0, i.jsx)("strong", {
                                children: "Pro + Advanced AI"
                            }), (0, i.jsx)("span", {
                                children: "The most intelligent models"
                            })]
                        }), (0, i.jsx)(C, {
                            width: 58,
                            style: {
                                margin: -9
                            }
                        })]
                    }), (0, i.jsxs)("div", {
                        className: D().perMonth,
                        children: [(0, i.jsxs)("span", {
                            className: D().price,
                            children: ["$", T]
                        }), (0, i.jsx)("div", {
                            children: (0, i.jsx)("span", {
                                children: "/ month"
                            })
                        })]
                    }), (0, i.jsxs)("div", {
                        className: c()(D().annualPrice, "year" != u && D().annualPriceHidden),
                        children: [(0, i.jsxs)("span", {
                            className: D().strikethrough,
                            children: ["$", 12 * I]
                        }), " $", 12 * T, " billed annually"]
                    }), (0, i.jsxs)("div", {
                        className: D().benefits,
                        children: [(0, i.jsxs)("div", {
                            className: D().more,
                            children: [(0, i.jsx)(o.wl8, {
                                width: 16
                            }), "Everything in Pro"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsxs)("div", {
                                children: [(0, i.jsxs)("div", {
                                    className: D().benefitsText,
                                    children: ["Advanced AI Models", (0, i.jsx)("span", {
                                        children: ", including the best models from:"
                                    })]
                                }), (0, i.jsx)("span", {
                                    children: (0, i.jsx)(F, {
                                        models: _.advanced
                                    })
                                }), (0, i.jsx)(y.Z, {
                                    children: (0, i.jsxs)("a", {
                                        className: D().aiModelInfo,
                                        children: ["Compare all models ", (0, i.jsx)(o.CM6, {
                                            width: 16,
                                            style: {
                                                marginLeft: 4
                                            }
                                        })]
                                    })
                                })]
                            })]
                        })]
                    }), (0, i.jsx)("div", {
                        className: D().planFooter,
                        children: (null == w ? void 0 : null === (n = w.user) || void 0 === n ? void 0 : n.organizations.some(e => {
                            var n, s;
                            return (null === (n = e.subscription) || void 0 === n ? void 0 : n.running) && (null === (s = e.subscription) || void 0 === s ? void 0 : s.has_better_ai)
                        })) ? (0, i.jsx)(p.Z, {
                            theme: "dark",
                            disabled: !0,
                            children: "Managed by Team"
                        }) : S && ((null == w ? void 0 : null === (r = w.user) || void 0 === r ? void 0 : null === (s = r.subscription) || void 0 === s ? void 0 : s.can_downgrade_from_better_ai) || (null == w ? void 0 : null === (l = w.user) || void 0 === l ? void 0 : null === (a = l.mobile_subscription) || void 0 === a ? void 0 : a.has_better_ai)) ? (0, i.jsx)(p.Z, {
                            theme: "dark",
                            disabled: !0,
                            children: "Already Subscribed"
                        }) : (null == w ? void 0 : null === (h = w.user) || void 0 === h ? void 0 : null === (t = h.mobile_subscription) || void 0 === t ? void 0 : t.running) ? (0, i.jsx)(p.Z, {
                            theme: "dark",
                            disabled: !0,
                            children: "Managed in App Store"
                        }) : (0, i.jsxs)(p.Z, {
                            theme: "dark",
                            onClick: B,
                            children: [(0, i.jsx)(o.DhE, {
                                width: 16
                            }), "Subscribe to Pro + Advanced AI"]
                        })
                    })]
                })
            }

            function H(e) {
                var n, s, r;
                let {
                    subscriptionInterval: a,
                    models: l
                } = e, t = (0, m.useRouter)(), h = (0, m.usePathname)(), u = (0, f.Z)(), _ = null == u ? void 0 : u.user, {
                    setFlash: v
                } = (0, N.Z)(), {
                    referral: g,
                    coupon: E
                } = b(), P = u && u.user && (u.user.eligible_for_pro_features || (null === (n = u.user.mobile_subscription) || void 0 === n ? void 0 : n.running)), A = (0, x.t)(), C = !_ || (null === (s = u.user) || void 0 === s ? void 0 : s.can_apply_for_free_trial), S = async () => {
                    if (null == u ? void 0 : u.user) {
                        let {
                            url: e
                        } = await (0, j.et)({
                            subscriptionInterval: a,
                            includeBetterAi: !1,
                            rewardfulReferral: g,
                            rewardfulCoupon: E
                        });
                        e ? window.location.href = e : (d.uT("Failed to get checkout session url"), v({
                            message: "Something went wrong. Try to reload the page and try again",
                            timeout: 5e3
                        }))
                    } else v({
                        message: "Please sign in",
                        timeout: 5e3
                    }), await (0, j.Gg)({
                        redirectTo: "".concat(h, "?include_better_ai=", !1, "&subscriptionInterval=").concat(a, "#pricing")
                    }), t.push("/users/sign_in")
                };
                if (!A) return (0, i.jsx)(i.Fragment, {});
                let k = A.pro[a],
                    T = A.pro.month;
                return (0, i.jsxs)("div", {
                    className: c()(D().proPlan, D().plan),
                    children: [(0, i.jsxs)("div", {
                        className: D().planHead,
                        children: [(0, i.jsxs)("div", {
                            className: D().planTitle,
                            children: [(0, i.jsx)("strong", {
                                children: "Raycast Pro"
                            }), (0, i.jsx)("span", {
                                children: "AI at your fingertips"
                            })]
                        }), (0, i.jsx)(w.default, {
                            width: 58,
                            style: {
                                margin: -9
                            }
                        })]
                    }), (0, i.jsxs)("div", {
                        className: D().perMonth,
                        children: [(0, i.jsxs)("span", {
                            className: D().price,
                            children: ["$", k]
                        }), "/ month"]
                    }), (0, i.jsxs)("div", {
                        className: c()(D().annualPrice, "year" != a && D().annualPriceHidden),
                        children: [(0, i.jsxs)("span", {
                            className: D().strikethrough,
                            children: ["$", 12 * T]
                        }), " $", 12 * k, " ", "billed annually"]
                    }), (0, i.jsxs)("div", {
                        className: D().benefits,
                        children: [(0, i.jsxs)("div", {
                            className: D().more,
                            children: [(0, i.jsx)(o.wl8, {
                                width: 16
                            }), "Everything in Free"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsxs)("div", {
                                children: [(0, i.jsxs)("div", {
                                    className: D().benefitsText,
                                    children: ["Raycast AI", (0, i.jsx)("span", {
                                        children: ", including providers:"
                                    })]
                                }), (0, i.jsx)("span", {
                                    children: (0, i.jsx)(F, {
                                        models: l.pro
                                    })
                                }), (0, i.jsx)(y.Z, {
                                    children: (0, i.jsxs)("a", {
                                        className: D().aiModelInfo,
                                        children: ["Compare all models ", (0, i.jsx)(o.CM6, {
                                            width: 16,
                                            style: {
                                                marginLeft: 4
                                            }
                                        })]
                                    })
                                })]
                            })]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsxs)("div", {
                                children: ["Cloud Sync", (0, i.jsx)("span", {
                                    children: "Sync Snippets, Notes, Chats with other Macs, and iOS"
                                })]
                            })]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Translator"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Unlimited Raycast Notes"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Unlimited Clipboard History"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Custom Window Management"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Custom Themes"]
                        })]
                    }), (0, i.jsx)("div", {
                        className: D().planFooter,
                        children: (null == u ? void 0 : null === (r = u.user) || void 0 === r ? void 0 : r.organizations.some(e => {
                            var n, s;
                            return (null === (n = e.subscription) || void 0 === n ? void 0 : n.running) && (null === (s = e.subscription) || void 0 === s ? void 0 : s.has_better_ai)
                        })) ? (0, i.jsx)(p.Z, {
                            theme: "dark",
                            disabled: !0,
                            children: "Managed by Team"
                        }) : P ? (0, i.jsx)(p.Z, {
                            theme: "dark",
                            disabled: !0,
                            children: "Already Subscribed"
                        }) : C ? (0, i.jsxs)(p.Z, {
                            theme: "light",
                            onClick: S,
                            children: [(0, i.jsx)(o.DhE, {
                                width: 16
                            }), "Start Free Trial"]
                        }) : (0, i.jsxs)(p.Z, {
                            theme: "light",
                            onClick: S,
                            children: [(0, i.jsx)(o.DhE, {
                                width: 16
                            }), "Subscribe to Pro"]
                        })
                    })]
                })
            }
            let U = e => {
                let {
                    subscriptionInterval: n
                } = e;
                return (0, i.jsxs)("div", {
                    className: c()(D().freePlan, D().plan),
                    children: [(0, i.jsx)("div", {
                        className: D().planHead,
                        children: (0, i.jsxs)("div", {
                            className: D().planTitle,
                            children: [(0, i.jsx)("strong", {
                                children: "Raycast"
                            }), (0, i.jsx)("span", {
                                children: "Free, forever."
                            })]
                        })
                    }), (0, i.jsxs)("div", {
                        className: D().perMonth,
                        children: [(0, i.jsx)("span", {
                            className: D().price,
                            children: "$0"
                        }), "/ month"]
                    }), (0, i.jsx)("div", {
                        className: c()(D().annualPricePlaceholder, "year" != n && D().annualPriceHidden)
                    }), (0, i.jsxs)("div", {
                        className: D().benefits,
                        children: [(0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsxs)("div", {
                                children: ["Core features, including:", (0, i.jsx)("span", {
                                    children: "Clipboard History, Quicklinks, Calculator, Snippets, Emoji Picker, Window Management + many more..."
                                })]
                            })]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsxs)("div", {
                                children: ["Raycast AI", (0, i.jsxs)("span", {
                                    children: [k.s, " Free Messages. Try any Pro model. Or use your own API key (BYOK)."]
                                })]
                            })]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsxs)("div", {
                                children: ["Raycast Notes", (0, i.jsx)("span", {
                                    children: "5 Free Notes"
                                })]
                            })]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), (0, i.jsx)("div", {
                                children: "Raycast for iOS"
                            })]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Thousands of extensions"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Custom Extensions"]
                        }), (0, i.jsxs)("div", {
                            className: D().benefit,
                            children: [(0, i.jsx)(o.rE2, {
                                width: 16
                            }), "Developer Tooling"]
                        })]
                    }), (0, i.jsx)("div", {
                        className: D().planFooter,
                        children: (0, i.jsx)(S.default, {
                            theme: "dark"
                        })
                    })]
                })
            };

            function W(e) {
                let {
                    models: n
                } = e, s = (0, x.t)(), r = (0, m.useSearchParams)(), [a, t] = (0, l.useState)((null == r ? void 0 : r.get("subscription_interval")) === "month" ? "month" : "year"), d = n.reduce((e, n) => {
                    let s = n.in_better_ai_subscription ? "advanced" : "pro";
                    return { ...e,
                        [s]: [...e[s], n]
                    }
                }, {
                    pro: [],
                    advanced: []
                });
                return (0, i.jsxs)("div", {
                    children: [(0, i.jsx)("div", {
                        id: "pricing",
                        className: D().pricingPlaceholder
                    }), (0, i.jsx)("div", {
                        className: D().selectorContainer,
                        children: (0, i.jsxs)("div", {
                            className: D().selector,
                            children: [(0, i.jsx)("div", {
                                className: c()(D().selectorItem, {
                                    [D().checked]: "month" === a
                                }),
                                children: (0, i.jsxs)("label", {
                                    children: [(0, i.jsx)("input", {
                                        type: "radio",
                                        name: "pricing",
                                        checked: "month" === a,
                                        onChange: () => t("month")
                                    }), "Monthly"]
                                })
                            }), (0, i.jsx)("div", {
                                className: c()(D().selectorItem, {
                                    [D().checked]: "year" === a
                                }),
                                children: (0, i.jsxs)("label", {
                                    children: [(0, i.jsx)("input", {
                                        type: "radio",
                                        name: "pricing",
                                        checked: "year" === a,
                                        onChange: () => t("year")
                                    }), "Yearly", (0, i.jsxs)("div", {
                                        className: D().discount,
                                        children: ["-", s ? 100 - Math.round(s.pro.year / s.pro.month * 100) : 20, "%"]
                                    })]
                                })
                            }), (0, i.jsx)("div", {
                                className: c()(D().selectedBackdrop, {
                                    [D().year]: "year" === a
                                })
                            })]
                        })
                    }), (0, i.jsx)(Z, {}), (0, i.jsxs)("div", {
                        children: [(0, i.jsxs)("div", {
                            className: D().pricing,
                            children: [(0, i.jsx)(U, {
                                subscriptionInterval: a
                            }), (0, i.jsx)(H, {
                                subscriptionInterval: a,
                                models: d
                            }), (0, i.jsx)(R, {
                                subscriptionInterval: a,
                                models: d
                            })]
                        }), (0, i.jsx)(Q, {
                            subscriptionInterval: a
                        }), (0, i.jsx)(G.C, {
                            subscriptionInterval: a
                        })]
                    })]
                })
            }
        },
        48520: function(e, n, s) {
            "use strict";
            var r = s(57437),
                a = s(33145),
                i = s(36760),
                l = s.n(i),
                t = s(16137),
                c = s.n(t);
            let d = (e, n) => {
                if (!e) return n.slice(0, 2); {
                    let n = e.split(" ");
                    return 1 === n.length ? e.slice(0, 2) : n.map(e => e[0]).join("").substring(0, 2).toUpperCase()
                }
            };
            n.Z = e => {
                let {
                    avatar: n,
                    size: s = 21,
                    name: i,
                    handle: t,
                    avatar_placeholder_color: o = "",
                    className: h
                } = e;
                return n ? (0, r.jsx)(a.default, {
                    width: s,
                    height: s,
                    alt: "Avatar",
                    src: n,
                    className: l()(c().avatar, h)
                }) : (0, r.jsx)("div", {
                    className: l()(c().avatarPlaceholder, h),
                    style: {
                        "--avatar-width": "".concat(s, "px"),
                        "--avatar-placeholder-color": o
                    },
                    children: d(i, t)
                })
            }
        },
        2877: function(e, n, s) {
            "use strict";
            var r = s(57437),
                a = s(2265),
                i = s(36760),
                l = s.n(i),
                t = s(91301),
                c = s(26301),
                d = s(97),
                o = s.n(d);

            function h(e) {
                let {
                    title: n,
                    content: s,
                    expanded: i,
                    onToggle: c
                } = e, d = (0, a.useId)();
                return (0, r.jsxs)("div", {
                    className: o().accordionPanel,
                    children: [(0, r.jsx)("h4", {
                        id: "".concat(d, "-title"),
                        className: o().question,
                        children: (0, r.jsx)("button", {
                            className: o().accordionTrigger,
                            "aria-expanded": i,
                            "aria-controls": "".concat(d, "-content"),
                            onClick: c,
                            children: n
                        })
                    }), (0, r.jsx)("div", {
                        className: o().answer,
                        role: "region",
                        "aria-labelledby": "".concat(d, "-title"),
                        "aria-hidden": !i,
                        id: "".concat(d, "-content"),
                        children: (0, r.jsx)("div", {
                            children: s
                        })
                    }), (0, r.jsx)("div", {
                        className: l()(o().arrowContainer, i && o().expanded),
                        onClick: c,
                        children: (0, r.jsx)(t.v4q, {
                            className: "icon"
                        })
                    })]
                })
            }
            n.default = e => {
                let {
                    faqs: n,
                    showTitle: s = !0
                } = e, [i, l] = (0, a.useState)(-1), t = e => {
                    l(n => n === e ? -1 : e)
                };
                return (0, r.jsxs)("div", {
                    className: o().wrapper,
                    id: "faqs",
                    children: [s ? (0, r.jsx)(c.Z, {
                        id: "faqs",
                        className: o().title,
                        title: "FAQs",
                        subtitle: "You’ve got questions. We’ve got answers"
                    }) : null, (0, r.jsx)("div", {
                        className: o().accordion,
                        children: n.map((e, n) => (0, r.jsx)(h, {
                            title: e.q,
                            content: e.a,
                            expanded: i === n,
                            onToggle: () => t(n)
                        }, n))
                    })]
                })
            }
        },
        38751: function(e, n, s) {
            "use strict";
            var r = s(2265);
            n.Z = (0, r.createContext)({
                flash: null,
                setFlash: null
            })
        },
        36704: function(e, n, s) {
            "use strict";
            var r = s(2265);
            n.Z = (0, r.createContext)({
                needsMigration: !1,
                setNeedsMigration: () => {}
            })
        },
        60693: function(e, n, s) {
            "use strict";
            s.d(n, {
                Z: function() {
                    return i
                }
            });
            var r = s(2265),
                a = s(38751);

            function i() {
                let {
                    flash: e,
                    setFlash: n
                } = (0, r.useContext)(a.Z);
                return {
                    flash: e,
                    setFlash: (0, r.useCallback)(e => {
                        if (n) n(e);
                        else throw Error("setFlash is not defined")
                    }, [n])
                }
            }
        },
        32377: function(e, n, s) {
            "use strict";
            s.d(n, {
                t: function() {
                    return i
                }
            });
            var r = s(2265),
                a = s(29116);
            let i = () => {
                let [e, n] = (0, r.useState)();
                return (0, r.useEffect)(() => {
                    (async function() {
                        n(await (0, a.Qb)())
                    })()
                }, []), e
            }
        },
        93579: function(e, n, s) {
            "use strict";
            s.d(n, {
                Z: function() {
                    return l
                }
            });
            var r = s(2265);
            let a = {
                raycastdebug: 7263,
                raycastinternal: 7264
            };
            async function i(e) {
                return "undefined" != typeof WebSocket && new Promise(n => {
                    try {
                        let s = new WebSocket("ws://localhost:".concat(e));
                        s.onopen = () => {
                            s.close(), n(!0)
                        }, s.onerror = () => n(!1), s.onclose = () => n(!1)
                    } catch (e) {
                        n(!1)
                    }
                })
            }

            function l() {
                let [e, n] = (0, r.useState)("raycast"), s = "undefined" == typeof WebSocket ? null : localStorage.getItem("raycastBuildTarget");
                return (0, r.useEffect)(() => {
                    (async function() {
                        await i(a.raycastdebug) ? n("raycastdebug") : await i(a.raycastinternal) ? n("raycastinternal") : s ? n(s) : n("raycast")
                    })()
                }, [s]), e
            }
        },
        67383: function(e, n, s) {
            "use strict";
            s.d(n, {
                Z: function() {
                    return t
                }
            });
            var r = s(85118),
                a = s(2265),
                i = s(29116),
                l = s(36704);

            function t() {
                let {
                    data: e
                } = (0, r.ZP)("session", i._i), {
                    setNeedsMigration: n
                } = (0, a.useContext)(l.Z);
                return (0, a.useEffect)(() => {}, [e, n]), e
            }
        },
        16784: function(e) {
            e.exports = {
                container: "SectionTitle_container__qvIRZ",
                large: "SectionTitle_large__h6fYL",
                center: "SectionTitle_center__tGgzU",
                inline: "SectionTitle_inline__p4F1P",
                tag: "SectionTitle_tag__5gcWk"
            }
        },
        28492: function(e) {
            e.exports = {
                container: "PricingTable_container__Xj16T",
                table: "PricingTable_table__zE6rd",
                row: "PricingTable_row__NSHkZ",
                tableHead: "PricingTable_tableHead__YLgS1",
                tableCell: "PricingTable_tableCell__yP2h4",
                cellContent: "PricingTable_cellContent__nOSJi",
                cta: "PricingTable_cta__Xn9Me",
                tooltipAnchor: "PricingTable_tooltipAnchor__7aDUk",
                headWrapper: "PricingTable_headWrapper__XSFgG",
                faded: "PricingTable_faded__mJkYu",
                noMobile: "PricingTable_noMobile__iyVlW",
                badge: "PricingTable_badge___FXOl",
                link: "PricingTable_link__OhgR0"
            }
        },
        99085: function(e) {
            e.exports = {
                container: "WindowsBetaNote_container__XRsUF",
                innerContainer: "WindowsBetaNote_innerContainer__uget2",
                windowsBetaNote: "WindowsBetaNote_windowsBetaNote__5l1aQ",
                windowsLogo: "WindowsBetaNote_windowsLogo__A1yt4"
            }
        },
        37395: function(e) {
            e.exports = {
                enterprisePlan: "EnterprisePlan_enterprisePlan___KHmy",
                teams: "EnterprisePlan_teams__JtN8f",
                planHead: "EnterprisePlan_planHead__kkxDN",
                benefits: "EnterprisePlan_benefits__vURXr",
                enterprisePlanInfo: "EnterprisePlan_enterprisePlanInfo__mpN9O",
                enterpriseBenefits: "EnterprisePlan_enterpriseBenefits___L3X2",
                enterpriseBenefitsTitle: "EnterprisePlan_enterpriseBenefitsTitle__di5Bl",
                enterprisePricing: "EnterprisePlan_enterprisePricing__jSAwC",
                enterprisePlanTitle: "EnterprisePlan_enterprisePlanTitle__17Pgo",
                enterprisePlanNotice: "EnterprisePlan_enterprisePlanNotice__U4kXo",
                enterpriseTrust: "EnterprisePlan_enterpriseTrust__oZUQj",
                planTitle: "EnterprisePlan_planTitle__GZjqi",
                more: "EnterprisePlan_more__1aRWD",
                planFooter: "EnterprisePlan_planFooter__TXTIU"
            }
        },
        91947: function(e) {
            e.exports = {
                selectorContainer: "Pricing_selectorContainer__iiXNa",
                selector: "Pricing_selector__Gl4OR",
                discount: "Pricing_discount___AXaN",
                selectedBackdrop: "Pricing_selectedBackdrop__XrvdF",
                year: "Pricing_year__TIyI4",
                selectorItem: "Pricing_selectorItem__SMxw7",
                checked: "Pricing_checked__ivAw4",
                pricing: "Pricing_pricing__SqoBP",
                plan: "Pricing_plan__e_iXj",
                freePlan: "Pricing_freePlan__VoZIC",
                annualPricePlaceholder: "Pricing_annualPricePlaceholder__jh_JL",
                benefits: "Pricing_benefits__JMaZ_",
                planFooter: "Pricing_planFooter__fhXjE",
                planHead: "Pricing_planHead__NqgJE",
                annualPriceHidden: "Pricing_annualPriceHidden__4h12r",
                proPlan: "Pricing_proPlan__SNtDv",
                advancedAiPlan: "Pricing_advancedAiPlan__Vk_O2",
                perMonth: "Pricing_perMonth__gfEr4",
                annualPrice: "Pricing_annualPrice__cxibQ",
                planTitle: "Pricing_planTitle__N73eW",
                price: "Pricing_price__D4WoW",
                benefit: "Pricing_benefit__SZFdq",
                more: "Pricing_more__VeJel",
                aiModelInfo: "Pricing_aiModelInfo__ffM__",
                organizationPicker: "Pricing_organizationPicker__JROCz",
                organizations: "Pricing_organizations__wus4B",
                organization: "Pricing_organization__o5KZb",
                checkIcon: "Pricing_checkIcon__zee3Z",
                organizationName: "Pricing_organizationName__sYv1A",
                pricingPlaceholder: "Pricing_pricingPlaceholder__ZuRIi",
                modelsList: "Pricing_modelsList__noTWY",
                modelsListGroup: "Pricing_modelsListGroup__9Ak4t",
                strikethrough: "Pricing_strikethrough__FUSRn",
                teamPlan: "Pricing_teamPlan__zXWgU",
                teamPlanInfo: "Pricing_teamPlanInfo__qVG0F",
                teamPlans: "Pricing_teamPlans__xLQ4o",
                teamPlanItem: "Pricing_teamPlanItem__uAoz6",
                moreAboutTeams: "Pricing_moreAboutTeams__LehW4",
                moreAboutTeamsIcon: "Pricing_moreAboutTeamsIcon__sAzbQ"
            }
        },
        39148: function(e) {
            e.exports = {
                AlertDialogOverlay: "AlertDialog_AlertDialogOverlay__bpB8I",
                overlayShow: "AlertDialog_overlayShow__mZMLW",
                AlertDialogContent: "AlertDialog_AlertDialogContent__rZxFZ",
                contentShow: "AlertDialog_contentShow__qfgMX",
                AlertDialogTitle: "AlertDialog_AlertDialogTitle__AjGqZ",
                AlertDialogDescription: "AlertDialog_AlertDialogDescription__8g1lg",
                Button: "AlertDialog_Button__Ipv80",
                violet: "AlertDialog_violet__vesl9",
                red: "AlertDialog_red__nv8fO",
                mauve: "AlertDialog_mauve__aEHBd",
                AlertDialogButtons: "AlertDialog_AlertDialogButtons__lyVWB"
            }
        },
        358: function(e) {
            e.exports = {
                popoverContent: "Popover_popoverContent__8P15d",
                slideDownAndFade: "Popover_slideDownAndFade__ECFoZ",
                slideLeftAndFade: "Popover_slideLeftAndFade__9w5gG",
                slideUpAndFade: "Popover_slideUpAndFade__oRWPR",
                slideRightAndFade: "Popover_slideRightAndFade__aYIXe",
                popoverClose: "Popover_popoverClose__u1OMu",
                trigger: "Popover_trigger__b4BQp"
            }
        },
        16137: function(e) {
            e.exports = {
                avatarPlaceholder: "Avatar_avatarPlaceholder__UCTVu",
                avatar: "Avatar_avatar__UnKOO"
            }
        },
        97: function(e) {
            e.exports = {
                wrapper: "styles_wrapper__G6caj",
                title: "styles_title__E8e_A",
                question: "styles_question__v7hmD",
                arrowContainer: "styles_arrowContainer__hI1hX",
                expanded: "styles_expanded__7S8zT",
                answer: "styles_answer__ac2B8",
                accordion: "styles_accordion__n2DiM",
                accordionPanel: "styles_accordionPanel__mE3ye",
                accordionTrigger: "styles_accordionTrigger__SBRKl"
            }
        }
    }
]);