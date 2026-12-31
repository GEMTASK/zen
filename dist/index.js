import * as m from "react";
import p, { createContext as e, useCallback as y, useContext as i, useEffect as a, useEffectEvent as o, useImperativeHandle as s, useLayoutEffect as c, useRef as l, useState as u } from "react";
import { createPortal as d } from "react-dom";
import { BookmarkIcon as f, CalculatorIcon as t, CalendarIcon as n, CalendarsIcon as h, CheckIcon as g, ChevronDownIcon as _, CircleQuestionMarkIcon as v, ClockIcon as r, EyeIcon as b, GlobeIcon as x, GpuIcon as S, HistoryIcon as C, HomeIcon as w, MenuIcon as T, PaletteIcon as E, PanelLeftCloseIcon as D, PanelLeftOpenIcon as O, PlusIcon as k, XIcon as A } from "lucide-react";
// \0rolldown/runtime.js
var j = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), 
// node_modules/react/cjs/react-jsx-runtime.production.js
M = /* @__PURE__ */ j(((e) => {
	var t = Symbol.for("react.transitional.element");
	function n(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = Symbol.for("react.fragment"), e.jsx = n, e.jsxs = n;
})), 
// node_modules/react/cjs/react-jsx-runtime.development.js
N = /* @__PURE__ */ j(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		function t(e) {
			if (e == null) return null;
			if (typeof e == "function") return e.$$typeof === T ? null : e.displayName || e.name || null;
			if (typeof e == "string") return e;
			switch (e) {
				case p: return "Fragment";
				case h: return "Profiler";
				case m: return "StrictMode";
				case y: return "Suspense";
				case b: return "SuspenseList";
				case C: return "Activity";
				case w: return "ViewTransition";
			}
			if (typeof e == "object") switch (typeof e.tag == "number" && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), e.$$typeof) {
				case f: return "Portal";
				case _: return e.displayName || "Context";
				case g: return (e._context.displayName || "Context") + ".Consumer";
				case v:
					var n = e.render;
					return e = e.displayName, e ||= (e = n.displayName || n.name || "") === "" ? "ForwardRef" : "ForwardRef(" + e + ")";
				case x: return (n = e.displayName || null) === null ? t(e.type) || "Memo" : n;
				case S:
					n = e._payload, e = e._init;
					try {
						return t(e(n));
					} catch {}
			}
			return null;
		}
		function n(e) {
			return "" + e;
		}
		function r(e) {
			try {
				n(e);
				var t = !1;
			} catch {
				t = !0;
			}
			if (t) {
				t = console;
				var r = t.error, i = typeof Symbol == "function" && Symbol.toStringTag && e[Symbol.toStringTag] || e.constructor.name || "Object";
				return r.call(t, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", i), n(e);
			}
		}
		function i(e) {
			if (e === p) return "<>";
			if (typeof e == "object" && e && e.$$typeof === S) return "<...>";
			try {
				var n = t(e);
				return n ? "<" + n + ">" : "<...>";
			} catch {
				return "<...>";
			}
		}
		function a() {
			return Error("react-stack-top-frame");
		}
		function o() {
			var e = t(this.type);
			return j[e] || (j[e] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release.")), (e = this.props.ref) === void 0 ? null : e;
		}
		function s(e, n, i, a, s, l) {
			var u = n.children;
			if (u !== void 0) {
				if (a) {
					if (O(u)) {
						for (a = 0; a < u.length; a++) c(u[a]);
						Object.freeze && Object.freeze(u);
					} else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
				} else c(u);
			}
			if (D.call(n, "key")) {
				u = t(e);
				var f = Object.keys(n).filter(function(e) {
					return e !== "key";
				});
				a = 0 < f.length ? "{key: someKey, " + f.join(": ..., ") + ": ...}" : "{key: someKey}", P[u + a] || (f = 0 < f.length ? "{" + f.join(": ..., ") + ": ...}" : "{}", console.error("A props object containing a \"key\" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />", a, u, f, u), P[u + a] = !0);
			}
			if (u = null, i !== void 0 && (r(i), u = "" + i), function(e) {
				if (D.call(e, "key")) {
					var t = Object.getOwnPropertyDescriptor(e, "key").get;
					if (t && t.isReactWarning) return !1;
				}
				return e.key !== void 0;
			}(n) && (r(n.key), u = "" + n.key), "key" in n) for (var p in i = {}, n) p !== "key" && (i[p] = n[p]);
			else i = n;
			return u && function(e, t) {
				function n() {
					A || (A = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", t));
				}
				n.isReactWarning = !0, Object.defineProperty(e, "key", {
					get: n,
					configurable: !0
				});
			}(i, typeof e == "function" ? e.displayName || e.name || "Unknown" : e), function(e, t, n, r, i, a) {
				var s = n.ref;
				return e = {
					$$typeof: d,
					type: e,
					key: t,
					props: n,
					_owner: r
				}, (s === void 0 ? null : s) === null ? Object.defineProperty(e, "ref", {
					enumerable: !1,
					value: null
				}) : Object.defineProperty(e, "ref", {
					enumerable: !1,
					get: o
				}), e._store = {}, Object.defineProperty(e._store, "validated", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: 0
				}), Object.defineProperty(e, "_debugInfo", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: null
				}), Object.defineProperty(e, "_debugStack", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: i
				}), Object.defineProperty(e, "_debugTask", {
					configurable: !1,
					enumerable: !1,
					writable: !0,
					value: a
				}), Object.freeze && (Object.freeze(e.props), Object.freeze(e)), e;
			}(e, u, i, function() {
				var e = E.A;
				return e === null ? null : e.getOwner();
			}(), s, l);
		}
		function c(e) {
			l(e) ? e._store && (e._store.validated = 1) : typeof e == "object" && e && e.$$typeof === S && (e._payload.status === "fulfilled" ? l(e._payload.value) && e._payload.value._store && (e._payload.value._store.validated = 1) : e._store && (e._store.validated = 1));
		}
		function l(e) {
			return typeof e == "object" && !!e && e.$$typeof === d;
		}
		var u = F(), d = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), h = Symbol.for("react.profiler"), g = Symbol.for("react.consumer"), _ = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), b = Symbol.for("react.suspense_list"), x = Symbol.for("react.memo"), S = Symbol.for("react.lazy"), C = Symbol.for("react.activity"), w = Symbol.for("react.view_transition"), T = Symbol.for("react.client.reference"), E = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, D = Object.prototype.hasOwnProperty, O = Array.isArray, k = console.createTask ? console.createTask : function() {
			return null;
		};
		u = { react_stack_bottom_frame: function(e) {
			return e();
		} };
		var A, j = {}, M = u.react_stack_bottom_frame.bind(u, a)(), N = k(i(a)), P = {};
		e.Fragment = p, e.jsx = function(e, t, n) {
			var r = 1e4 > E.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = M;
			return s(e, t, n, !1, o, r ? k(i(e)) : N);
		}, e.jsxs = function(e, t, n) {
			var r = 1e4 > E.recentlyCreatedOwnerStacks++;
			if (r) {
				var a = Error.stackTraceLimit;
				Error.stackTraceLimit = 10;
				var o = Error("react-stack-top-frame");
				Error.stackTraceLimit = a;
			} else o = M;
			return s(e, t, n, !0, o, r ? k(i(e)) : N);
		};
	})();
})), 
// node_modules/react/jsx-runtime.js
P = /* @__PURE__ */ j(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? M() : N();
})), 
// builtin:esm-external-require-react
F = /* @__PURE__ */ j(((e, t) => {
	t.exports = Object.prototype.hasOwnProperty.call(m, "module.exports") ? m["module.exports"] : { ...m };
})), 
// node_modules/react/cjs/react-compiler-runtime.production.js
I = /* @__PURE__ */ j(((e) => {
	var t = F().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
	e.c = function(e) {
		return t.H.useMemoCache(e);
	};
})), 
// node_modules/react/cjs/react-compiler-runtime.development.js
L = /* @__PURE__ */ j(((e) => {
	process.env.NODE_ENV !== "production" && (function() {
		var t = F().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
		e.c = function(e) {
			var n = t.H;
			return n === null && console.error("Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:\n1. You might have mismatching versions of React and the renderer (such as React DOM)\n2. You might be breaking the Rules of Hooks\n3. You might have more than one copy of React in the same app\nSee https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem."), n.useMemoCache(e);
		};
	})();
})), 
// src/components/divider/Divider.module.css
R = (/* @__PURE__ */ j(((e, t) => {
	t.exports = process.env.NODE_ENV === "production" ? I() : L();
})))(), z = { Divider: "zen_Divider_0OHzr" }, 
// src/components/divider/Divider.tsx
B = P();
function V(e) {
	let t = R.c(8), n, r, i, a;
	return t[0] === e ? (n = t[1], r = t[2]) : ({className: n, ...r} = e, t[0] = e, t[1] = n, t[2] = r), t[3] === n ? i = t[4] : (i = [z.Divider, n], t[3] = n, t[4] = i), t[5] !== r || t[6] !== i ? (a = /* @__PURE__ */ B.jsx(J, {
		fillColor: "$border",
		className: i,
		...r
	}), t[5] = r, t[6] = i, t[7] = a) : a = t[7], a;
}
var H = {
	View: "zen_View_6AQqW",
	horizontal: "zen_horizontal_GaOhD",
	wrap: "zen_wrap_urSKj",
	flex: "zen_flex_zTRZM",
	absolute: "zen_absolute_zIDXR",
	selectable: "zen_selectable_Bbnl5",
	clickable: "zen_clickable_PAQtc",
	tooltip: "zen_tooltip_qcoA5",
	fadeIn: "zen_fadeIn_rQbgx"
}, U = {
	top: "zen_top_lB-Yc",
	bottom: "zen_bottom_Scegp",
	left: "zen_left_rUs2A",
	right: "zen_right_4es-7",
	top_bottom: "zen_top_bottom_-PZKq",
	top_right_bottom_left: "zen_top_right_bottom_left_7iLfA",
	none: "zen_none_oMp53"
}, W = {
	light: "zen_light_2puaf",
	heavy: "zen_heavy_qGXn8"
}, G = {
	top: "zen_top_yQyUr",
	bottom: "zen_bottom_S205y",
	top_right_bottom_left: "zen_top_right_bottom_left_gA3RY",
	none: "zen_none_Kd-YX"
}, K = {
	_4px: "zen__4px_1WNSC",
	_8px: "zen__8px_Bx4NR",
	_16px: "zen__16px_ezTie",
	_24px: "zen__24px_prhol",
	_8px_0px: "zen__8px_0px_K8fEY",
	_0px_8px: "zen__0px_8px_VoFT8",
	_0px_16px: "zen__0px_16px_erFwH",
	_8px_16px: "zen__8px_16px_531tK",
	_12px_16px: "zen__12px_16px_sdf68"
}, ee = {
	_4px: "zen__4px_L-a94",
	_8px: "zen__8px_5JfeS",
	_12px: "zen__12px_-5lUh",
	_16px: "zen__16px_TQaFg",
	_24px: "zen__24px_313j7"
}, q = {
	_primary: "zen__primary_5VOkn",
	_content: "zen__content_QzEQ5",
	_panel: "zen__panel_qKfWU",
	_gutter: "zen__gutter_1-Thj",
	_icon: "zen__icon_qXOUR",
	_border: "zen__border_EH-fH"
}, te = {
	left: "zen_left_DkM5U",
	right: "zen_right_iT-QY",
	top: "zen_top_kevIj",
	bottom: "zen_bottom_iCD1s",
	top_left: "zen_top_left_gdJjB",
	top_center: "zen_top_center_SUq6D",
	top_right: "zen_top_right_8DVp-",
	middle_left: "zen_middle_left_s3k1o",
	middle_center: "zen_middle_center_idwUL",
	middle_right: "zen_middle_right_0wEzX",
	bottom_left: "zen_bottom_left_b4ILs",
	bottom_center: "zen_bottom_center_f9wd2",
	bottom_right: "zen_bottom_right_pRIx-"
}, ne = {
	left: "zen_left_-zIBr",
	right: "zen_right_WuNzt",
	top: "zen_top_7zESU",
	bottom: "zen_bottom_pgPK-",
	justify: "zen_justify_5c-EH",
	top_left: "zen_top_left_yMEVG",
	top_center: "zen_top_center_XJIrw",
	top_right: "zen_top_right_TBAS-",
	top_justify: "zen_top_justify_BO4Gh",
	middle_left: "zen_middle_left_dIWEK",
	middle_center: "zen_middle_center_nlqQy",
	middle_right: "zen_middle_right_xeKVa",
	middle_justify: "zen_middle_justify_l4oj7",
	bottom_left: "zen_bottom_left_ah7sk",
	bottom_center: "zen_bottom_center_INj20",
	bottom_right: "zen_bottom_right_ru6yu",
	bottom_justify: "zen_bottom_justify_Ru5st"
};
// src/components/view/View.tsx
function J(e) {
	let t = R.c(71), n, r, i, a, o, f, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
	if (t[0] !== e) {
		let { as: s, ref: c, horizontal: l, wrap: u, align: d, flex: p, padding: k, spacing: A, border: j, dividers: M, shadow: N, fillColor: P, absolute: F, rounded: I, selectable: L, tooltip: R, clickable: z, active: B, children: V, className: H, onLayout: U, ...W } = e;
		E = s, x = c, _ = l, O = u, r = d, g = p, y = k, T = A, i = j, m = M, w = N, h = P, n = F, S = I, C = L, D = R, f = z, a = V, o = H, v = U, b = W, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = f, t[7] = m, t[8] = h, t[9] = g, t[10] = _, t[11] = v, t[12] = y, t[13] = b, t[14] = x, t[15] = S, t[16] = C, t[17] = w, t[18] = T, t[19] = E, t[20] = D, t[21] = O;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], f = t[6], m = t[7], h = t[8], g = t[9], _ = t[10], v = t[11], y = t[12], b = t[13], x = t[14], S = t[15], C = t[16], w = t[17], T = t[18], E = t[19], D = t[20], O = t[21];
	let k = E === void 0 ? "div" : E, [A, j] = u(!1), [M, N] = u(), P = l(null), F = l(null), I;
	t[22] === D ? I = t[23] : (I = () => {
		D && j(!0);
	}, t[22] = D, t[23] = I);
	let L = I, z;
	t[24] === D ? z = t[25] : (z = () => {
		D && j(!1);
	}, t[24] = D, t[25] = z);
	let J = z, re, ie, ae, oe, se;
	t[26] === Symbol.for("react.memo_cache_sentinel") ? (re = () => P.current, t[26] = re) : re = t[26], s(x, re), t[27] === v ? (ie = t[28], ae = t[29]) : (ie = () => {
		P.current && v?.(P.current);
	}, ae = [v], t[27] = v, t[28] = ie, t[29] = ae), c(ie, ae), t[30] !== A || t[31] !== M ? (oe = () => {
		if (A && P.current && F.current && M) {
			let e = P.current.getBoundingClientRect(), t = F.current.getBoundingClientRect(), n = M.getBoundingClientRect(), r = {
				left: e.left - n.left,
				top: e.top - n.top
			};
			F.current.style.left = `${r.left - (t.width - e.width) / 2}px`, F.current.style.top = `${r.top - t.height - 8}px`;
		}
		N(P.current?.closest("#window"));
	}, se = [A, M], t[30] = A, t[31] = M, t[32] = oe, t[33] = se) : (oe = t[32], se = t[33]), c(oe, se);
	let ce = _ ? ne : te, Y = _ && H.horizontal, le = O && H.wrap, ue = r && ce[r.replace(/ /, "_")], X = g && H.flex, Z = y && K[`_${y.replace(/ /, "_")}`], de = T && ee[`_${T.replace(/ /, "_")}`], et = i && U[i === !0 ? "top_right_bottom_left" : i.replace(/ /, "_")], tt = w && W[w === !0 ? "light" : w], nt = h && q[h.replace(/\$/, "_")], rt = n && H.absolute, it = S && G[S === !0 ? "top_right_bottom_left" : S.replace(/ /, "_")], Q = C && H.selectable, at = f && H.clickable, ot;
	t[34] !== o || t[35] !== le || t[36] !== ue || t[37] !== X || t[38] !== Z || t[39] !== de || t[40] !== et || t[41] !== tt || t[42] !== nt || t[43] !== rt || t[44] !== it || t[45] !== Q || t[46] !== at || t[47] !== Y ? (ot = [
		H.View,
		Y,
		le,
		ue,
		X,
		Z,
		de,
		et,
		tt,
		nt,
		rt,
		it,
		Q,
		at,
		o
	].flat().filter(Boolean).join(" "), t[34] = o, t[35] = le, t[36] = ue, t[37] = X, t[38] = Z, t[39] = de, t[40] = et, t[41] = tt, t[42] = nt, t[43] = rt, t[44] = it, t[45] = Q, t[46] = at, t[47] = Y, t[48] = ot) : ot = t[48];
	let st = ot, ct;
	t[49] === D ? ct = t[50] : (ct = D && /* @__PURE__ */ B.jsx("div", {
		ref: F,
		className: H.tooltip,
		children: D
	}), t[49] = D, t[50] = ct);
	let lt = ct, ut = f ? 0 : void 0, dt, en, tn, nn;
	if (t[51] !== a || t[52] !== m) {
		let e;
		t[54] === m ? e = t[55] : (e = (e, t) => /* @__PURE__ */ B.jsxs(B.Fragment, { children: [m && t > 0 && /* @__PURE__ */ B.jsx(V, {}), e] }), t[54] = m, t[55] = e), dt = p.Children.map(a, e), t[51] = a, t[52] = m, t[53] = dt;
	} else dt = t[53];
	return t[56] !== k || t[57] !== L || t[58] !== J || t[59] !== b || t[60] !== ut || t[61] !== dt || t[62] !== st ? (en = /* @__PURE__ */ B.jsx(k, {
		ref: P,
		className: st,
		tabIndex: ut,
		onPointerEnter: L,
		onPointerLeave: J,
		...b,
		children: dt
	}), t[56] = k, t[57] = L, t[58] = J, t[59] = b, t[60] = ut, t[61] = dt, t[62] = st, t[63] = en) : en = t[63], t[64] !== A || t[65] !== lt || t[66] !== M ? (tn = A && M && d(lt, M), t[64] = A, t[65] = lt, t[66] = M, t[67] = tn) : tn = t[67], t[68] !== en || t[69] !== tn ? (nn = /* @__PURE__ */ B.jsxs(B.Fragment, { children: [en, tn] }), t[68] = en, t[69] = tn, t[70] = nn) : nn = t[70], nn;
}
var re = {
	Text: "zen_Text_N3t1U",
	inner: "zen_inner_MRCmr",
	light: "zen_light_IbzVh",
	caps: "zen_caps_Gy2yt"
}, ie = {
	_primary: "zen__primary_9-bSl",
	_content: "zen__content_0ANs9"
}, ae = {
	left: "zen_left_Hjyth",
	center: "zen_center_eiYG9",
	right: "zen_right_pb9rN"
}, oe = {
	_11px: "zen__11px_mY6hT",
	_12px: "zen__12px_QOILv",
	_14px: "zen__14px_ak52q",
	_18px: "zen__18px_tvZLp",
	_24px: "zen__24px_ehHQB",
	_32px: "zen__32px_qTje1"
}, se = {
	_300: "zen__300_2BX4F",
	_350: "zen__350_2zmQt",
	_400: "zen__400_oUobA",
	_450: "zen__450_mQ6mE",
	_500: "zen__500_DT9G0",
	_550: "zen__550_zpKFo",
	_600: "zen__600_yIbSX",
	_700: "zen__700_NfzjX"
}, 
// src/components/text/Text.tsx
ce = p.createContext({ parentElementIsText: !1 });
function Y(e) {
	let t = R.c(36), n, r, a, o, s, c, l, u, d, f;
	t[0] === e ? (n = t[1], r = t[2], a = t[3], o = t[4], s = t[5], c = t[6], l = t[7], u = t[8], d = t[9], f = t[10]) : ({as: u, light: c, caps: n, textColor: f, textAlign: d, fontSize: o, fontWeight: s, className: a, children: r, ...l} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = a, t[4] = o, t[5] = s, t[6] = c, t[7] = l, t[8] = u, t[9] = d, t[10] = f);
	let p = u === void 0 ? "div" : u, { parentElementIsText: m } = i(ce), h = c && re.light, g = n && re.caps, _ = f && ie[f.replace(/\$/, "_")], v = d && ae[d], y = o && oe[`_${o}`], b = s && se[`_${s}`], x;
	t[11] !== h || t[12] !== g || t[13] !== _ || t[14] !== v || t[15] !== y || t[16] !== b ? (x = [
		re.inner,
		h,
		g,
		_,
		v,
		y,
		b
	].filter(Boolean), t[11] = h, t[12] = g, t[13] = _, t[14] = v, t[15] = y, t[16] = b, t[17] = x) : x = t[17];
	let S = x.join(" ");
	if (m) {
		let e = p ?? "span", n;
		return t[18] !== e || t[19] !== r || t[20] !== S || t[21] !== l ? (n = /* @__PURE__ */ B.jsx(e, {
			className: S,
			...l,
			children: r
		}), t[18] = e, t[19] = r, t[20] = S, t[21] = l, t[22] = n) : n = t[22], n;
	}
	let C = !o && oe._14px, w;
	t[23] !== a || t[24] !== C ? (w = [
		re.Text,
		C,
		a
	].filter(Boolean), t[23] = a, t[24] = C, t[25] = w) : w = t[25];
	let T = w.join(" ") + " " + S, E, D, O, k;
	return t[26] === Symbol.for("react.memo_cache_sentinel") ? (E = { parentElementIsText: !0 }, t[26] = E) : E = t[26], t[27] === r ? D = t[28] : (D = /* @__PURE__ */ B.jsx(ce, {
		value: E,
		children: r
	}), t[27] = r, t[28] = D), t[29] !== T || t[30] !== D ? (O = /* @__PURE__ */ B.jsx("span", {
		className: T,
		children: D
	}), t[29] = T, t[30] = D, t[31] = O) : O = t[31], t[32] !== l || t[33] !== p || t[34] !== O ? (k = /* @__PURE__ */ B.jsx(J, {
		align: "center",
		as: p,
		...l,
		children: O
	}), t[32] = l, t[33] = p, t[34] = O, t[35] = k) : k = t[35], k;
}
// src/components/icon/Icon.tsx
function le(e) {
	let t = R.c(6), n, r, i;
	return t[0] === e ? (n = t[1], r = t[2]) : ({icon: n, ...r} = e, t[0] = e, t[1] = n, t[2] = r), t[3] !== n || t[4] !== r ? (i = /* @__PURE__ */ B.jsx(J, {
		as: n,
		...r
	}), t[3] = n, t[4] = r, t[5] = i) : i = t[5], i;
}
// src/components/label/Label.tsx
function ue(e) {
	let t = R.c(10), n, r, i, a, o;
	return t[0] === e ? (n = t[1], r = t[2], i = t[3]) : ({label: r, children: n, ...i} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i), t[4] === r ? a = t[5] : (a = r && /* @__PURE__ */ B.jsx(Y, {
		light: !0,
		caps: !0,
		fontSize: "11px",
		children: r
	}), t[4] = r, t[5] = a), t[6] !== n || t[7] !== i || t[8] !== a ? (o = /* @__PURE__ */ B.jsxs(J, {
		spacing: "8px",
		...i,
		children: [a, n]
	}), t[6] = n, t[7] = i, t[8] = a, t[9] = o) : o = t[9], o;
}
var X = {
	Button: "zen_Button_ftEjZ",
	hover: "zen_hover_UcV77",
	primary: "zen_primary_xVJV9",
	active: "zen_active_Npghw",
	selected: "zen_selected_yMaHo",
	pill: "zen_pill_nkfJE"
};
// src/components/button/Button.tsx
function Z(e) {
	let t = R.c(41), n, r, i, a, o, u, d, f, p, m, h, g, _;
	if (t[0] !== e) {
		let { ref: s, pill: c, icon: l, rightIcon: v, primary: y, hover: b, fillColor: x, active: S, selected: C, bold: w, clickable: T, className: E, children: D, ...O } = e;
		h = s, f = c, d = l, g = v, p = y, u = b, o = x, n = S, _ = C, r = w, a = E, i = D, m = O, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = u, t[7] = d, t[8] = f, t[9] = p, t[10] = m, t[11] = h, t[12] = g, t[13] = _;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], u = t[6], d = t[7], f = t[8], p = t[9], m = t[10], h = t[11], g = t[12], _ = t[13];
	let v = l(null), y;
	t[14] === Symbol.for("react.memo_cache_sentinel") ? (y = () => v.current, t[14] = y) : y = t[14], s(h, y);
	let b = f && X.pill, x = d && !i && X.icon, S = p && X.primary, C = u && X.hover, w = n && X.active, T = _ && X.selected, E;
	t[15] !== a || t[16] !== b || t[17] !== x || t[18] !== S || t[19] !== C || t[20] !== w || t[21] !== T ? (E = [
		X.Button,
		b,
		x,
		S,
		C,
		w,
		T,
		a
	], t[15] = a, t[16] = b, t[17] = x, t[18] = S, t[19] = C, t[20] = w, t[21] = T, t[22] = E) : E = t[22];
	let D = E, O = g?.displayName === "ChevronDown" ? -2 : 0, k, A;
	t[23] === o ? (k = t[24], A = t[25]) : (A = () => {
		v.current && v.current.style.setProperty("--button-fill-color", o ? `var(--intuition-${o.slice(1)}-color)` : "var(--intuition-icon-color)");
	}, k = [o], t[23] = o, t[24] = k, t[25] = A), c(A, k);
	let j = i ? "8px 16px" : "8px", M, N, P, F;
	return t[26] === d ? M = t[27] : (M = d && /* @__PURE__ */ B.jsx(le, {
		icon: d,
		size: 16,
		style: { margin: "-2px 0" }
	}), t[26] = d, t[27] = M), t[28] !== r || t[29] !== i ? (N = i && /* @__PURE__ */ B.jsx(Y, {
		fontWeight: r ? "500" : void 0,
		children: i
	}), t[28] = r, t[29] = i, t[30] = N) : N = t[30], t[31] !== O || t[32] !== g ? (P = g && /* @__PURE__ */ B.jsx(le, {
		icon: g,
		size: 16,
		style: { margin: `-2px ${O}px` }
	}), t[31] = O, t[32] = g, t[33] = P) : P = t[33], t[34] !== D || t[35] !== m || t[36] !== j || t[37] !== M || t[38] !== N || t[39] !== P ? (F = /* @__PURE__ */ B.jsxs(J, {
		horizontal: !0,
		as: "button",
		ref: v,
		padding: j,
		spacing: "8px",
		align: "middle center",
		className: D,
		...m,
		children: [
			M,
			N,
			P
		]
	}), t[34] = D, t[35] = m, t[36] = j, t[37] = M, t[38] = N, t[39] = P, t[40] = F) : F = t[40], F;
}
var de = { List: "zen_List_1TxLl" };
// src/components/list/List.tsx
function et(e) {
	let t = R.c(8), n, r, i, a;
	return t[0] === e ? (n = t[1], r = t[2]) : ({children: n, ...r} = e, t[0] = e, t[1] = n, t[2] = r), t[3] === n ? i = t[4] : (i = p.Children.map(n, tt), t[3] = n, t[4] = i), t[5] !== r || t[6] !== i ? (a = /* @__PURE__ */ B.jsx(J, {
		rounded: !0,
		border: !0,
		className: de.List,
		...r,
		children: i
	}), t[5] = r, t[6] = i, t[7] = a) : a = t[7], a;
}
function tt(e, t) {
	return p.isValidElement(e) && p.cloneElement(e, {
		draggable: !0,
		style: { cursor: "pointer" },
		border: t !== 0 && "top"
	});
}
var nt = { Table: "zen_Table_vHRWa" };
// src/components/table/Table.tsx
function rt() {
	let e = R.c(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ B.jsxs(J, {
		as: "table",
		className: nt.Table,
		children: [/* @__PURE__ */ B.jsx("thead", { children: /* @__PURE__ */ B.jsxs("tr", { children: [
			/* @__PURE__ */ B.jsx("th", { children: /* @__PURE__ */ B.jsx(Y, { children: "Column 1" }) }),
			/* @__PURE__ */ B.jsx("th", { children: /* @__PURE__ */ B.jsx(Y, { children: "Column 2" }) }),
			/* @__PURE__ */ B.jsx("th", {})
		] }) }), /* @__PURE__ */ B.jsx("tbody", { children: /* @__PURE__ */ B.jsxs("tr", { children: [/* @__PURE__ */ B.jsx("td", { children: /* @__PURE__ */ B.jsx(Y, { children: "Column 1 data 1 data 1 data 1 data 1 data 1 data 1 data" }) }), /* @__PURE__ */ B.jsx("td", { children: /* @__PURE__ */ B.jsx(Y, { children: "Column 2 data 2 data 2 data 2 data 2 data 2 data 2 data" }) })] }) })]
	}), e[0] = t) : t = e[0], t;
}
// src/components/popover/Popover.tsx
function it({ isVisible: e, content: t, contentOffset: n = 8, tooltip: r, children: i, onVisibilityChange: o, ...s }) {
	let [f, m] = u(), h = l(null), g = l(null), _ = y((e) => {
		g.current && g.current !== e.target && !g.current?.contains(e.target) && o?.(!1);
	}, [o]);
	c(() => {
		if (e && h.current && g.current && f) {
			let e = h.current.getBoundingClientRect();
			g.current.getBoundingClientRect();
			let t = f.getBoundingClientRect();
			e.left - t.left, e.top - t.top, g.current.style.left = `${e.left + 0 - t.left}px`, g.current.style.top = `${e.bottom + 0 - t.top + n}px`;
		}
		m(h.current?.closest("#window"));
	}, [
		e,
		f,
		n
	]), a(() => (document.addEventListener("pointerdown", _), () => {
		document.removeEventListener("pointerdown", _);
	}), [_]);
	let v = /* @__PURE__ */ B.jsx(J, {
		ref: g,
		absolute: !0,
		shadow: !0,
		rounded: !0,
		fillColor: "$content",
		...s,
		children: t
	}), b = p.Children.only(i);
	return /* @__PURE__ */ B.jsxs(B.Fragment, { children: [p.isValidElement(b) && p.cloneElement(b, {
		ref: h,
		clickable: !0,
		active: e || b.props.active,
		tooltip: r,
		onClick: (e) => {
			o?.(!0), b.props.onClick?.(e);
		}
	}), e && f && d(v, f)] });
}
function Q(e) {
	let t = R.c(20), n, r, i, a;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4]) : ({items: r, children: n, onItemSelect: i, ...a} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a);
	let [o, s] = u(!1), c;
	t[5] === i ? c = t[6] : (c = (e) => {
		i?.(e), s(!1);
	}, t[5] = i, t[6] = c);
	let l = c, d;
	t[7] === Symbol.for("react.memo_cache_sentinel") ? (d = (e) => {
		s(e);
	}, t[7] = d) : d = t[7];
	let f = d, m, h;
	if (t[8] !== l || t[9] !== r) {
		let e;
		t[11] === l ? e = t[12] : (e = (e, t) => p.cloneElement(e, {
			key: t,
			_onSelect: l
		}), t[11] = l, t[12] = e), m = r.map(e), t[8] = l, t[9] = r, t[10] = m;
	} else m = t[10];
	t[13] === m ? h = t[14] : (h = /* @__PURE__ */ B.jsx(J, {
		padding: "8px 0px",
		children: m
	}), t[13] = m, t[14] = h);
	let g = h, _;
	return t[15] !== n || t[16] !== o || t[17] !== g || t[18] !== a ? (_ = /* @__PURE__ */ B.jsx(it, {
		isVisible: o,
		content: g,
		onVisibilityChange: f,
		...a,
		children: n
	}), t[15] = n, t[16] = o, t[17] = g, t[18] = a, t[19] = _) : _ = t[19], _;
}
Q.Item = function(e) {
	let t = R.c(19), n, r, i, a, o, s, c, l;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6], c = t[7]) : ({title: s, value: c, children: r, onClick: i, _onSelect: n, style: o, ...a} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s, t[7] = c), t[8] !== n || t[9] !== i || t[10] !== c ? (l = (e) => {
		i?.(e), n?.(c);
	}, t[8] = n, t[9] = i, t[10] = c, t[11] = l) : l = t[11];
	let u = l, d;
	t[12] === o ? d = t[13] : (d = {
		whiteSpace: "nowrap",
		...o
	}, t[12] = o, t[13] = d);
	let f = s ?? r, p;
	return t[14] !== u || t[15] !== a || t[16] !== d || t[17] !== f ? (p = /* @__PURE__ */ B.jsx(Z, {
		hover: !0,
		align: "middle left",
		style: d,
		onClick: u,
		...a,
		children: f
	}), t[14] = u, t[15] = a, t[16] = d, t[17] = f, t[18] = p) : p = t[18], p;
}, Q.Label = 
// src/components/menu/Menu.tsx
function(e) {
	let t = R.c(3), { label: n } = e, r, i;
	return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = { margin: "8px 16px 6px 16px" }, t[0] = r) : r = t[0], t[1] === n ? i = t[2] : (i = /* @__PURE__ */ B.jsx(Y, {
		light: !0,
		caps: !0,
		style: r,
		fontSize: "11px",
		children: n
	}), t[1] = n, t[2] = i), i;
}, Q.Divider = function() {
	let e = R.c(1), t;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ B.jsx(V, { style: { margin: "8px 16px" } }), e[0] = t) : t = e[0], t;
};
var at = {
	Modal: "zen_Modal_q6-yC",
	Overlay: "zen_Overlay_D3ZWD"
};
// src/components/modal/Modal.tsx
function ot(e) {
	let t = R.c(36), n, r, i, a, o;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5]) : ({title: o, actions: n, children: r, onRequestClose: i, ...a} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o);
	let [s, f] = u(), m = l(null), h;
	t[6] === i ? h = t[7] : (h = () => {
		i?.();
	}, t[6] = i, t[7] = h);
	let g = h, _, v, y, b, x, S, C, w, T, E;
	t[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => {
		f(m.current?.closest("#window"));
	}, t[8] = _) : _ = t[8], t[9] === s ? v = t[10] : (v = [s], t[9] = s, t[10] = v), c(_, v), t[11] === Symbol.for("react.memo_cache_sentinel") ? (y = { inset: 0 }, b = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		className: at.Overlay
	}), t[11] = y, t[12] = b) : (y = t[11], b = t[12]), t[13] === o ? x = t[14] : (x = /* @__PURE__ */ B.jsx(Y, {
		flex: !0,
		fontSize: "24px",
		children: o
	}), t[13] = o, t[14] = x), t[15] === i ? S = t[16] : (S = /* @__PURE__ */ B.jsx(Z, {
		pill: !0,
		icon: A,
		onClick: () => i?.()
	}), t[15] = i, t[16] = S), t[17] !== x || t[18] !== S ? (C = /* @__PURE__ */ B.jsxs(J, {
		horizontal: !0,
		border: "bottom",
		fillColor: "$content",
		padding: "12px 16px",
		spacing: "16px",
		align: "middle left",
		children: [x, S]
	}), t[17] = x, t[18] = S, t[19] = C) : C = t[19], t[20] === r ? w = t[21] : (w = /* @__PURE__ */ B.jsx(J, {
		fillColor: "$content",
		align: "middle center",
		children: r
	}), t[20] = r, t[21] = w), t[22] !== n || t[23] !== g ? (T = n && /* @__PURE__ */ B.jsx(J, {
		horizontal: !0,
		border: "top",
		padding: "12px 16px",
		fillColor: "$panel",
		align: "middle center",
		children: n.map((e, t) => p.cloneElement(e, {
			key: t,
			onClick: (t) => (e.props.onClick?.(t), g())
		}))
	}), t[22] = n, t[23] = g, t[24] = T) : T = t[24], t[25] !== a || t[26] !== T || t[27] !== C || t[28] !== w ? (E = /* @__PURE__ */ B.jsxs(J, {
		absolute: !0,
		align: "top center",
		style: y,
		children: [b, /* @__PURE__ */ B.jsxs(J, {
			shadow: !0,
			className: at.Modal,
			...a,
			children: [
				C,
				w,
				T
			]
		})]
	}), t[25] = a, t[26] = T, t[27] = C, t[28] = w, t[29] = E) : E = t[29];
	let D = E, O, k, j;
	return t[30] === Symbol.for("react.memo_cache_sentinel") ? (O = /* @__PURE__ */ B.jsx(J, { ref: m }), t[30] = O) : O = t[30], t[31] !== D || t[32] !== s ? (k = s && d(D, s), t[31] = D, t[32] = s, t[33] = k) : k = t[33], t[34] === k ? j = t[35] : (j = /* @__PURE__ */ B.jsxs(B.Fragment, { children: [O, k] }), t[34] = k, t[35] = j), j;
}
// src/components/form/Form.tsx
function st(e) {
	let t = R.c(9), { name: n, children: r } = e, { fields: a, placeholders: o, onFieldChange: s } = i(ct), c;
	t[0] !== n || t[1] !== s ? (c = (e) => {
		s?.(n, e);
	}, t[0] = n, t[1] = s, t[2] = c) : c = t[2];
	let l = c, u;
	if (t[3] !== r || t[4] !== a || t[5] !== l || t[6] !== n || t[7] !== o) {
		let e = p.Children.only(r);
		u = p.isValidElement(e) && p.cloneElement(e, {
			value: a[n],
			placeholder: o?.[n] ?? e.props.placeholder,
			onValueChange: l
		}), t[3] = r, t[4] = a, t[5] = l, t[6] = n, t[7] = o, t[8] = u;
	} else u = t[8];
	return u;
}
st.withComponent = (e) => ({ name: t, ...n }) => /* @__PURE__ */ B.jsx(lt.Field, {
	name: t,
	children: /* @__PURE__ */ B.jsx(e, {
		name: t,
		...n
	})
});
var ct = e({
	fields: {},
	placeholders: {},
	onFieldChange: () => void 0
});
function lt(e) {
	let t = R.c(16), n, r, i, a, o, s;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5]) : ({fields: r, placeholders: a, children: n, onFieldChange: i, ...o} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o), t[6] !== r || t[7] !== i || t[8] !== a ? (s = {
		fields: r,
		placeholders: a,
		onFieldChange: i
	}, t[6] = r, t[7] = i, t[8] = a, t[9] = s) : s = t[9];
	let c = s, l, u;
	return t[10] !== n || t[11] !== o ? (l = /* @__PURE__ */ B.jsx(J, {
		as: "form",
		...o,
		children: n
	}), t[10] = n, t[11] = o, t[12] = l) : l = t[12], t[13] !== c || t[14] !== l ? (u = /* @__PURE__ */ B.jsx(ct, {
		value: c,
		children: l
	}), t[13] = c, t[14] = l, t[15] = u) : u = t[15], u;
}
lt.Field = st;
var ut = {
	Input: "zen_Input_puyHL",
	flush: "zen_flush_-OGa9"
};
// src/components/input/Input.tsx
function dt(e) {
	let t = R.c(22), n, r, i, a, o;
	if (t[0] !== e) {
		let { value: s, label: c, flush: l, onValueChange: u, ...d } = e;
		o = s, r = c, n = l, i = d, a = (e) => {
			u?.(e.currentTarget.value);
		}, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5];
	let s = a, c = n && ut.flush, l;
	t[6] === c ? l = t[7] : (l = [ut.Input, c], t[6] = c, t[7] = l);
	let u = l, d;
	t[8] === r ? d = t[9] : (d = r && /* @__PURE__ */ B.jsx(Y, {
		light: !0,
		caps: !0,
		clickable: !0,
		fontSize: "11px",
		tabIndex: -1,
		children: r
	}), t[8] = r, t[9] = d);
	let f = !n, p = !n || "bottom", m, h, g;
	return t[10] !== s || t[11] !== i || t[12] !== o ? (m = /* @__PURE__ */ B.jsx(J, {
		rounded: !0,
		as: "input",
		defaultValue: o,
		onBlur: s,
		...i
	}, o), t[10] = s, t[11] = i, t[12] = o, t[13] = m) : m = t[13], t[14] !== u || t[15] !== f || t[16] !== p || t[17] !== m ? (h = /* @__PURE__ */ B.jsx(J, {
		rounded: f,
		border: p,
		fillColor: "$content",
		className: u,
		children: m
	}), t[14] = u, t[15] = f, t[16] = p, t[17] = m, t[18] = h) : h = t[18], t[19] !== d || t[20] !== h ? (g = /* @__PURE__ */ B.jsxs(J, {
		flex: !0,
		as: "label",
		spacing: "8px",
		children: [d, h]
	}), t[19] = d, t[20] = h, t[21] = g) : g = t[21], g;
}
// src/components/checkbox/Checkbox.tsx
function en(e) {
	let t = R.c(21), n, r, i, a;
	if (t[0] !== e) {
		let { label: o, value: s, onValueChange: c, ...l } = e;
		n = o, a = s, r = l, i = (e) => {
			c?.(e.currentTarget.checked);
		}, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a;
	} else n = t[1], r = t[2], i = t[3], a = t[4];
	let o = i, s = a ? "$primary" : "$icon", c, l, u, d, f, p;
	return t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = {
		width: 24,
		height: 24,
		margin: 0,
		cursor: "pointer"
	}, t[5] = c) : c = t[5], t[6] !== o || t[7] !== a ? (l = /* @__PURE__ */ B.jsx(J, {
		as: "input",
		type: "checkbox",
		checked: a,
		style: c,
		onChange: o
	}), t[6] = o, t[7] = a, t[8] = l) : l = t[8], t[9] === a ? u = t[10] : (u = a && /* @__PURE__ */ B.jsx(le, {
		absolute: !0,
		icon: g,
		size: 24,
		color: "white"
	}), t[9] = a, t[10] = u), t[11] !== s || t[12] !== l || t[13] !== u ? (d = /* @__PURE__ */ B.jsxs(J, {
		rounded: !0,
		fillColor: s,
		children: [l, u]
	}), t[11] = s, t[12] = l, t[13] = u, t[14] = d) : d = t[14], t[15] === n ? f = t[16] : (f = n && /* @__PURE__ */ B.jsx(Y, { children: n }), t[15] = n, t[16] = f), t[17] !== r || t[18] !== d || t[19] !== f ? (p = /* @__PURE__ */ B.jsxs(J, {
		horizontal: !0,
		clickable: !0,
		as: "label",
		align: "middle left",
		spacing: "8px",
		tabIndex: -1,
		...r,
		children: [d, f]
	}), t[17] = r, t[18] = d, t[19] = f, t[20] = p) : p = t[20], p;
}
// src/components/select/Select.tsx
function tn(e) {
	let t = R.c(56), n, r, i, a, o;
	if (t[0] !== e) {
		let { value: s, options: c, clickable: l, onValueChange: u, ...d } = e;
		o = s, r = c, n = l, i = d, a = (e) => {
			u?.(e);
		}, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o;
	} else n = t[1], r = t[2], i = t[3], a = t[4], o = t[5];
	let s = a, c, l, u, d, f, p, m, h, g, v, y, b, x, S, C, w, T, E, D, O;
	if (t[6] !== n || t[7] !== s || t[8] !== r || t[9] !== i || t[10] !== o) {
		let e = r.flat(), a;
		t[27] === o ? a = t[28] : (a = (e) => e === null ? /* @__PURE__ */ B.jsx(Q.Divider, {}) : typeof e == "string" ? /* @__PURE__ */ B.jsx(Q.Label, { label: e }) : /* @__PURE__ */ B.jsx(Q.Item, {
			selected: e.value === o,
			icon: e.icon,
			value: e.value,
			title: e.label
		}), t[27] = o, t[28] = a);
		let T = e.map(a), E = e.filter(nn), D;
		t[29] === o ? D = t[30] : (D = (e) => e.value === o, t[29] = o, t[30] = D);
		let O = E.find(D), k;
		d = Q, p = T, m = s, h = i, u = J, S = "label", C = n, w = "8px", t[31] === Symbol.for("react.memo_cache_sentinel") ? (k = /* @__PURE__ */ B.jsx(Y, {
			light: !0,
			caps: !0,
			fontSize: "11px",
			children: "Label"
		}), t[31] = k) : k = t[31], t[32] === Symbol.for("react.memo_cache_sentinel") ? (f = /* @__PURE__ */ B.jsxs(J, {
			horizontal: !0,
			align: "middle left",
			children: [k, /* @__PURE__ */ B.jsx(le, {
				icon: _,
				size: "14",
				style: {
					opacity: .4,
					margin: "-2px 0"
				}
			})]
		}), t[32] = f) : f = t[32], l = J, v = !0, y = "middle left", b = "4px", x = O?.icon && /* @__PURE__ */ B.jsx(le, {
			icon: O.icon,
			size: 14,
			style: { margin: "-2px 0" }
		}), c = Y, g = E.find((e) => e.value === o)?.label ?? "–", t[6] = n, t[7] = s, t[8] = r, t[9] = i, t[10] = o, t[11] = c, t[12] = l, t[13] = u, t[14] = d, t[15] = f, t[16] = p, t[17] = m, t[18] = h, t[19] = g, t[20] = v, t[21] = y, t[22] = b, t[23] = x, t[24] = S, t[25] = C, t[26] = w;
	} else c = t[11], l = t[12], u = t[13], d = t[14], f = t[15], p = t[16], m = t[17], h = t[18], g = t[19], v = t[20], y = t[21], b = t[22], x = t[23], S = t[24], C = t[25], w = t[26];
	return t[33] !== c || t[34] !== g ? (T = /* @__PURE__ */ B.jsx(c, { children: g }), t[33] = c, t[34] = g, t[35] = T) : T = t[35], t[36] !== l || t[37] !== T || t[38] !== v || t[39] !== y || t[40] !== b || t[41] !== x ? (E = /* @__PURE__ */ B.jsxs(l, {
		horizontal: v,
		align: y,
		spacing: b,
		children: [x, T]
	}), t[36] = l, t[37] = T, t[38] = v, t[39] = y, t[40] = b, t[41] = x, t[42] = E) : E = t[42], t[43] !== u || t[44] !== f || t[45] !== E || t[46] !== S || t[47] !== C || t[48] !== w ? (D = /* @__PURE__ */ B.jsxs(u, {
		as: S,
		clickable: C,
		spacing: w,
		children: [f, E]
	}), t[43] = u, t[44] = f, t[45] = E, t[46] = S, t[47] = C, t[48] = w, t[49] = D) : D = t[49], t[50] !== d || t[51] !== p || t[52] !== m || t[53] !== h || t[54] !== D ? (O = /* @__PURE__ */ B.jsx(d, {
		items: p,
		onItemSelect: m,
		...h,
		children: D
	}), t[50] = d, t[51] = p, t[52] = m, t[53] = h, t[54] = D, t[55] = O) : O = t[55], O;
}
function nn(e) {
	return e !== null && typeof e != "string";
}
// src/components/checklist/Checklist.tsx
function rn(e) {
	let t = R.c(15), { id: n, checkboxValue: r, inputValue: i, onCheckboxValueChange: a, onInputValueChange: o } = e, s;
	t[0] !== n || t[1] !== a ? (s = (e) => {
		a(n, e);
	}, t[0] = n, t[1] = a, t[2] = s) : s = t[2];
	let c = s, l;
	t[3] !== n || t[4] !== o ? (l = (e) => {
		o(n, e);
	}, t[3] = n, t[4] = o, t[5] = l) : l = t[5];
	let u = l, d, f, p;
	return t[6] !== r || t[7] !== c ? (d = /* @__PURE__ */ B.jsx(en, {
		value: r,
		onValueChange: c
	}), t[6] = r, t[7] = c, t[8] = d) : d = t[8], t[9] !== u || t[10] !== i ? (f = /* @__PURE__ */ B.jsx(dt, {
		flex: !0,
		flush: !0,
		value: i,
		onValueChange: u
	}), t[9] = u, t[10] = i, t[11] = f) : f = t[11], t[12] !== d || t[13] !== f ? (p = /* @__PURE__ */ B.jsxs(J, {
		flex: !0,
		horizontal: !0,
		align: "middle left",
		spacing: "8px",
		children: [d, f]
	}), t[12] = d, t[13] = f, t[14] = p) : p = t[14], p;
}
function an(e) {
	let t = R.c(20), n, r, i, a;
	t[0] === e ? (n = t[1], r = t[2], i = t[3]) : ({items: n, onValueChange: r, ...i} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i), t[4] !== n || t[5] !== r ? (a = (e, t) => {
		r?.(n.map((n) => n.id === e ? {
			...n,
			checkboxValue: t
		} : n));
	}, t[4] = n, t[5] = r, t[6] = a) : a = t[6];
	let o = a, s;
	t[7] !== n || t[8] !== r ? (s = (e, t) => {
		r?.(n.map((n) => n.id === e ? {
			...n,
			inputValue: t
		} : n));
	}, t[7] = n, t[8] = r, t[9] = s) : s = t[9];
	let c = s, l, u;
	if (t[10] !== o || t[11] !== c || t[12] !== n) {
		let e;
		t[14] !== o || t[15] !== c ? (e = (e) => {
			let { id: t, checkboxValue: n, inputValue: r } = e;
			return /* @__PURE__ */ B.jsx(rn, {
				id: t,
				checkboxValue: n,
				inputValue: r,
				onCheckboxValueChange: o,
				onInputValueChange: c
			}, t);
		}, t[14] = o, t[15] = c, t[16] = e) : e = t[16], l = n.map(e), t[10] = o, t[11] = c, t[12] = n, t[13] = l;
	} else l = t[13];
	return t[17] !== i || t[18] !== l ? (u = /* @__PURE__ */ B.jsx(J, {
		flex: !0,
		spacing: "4px",
		...i,
		children: l
	}), t[17] = i, t[18] = l, t[19] = u) : u = t[19], u;
}
// src/components/window/components/titlebar/Titlebar.tsx
function on(e) {
	let t = R.c(29), n, r, i, a, o, s;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4], o = t[5], s = t[6]) : ({children: n, onMoveBegin: i, onMoveUpdate: o, onMoveEnd: a, onCloseButtonClick: r, ...s} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a, t[5] = o, t[6] = s);
	let c = l(null), u;
	t[7] === i ? u = t[8] : (u = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId), c.current = {
			clientX: e.clientX,
			clientY: e.clientY
		}, i();
	}, t[7] = i, t[8] = u);
	let d = u, f;
	t[9] === o ? f = t[10] : (f = (e) => {
		c.current && o(e.clientX - c.current.clientX, e.clientY - c.current.clientY);
	}, t[9] = o, t[10] = f);
	let p = f, m;
	t[11] === a ? m = t[12] : (m = () => {
		c.current = null, a();
	}, t[11] = a, t[12] = m);
	let h = m, g;
	t[13] === r ? g = t[14] : (g = () => {
		r();
	}, t[13] = r, t[14] = g);
	let _ = g, v;
	t[15] === Symbol.for("react.memo_cache_sentinel") ? (v = {
		style: {
			padding: "6px 4px",
			color: "hsl(0, 0%, 25%)"
		},
		onPointerDown: cn,
		onPointerUp: sn
	}, t[15] = v) : v = t[15];
	let y = v, b, x, S, C, w;
	return t[16] === Symbol.for("react.memo_cache_sentinel") ? (b = {
		padding: "4px 4px 3px 4px",
		borderColor: "hsl(from var(--intuition-border-color) h s calc(l - 2))"
	}, t[16] = b) : b = t[16], t[17] === _ ? x = t[18] : (x = /* @__PURE__ */ B.jsx(Z, {
		hover: !0,
		rounded: !0,
		fillColor: "$border",
		icon: A,
		...y,
		onClick: _
	}), t[17] = _, t[18] = x), t[19] === n ? S = t[20] : (S = /* @__PURE__ */ B.jsx(Y, {
		flex: !0,
		light: !0,
		textAlign: "center",
		fontWeight: "700",
		children: n
	}), t[19] = n, t[20] = S), t[21] === Symbol.for("react.memo_cache_sentinel") ? (C = /* @__PURE__ */ B.jsx(J, { style: {
		width: 24,
		height: 24
	} }), t[21] = C) : C = t[21], t[22] !== d || t[23] !== p || t[24] !== h || t[25] !== s || t[26] !== x || t[27] !== S ? (w = /* @__PURE__ */ B.jsxs(J, {
		horizontal: !0,
		border: "bottom",
		fillColor: "$gutter",
		rounded: "top",
		align: "middle justify",
		spacing: "8px",
		style: b,
		onPointerDown: d,
		onPointerMove: p,
		onPointerUp: h,
		...s,
		children: [
			x,
			S,
			C
		]
	}), t[22] = d, t[23] = p, t[24] = h, t[25] = s, t[26] = x, t[27] = S, t[28] = w) : w = t[28], w;
}
function sn(e) {
	return e.stopPropagation();
}
function cn(e) {
	return e.stopPropagation();
}
var ln = {
	Frame: "zen_Frame_Uhrjy",
	topLeft: "zen_topLeft_M9ORD",
	topCenter: "zen_topCenter_9uvvM",
	topRight: "zen_topRight_LxrpW",
	centerRight: "zen_centerRight_neYLU",
	bottomRight: "zen_bottomRight_z5WXR",
	bottomCenter: "zen_bottomCenter_Ig7ut",
	bottomLeft: "zen_bottomLeft_Sv4TZ",
	middleLeft: "zen_middleLeft_xhGP2"
};
// src/components/window/components/frame/Frame.tsx
function un(e) {
	let t = R.c(34), n, r, i, a;
	t[0] === e ? (n = t[1], r = t[2], i = t[3], a = t[4]) : ({onResizeBegin: n, onResizeUpdate: i, onResizeEnd: r, ...a} = e, t[0] = e, t[1] = n, t[2] = r, t[3] = i, t[4] = a);
	let o = l(null), s;
	t[5] === n ? s = t[6] : (s = (e) => {
		e.currentTarget.setPointerCapture(e.pointerId), o.current = {
			x: e.clientX,
			y: e.clientY
		}, n();
	}, t[5] = n, t[6] = s);
	let c = s, u;
	t[7] === i ? u = t[8] : (u = (e) => {
		if (o.current) {
			let t = e.currentTarget.id.split("-"), n = t[1] === "left" ? e.clientX - o.current.x : 0, r = t[0] === "top" ? e.clientY - o.current.y : 0, a = t[1] === "center" ? 0 : e.clientX - o.current.x, s = t[0] === "middle" ? 0 : e.clientY - o.current.y;
			i(n, r, a * (t[1] === "left" ? -1 : 1), s * (t[0] === "top" ? -1 : 1));
		}
	}, t[7] = i, t[8] = u);
	let d = u, f;
	t[9] === r ? f = t[10] : (f = () => {
		o.current = null, r();
	}, t[9] = r, t[10] = f);
	let p = f, m;
	t[11] !== c || t[12] !== d || t[13] !== p ? (m = {
		onPointerDown: c,
		onPointerMove: d,
		onPointerUp: p
	}, t[11] = c, t[12] = d, t[13] = p, t[14] = m) : m = t[14];
	let h = m, g, _, v, y, b, x, S, C, w;
	return t[15] === h ? (g = t[16], _ = t[17], v = t[18], y = t[19], b = t[20], x = t[21], S = t[22], C = t[23]) : (y = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "top-left",
		className: ln.topLeft,
		...h
	}), b = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "top-center",
		className: ln.topCenter,
		...h
	}), x = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "top-right",
		className: ln.topRight,
		...h
	}), S = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "middle-right",
		className: ln.centerRight,
		...h
	}), C = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "bottom-right",
		className: ln.bottomRight,
		...h
	}), g = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "bottom-center",
		className: ln.bottomCenter,
		...h
	}), _ = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "bottom-left",
		className: ln.bottomLeft,
		...h
	}), v = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		id: "middle-left",
		className: ln.middleLeft,
		...h
	}), t[15] = h, t[16] = g, t[17] = _, t[18] = v, t[19] = y, t[20] = b, t[21] = x, t[22] = S, t[23] = C), t[24] !== a || t[25] !== g || t[26] !== _ || t[27] !== v || t[28] !== y || t[29] !== b || t[30] !== x || t[31] !== S || t[32] !== C ? (w = /* @__PURE__ */ B.jsxs(J, {
		className: ln.Frame,
		...a,
		children: [
			y,
			b,
			x,
			S,
			C,
			g,
			_,
			v
		]
	}), t[24] = a, t[25] = g, t[26] = _, t[27] = v, t[28] = y, t[29] = b, t[30] = x, t[31] = S, t[32] = C, t[33] = w) : w = t[33], w;
}
// src/components/window/Window.tsx
function dn(e) {
	let t = R.c(49), { id: n, title: r, position: i, size: a, minimumSize: s, order: u, children: d, onFocus: f, onInitialLayout: p, onDimensionsChange: m, onRequestClose: h } = e, g = l(null), _ = l(null), v;
	t[0] !== n || t[1] !== f ? (v = () => {
		f?.(n);
	}, t[0] = n, t[1] = f, t[2] = v) : v = t[2];
	let y = v, b;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (b = () => {
		_.current && (_.current.style.willChange = "left, top, width, height", g.current = _.current.getBoundingClientRect());
	}, t[3] = b) : b = t[3];
	let x = b, S;
	t[4] === Symbol.for("react.memo_cache_sentinel") ? (S = (e, t) => {
		if (_.current && g.current && _.current.parentElement) {
			let n = _.current.parentElement.offsetTop;
			_.current.style.left = `${g.current.left + e}px`, _.current.style.top = `${g.current.top + t - n}px`;
		}
	}, t[4] = S) : S = t[4];
	let C = S, w;
	t[5] !== s?.height || t[6] !== s?.width ? (w = (e, t, n, r) => {
		let i = n === void 0 ? 0 : n, a = r === void 0 ? 0 : r;
		if (_.current && g.current && _.current.parentElement) {
			let n = _.current.parentElement.offsetTop, r = g.current.width, o = g.current.height, c = g.current.width - (s?.width ?? 0) + g.current.left, l = g.current.height - (s?.height ?? 0) + g.current.top - n;
			_.current.style.left = `${Math.min(c, g.current.left + e)}px`, _.current.style.top = `${Math.min(l, g.current.top + t - n)}px`, _.current.style.width = `${Math.max(s?.width ?? 0, r + i)}px`, _.current.style.height = `${Math.max(s?.height ?? 0, o + a)}px`;
		}
	}, t[5] = s?.height, t[6] = s?.width, t[7] = w) : w = t[7];
	let T = w, E;
	t[8] !== n || t[9] !== m ? (E = () => {
		if (_.current && g.current && _.current.parentElement) {
			let e = _.current.getBoundingClientRect();
			_.current.style.willChange = "", m?.(n, {
				x: Math.ceil(e.left),
				y: Math.ceil(e.top) - _.current.parentElement.offsetTop
			}, {
				width: Math.ceil(e.width),
				height: Math.ceil(e.height)
			});
		}
	}, t[8] = n, t[9] = m, t[10] = E) : E = t[10];
	let D = E, O;
	t[11] !== n || t[12] !== h ? (O = () => {
		h?.(n);
	}, t[11] = n, t[12] = h, t[13] = O) : O = t[13];
	let k = O, A;
	t[14] !== n || t[15] !== p || t[16] !== a?.height || t[17] !== a?.width ? (A = () => {
		if (_.current) {
			let e = _.current.getBoundingClientRect();
			_.current.style.width = `${a?.width ?? Math.ceil(e.width)}px`, _.current.style.height = `${a?.height ?? Math.ceil(e.height)}px`;
			let t = _.current.getBoundingClientRect();
			p?.(n, {
				width: Math.ceil(a?.width ?? t.width),
				height: Math.ceil(a?.height ?? t.height)
			}, {
				width: Math.ceil(Math.min(a?.width ?? 1e400, e.width)),
				height: Math.ceil(Math.min(a?.height ?? 1e400, e.height))
			});
		}
	}, t[14] = n, t[15] = p, t[16] = a?.height, t[17] = a?.width, t[18] = A) : A = t[18];
	let j = o(A), M, N, P;
	t[19] === j ? M = t[20] : (M = () => {
		console.log("Window useLayoutEffect()"), j();
	}, t[19] = j, t[20] = M), t[21] === Symbol.for("react.memo_cache_sentinel") ? (N = [], t[21] = N) : N = t[21], c(M, N), t[22] !== a?.height || t[23] !== a?.width ? (P = () => {
		_.current && (_.current.style.width = `${a?.width}px`, _.current.style.height = `${a?.height}px`);
	}, t[22] = a?.height, t[23] = a?.width, t[24] = P) : P = t[24];
	let F = a?.width, I = a?.height, L;
	t[25] !== F || t[26] !== I ? (L = [F, I], t[25] = F, t[26] = I, t[27] = L) : L = t[27], c(P, L);
	let z = i?.x, V = i?.y, H;
	t[28] !== u || t[29] !== z || t[30] !== V ? (H = {
		left: z,
		top: V,
		zIndex: u,
		minHeight: 32
	}, t[28] = u, t[29] = z, t[30] = V, t[31] = H) : H = t[31];
	let U = H, W, G, K, ee, q, te;
	return t[32] !== D || t[33] !== T ? (W = /* @__PURE__ */ B.jsx(un, {
		absolute: !0,
		onResizeBegin: x,
		onResizeUpdate: T,
		onResizeEnd: D
	}), t[32] = D, t[33] = T, t[34] = W) : W = t[34], t[35] !== k || t[36] !== D || t[37] !== r ? (G = /* @__PURE__ */ B.jsx(on, {
		onMoveBegin: x,
		onMoveUpdate: C,
		onMoveEnd: D,
		onCloseButtonClick: k,
		children: r
	}), t[35] = k, t[36] = D, t[37] = r, t[38] = G) : G = t[38], t[39] === Symbol.for("react.memo_cache_sentinel") ? (K = {
		zIndex: 0,
		minHeight: 0
	}, t[39] = K) : K = t[39], t[40] === Symbol.for("react.memo_cache_sentinel") ? (ee = {
		zIndex: -1,
		overflow: "clip",
		minHeight: 0
	}, t[40] = ee) : ee = t[40], t[41] === d ? q = t[42] : (q = /* @__PURE__ */ B.jsx(J, {
		flex: !0,
		id: "window",
		style: K,
		children: /* @__PURE__ */ B.jsx(J, {
			flex: !0,
			rounded: "bottom",
			style: ee,
			children: d
		})
	}), t[41] = d, t[42] = q), t[43] !== y || t[44] !== W || t[45] !== G || t[46] !== q || t[47] !== U ? (te = /* @__PURE__ */ B.jsxs(J, {
		absolute: !0,
		rounded: !0,
		id: "window",
		shadow: "heavy",
		fillColor: "$content",
		ref: _,
		style: U,
		onPointerDown: y,
		children: [
			W,
			G,
			q
		]
	}), t[43] = y, t[44] = W, t[45] = G, t[46] = q, t[47] = U, t[48] = te) : te = t[48], te;
}
// src/components/desktop/clients/about/About.tsx
var er = { color: "var(--intuition-primary-color)" }, 
// src/components/desktop/clients/styleguide/Styleguide.tsx
tr = lt.Field.withComponent(dt), nr = [
	/* @__PURE__ */ B.jsx(Q.Label, { label: "Menu Label" }),
	/* @__PURE__ */ B.jsx(Q.Item, {
		value: "1",
		icon: w,
		title: "Menu Item 1",
		onClick: () => {
			console.log("Menu Item 1");
		}
	}),
	/* @__PURE__ */ B.jsx(Q.Item, {
		value: 2,
		icon: w,
		title: "Longer Menu Item 2"
	}),
	/* @__PURE__ */ B.jsx(Q.Divider, {}),
	/* @__PURE__ */ B.jsx(Q.Label, { label: "Menu Label" }),
	/* @__PURE__ */ B.jsx(Q.Item, {
		icon: w,
		title: "Menu Item with no Value"
	})
], rr = [
	"Options",
	{
		value: 1,
		icon: w,
		label: "Option One"
	},
	{
		value: 2,
		icon: w,
		label: "Option Two"
	},
	{
		value: 3,
		icon: w,
		label: "Option Three"
	},
	null,
	[
		"More Options",
		{
			value: 4,
			icon: w,
			label: "Option Four"
		},
		{
			value: 5,
			icon: w,
			label: "Option Five"
		},
		{
			value: 6,
			icon: w,
			label: "Option Six"
		}
	]
];
function ir(e, t) {
	console.log(e, t);
}
function ar(e) {
	console.log(e);
}
function or(e) {
	return !e;
}
// src/components/desktop/clients/fountain/Fountain.tsx
function sr(e = {
	position: {
		x: 0,
		y: 0
	},
	velocity: {
		x: 0,
		y: 0
	},
	timeToLive: 0
}) {
	return e.position.x = 0, e.position.y = 0, e.velocity.x = (Math.random() - .5) / 30, e.velocity.y = (Math.random() + .5) / 10, e.timeToLive = Math.round(Math.random() * 3e3), e;
}
var cr = Array.from({ length: 100 }, () => sr()), 
// src/components/desktop/clients/eyes/Eyes.tsx
lr = (e) => {
	let t = R.c(29), n;
	t[0] === e ? n = t[1] : ({...n} = e, t[0] = e, t[1] = n);
	let r = l(null), [i, o] = u(0), [s, c] = u(0), [d, f] = u(0), [p, m] = u(0), h;
	t[2] === Symbol.for("react.memo_cache_sentinel") ? (h = (e) => {
		if (r.current) {
			let t = r.current.getBoundingClientRect(), n = Math.atan2(e.clientY - t.top - t.height * .5, e.clientX - t.left - t.width * .25), i = Math.sqrt((e.clientX - t.left - t.width * .25) ** 2 + (e.clientY - t.top - t.height * .5) ** 2) / 2.5;
			o(n - Math.PI / 2), c(i);
			let a = Math.atan2(e.clientY - t.top - t.height * .5, e.clientX - t.left - t.width * .75), s = Math.sqrt((e.clientX - t.left - t.width * .75) ** 2 + (e.clientY - t.top - t.height * .5) ** 2) / 2.5;
			f(a - Math.PI / 2), m(s);
		}
	}, t[2] = h) : h = t[2];
	let g = h, _, v, y;
	t[3] === Symbol.for("react.memo_cache_sentinel") ? (_ = () => (document.addEventListener("pointermove", g), () => {
		document.removeEventListener("pointermove", g);
	}), v = [], t[3] = _, t[4] = v) : (_ = t[3], v = t[4]), a(_, v), t[5] === i ? y = t[6] : (y = Math.sin(i), t[5] = i, t[6] = y);
	let b = -y * Math.min(s, 10), x = Math.cos(i) * Math.min(s, 10), S;
	t[7] !== b || t[8] !== x ? (S = {
		x: b,
		y: x
	}, t[7] = b, t[8] = x, t[9] = S) : S = t[9];
	let C = S, w;
	t[10] === d ? w = t[11] : (w = Math.sin(d), t[10] = d, t[11] = w);
	let T = -w * Math.min(p, 10), E = Math.cos(d) * Math.min(p, 10), D;
	t[12] !== E || t[13] !== T ? (D = {
		x: T,
		y: E
	}, t[12] = E, t[13] = T, t[14] = D) : D = t[14];
	let O = D, k, A;
	t[15] === Symbol.for("react.memo_cache_sentinel") ? (k = /* @__PURE__ */ B.jsx("circle", {
		cx: 25,
		cy: 25,
		r: 20,
		fill: "transparent",
		stroke: "#343a40",
		strokeWidth: 2
	}), A = /* @__PURE__ */ B.jsx("circle", {
		cx: 75,
		cy: 25,
		r: 20,
		fill: "transparent",
		stroke: "#343a40",
		strokeWidth: 2
	}), t[15] = k, t[16] = A) : (k = t[15], A = t[16]);
	let j = C.x + 25, M = C.y + 25, N;
	t[17] !== j || t[18] !== M ? (N = /* @__PURE__ */ B.jsx("circle", {
		cx: j,
		cy: M,
		r: 5,
		fill: "#343a40"
	}), t[17] = j, t[18] = M, t[19] = N) : N = t[19];
	let P = O.x + 75, F = O.y + 25, I, L, z;
	return t[20] !== P || t[21] !== F ? (I = /* @__PURE__ */ B.jsx("circle", {
		cx: P,
		cy: F,
		r: 5,
		fill: "#343a40"
	}), t[20] = P, t[21] = F, t[22] = I) : I = t[22], t[23] !== N || t[24] !== I ? (L = /* @__PURE__ */ B.jsxs(J, {
		as: "svg",
		flex: !0,
		viewBox: "0 0 100 50",
		children: [
			k,
			A,
			N,
			I
		]
	}), t[23] = N, t[24] = I, t[25] = L) : L = t[25], t[26] !== n || t[27] !== L ? (z = /* @__PURE__ */ B.jsx(J, {
		flex: !0,
		as: "svg",
		ref: r,
		fillColor: "$content",
		...n,
		children: L
	}), t[26] = n, t[27] = L, t[28] = z) : z = t[28], z;
}, 
// src/components/desktop/clients/calculator/Calculator.tsx
ur = { "+": (e, t) => e + t }, 
// src/components/desktop/clients/clock/Clock.tsx
dr = (e) => {
	let t = ((e.getHours() + e.getMinutes() / 60) * 30 + 180) * (Math.PI / 180), n = ((e.getMinutes() + e.getSeconds() / 60) * 6 + 180) * (Math.PI / 180), r = (e.getSeconds() * 6 + 180) * (Math.PI / 180);
	return {
		hour: {
			x: Math.cos(t) * 0 - Math.sin(t) * 85,
			y: Math.cos(t) * 85 + Math.sin(t) * 0
		},
		minute: {
			x: Math.cos(n) * 0 - Math.sin(n) * 85,
			y: Math.cos(n) * 85 + Math.sin(n) * 0
		},
		second: {
			x: Math.cos(r) * 0 - Math.sin(r) * 85,
			y: Math.cos(r) * 85 + Math.sin(r) * 0
		}
	};
}, ei = ({ ...e }) => {
	let [t, n] = u(() => /* @__PURE__ */ new Date()), r = l(0);
	a(() => {
		let e = () => {
			let t = /* @__PURE__ */ new Date();
			n(t), r.current = window.setTimeout(() => {
				e();
			}, 1e3 - t.getMilliseconds());
		};
		return e(), () => {
			clearTimeout(r.current);
		};
	}, []);
	let i = dr(t);
	return /* @__PURE__ */ B.jsxs(J, {
		as: "svg",
		viewBox: "0 0 200 200",
		flex: !0,
		...e,
		children: [
			Array.from({ length: 12 }, (e, t, n = (t * 30 + 180) * (Math.PI / 180)) => /* @__PURE__ */ B.jsx("line", {
				x1: (Math.cos(n) * 0 - Math.sin(n) * 85) / 1.075 + 100,
				y1: (Math.cos(n) * 85 + Math.sin(n) * 0) / 1.075 + 100,
				x2: Math.cos(n) * 0 - Math.sin(n) * 85 + 100,
				y2: Math.cos(n) * 85 + Math.sin(n) * 0 + 100,
				stroke: "#343a40",
				strokeWidth: 2
			}, t)),
			/* @__PURE__ */ B.jsx("line", {
				x1: -(i.hour.x / 5) + 100,
				y1: -(i.hour.y / 5) + 100,
				x2: i.hour.x / 1.5 + 100,
				y2: i.hour.y / 1.5 + 100,
				stroke: "#343a40",
				strokeWidth: 7,
				style: { filter: "drop-shadow(0 0 1px hsla(0, 0%, 0%, 0.1))" }
			}),
			/* @__PURE__ */ B.jsx("line", {
				x1: -(i.minute.x / 5) + 100,
				y1: -(i.minute.y / 5) + 100,
				x2: i.minute.x + 100,
				y2: i.minute.y + 100,
				stroke: "#343a40",
				strokeWidth: 5,
				style: { filter: "drop-shadow(0 0 2px hsla(0, 0%, 0%, 0.1))" }
			}),
			/* @__PURE__ */ B.jsx("line", {
				x1: -(i.second.x / 5) + 100,
				y1: -(i.second.y / 5) + 100,
				x2: i.second.x + 100,
				y2: i.second.y + 100,
				stroke: "#adb5bd",
				strokeWidth: 1,
				style: { filter: "drop-shadow(0 0 3px hsla(0, 0%, 0%, 0.1))" }
			}),
			/* @__PURE__ */ B.jsx("circle", {
				cx: "100",
				cy: "100",
				r: "2",
				fill: "white"
			})
		]
	});
}, 
// src/components/desktop/clients/calendar/Calendar.tsx
ti = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
], 
// src/components/desktop/clients.tsx
$ = {
	about: {
		icon: v,
		title: "About Desktop",
		client: /* @__PURE__ */ B.jsx(function() {
			let e = R.c(3), t, n, r;
			return e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ B.jsxs(J, {
				spacing: "12px",
				align: "middle center",
				children: [/* @__PURE__ */ B.jsx(Y, {
					selectable: !0,
					fontSize: "24px",
					children: "React Desktop"
				}), /* @__PURE__ */ B.jsx(Y, {
					selectable: !0,
					light: !0,
					fontSize: "12px",
					children: "2022 – 2026 Mike Austin"
				})]
			}), e[0] = t) : t = e[0], e[1] === Symbol.for("react.memo_cache_sentinel") ? (n = /* @__PURE__ */ B.jsxs(Y, {
				selectable: !0,
				textAlign: "center",
				children: [
					"A React-based desktop environment, component library,",
					/* @__PURE__ */ B.jsx("br", {}),
					"and integrated programming language"
				]
			}), e[1] = n) : n = e[1], e[2] === Symbol.for("react.memo_cache_sentinel") ? (r = /* @__PURE__ */ B.jsxs(J, {
				flex: !0,
				padding: "16px",
				spacing: "24px",
				align: "middle center",
				fillColor: "$panel",
				children: [
					t,
					n,
					/* @__PURE__ */ B.jsxs(J, {
						wrap: !0,
						horizontal: !0,
						spacing: "12px",
						children: [
							/* @__PURE__ */ B.jsx(Y, {
								as: "a",
								href: "https://react.dev",
								target: "_blank",
								textColor: "$primary",
								style: er,
								children: "react"
							}),
							/* @__PURE__ */ B.jsx(Y, {
								as: "a",
								href: "https://github.com/GEMTASK/intuition",
								target: "_blank",
								textColor: "$primary",
								style: er,
								children: "lucide-react"
							}),
							/* @__PURE__ */ B.jsx(Y, {
								as: "a",
								href: "https://github.com/GEMTASK/intuition",
								target: "_blank",
								textColor: "$primary",
								style: er,
								children: "intuition"
							}),
							/* @__PURE__ */ B.jsx(Y, {
								as: "a",
								href: "https://github.com/GEMTASK/intuition",
								target: "_blank",
								textColor: "$primary",
								style: er,
								children: "kopi-language"
							})
						]
					})
				]
			}), e[2] = r) : r = e[2], r;
		}, {}),
		minimumSize: {
			width: 500,
			height: 255
		}
	},
	styleguide: {
		icon: E,
		title: "Styleguide",
		client: /* @__PURE__ */ B.jsx(function() {
			let e = R.c(40), [t, n] = u(1), [r, i] = u(!1), a;
			e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = { username: "john.smith" }, e[0] = a) : a = e[0];
			let [o] = u(a), [s, c] = u(!1), l;
			e[1] === Symbol.for("react.memo_cache_sentinel") ? (l = [{
				id: "0",
				checkboxValue: !0,
				inputValue: "Checklist item"
			}, {
				id: "1",
				checkboxValue: !0,
				inputValue: "Another checklist item"
			}], e[1] = l) : l = e[1];
			let [d, f] = u(l), p = ar, m;
			e[2] === Symbol.for("react.memo_cache_sentinel") ? (m = (e) => {
				typeof e == "number" && n(e);
			}, e[2] = m) : m = e[2];
			let h = m, g;
			e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = (e) => {
				i(e);
			}, e[3] = g) : g = e[3];
			let v = g, y = ir, b;
			e[4] === Symbol.for("react.memo_cache_sentinel") ? (b = (e) => {
				f(e);
			}, e[4] = b) : b = e[4];
			let x = b, S;
			e[5] === Symbol.for("react.memo_cache_sentinel") ? (S = [/* @__PURE__ */ B.jsx(Z, {
				primary: !0,
				pill: !0,
				children: "Press Me"
			})], e[5] = S) : S = e[5];
			let C = S, T, E, D, O, k, A, j, M, N, P, F, I, L, z, H, U, W, G, K, ee, q, te;
			return e[6] === Symbol.for("react.memo_cache_sentinel") ? (T = /* @__PURE__ */ B.jsx(J, {
				flex: !0,
				fillColor: "$panel",
				style: { height: 32 }
			}), e[6] = T) : T = e[6], e[7] === Symbol.for("react.memo_cache_sentinel") ? (E = /* @__PURE__ */ B.jsx(J, {
				flex: !0,
				fillColor: "$gutter",
				style: { height: 32 }
			}), e[7] = E) : E = e[7], e[8] === Symbol.for("react.memo_cache_sentinel") ? (D = /* @__PURE__ */ B.jsx(J, {
				flex: !0,
				fillColor: "$icon",
				style: { height: 32 }
			}), e[8] = D) : D = e[8], e[9] === Symbol.for("react.memo_cache_sentinel") ? (O = /* @__PURE__ */ B.jsxs(J, {
				horizontal: !0,
				border: "bottom",
				children: [
					T,
					E,
					D,
					/* @__PURE__ */ B.jsx(J, {
						flex: !0,
						fillColor: "$border",
						style: { height: 32 }
					})
				]
			}), e[9] = O) : O = e[9], e[10] === Symbol.for("react.memo_cache_sentinel") ? (k = /* @__PURE__ */ B.jsxs(J, {
				horizontal: !0,
				border: "bottom",
				fillColor: "$panel",
				padding: "16px",
				spacing: "16px",
				children: [
					/* @__PURE__ */ B.jsx(Y, {
						flex: !0,
						as: "a",
						href: "/",
						children: "Hello"
					}),
					/* @__PURE__ */ B.jsx(V, {}),
					/* @__PURE__ */ B.jsx(Y, {
						flex: !0,
						as: "a",
						href: "/",
						children: "Hello"
					})
				]
			}), e[10] = k) : k = e[10], e[11] === Symbol.for("react.memo_cache_sentinel") ? (A = /* @__PURE__ */ B.jsx(J, { children: /* @__PURE__ */ B.jsx(Z, {
				pill: !0,
				onClick: () => c(!0),
				children: "Open Modal"
			}) }), e[11] = A) : A = e[11], e[12] === Symbol.for("react.memo_cache_sentinel") ? (j = /* @__PURE__ */ B.jsx(Q, {
				items: nr,
				onItemSelect: p,
				children: /* @__PURE__ */ B.jsxs(J, {
					border: "bottom",
					padding: "16px",
					spacing: "8px",
					fillColor: "$panel",
					tooltip: "Some tooltip text",
					children: [/* @__PURE__ */ B.jsx(Y, {
						style: { fontWeight: 500 },
						children: "Header Title"
					}), /* @__PURE__ */ B.jsx(Y, {
						light: !0,
						fontSize: "12px",
						children: "Hello"
					})]
				})
			}), e[12] = j) : j = e[12], e[13] === t ? M = e[14] : (M = /* @__PURE__ */ B.jsx(tn, {
				value: t,
				options: rr,
				onValueChange: h
			}), e[13] = t, e[14] = M), e[15] === Symbol.for("react.memo_cache_sentinel") ? (N = /* @__PURE__ */ B.jsx(Q, {
				items: nr,
				onItemSelect: p,
				children: /* @__PURE__ */ B.jsx(Z, {
					pill: !0,
					tooltip: "Some tooltip text",
					rightIcon: _,
					children: "Press Me"
				})
			}), e[15] = N) : N = e[15], e[16] === M ? P = e[17] : (P = /* @__PURE__ */ B.jsxs(J, {
				horizontal: !0,
				align: "middle justify",
				children: [M, N]
			}), e[16] = M, e[17] = P), e[18] === Symbol.for("react.memo_cache_sentinel") ? (F = { zIndex: 1e3 }, e[18] = F) : F = e[18], e[19] === r ? I = e[20] : (I = /* @__PURE__ */ B.jsxs(J, {
				horizontal: !0,
				spacing: "16px",
				style: F,
				children: [/* @__PURE__ */ B.jsx(en, {
					label: "Do you agree?",
					value: r,
					onValueChange: v
				}), /* @__PURE__ */ B.jsx(en, {
					label: "I do not agree",
					value: r,
					onValueChange: v
				})]
			}), e[19] = r, e[20] = I), e[21] === Symbol.for("react.memo_cache_sentinel") ? (L = /* @__PURE__ */ B.jsx(tr, {
				name: "username",
				label: "Input Label"
			}), z = /* @__PURE__ */ B.jsx(tr, {
				name: "password",
				label: "Input Label"
			}), e[21] = L, e[22] = z) : (L = e[21], z = e[22]), e[23] === o ? H = e[24] : (H = /* @__PURE__ */ B.jsxs(lt, {
				fields: o,
				spacing: "16px",
				onFieldChange: y,
				children: [L, z]
			}), e[23] = o, e[24] = H), e[25] === d ? U = e[26] : (U = /* @__PURE__ */ B.jsx(J, { children: /* @__PURE__ */ B.jsx(an, {
				items: d,
				onValueChange: x
			}) }), e[25] = d, e[26] = U), e[27] === Symbol.for("react.memo_cache_sentinel") ? (W = /* @__PURE__ */ B.jsxs(J, {
				selectable: !0,
				dividers: !0,
				border: "top bottom",
				children: [
					/* @__PURE__ */ B.jsx(Y, {
						fontSize: "32px",
						children: "32px"
					}),
					/* @__PURE__ */ B.jsx(Y, {
						fontSize: "24px",
						children: "24px"
					}),
					/* @__PURE__ */ B.jsx(Y, {
						fontSize: "18px",
						children: "18px"
					}),
					/* @__PURE__ */ B.jsx(Y, { children: "14px" }),
					/* @__PURE__ */ B.jsx(Y, {
						fontSize: "12px",
						children: "12px"
					}),
					/* @__PURE__ */ B.jsx(Y, {
						fontSize: "11px",
						children: "11px"
					})
				]
			}), e[27] = W) : W = e[27], e[28] === Symbol.for("react.memo_cache_sentinel") ? (G = /* @__PURE__ */ B.jsxs(et, { children: [/* @__PURE__ */ B.jsx(Y, {
				padding: "12px 16px",
				children: "Foo"
			}, "a"), /* @__PURE__ */ B.jsx(Y, {
				padding: "12px 16px",
				children: "Bar"
			}, "b")] }), e[28] = G) : G = e[28], e[29] !== P || e[30] !== I || e[31] !== H || e[32] !== U ? (K = /* @__PURE__ */ B.jsxs(J, {
				flex: !0,
				padding: "16px",
				spacing: "16px",
				children: [
					A,
					j,
					P,
					I,
					H,
					U,
					W,
					G
				]
			}), e[29] = P, e[30] = I, e[31] = H, e[32] = U, e[33] = K) : K = e[33], e[34] === Symbol.for("react.memo_cache_sentinel") ? (ee = /* @__PURE__ */ B.jsxs(J, {
				horizontal: !0,
				align: "middle center",
				padding: "16px",
				spacing: "16px",
				children: [/* @__PURE__ */ B.jsx(Z, {
					pill: !0,
					icon: w,
					children: "Press Me"
				}), /* @__PURE__ */ B.jsx(Z, {
					primary: !0,
					pill: !0,
					icon: w,
					children: "Press Me"
				})]
			}), e[34] = ee) : ee = e[34], e[35] === s ? q = e[36] : (q = s && /* @__PURE__ */ B.jsx(ot, {
				title: "Modal Title",
				actions: C,
				style: { maxWidth: 600 },
				onRequestClose: () => c(!1),
				children: /* @__PURE__ */ B.jsx(Y, {
					selectable: !0,
					padding: "24px",
					children: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
				})
			}), e[35] = s, e[36] = q), e[37] !== K || e[38] !== q ? (te = /* @__PURE__ */ B.jsxs(J, {
				flex: !0,
				children: [
					O,
					k,
					K,
					ee,
					q
				]
			}), e[37] = K, e[38] = q, e[39] = te) : te = e[39], te;
		}, {})
	},
	browser: {
		icon: x,
		title: "Browser",
		client: /* @__PURE__ */ B.jsx(
			// src/components/desktop/clients/browser/Browser.tsx
			function(e) {
				let t = R.c(25), { args: n } = e, [r, i] = u(n?.url ?? "https://react.dev"), [a, o] = u(!1), s;
				t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = (e) => {
					e.key === "Enter" && (e.preventDefault(), i(e.target.value));
				}, t[0] = s) : s = t[0];
				let c = s, l, d;
				t[1] === a ? l = t[2] : (l = a && /* @__PURE__ */ B.jsxs(J, {
					border: "right",
					style: { width: 256 },
					children: [/* @__PURE__ */ B.jsxs(J, {
						horizontal: !0,
						padding: "8px",
						border: "bottom",
						align: "middle justify",
						fillColor: "$panel",
						children: [
							/* @__PURE__ */ B.jsx(Z, {
								hover: !0,
								rounded: !0,
								icon: T,
								style: {
									minHeight: 32,
									padding: "8px 10px"
								}
							}),
							/* @__PURE__ */ B.jsxs(J, {
								horizontal: !0,
								fillColor: "$panel",
								children: [
									/* @__PURE__ */ B.jsx(Z, {
										hover: !0,
										rounded: !0,
										icon: h,
										style: {
											minHeight: 32,
											padding: "8px 10px"
										}
									}),
									/* @__PURE__ */ B.jsx(Z, {
										active: !0,
										rounded: !0,
										icon: f,
										style: {
											minHeight: 32,
											padding: "8px 10px"
										}
									}),
									/* @__PURE__ */ B.jsx(Z, {
										hover: !0,
										rounded: !0,
										icon: C,
										style: {
											minHeight: 32,
											padding: "8px 10px"
										}
									})
								]
							}),
							/* @__PURE__ */ B.jsx(Z, {
								hover: !0,
								rounded: !0,
								icon: k,
								style: {
									minHeight: 32,
									padding: "8px 10px"
								}
							})
						]
					}), /* @__PURE__ */ B.jsx(J, {
						padding: "8px 0px",
						children: /* @__PURE__ */ B.jsx(Q.Item, {
							icon: f,
							title: "React | Web and Native UI"
						})
					})]
				}), t[1] = a, t[2] = l), t[3] === Symbol.for("react.memo_cache_sentinel") ? (d = { paddingRight: 16 }, t[3] = d) : d = t[3];
				let p = a ? D : O, m, g, _, v, y, b, x, S, E, A;
				return t[4] === Symbol.for("react.memo_cache_sentinel") ? (m = { minHeight: 32 }, g = () => o(or), t[4] = m, t[5] = g) : (m = t[4], g = t[5]), t[6] !== a || t[7] !== p ? (_ = /* @__PURE__ */ B.jsx(Z, {
					hover: !0,
					rounded: !0,
					active: a,
					icon: p,
					style: m,
					onClick: g
				}), t[6] = a, t[7] = p, t[8] = _) : _ = t[8], t[9] === Symbol.for("react.memo_cache_sentinel") ? (v = /* @__PURE__ */ B.jsx(Z, {
					hover: !0,
					rounded: !0,
					icon: w,
					style: { minHeight: 32 }
				}), t[9] = v) : v = t[9], t[10] === _ ? y = t[11] : (y = /* @__PURE__ */ B.jsxs(J, {
					horizontal: !0,
					children: [_, v]
				}), t[10] = _, t[11] = y), t[12] === r ? b = t[13] : (b = /* @__PURE__ */ B.jsx(dt, {
					flex: !0,
					border: !0,
					rounded: !0,
					value: r,
					fillColor: "$content",
					onKeyDown: c
				}), t[12] = r, t[13] = b), t[14] !== b || t[15] !== y ? (x = /* @__PURE__ */ B.jsxs(J, {
					horizontal: !0,
					border: "bottom",
					padding: "8px",
					spacing: "8px",
					align: "middle left",
					fillColor: "$panel",
					style: d,
					children: [y, b]
				}), t[14] = b, t[15] = y, t[16] = x) : x = t[16], t[17] === r ? S = t[18] : (S = /* @__PURE__ */ B.jsx(J, {
					flex: !0,
					as: "iframe",
					src: r
				}), t[17] = r, t[18] = S), t[19] !== x || t[20] !== S ? (E = /* @__PURE__ */ B.jsxs(J, {
					flex: !0,
					children: [x, S]
				}), t[19] = x, t[20] = S, t[21] = E) : E = t[21], t[22] !== E || t[23] !== l ? (A = /* @__PURE__ */ B.jsxs(J, {
					flex: !0,
					horizontal: !0,
					children: [l, E]
				}), t[22] = E, t[23] = l, t[24] = A) : A = t[24], A;
			},
			{}
		),
		size: {
			width: 1500,
			height: 1100
		}
	},
	fountain: {
		icon: S,
		title: "Fountain",
		client: /* @__PURE__ */ B.jsx(function() {
			let e = R.c(4), t;
			e[0] === Symbol.for("react.memo_cache_sentinel") ? (t = /* @__PURE__ */ new Map(), e[0] = t) : t = e[0];
			let n = l(t), r, i, o;
			return e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = () => {
				let e = 0, t = (r) => {
					e === 0 && (e = r);
					let i = r - e;
					cr.map((e, t) => {
						e.position.x = e.position.x + e.velocity.x * i, e.position.y = e.position.y + e.velocity.y * i, e.velocity.y = e.velocity.y - 1e-4 * i, e.timeToLive -= i, e.timeToLive <= 0 && sr(e);
						let r = n.current.get(t);
						r && (r.style.translate = `${e.position.x + 50}px ${133 - e.position.y}px`, r.style.opacity = `${e.timeToLive / 3e3}`);
					}), e = r, requestAnimationFrame(t);
				};
				requestAnimationFrame(t);
			}, i = [], e[1] = r, e[2] = i) : (r = e[1], i = e[2]), a(r, i), e[3] === Symbol.for("react.memo_cache_sentinel") ? (o = /* @__PURE__ */ B.jsx(J, {
				flex: !0,
				as: "svg",
				viewBox: "0 0 100 133",
				children: cr.map((e, t) => /* @__PURE__ */ B.jsx("circle", {
					ref: (e) => void n.current.set(t, e),
					r: "1"
				}))
			}), e[3] = o) : o = e[3], o;
		}, {}),
		size: {
			width: 300,
			height: 432
		}
	},
	eyes: {
		icon: b,
		title: "Eyes",
		client: /* @__PURE__ */ B.jsx(lr, {}),
		size: {
			width: 255,
			height: 165
		}
	},
	calculator: {
		icon: t,
		title: "Calculator",
		client: /* @__PURE__ */ B.jsx(function() {
			let e = R.c(60), [t, n] = u(0), r;
			e[0] === t ? r = e[1] : (r = t.toString(), e[0] = t, e[1] = r);
			let [i, a] = u(r), [o, s] = u(!0), [c, l] = u("+"), d;
			e[2] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
				n(0), a("0"), s(!0);
			}, e[2] = d) : d = e[2];
			let f = d, p;
			e[3] !== o || e[4] !== i ? (p = (e) => {
				let { currentTarget: t } = e;
				(t.value !== "0" || i !== "0") && (o ? (a(t.value), s(!1)) : a((e) => e + t.value));
			}, e[3] = o, e[4] = i, e[5] = p) : p = e[5];
			let m = p, h;
			e[6] !== o || e[7] !== i || e[8] !== c || e[9] !== t ? (h = (e) => {
				let r, u = i;
				if (!o) {
					let e = Number(i);
					r = ur[c](t, e), u = r.toString(), a(u);
				}
				e.currentTarget.value === "+" && l(e.currentTarget.value), n(Number(u)), s(!0);
			}, e[6] = o, e[7] = i, e[8] = c, e[9] = t, e[10] = h) : h = e[10];
			let g = h, _;
			e[11] !== o || e[12] !== i || e[13] !== c || e[14] !== t ? (_ = () => {
				if (!o) {
					let e = Number(i), r = ur[c](t, e);
					n(0), a(r.toString()), s(!0);
				}
			}, e[11] = o, e[12] = i, e[13] = c, e[14] = t, e[15] = _) : _ = e[15];
			let v = _, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, z, V, H, U, W;
			return e[16] === i ? y = e[17] : (y = /* @__PURE__ */ B.jsx(Y, {
				border: "bottom",
				fontSize: "32px",
				textAlign: "right",
				padding: "16px",
				children: i
			}), e[16] = i, e[17] = y), e[18] === Symbol.for("react.memo_cache_sentinel") ? (x = {
				display: "grid",
				gridTemplateColumns: "repeat(4, 1fr)"
			}, S = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				onClick: f,
				children: "C"
			}), C = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				children: "÷"
			}), w = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				children: "×"
			}), b = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				children: "−"
			}), e[18] = b, e[19] = x, e[20] = S, e[21] = C, e[22] = w) : (b = e[18], x = e[19], S = e[20], C = e[21], w = e[22]), e[23] === m ? (T = e[24], E = e[25], D = e[26]) : (T = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 7,
				onClick: m,
				children: "7"
			}), E = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 8,
				onClick: m,
				children: "8"
			}), D = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 9,
				onClick: m,
				children: "9"
			}), e[23] = m, e[24] = T, e[25] = E, e[26] = D), e[27] === Symbol.for("react.memo_cache_sentinel") ? (O = {
				gridColumnStart: 4,
				gridRow: "2 / 4"
			}, e[27] = O) : O = e[27], e[28] === g ? k = e[29] : (k = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				style: O,
				onClick: g,
				children: "+"
			}), e[28] = g, e[29] = k), e[30] === m ? (A = e[31], j = e[32], M = e[33], N = e[34], P = e[35], F = e[36]) : (A = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 4,
				onClick: m,
				children: "4"
			}), j = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 5,
				onClick: m,
				children: "5"
			}), M = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 6,
				onClick: m,
				children: "6"
			}), N = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 1,
				onClick: m,
				children: "1"
			}), P = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 2,
				onClick: m,
				children: "2"
			}), F = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 3,
				onClick: m,
				children: "3"
			}), e[30] = m, e[31] = A, e[32] = j, e[33] = M, e[34] = N, e[35] = P, e[36] = F), e[37] === Symbol.for("react.memo_cache_sentinel") ? (I = {
				gridColumnStart: 4,
				gridRow: "4 / 6"
			}, e[37] = I) : I = e[37], e[38] === v ? L = e[39] : (L = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				style: I,
				onClick: v,
				children: "="
			}), e[38] = v, e[39] = L), e[40] === Symbol.for("react.memo_cache_sentinel") ? (z = { gridColumn: "1 / 3" }, e[40] = z) : z = e[40], e[41] === m ? V = e[42] : (V = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				value: 0,
				style: z,
				onClick: m,
				children: "0"
			}), e[41] = m, e[42] = V), e[43] === Symbol.for("react.memo_cache_sentinel") ? (H = /* @__PURE__ */ B.jsx(Z, {
				rounded: !0,
				children: "."
			}), e[43] = H) : H = e[43], e[44] !== T || e[45] !== E || e[46] !== D || e[47] !== k || e[48] !== A || e[49] !== j || e[50] !== M || e[51] !== N || e[52] !== P || e[53] !== F || e[54] !== L || e[55] !== V ? (U = /* @__PURE__ */ B.jsxs(J, {
				flex: !0,
				fillColor: "$panel",
				padding: "8px",
				spacing: "8px",
				style: x,
				children: [
					S,
					C,
					w,
					b,
					T,
					E,
					D,
					k,
					A,
					j,
					M,
					N,
					P,
					F,
					L,
					V,
					H
				]
			}), e[44] = T, e[45] = E, e[46] = D, e[47] = k, e[48] = A, e[49] = j, e[50] = M, e[51] = N, e[52] = P, e[53] = F, e[54] = L, e[55] = V, e[56] = U) : U = e[56], e[57] !== U || e[58] !== y ? (W = /* @__PURE__ */ B.jsxs(J, {
				flex: !0,
				children: [y, U]
			}), e[57] = U, e[58] = y, e[59] = W) : W = e[59], W;
		}, {}),
		size: {
			width: 255,
			height: 330
		}
	},
	clock: {
		icon: r,
		title: "Clock",
		client: /* @__PURE__ */ B.jsx(ei, {}),
		size: {
			width: 300,
			height: 330
		}
	},
	calendar: {
		icon: n,
		title: "Calendar",
		size: {
			width: 360,
			height: 330
		},
		client: /* @__PURE__ */ B.jsx(() => {
			let [e, t] = u(/* @__PURE__ */ new Date()), n = new Date(e.getFullYear(), e.getMonth(), 1).getDay(), r = new Date(e.getFullYear(), e.getMonth() + 1, 0).getDate();
			return /* @__PURE__ */ B.jsxs(J, {
				flex: !0,
				children: [/* @__PURE__ */ B.jsxs(J, {
					fillColor: "$panel",
					border: "bottom",
					children: [/* @__PURE__ */ B.jsx(J, {
						horizontal: !0,
						padding: "16px",
						fillColor: "$panel",
						style: { paddingBottom: 8 },
						children: /* @__PURE__ */ B.jsxs(Y, {
							fontSize: "24px",
							children: [
								/* @__PURE__ */ B.jsx(Y, {
									fontWeight: "700",
									children: e.toLocaleDateString(void 0, { month: "long" })
								}),
								" ",
								/* @__PURE__ */ B.jsx(Y, { children: e.toLocaleDateString(void 0, { year: "numeric" }) })
							]
						})
					}), /* @__PURE__ */ B.jsx(J, {
						horizontal: !0,
						padding: "8px",
						children: Array.from({ length: 7 }, (e, t) => /* @__PURE__ */ B.jsx(Y, {
							flex: !0,
							light: !0,
							fontSize: "12px",
							fontWeight: "600",
							style: {
								textAlign: "right",
								paddingRight: 7
							},
							children: ti[t]?.toUpperCase()
						}, t))
					})]
				}), /* @__PURE__ */ B.jsxs(J, {
					flex: !0,
					padding: "8px",
					style: {
						display: "grid",
						gridTemplateColumns: "repeat(7, 1fr)"
					},
					children: [Array.from({ length: n }, (e, t) => /* @__PURE__ */ B.jsx(J, {}, -t)), Array.from({ length: r }, (t, n, r = n + 1 === e.getDate()) => /* @__PURE__ */ B.jsx(J, {
						rounded: !0,
						padding: "8px",
						fillColor: r && "$primary",
						children: /* @__PURE__ */ B.jsx(Y, {
							style: { textAlign: "right" },
							textColor: r && "$content",
							fontWeight: r && "700",
							children: n + 1
						})
					}, n + 1))]
				})]
			});
		}, {})
	}
}, 
// src/components/desktop/components/clock/Clock.tsx
ni = new Intl.DateTimeFormat("en-US", {
	hour: "numeric",
	minute: "2-digit",
	hour12: !0
});
function ri() {
	let e = R.c(6), [t, n] = u(ii), r = l(0), i, o, s, c;
	return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = () => {
		let e = () => {
			let t = /* @__PURE__ */ new Date();
			n(t), r.current = window.setTimeout(() => {
				e();
			}, 1e3 - t.getMilliseconds());
		};
		return e(), () => {
			clearTimeout(r.current);
		};
	}, o = [], e[0] = i, e[1] = o) : (i = e[0], o = e[1]), a(i, o), e[2] === t ? s = e[3] : (s = ni.format(t), e[2] = t, e[3] = s), e[4] === s ? c = e[5] : (c = /* @__PURE__ */ B.jsx(J, {
		align: "middle left",
		children: /* @__PURE__ */ B.jsx(Y, { children: s })
	}), e[4] = s, e[5] = c), c;
}
function ii() {
	return /* @__PURE__ */ new Date();
}
var ai = {
	Desktop: "zen_Desktop_SWNmx",
	Dock: "zen_Dock_7GdEj"
};
// src/components/desktop/Desktop.tsx
function oi(e, t, n) {
	let r = e[t];
	if (r) return {
		...r,
		id: crypto.randomUUID(),
		client: p.cloneElement(r.client, { args: n })
	};
	throw Error("Client does not exist");
}
var si = [{
	...$.styleguide,
	position: {
		x: 15,
		y: 15
	}
}];
function ci() {
	let e = R.c(33), t = location.pathname.slice(1).split("/").at(-1), n;
	if (t) {
		let e = new URLSearchParams(window.location.search), n = oi($, t, Object.fromEntries(e.entries()));
		n && si.push(n);
	}
	e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = si.map(ui), e[0] = n) : n = e[0];
	let [r, i] = u(n), a;
	e[1] === r ? a = e[2] : (a = r.map(li), e[1] = r, e[2] = a);
	let [o, s] = u(a), c;
	e[3] === o ? c = e[4] : (c = (e) => {
		o.at(-1) !== e && s((t) => [...t.filter((t) => t !== e), e]);
	}, e[3] = o, e[4] = c);
	let l = c, d;
	e[5] === Symbol.for("react.memo_cache_sentinel") ? (d = (e, t, n) => {
		console.log("handleWindowDimensionsChange", t, n), i((r) => r.map((r) => r.id === e ? {
			...r,
			position: t,
			size: n
		} : r));
	}, e[5] = d) : d = e[5];
	let f = d, p;
	e[6] === Symbol.for("react.memo_cache_sentinel") ? (p = (e, t, n) => {
		console.log("handleWindowInitialLayout", n), i((r) => r.map((r) => r.id === e ? {
			...r,
			...!r.position && { position: {
				x: Math.ceil((document.body.clientWidth - t.width) / 2),
				y: Math.ceil((document.body.clientHeight - t.height - 32) / 2)
			} },
			...!r.minimumSize && { minimumSize: n }
		} : r));
	}, e[6] = p) : p = e[6];
	let m = p, h;
	e[7] === Symbol.for("react.memo_cache_sentinel") ? (h = (e) => {
		if (typeof e != "string") return;
		let t = oi($, e);
		t && (i((e) => [...e, t]), s((e) => [...e, t.id]));
	}, e[7] = h) : h = e[7];
	let g = h, _;
	e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = (e) => {
		i((t) => t.filter((t) => t.id !== e)), s((t) => t.filter((t) => t !== e));
	}, e[8] = _) : _ = e[8];
	let y = _, b;
	e[9] === Symbol.for("react.memo_cache_sentinel") ? (b = [/* @__PURE__ */ B.jsx(Q.Item, {
		value: "about",
		icon: v,
		title: "About Desktop"
	})], e[9] = b) : b = e[9];
	let x = b, S;
	e[10] === Symbol.for("react.memo_cache_sentinel") ? (S = [
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "browser",
			icon: $.browser.icon,
			title: "Browser"
		}),
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "styleguide",
			icon: $.styleguide.icon,
			title: "Styleguide"
		}),
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "fountain",
			icon: $.fountain.icon,
			title: "Fountain"
		}),
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "eyes",
			icon: $.eyes.icon,
			title: "Eyes"
		}),
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "calculator",
			icon: $.calculator.icon,
			title: "Calculator"
		}),
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "clock",
			icon: $.clock.icon,
			title: "Clock"
		}),
		/* @__PURE__ */ B.jsx(Q.Item, {
			value: "calendar",
			icon: $.calendar.icon,
			title: "Calendar"
		})
	], e[10] = S) : S = e[10];
	let C = S, w, T, E, D, O, k, A, j, M;
	if (e[11] === Symbol.for("react.memo_cache_sentinel") ? (w = { userSelect: "none" }, e[11] = w) : w = e[11], e[12] === Symbol.for("react.memo_cache_sentinel") ? (T = { zIndex: 1 }, e[12] = T) : T = e[12], e[13] === Symbol.for("react.memo_cache_sentinel") ? (E = { marginLeft: -8 }, e[13] = E) : E = e[13], e[14] === Symbol.for("react.memo_cache_sentinel") ? (D = /* @__PURE__ */ B.jsx(Q, {
		items: x,
		contentOffset: 0,
		onItemSelect: g,
		children: /* @__PURE__ */ B.jsx(Q.Item, {
			bold: !0,
			title: "Desktop",
			padding: "8px",
			style: { minHeight: 32 }
		})
	}), e[14] = D) : D = e[14], e[15] === Symbol.for("react.memo_cache_sentinel") ? (O = /* @__PURE__ */ B.jsxs(J, {
		id: "window",
		horizontal: !0,
		shadow: !0,
		align: "justify",
		fillColor: "$content",
		padding: "0px 16px",
		style: T,
		children: [/* @__PURE__ */ B.jsxs(J, {
			horizontal: !0,
			style: E,
			children: [D, /* @__PURE__ */ B.jsx(Q, {
				items: C,
				contentOffset: 0,
				onItemSelect: g,
				children: /* @__PURE__ */ B.jsx(Q.Item, {
					title: "Utilities",
					padding: "8px",
					style: { minHeight: 32 }
				})
			})]
		}), /* @__PURE__ */ B.jsx(ri, {})]
	}), e[15] = O) : O = e[15], e[16] !== o || e[17] !== r) {
		let t;
		e[19] === o ? t = e[20] : (t = (e) => {
			let { id: t, icon: n, title: r } = e;
			return /* @__PURE__ */ B.jsx(Q.Item, {
				icon: n,
				title: r,
				selected: t === o.at(-1)
			});
		}, e[19] = o, e[20] = t), k = r.map(t), e[16] = o, e[17] = r, e[18] = k;
	} else k = e[18];
	if (e[21] === k ? A = e[22] : (A = /* @__PURE__ */ B.jsx(J, {
		absolute: !0,
		padding: "16px",
		className: ai.Dock,
		children: /* @__PURE__ */ B.jsx(J, {
			rounded: !0,
			padding: "8px 0px",
			fillColor: "$content",
			children: k
		})
	}), e[21] = k, e[22] = A), e[23] !== l || e[24] !== o || e[25] !== r) {
		let t;
		e[27] !== l || e[28] !== o ? (t = (e) => {
			let { id: t, title: n, client: r, position: i, size: a, minimumSize: s } = e;
			return /* @__PURE__ */ B.jsx(dn, {
				id: t,
				title: n,
				position: i,
				size: a,
				minimumSize: s,
				order: o.indexOf(t),
				onFocus: l,
				onInitialLayout: m,
				onDimensionsChange: f,
				onRequestClose: y,
				children: r
			}, t);
		}, e[27] = l, e[28] = o, e[29] = t) : t = e[29], j = r.map(t), e[23] = l, e[24] = o, e[25] = r, e[26] = j;
	} else j = e[26];
	return e[30] !== A || e[31] !== j ? (M = /* @__PURE__ */ B.jsxs(J, {
		flex: !0,
		style: w,
		children: [O, /* @__PURE__ */ B.jsxs(J, {
			flex: !0,
			className: ai.Desktop,
			children: [A, j]
		})]
	}), e[30] = A, e[31] = j, e[32] = M) : M = e[32], M;
}
function li(e) {
	return e.id;
}
function ui(e) {
	return {
		id: crypto.randomUUID(),
		...e
	};
}
export { Z as Button, en as Checkbox, an as Checklist, ci as Desktop, V as Divider, lt as Form, le as Icon, dt as Input, ue as Label, et as List, Q as Menu, ot as Modal, it as Popover, tn as Select, rt as Table, Y as Text, J as View, dn as Window, $ as clients };
