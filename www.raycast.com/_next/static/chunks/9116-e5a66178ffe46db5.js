! function() {
    try {
        var n = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {},
            t = (new n.Error).stack;
        t && (n._sentryDebugIds = n._sentryDebugIds || {}, n._sentryDebugIds[t] = "a2dedca8-e030-448e-ad20-d19256e0f203", n._sentryDebugIdIdentifier = "sentry-dbid-a2dedca8-e030-448e-ad20-d19256e0f203")
    } catch (n) {}
}();
"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
    [9116], {
        29116: function(n, t, r) {
            r.d(t, {
                Cm: function() {
                    return ni
                },
                EH: function() {
                    return na
                },
                EO: function() {
                    return k
                },
                Gg: function() {
                    return _
                },
                HP: function() {
                    return S
                },
                M6: function() {
                    return B
                },
                Mj: function() {
                    return w
                },
                NS: function() {
                    return nu
                },
                Nq: function() {
                    return m
                },
                Oh: function() {
                    return ny
                },
                Ou: function() {
                    return X
                },
                PA: function() {
                    return no
                },
                Pw: function() {
                    return R
                },
                Q0: function() {
                    return V
                },
                Qb: function() {
                    return C
                },
                SH: function() {
                    return ng
                },
                TR: function() {
                    return q
                },
                TV: function() {
                    return H
                },
                Uc: function() {
                    return n_
                },
                WQ: function() {
                    return O
                },
                X2: function() {
                    return ns
                },
                XB: function() {
                    return nr
                },
                YQ: function() {
                    return E
                },
                Yi: function() {
                    return M
                },
                Ym: function() {
                    return Q
                },
                Zy: function() {
                    return W
                },
                _R: function() {
                    return Y
                },
                _i: function() {
                    return l
                },
                _u: function() {
                    return P
                },
                ag: function() {
                    return I
                },
                bA: function() {
                    return p
                },
                bP: function() {
                    return U
                },
                bW: function() {
                    return $
                },
                c1: function() {
                    return z
                },
                cF: function() {
                    return s
                },
                cY: function() {
                    return ne
                },
                dY: function() {
                    return nt
                },
                et: function() {
                    return j
                },
                g5: function() {
                    return nf
                },
                gu: function() {
                    return F
                },
                hU: function() {
                    return nn
                },
                hY: function() {
                    return G
                },
                hd: function() {
                    return b
                },
                is: function() {
                    return L
                },
                iv: function() {
                    return x
                },
                j5: function() {
                    return J
                },
                jq: function() {
                    return K
                },
                kL: function() {
                    return T
                },
                m_: function() {
                    return h
                },
                mv: function() {
                    return Z
                },
                o0: function() {
                    return A
                },
                pS: function() {
                    return nl
                },
                sn: function() {
                    return nd
                },
                ts: function() {
                    return v
                },
                vU: function() {
                    return e
                },
                xh: function() {
                    return N
                },
                y1: function() {
                    return g
                },
                y7: function() {
                    return D
                },
                yx: function() {
                    return nc
                },
                zB: function() {
                    return y
                }
            });
            let e = "".concat("", "/frontend_api/"),
                o = () => {
                    var n;
                    return (null === (n = document.cookie.split("; ").find(n => n.startsWith("csrf_token="))) || void 0 === n ? void 0 : n.split("=")[1]) || ""
                };
            async function i(n) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = "".concat(e).concat(n),
                    i = t.body instanceof FormData,
                    c = {
                        "X-CSRF-Token": o(),
                        "X-Raycast-Vercel-Proxy": "true"
                    };
                i || (c["Content-Type"] = "application/json"), t.headers && (t.headers instanceof Headers ? t.headers.forEach((n, t) => {
                    c[t] = n
                }) : Array.isArray(t.headers) ? t.headers.forEach(n => {
                    let [t, r] = n;
                    c[t] = r
                }) : Object.assign(c, t.headers));
                let a = {
                    credentials: "include",
                    ...t,
                    headers: c
                };
                return (await fetch(r, a)).json()
            }
            async function c(n) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return i(n, {
                    method: "POST",
                    body: JSON.stringify(t),
                    headers: r
                })
            }
            async function a(n) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                    r = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
                return i(n, {
                    method: "PUT",
                    body: JSON.stringify(t),
                    headers: r
                })
            }
            async function s() {
                let n = await fetch("".concat("", "/api/v1/ai/models"), {
                    next: {
                        revalidate: 3600,
                        tags: ["ai-models"]
                    },
                    cache: "force-cache"
                });
                return (await n.json()).models.filter(n => "public" === n.availability || "beta" === n.availability)
            }
            async function u(n, t) {
                return i(n, {
                    method: "PATCH",
                    body: JSON.stringify(t)
                })
            }
            async function f(n) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return i(n, {
                    method: "DELETE",
                    body: JSON.stringify(t)
                })
            }
            async function d(n) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return (await fetch("".concat(e).concat(n), t)).json()
            }
            async function l() {
                for (var n = arguments.length, t = Array(n), r = 0; r < n; r++) t[r] = arguments[r];
                return d(t.join("/"))
            }
            let _ = n => {
                    let {
                        redirectTo: t
                    } = n, r = new URLSearchParams({
                        redirect_to: t
                    });
                    return d("session?".concat(r))
                },
                y = n => c("session", {
                    user: n
                }),
                g = n => c("registrations", {
                    user: n
                }),
                p = function(n) {
                    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                    return c("magic_links", {
                        user: n
                    }, {
                        "X-Source": t ? "iOS" : "web"
                    })
                },
                h = (n, t) => c("magic_links/verify_otp", {
                    magic: n,
                    otp_attempt: t
                });
            async function b(n) {
                let {
                    key: t,
                    email: r
                } = n;
                return await c("waitlist_submissions", {
                    key: t,
                    email: r
                })
            }
            let m = (n, t) => {
                    let {
                        otp_attempt: r,
                        ...e
                    } = t;
                    return u("users/".concat(n), {
                        user: { ...e,
                            password: e.password && e.password.length > 0 ? e.password : void 0,
                            password_confirmation: e.password_confirmation && e.password_confirmation.length > 0 ? e.password_confirmation : void 0
                        },
                        otp_attempt: r
                    })
                },
                w = () => c("featurebase_sso"),
                v = async function() {
                    let n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                    return d("current_user", n)
                },
                z = async () => c("current_user/create_billing_portal_session"),
                S = async () => f("current_user/subscription"),
                k = async n => f("stripe/subscriptions/".concat(n)),
                O = async n => u("current_user/subscription", {
                    interval: n
                }),
                P = async (n, t) => u("stripe/subscriptions/".concat(n), {
                    interval: t
                }),
                T = async n => f("identities/".concat(n)),
                E = async () => f("current_user"),
                x = n => {
                    let {
                        q: t,
                        page: r = 1,
                        options: e = {}
                    } = n, o = new URLSearchParams({
                        q: t,
                        page: r.toString()
                    });
                    return d("extensions/search?".concat(o.toString()), e)
                },
                N = async n => d("stripe/sessions/".concat(n)),
                j = n => {
                    let {
                        subscriptionInterval: t,
                        includeBetterAi: r = !1,
                        proReferralCode: e = null,
                        rewardfulReferral: o = null,
                        rewardfulCoupon: i = null
                    } = n;
                    return c("current_user/pro_plan_checkout_session", {
                        subscription_interval: t,
                        include_better_ai: r,
                        pro_referral_code_id: e,
                        rewardful_referral: o,
                        rewardful_coupon: i
                    })
                },
                C = async () => ({
                    free: {
                        month: 0,
                        year: 0
                    },
                    pro: {
                        month: 10,
                        year: 8
                    },
                    team: {
                        month: 15,
                        year: 12
                    },
                    better_ai: {
                        month: 10,
                        year: 8
                    }
                }),
                D = () => d("server_side_sessions"),
                I = n => f("server_side_sessions/".concat(n));
            async function R(n) {
                return c("stripe/subscriptions/".concat(n, "/better_ai"))
            }
            async function U(n) {
                return f("stripe/subscriptions/".concat(n, "/better_ai"))
            }
            async function A(n, t) {
                return await c("stripe/subscriptions/".concat(n, "/payment_methods"), {
                    success_url: "".concat(location.origin, "/upgrade/gpt4?session={CHECKOUT_SESSION_ID}&source=").concat(t),
                    cancel_url: "".concat(location.origin, "/upgrade/gpt4?source=").concat(t)
                })
            }
            async function H(n, t) {
                return u("stripe/subscriptions/".concat(n, "/payment_methods"), {
                    session_id: t
                })
            }
            async function J(n) {
                return d("stripe/subscriptions/".concat(n, "/payment_methods"))
            }
            async function X(n) {
                return u("organizations/".concat(n, "/invite_tokens"), {})
            }
            async function Y(n, t) {
                let {
                    id: r,
                    role: e
                } = t;
                return u("organizations/".concat(n, "/organization_memberships/").concat(r), {
                    role: e
                })
            }
            async function F(n, t) {
                return u("organizations/".concat(n, "/2fa-setting"), {
                    require_2fa: t
                })
            }
            async function L(n, t) {
                return u("organizations/".concat(n), {
                    organization: t
                })
            }
            async function Q(n, t) {
                return f("organizations/".concat(n, "/organization_memberships/").concat(t))
            }
            async function W(n, t) {
                return c("organizations/".concat(n, "/organization_memberships/").concat(t, "/better_ai"))
            }
            async function q(n, t) {
                return f("organizations/".concat(n, "/organization_memberships/").concat(t, "/better_ai"))
            }
            async function B(n) {
                return c("organizations/".concat(n.handle, "/ask_for_better_ai"))
            }
            async function M(n) {
                let {
                    name: t,
                    handle: r,
                    avatar: e
                } = n;
                return c("organizations", {
                    name: t,
                    handle: r,
                    avatar: e
                })
            }
            async function V(n) {
                return c("session_jwt/sign_in", {
                    jwt: n
                })
            }
            async function G(n) {
                return c("survey_results", n)
            }
            async function K(n) {
                let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                return i("/organizations/sso_url", {
                    method: "POST",
                    body: JSON.stringify({
                        email: n
                    }),
                    ...t
                })
            }
            async function Z(n, t) {
                return i("client_feedback", {
                    method: "POST",
                    body: JSON.stringify(n),
                    headers: {
                        "X-CSRF-Token": t
                    }
                })
            }
            let $ = () => d("two_factor_authentication"),
                nn = () => c("two_factor_authentication/enable"),
                nt = n => c("two_factor_authentication/verify", {
                    otp_code: n
                }),
                nr = n => f("two_factor_authentication", {
                    otp_code: n
                });
            async function ne(n) {
                return d("organizations/".concat(n, "/ai_api_keys"))
            }
            async function no(n, t) {
                return c("organizations/".concat(n, "/ai_api_keys"), t)
            }
            async function ni(n, t, r) {
                return u("organizations/".concat(n, "/ai_api_keys/").concat(t), {
                    api_key: r
                })
            }
            async function nc(n, t) {
                return f("organizations/".concat(n, "/ai_api_keys/").concat(t))
            }
            async function na(n) {
                return d("organizations/".concat(n, "/extension_allowlist"))
            }
            async function ns(n, t) {
                return c("organizations/".concat(n, "/extension_allowlist/extensions"), {
                    extension_id: t
                })
            }
            async function nu(n, t) {
                return f("organizations/".concat(n, "/extension_allowlist/extensions/").concat(t))
            }
            async function nf(n) {
                return d("organizations/".concat(n, "/provider_config/metadata"))
            }
            async function nd(n, t) {
                let r = new FormData;
                return r.append("file", t), i("organizations/".concat(n, "/provider_config"), {
                    method: "POST",
                    body: r
                })
            }
            async function nl(n) {
                return f("organizations/".concat(n, "/provider_config"))
            }

            function n_(n) {
                let t = window.location.origin;
                return "".concat(t, "/frontend_api/organizations/").concat(n, "/provider_config")
            }
            let ny = n => c("password", n ? {
                    otp_attempt: n
                } : {}),
                ng = n => a("password", n)
        }
    }
]);