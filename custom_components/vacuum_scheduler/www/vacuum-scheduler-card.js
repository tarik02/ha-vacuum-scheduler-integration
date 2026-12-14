// \0rolldown/runtime.js
var e = Object.defineProperty, t = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames, r = Object.prototype.hasOwnProperty, i = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (e) {
		throw n = [e], e;
	}
}, a = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), o = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: "Module" }), n & 2 ? r : Object.preventExtensions(r);
}, s = (i, a, o, s) => {
	if (a && typeof a == "object" || typeof a == "function") for (let c of n(a)) !r.call(i, c) && c !== o && (s = t(a, c), e(i, c, {
		get: s && s.get && !s.configurable ? s.get : () => a[c],
		enumerable: !s || s.enumerable
	}));
	return i;
}, c = (t) => r.call(t, "module.exports") ? t["module.exports"] : s(e({}, "__esModule", { value: !0 }), t), l = /* @__PURE__ */ (() => {
	var e = /* @__PURE__ */ new WeakMap();
	return (t) => {
		var n = e.get(t);
		return n || (n = c(t), e.set(t, n), n);
	};
})();
// src/runtime.ts
function u(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Configuration should be an object.");
}
function d(e, t) {
	customElements.get(e) || customElements.define(e, t);
}
function f(e) {
	let t = window.customCards ??= [];
	t.some((t) => t.type === e.type) || t.push(e);
}
function p(e, t, n) {
	if (e.querySelector(`:scope > style[data-style-id="${n}"]`)) return;
	let r = document.createElement("style");
	r.dataset.styleId = n, r.textContent = t, e.prepend(r);
}
function m(e) {
	let t = e.assertConfig;
	return class extends HTMLElement {
		set config(e) {
			this.setConfig(e);
		}
		get config() {
			return this._config;
		}
		setConfig(e) {
			t && t(e), this._config = Object.freeze({ ...e }), this.update();
		}
		set hass(t) {
			this._hass = t, this.isConnected && e.hassChanged?.(this, {
				config: this._config,
				hass: this._hass
			}), this.update();
		}
		get hass() {
			return this._hass;
		}
		connectedCallback() {
			e.styles && p(this, e.styles, e.styleId ?? "home-assistant-card"), e.connected?.(this, {
				config: this._config,
				hass: this._hass
			}), this.update();
		}
		disconnectedCallback() {
			e.disconnected?.(this);
		}
		update() {
			this.isConnected && e.render(this, {
				config: this._config,
				hass: this._hass
			});
		}
	};
}
// src/card-config.ts
var h = "custom:vacuum-scheduler-card", g = "vacuum-scheduler-card", _ = [
	{
		id: "vacuum-status",
		visible: !0
	},
	{
		id: "issues",
		visible: !0
	},
	{
		id: "active-run",
		visible: !0
	},
	{
		id: "mop-strategy",
		visible: !0
	},
	{
		id: "schedule",
		visible: !0
	},
	{
		id: "rooms",
		visible: !0
	}
], v = new Map(_.map((e) => [e.id, e])), y = {
	"active-run": "Active run",
	issues: "Issues",
	"mop-strategy": "Mop strategy",
	rooms: "Rooms",
	schedule: "Schedule",
	"vacuum-status": "Vacuum status"
};
function b(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = Array.isArray(e) ? e : [];
	for (let e of r) {
		if (!e || typeof e != "object") continue;
		let r = e, i = typeof r.id == "string" ? r.id : void 0;
		if (!(i !== void 0 && v.has(i)) || n.has(i)) continue;
		let a = typeof r.visible == "boolean" ? r.visible : v.get(i)?.visible ?? !0;
		t.push({
			id: i,
			visible: a
		}), n.add(i);
	}
	for (let e of _) n.has(e.id) || t.push({ ...e });
	return t;
}
function x(e) {
	let t = typeof e?.selected_scheduler_id == "string" ? e.selected_scheduler_id.trim() : void 0;
	return {
		type: h,
		...e ?? {},
		feature_layout: b(e?.feature_layout),
		selected_scheduler_id: t && t.length > 0 ? t : void 0
	};
}
function S(e) {
	if (u(e), e.type !== "custom:vacuum-scheduler-card") throw Error(`Card type must be "${h}".`);
	if (e.title !== void 0 && (typeof e.title != "string" || e.title.trim().length === 0)) throw Error("title must be a non-empty string.");
	if (e.selected_scheduler_id !== void 0 && (typeof e.selected_scheduler_id != "string" || e.selected_scheduler_id.trim().length === 0)) throw Error("selected_scheduler_id must be a non-empty string.");
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/dist/preact.mjs
function C(e) {
	e && e.parentNode && e.remove();
}
function w(e, t, n) {
	var r, i, a, o = {}, s = arguments.length;
	for (a in t) a == "key" ? r = t[a] : a == "ref" && typeof e != "function" ? i = t[a] : o[a] = t[a];
	return s > 2 && (o.children = s > 3 ? De.call(arguments, 2) : n), E(e, o, r, i, null);
}
function T(e, t, n) {
	var r, i, a, o = Oe({}, e.props), s = arguments.length;
	for (a in t) a == "key" ? r = t[a] : a == "ref" && typeof e.type != "function" ? i = t[a] : o[a] = t[a];
	return s > 2 && (o.children = s > 3 ? De.call(arguments, 2) : n), E(e.type, o, r === void 0 ? e.key : r, i === void 0 ? e.ref : i, null);
}
function E(e, t, n, r, i) {
	var a = {
		type: e,
		props: t,
		key: n,
		ref: r,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: Se,
		__v: i || ++pe,
		__i: -1,
		__u: 0
	};
	return !i && V.vnode && V.vnode(a), a;
}
function D() {
	return { current: null };
}
function O(e) {
	return e.children;
}
function k(e, t) {
	this.props = e, this.context = t, this.__g = 0;
}
function A(e, t) {
	if (t != null) {
		for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
		if (typeof e.type != "function" || e.props.__P) return null;
	}
	return e.__ && A(e.__, e.__i + 1);
}
function j(e) {
	(8 & e.__g || (e.__g |= 8, me.push(e), he++)) && H == V.debounceRendering || ((H = V.debounceRendering) || queueMicrotask)(M);
}
function M() {
	try {
		for (var e, t, n, r, i, a, o, s = 1; me.length;) if (V.__k && V.__k(), me.length > s && me.sort(ge), e = me.shift(), s = me.length, e && 8 & e.__g && (i = e.__P) && (r = (t = e.__v).__e, a = [], o = [], (n = Oe({ constructor: Se }, t)).__v = t.__v + 1, V.vnode && V.vnode(n), ne(i, n, t, e.__n, i.namespaceURI, 32 & t.__u ? [r] : null, a, r || A(t), 32 & t.__u, o), n.__v = t.__v, n.__.__k[n.__i] = n, ie(a, n, o), t.__ = t.__e = null, n.__e != r)) for (; (n = n.__) && n.__c && !n.props.__P;) n.__e = null, n.__k.some(function(e) {
			return e && (n.__e = e.__e);
		});
	} finally {
		(he = me.length) && (H || queueMicrotask)(M);
	}
}
function N(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, g, _, v = r.__k || we;
	for (Ee(t) || (t = [t]), c = P(n, t, v, c, g = t.length), d = 0; d < g; d++) (p = n.__k[d]) != null && (f = ~p.__i && v[p.__i] || Ce, p.__i = d, _ = ne(e, p, f, i, a, o, s, c, l, u), m = p.__e, (f.ref != p.ref || 8 & f.__u) && (f.ref && B(f.ref, null, p, f), p.ref && u.push(p.ref, p.__c || m, p)), h ||= m, !(4 & p.__u) || p.__v && c && c == f.__e && typeof p.type == "function" ? typeof p.type == "function" && _ !== void 0 ? c = _ : m && (c = m.nextSibling) : c = F(p, c, e, !f.__v), f.__ && (f.__ = f.__e = null), p.__u &= -21);
	return n.__e = h, c;
}
function P(e, t, n, r, i) {
	var a, o, s, c, l, u, d, f, p, m = n.length, h = m, g = 0, _ = 0, v = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = v[a] = E(null, o) : Ee(o) ? o = v[a] = E(O, { children: o }) : o.constructor === Se && o.__b ? o = v[a] = E(o.type, o.props, o.key, o.ref, o.__v) : v[a] = o, c = a + g, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = ee(o, n, c, h)) && (h--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? g-- : l == c + 1 ? g++ : l != c && (l > c ? g-- : g++, _ = 1)) : (~l || (i > m ? g-- : i < m && g++), typeof o.type != "function" && (o.__u |= 4))) : v[a] = null;
	if (_) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = v[a]) && 16 & o.__u) {
			for (g = 0, f = u.length; g < f;) u[p = g + f >> 1] < o.__i ? g = p + 1 : f = p;
			u[g] = o.__i, d[a] = g + 1;
		}
		for (g = u.length; a--;) d[a] && (d[a] == g ? g-- : v[a].__u |= 4);
	}
	if (h) for (a = 0; a < m; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = A(s)), oe(s, s));
	return r;
}
function F(e, t, n, r) {
	var i, a, o, s, c;
	if (typeof e.type == "function") {
		if (e.props.__P) return t;
		if (i = e.__k) for (a = 0; a < i.length; a++) (o = i[a]) && (o.__ = e, t = F(o, t, n, !1));
		return t;
	}
	for (t && !t.parentNode && (t = A(e)) && !t.parentNode && (t = null), s = e.__e, c = t; c && c.nodeType == 8;) c = c.nextSibling;
	for (s != c && (!r && n.moveBefore && s.parentNode ? n.moveBefore(s, t) : n.insertBefore(s, t || null)), t = s; (t &&= t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"););
	return t;
}
function I(e, t) {
	return t ||= [], e != null && typeof e != "boolean" && (Ee(e) ? e.some(function(e) {
		I(e, t);
	}) : t.push(e)), t;
}
function ee(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function L(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function te(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || L(e.style, t);
			if (n) for (t in n) r && n[t] === r[t] || L(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), (e.__e ||= {})[t] = n, n && typeof r == "function" || (o = be[t] || (be[t] = R(t)), (e.__a ||= {})[t] = ye, a = t != (t = t.replace(ve, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			return;
		} catch {}
		if (typeof n == "function") return;
		n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n);
	}
}
function R(e) {
	return function(t) {
		var n = this.__e;
		if (n) {
			if (n = n[e], t[_e] == null) t[_e] = ye++;
			else if (t[_e] < this.__a[e]) return;
			return n(V.event ? V.event(t) : t);
		}
	};
}
function ne(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v, y, b, x, S, w, T, E, D, j, M = t.type;
	if (t.constructor !== Se) return null;
	128 & n.__u && (c = 32 & n.__u, u = n.__c.__z) && (t.__u |= c, d = a = [], u.nodeType == 8 ? s = z(u, a) : a.push(u), s = a[0] || s), (u = V.__b) && u(t);
	e: if (typeof M == "function") {
		f = o.length;
		try {
			if (_ = t.props, v = (u = M.prototype) && u.render, y = (u = M.contextType) && r[u.__c], b = u ? y ? y.props.value : u.__ : r, (p = n.__c) ? (t.__c = p, 2 & p.__g && (p.__g |= 1)) : (v ? t.__c = p = new M(_, b) : (t.__c = p = new k(_, b), p.constructor = M, p.render = se), y && y.sub(p), p.state || (p.state = {}), p.__n = r, p.__g |= 8, p.__h = [], p.__k = []), v && (p.__s || (p.__s = p.state), M.getDerivedStateFromProps && (p.__s == p.state && (p.__s = Oe({}, p.__s)), Oe(p.__s, M.getDerivedStateFromProps(_, p.__s)))), m = p.props, h = p.state, p.__v = t, n.__c) {
				if (_ !== m && v && !M.getDerivedStateFromProps && p.componentWillReceiveProps && p.componentWillReceiveProps(_, b), t.__v == n.__v && !(8 & p.__g) || !(4 & p.__g) && p.shouldComponentUpdate && !1 === p.shouldComponentUpdate(_, p.__s, b)) {
					t.__v != n.__v && (p.props = _, p.state = p.__s, p.__g &= -9), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(e) {
						e && (e.__ = t);
					}), we.push.apply(p.__h, p.__k), p.__k = [], p.__h.length && o.push(p), s = A(n);
					break e;
				}
				p.componentWillUpdate && p.componentWillUpdate(_, p.__s, b), v && p.componentDidUpdate && p.__h.push(function() {
					p.componentDidUpdate(m, h, g);
				});
			} else v && !M.getDerivedStateFromProps && p.componentWillMount && p.componentWillMount(), v && p.componentDidMount && p.__h.push(p.componentDidMount);
			p.context = b, p.props = _, p.__P = e, p.__g &= -5, x = V.__r, S = v ? 1 : 25;
			do
				p.__g &= -9, x && x(t), u = p.render(p.props, p.state = p.__s, p.context);
			while (8 & p.__g && --S);
			v && (we.push.apply(p.__h, p.__k), p.__k = []), p.state = p.__s, p.getChildContext && (r = Oe({}, r, p.getChildContext())), v && n.__c && p.getSnapshotBeforeUpdate && (g = p.getSnapshotBeforeUpdate(m, h)), w = u && u.type === O && u.key == null ? u.props.children : u, _.__P && (u = s, i = (e = _.__P).namespaceURI, c = a = null, n.props && n.props.__P != e && (n.__k.some(function(e) {
				e && oe(e, e);
			}), n.__k = null), s = n.__k && A(n, 0)), s = N(e, w, t, n, r, i, a, o, s, c, l), _.__P && (t.__e = null, s = u), t.__u &= -161, d && d.some(C), p.__h.length && o.push(p), 1 & p.__g && (p.__g &= -4);
		} catch (e) {
			if (o.length = f, t.__v = null, c || a) {
				if (e && e.then) {
					if (t.__u |= 128 | c, a) {
						for (~(D = a.indexOf(s || void 0)) || (D = a.length); (j = a[D - 1]) && j.nodeType == 8;) D--;
						for (; D < a.length; D++) if (j = a[D]) {
							if (a[D] = null, T) {
								if (j == E) break;
							} else {
								if (j.nodeType != 8) break;
								j.data.startsWith("$s") && (E = z(T = j));
							}
						}
					}
					if (!T) {
						for (; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
						T = s;
					}
					(u = z(T = t.__c.__z || (t.__c.__z = T))) ? (t.__e = T, s = u) : t.__e = s, s &&= s.nextSibling;
				} else a && a.some(C);
			} else t.__e = n.__e;
			t.__k ||= n.__k || [], t.__k.some(function(e) {
				e && (e.__ = t);
			}), e && e.then || re(t), (u = n.__c) && u.__v != t && ((t.__c = u).__v = t), V.__e(e, t, n);
		}
	} else s = t.__e = ae(n.__e, t, n, r, i, a, o, c, l, e);
	return (u = V.diffed) && u(t), s;
}
function z(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function re(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(re));
}
function ie(e, t, n) {
	for (var r = 0; r < n.length;) B(n[r++], n[r++], n[r++]);
	V.__c && V.__c(t, e), e.some(function(t) {
		try {
			e = t.__h, t.__h = [], e.some(function(e) {
				e.call(t);
			});
		} catch (e) {
			V.__e(e, t.__v);
		}
	});
}
function ae(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v = n.props || Ce, y = t.props, b = t.type;
	if (b == "svg" ? i = "http://www.w3.org/2000/svg" : b == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i ||= "http://www.w3.org/1999/xhtml", a) {
		for (u = 0; u < a.length; u++) if ((m = a[u]) && (b ? m.localName == b : m.nodeType == 3)) {
			e = m, a[u] = null;
			break;
		}
	}
	if (!e) {
		if (_ = l.ownerDocument || document, !b) return _.createTextNode(y);
		e = _.createElementNS(i, b, y.is ? y : l), s &&= (V.__m && V.__m(t, a), !1), a = null;
	}
	if (b) {
		if (l = b == "template" && e.content || e, a = b == "textarea" && y.defaultValue != null ? null : a && De.call(l.childNodes), !s && a) for (v = {}, u = 0; u < e.attributes.length; u++) v[(m = e.attributes[u]).name] = m.value;
		for (u in v) m = v[u], u == "dangerouslySetInnerHTML" ? f = m : u == "children" || u in y || u == "value" && "defaultValue" in y || u == "checked" && "defaultChecked" in y || te(e, u, null, m, i);
		for (u in y) m = y[u], u == "children" ? p = m : u == "dangerouslySetInnerHTML" ? d = m : u == "value" ? h = m : u == "checked" ? g = m : s && typeof m != "function" || v[u] === m || te(e, u, m, v[u], i);
		d ? (s || f && (d.__html == f.__html || d.__html == e.innerHTML) || (e.innerHTML = d.__html), t.__k = []) : (f && (e.textContent = ""), (b == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && Te.test(b)) && (i = "http://www.w3.org/1999/xhtml"), N(l, p, t, n, r, i, a, o, a ? a[0] : n.__k && A(n, 0), s, c), a && a.some(C)), s && b != "textarea" || (u = "value", b == "progress" && h == null ? e.removeAttribute(u) : h == null || h === e[u] && (b != "progress" || h) || te(e, u, h, v[u], i), u = "checked", g != null && g != e[u] && te(e, u, g, v[u], i));
	} else v === y || s && e.data == y || (e.data = y);
	return e;
}
function B(e, t, n, r) {
	try {
		typeof e == "function" ? t ? t.__x = e(t) || 1 : (r &&= r.__c || r.__e) && (t = r.__x) && (r.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
	} catch (e) {
		V.__e(e, n);
	}
}
function oe(e, t, n) {
	var r, i, a, o;
	if (V.unmount && V.unmount(e), !(r = e.ref) || r.current && r.current != e.__e || B(r, null, t, e), r = e.__c) {
		if (r.componentWillUnmount) try {
			r.componentWillUnmount();
		} catch (e) {
			V.__e(e, t);
		}
		r.__P = r.__n = null;
	}
	if (r = e.__k) for (o = 0; o < r.length; o++) r[o] && oe(r[o], t, typeof e.type != "function" || n && !e.props.__P);
	n || ((r = e.__c) && (r = r.__z) && (i = z(r, a = [])) && (r == e.__e && a.some(C), C(i), C(r)), C(e.__e)), e.__e = e.__c = e.__ = null;
}
function se(e, t, n) {
	return this.constructor(e, n);
}
function ce(e, t) {
	var n, r, i, a;
	V.__ && V.__(e, t), t.nodeType == 9 && (t = t.documentElement), r = (n = e && 32 & e.__u) ? null : t.__k, t.__k = E(O, { children: [e] }), i = [], a = [], ne(t, t.__k, r || Ce, Ce, t.namespaceURI, r ? null : t.firstChild ? De.call(t.childNodes) : null, i, r ? r.__e : t.firstChild, n, a), ie(i, t.__k, a), t.__k.props.children = null;
}
function le(e, t) {
	e && typeof e == "object" && (e.__u |= 32), ce(e, t);
}
function ue(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__g |= 4, j(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + xe++, t.__ = e, t.Provider = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
function de(e) {
	return e.children;
}
function fe(e, t) {
	return E(de, {
		__P: t,
		children: e
	});
}
var V, pe, me, H, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke = i((() => {
	Se = Symbol.for("pv"), Ce = {}, we = [], Te = /^m(i|n|o|s|text|space)$/, Ee = Array.isArray, De = we.slice, Oe = Object.assign, V = { __e: function(e, t, n, r) {
		for (var i, a, o; t = t.__;) if ((i = t.__c) && (t = i.__v) && !(1 & i.__g)) {
			i.__g |= 4;
			try {
				if ((o = (a = i.constructor) && a.getDerivedStateFromError) && i.setState(a.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, r || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
			} catch (t) {
				e = t;
			}
		}
		throw he = 0, e;
	} }, pe = 0, k.prototype.setState = function(e, t) {
		var n = this.__s;
		n && n != this.state || (n = this.__s = Oe({}, this.state)), typeof e == "function" && (e = e(Oe({}, n), this.props)), e && (Oe(n, e), this.__v && (t && this.__k.push(t), j(this)));
	}, k.prototype.forceUpdate = function(e) {
		this.__v && (this.__g |= 4, e && this.__h.push(e), j(this));
	}, k.prototype.render = O, me = [], he = 0, ge = function(e, t) {
		return e.__v.__b - t.__v.__b;
	}, _e = Symbol(), ve = /(PointerCapture)$|Capture$/i, ye = 0, be = {}, xe = 0;
}));
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/hooks/dist/hooks.mjs
function Ae(e) {
	var t = Ke++;
	$e.__h && $e.__h(qe, t, Xe || e), Xe = 0;
	var n = qe.__H || (qe.__H = {
		__: [],
		__h: []
	});
	return n.__[t] || (n.__[t] = {});
}
function U(e) {
	return Xe = 1, je(Ge, e);
}
function je(e, t, n) {
	var r, i = Ae(2);
	return i.t = e, i.__c || (i.__ = [n ? n(t) : Ge(void 0, t), function(e) {
		var t = (i.__N || i.__)[0], n = i.t(t, e);
		Ye(t, n) || (i.__N = [n, i.__[1]], i.__c.setState({}));
	}], i.__c = qe, qe.__f || (qe.__f = !0, qe.shouldComponentUpdate = (r = qe.shouldComponentUpdate, function(e, t, n) {
		var i = this.__H;
		if (!i) return !0;
		var a = !1, o = this.props != e;
		if (i.__.some(function(e) {
			e.__N && (a = !0, Ye(e.__[0], e.__N[0]) || (o = !0));
		}), r) {
			var s = r.call(this, e, t, n);
			return a ? s || o : s;
		}
		return !a || o;
	}))), i.__;
}
function W(e, t) {
	var n = Ae(3);
	!$e.__s && We(n.__H, t) && (n.__P = !0, n.__ = e, n.u = t, qe.__H.__h.push(n));
}
function Me(e, t) {
	var n = Ae(4);
	!$e.__s && We(n.__H, t) && (n.__P = !1, n.__ = e, n.u = t, qe.__h.push(n));
}
function G(e) {
	return Xe = 5, K(function() {
		return { current: e };
	}, []);
}
function Ne(e, t, n) {
	Xe = 6, Me(function() {
		if (typeof e == "function") {
			var n = e(t());
			return function() {
				e(null), typeof n == "function" && n();
			};
		}
		if (e) return e.current = t(), function() {
			return e.current = null;
		};
	}, n == null ? n : n.concat(e));
}
function K(e, t) {
	var n = Ae(7);
	return We(n.__H, t) && (n.__ = e(), n.__H = t), n.__;
}
function q(e, t) {
	return Xe = 8, K(function() {
		return e;
	}, t);
}
function Pe(e) {
	var t = qe.context[e.__c], n = Ae(9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(qe)), t.props.value) : e.__;
}
function Fe(e, t) {
	$e.useDebugValue && $e.useDebugValue(t ? t(e) : e);
}
function Ie(e) {
	var t = Ae(10), n = U();
	return t.__ = e, qe.componentDidCatch || (qe.componentDidCatch = function(e, r) {
		t.__ && t.__(e, r), n[1](e);
	}), [n[0], function() {
		return n[1]();
	}];
}
function Le() {
	for (var e = Ae(11), t = qe.__v; !e.__;) {
		var n = t.__c || t, r = n.__m || !t.__ && (n.__m = ["P0", 0]);
		r && (e.__ = r[0] + "-" + r[1]++), t = t.__;
	}
	return e.__;
}
function Re(e) {
	for (var t, n = [], r = function() {
		try {
			He(t);
		} catch (r) {
			e ? $e.__e(r, { __: (t = t.__P) && t.__v }) : (t.__c = function() {
				throw r;
			}, n.push(t));
		}
	}; t = Qe.shift();) r();
	Qe = n;
}
function ze() {
	var e;
	do
		for (Re(1); e = Ze.shift();) {
			var t = e.__H;
			if (e.__P && t) try {
				t.__h.some(He), t.__h.some(Ue), t.__h = [];
			} catch (n) {
				t.__h = [], $e.__e(n, e.__v);
			}
		}
	while (Qe.length);
}
function Be(e) {
	var t = function() {
		clearTimeout(n), it && cancelAnimationFrame(r), setTimeout(e);
	}, n = setTimeout(t, 35), r = it && requestAnimationFrame(t);
}
function Ve(e) {
	e != 1 && Je == $e.requestAnimationFrame || ((Je = $e.requestAnimationFrame) || Be)(ze);
}
function He(e) {
	var t = e.__c;
	typeof t == "function" && (e.__c = void 0, t());
}
function Ue(e) {
	e.__c = e.__();
}
function We(e, t) {
	return !e || e.length != t.length || t.some(function(t, n) {
		return !Ye(t, e[n]);
	});
}
function Ge(e, t) {
	return typeof t == "function" ? t(e) : t;
}
var Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it, at = i((() => {
	ke(), Ye = Object.is, Xe = 0, Ze = [], Qe = [], $e = V, et = $e.__r, tt = $e.diffed, nt = $e.__c, rt = $e.unmount, $e.__k = Re, $e.__r = function(e) {
		et && et(e);
		var t = e.__c, n = t.__H;
		n && (qe == t ? t.__h = [] : (n.__h.some(He), n.__h.some(Ue)), n.__h = [], n.__.some(function(e) {
			e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
		})), qe = t, Ke = 0;
	}, $e.diffed = function(e) {
		tt && tt(e);
		var t = e.__c;
		t && t.__H && (t.__H.__h.length && Ve(Ze.push(t)), t.__H.__.some(function(e) {
			e.u && (e.__H = e.u);
		})), qe = null;
	}, $e.__c = function(e, t) {
		t.some(function(e) {
			try {
				e.__h.some(He), e.__h = e.__h.filter(function(e) {
					return !e.__ || Ue(e);
				});
			} catch (t) {
				e.__h = [function() {
					throw t;
				}];
			}
		}), nt && nt(e, t);
	}, $e.unmount = function(e) {
		rt && rt(e);
		var t, n, r = e.__c;
		r && r.__H && (r.__H.__.some(function(r) {
			try {
				if (r.__P && r.__c) {
					if (n === void 0) {
						for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
						n &&= n.__c;
					}
					r.__P = n, Ve(Qe.push(r));
				} else He(r);
			} catch (e) {
				t = e;
			}
		}), r.__H = void 0, t && $e.__e(t, r.__v));
	}, it = typeof requestAnimationFrame == "function";
})), ot = /* @__PURE__ */ o({
	Children: () => Nt,
	Component: () => k,
	Fragment: () => O,
	PureComponent: () => It,
	StrictMode: () => O,
	Suspense: () => en,
	__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => Qt,
	cloneElement: () => Ot,
	createContext: () => ue,
	createElement: () => w,
	createFactory: () => wt,
	createPortal: () => ht,
	createRef: () => D,
	default: () => rn,
	findDOMNode: () => At,
	flushSync: () => nn,
	forwardRef: () => lt,
	hydrate: () => vt,
	isElement: () => Tt,
	isFragment: () => Et,
	isMemo: () => Dt,
	isValidElement: () => Tt,
	lazy: () => Ct,
	memo: () => mt,
	render: () => _t,
	startTransition: () => ut,
	unmountComponentAtNode: () => kt,
	unstable_batchedUpdates: () => jt,
	use: () => Zt,
	useCallback: () => q,
	useContext: () => Pe,
	useDebugValue: () => Fe,
	useDeferredValue: () => dt,
	useEffect: () => W,
	useEffectEvent: () => pt,
	useErrorBoundary: () => Ie,
	useId: () => Le,
	useImperativeHandle: () => Ne,
	useInsertionEffect: () => Rt,
	useLayoutEffect: () => Me,
	useMemo: () => K,
	useReducer: () => je,
	useRef: () => G,
	useState: () => U,
	useSyncExternalStore: () => Kt,
	useTransition: () => ft,
	version: () => tn
});
function st(e, t) {
	for (var n in e) if (n != "__source" && e[n] !== t[n]) return !0;
	for (var r in t) if (r != "__source" && !(r in e)) return !0;
	return !1;
}
function ct() {
	function e(e, t) {
		this.props = e, this.context = t;
	}
	return (e.prototype = new k()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(e, t) {
		return st(this.props, e) || st(this.state, t);
	}, e;
}
function lt(e) {
	function t(t) {
		var n = Pt({}, t);
		return delete n.ref, e(n, t.ref || null);
	}
	return t.$$typeof = Lt, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function ut(e) {
	e();
}
function dt(e) {
	return e;
}
function ft() {
	return [!1, ut];
}
function pt(e) {
	var t = G(e);
	return t.current = e, function() {
		return t.current.apply(void 0, arguments);
	};
}
function mt(e, t) {
	function n(e) {
		var n = this.props.ref;
		return n != e.ref && n && (typeof n == "function" ? n(null) : n.current = null), t ? !t(this.props, e) || n != e.ref : st(this.props, e);
	}
	function r(t) {
		return this.shouldComponentUpdate = n, w(e, t);
	}
	return r.displayName = "Memo(" + (e.displayName || e.name) + ")", r.prototype.isReactComponent = !0, r.type = e, r;
}
function ht(e, t) {
	var n = fe(e, t);
	return n.containerInfo = t, n;
}
function gt(e) {
	try {
		return !Object.is(e.__, e.u());
	} catch {
		return !0;
	}
}
function _t(e, t, n) {
	return t.__k ?? (t.textContent = ""), ce(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function vt(e, t, n) {
	return le(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function yt(e) {
	if (!Vt) {
		Vt = !0;
		var t = V.__r;
		V.__r = function(e) {
			t && t(e), 32 & e.__u && (Bt = e), zt = e.__c;
		};
		var n = V.diffed;
		V.diffed = function(e) {
			n && n(e), zt = null, Bt == e && (Bt = null);
		};
	}
	return e;
}
function bt(e, t, n) {
	if (e) {
		var r = e.__c && e.__c.__H;
		r && (r.__.forEach(function(e) {
			e.__P != null && (typeof e.__c == "function" && e.__c(), e.__c = e.__H = void 0);
		}), r.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = Pt({ constructor: $t }, e)).__c != null && (e.__c.__P == n && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(e) {
			return bt(e, t, n);
		});
	}
	return e;
}
function xt(e, t, n) {
	return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(e) {
		return xt(e, t, n);
	}), e.__c && e.__c.__P == t && (e.__e && n.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = n)), e;
}
function St() {
	function e() {
		this.__u = 0, this.i = null, this.__b = null;
	}
	return function() {
		var e = V.__e;
		V.__e = function(t, n, r, i) {
			if (t && t.then) {
				for (var a, o = n; o = o.__;) if ((a = o.__c) && a.__c) return r && !r.__c && (n.__c.__H = void 0), a.__c(t, n);
			}
			e(t, n, r, i);
		};
		var t = V.unmount;
		V.unmount = function(e) {
			var n = e.__c;
			n && n.__R && n.__R(), t && t(e);
		};
	}(), (e.prototype = new k()).__c = function(e, t) {
		var n = this, r = t.__c;
		this.i ??= [], this.i.push(r);
		var i = !1, a = function() {
			!i && n.__P && (i = !0, r.__R = null, s());
		};
		r.__R = a;
		var o = r.__P;
		r.__P = null;
		var s = function() {
			if (!--n.__u) {
				if (n.state.__a) {
					var e = n.state.__a;
					n.__v.__k[0] = xt(e, e.__c.__P, e.__c.__O);
				}
				var t;
				for (n.setState({ __a: n.__b = null }); t = n.i.pop();) t.__n && (t.__P = o, t.forceUpdate());
			}
		};
		this.__u++ || 32 & t.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), e.then(a, a);
	}, e.prototype.componentWillUnmount = function() {
		this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
	}, e.prototype.render = function(e, t) {
		if (this.__m ||= [Le(), 0], this.__b) {
			if (this.__v.__k) {
				var n = document.createElement("div"), r = this.__v.__k[0].__c;
				this.__v.__k[0] = bt(this.__b, n, r.__O = r.__P);
			}
			this.__b = null;
		}
		return [w(O, null, t.__a ? null : e.children), t.__a && w(O, null, e.fallback)];
	}, e;
}
function Ct(e) {
	var t, n, r, i = null;
	function a(a) {
		if (t || (t = e()).then(function(e) {
			e && (i = e.default || e), r = !0;
		}, function(e) {
			n = e, r = !0;
		}), n) throw n;
		if (!r) throw t;
		return i ? w(i, a) : null;
	}
	return a.displayName = "Lazy", a;
}
function wt(e) {
	return w.bind(null, e);
}
function Tt(e) {
	return !!e && e.$$typeof === Ht;
}
function Et(e) {
	return Tt(e) && e.type == O;
}
function Dt(e) {
	return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Ot(e) {
	return Tt(e) ? T.apply(null, arguments) : e;
}
function kt(e) {
	return !!e.__k && (ce(null, e), !0);
}
function At(e) {
	return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
function jt(e, t) {
	return e(t);
}
var Mt, Nt, Pt, Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, J = i((() => {
	ke(), at(), at(), Mt = function(e, t, n) {
		return e == null ? null : I(I(e).map(t.bind(n)));
	}, Nt = {
		map: Mt,
		forEach: Mt,
		count: function(e) {
			return e ? I(e).length : 0;
		},
		only: function(e) {
			var t = I(e);
			if (t.length != 1) throw "Children.only";
			return t[0];
		},
		toArray: I
	}, Pt = Object.assign, Ft = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/, It = /* @__PURE__ */ ct(), Lt = Symbol.for("react.forward_ref"), Rt = Me, Ht = Symbol.for("react.element"), Ut = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Wt = /[A-Z0-9]/g, Gt = typeof document < "u", Kt = /* @__PURE__ */ yt(function(e, t, n) {
		var r = V.__s || Bt ? (n || t)() : t(), i = U({ t: {
			__: r,
			u: t
		} }), a = i[0].t, o = i[1];
		return Me(function() {
			a.__ = r, a.u = t, gt(a) && o({ t: a });
		}, [
			e,
			r,
			t
		]), W(function() {
			return gt(a) && o({ t: a }), e(function() {
				gt(a) && o({ t: a });
			});
		}, [e]), r;
	}), qt = function(e) {
		return /fil|che|rad/.test(e);
	}, k.prototype.isReactComponent = !0, [
		"componentWillMount",
		"componentWillReceiveProps",
		"componentWillUpdate"
	].forEach(function(e) {
		Object.defineProperty(k.prototype, e, {
			configurable: !0,
			get: function() {
				return this["UNSAFE_" + e];
			},
			set: function(t) {
				Object.defineProperty(this, e, {
					configurable: !0,
					writable: !0,
					value: t
				});
			}
		});
	}), Jt = V.event, V.event = function(e) {
		return Jt && (e = Jt(e)), e.persist = function() {}, e.isPropagationStopped = function() {
			return this.cancelBubble;
		}, e.isDefaultPrevented = function() {
			return this.defaultPrevented;
		}, e.nativeEvent = e;
	}, Yt = {
		configurable: !0,
		get: function() {
			return this.class;
		}
	}, Xt = V.vnode, V.vnode = function(e) {
		if (typeof e.type == "string") (function(e) {
			var t = e.props, n = e.type, r = {}, i = n.indexOf("-") == -1;
			for (var a in t) {
				var o = t[a];
				if (!(a == "value" && "defaultValue" in t && o == null || Gt && a == "children" && n == "noscript" || a == "class" || a == "className")) {
					if (a == "style" && o && o.constructor == Object) {
						var s = void 0;
						for (var c in o) typeof o[c] != "number" || Ft.test(c) || (s ||= o = Pt({}, o), o[c] += "px");
					} else if (a == "defaultValue" && "value" in t && t.value == null) a = "value";
					else if (a == "download" && !0 === o) o = "";
					else if (a == "translate" && o === "no") o = !1;
					else if (a[0] == "o" && a[1] == "n") {
						var l = a.toLowerCase();
						l == "ondoubleclick" ? a = "ondblclick" : l != "onchange" || n != "input" && n != "textarea" || qt(t.type) ? l == "onfocus" ? a = "onfocusin" : l == "onblur" && (a = "onfocusout") : l = a = "oninput", l == "oninput" && r[a = l] && (a = "oninputCapture");
					} else i && a != "children" && Ut.test(a) ? a = a.replace(Wt, "-$&").toLowerCase() : o === null && (o = void 0);
					r[a] = o;
				}
			}
			n == "select" && function(e, t) {
				var n = t.defaultValue == null ? t.multiple && Array.isArray(t.value) ? t.value : null : t.defaultValue;
				n != null && (t.value = I(e.children).forEach(function(e) {
					e.props.selected = t.multiple ? n.indexOf(e.props.value) != -1 : n == e.props.value;
				}));
			}(t, r), t.class && !t.className ? (r.class = t.class, Object.defineProperty(r, "className", Yt)) : t.className && (r.class = r.className = t.className), e.props = r;
		})(e);
		else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
			var t = Pt({}, e.props);
			for (var n in e.type.defaultProps) t[n] === void 0 && (t[n] = e.type.defaultProps[n]);
			e.props = t;
		}
		e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", {
			value: e.ref,
			configurable: !0,
			writable: !0
		}), e.$$typeof = Ht, Xt && Xt(e);
	}, Zt = /* @__PURE__ */ yt(function(e) {
		if (e.then) {
			if (e.status == "fulfilled") return e.value;
			throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(t) {
				e.status = "fulfilled", e.value = t;
			}, function(t) {
				e.status = "rejected", e.reason = t;
			})), e);
		}
		var t = e.__c, n = zt.__n[t];
		return n ? (zt[t] || (zt[t] = !0, n.sub(zt)), n.props.value) : e.__;
	}), Qt = { ReactCurrentDispatcher: { current: {
		readContext: Zt,
		useCallback: q,
		useContext: Pe,
		useDebugValue: Fe,
		useDeferredValue: dt,
		useEffect: W,
		useId: Le,
		useImperativeHandle: Ne,
		useInsertionEffect: Rt,
		useLayoutEffect: Me,
		useMemo: K,
		useReducer: je,
		useRef: G,
		useState: U,
		useSyncExternalStore: Kt,
		useTransition: ft
	} } }, $t = Symbol.for("pv"), en = /* @__PURE__ */ St(), tn = "19.0.0", nn = function(e, t) {
		var n, r = V.debounceRendering, i = V.__k;
		V.debounceRendering = function(e) {
			n = e;
		};
		try {
			var a = e(t);
			return V.__k = void 0, n && n(), a;
		} finally {
			V.debounceRendering = r, V.__k = i;
		}
	}, rn = {
		useState: U,
		useId: Le,
		useReducer: je,
		useEffect: W,
		useLayoutEffect: Me,
		useInsertionEffect: Rt,
		useTransition: ft,
		useDeferredValue: dt,
		useSyncExternalStore: Kt,
		useEffectEvent: pt,
		startTransition: ut,
		useRef: G,
		useImperativeHandle: Ne,
		useMemo: K,
		useCallback: q,
		useContext: Pe,
		use: Zt,
		useDebugValue: Fe,
		version: "19.0.0",
		Children: Nt,
		render: _t,
		hydrate: vt,
		unmountComponentAtNode: kt,
		createPortal: ht,
		createElement: w,
		createContext: ue,
		createFactory: wt,
		cloneElement: Ot,
		createRef: D,
		Fragment: O,
		isValidElement: Tt,
		isElement: Tt,
		isFragment: Et,
		isMemo: Dt,
		findDOMNode: At,
		Component: k,
		PureComponent: It,
		memo: mt,
		forwardRef: lt,
		flushSync: nn,
		unstable_batchedUpdates: jt,
		StrictMode: O,
		Suspense: en,
		lazy: Ct,
		__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: Qt
	};
}));
// src/uk.json
J();
var an = {
	"Vacuum Scheduler": "Прибирання",
	"Open settings": "Відкрити налаштування",
	"Open vacuum status": "Стан пилососа",
	Favorites: "Улюблені сценарії",
	"Start {name}": "Запустити «{name}»",
	"Room unavailable": "Кімната недоступна",
	"Where to clean?": "Де прибрати?",
	"Select due": "За розкладом",
	Clear: "Зняти вибір",
	Due: "на часі",
	"How to clean?": "Як прибрати?",
	Vacuum: "Пилососити",
	Mop: "Мити",
	Both: "Обидва",
	"Vacuum + mop": "Пилососити й мити",
	"Mop after vacuum": "Мити після пилососа",
	"Select rooms": "Оберіть кімнати",
	"Start cleaning ({count})": "Прибрати ({count})",
	"Start cleaning": "Прибрати",
	"Cleaning mode": "Режим прибирання",
	Advanced: "Деталі плану",
	"Save favorite": "В улюблені",
	"Favorite name": "Назва сценарію",
	Save: "Зберегти",
	"Favorite already exists": "Така назва вже є",
	"Shared favorite": "Спільний сценарій",
	"No rooms configured": "Кімнат ще немає",
	"Next cleanup": "Наступне прибирання",
	"Not scheduled": "Не заплановано",
	"Automation off": "Розклад вимкнено",
	"Skip today": "Пропустити сьогодні",
	"Skipped today": "Сьогодні пропускаємо",
	"Undo skip today": "Повернути в розклад на сьогодні",
	"Needs attention": "Потрібна допомога",
	"Waiting for full charge": "Чекаю на повний заряд",
	"At the dock. Once fully charged, I’ll restart this step.": "Я на базі. Коли заряджуся до 100%, почну цей етап заново.",
	"Low battery. I’ll retry this step after docking and fully charging.": "Низький заряд. Повторю цей етап після повернення на базу й заряджання до 100%.",
	"Current step": "Зараз",
	"Up next": "Далі",
	"{done}/{total} steps done": "Виконано етапів — {done} з {total}",
	"Edit queue": "Переглянути й змінити чергу",
	"Active cleaning queue": "Черга прибирання",
	"Remove {name} from queue": "Вилучити з черги — {name}",
	Skip: "Пропустити",
	"Mark done": "Позначити виконаним",
	"Mark clean": "Позначити прибраним",
	"Mark as cleaned manually": "Позначити як прибране вручну",
	Paused: "На паузі",
	Pausing: "Ставлю на паузу",
	"Returning home": "Повертаюся на базу",
	Returning: "На базу",
	Resuming: "Відновлюю",
	Cancelling: "Скасовую",
	Cleaning: "Прибираю",
	"Preparing next": "Готуюсь до наступного етапу",
	Finishing: "Завершую",
	Ready: "Готовий до роботи",
	"The queue remains unchanged.": "Черга збережена.",
	"Vacuum needs attention": "Пилососу потрібна допомога",
	"Scheduler unavailable": "Планувальник недоступний",
	Dismiss: "Закрити",
	"Send home": "На базу",
	Home: "На базу",
	"Retry home": "Знову на базу",
	Resume: "Продовжити",
	Pause: "Пауза",
	Cancel: "Стоп",
	"Cancel cleaning": "Скасувати",
	"Cancel cleaning?": "Скасувати прибирання?",
	"The current run will stop and pending queue steps will not be cleaned.": "Пилосос зупиниться й не виконає решту етапів.",
	"Keep cleaning": "Продовжити",
	"Vacuum Scheduler is not configured.": "Планувальник не налаштовано.",
	Loading: "Завантаження",
	"Home Assistant websocket API is unavailable.": "Немає з’єднання з Home Assistant.",
	"No vacuum schedulers are configured.": "Немає налаштованих планувальників.",
	"Selected scheduler is unavailable.": "Вибраний планувальник недоступний.",
	Add: "Додати",
	"Add all": "Додати всі",
	"Add rooms": "Додати кімнати",
	"Add rooms to plan": "Додати кімнати до плану",
	"Add rooms to queue": "Додати кімнати до черги",
	"Add to queue": "Додати до черги",
	Apply: "Застосувати",
	Automated: "За розкладом",
	"Available rooms": "Доступні кімнати",
	Back: "Назад",
	"Cleaning order": "Порядок прибирання",
	"Cleaning plan": "План прибирання",
	"Cleaning steps": "Етапи прибирання",
	"Plan is empty. Add a room to continue.": "План порожній. Додайте кімнату.",
	"Selected rooms in cleaning order": "Вибрані кімнати в порядку прибирання",
	"Remove {name} from cleaning order": "Вилучити з плану — {name}",
	"Add mop pass for {name}": "Додати миття — {name}",
	"Add another mop pass for {name}": "Додати ще одне миття — {name}",
	"Review plan": "Переглянути план",
	Remove: "Видалити",
	Reorder: "Порядок",
	Edit: "Редагувати",
	Done: "Готово",
	"Mop pass": "Миття",
	"Mop passes": "Проходи миття",
	"Mop water": "Подача води",
	"Vacuum repeat count": "Кількість проходів",
	"Vacuum suction": "Потужність всмоктування",
	Settings: "Налаштування",
	"Scheduler settings": "Налаштування планувальника",
	Preferences: "Загальні",
	Rooms: "Кімнати",
	"Reorder rooms": "Змінити порядок кімнат",
	"Room display order": "Порядок кімнат",
	"Room position": "Позиція кімнати",
	"Automatic cleaning": "Автоматичне прибирання",
	Automation: "Розклад",
	"Run enabled schedules automatically": "Автоматично запускати прибирання за розкладом",
	Execution: "Порядок миття",
	"Mop each room": "Мити одразу в кожній кімнаті",
	"Mop after all": "Мити після всіх кімнат",
	"Collapse room": "Згорнути кімнату",
	"Expand room": "Розгорнути кімнату",
	Every: "Раз на",
	days: "дн.",
	"Decrease days": "Зменшити кількість днів",
	"Increase days": "Збільшити кількість днів",
	Frequency: "Частота",
	Last: "Востаннє",
	Next: "Далі",
	"Next clean": "Наступне прибирання",
	Never: "Ще не було",
	Repeat: "Проходи",
	Repeats: "Проходи",
	Suction: "Потужність",
	Water: "Вода",
	"1 mop pass": "1 прохід миття",
	"2 mop passes": "2 проходи миття",
	selected: "вибрано",
	"automatic schedule": "автоматичне прибирання",
	"frequency days": "період у днях",
	"cleaning mode": "режим прибирання",
	"repeat count": "кількість проходів",
	"suction level": "потужність",
	"water level": "подача води",
	"mop passes": "проходи миття",
	enabled: "увімкнено",
	Schedule: "Розклад",
	"Schedule days": "Дні прибирання",
	"Schedule enabled": "Розклад увімкнено",
	"Schedule entries": "Записи розкладу",
	"Schedule hour": "Година",
	"Schedule minute": "Хвилина",
	"Schedule time": "Час прибирання",
	"No schedule yet": "Розкладу ще немає",
	"Remove schedule": "Видалити розклад",
	"Reorder schedule": "Змінити порядок розкладу",
	"Add schedule": "Додати розклад",
	Mon: "Пн",
	Tue: "Вт",
	Wed: "Ср",
	Thu: "Чт",
	Fri: "Пт",
	Sat: "Сб",
	Sun: "Нд",
	Title: "Заголовок",
	Integration: "Інтеграція",
	"Auto-select": "Автовибір",
	Features: "Функції",
	"Active run": "Поточне прибирання",
	Issues: "Проблеми",
	"Mop strategy": "Порядок миття",
	"Card feature layout": "Порядок елементів картки",
	"Vacuum status": "Стан пилососа",
	State: "Стан",
	Mode: "Режим",
	Fan: "Вентилятор",
	Flag: "Індикатор",
	Dock: "База",
	Battery: "Заряд",
	"Mop pad": "Серветка",
	Error: "Помилка",
	"battery unknown": "заряд невідомий",
	unknown: "невідомо",
	unavailable: "Немає зв’язку",
	idle: "Очікую",
	ready: "Готовий",
	docked: "На базі",
	charging: "Заряджаюся",
	returning: "Повертаюся на базу",
	error: "Помилка",
	paused: "На паузі",
	cleaning: "Прибираю",
	done: "Виконано",
	cancelled: "Скасовано",
	pending: "У черзі",
	failed: "Не вдалося",
	skipped: "Пропущено",
	Skipped: "Пропущено",
	"Low battery": "Низький заряд",
	"No error": "Немає помилок",
	vacuum_mop: "Пилососити й мити",
	vacuum: "Пилососити",
	mop: "Мити",
	installed: "Встановлено",
	turbo: "Турбо",
	medium: "Середній",
	low: "Низький",
	high: "Високий",
	on: "Увімкнено",
	off: "Вимкнено",
	"Water 1": "Вода 1",
	"Water 2": "Вода 2",
	"Water 3": "Вода 3",
	"Water 4": "Вода 4",
	"Water 5": "Вода 5",
	"Suction 0": "Потужність 0",
	"Suction 1": "Потужність 1",
	"Suction 2": "Потужність 2",
	"Suction 3": "Потужність 3",
	Dry: "Сухе",
	Wet: "Вологе",
	"Dry + wet": "Сухе й вологе",
	Default: "Звичне",
	"No vacuum scheduler selected.": "Планувальник не вибрано.",
	"Action failed": "Не вдалося виконати дію",
	"No cleaning run is active.": "Прибирання зараз не виконується.",
	"Edit {name}": "Редагувати «{name}»",
	"New favorite": "Новий сценарій",
	"Edit favorite": "Редагування сценарію",
	"Delete favorite": "Видалити сценарій",
	"Delete favorite?": "Видалити сценарій?",
	"“{name}” will be removed for everyone.": "Сценарій «{name}» зникне в усіх користувачів.",
	Keep: "Залишити",
	"After dinner": "Наприклад, після вечері",
	"Shared with everyone using this scheduler.": "Сценарій буде доступний усім удома.",
	"Remove unavailable rooms before saving.": "Щоб зберегти зміни, вилучіть недоступні кімнати.",
	"Favorite changed. Reopen it to edit.": "Сценарій змінився. Відкрийте його ще раз."
}, on = ue("en"), sn = (e) => e?.locale?.language ?? e?.language ?? "en", cn = new Map(Object.entries(an));
function ln(e) {
	return (t, n) => {
		let r = e ? cn.get(t) ?? t : t;
		return n ? r.replace(/\{(\w+)\}/g, (e, t) => String(n[t] ?? e)) : r;
	};
}
var un = ln(!1), dn = ln(!0);
function fn() {
	return Pe(on).split("-")[0] === "uk" ? dn : un;
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/compat/client.mjs
J();
function pn(e) {
	return {
		render: function(t) {
			_t(t, e);
		},
		unmount: function() {
			kt(e);
		}
	};
}
// src/styles.css?inline
var mn = ".ha-vacuum-scheduler-card{flex-direction:column;gap:16px;min-width:0;padding:16px;display:flex;container-type:inline-size}section,header,.ha-vacuum-scheduler-rooms{min-width:0}header{justify-content:space-between;align-items:center;gap:12px;display:flex}h2,h3,p{margin:0}h2{font-size:20px;font-weight:600}h3{margin-bottom:10px;font-size:15px;font-weight:600}p{color:var(--secondary-text-color);font-size:13px}.ha-vacuum-scheduler-header-switch{flex:none;align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-header-switch span{color:var(--secondary-text-color);font-size:12px;font-weight:600}.ha-vacuum-scheduler-toggle-switch{appearance:none;cursor:pointer;background:#5b6f7957;border:0;border-radius:999px;width:42px;height:24px;margin:0;transition:background .15s;display:inline-block;position:relative}.ha-vacuum-scheduler-toggle-switch:after{content:\"\";background:#fff;border-radius:50%;width:18px;height:18px;transition:transform .15s;position:absolute;top:3px;left:3px;box-shadow:0 1px 2px #0f172a3d}.ha-vacuum-scheduler-toggle-switch:checked,.ha-vacuum-scheduler-toggle-switch[data-checked]{background:var(--primary-color,#0f766e)}.ha-vacuum-scheduler-toggle-switch:checked:after,.ha-vacuum-scheduler-toggle-switch[data-checked]:after{transform:translate(18px)}.ha-vacuum-scheduler-toggle-switch:disabled,.ha-vacuum-scheduler-toggle-switch[data-disabled]{cursor:default;opacity:.5}.ha-vacuum-scheduler-room-checkbox{accent-color:var(--primary-color,#0f766e);flex:none;width:18px;height:18px;margin:0;display:inline-block}.ha-vacuum-scheduler-room-checkbox:disabled{cursor:default;opacity:.5}.ha-vacuum-scheduler-scheduler-picker{align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-scheduler-picker span{color:var(--secondary-text-color);font-size:12px;font-weight:600}.ha-vacuum-scheduler-scheduler-picker select{background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);font:inherit;border-radius:6px;min-width:240px;padding:8px 10px}.ha-vacuum-scheduler-card-editor{gap:16px;min-width:0;padding:4px 0;display:grid}.ha-vacuum-scheduler-card-editor-field,.ha-vacuum-scheduler-card-editor-features{gap:8px;min-width:0;display:grid}.ha-vacuum-scheduler-card-editor-features h3{color:var(--secondary-text-color);margin:0;font-size:12px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-ui-text-input{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;border-radius:6px;width:100%;min-width:0;min-height:40px;padding:8px 10px}.ha-vacuum-scheduler-ui-text-input:focus{border-color:var(--primary-color);outline:0}.ha-vacuum-scheduler-ui-text-input:disabled{cursor:default;opacity:.6}.ha-vacuum-scheduler-card-editor-feature-list{gap:8px;min-width:0;margin:0;padding:0;list-style:none;display:grid}.ha-vacuum-scheduler-card-editor-feature{background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:6px;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:10px;min-width:0;min-height:44px;padding:7px 10px;display:grid}.ha-vacuum-scheduler-card-editor-feature-title{color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:13px;font-weight:600;overflow:hidden}.ha-vacuum-scheduler-card-editor-feature-handle{justify-self:start;align-items:center}.ha-vacuum-scheduler-card-editor-drag-bars{background:linear-gradient(currentColor,currentColor) 50% 3px/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 50% 8px/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 50% 13px/14px 2px no-repeat;width:18px;height:18px;display:block}.ha-vacuum-scheduler-card-editor-feature-switch{justify-self:end}.ha-vacuum-scheduler-notice{background:var(--secondary-background-color);border-radius:8px;gap:3px;padding:9px 10px;display:grid}.ha-vacuum-scheduler-notice.ha-vacuum-scheduler-issue{background:color-mix(in srgb, var(--error-color) 14%, var(--secondary-background-color))}.ha-vacuum-scheduler-rooms{gap:8px;display:grid}.ha-vacuum-scheduler-strategy-field{justify-content:space-between;align-items:center;gap:12px;display:flex}.ha-vacuum-scheduler-ui-text-label,.ha-vacuum-scheduler-ui-select-label{color:var(--secondary-text-color);font-size:12px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-ui-select{min-width:170px;position:relative}.ha-vacuum-scheduler-ui-select-trigger{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);cursor:pointer;font:inherit;border-radius:6px;justify-content:space-between;align-items:center;width:100%;min-height:38px;padding:8px 10px;display:flex}.ha-vacuum-scheduler-ui-select-trigger:disabled,.ha-vacuum-scheduler-ui-select-trigger[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-ui-select-icon{flex:none;align-items:center;display:flex}.ha-vacuum-scheduler-ui-select-chevron{border-bottom:2px solid var(--secondary-text-color);border-right:2px solid var(--secondary-text-color);width:7px;height:7px;display:block;transform:translateY(-2px)rotate(45deg)}.ha-vacuum-scheduler-ui-select-positioner{z-index:30}.ha-vacuum-scheduler-ui-select-menu{background:var(--card-background-color);border:1px solid var(--divider-color);min-width:max(170px, var(--anchor-width));border-radius:6px;overflow:hidden;box-shadow:0 8px 18px #00000029}.ha-vacuum-scheduler-ui-select-list{display:grid}.ha-vacuum-scheduler-ui-select-item{color:var(--primary-text-color);cursor:pointer;font:inherit;text-align:start;-webkit-user-select:none;user-select:none;outline:none;padding:9px 10px}.ha-vacuum-scheduler-ui-select-item[data-highlighted],.ha-vacuum-scheduler-ui-select-item[data-selected]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-ui-select-item[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-section-head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;display:flex}.ha-vacuum-scheduler-section-head h3{margin-bottom:0;font-size:15px;font-weight:600}.ha-vacuum-scheduler-section-head-actions{flex:none;justify-content:flex-end;align-items:center;gap:6px;margin-left:auto;display:flex}.ha-vacuum-scheduler-rooms{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}.ha-vacuum-scheduler-action-button{appearance:none;background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);cursor:pointer;font:inherit;white-space:nowrap;border-radius:6px;min-width:0;height:30px;padding:0 10px;font-size:12px;font-weight:700;line-height:1}.ha-vacuum-scheduler-action-button:hover{border-color:var(--primary-color)}.ha-vacuum-scheduler-action-button:disabled{color:var(--disabled-text-color);cursor:default;opacity:.55}.ha-vacuum-scheduler-error{background:var(--error-color);color:var(--text-primary-color);border-radius:8px;padding:10px}.ha-vacuum-scheduler-empty{color:var(--secondary-text-color);padding:12px 0}.ha-vacuum-scheduler-vacuum-status-grid{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;display:grid}.ha-vacuum-scheduler-status-chip{background:var(--secondary-background-color);border-radius:6px;justify-content:space-between;align-items:start;gap:4px;min-height:48px;padding:8px 10px 7px;display:grid}.ha-vacuum-scheduler-status-chip-label{align-items:center;gap:6px;min-width:0;display:flex}.ha-vacuum-scheduler-status-chip-label ha-icon{--mdc-icon-size:17px;color:var(--secondary-text-color);flex:none}.ha-vacuum-scheduler-status-chip strong{color:var(--secondary-text-color);text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:500;line-height:1;overflow:hidden}.ha-vacuum-scheduler-status-chip span{color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:13px;font-weight:600;line-height:1;overflow:hidden}.ha-vacuum-scheduler-timeline-actions,.ha-vacuum-scheduler-timeline-main,.ha-vacuum-scheduler-timeline-side,.ha-vacuum-scheduler-run-meta{align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-timeline-actions{flex-wrap:wrap;justify-content:flex-end}.ha-vacuum-scheduler-run-meta{color:var(--secondary-text-color);justify-content:space-between;margin-bottom:10px;font-size:12px}.ha-vacuum-scheduler-timeline-list{gap:8px;display:grid}.ha-vacuum-scheduler-timeline-item{background:var(--secondary-background-color);border-radius:8px;justify-content:space-between;align-items:center;gap:10px;padding:10px;display:flex}.ha-vacuum-scheduler-timeline-main{min-width:0}.ha-vacuum-scheduler-timeline-copy{gap:2px;min-width:0;display:grid}.ha-vacuum-scheduler-timeline-copy strong{color:var(--secondary-text-color);font-size:12px;font-weight:500}.ha-vacuum-scheduler-timeline-copy span,.ha-vacuum-scheduler-timeline-badge{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-timeline-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-running{border:1px solid color-mix(in srgb, var(--primary-color) 40%, transparent)}.ha-vacuum-scheduler-timeline-badge{background:color-mix(in srgb, var(--primary-color) 14%, transparent);border-radius:999px;padding:3px 8px}.ha-vacuum-scheduler-timeline-detail{color:var(--secondary-text-color);white-space:nowrap;font-size:12px}.ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-queued{border:1px solid color-mix(in srgb, var(--primary-color) 24%, transparent)}.ha-vacuum-scheduler-clean-state,.ha-vacuum-scheduler-section-empty{background:var(--secondary-background-color);text-align:center;border-radius:8px;place-items:center;gap:4px;padding:12px;display:grid}.ha-vacuum-scheduler-clean-state{box-sizing:border-box;flex:auto;align-content:center}.ha-vacuum-scheduler-rooms-empty{grid-column:1/-1}.ha-vacuum-scheduler-clean-state ha-icon,.ha-vacuum-scheduler-section-empty ha-icon{--mdc-icon-size:28px;color:var(--primary-color)}.ha-vacuum-scheduler-clean-state strong,.ha-vacuum-scheduler-section-empty strong{color:var(--primary-text-color);font-size:13px}.ha-vacuum-scheduler-clean-state span,.ha-vacuum-scheduler-section-empty span{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-room-mini-action,.ha-vacuum-scheduler-action-button{appearance:none;cursor:pointer;font:inherit;white-space:nowrap;border-radius:6px;min-width:0;font-size:11px;font-weight:700;line-height:1}.ha-vacuum-scheduler-room-mini-action{background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--secondary-text-color);height:26px;padding:0 7px}.ha-vacuum-scheduler-room-mini-action:hover{color:var(--primary-text-color)}.ha-vacuum-scheduler-room-mini-action:disabled{cursor:default;opacity:.45}article{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:10px}article.ha-vacuum-scheduler-due{border-color:var(--primary-color)}.ha-vacuum-scheduler-checkbox-row{color:var(--secondary-text-color);align-items:center;gap:6px;font-size:12px;font-weight:500;display:flex}.ha-vacuum-scheduler-room-head{justify-content:space-between;align-items:center;gap:12px;display:flex}.ha-vacuum-scheduler-room-head-actions{flex:none;align-items:center;gap:4px;min-width:0;display:flex}.ha-vacuum-scheduler-room-enabled-switch{margin-inline-start:6px}.ha-vacuum-scheduler-room-mini-action.ha-vacuum-scheduler-selected{background:color-mix(in srgb, var(--primary-color) 16%, transparent);border-color:color-mix(in srgb, var(--primary-color) 42%, var(--divider-color));color:var(--primary-color)}.ha-vacuum-scheduler-room-expand{appearance:none;color:var(--secondary-text-color);cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;width:36px;min-width:0;height:36px;padding:0;display:flex}.ha-vacuum-scheduler-room-expand:hover{background:var(--secondary-background-color)}.ha-vacuum-scheduler-room-expand ha-icon{--mdc-icon-size:20px}.ha-vacuum-scheduler-room-title span{color:var(--primary-text-color);font-size:15px;font-weight:600}.ha-vacuum-scheduler-room-controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;min-width:0;display:grid}.ha-vacuum-scheduler-room-controls.ha-vacuum-scheduler-disabled{opacity:.48}.ha-vacuum-scheduler-room-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;min-width:0;margin-top:8px;display:grid}.ha-vacuum-scheduler-room-summary.ha-vacuum-scheduler-disabled{opacity:.52}.ha-vacuum-scheduler-room-summary span{background:var(--secondary-background-color);color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;border-radius:6px;align-items:center;gap:4px;min-width:0;min-height:26px;padding:0 7px;font-size:12px;display:flex;overflow:hidden}.ha-vacuum-scheduler-room-summary ha-icon{--mdc-icon-size:15px;color:var(--secondary-text-color);flex:none}.ha-vacuum-scheduler-room-summary strong{color:var(--secondary-text-color);flex:none;font-size:10px;font-weight:700}.ha-vacuum-scheduler-compact-field{background:var(--secondary-background-color);border-radius:7px;grid-template-columns:52px minmax(0,1fr);align-items:center;column-gap:8px;min-width:0;min-height:32px;padding:3px 6px;display:grid}.ha-vacuum-scheduler-field-control{min-width:0}.ha-vacuum-scheduler-readonly-value{color:var(--primary-text-color);text-align:right;text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:12px;overflow:hidden}.ha-vacuum-scheduler-frequency-field{min-width:0}.ha-vacuum-scheduler-frequency-control{justify-content:space-between;align-items:center;gap:6px;display:flex}.ha-vacuum-scheduler-frequency-stepper{grid-template-columns:24px 42px 24px;min-width:0;display:grid}.ha-vacuum-scheduler-number-stepper-root{display:contents}.ha-vacuum-scheduler-frequency-field button,.ha-vacuum-scheduler-room-schedule-field button{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;border-radius:0;justify-content:center;align-items:center;width:24px;min-width:0;height:24px;padding:0;display:flex}.ha-vacuum-scheduler-frequency-stepper button:first-child{border-radius:6px 0 0 6px}.ha-vacuum-scheduler-frequency-stepper button:last-child{border-inline-start:0;border-radius:0 6px 6px 0}.ha-vacuum-scheduler-frequency-field button:disabled,.ha-vacuum-scheduler-frequency-field button[data-disabled],.ha-vacuum-scheduler-room-schedule-field button:disabled,.ha-vacuum-scheduler-room-schedule-field button[data-disabled]{cursor:default;opacity:.45}.ha-vacuum-scheduler-frequency-field button ha-icon,.ha-vacuum-scheduler-room-schedule-field button ha-icon{--mdc-icon-size:16px}.ha-vacuum-scheduler-frequency-field input,.ha-vacuum-scheduler-room-schedule-field input{appearance:textfield;background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;text-align:center;border-inline-start:0;border-radius:0;width:42px;min-width:0;height:24px;padding:0 4px;font-size:13px}.ha-vacuum-scheduler-frequency-field input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-frequency-field input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-room-schedule-field input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-room-schedule-field input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-control-label{color:var(--secondary-text-color);white-space:nowrap;font-size:11px;font-weight:600;line-height:1}.ha-vacuum-scheduler-segment-group{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:7px;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;min-width:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-segment-group button{appearance:none;border:0;border-inline-end:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;background:0 0;justify-content:center;align-items:center;gap:3px;min-width:0;min-height:24px;padding:0 5px;font-size:12px;font-weight:600;display:flex}.ha-vacuum-scheduler-segment-group button:last-child{border-inline-end:0}.ha-vacuum-scheduler-segment-group button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-segment-group button[data-pressed]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-segment-group button:disabled,.ha-vacuum-scheduler-segment-group button[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-segment-group ha-icon{--mdc-icon-size:16px;flex:none}.ha-vacuum-scheduler-mode-segments ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-add-btn{appearance:none;color:var(--secondary-text-color);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:none;justify-content:center;align-items:center;width:32px;min-width:0;height:32px;padding:0;display:flex}.ha-vacuum-scheduler-add-btn:hover{background:var(--secondary-background-color)}.ha-vacuum-scheduler-add-btn:disabled{cursor:default;opacity:.45}.ha-vacuum-scheduler-add-btn ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-schedule-list{gap:8px;display:grid}.ha-vacuum-scheduler-schedule-rows{gap:8px;width:100%;min-height:48px;margin:0;padding:0;list-style:none;display:grid}.ha-vacuum-scheduler-schedule-item{border:1px solid var(--divider-color);border-radius:8px;grid-template-columns:20px 48px minmax(0,1fr) minmax(88px,108px) 32px;align-items:center;gap:6px;min-width:0;min-height:42px;padding:5px 7px;list-style:none;display:grid}.ha-vacuum-scheduler-schedule-days,.ha-vacuum-scheduler-schedule-time{background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;border-radius:6px;width:100%;min-width:0;min-height:30px;font-size:13px}.ha-vacuum-scheduler-schedule-days{grid-template-columns:repeat(7,minmax(0,1fr));padding:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-schedule-days button{appearance:none;border:0;border-right:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;background:0 0;justify-content:center;align-items:center;min-width:0;min-height:28px;padding:0;font-size:11px;font-weight:700;line-height:1;display:flex}.ha-vacuum-scheduler-schedule-days button:last-child{border-right:0}.ha-vacuum-scheduler-schedule-days button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-schedule-days button[data-pressed]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-schedule-days button:disabled,.ha-vacuum-scheduler-schedule-days button[data-disabled]{cursor:default}.ha-vacuum-scheduler-ui-tooltip-positioner{z-index:20}.ha-vacuum-scheduler-ui-tooltip{background:var(--primary-text-color,#1c1c1c);color:var(--card-background-color,#fff);font:inherit;pointer-events:none;border-radius:5px;max-width:220px;padding:5px 7px;font-size:11px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-schedule-time{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:2px;height:30px;padding:0 5px;display:grid}.ha-vacuum-scheduler-schedule-time input{appearance:textfield;color:var(--primary-text-color);font:inherit;text-align:center;background:0 0;border:0;min-width:0;height:100%;padding:0;font-size:13px;font-weight:700}.ha-vacuum-scheduler-schedule-time input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-schedule-time input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-schedule-time input:focus{outline:0}.ha-vacuum-scheduler-schedule-time:focus-within{border-color:var(--primary-color)}.ha-vacuum-scheduler-schedule-time span{color:var(--secondary-text-color);font-size:13px;font-weight:700;line-height:1}.ha-vacuum-scheduler-drag-handle{color:var(--secondary-text-color);cursor:grab;background:0 0;border:0;justify-content:center;min-width:20px;padding:0;display:inline-flex}.ha-vacuum-scheduler-drag-handle ha-icon{--mdc-icon-size:18px;pointer-events:none}.ha-vacuum-scheduler-drag-handle:hover,.ha-vacuum-scheduler-drag-handle:focus-visible{color:var(--primary-text-color)}.ha-vacuum-scheduler-drag-handle:active{cursor:grabbing}.ha-vacuum-scheduler-schedule-enabled{justify-self:center;min-width:0;max-width:48px}.ha-vacuum-scheduler-delete-btn{appearance:none;color:var(--error-color);cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;justify-self:center;align-items:center;width:32px;min-width:0;height:32px;padding:0;display:flex}.ha-vacuum-scheduler-delete-btn:hover{background:color-mix(in srgb, var(--error-color) 10%, transparent)}.ha-vacuum-scheduler-delete-btn:disabled{cursor:default;opacity:.45}.ha-vacuum-scheduler-delete-btn ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-schedule-error{color:var(--error-color);margin:0;font-size:12px}@media (width<=760px){.ha-vacuum-scheduler-section-head{flex-direction:column;align-items:stretch}[data-layout-id=schedule-section]>.ha-vacuum-scheduler-section-head,[data-layout-id=current-run]>.ha-vacuum-scheduler-section-head,[data-layout-id=rooms-section]>.ha-vacuum-scheduler-section-head{flex-direction:row;align-items:center}[data-layout-id=schedule-section] .ha-vacuum-scheduler-add-btn{margin-left:auto}.ha-vacuum-scheduler-rooms{grid-template-columns:1fr}.ha-vacuum-scheduler-room-controls{grid-template-columns:repeat(2,minmax(0,1fr))}.ha-vacuum-scheduler-schedule-item{grid-template-columns:20px 48px minmax(0,1fr) 32px}.ha-vacuum-scheduler-schedule-days{grid-area:2/1/auto/-1}.ha-vacuum-scheduler-schedule-time{grid-area:1/3}.ha-vacuum-scheduler-delete-btn,.ha-vacuum-scheduler-drag-handle,.ha-vacuum-scheduler-schedule-enabled{grid-row:1}}@media (width<=420px){.ha-vacuum-scheduler-room-controls{grid-template-columns:1fr}.ha-vacuum-scheduler-compact-field{grid-template-columns:58px minmax(0,1fr)}.ha-vacuum-scheduler-frequency-stepper{grid-template-columns:28px 64px 28px}.ha-vacuum-scheduler-frequency-field button{width:28px}.ha-vacuum-scheduler-frequency-field input{width:64px}}.ha-vacuum-scheduler-cleaning-plan-card{color:var(--ha-color-text-primary,var(--primary-text-color));font-family:var(--ha-font-family-body,Roboto, \"Noto Sans\", sans-serif);gap:var(--ha-space-3,12px);padding:var(--ha-space-4,16px);position:relative}.ha-vacuum-scheduler-cleaning-plan-card,.ha-vacuum-scheduler-cleaning-plan-card *{box-sizing:border-box}.ha-vacuum-scheduler-cleaning-plan-card [data-layout-id=current-run],.ha-vacuum-scheduler-cleaning-plan-card>.ha-vacuum-scheduler-view-frame{flex-direction:column;flex:auto;min-height:0;display:flex}.ha-vacuum-scheduler-card-header{align-items:center;gap:var(--ha-space-2,8px);grid-template-columns:minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-card-header-copy{min-width:0}.ha-vacuum-scheduler-card-header-copy h2,.ha-vacuum-scheduler-card-header-copy p{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.ha-vacuum-scheduler-card-header-copy p,.ha-vacuum-scheduler-view-head-copy p{color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-card-header-actions,.ha-vacuum-scheduler-view-head-actions,.ha-vacuum-scheduler-timeline-main,.ha-vacuum-scheduler-timeline-side,.ha-vacuum-scheduler-footer-actions,.ha-vacuum-scheduler-inline-error-actions{align-items:center;gap:var(--ha-space-2,8px);display:flex}.ha-vacuum-scheduler-card-header-actions,.ha-vacuum-scheduler-view-head-actions{flex:none;justify-content:flex-end}.ha-vacuum-scheduler-icon-button{appearance:none;color:var(--ha-color-text-secondary,var(--secondary-text-color));cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;min-width:0;padding:0;display:inline-flex}.ha-vacuum-scheduler-icon-button:hover{background:var(--ha-color-fill-neutral-normal-hover,var(--secondary-background-color));color:var(--ha-color-text-primary,var(--primary-text-color))}.ha-vacuum-scheduler-touch-button{width:40px;height:40px}.ha-vacuum-scheduler-touch-button ha-icon{--mdc-icon-size:21px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-primary,var(--primary-text-color));height:40px;padding:0 var(--ha-space-3,12px);justify-content:center;align-items:center;gap:5px;font-size:12px;display:inline-flex}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button:hover{background:var(--ha-color-fill-neutral-normal-hover,var(--secondary-background-color));border-color:var(--ha-color-border-neutral-normal,var(--divider-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button:disabled{color:var(--ha-color-text-disabled,var(--disabled-text-color));opacity:.55}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-primary-action{background:var(--ha-color-fill-primary-loud-resting,var(--primary-color));border-color:var(--ha-color-border-primary-loud,var(--primary-color));color:var(--ha-color-on-primary-loud,var(--text-primary-color,#fff))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-primary-action:hover{background:var(--ha-color-fill-primary-loud-hover,var(--primary-color));border-color:var(--ha-color-border-primary-loud,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-danger-action{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));border-color:var(--ha-color-border-danger-normal,var(--error-color));color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-view-frame{align-self:stretch;gap:var(--ha-space-3,12px);flex-direction:column;min-width:0;min-height:100%;display:flex}.ha-vacuum-scheduler-view-head{align-items:center;gap:var(--ha-space-2,8px);grid-template-columns:40px minmax(0,1fr) auto;min-height:44px;display:grid}.ha-vacuum-scheduler-view-head-copy{min-width:0}.ha-vacuum-scheduler-view-head-copy h3,.ha-vacuum-scheduler-view-head-copy p{margin:0}.ha-vacuum-scheduler-view-head-copy h3{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px}.ha-vacuum-scheduler-view-head-copy p{font-size:12px}.ha-vacuum-scheduler-view-scroll{align-content:start;gap:var(--ha-space-3,12px);flex:auto;min-width:0;min-height:0;display:grid}.ha-vacuum-scheduler-footer-actions{padding-top:var(--ha-space-2,8px);flex-wrap:wrap;justify-content:flex-end;margin-top:auto}.ha-vacuum-scheduler-flow-actions{grid-template-columns:repeat(auto-fit,minmax(120px,1fr));width:100%;display:grid}.ha-vacuum-scheduler-flow-actions .ha-vacuum-scheduler-action-button{width:100%;height:44px}.ha-vacuum-scheduler-run-actions{grid-template-columns:repeat(3,minmax(0,1fr))}@container (width<=310px){.ha-vacuum-scheduler-flow-actions .ha-vacuum-scheduler-action-button ha-icon{display:none}}@container (width<=360px){.ha-vacuum-scheduler-run-actions .ha-vacuum-scheduler-action-button ha-icon{display:none}.ha-vacuum-scheduler-run-actions .ha-vacuum-scheduler-action-button{font-size:11px}}.ha-vacuum-scheduler-quick{--accent:var(--ha-color-on-primary-normal,var(--primary-color));--line:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:minmax(0,1fr);gap:16px;display:grid}.ha-vacuum-scheduler-quick button:not(.ha-vacuum-scheduler-action-button){font:inherit;color:var(--accent);cursor:pointer;overflow-wrap:anywhere;background:0 0;border:0;justify-content:center;align-items:center;gap:6px;min-width:0;min-height:40px;padding:4px;font-size:13px;font-weight:500;display:flex}.ha-vacuum-scheduler-quick button:disabled{opacity:.6;cursor:default}.ha-vacuum-scheduler-quick small{color:var(--secondary-text-color);margin-top:3px;font-size:12px;font-weight:400;display:block}.ha-vacuum-scheduler-quick ha-icon{--mdc-icon-size:20px;flex:none}.ha-vacuum-scheduler-quick :is(.quick-heading,.quick-tools,.quick-favorites){justify-content:space-between;align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-quick .quick-heading{min-height:40px;margin:-8px 0 2px}.ha-vacuum-scheduler-quick .quick-heading h3{margin:0}.ha-vacuum-scheduler-quick .quick-favorites{flex-wrap:wrap;justify-content:flex-start}.ha-vacuum-scheduler-quick .quick-favorites button{background:color-mix(in srgb, var(--accent) 10%, transparent);text-align:left;border-radius:22px;max-width:100%;padding:6px 12px}.ha-vacuum-scheduler-quick .quick-rooms,.ha-vacuum-scheduler-quick .quick-modes{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}.ha-vacuum-scheduler-quick .quick-modes{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.ha-vacuum-scheduler-quick .quick-rooms button,.ha-vacuum-scheduler-quick .quick-modes button{color:inherit;border:1px solid var(--line);border-radius:12px}.ha-vacuum-scheduler-quick .quick-rooms button{text-align:left;justify-content:space-between;min-height:64px;padding:10px;font-size:15px}.ha-vacuum-scheduler-quick .quick-rooms ha-icon{color:var(--secondary-text-color)}.ha-vacuum-scheduler-quick .quick-modes button{-webkit-hyphens:auto;hyphens:auto;flex-direction:column;padding:8px 2px;font-size:12px}.ha-vacuum-scheduler-quick button[aria-pressed=true]{border-color:var(--accent);background:color-mix(in srgb, var(--accent) 10%, transparent)}.ha-vacuum-scheduler-quick button[aria-pressed=true] ha-icon{color:var(--accent)}.ha-vacuum-scheduler-quick .ha-vacuum-scheduler-primary-action{border-radius:12px;width:100%;height:48px;font-size:16px}.ha-vacuum-scheduler-quick .ha-vacuum-scheduler-primary-action:disabled{color:var(--secondary-text-color);background:var(--secondary-background-color);opacity:1;border-color:#0000}.ha-vacuum-scheduler-favorite label{gap:6px;font-size:13px;font-weight:500;display:grid}.ha-vacuum-scheduler-favorite p{margin-top:6px}.ha-vacuum-scheduler-favorite [role=alert]{color:var(--error-color)}.ha-vacuum-scheduler-favorite input{font:inherit;color:inherit;border:1px solid var(--ha-color-border-neutral-normal,var(--divider-color));background:0 0;border-radius:8px;flex:1;min-width:0;padding:10px;font-size:16px}.ha-vacuum-scheduler-queue .ha-vacuum-scheduler-section-head-actions{margin-bottom:8px}.ha-vacuum-scheduler-queue summary{cursor:pointer;color:var(--primary-color);padding:14px 0;font-size:14px}.ha-vacuum-scheduler-progress{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border-radius:12px;gap:12px;padding:16px;display:grid}.ha-vacuum-scheduler-progress div{overflow-wrap:anywhere;gap:4px;display:grid}.ha-vacuum-scheduler-progress span{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-progress progress{accent-color:var(--primary-color);width:100%;height:8px}.ha-vacuum-scheduler-run-actions .ha-vacuum-scheduler-action-button{white-space:normal;overflow-wrap:anywhere;min-width:0;padding:0 4px}.ha-vacuum-scheduler-next-cleanup{border-top:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));align-items:center;gap:var(--ha-space-3,12px);min-height:44px;padding-top:var(--ha-space-2,8px);justify-content:space-between;display:flex}.ha-vacuum-scheduler-next-cleanup .ha-vacuum-scheduler-action-button{white-space:normal;flex-shrink:0;max-width:46%}.ha-vacuum-scheduler-next-cleanup>div{align-items:baseline;gap:var(--ha-space-1,4px) var(--ha-space-2,8px);flex-wrap:wrap;min-width:0;display:flex}.ha-vacuum-scheduler-next-cleanup span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-next-cleanup strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px;font-weight:500}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head{margin-bottom:var(--ha-space-2,8px);flex-direction:row;align-items:center}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head>div{min-width:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head-actions-only{justify-content:flex-end}.ha-vacuum-scheduler-active-queue-head p{font-size:12px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-list{gap:6px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border-radius:var(--ha-border-radius-md,8px);gap:var(--ha-space-2,8px);min-height:52px;padding:var(--ha-space-2,8px);border:1px solid #0000}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-running,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-queued{border-color:var(--ha-color-border-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-main{min-width:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-copy strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px;font-weight:600}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-copy span{color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-badge{background:var(--ha-color-fill-primary-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-status-failed{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-queue-step-editable{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr) 40px;display:grid}.ha-vacuum-scheduler-queue-step:not(.ha-vacuum-scheduler-queue-step-editable){grid-template-columns:minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-active-step-actions{gap:var(--ha-space-1,4px);display:flex}.ha-vacuum-scheduler-active-step-actions .ha-vacuum-scheduler-action-button{height:36px;padding-inline:var(--ha-space-2,8px)}.ha-vacuum-scheduler-queue-step[data-dragging=true],.ha-vacuum-scheduler-plan-step[data-dragging=true]{box-shadow:var(--ha-card-box-shadow,0 4px 12px #0000002e);opacity:.82;z-index:2}.ha-vacuum-scheduler-plan-step{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-icon{--mdc-icon-size:25px}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-side{flex-wrap:nowrap;gap:0}.ha-vacuum-scheduler-sort-handle{touch-action:none;border-radius:50%;justify-content:center;align-items:center;width:40px;height:40px}.ha-vacuum-scheduler-sort-handle ha-icon{--mdc-icon-size:22px}.ha-vacuum-scheduler-selected-room-row{border-color:var(--ha-color-border-primary-normal,var(--primary-color));grid-template-columns:40px minmax(0,1fr) 40px;display:grid}.ha-vacuum-scheduler-settings-order-row{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr);display:grid}.ha-vacuum-scheduler-available-room-row{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color))}.ha-vacuum-scheduler-picker-section{gap:6px;display:grid}.ha-vacuum-scheduler-picker-section .ha-vacuum-scheduler-section-head{margin-bottom:0}.ha-vacuum-scheduler-compact-empty{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px dashed var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-secondary,var(--secondary-text-color));min-height:44px;padding:var(--ha-space-2,8px) 10px;align-items:center;font-size:12px;display:flex}.ha-vacuum-scheduler-plan-editor{gap:var(--ha-space-2,8px);display:grid}.ha-vacuum-scheduler-plan-editor .ha-vacuum-scheduler-compact-field{grid-template-columns:74px minmax(0,1fr);min-height:52px}.ha-vacuum-scheduler-touch-segments button{min-height:40px}.ha-vacuum-scheduler-inline-error{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-danger-normal,var(--error-color));border-radius:var(--ha-border-radius-md,8px);gap:var(--ha-space-2,8px);padding:10px;display:grid}.ha-vacuum-scheduler-inline-error-copy{align-items:flex-start;gap:var(--ha-space-2,8px);display:flex}.ha-vacuum-scheduler-inline-error-copy>ha-icon{--mdc-icon-size:22px;color:var(--ha-color-on-danger-normal,var(--error-color));flex:none}.ha-vacuum-scheduler-inline-error-copy>div{gap:2px;display:grid}.ha-vacuum-scheduler-inline-error-copy strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px}.ha-vacuum-scheduler-inline-error-copy span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-inline-error-actions{flex-wrap:wrap;justify-content:flex-end}.ha-vacuum-scheduler-confirmation-backdrop,.ha-vacuum-scheduler-confirmation-viewport{position:absolute;inset:0}.ha-vacuum-scheduler-confirmation-backdrop{background:var(--ha-color-overlay-backdrop,#00000070);border-radius:var(--ha-card-border-radius,var(--ha-border-radius-lg,12px));z-index:30}.ha-vacuum-scheduler-confirmation-viewport{padding:var(--ha-space-4,16px);z-index:31;justify-content:center;align-items:center;display:flex}.ha-vacuum-scheduler-confirmation-dialog{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border:1px solid var(--ha-color-border-neutral-normal,var(--divider-color));border-radius:var(--ha-border-radius-lg,12px);box-shadow:var(--ha-card-box-shadow,0 8px 24px #0000003d);gap:var(--ha-space-3,12px);max-width:320px;padding:var(--ha-space-4,16px);width:100%;display:grid}.ha-vacuum-scheduler-confirmation-dialog>ha-icon{--mdc-icon-size:28px;color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-confirmation-copy{gap:var(--ha-space-1,4px);display:grid}.ha-vacuum-scheduler-confirmation-title,.ha-vacuum-scheduler-confirmation-description{margin:0}.ha-vacuum-scheduler-confirmation-title{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px;font-weight:600}.ha-vacuum-scheduler-confirmation-description{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:13px;line-height:1.4}.ha-vacuum-scheduler-confirmation-actions{gap:var(--ha-space-2,8px);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.ha-vacuum-scheduler-confirmation-actions .ha-vacuum-scheduler-action-button{white-space:normal;width:100%;height:auto;min-height:44px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-confirm-action{background:var(--ha-color-fill-danger-loud-resting,var(--error-color));border-color:var(--ha-color-border-danger-loud,var(--error-color));color:var(--ha-color-on-danger-loud,#fff)}.ha-vacuum-scheduler-settings-tabs{z-index:2;position:sticky;top:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group{background:var(--ha-color-form-background,var(--secondary-background-color));border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button[data-pressed]{background:var(--ha-color-fill-primary-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border:0;border-bottom:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:0;min-height:48px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs button{color:var(--ha-color-text-secondary,var(--secondary-text-color));min-height:48px;padding:0 var(--ha-space-3,12px);background:0 0;border:0;border-bottom:3px solid #0000;border-radius:0;font-size:14px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs button[data-pressed]{border-bottom-color:var(--ha-color-border-primary-normal,var(--primary-color));color:var(--ha-color-on-primary-normal,var(--primary-color));background:0 0}.ha-vacuum-scheduler-settings-rooms,.ha-vacuum-scheduler-settings-rooms .ha-vacuum-scheduler-rooms{gap:var(--ha-space-2,8px);display:grid}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border-color:var(--ha-card-border-color,var(--ha-color-border-neutral-quiet,var(--divider-color)));border-radius:var(--ha-card-border-radius,var(--ha-border-radius-lg,12px));gap:0;padding:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-head{min-height:52px;padding:0 var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-title span{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px}.ha-vacuum-scheduler-room-settings-meta{gap:var(--ha-space-2,8px);grid-template-columns:repeat(2,auto);display:grid}.ha-vacuum-scheduler-room-settings-meta>span{justify-items:end;line-height:1.2;display:grid}.ha-vacuum-scheduler-room-settings-meta small{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:10px}.ha-vacuum-scheduler-room-settings-meta strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:11px;font-weight:500}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-controls{padding-bottom:var(--ha-space-1,4px);grid-template-columns:minmax(0,1fr);gap:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-compact-field{min-height:52px;padding:6px var(--ha-space-3,12px);background:0 0;border-radius:0;grid-template-columns:82px minmax(0,1fr)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-segment-group button{min-height:40px;padding-inline:var(--ha-space-1,4px);font-size:13px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-stepper{grid-template-columns:40px 56px 40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-control{justify-content:flex-end}.ha-vacuum-scheduler-room-schedule-control{align-items:center;gap:var(--ha-space-1,4px);justify-content:flex-end;min-width:0;display:flex}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field{grid-template-columns:74px minmax(0,1fr)}.ha-vacuum-scheduler-room-schedule-control .ha-vacuum-scheduler-room-enabled-switch{margin-inline:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field .ha-vacuum-scheduler-frequency-stepper{grid-template-columns:30px 40px 30px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field button{width:30px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field input,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-field button{width:40px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-field input{width:56px;height:40px}.ha-vacuum-scheduler-settings-preferences{gap:var(--ha-space-3,12px);display:grid}.ha-vacuum-scheduler-preference-row{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);align-items:center;gap:var(--ha-space-3,12px);min-height:56px;padding:var(--ha-space-2,8px) var(--ha-space-3,12px);justify-content:space-between;display:flex}.ha-vacuum-scheduler-preference-row>div{gap:2px;display:grid}.ha-vacuum-scheduler-preference-row strong{font-size:13px}.ha-vacuum-scheduler-preference-row span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-strategy-field{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);min-height:56px;padding:var(--ha-space-2,8px) var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-rows{gap:var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-item{gap:var(--ha-space-2,8px);grid-template-columns:40px 48px minmax(0,1fr) 40px;padding:10px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-add-btn,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-delete-btn,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-item>.ha-vacuum-scheduler-drag-handle{align-items:center;width:40px;min-width:40px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-days button,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-time{min-height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-time{grid-area:1/3;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-days{grid-area:2/1/auto/-1}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch{background:var(--ha-color-fill-neutral-loud-resting,var(--switch-unchecked-track-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch:checked,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch[data-checked]{background:var(--ha-color-fill-primary-loud-resting,var(--switch-checked-track-color))}@media (width<=520px){.ha-vacuum-scheduler-cleaning-plan-card{gap:var(--ha-space-3,12px);padding:var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button{padding-inline:var(--ha-space-2,8px)}.ha-vacuum-scheduler-card-header-actions{gap:var(--ha-space-1,4px)}.ha-vacuum-scheduler-plan-step{grid-template-columns:40px minmax(0,1fr)}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-side{grid-column:2;justify-self:end}.ha-vacuum-scheduler-queue-step.ha-vacuum-scheduler-running{grid-template-columns:minmax(0,1fr)}.ha-vacuum-scheduler-queue-step.ha-vacuum-scheduler-running .ha-vacuum-scheduler-timeline-side{justify-self:stretch}.ha-vacuum-scheduler-active-step-actions,.ha-vacuum-scheduler-active-step-actions .ha-vacuum-scheduler-action-button{flex:1 1 0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-head{padding-block:var(--ha-space-2,8px);align-items:flex-start}.ha-vacuum-scheduler-room-settings-meta{gap:var(--ha-space-1,4px)}}";
// src/ha-client.ts
async function hn(e, t) {
	let n = e?.connection;
	if (!n?.sendMessagePromise) throw Error("Home Assistant websocket API is unavailable.");
	return await n.sendMessagePromise({
		type: "vacuum_scheduler/get_state",
		...t === void 0 ? {} : { scheduler_id: t }
	});
}
async function gn(e) {
	let t = e?.connection;
	if (!t?.sendMessagePromise) throw Error("Home Assistant websocket API is unavailable.");
	return await t.sendMessagePromise({ type: "vacuum_scheduler/list" });
}
async function _n(e, t, n) {
	let r = e?.connection;
	if (!r?.sendMessagePromise) throw Error("Home Assistant websocket API is unavailable.");
	try {
		return await r.sendMessagePromise({
			...t,
			...n === void 0 ? {} : { scheduler_id: n }
		});
	} catch (e) {
		throw e instanceof Object && "code" in e && "message" in e ? Error(String(e.message)) : e;
	}
}
// src/state/backends/home-assistant-scheduler-backend.ts
var vn = (e, t) => t ? e.find((e) => e.scheduler_id === t || e.entity_id === t)?.scheduler_id ?? e[0]?.scheduler_id : e[0]?.scheduler_id, yn = class {
	constructor(e, t) {
		this.listeners = /* @__PURE__ */ new Set(), this.getState = () => this.state, this.updateHass = (e) => {
			this.hass = e, this.resolveAndPublishState();
		}, this.subscribe = (e) => (this.listeners.add(e), e(this.state), () => {
			this.listeners.delete(e);
		}), this.hass = e, this.config = x(t), this.state = this.resolveFromHassState(this.config.selected_scheduler_id);
	}
	async updateGlobal(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/update_global",
			config: t
		});
	}
	async updateRoom(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/update_room",
			room_id: t,
			config: n
		});
	}
	async markRoomClean(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/mark_room_clean",
			room_ids: [t]
		});
	}
	async skipRoomToday(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/skip_rooms_today",
			room_ids: [t]
		});
	}
	async dismissToday(e) {
		return await this.sendCommand(e, { type: "vacuum_scheduler/dismiss_today" });
	}
	async previewPlan(e, t) {
		return await _n(this.hass, {
			type: "vacuum_scheduler/preview_plan",
			room_ids: t
		}, e);
	}
	async startPlan(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/start_plan",
			source: t,
			steps: n
		});
	}
	async appendSteps(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/append_steps",
			run_id: t,
			steps: n
		});
	}
	async reorderPendingSteps(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/reorder_pending_steps",
			run_id: t,
			step_ids: n
		});
	}
	async removePendingStep(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/remove_pending_step",
			run_id: t,
			step_id: n
		});
	}
	async skipCurrentStep(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/skip_current_step",
			run_id: t,
			step_id: n
		});
	}
	async markCurrentStepDone(e, t, n) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/mark_current_step_done",
			run_id: t,
			step_id: n
		});
	}
	async pauseActiveRun(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/pause_run",
			run_id: t
		});
	}
	async resumeActiveRun(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/resume_run",
			run_id: t
		});
	}
	async cancelActiveRun(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/cancel_run",
			run_id: t
		});
	}
	async sendVacuumHome(e, t) {
		return await this.sendCommand(e, {
			type: "vacuum_scheduler/send_home",
			run_id: t
		});
	}
	async sendCommand(e, t) {
		let n = await _n(this.hass, t, e);
		return this.state = {
			...this.state,
			selectedSchedulerId: n.scheduler_id ?? e,
			schedulerState: n,
			loading: !1,
			errorMessage: void 0,
			hasLoadedInitialState: !0
		}, this.notify(), n;
	}
	notify() {
		for (let e of this.listeners) e(this.state);
	}
	resolveAndPublishState() {
		try {
			this.state = this.resolveFromHassState(this.state.selectedSchedulerId), this.notify();
		} catch (e) {
			let t = `Home Assistant state refresh failed: ${this.formatError(e)}`;
			console.error(t, e), this.state = {
				...this.state,
				loading: !1,
				errorMessage: t,
				hasLoadedInitialState: !0
			}, this.notify();
		}
	}
	formatError(e) {
		return e instanceof Error ? e.message : String(e);
	}
	resolveFromHassState(e) {
		let t = this.hass.states, n = this.hass.entities, r = [], i = /* @__PURE__ */ new Map();
		for (let [e, r] of Object.entries(n ?? {})) {
			if (r?.platform !== "vacuum_scheduler") continue;
			let n = r.entity_id ?? e, a = this.readStateAttributes(t?.[n]), o = typeof a?.scheduler_id == "string" ? a.scheduler_id : n, s = typeof a?.vacuum_entity == "string" ? a.vacuum_entity : "";
			i.set(o, {
				entity_id: n,
				scheduler_id: o,
				title: (typeof a?.scheduler_name == "string" ? a.scheduler_name : r.name) ?? o,
				vacuum_entity: s
			});
		}
		for (let [e, n] of Object.entries(t ?? {})) {
			if (!n || typeof n != "object") continue;
			let t = this.readStateAttributes(n);
			if (!t) continue;
			let r = typeof t.scheduler_id == "string" ? t.scheduler_id : "", a = typeof t.vacuum_entity == "string" ? t.vacuum_entity : "";
			r && a && i.set(r, {
				entity_id: e,
				scheduler_id: r,
				title: typeof t.scheduler_name == "string" ? t.scheduler_name : r,
				vacuum_entity: a
			});
		}
		if (r.push(...i.values()), r.length === 0) return {
			config: this.config,
			summaries: r,
			selectedSchedulerId: e,
			schedulerState: void 0,
			loading: !1,
			errorMessage: "No vacuum schedulers are configured.",
			hasLoadedInitialState: !0
		};
		let a = vn(r, e ?? this.config.selected_scheduler_id), o = a === void 0 ? void 0 : this.resolveSchedulerState(t, r, a), s = o === void 0 ? "Selected scheduler is unavailable." : void 0;
		return {
			config: this.config,
			summaries: r,
			selectedSchedulerId: o?.scheduler_id ?? a,
			schedulerState: o,
			loading: !1,
			errorMessage: s,
			hasLoadedInitialState: !0
		};
	}
	readStateAttributes(e) {
		if (!e || typeof e != "object") return;
		let t = e.attributes;
		return t && typeof t == "object" ? t : void 0;
	}
	resolveSchedulerState(e, t, n) {
		let r = t.find((e) => e.scheduler_id === n)?.entity_id, i = this.readStateAttributes(r === void 0 ? void 0 : e?.[r]);
		if (i) return i;
		for (let t of Object.values(e ?? {})) {
			let e = this.readStateAttributes(t);
			if (e?.scheduler_id === n) return e;
		}
	}
}, bn = /* @__PURE__ */ a(((e) => {
	var t = (J(), l(ot));
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useSyncExternalStore, a = t.useRef, o = t.useEffect, s = t.useMemo, c = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, l, u) {
		var d = a(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = s(function() {
			function e(e) {
				if (!i) {
					if (i = !0, a = e, e = l(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return o = t;
					}
					return o = e;
				}
				if (t = o, r(a, e)) return t;
				var n = l(e);
				return u !== void 0 && u(t, n) ? (a = e, t) : (a = e, o = n);
			}
			var i = !1, a, o, s = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, s === null ? void 0 : function() {
				return e(s());
			}];
		}, [
			t,
			n,
			l,
			u
		]);
		var p = i(e, d[0], d[1]);
		return o(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), c(p), p;
	};
})), xn = (/* @__PURE__ */ a(((e, t) => {
	t.exports = bn();
})))(), Sn = [
	["monday", "Mon"],
	["tuesday", "Tue"],
	["wednesday", "Wed"],
	["thursday", "Thu"],
	["friday", "Fri"],
	["saturday", "Sat"],
	["sunday", "Sun"]
], Cn = [
	{
		icon: "mdi:robot-vacuum",
		label: "Vacuum",
		value: "vacuum"
	},
	{
		icon: "mdi:water",
		label: "Mop",
		value: "mop"
	},
	{
		icon: "mdi:robot-vacuum-variant",
		label: "Vacuum + mop",
		value: "vacuum_mop"
	},
	{
		icon: "mdi:water-sync",
		label: "Mop after vacuum",
		value: "mop_after_vacuum"
	}
], wn = [
	1,
	2,
	3,
	4
], Tn = [
	{
		icon: "mdi:fan-speed-1",
		label: "Suction 0",
		value: 0
	},
	{
		icon: "mdi:fan-speed-1",
		label: "Suction 1",
		value: 1
	},
	{
		icon: "mdi:fan-speed-2",
		label: "Suction 2",
		value: 2
	},
	{
		icon: "mdi:fan-speed-3",
		label: "Suction 3",
		value: 3
	}
], En = [
	{
		icon: "mdi:water-outline",
		label: "Water 1",
		value: 1
	},
	{
		icon: "mdi:water",
		label: "Water 2",
		value: 2
	},
	{
		icon: "mdi:waves",
		label: "Water 3",
		value: 3
	},
	{
		icon: "mdi:waves-arrow-up",
		label: "Water 4",
		value: 4
	},
	{
		icon: "mdi:waves-arrow-up",
		label: "Water 5",
		value: 5
	}
], Dn = [{
	label: "Mop each room",
	value: "per_room"
}, {
	label: "Mop after all",
	value: "after_all"
}];
function On(e) {
	if (Array.isArray(e.days)) return e.days;
	let t = e.day;
	return t ? [t] : [];
}
function kn(e) {
	let t = e.trim().match(/^(\d{1,2}):?(\d{2})$/);
	if (!t) return "10:00";
	let n = Math.min(23, Math.max(0, Number(t[1]))), r = Math.min(59, Math.max(0, Number(t[2])));
	return `${n.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}
function An(e, t) {
	let [n = "10", r = "00"] = kn(e).split(":");
	return t === "hour" ? n : r;
}
function jn(e) {
	return Cn.find((t) => t.value === e) ?? Cn[2];
}
function Mn(e) {
	return e === "vacuum" ? "Vac" : e === "mop" ? "Mop" : e === "mop_after_vacuum" ? "M+V" : "V+M";
}
function Nn(e) {
	return e ? e.slice(0, 10) : "Never";
}
function Pn(e, t, n) {
	return e.slice(0, t + 1).filter((e) => e.kind === "mop" && e.room_id === n).length;
}
function Fn(e, t, n) {
	return e.kind === "vacuum" ? `${n("Vacuum")} ×${e.iterations} · ${n("Suction")} ${e.suction_level}` : `${n("Mop pass")} ${t} · ${n("Water")} ${e.water_volume}`;
}
function In(e) {
	switch (e) {
		case "pending": return "pending";
		case "running": return "cleaning";
		case "done": return "done";
		case "skipped": return "skipped";
		case "cancelled": return "cancelled";
		case "failed": return "failed";
	}
}
function Ln(e) {
	switch (e) {
		case "done": return "mdi:check-circle";
		case "skipped": return "mdi:skip-next-circle";
		case "cancelled": return "mdi:close-circle";
		case "failed": return "mdi:alert-circle";
		case "running": return "mdi:play-circle";
		case "pending": return "mdi:circle-outline";
	}
}
function Rn(e) {
	let t = e?.vacuum_status;
	if (!t) return [];
	let n = [
		["State", t.state ?? "unknown"],
		["Mode", t.mode ?? "unknown"],
		["Fan", t.fan ?? "unknown"],
		["Water", t.water ?? "unknown"],
		["Flag", t.status_flag ?? "unknown"],
		["Dock", t.dock_status ?? "unknown"],
		["Battery", t.battery_level ? `${t.battery_level}%` : "unknown"],
		["Mop pad", t.mop_attachment ?? "unknown"]
	];
	return t.error && t.error !== "none" && t.error !== "unknown" && n.push(["Error", t.error]), n;
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
ke();
var zn = Symbol.for("pv"), Bn = 0;
Array.isArray;
function Y(e, t, n, r, i, a) {
	t ||= {};
	var o, s, c = t;
	if ("ref" in c && typeof e != "function") for (s in c = {}, t) s == "ref" ? o = t[s] : c[s] = t[s];
	var l = {
		type: e,
		props: c,
		key: n,
		ref: o,
		__k: null,
		__: null,
		__b: 0,
		__e: null,
		__c: null,
		constructor: zn,
		__v: --Bn,
		__i: -1,
		__u: 0
	};
	return (i || a) && (l.__source = i, l.__self = a), V.vnode && V.vnode(l), l;
}
// src/state/vacuum-scheduler-store.tsx
J();
var Vn = "10:00", Hn = "monday";
function Un() {
	return `schedule-${crypto.randomUUID()}`;
}
var Wn = ue(void 0);
function Gn(e) {
	return e.map((e) => ({
		...e,
		days: [...e.days]
	}));
}
function Kn(e) {
	let t = /* @__PURE__ */ new Set(), n = null, r = {
		config: x(void 0),
		summaries: [],
		selectedSchedulerId: void 0,
		schedulerState: void 0,
		loading: !1,
		errorMessage: void 0,
		hasLoadedInitialState: !1
	}, i = () => {
		t.forEach((e) => {
			e();
		});
	}, a = (e) => {
		r = {
			...r,
			...e(r)
		}, i();
	}, o = (e) => {
		r = {
			config: e.config,
			summaries: [...e.summaries],
			selectedSchedulerId: e.selectedSchedulerId,
			schedulerState: e.schedulerState,
			loading: e.loading,
			errorMessage: e.errorMessage,
			hasLoadedInitialState: e.hasLoadedInitialState
		};
	}, s = () => {
		n === null && (n = e.subscribe((e) => {
			o(e), i();
		}));
	}, c = () => {
		n !== null && (n(), n = null);
	}, l = () => r.selectedSchedulerId ?? r.schedulerState?.scheduler_id, u = async (e) => {
		let t = l();
		if (!t) a(() => ({ errorMessage: "No vacuum scheduler selected." }));
		else {
			a(() => ({
				loading: !0,
				errorMessage: void 0
			}));
			try {
				let n = await e(t);
				return a(() => ({
					schedulerState: n,
					loading: !1,
					errorMessage: void 0
				})), n;
			} catch (e) {
				a(() => ({
					loading: !1,
					errorMessage: e instanceof Error ? e.message : String(e)
				}));
				return;
			}
		}
	}, d = async (t) => await u((n) => e.updateGlobal(n, t)), f = async (e) => await d({ mop_after_vacuum_strategy: e }), p = async (t, n) => await u((r) => e.updateRoom(r, t.id, n)), m = async (e, t, n) => {
		let r = {};
		return r[t] = n, await p(e, r);
	}, h = async (e) => await d({ room_order: e }), g = async (e, t) => await p(e, { frequency_days: Math.max(1, e.frequency_days + t) }), _ = async (t) => await u((n) => e.markRoomClean(n, t.id)), v = async (t) => await u((n) => e.skipRoomToday(n, t.id)), y = async () => await u((t) => e.dismissToday(t)), b = async (t) => {
		let n = l();
		if (!n) return a(() => ({ errorMessage: "No vacuum scheduler selected." })), [];
		a(() => ({
			loading: !0,
			errorMessage: void 0
		}));
		try {
			let r = await e.previewPlan(n, t);
			return a(() => ({ loading: !1 })), r;
		} catch (e) {
			return a(() => ({
				loading: !1,
				errorMessage: e instanceof Error ? e.message : String(e)
			})), [];
		}
	}, S = async (t, n) => await u((r) => e.startPlan(r, t, n)), C = async (e) => {
		let t = await b(e);
		return t.length === 0 ? void 0 : await S("custom", t);
	}, w = async () => {
		let e = r.schedulerState?.due_room_ids ?? [], t = await b(e);
		return t.length === 0 ? void 0 : await S("due", t);
	}, T = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((r) => e.appendSteps(r, n, t));
	}, E = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((r) => e.reorderPendingSteps(r, n, t));
	}, D = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((r) => e.removePendingStep(r, n, t));
	}, O = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((r) => e.skipCurrentStep(r, n, t));
	}, k = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((r) => e.markCurrentStepDone(r, n, t));
	}, A = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((n) => e.pauseActiveRun(n, t));
	}, j = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((n) => e.resumeActiveRun(n, t));
	}, M = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((n) => e.cancelActiveRun(n, t));
	}, N = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) a(() => ({ errorMessage: "No cleaning run is active." }));
		else return await u((n) => e.sendVacuumHome(n, t));
	}, P = async (e) => await d({ schedule: Gn(e) }), F = {
		selectScheduler: (e) => a(() => ({ selectedSchedulerId: e })),
		dismissError: () => a(() => ({ errorMessage: void 0 })),
		updateGlobal: d,
		updateMopAfterVacuumStrategy: f,
		updateRoom: p,
		updateRoomValue: m,
		updateRoomOrder: h,
		stepFrequencyDays: g,
		markRoomClean: _,
		skipRoomToday: v,
		dismissToday: y,
		cleanSelectedRooms: C,
		cleanDue: w,
		previewPlan: b,
		startPlan: S,
		appendSteps: T,
		reorderPendingSteps: E,
		removePendingStep: D,
		skipCurrentStep: O,
		markCurrentStepDone: k,
		pauseActiveRun: A,
		resumeActiveRun: j,
		cancelActiveRun: M,
		sendVacuumHome: N,
		schedule: {
			addSchedule: async () => await P([...Gn(r.schedulerState?.schedule ?? []), {
				id: Un(),
				enabled: !0,
				days: [Hn],
				time: Vn
			}]),
			removeSchedule: async (e) => await P(Gn(r.schedulerState?.schedule ?? []).filter((t) => t.id !== e)),
			reorderSchedule: async (e, t) => {
				let n = Gn(r.schedulerState?.schedule ?? []), i = n.findIndex((t) => t.id === e), a = n.findIndex((e) => e.id === t);
				if (i === -1 || a === -1 || i === a) return r.schedulerState;
				let o = [...n], s = o.splice(i, 1)[0];
				return s ? (o.splice(a, 0, s), await P(o)) : r.schedulerState;
			},
			toggleScheduleDay: async (e, t) => {
				let n = Gn(r.schedulerState?.schedule ?? []).map((n) => {
					if (n.id !== e) return n;
					let r = new Set(n.days);
					return r.has(t) ? r.delete(t) : r.add(t), {
						...n,
						days: [...r]
					};
				});
				return await P(n);
			},
			updateScheduleEnabled: async (e, t) => await P(Gn(r.schedulerState?.schedule ?? []).map((n) => n.id === e ? {
				...n,
				enabled: t
			} : n)),
			updateScheduleTimePart: async (e, t, n) => {
				let i = Gn(r.schedulerState?.schedule ?? []).map((r) => {
					if (r.id !== e) return r;
					let [i, a] = kn(r.time).split(":");
					return {
						...r,
						time: t === "hour" ? `${An(n, "hour")}:${a}` : `${i}:${An(n, "minute")}`
					};
				});
				return await P(i);
			}
		}
	};
	try {
		o(e.getState()), i();
	} catch (e) {
		a(() => ({
			loading: !1,
			hasLoadedInitialState: !0,
			errorMessage: e instanceof Error ? e.message : String(e)
		}));
	}
	return {
		getSnapshot: () => r,
		subscribe: (e) => (t.add(e), t.size === 1 && s(), () => {
			t.delete(e), t.size === 0 && c();
		}),
		dispose: () => {
			c(), t.clear();
		},
		actions: F
	};
}
function qn({ store: e, children: t }) {
	return /* @__PURE__ */ Y(Wn.Provider, {
		value: e,
		children: t
	});
}
function Jn() {
	let e = Pe(Wn);
	if (!e) throw Error("useVacuumSchedulerCardStore must be used within VacuumSchedulerCardStoreProvider");
	return e;
}
function Yn(e, t) {
	let n = Jn();
	return (0, xn.useSyncExternalStoreWithSelector)(n.subscribe, n.getSnapshot, void 0, e, t);
}
// node_modules/.pnpm/@dnd-kit+utilities@3.2.2_@preact+compat@18.3.2_preact@11.3.0_/node_modules/@dnd-kit/utilities/dist/utilities.esm.js
J();
function Xn() {
	var e = [...arguments];
	return K(() => (t) => {
		e.forEach((e) => e(t));
	}, e);
}
var Zn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function Qn(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function $n(e) {
	return "nodeType" in e;
}
function er(e) {
	return e ? Qn(e) ? e : $n(e) ? e.ownerDocument?.defaultView ?? window : window : window;
}
function tr(e) {
	let { Document: t } = er(e);
	return e instanceof t;
}
function nr(e) {
	return !Qn(e) && e instanceof er(e).HTMLElement;
}
function rr(e) {
	return e instanceof er(e).SVGElement;
}
function ir(e) {
	return e ? Qn(e) ? e.document : $n(e) ? tr(e) ? e : nr(e) || rr(e) ? e.ownerDocument : document : document : document;
}
var ar = Zn ? Me : W;
function or(e) {
	let t = G(e);
	return ar(() => {
		t.current = e;
	}), q(function() {
		var e = [...arguments];
		return t.current == null ? void 0 : t.current(...e);
	}, []);
}
function sr() {
	let e = G(null);
	return [q((t, n) => {
		e.current = setInterval(t, n);
	}, []), q(() => {
		e.current !== null && (clearInterval(e.current), e.current = null);
	}, [])];
}
function cr(e, t) {
	t === void 0 && (t = [e]);
	let n = G(e);
	return ar(() => {
		n.current !== e && (n.current = e);
	}, t), n;
}
function lr(e, t) {
	let n = G();
	return K(() => {
		let t = e(n.current);
		return n.current = t, t;
	}, [...t]);
}
function ur(e) {
	let t = or(e), n = G(null);
	return [n, q((e) => {
		e !== n.current && t?.(e, n.current), n.current = e;
	}, [])];
}
function dr(e) {
	let t = G();
	return W(() => {
		t.current = e;
	}, [e]), t.current;
}
var fr = {};
function pr(e, t) {
	return K(() => {
		if (t) return t;
		let n = fr[e] == null ? 0 : fr[e] + 1;
		return fr[e] = n, e + "-" + n;
	}, [e, t]);
}
function mr(e) {
	return function(t) {
		return [...arguments].slice(1).reduce((t, n) => {
			let r = Object.entries(n);
			for (let [n, i] of r) {
				let r = t[n];
				r != null && (t[n] = r + e * i);
			}
			return t;
		}, { ...t });
	};
}
var hr = /*#__PURE__*/ mr(1), gr = /*#__PURE__*/ mr(-1);
function _r(e) {
	return "clientX" in e && "clientY" in e;
}
function vr(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = er(e.target);
	return t && e instanceof t;
}
function yr(e) {
	if (!e) return !1;
	let { TouchEvent: t } = er(e.target);
	return t && e instanceof t;
}
function br(e) {
	if (yr(e)) {
		if (e.touches && e.touches.length) {
			let { clientX: t, clientY: n } = e.touches[0];
			return {
				x: t,
				y: n
			};
		}
		if (e.changedTouches && e.changedTouches.length) {
			let { clientX: t, clientY: n } = e.changedTouches[0];
			return {
				x: t,
				y: n
			};
		}
	}
	return _r(e) ? {
		x: e.clientX,
		y: e.clientY
	} : null;
}
var xr = /*#__PURE__*/ Object.freeze({
	Translate: { toString(e) {
		if (!e) return;
		let { x: t, y: n } = e;
		return "translate3d(" + (t ? Math.round(t) : 0) + "px, " + (n ? Math.round(n) : 0) + "px, 0)";
	} },
	Scale: { toString(e) {
		if (!e) return;
		let { scaleX: t, scaleY: n } = e;
		return "scaleX(" + t + ") scaleY(" + n + ")";
	} },
	Transform: { toString(e) {
		if (e) return [xr.Translate.toString(e), xr.Scale.toString(e)].join(" ");
	} },
	Transition: { toString(e) {
		let { property: t, duration: n, easing: r } = e;
		return t + " " + n + "ms " + r;
	} }
}), Sr = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function Cr(e) {
	return e.matches(Sr) ? e : e.querySelector(Sr);
}
// node_modules/.pnpm/@dnd-kit+accessibility@3.1.1_@preact+compat@18.3.2_preact@11.3.0_/node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js
J();
var wr = { display: "none" };
function Tr(e) {
	let { id: t, value: n } = e;
	return rn.createElement("div", {
		id: t,
		style: wr
	}, n);
}
function Er(e) {
	let { id: t, announcement: n, ariaLiveType: r = "assertive" } = e;
	return rn.createElement("div", {
		id: t,
		style: {
			position: "fixed",
			top: 0,
			left: 0,
			width: 1,
			height: 1,
			margin: -1,
			border: 0,
			padding: 0,
			overflow: "hidden",
			clip: "rect(0 0 0 0)",
			clipPath: "inset(100%)",
			whiteSpace: "nowrap"
		},
		role: "status",
		"aria-live": r,
		"aria-atomic": !0
	}, n);
}
function Dr() {
	let [e, t] = U("");
	return {
		announce: q((e) => {
			e != null && t(e);
		}, []),
		announcement: e
	};
}
// node_modules/.pnpm/@dnd-kit+core@6.3.1_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0_/node_modules/@dnd-kit/core/dist/core.esm.js
J();
var Or = /*#__PURE__*/ ue(null);
function kr(e) {
	let t = Pe(Or);
	W(() => {
		if (!t) throw Error("useDndMonitor must be used within a children of <DndContext>");
		return t(e);
	}, [e, t]);
}
function Ar() {
	let [e] = U(() => /* @__PURE__ */ new Set()), t = q((t) => (e.add(t), () => e.delete(t)), [e]);
	return [q((t) => {
		let { type: n, event: r } = t;
		e.forEach((e) => e[n]?.call(e, r));
	}, [e]), t];
}
var jr = { draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  " }, Mr = {
	onDragStart(e) {
		let { active: t } = e;
		return "Picked up draggable item " + t.id + ".";
	},
	onDragOver(e) {
		let { active: t, over: n } = e;
		return n ? "Draggable item " + t.id + " was moved over droppable area " + n.id + "." : "Draggable item " + t.id + " is no longer over a droppable area.";
	},
	onDragEnd(e) {
		let { active: t, over: n } = e;
		return n ? "Draggable item " + t.id + " was dropped over droppable area " + n.id : "Draggable item " + t.id + " was dropped.";
	},
	onDragCancel(e) {
		let { active: t } = e;
		return "Dragging was cancelled. Draggable item " + t.id + " was dropped.";
	}
};
function Nr(e) {
	let { announcements: t = Mr, container: n, hiddenTextDescribedById: r, screenReaderInstructions: i = jr } = e, { announce: a, announcement: o } = Dr(), s = pr("DndLiveRegion"), [c, l] = U(!1);
	if (W(() => {
		l(!0);
	}, []), kr(K(() => ({
		onDragStart(e) {
			let { active: n } = e;
			a(t.onDragStart({ active: n }));
		},
		onDragMove(e) {
			let { active: n, over: r } = e;
			t.onDragMove && a(t.onDragMove({
				active: n,
				over: r
			}));
		},
		onDragOver(e) {
			let { active: n, over: r } = e;
			a(t.onDragOver({
				active: n,
				over: r
			}));
		},
		onDragEnd(e) {
			let { active: n, over: r } = e;
			a(t.onDragEnd({
				active: n,
				over: r
			}));
		},
		onDragCancel(e) {
			let { active: n, over: r } = e;
			a(t.onDragCancel({
				active: n,
				over: r
			}));
		}
	}), [a, t])), !c) return null;
	let u = rn.createElement(rn.Fragment, null, rn.createElement(Tr, {
		id: r,
		value: i.draggable
	}), rn.createElement(Er, {
		id: s,
		announcement: o
	}));
	return n ? ht(u, n) : u;
}
var Pr;
(function(e) {
	e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(Pr ||= {});
function Fr() {}
function Ir(e, t) {
	return K(() => ({
		sensor: e,
		options: t ?? {}
	}), [e, t]);
}
function Lr() {
	var e = [...arguments];
	return K(() => [...e].filter((e) => e != null), [...e]);
}
var Rr = /*#__PURE__*/ Object.freeze({
	x: 0,
	y: 0
});
function zr(e, t) {
	return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function Br(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return n - r;
}
function Vr(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return r - n;
}
function Hr(e) {
	let { left: t, top: n, height: r, width: i } = e;
	return [
		{
			x: t,
			y: n
		},
		{
			x: t + i,
			y: n
		},
		{
			x: t,
			y: n + r
		},
		{
			x: t + i,
			y: n + r
		}
	];
}
function Ur(e, t) {
	if (!e || e.length === 0) return null;
	let [n] = e;
	return t ? n[t] : n;
}
function Wr(e, t, n) {
	return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
		x: t + e.width * .5,
		y: n + e.height * .5
	};
}
var Gr = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = Wr(t, t.left, t.top), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = zr(Wr(r), i);
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return a.sort(Br);
}, Kr = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = Hr(t), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = Hr(r), o = i.reduce((e, t, r) => e + zr(n[r], t), 0), s = Number((o / 4).toFixed(4));
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: s
				}
			});
		}
	}
	return a.sort(Br);
};
function qr(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	if (r < i && n < a) {
		let n = t.width * t.height, r = e.width * e.height, i = o * s, a = i / (n + r - i);
		return Number(a.toFixed(4));
	}
	return 0;
}
var Jr = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = [];
	for (let e of r) {
		let { id: r } = e, a = n.get(r);
		if (a) {
			let n = qr(a, t);
			n > 0 && i.push({
				id: r,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return i.sort(Vr);
};
function Yr(e, t, n) {
	return {
		...e,
		scaleX: t && n ? t.width / n.width : 1,
		scaleY: t && n ? t.height / n.height : 1
	};
}
function Xr(e, t) {
	return e && t ? {
		x: e.left - t.left,
		y: e.top - t.top
	} : Rr;
}
function Zr(e) {
	return function(t) {
		return [...arguments].slice(1).reduce((t, n) => ({
			...t,
			top: t.top + e * n.y,
			bottom: t.bottom + e * n.y,
			left: t.left + e * n.x,
			right: t.right + e * n.x
		}), { ...t });
	};
}
var Qr = /*#__PURE__*/ Zr(1);
function $r(e) {
	if (e.startsWith("matrix3d(")) {
		let t = e.slice(9, -1).split(/, /);
		return {
			x: +t[12],
			y: +t[13],
			scaleX: +t[0],
			scaleY: +t[5]
		};
	}
	if (e.startsWith("matrix(")) {
		let t = e.slice(7, -1).split(/, /);
		return {
			x: +t[4],
			y: +t[5],
			scaleX: +t[0],
			scaleY: +t[3]
		};
	}
	return null;
}
function ei(e, t, n) {
	let r = $r(t);
	if (!r) return e;
	let { scaleX: i, scaleY: a, x: o, y: s } = r, c = e.left - o - (1 - i) * parseFloat(n), l = e.top - s - (1 - a) * parseFloat(n.slice(n.indexOf(" ") + 1)), u = i ? e.width / i : e.width, d = a ? e.height / a : e.height;
	return {
		width: u,
		height: d,
		top: l,
		right: c + u,
		bottom: l + d,
		left: c
	};
}
var ti = { ignoreTransform: !1 };
function ni(e, t) {
	t === void 0 && (t = ti);
	let n = e.getBoundingClientRect();
	if (t.ignoreTransform) {
		let { transform: t, transformOrigin: r } = er(e).getComputedStyle(e);
		t && (n = ei(n, t, r));
	}
	let { top: r, left: i, width: a, height: o, bottom: s, right: c } = n;
	return {
		top: r,
		left: i,
		width: a,
		height: o,
		bottom: s,
		right: c
	};
}
function ri(e) {
	return ni(e, { ignoreTransform: !0 });
}
function ii(e) {
	let t = e.innerWidth, n = e.innerHeight;
	return {
		top: 0,
		left: 0,
		right: t,
		bottom: n,
		width: t,
		height: n
	};
}
function ai(e, t) {
	return t === void 0 && (t = er(e).getComputedStyle(e)), t.position === "fixed";
}
function oi(e, t) {
	t === void 0 && (t = er(e).getComputedStyle(e));
	let n = /(auto|scroll|overlay)/;
	return [
		"overflow",
		"overflowX",
		"overflowY"
	].some((e) => {
		let r = t[e];
		return typeof r == "string" && n.test(r);
	});
}
function si(e, t) {
	let n = [];
	function r(i) {
		if (t != null && n.length >= t || !i) return n;
		if (tr(i) && i.scrollingElement != null && !n.includes(i.scrollingElement)) return n.push(i.scrollingElement), n;
		if (!nr(i) || rr(i) || n.includes(i)) return n;
		let a = er(e).getComputedStyle(i);
		return i !== e && oi(i, a) && n.push(i), ai(i, a) ? n : r(i.parentNode);
	}
	return e ? r(e) : n;
}
function ci(e) {
	let [t] = si(e, 1);
	return t ?? null;
}
function li(e) {
	return !Zn || !e ? null : Qn(e) ? e : $n(e) ? tr(e) || e === ir(e).scrollingElement ? window : nr(e) ? e : null : null;
}
function ui(e) {
	return Qn(e) ? e.scrollX : e.scrollLeft;
}
function di(e) {
	return Qn(e) ? e.scrollY : e.scrollTop;
}
function fi(e) {
	return {
		x: ui(e),
		y: di(e)
	};
}
var pi;
(function(e) {
	e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(pi ||= {});
function mi(e) {
	return !Zn || !e ? !1 : e === document.scrollingElement;
}
function hi(e) {
	let t = {
		x: 0,
		y: 0
	}, n = mi(e) ? {
		height: window.innerHeight,
		width: window.innerWidth
	} : {
		height: e.clientHeight,
		width: e.clientWidth
	}, r = {
		x: e.scrollWidth - n.width,
		y: e.scrollHeight - n.height
	};
	return {
		isTop: e.scrollTop <= t.y,
		isLeft: e.scrollLeft <= t.x,
		isBottom: e.scrollTop >= r.y,
		isRight: e.scrollLeft >= r.x,
		maxScroll: r,
		minScroll: t
	};
}
var gi = {
	x: .2,
	y: .2
};
function _i(e, t, n, r, i) {
	let { top: a, left: o, right: s, bottom: c } = n;
	r === void 0 && (r = 10), i === void 0 && (i = gi);
	let { isTop: l, isBottom: u, isLeft: d, isRight: f } = hi(e), p = {
		x: 0,
		y: 0
	}, m = {
		x: 0,
		y: 0
	}, h = {
		height: t.height * i.y,
		width: t.width * i.x
	};
	return !l && a <= t.top + h.height ? (p.y = pi.Backward, m.y = r * Math.abs((t.top + h.height - a) / h.height)) : !u && c >= t.bottom - h.height && (p.y = pi.Forward, m.y = r * Math.abs((t.bottom - h.height - c) / h.height)), !f && s >= t.right - h.width ? (p.x = pi.Forward, m.x = r * Math.abs((t.right - h.width - s) / h.width)) : !d && o <= t.left + h.width && (p.x = pi.Backward, m.x = r * Math.abs((t.left + h.width - o) / h.width)), {
		direction: p,
		speed: m
	};
}
function vi(e) {
	if (e === document.scrollingElement) {
		let { innerWidth: e, innerHeight: t } = window;
		return {
			top: 0,
			left: 0,
			right: e,
			bottom: t,
			width: e,
			height: t
		};
	}
	let { top: t, left: n, right: r, bottom: i } = e.getBoundingClientRect();
	return {
		top: t,
		left: n,
		right: r,
		bottom: i,
		width: e.clientWidth,
		height: e.clientHeight
	};
}
function yi(e) {
	return e.reduce((e, t) => hr(e, fi(t)), Rr);
}
function bi(e) {
	return e.reduce((e, t) => e + ui(t), 0);
}
function xi(e) {
	return e.reduce((e, t) => e + di(t), 0);
}
function Si(e, t) {
	if (t === void 0 && (t = ni), !e) return;
	let { top: n, left: r, bottom: i, right: a } = t(e);
	ci(e) && (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
		block: "center",
		inline: "center"
	});
}
var Ci = [[
	"x",
	["left", "right"],
	bi
], [
	"y",
	["top", "bottom"],
	xi
]], wi = class {
	constructor(e, t) {
		this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
		let n = si(t), r = yi(n);
		this.rect = { ...e }, this.width = e.width, this.height = e.height;
		for (let [e, t, i] of Ci) for (let a of t) Object.defineProperty(this, a, {
			get: () => {
				let t = i(n), o = r[e] - t;
				return this.rect[a] + o;
			},
			enumerable: !0
		});
		Object.defineProperty(this, "rect", { enumerable: !1 });
	}
}, Ti = class {
	constructor(e) {
		this.target = void 0, this.listeners = [], this.removeAll = () => {
			this.listeners.forEach((e) => this.target?.removeEventListener(...e));
		}, this.target = e;
	}
	add(e, t, n) {
		var r;
		(r = this.target) == null || r.addEventListener(e, t, n), this.listeners.push([
			e,
			t,
			n
		]);
	}
};
function Ei(e) {
	let { EventTarget: t } = er(e);
	return e instanceof t ? e : ir(e);
}
function Di(e, t) {
	let n = Math.abs(e.x), r = Math.abs(e.y);
	return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t && r > t.y;
}
var Oi;
(function(e) {
	e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(Oi ||= {});
function ki(e) {
	e.preventDefault();
}
function Ai(e) {
	e.stopPropagation();
}
var ji;
(function(e) {
	e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(ji ||= {});
var Mi = {
	start: [ji.Space, ji.Enter],
	cancel: [ji.Esc],
	end: [
		ji.Space,
		ji.Enter,
		ji.Tab
	]
}, Ni = (e, t) => {
	let { currentCoordinates: n } = t;
	switch (e.code) {
		case ji.Right: return {
			...n,
			x: n.x + 25
		};
		case ji.Left: return {
			...n,
			x: n.x - 25
		};
		case ji.Down: return {
			...n,
			y: n.y + 25
		};
		case ji.Up: return {
			...n,
			y: n.y - 25
		};
	}
}, Pi = class {
	constructor(e) {
		this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = e;
		let { event: { target: t } } = e;
		this.props = e, this.listeners = new Ti(ir(t)), this.windowListeners = new Ti(er(t)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
	}
	attach() {
		this.handleStart(), this.windowListeners.add(Oi.Resize, this.handleCancel), this.windowListeners.add(Oi.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(Oi.Keydown, this.handleKeyDown));
	}
	handleStart() {
		let { activeNode: e, onStart: t } = this.props, n = e.node.current;
		n && Si(n), t(Rr);
	}
	handleKeyDown(e) {
		if (vr(e)) {
			let { active: t, context: n, options: r } = this.props, { keyboardCodes: i = Mi, coordinateGetter: a = Ni, scrollBehavior: o = "smooth" } = r, { code: s } = e;
			if (i.end.includes(s)) {
				this.handleEnd(e);
				return;
			}
			if (i.cancel.includes(s)) {
				this.handleCancel(e);
				return;
			}
			let { collisionRect: c } = n.current, l = c ? {
				x: c.left,
				y: c.top
			} : Rr;
			this.referenceCoordinates ||= l;
			let u = a(e, {
				active: t,
				context: n.current,
				currentCoordinates: l
			});
			if (u) {
				let t = gr(u, l), r = {
					x: 0,
					y: 0
				}, { scrollableAncestors: i } = n.current;
				for (let n of i) {
					let i = e.code, { isTop: a, isRight: s, isLeft: c, isBottom: l, maxScroll: d, minScroll: f } = hi(n), p = vi(n), m = {
						x: Math.min(i === ji.Right ? p.right - p.width / 2 : p.right, Math.max(i === ji.Right ? p.left : p.left + p.width / 2, u.x)),
						y: Math.min(i === ji.Down ? p.bottom - p.height / 2 : p.bottom, Math.max(i === ji.Down ? p.top : p.top + p.height / 2, u.y))
					}, h = i === ji.Right && !s || i === ji.Left && !c, g = i === ji.Down && !l || i === ji.Up && !a;
					if (h && m.x !== u.x) {
						let e = n.scrollLeft + t.x, a = i === ji.Right && e <= d.x || i === ji.Left && e >= f.x;
						if (a && !t.y) {
							n.scrollTo({
								left: e,
								behavior: o
							});
							return;
						}
						r.x = a ? n.scrollLeft - e : i === ji.Right ? n.scrollLeft - d.x : n.scrollLeft - f.x, r.x && n.scrollBy({
							left: -r.x,
							behavior: o
						});
						break;
					}
					if (g && m.y !== u.y) {
						let e = n.scrollTop + t.y, a = i === ji.Down && e <= d.y || i === ji.Up && e >= f.y;
						if (a && !t.x) {
							n.scrollTo({
								top: e,
								behavior: o
							});
							return;
						}
						r.y = a ? n.scrollTop - e : i === ji.Down ? n.scrollTop - d.y : n.scrollTop - f.y, r.y && n.scrollBy({
							top: -r.y,
							behavior: o
						});
						break;
					}
				}
				this.handleMove(e, hr(gr(u, this.referenceCoordinates), r));
			}
		}
	}
	handleMove(e, t) {
		let { onMove: n } = this.props;
		e.preventDefault(), n(t);
	}
	handleEnd(e) {
		let { onEnd: t } = this.props;
		e.preventDefault(), this.detach(), t();
	}
	handleCancel(e) {
		let { onCancel: t } = this.props;
		e.preventDefault(), this.detach(), t();
	}
	detach() {
		this.listeners.removeAll(), this.windowListeners.removeAll();
	}
};
Pi.activators = [{
	eventName: "onKeyDown",
	handler: (e, t, n) => {
		let { keyboardCodes: r = Mi, onActivation: i } = t, { active: a } = n, { code: o } = e.nativeEvent;
		if (r.start.includes(o)) {
			let t = a.activatorNode.current;
			return t && e.target !== t ? !1 : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
		}
		return !1;
	}
}];
function Fi(e) {
	return !!(e && "distance" in e);
}
function Ii(e) {
	return !!(e && "delay" in e);
}
var Li = class {
	constructor(e, t, n) {
		n === void 0 && (n = Ei(e.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = e, this.events = t;
		let { event: r } = e, { target: i } = r;
		this.props = e, this.events = t, this.document = ir(i), this.documentListeners = new Ti(this.document), this.listeners = new Ti(n), this.windowListeners = new Ti(er(i)), this.initialCoordinates = br(r) ?? Rr, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
	}
	attach() {
		let { events: e, props: { options: { activationConstraint: t, bypassActivationConstraint: n } } } = this;
		if (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }), this.listeners.add(e.end.name, this.handleEnd), e.cancel && this.listeners.add(e.cancel.name, this.handleCancel), this.windowListeners.add(Oi.Resize, this.handleCancel), this.windowListeners.add(Oi.DragStart, ki), this.windowListeners.add(Oi.VisibilityChange, this.handleCancel), this.windowListeners.add(Oi.ContextMenu, ki), this.documentListeners.add(Oi.Keydown, this.handleKeydown), t) {
			if (n != null && n({
				event: this.props.event,
				activeNode: this.props.activeNode,
				options: this.props.options
			})) return this.handleStart();
			if (Ii(t)) {
				this.timeoutId = setTimeout(this.handleStart, t.delay), this.handlePending(t);
				return;
			}
			if (Fi(t)) {
				this.handlePending(t);
				return;
			}
		}
		this.handleStart();
	}
	detach() {
		this.listeners.removeAll(), this.windowListeners.removeAll(), setTimeout(this.documentListeners.removeAll, 50), this.timeoutId !== null && (clearTimeout(this.timeoutId), this.timeoutId = null);
	}
	handlePending(e, t) {
		let { active: n, onPending: r } = this.props;
		r(n, e, this.initialCoordinates, t);
	}
	handleStart() {
		let { initialCoordinates: e } = this, { onStart: t } = this.props;
		e && (this.activated = !0, this.documentListeners.add(Oi.Click, Ai, { capture: !0 }), this.removeTextSelection(), this.documentListeners.add(Oi.SelectionChange, this.removeTextSelection), t(e));
	}
	handleMove(e) {
		let { activated: t, initialCoordinates: n, props: r } = this, { onMove: i, options: { activationConstraint: a } } = r;
		if (!n) return;
		let o = br(e) ?? Rr, s = gr(n, o);
		if (!t && a) {
			if (Fi(a)) {
				if (a.tolerance != null && Di(s, a.tolerance)) return this.handleCancel();
				if (Di(s, a.distance)) return this.handleStart();
			}
			if (Ii(a) && Di(s, a.tolerance)) return this.handleCancel();
			this.handlePending(a, s);
		} else e.cancelable && e.preventDefault(), i(o);
	}
	handleEnd() {
		let { onAbort: e, onEnd: t } = this.props;
		this.detach(), this.activated || e(this.props.active), t();
	}
	handleCancel() {
		let { onAbort: e, onCancel: t } = this.props;
		this.detach(), this.activated || e(this.props.active), t();
	}
	handleKeydown(e) {
		e.code === ji.Esc && this.handleCancel();
	}
	removeTextSelection() {
		var e;
		(e = this.document.getSelection()) == null || e.removeAllRanges();
	}
}, Ri = {
	cancel: { name: "pointercancel" },
	move: { name: "pointermove" },
	end: { name: "pointerup" }
}, zi = class extends Li {
	constructor(e) {
		let { event: t } = e, n = ir(t.target);
		super(e, Ri, n);
	}
};
zi.activators = [{
	eventName: "onPointerDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
	}
}];
var Bi = {
	move: { name: "mousemove" },
	end: { name: "mouseup" }
}, Vi;
(function(e) {
	e[e.RightClick = 2] = "RightClick";
})(Vi ||= {});
var Hi = class extends Li {
	constructor(e) {
		super(e, Bi, ir(e.event.target));
	}
};
Hi.activators = [{
	eventName: "onMouseDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return n.button !== Vi.RightClick && (r?.({ event: n }), !0);
	}
}];
var Ui = {
	cancel: { name: "touchcancel" },
	move: { name: "touchmove" },
	end: { name: "touchend" }
}, Wi = class extends Li {
	constructor(e) {
		super(e, Ui);
	}
	static setup() {
		return window.addEventListener(Ui.move.name, e, {
			capture: !1,
			passive: !1
		}), function() {
			window.removeEventListener(Ui.move.name, e);
		};
		function e() {}
	}
};
Wi.activators = [{
	eventName: "onTouchStart",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t, { touches: i } = n;
		return i.length > 1 ? !1 : (r?.({ event: n }), !0);
	}
}];
var Gi;
(function(e) {
	e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(Gi ||= {});
var Ki;
(function(e) {
	e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(Ki ||= {});
function qi(e) {
	let { acceleration: t, activator: n = Gi.Pointer, canScroll: r, draggingRect: i, enabled: a, interval: o = 5, order: s = Ki.TreeOrder, pointerCoordinates: c, scrollableAncestors: l, scrollableAncestorRects: u, delta: d, threshold: f } = e, p = Yi({
		delta: d,
		disabled: !a
	}), [m, h] = sr(), g = G({
		x: 0,
		y: 0
	}), _ = G({
		x: 0,
		y: 0
	}), v = K(() => {
		switch (n) {
			case Gi.Pointer: return c ? {
				top: c.y,
				bottom: c.y,
				left: c.x,
				right: c.x
			} : null;
			case Gi.DraggableRect: return i;
		}
	}, [
		n,
		i,
		c
	]), y = G(null), b = q(() => {
		let e = y.current;
		if (!e) return;
		let t = g.current.x * _.current.x, n = g.current.y * _.current.y;
		e.scrollBy(t, n);
	}, []), x = K(() => s === Ki.TreeOrder ? [...l].reverse() : l, [s, l]);
	W(() => {
		if (!a || !l.length || !v) h();
		else {
			for (let e of x) {
				if (r?.(e) === !1) continue;
				let n = l.indexOf(e), i = u[n];
				if (!i) continue;
				let { direction: a, speed: s } = _i(e, i, v, t, f);
				for (let e of ["x", "y"]) p[e][a[e]] || (s[e] = 0, a[e] = 0);
				if (s.x > 0 || s.y > 0) {
					h(), y.current = e, m(b, o), g.current = s, _.current = a;
					return;
				}
			}
			g.current = {
				x: 0,
				y: 0
			}, _.current = {
				x: 0,
				y: 0
			}, h();
		}
	}, [
		t,
		b,
		r,
		h,
		a,
		o,
		JSON.stringify(v),
		JSON.stringify(p),
		m,
		l,
		x,
		u,
		JSON.stringify(f)
	]);
}
var Ji = {
	x: {
		[pi.Backward]: !1,
		[pi.Forward]: !1
	},
	y: {
		[pi.Backward]: !1,
		[pi.Forward]: !1
	}
};
function Yi(e) {
	let { delta: t, disabled: n } = e, r = dr(t);
	return lr((e) => {
		if (n || !r || !e) return Ji;
		let i = {
			x: Math.sign(t.x - r.x),
			y: Math.sign(t.y - r.y)
		};
		return {
			x: {
				[pi.Backward]: e.x[pi.Backward] || i.x === -1,
				[pi.Forward]: e.x[pi.Forward] || i.x === 1
			},
			y: {
				[pi.Backward]: e.y[pi.Backward] || i.y === -1,
				[pi.Forward]: e.y[pi.Forward] || i.y === 1
			}
		};
	}, [
		n,
		t,
		r
	]);
}
function Xi(e, t) {
	let n = t == null ? void 0 : e.get(t), r = n ? n.node.current : null;
	return lr((e) => t == null ? null : r ?? e ?? null, [r, t]);
}
function Zi(e, t) {
	return K(() => e.reduce((e, n) => {
		let { sensor: r } = n, i = r.activators.map((e) => ({
			eventName: e.eventName,
			handler: t(e.handler, n)
		}));
		return [...e, ...i];
	}, []), [e, t]);
}
var Qi;
(function(e) {
	e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(Qi ||= {});
var $i;
(function(e) {
	e.Optimized = "optimized";
})($i ||= {});
var ea = /*#__PURE__*/ new Map();
function ta(e, t) {
	let { dragging: n, dependencies: r, config: i } = t, [a, o] = U(null), { frequency: s, measure: c, strategy: l } = i, u = G(e), d = g(), f = cr(d), p = q(function(e) {
		e === void 0 && (e = []), f.current || o((t) => t === null ? e : t.concat(e.filter((e) => !t.includes(e))));
	}, [f]), m = G(null), h = lr((t) => {
		if (d && !n) return ea;
		if (!t || t === ea || u.current !== e || a != null) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				if (!n) continue;
				if (a && a.length > 0 && !a.includes(n.id) && n.rect.current) {
					t.set(n.id, n.rect.current);
					continue;
				}
				let e = n.node.current, r = e ? new wi(c(e), e) : null;
				n.rect.current = r, r && t.set(n.id, r);
			}
			return t;
		}
		return t;
	}, [
		e,
		a,
		n,
		d,
		c
	]);
	return W(() => {
		u.current = e;
	}, [e]), W(() => {
		d || p();
	}, [n, d]), W(() => {
		a && a.length > 0 && o(null);
	}, [JSON.stringify(a)]), W(() => {
		d || typeof s != "number" || m.current !== null || (m.current = setTimeout(() => {
			p(), m.current = null;
		}, s));
	}, [
		s,
		d,
		p,
		...r
	]), {
		droppableRects: h,
		measureDroppableContainers: p,
		measuringScheduled: a != null
	};
	function g() {
		switch (l) {
			case Qi.Always: return !1;
			case Qi.BeforeDragging: return n;
			default: return !n;
		}
	}
}
function na(e, t) {
	return lr((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function ra(e, t) {
	return na(e, t);
}
function ia(e) {
	let { callback: t, disabled: n } = e, r = or(t), i = K(() => {
		if (n || typeof window > "u" || window.MutationObserver === void 0) return;
		let { MutationObserver: e } = window;
		return new e(r);
	}, [r, n]);
	return W(() => () => i?.disconnect(), [i]), i;
}
function aa(e) {
	let { callback: t, disabled: n } = e, r = or(t), i = K(() => {
		if (n || typeof window > "u" || window.ResizeObserver === void 0) return;
		let { ResizeObserver: e } = window;
		return new e(r);
	}, [n]);
	return W(() => () => i?.disconnect(), [i]), i;
}
function oa(e) {
	return new wi(ni(e), e);
}
function sa(e, t, n) {
	t === void 0 && (t = oa);
	let [r, i] = U(null);
	function a() {
		i((r) => {
			if (!e) return null;
			if (e.isConnected === !1) return r ?? n ?? null;
			let i = t(e);
			return JSON.stringify(r) === JSON.stringify(i) ? r : i;
		});
	}
	let o = ia({ callback(t) {
		if (e) for (let n of t) {
			let { type: t, target: r } = n;
			if (t === "childList" && r instanceof HTMLElement && r.contains(e)) {
				a();
				break;
			}
		}
	} }), s = aa({ callback: a });
	return ar(() => {
		a(), e ? (s?.observe(e), o?.observe(document.body, {
			childList: !0,
			subtree: !0
		})) : (s?.disconnect(), o?.disconnect());
	}, [e]), r;
}
function ca(e) {
	return Xr(e, na(e));
}
var la = [];
function ua(e) {
	let t = G(e), n = lr((n) => e ? n && n !== la && e && t.current && e.parentNode === t.current.parentNode ? n : si(e) : la, [e]);
	return W(() => {
		t.current = e;
	}, [e]), n;
}
function da(e) {
	let [t, n] = U(null), r = G(e), i = q((e) => {
		let t = li(e.target);
		t && n((e) => e ? (e.set(t, fi(t)), new Map(e)) : null);
	}, []);
	return W(() => {
		let t = r.current;
		if (e !== t) {
			a(t);
			let o = e.map((e) => {
				let t = li(e);
				return t ? (t.addEventListener("scroll", i, { passive: !0 }), [t, fi(t)]) : null;
			}).filter((e) => e != null);
			n(o.length ? new Map(o) : null), r.current = e;
		}
		return () => {
			a(e), a(t);
		};
		function a(e) {
			e.forEach((e) => {
				li(e)?.removeEventListener("scroll", i);
			});
		}
	}, [i, e]), K(() => e.length ? t ? Array.from(t.values()).reduce((e, t) => hr(e, t), Rr) : yi(e) : Rr, [e, t]);
}
function fa(e, t) {
	t === void 0 && (t = []);
	let n = G(null);
	return W(() => {
		n.current = null;
	}, t), W(() => {
		let t = e !== Rr;
		t && !n.current && (n.current = e), !t && n.current && (n.current = null);
	}, [e]), n.current ? gr(e, n.current) : Rr;
}
function pa(e) {
	W(() => {
		if (!Zn) return;
		let t = e.map((e) => {
			let { sensor: t } = e;
			return t.setup == null ? void 0 : t.setup();
		});
		return () => {
			for (let e of t) e?.();
		};
	}, e.map((e) => {
		let { sensor: t } = e;
		return t;
	}));
}
function ma(e, t) {
	return K(() => e.reduce((e, n) => {
		let { eventName: r, handler: i } = n;
		return e[r] = (e) => {
			i(e, t);
		}, e;
	}, {}), [e, t]);
}
function ha(e) {
	return K(() => e ? ii(e) : null, [e]);
}
var ga = [];
function _a(e, t) {
	t === void 0 && (t = ni);
	let [n] = e, r = ha(n ? er(n) : null), [i, a] = U(ga);
	function o() {
		a(() => e.length ? e.map((e) => mi(e) ? r : new wi(t(e), e)) : ga);
	}
	let s = aa({ callback: o });
	return ar(() => {
		s?.disconnect(), o(), e.forEach((e) => s?.observe(e));
	}, [e]), i;
}
function va(e) {
	if (!e) return null;
	if (e.children.length > 1) return e;
	let t = e.children[0];
	return nr(t) ? t : e;
}
function ya(e) {
	let { measure: t } = e, [n, r] = U(null), i = aa({ callback: q((e) => {
		for (let { target: n } of e) if (nr(n)) {
			r((e) => {
				let r = t(n);
				return e ? {
					...e,
					width: r.width,
					height: r.height
				} : r;
			});
			break;
		}
	}, [t]) }), [a, o] = ur(q((e) => {
		let n = va(e);
		i?.disconnect(), n && i?.observe(n), r(n ? t(n) : null);
	}, [t, i]));
	return K(() => ({
		nodeRef: a,
		rect: n,
		setRef: o
	}), [
		n,
		a,
		o
	]);
}
var ba = [{
	sensor: zi,
	options: {}
}, {
	sensor: Pi,
	options: {}
}], xa = { current: {} }, Sa = {
	draggable: { measure: ri },
	droppable: {
		measure: ri,
		strategy: Qi.WhileDragging,
		frequency: $i.Optimized
	},
	dragOverlay: { measure: ni }
}, Ca = class extends Map {
	get(e) {
		return e == null ? void 0 : super.get(e) ?? void 0;
	}
	toArray() {
		return Array.from(this.values());
	}
	getEnabled() {
		return this.toArray().filter((e) => {
			let { disabled: t } = e;
			return !t;
		});
	}
	getNodeFor(e) {
		return this.get(e)?.node.current ?? void 0;
	}
}, wa = {
	activatorEvent: null,
	active: null,
	activeNode: null,
	activeNodeRect: null,
	collisions: null,
	containerNodeRect: null,
	draggableNodes: /*#__PURE__*/ new Map(),
	droppableRects: /*#__PURE__*/ new Map(),
	droppableContainers: /*#__PURE__*/ new Ca(),
	over: null,
	dragOverlay: {
		nodeRef: { current: null },
		rect: null,
		setRef: Fr
	},
	scrollableAncestors: [],
	scrollableAncestorRects: [],
	measuringConfiguration: Sa,
	measureDroppableContainers: Fr,
	windowRect: null,
	measuringScheduled: !1
}, Ta = /*#__PURE__*/ ue({
	activatorEvent: null,
	activators: [],
	active: null,
	activeNodeRect: null,
	ariaDescribedById: { draggable: "" },
	dispatch: Fr,
	draggableNodes: /*#__PURE__*/ new Map(),
	over: null,
	measureDroppableContainers: Fr
}), Ea = /*#__PURE__*/ ue(wa);
function Da() {
	return {
		draggable: {
			active: null,
			initialCoordinates: {
				x: 0,
				y: 0
			},
			nodes: /* @__PURE__ */ new Map(),
			translate: {
				x: 0,
				y: 0
			}
		},
		droppable: { containers: new Ca() }
	};
}
function Oa(e, t) {
	switch (t.type) {
		case Pr.DragStart: return {
			...e,
			draggable: {
				...e.draggable,
				initialCoordinates: t.initialCoordinates,
				active: t.active
			}
		};
		case Pr.DragMove: return e.draggable.active == null ? e : {
			...e,
			draggable: {
				...e.draggable,
				translate: {
					x: t.coordinates.x - e.draggable.initialCoordinates.x,
					y: t.coordinates.y - e.draggable.initialCoordinates.y
				}
			}
		};
		case Pr.DragEnd:
		case Pr.DragCancel: return {
			...e,
			draggable: {
				...e.draggable,
				active: null,
				initialCoordinates: {
					x: 0,
					y: 0
				},
				translate: {
					x: 0,
					y: 0
				}
			}
		};
		case Pr.RegisterDroppable: {
			let { element: n } = t, { id: r } = n, i = new Ca(e.droppable.containers);
			return i.set(r, n), {
				...e,
				droppable: {
					...e.droppable,
					containers: i
				}
			};
		}
		case Pr.SetDroppableDisabled: {
			let { id: n, key: r, disabled: i } = t, a = e.droppable.containers.get(n);
			if (!a || r !== a.key) return e;
			let o = new Ca(e.droppable.containers);
			return o.set(n, {
				...a,
				disabled: i
			}), {
				...e,
				droppable: {
					...e.droppable,
					containers: o
				}
			};
		}
		case Pr.UnregisterDroppable: {
			let { id: n, key: r } = t, i = e.droppable.containers.get(n);
			if (!i || r !== i.key) return e;
			let a = new Ca(e.droppable.containers);
			return a.delete(n), {
				...e,
				droppable: {
					...e.droppable,
					containers: a
				}
			};
		}
		default: return e;
	}
}
function ka(e) {
	let { disabled: t } = e, { active: n, activatorEvent: r, draggableNodes: i } = Pe(Ta), a = dr(r), o = dr(n?.id);
	return W(() => {
		if (!t && !r && a && o != null) {
			if (!vr(a) || document.activeElement === a.target) return;
			let e = i.get(o);
			if (!e) return;
			let { activatorNode: t, node: n } = e;
			if (!t.current && !n.current) return;
			requestAnimationFrame(() => {
				for (let e of [t.current, n.current]) {
					if (!e) continue;
					let t = Cr(e);
					if (t) {
						t.focus();
						break;
					}
				}
			});
		}
	}, [
		r,
		t,
		i,
		o,
		a
	]), null;
}
function Aa(e, t) {
	let { transform: n, ...r } = t;
	return e != null && e.length ? e.reduce((e, t) => t({
		transform: e,
		...r
	}), n) : n;
}
function ja(e) {
	return K(() => ({
		draggable: {
			...Sa.draggable,
			...e?.draggable
		},
		droppable: {
			...Sa.droppable,
			...e?.droppable
		},
		dragOverlay: {
			...Sa.dragOverlay,
			...e?.dragOverlay
		}
	}), [
		e?.draggable,
		e?.droppable,
		e?.dragOverlay
	]);
}
function Ma(e) {
	let { activeNode: t, measure: n, initialRect: r, config: i = !0 } = e, a = G(!1), { x: o, y: s } = typeof i == "boolean" ? {
		x: i,
		y: i
	} : i;
	ar(() => {
		if (!o && !s || !t) {
			a.current = !1;
			return;
		}
		if (a.current || !r) return;
		let e = t?.node.current;
		if (!e || e.isConnected === !1) return;
		let i = Xr(n(e), r);
		if (o || (i.x = 0), s || (i.y = 0), a.current = !0, Math.abs(i.x) > 0 || Math.abs(i.y) > 0) {
			let t = ci(e);
			t && t.scrollBy({
				top: i.y,
				left: i.x
			});
		}
	}, [
		t,
		o,
		s,
		r,
		n
	]);
}
var Na = /*#__PURE__*/ ue({
	...Rr,
	scaleX: 1,
	scaleY: 1
}), Pa;
(function(e) {
	e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(Pa ||= {});
var Fa = /*#__PURE__*/ mt(function(e) {
	let { id: t, accessibility: n, autoScroll: r = !0, children: i, sensors: a = ba, collisionDetection: o = Jr, measuring: s, modifiers: c, ...l } = e, [u, d] = je(Oa, void 0, Da), [f, p] = Ar(), [m, h] = U(Pa.Uninitialized), g = m === Pa.Initialized, { draggable: { active: _, nodes: v, translate: y }, droppable: { containers: b } } = u, x = _ == null ? null : v.get(_), S = G({
		initial: null,
		translated: null
	}), C = K(() => _ == null ? null : {
		id: _,
		data: x?.data ?? xa,
		rect: S
	}, [_, x]), w = G(null), [T, E] = U(null), [D, O] = U(null), k = cr(l, Object.values(l)), A = pr("DndDescribedBy", t), j = K(() => b.getEnabled(), [b]), M = ja(s), { droppableRects: N, measureDroppableContainers: P, measuringScheduled: F } = ta(j, {
		dragging: g,
		dependencies: [y.x, y.y],
		config: M.droppable
	}), I = Xi(v, _), ee = K(() => D ? br(D) : null, [D]), L = Ee(), te = ra(I, M.draggable.measure);
	Ma({
		activeNode: _ == null ? null : v.get(_),
		config: L.layoutShiftCompensation,
		initialRect: te,
		measure: M.draggable.measure
	});
	let R = sa(I, M.draggable.measure, te), ne = sa(I ? I.parentElement : null), z = G({
		activatorEvent: null,
		active: null,
		activeNode: I,
		collisionRect: null,
		collisions: null,
		droppableRects: N,
		draggableNodes: v,
		draggingNode: null,
		draggingNodeRect: null,
		droppableContainers: b,
		over: null,
		scrollableAncestors: [],
		scrollAdjustedTranslate: null
	}), re = b.getNodeFor(z.current.over?.id), ie = ya({ measure: M.dragOverlay.measure }), ae = ie.nodeRef.current ?? I, B = g ? ie.rect ?? R : null, oe = !!(ie.nodeRef.current && ie.rect), se = ca(oe ? null : R), ce = ha(ae ? er(ae) : null), le = ua(g ? re ?? I : null), ue = _a(le), de = Aa(c, {
		transform: {
			x: y.x - se.x,
			y: y.y - se.y,
			scaleX: 1,
			scaleY: 1
		},
		activatorEvent: D,
		active: C,
		activeNodeRect: R,
		containerNodeRect: ne,
		draggingNodeRect: B,
		over: z.current.over,
		overlayNodeRect: ie.rect,
		scrollableAncestors: le,
		scrollableAncestorRects: ue,
		windowRect: ce
	}), fe = ee ? hr(ee, y) : null, V = da(le), pe = fa(V), me = fa(V, [R]), H = hr(de, pe), he = B ? Qr(B, de) : null, ge = C && he ? o({
		active: C,
		collisionRect: he,
		droppableRects: N,
		droppableContainers: j,
		pointerCoordinates: fe
	}) : null, _e = Ur(ge, "id"), [ve, ye] = U(null), be = Yr(oe ? de : hr(de, me), ve?.rect ?? null, R), xe = G(null), Se = q((e, t) => {
		let { sensor: n, options: r } = t;
		if (w.current == null) return;
		let i = v.get(w.current);
		if (!i) return;
		let a = e.nativeEvent, o = new n({
			active: w.current,
			activeNode: i,
			event: a,
			options: r,
			context: z,
			onAbort(e) {
				if (!v.get(e)) return;
				let { onDragAbort: t } = k.current, n = { id: e };
				t?.(n), f({
					type: "onDragAbort",
					event: n
				});
			},
			onPending(e, t, n, r) {
				if (!v.get(e)) return;
				let { onDragPending: i } = k.current, a = {
					id: e,
					constraint: t,
					initialCoordinates: n,
					offset: r
				};
				i?.(a), f({
					type: "onDragPending",
					event: a
				});
			},
			onStart(e) {
				let t = w.current;
				if (t == null) return;
				let n = v.get(t);
				if (!n) return;
				let { onDragStart: r } = k.current, i = {
					activatorEvent: a,
					active: {
						id: t,
						data: n.data,
						rect: S
					}
				};
				jt(() => {
					r?.(i), h(Pa.Initializing), d({
						type: Pr.DragStart,
						initialCoordinates: e,
						active: t
					}), f({
						type: "onDragStart",
						event: i
					}), E(xe.current), O(a);
				});
			},
			onMove(e) {
				d({
					type: Pr.DragMove,
					coordinates: e
				});
			},
			onEnd: s(Pr.DragEnd),
			onCancel: s(Pr.DragCancel)
		});
		xe.current = o;
		function s(e) {
			return async function() {
				let { active: t, collisions: n, over: r, scrollAdjustedTranslate: i } = z.current, o = null;
				if (t && i) {
					let { cancelDrop: s } = k.current;
					o = {
						activatorEvent: a,
						active: t,
						collisions: n,
						delta: i,
						over: r
					}, e === Pr.DragEnd && typeof s == "function" && await Promise.resolve(s(o)) && (e = Pr.DragCancel);
				}
				w.current = null, jt(() => {
					d({ type: e }), h(Pa.Uninitialized), ye(null), E(null), O(null), xe.current = null;
					let t = e === Pr.DragEnd ? "onDragEnd" : "onDragCancel";
					o && ((0, k.current[t])?.(o), f({
						type: t,
						event: o
					}));
				});
			};
		}
	}, [v]), Ce = Zi(a, q((e, t) => (n, r) => {
		let i = n.nativeEvent, a = v.get(r);
		if (w.current !== null || !a || i.dndKit || i.defaultPrevented) return;
		let o = { active: a };
		e(n, t.options, o) === !0 && (i.dndKit = { capturedBy: t.sensor }, w.current = r, Se(n, t));
	}, [v, Se]));
	pa(a), ar(() => {
		R && m === Pa.Initializing && h(Pa.Initialized);
	}, [R, m]), W(() => {
		let { onDragMove: e } = k.current, { active: t, activatorEvent: n, collisions: r, over: i } = z.current;
		if (!t || !n) return;
		let a = {
			active: t,
			activatorEvent: n,
			collisions: r,
			delta: {
				x: H.x,
				y: H.y
			},
			over: i
		};
		jt(() => {
			e?.(a), f({
				type: "onDragMove",
				event: a
			});
		});
	}, [H.x, H.y]), W(() => {
		let { active: e, activatorEvent: t, collisions: n, droppableContainers: r, scrollAdjustedTranslate: i } = z.current;
		if (!e || w.current == null || !t || !i) return;
		let { onDragOver: a } = k.current, o = r.get(_e), s = o && o.rect.current ? {
			id: o.id,
			rect: o.rect.current,
			data: o.data,
			disabled: o.disabled
		} : null, c = {
			active: e,
			activatorEvent: t,
			collisions: n,
			delta: {
				x: i.x,
				y: i.y
			},
			over: s
		};
		jt(() => {
			ye(s), a?.(c), f({
				type: "onDragOver",
				event: c
			});
		});
	}, [_e]), ar(() => {
		z.current = {
			activatorEvent: D,
			active: C,
			activeNode: I,
			collisionRect: he,
			collisions: ge,
			droppableRects: N,
			draggableNodes: v,
			draggingNode: ae,
			draggingNodeRect: B,
			droppableContainers: b,
			over: ve,
			scrollableAncestors: le,
			scrollAdjustedTranslate: H
		}, S.current = {
			initial: B,
			translated: he
		};
	}, [
		C,
		I,
		ge,
		he,
		v,
		ae,
		B,
		N,
		b,
		ve,
		le,
		H
	]), qi({
		...L,
		delta: y,
		draggingRect: he,
		pointerCoordinates: fe,
		scrollableAncestors: le,
		scrollableAncestorRects: ue
	});
	let we = K(() => ({
		active: C,
		activeNode: I,
		activeNodeRect: R,
		activatorEvent: D,
		collisions: ge,
		containerNodeRect: ne,
		dragOverlay: ie,
		draggableNodes: v,
		droppableContainers: b,
		droppableRects: N,
		over: ve,
		measureDroppableContainers: P,
		scrollableAncestors: le,
		scrollableAncestorRects: ue,
		measuringConfiguration: M,
		measuringScheduled: F,
		windowRect: ce
	}), [
		C,
		I,
		R,
		D,
		ge,
		ne,
		ie,
		v,
		b,
		N,
		ve,
		P,
		le,
		ue,
		M,
		F,
		ce
	]), Te = K(() => ({
		activatorEvent: D,
		activators: Ce,
		active: C,
		activeNodeRect: R,
		ariaDescribedById: { draggable: A },
		dispatch: d,
		draggableNodes: v,
		over: ve,
		measureDroppableContainers: P
	}), [
		D,
		Ce,
		C,
		R,
		d,
		A,
		v,
		ve,
		P
	]);
	return rn.createElement(Or.Provider, { value: p }, rn.createElement(Ta.Provider, { value: Te }, rn.createElement(Ea.Provider, { value: we }, rn.createElement(Na.Provider, { value: be }, i)), rn.createElement(ka, { disabled: n?.restoreFocus === !1 })), rn.createElement(Nr, {
		...n,
		hiddenTextDescribedById: A
	}));
	function Ee() {
		let e = T?.autoScrollEnabled === !1, t = typeof r == "object" ? r.enabled === !1 : r === !1, n = g && !e && !t;
		return typeof r == "object" ? {
			...r,
			enabled: n
		} : { enabled: n };
	}
}), Ia = /*#__PURE__*/ ue(null), La = "button", Ra = "Draggable";
function za(e) {
	let { id: t, data: n, disabled: r = !1, attributes: i } = e, a = pr(Ra), { activators: o, activatorEvent: s, active: c, activeNodeRect: l, ariaDescribedById: u, draggableNodes: d, over: f } = Pe(Ta), { role: p = La, roleDescription: m = "draggable", tabIndex: h = 0 } = i ?? {}, g = c?.id === t, _ = Pe(g ? Na : Ia), [v, y] = ur(), [b, x] = ur(), S = ma(o, t), C = cr(n);
	return ar(() => (d.set(t, {
		id: t,
		key: a,
		node: v,
		activatorNode: b,
		data: C
	}), () => {
		let e = d.get(t);
		e && e.key === a && d.delete(t);
	}), [d, t]), {
		active: c,
		activatorEvent: s,
		activeNodeRect: l,
		attributes: K(() => ({
			role: p,
			tabIndex: h,
			"aria-disabled": r,
			"aria-pressed": g && p === La ? !0 : void 0,
			"aria-roledescription": m,
			"aria-describedby": u.draggable
		}), [
			r,
			p,
			h,
			g,
			m,
			u.draggable
		]),
		isDragging: g,
		listeners: r ? void 0 : S,
		node: v,
		over: f,
		setNodeRef: y,
		setActivatorNodeRef: x,
		transform: _
	};
}
function Ba() {
	return Pe(Ea);
}
var Va = "Droppable", Ha = { timeout: 25 };
function Ua(e) {
	let { data: t, disabled: n = !1, id: r, resizeObserverConfig: i } = e, a = pr(Va), { active: o, dispatch: s, over: c, measureDroppableContainers: l } = Pe(Ta), u = G({ disabled: n }), d = G(!1), f = G(null), p = G(null), { disabled: m, updateMeasurementsFor: h, timeout: g } = {
		...Ha,
		...i
	}, _ = cr(h ?? r), v = aa({
		callback: q(() => {
			d.current ? (p.current != null && clearTimeout(p.current), p.current = setTimeout(() => {
				l(Array.isArray(_.current) ? _.current : [_.current]), p.current = null;
			}, g)) : d.current = !0;
		}, [g]),
		disabled: m || !o
	}), [y, b] = ur(q((e, t) => {
		v && (t && (v.unobserve(t), d.current = !1), e && v.observe(e));
	}, [v])), x = cr(t);
	return W(() => {
		v && y.current && (v.disconnect(), d.current = !1, v.observe(y.current));
	}, [y, v]), W(() => (s({
		type: Pr.RegisterDroppable,
		element: {
			id: r,
			key: a,
			disabled: n,
			node: y,
			rect: f,
			data: x
		}
	}), () => s({
		type: Pr.UnregisterDroppable,
		key: a,
		id: r
	})), [r]), W(() => {
		n !== u.current.disabled && (s({
			type: Pr.SetDroppableDisabled,
			id: r,
			key: a,
			disabled: n
		}), u.current.disabled = n);
	}, [
		r,
		a,
		n,
		s
	]), {
		active: o,
		rect: f,
		isOver: c?.id === r,
		node: y,
		over: c,
		setNodeRef: b
	};
}
// node_modules/.pnpm/@dnd-kit+sortable@10.0.0_@dnd-kit+core@6.3.1_@preact+compat@18.3.2_preact@11.3.0__@prea_526e8b415ee4dd5acb58da4f64d0a9d5/node_modules/@dnd-kit/sortable/dist/sortable.esm.js
J();
function Wa(e, t, n) {
	let r = e.slice();
	return r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r;
}
function Ga(e, t) {
	return e.reduce((e, n, r) => {
		let i = t.get(n);
		return i && (e[r] = i), e;
	}, Array(e.length));
}
function Ka(e) {
	return e !== null && e >= 0;
}
function qa(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Ja(e) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: e
	} : e;
}
var Ya = (e) => {
	let { rects: t, activeIndex: n, overIndex: r, index: i } = e, a = Wa(t, r, n), o = t[i], s = a[i];
	return !s || !o ? null : {
		x: s.left - o.left,
		y: s.top - o.top,
		scaleX: s.width / o.width,
		scaleY: s.height / o.height
	};
}, Xa = {
	scaleX: 1,
	scaleY: 1
}, Za = (e) => {
	let { activeIndex: t, activeNodeRect: n, index: r, rects: i, overIndex: a } = e, o = i[t] ?? n;
	if (!o) return null;
	if (r === t) {
		let e = i[a];
		return e ? {
			x: 0,
			y: t < a ? e.top + e.height - (o.top + o.height) : e.top - o.top,
			...Xa
		} : null;
	}
	let s = Qa(i, r, t);
	return r > t && r <= a ? {
		x: 0,
		y: -o.height - s,
		...Xa
	} : r < t && r >= a ? {
		x: 0,
		y: o.height + s,
		...Xa
	} : {
		x: 0,
		y: 0,
		...Xa
	};
};
function Qa(e, t, n) {
	let r = e[t], i = e[t - 1], a = e[t + 1];
	return r ? n < t ? i ? r.top - (i.top + i.height) : a ? a.top - (r.top + r.height) : 0 : a ? a.top - (r.top + r.height) : i ? r.top - (i.top + i.height) : 0 : 0;
}
var $a = "Sortable", eo = /*#__PURE__*/ rn.createContext({
	activeIndex: -1,
	containerId: $a,
	disableTransforms: !1,
	items: [],
	overIndex: -1,
	useDragOverlay: !1,
	sortedRects: [],
	strategy: Ya,
	disabled: {
		draggable: !1,
		droppable: !1
	}
});
function to(e) {
	let { children: t, id: n, items: r, strategy: i = Ya, disabled: a = !1 } = e, { active: o, dragOverlay: s, droppableRects: c, over: l, measureDroppableContainers: u } = Ba(), d = pr($a, n), f = s.rect !== null, p = K(() => r.map((e) => typeof e == "object" && "id" in e ? e.id : e), [r]), m = o != null, h = o ? p.indexOf(o.id) : -1, g = l ? p.indexOf(l.id) : -1, _ = G(p), v = !qa(p, _.current), y = g !== -1 && h === -1 || v, b = Ja(a);
	ar(() => {
		v && m && u(p);
	}, [
		v,
		p,
		m,
		u
	]), W(() => {
		_.current = p;
	}, [p]);
	let x = K(() => ({
		activeIndex: h,
		containerId: d,
		disabled: b,
		disableTransforms: y,
		items: p,
		overIndex: g,
		useDragOverlay: f,
		sortedRects: Ga(p, c),
		strategy: i
	}), [
		h,
		d,
		b.draggable,
		b.droppable,
		y,
		p,
		g,
		c,
		f,
		i
	]);
	return rn.createElement(eo.Provider, { value: x }, t);
}
var no = (e) => {
	let { id: t, items: n, activeIndex: r, overIndex: i } = e;
	return Wa(n, r, i).indexOf(t);
}, ro = (e) => {
	let { containerId: t, isSorting: n, wasDragging: r, index: i, items: a, newIndex: o, previousItems: s, previousContainerId: c, transition: l } = e;
	return !l || !r || s !== a && i === o ? !1 : n ? !0 : o !== i && t === c;
}, io = {
	duration: 200,
	easing: "ease"
}, ao = "transform", oo = /*#__PURE__*/ xr.Transition.toString({
	property: ao,
	duration: 0,
	easing: "linear"
}), so = { roleDescription: "sortable" };
function co(e) {
	let { disabled: t, index: n, node: r, rect: i } = e, [a, o] = U(null), s = G(n);
	return ar(() => {
		if (!t && n !== s.current && r.current) {
			let e = i.current;
			if (e) {
				let t = ni(r.current, { ignoreTransform: !0 }), n = {
					x: e.left - t.left,
					y: e.top - t.top,
					scaleX: e.width / t.width,
					scaleY: e.height / t.height
				};
				(n.x || n.y) && o(n);
			}
		}
		n !== s.current && (s.current = n);
	}, [
		t,
		n,
		r,
		i
	]), W(() => {
		a && o(null);
	}, [a]), a;
}
function lo(e) {
	let { animateLayoutChanges: t = ro, attributes: n, disabled: r, data: i, getNewIndex: a = no, id: o, strategy: s, resizeObserverConfig: c, transition: l = io } = e, { items: u, containerId: d, activeIndex: f, disabled: p, disableTransforms: m, sortedRects: h, overIndex: g, useDragOverlay: _, strategy: v } = Pe(eo), y = uo(r, p), b = u.indexOf(o), x = K(() => ({
		sortable: {
			containerId: d,
			index: b,
			items: u
		},
		...i
	}), [
		d,
		i,
		b,
		u
	]), S = K(() => u.slice(u.indexOf(o)), [u, o]), { rect: C, node: w, isOver: T, setNodeRef: E } = Ua({
		id: o,
		data: x,
		disabled: y.droppable,
		resizeObserverConfig: {
			updateMeasurementsFor: S,
			...c
		}
	}), { active: D, activatorEvent: O, activeNodeRect: k, attributes: A, setNodeRef: j, listeners: M, isDragging: N, over: P, setActivatorNodeRef: F, transform: I } = za({
		id: o,
		data: x,
		attributes: {
			...so,
			...n
		},
		disabled: y.draggable
	}), ee = Xn(E, j), L = !!D, te = L && !m && Ka(f) && Ka(g), R = !_ && N, ne = te ? (R && te ? I : null) ?? (s ?? v)({
		rects: h,
		activeNodeRect: k,
		activeIndex: f,
		overIndex: g,
		index: b
	}) : null, z = Ka(f) && Ka(g) ? a({
		id: o,
		items: u,
		activeIndex: f,
		overIndex: g
	}) : b, re = D?.id, ie = G({
		activeId: re,
		items: u,
		newIndex: z,
		containerId: d
	}), ae = u !== ie.current.items, B = t({
		active: D,
		containerId: d,
		isDragging: N,
		isSorting: L,
		id: o,
		index: b,
		items: u,
		newIndex: ie.current.newIndex,
		previousItems: ie.current.items,
		previousContainerId: ie.current.containerId,
		transition: l,
		wasDragging: ie.current.activeId != null
	}), oe = co({
		disabled: !B,
		index: b,
		node: w,
		rect: C
	});
	return W(() => {
		L && ie.current.newIndex !== z && (ie.current.newIndex = z), d !== ie.current.containerId && (ie.current.containerId = d), u !== ie.current.items && (ie.current.items = u);
	}, [
		L,
		z,
		d,
		u
	]), W(() => {
		if (re === ie.current.activeId) return;
		if (re != null && ie.current.activeId == null) {
			ie.current.activeId = re;
			return;
		}
		let e = setTimeout(() => {
			ie.current.activeId = re;
		}, 50);
		return () => clearTimeout(e);
	}, [re]), {
		active: D,
		activeIndex: f,
		attributes: A,
		data: x,
		rect: C,
		index: b,
		newIndex: z,
		items: u,
		isOver: T,
		isSorting: L,
		isDragging: N,
		listeners: M,
		node: w,
		overIndex: g,
		over: P,
		setNodeRef: ee,
		setActivatorNodeRef: F,
		setDroppableNodeRef: E,
		setDraggableNodeRef: j,
		transform: oe ?? ne,
		transition: se()
	};
	function se() {
		if (oe || ae && ie.current.newIndex === b) return oo;
		if (!(R && !vr(O) || !l) && (L || B)) return xr.Transition.toString({
			...l,
			property: ao
		});
	}
}
function uo(e, t) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: !1
	} : {
		draggable: e?.draggable ?? t.draggable,
		droppable: e?.droppable ?? t.droppable
	};
}
function fo(e) {
	if (!e) return !1;
	let t = e.data.current;
	return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
var po = [
	ji.Down,
	ji.Right,
	ji.Up,
	ji.Left
], mo = (e, t) => {
	let { context: { active: n, collisionRect: r, droppableRects: i, droppableContainers: a, over: o, scrollableAncestors: s } } = t;
	if (po.includes(e.code)) {
		if (e.preventDefault(), !n || !r) return;
		let t = [];
		a.getEnabled().forEach((n) => {
			if (!n || n != null && n.disabled) return;
			let a = i.get(n.id);
			if (a) switch (e.code) {
				case ji.Down:
					r.top < a.top && t.push(n);
					break;
				case ji.Up:
					r.top > a.top && t.push(n);
					break;
				case ji.Left:
					r.left > a.left && t.push(n);
					break;
				case ji.Right: r.left < a.left && t.push(n);
			}
		});
		let c = Kr({
			active: n,
			collisionRect: r,
			droppableRects: i,
			droppableContainers: t,
			pointerCoordinates: null
		}), l = Ur(c, "id");
		if (l === o?.id && c.length > 1 && (l = c[1].id), l != null) {
			let e = a.get(n.id), t = a.get(l), o = t ? i.get(t.id) : null, c = t?.node.current;
			if (c && o && e && t) {
				let n = si(c).some((e, t) => s[t] !== e), i = ho(e, t), a = go(e, t), l = n || !i ? {
					x: 0,
					y: 0
				} : {
					x: a ? r.width - o.width : 0,
					y: a ? r.height - o.height : 0
				}, u = {
					x: o.left,
					y: o.top
				};
				return l.x && l.y ? u : gr(u, l);
			}
		}
	}
};
function ho(e, t) {
	return !fo(e) || !fo(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function go(e, t) {
	return !fo(e) || !fo(t) || !ho(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/visuallyHidden.mjs
var _o = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, vo = {
	..._o,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, yo = {
	..._o,
	position: "absolute"
};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useRefWithInit.mjs
J();
var bo = {};
function xo(e, t) {
	let n = G(bo);
	return n.current === bo && (n.current = e(t)), n;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useMergedRefs.mjs
function So(e, t, n, r) {
	let i = xo(wo).current;
	return To(i, e, t, n, r) && Do(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function Co(e) {
	let t = xo(wo).current;
	return Eo(t, e) && Do(t, e), t.callback;
}
function wo() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function To(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function Eo(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function Do(e, t) {
	e.refs = t, e.callback = t.every((e) => e == null) ? null : (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object": i.current = n;
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object": n.current = null;
					}
				}
			};
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useOnFirstRender.mjs
J();
function Oo(e) {
	let t = G(!0);
	t.current && (t.current = !1, e());
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/usePreviousValue.mjs
J();
function ko(e) {
	let [t, n] = U({
		current: e,
		previous: null
	});
	return Object.is(e, t.current) || n({
		current: e,
		previous: t.current
	}), t.previous;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/isElementDisabled.mjs
function Ao(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useControlled.mjs
J();
function jo({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = G(e !== void 0), [a, o] = U(() => t);
	return [i && e !== void 0 ? e : a, q((e) => {
		i || o(e);
	}, [])];
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useIsoLayoutEffect.mjs
J();
var X = typeof document < "u" ? Me : () => {};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/safeReact.mjs
J();
var Mo = { ...ot }, No = Mo.useInsertionEffect, Po = No && No !== Mo.useLayoutEffect ? No : (e) => e();
function Z(e) {
	let t = xo(Fo).current;
	return t.next = e, Po(t.effect), t.trampoline;
}
function Fo() {
	let e = {
		next: void 0,
		callback: Io,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function Io() {}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useValueAsRef.mjs
function Lo(e) {
	let t = xo(Ro, e).current;
	return t.next = e, X(t.effect), t;
}
function Ro(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/formatErrorMessage.mjs
function zo(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var Bo = zo("https://base-ui.com/production-error", "Base UI"), Vo = /* @__PURE__ */ a(((e) => {
	var t = (J(), l(ot));
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function c(e, t) {
		var n = t(), r = i({ inst: {
			value: n,
			getSnapshot: t
		} }), c = r[0].inst, l = r[1];
		return o(function() {
			c.value = n, c.getSnapshot = t, u(c) && l({ inst: c });
		}, [
			e,
			n,
			t
		]), a(function() {
			return u(c) && l({ inst: c }), e(function() {
				u(c) && l({ inst: c });
			});
		}, [e]), s(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : c;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), Ho = /* @__PURE__ */ a(((e, t) => {
	t.exports = Vo();
})), Uo = /* @__PURE__ */ a(((e) => {
	var t = (J(), l(ot)), n = Ho();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, c = t.useMemo, u = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, l) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = c(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), l !== void 0 && f.hasValue) {
						var t = f.value;
						if (l(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return l !== void 0 && l(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, c = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, c === null ? void 0 : function() {
				return e(c());
			}];
		}, [
			t,
			n,
			r,
			l
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), Wo = /* @__PURE__ */ a(((e, t) => {
	t.exports = Uo();
}));
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/reactVersion.mjs
J();
var Go = parseInt(tn, 10);
function Ko(e) {
	return Go >= e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/fastHooks.mjs
J();
var qo = [], Jo = void 0;
function Yo() {
	return Jo;
}
function Xo(e) {
	qo.push(e);
}
function Zo(e) {
	let t = (t, n) => {
		let r = xo($o).current, i;
		try {
			Jo = r;
			for (let e of qo) e.before(r);
			i = e(t, n);
			for (let e of qo) e.after(r);
			r.didInitialize = !0;
		} finally {
			Jo = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function Qo(e) {
	return /*#__PURE__*/ lt(Zo(e));
}
function $o() {
	return { didInitialize: !1 };
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/store/useStore.mjs
J();
var es = Ho(), ts = Wo(), ns = Ko(19) ? as : os;
function rs(e, t, n, r, i) {
	return ns(e, t, n, r, i);
}
function is(e, t, n, r, i) {
	let a = q(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, es.useSyncExternalStore)(e.subscribe, a, a);
}
Xo({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, es.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function as(e, t, n, r, i) {
	let a = Yo();
	if (!a) return is(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], s.store === e && s.selector === t && Object.is(s.a1, n) && Object.is(s.a2, r) && Object.is(s.a3, i) || (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function os(e, t, n, r, i) {
	return (0, ts.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/store/Store.mjs
var ss = class {
	static create(e) {
		return new this(e);
	}
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return rs(this, e, t, n, r);
	}
};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/empty.mjs
function cs() {}
var ls = Object.freeze([]), us = Object.freeze({});
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/store/ReactStore.mjs
J();
var ds = class extends ss {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		Fe(e);
		let n = this;
		X(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		X(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		X(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		Fe(e);
		let n = this, r = t !== void 0;
		X(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		return (0, this.selectors[e])(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return Fe(e), rs(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		Fe(e);
		let n = Z(t ?? cs);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = G(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
// node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function fs() {
	return typeof window < "u";
}
function ps(e) {
	return gs(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function ms(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function hs(e) {
	return ((gs(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function gs(e) {
	return fs() ? e instanceof Node || e instanceof ms(e).Node : !1;
}
function _s(e) {
	return fs() ? e instanceof Element || e instanceof ms(e).Element : !1;
}
function vs(e) {
	return fs() ? e instanceof HTMLElement || e instanceof ms(e).HTMLElement : !1;
}
function ys(e) {
	return !fs() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof ms(e).ShadowRoot;
}
function bs(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = js(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function xs(e) {
	return /^(table|td|th)$/.test(ps(e));
}
function Ss(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Cs = /transform|translate|scale|rotate|perspective|filter/, ws = /paint|layout|strict|content/, Ts = (e) => !!e && e !== "none", Es;
function Ds(e) {
	let t = _s(e) ? js(e) : e;
	return Ts(t.transform) || Ts(t.translate) || Ts(t.scale) || Ts(t.rotate) || Ts(t.perspective) || !ks() && (Ts(t.backdropFilter) || Ts(t.filter)) || Cs.test(t.willChange || "") || ws.test(t.contain || "");
}
function Os(e) {
	let t = Ns(e);
	for (; vs(t) && !As(t);) {
		if (Ds(t)) return t;
		if (Ss(t)) return null;
		t = Ns(t);
	}
	return null;
}
function ks() {
	return Es ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function As(e) {
	return /^(html|body|#document)$/.test(ps(e));
}
function js(e) {
	return ms(e).getComputedStyle(e);
}
function Ms(e) {
	return _s(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Ns(e) {
	if (ps(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ys(e) && e.host || hs(e);
	return ys(t) ? t.host : t;
}
function Ps(e) {
	let t = Ns(e);
	return As(t) ? (e.ownerDocument || e).body : vs(t) && bs(t) ? t : Ps(t);
}
function Fs(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Ps(e), i = r === e.ownerDocument?.body, a = ms(r);
	if (i) {
		let e = Is(a);
		return t.concat(a, a.visualViewport || [], bs(r) ? r : [], e && n ? Fs(e) : []);
	}
	return t.concat(r, Fs(r, [], n));
}
function Is(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/mergeCleanups.mjs
function Ls(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/owner.mjs
function Rs(e) {
	return e?.ownerDocument || document;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/addEventListener.mjs
function zs(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useForcedRerendering.mjs
J();
function Bs() {
	let [, e] = U({});
	return q(() => {
		e({});
	}, []);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useOnMount.mjs
J();
function Vs(e) {
	W(e, ls);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useAnimationFrame.mjs
var Hs = null;
globalThis.requestAnimationFrame;
var Us = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || this.callbacks[t] !== null && (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), Ws = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return Us.request(e);
	}
	static cancel(e) {
		return Us.cancel(e);
	}
	currentId = Hs;
	request(e) {
		this.cancel(), this.currentId = Us.request(() => {
			this.currentId = Hs, e();
		});
	}
	cancel = () => {
		this.currentId !== Hs && (Us.cancel(this.currentId), this.currentId = Hs);
	};
	disposeEffect = () => this.cancel;
};
function Gs() {
	let e = xo(Ws.create).current;
	return Vs(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useTimeout.mjs
var Ks = 0, qs = class e {
	static create() {
		return new e();
	}
	currentId = Ks;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = Ks, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== Ks;
	}
	clear = () => {
		this.currentId !== Ks && (clearTimeout(this.currentId), this.currentId = Ks);
	};
	disposeEffect = () => this.clear;
};
function Js() {
	let e = xo(qs.create).current;
	return Vs(e.disposeEffect), e;
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/compat/jsx-runtime.mjs
J();
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/platform/shared.mjs
function Ys() {
	return typeof navigator > "u" ? {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	} : {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent: Xs, platform: Zs, maxTouchPoints: Qs } = Ys(), $s = Xs.toLowerCase(), ec = Zs.toLowerCase(), tc = /^i(os$|p)/.test(ec) || ec === "macintel" && Qs > 1, nc = "android", rc = ec === nc || $s.includes(nc), ic = !tc && ec.startsWith("mac");
ec.startsWith("win"), !rc && /^(linux|chrome os)/.test(ec);
var ac = ic || tc, oc = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!oc && $s.includes("firefox"), !oc && $s.includes("chrom");
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/platform/screen-reader.mjs
var sc = ac, cc = /jsdom|happydom/.test($s);
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function lc(e) {
	e.preventDefault(), e.stopPropagation();
}
function uc(e) {
	return "nativeEvent" in e;
}
function dc(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : rc && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function fc(e) {
	return cc ? !1 : !rc && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (rc || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function pc(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function mc(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/shadowDom.mjs
function hc(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function Q(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && ys(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function gc(e, t) {
	let n = e;
	for (; n;) {
		if (_s(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (ys(n) ? n.host : null);
	}
	return null;
}
function _c(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var vc = "data-base-ui-focusable", yc = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", bc = "ArrowLeft", xc = "ArrowRight", Sc = "ArrowUp", Cc = "ArrowDown", wc = "data-starting-style", Tc = "data-ending-style", Ec = { [wc]: "" }, Dc = { [Tc]: "" }, Oc = { transitionStatus(e) {
	return e === "starting" ? Ec : e === "ending" ? Dc : null;
} }, kc = "data-open", Ac = "data-closed", jc = "data-anchor-hidden", Mc = "data-popup-open", Nc = "data-pressed", Pc = { [Mc]: "" }, Fc = {
	[Mc]: "",
	[Nc]: ""
}, Ic = { [kc]: "" }, Lc = { [Ac]: "" }, Rc = { [jc]: "" }, zc = { open(e) {
	return e ? Pc : null;
} }, Bc = { open(e) {
	return e ? Fc : null;
} }, Vc = {
	open(e) {
		return e ? Ic : Lc;
	},
	anchorHidden(e) {
		return e ? Rc : null;
	}
}, Hc = {
	...Vc,
	...Oc
}, Uc = "data-trigger-disabled";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Wc(e, t) {
	if (!_s(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(Uc);
	for (let [, e] of t.entries()) if (Q(e, n)) return !e.hasAttribute(Uc);
	return !1;
}
function Gc(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function Kc(e) {
	return e.matches("html,body");
}
function qc(e) {
	return vs(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Jc(e) {
	return gc(e, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${yc}`) != null;
}
function Yc(e) {
	return e ? e.getAttribute("role") === "combobox" && qc(e) : !1;
}
function Xc(e) {
	if (!e || cc) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function Zc(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverShared.mjs
function Qc(e, t) {
	return t != null && !pc(t) ? 0 : typeof e == "function" ? e() : e;
}
function $c(e, t, n) {
	let r = Qc(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function el(e) {
	return typeof e == "function" ? e() : e;
}
function tl(e, t) {
	return t || e === "click" || e === "mousedown";
}
function nl(e) {
	return e?.includes("mouse") && e !== "mousedown";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function $(e, t, n, r) {
	let i = !1, a = !1, o = r ?? us;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
function rl(e, t, n) {
	let r = n ?? us;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/reason-parts.mjs
var il = "none", al = "trigger-press", ol = "trigger-hover", sl = "trigger-focus", cl = "outside-press", ll = "item-press", ul = "close-press", dl = "increment-press", fl = "decrement-press", pl = "input-change", ml = "input-clear", hl = "input-blur", gl = "input-paste", _l = "focus-out", vl = "escape-key", yl = "list-navigation", bl = "keyboard", xl = "wheel", Sl = "cancel-open", Cl = "disabled", wl = "imperative-action", Tl = "window-resize";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingDelayGroup.mjs
J();
var El = /*#__PURE__*/ ue({
	hasProvider: !1,
	timeoutMs: 0,
	delayRef: { current: 0 },
	initialDelayRef: { current: 0 },
	timeout: new qs(),
	currentIdRef: { current: null },
	currentContextRef: { current: null }
});
function Dl(e, t) {
	e.current = t.current;
}
function Ol(e, t = { open: !1 }) {
	let { open: n } = t, r = e.useState("floatingId"), { currentIdRef: i, delayRef: a, timeoutMs: o, initialDelayRef: s, currentContextRef: c, hasProvider: l, timeout: u } = Pe(El), [d, f] = U(!1), p = G(n);
	return X(() => {
		p.current = n;
	}, [n]), X(() => {
		function t() {
			c.current?.setIsInstantPhase(!1), i.current = null, c.current = null, a.current = s.current, u.clear();
		}
		if (i.current && !n && i.current === r) {
			if (f(!1), o) {
				let n = r;
				return u.start(o, () => {
					e.select("open") || i.current && i.current !== n || t();
				}), () => {
					(p.current || i.current !== n) && u.clear();
				};
			}
			t();
		}
	}, [
		n,
		r,
		i,
		a,
		o,
		s,
		c,
		u,
		e
	]), X(() => {
		if (!n) return;
		let t = c.current, o = i.current;
		u.clear(), c.current = {
			onOpenChange: e.setOpen,
			setIsInstantPhase: f
		}, i.current = r, a.current = {
			open: 0,
			close: $c(s.current, "close")
		}, o !== null && o !== r ? (f(!0), t?.setIsInstantPhase(!0), t?.onOpenChange(!1, $(il))) : (f(!1), t?.setIsInstantPhase(!1));
	}, [
		n,
		r,
		e,
		i,
		a,
		s,
		c,
		u
	]), X(() => () => {
		if (i.current === r) {
			if (c.current = null, !p.current) return;
			i.current = null, Dl(a, s), u.clear();
		}
	}, [
		c,
		i,
		a,
		r,
		s,
		u
	]), K(() => ({
		activeIdRef: i,
		hasProvider: l,
		delayRef: a,
		isInstantPhase: d
	}), [
		i,
		l,
		a,
		d
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/FocusGuard.mjs
J();
var kl = /*#__PURE__*/ lt(function(e, t) {
	let [n, r] = U();
	X(() => {
		sc && oc && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ Y("span", {
		...e,
		ref: t,
		style: vo,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), Al = Math.min, jl = Math.max, Ml = Math.round, Nl = Math.floor, Pl = (e) => ({
	x: e,
	y: e
}), Fl = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Il(e, t, n) {
	return jl(e, Al(t, n));
}
function Ll(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Rl(e) {
	return e.split("-")[0];
}
function zl(e) {
	return e.split("-")[1];
}
function Bl(e) {
	return e === "x" ? "y" : "x";
}
function Vl(e) {
	return e === "y" ? "height" : "width";
}
function Hl(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Ul(e) {
	return Bl(Hl(e));
}
function Wl(e, t, n) {
	n === void 0 && (n = !1);
	let r = zl(e), i = Ul(e), a = Vl(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = $l(o)), [o, $l(o)];
}
function Gl(e) {
	let t = $l(e);
	return [
		Kl(e),
		t,
		Kl(t)
	];
}
function Kl(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var ql = ["left", "right"], Jl = ["right", "left"], Yl = ["top", "bottom"], Xl = ["bottom", "top"];
function Zl(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Jl : ql : t ? ql : Jl;
		case "left":
		case "right": return t ? Yl : Xl;
		default: return [];
	}
}
function Ql(e, t, n, r) {
	let i = zl(e), a = Zl(Rl(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Kl)))), a;
}
function $l(e) {
	let t = Rl(e);
	return Fl[t] + e.slice(t.length);
}
function eu(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function tu(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : eu(e);
}
function nu(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function ru(e, t) {
	return t < 0 || t >= e.length;
}
function iu(e, t) {
	return su(e.current, { disabledIndices: t });
}
function au(e, t) {
	return su(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function ou(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => su(e, {
		startingIndex: t,
		decrement: r,
		disabledIndices: o
	}), u, d = !1;
	if (!i) u = r ? Math.max(s, l()) : Math.min(c, l());
	else if (r ? t <= s : t >= c) {
		let n = r ? -1 : e.length;
		a && t !== n ? u = -1 : (u = r ? c : s, d = !0);
	} else u = l();
	return {
		index: ru(e, u) ? -1 : u,
		wrapped: d
	};
}
function su(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && cu(e, a, r));
	return a;
}
function cu(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !uu(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function lu(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function uu(e, t = e ? js(e) : null) {
	return !e || !e.isConnected || !t || lu(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var du = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function fu(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return ys(n) ? n.host : null;
}
function pu(e) {
	for (let t of Array.from(e.children)) if (ps(t) === "summary") return t;
	return null;
}
function mu(e, t) {
	let n = pu(t);
	return !!n && (e === n || Q(n, e));
}
function hu(e) {
	let t = e ? ps(e) : "";
	return e != null && e.matches(du) && (t !== "summary" || e.parentElement != null && ps(e.parentElement) === "details" && pu(e.parentElement) === e) && (t !== "details" || pu(e) == null) && (t !== "input" || e.type !== "hidden");
}
function gu(e) {
	if (!hu(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = fu(t)) {
		let n = t !== e, r = ps(t) === "slot";
		if (t.hasAttribute("inert") || n && ps(t) === "details" && !t.open && !mu(e, t) || t.hasAttribute("hidden") || !r && !_u(t, n)) return !1;
	}
	return !0;
}
function _u(e, t) {
	let n = js(e);
	return t ? n.display !== "none" : uu(e, n);
}
function vu(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = ps(e);
		if (t === "details" || t === "audio" || t === "video" || vs(e) && e.isContentEditable) return 0;
	}
	return t;
}
function yu(e) {
	if (ps(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function bu(e, t) {
	let n = yu(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = yu(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = yu(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function xu(e) {
	if (vs(e) && ps(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return vs(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Su(e, t) {
	xu(e).forEach((e) => {
		hu(e) && t.push(e), Su(e, t);
	});
}
function Cu(e, t, n) {
	xu(e).forEach((e) => {
		vs(e) && e.matches(t) && n.push(e), Cu(e, t, n);
	});
}
function wu(e) {
	return gu(e) && vu(e) >= 0;
}
function Tu(e) {
	let t = [];
	return Su(e, t), t.filter(gu);
}
function Eu(e) {
	let t = Tu(e);
	return t.filter((e) => vu(e) >= 0 && bu(e, t));
}
function Du(e, t) {
	let n = Eu(e), r = n.length;
	if (r === 0) return;
	let i = hc(Rs(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function Ou(e) {
	return Du(Rs(e).body, 1) || e;
}
function ku(e) {
	return Du(Rs(e).body, -1) || e;
}
function Au(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Q(n, r);
}
function ju(e) {
	Eu(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function Mu(e) {
	let t = [];
	Cu(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function Nu(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...Nu(e, t.id, n)]);
}
function Pu(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function Fu(e) {
	return `data-base-ui-${e}`;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var Iu = 0;
function Lu(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(Iu);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), cs;
	let o = requestAnimationFrame(a);
	return Iu = o, () => {
		Iu === o && (cancelAnimationFrame(o), Iu = 0);
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var Ru = "data-base-ui-inert", zu = /* @__PURE__ */ new WeakMap(), Bu = /* @__PURE__ */ new WeakSet(), Vu = /* @__PURE__ */ new WeakMap(), Hu = 0;
function Uu(e) {
	return e ? ys(e) ? e.host : Uu(e.parentNode) : null;
}
var Wu = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = Uu(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), Gu = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, Ku = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			ps(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function qu(e, t, n, { mark: r = !0 }) {
	let i = Wu(t, e), a = r ? Ku(t, Gu(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = Wu(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		Ku(t, Gu(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (zu.get(e) || 0) + 1;
			zu.set(e, r), o.push(e), r === 1 && n && Bu.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = (Vu.get(e) || 0) + 1;
		Vu.set(e, t), s.push(e), t === 1 && e.setAttribute(Ru, "");
	}), Hu += 1, () => {
		o.forEach((e) => {
			let t = (zu.get(e) || 0) - 1;
			zu.set(e, t), t || (Bu.has(e) || e.removeAttribute("aria-hidden"), Bu.delete(e));
		}), r && s.forEach((e) => {
			let t = (Vu.get(e) || 0) - 1;
			Vu.set(e, t), t || e.removeAttribute(Ru);
		}), --Hu, Hu || (zu = /* @__PURE__ */ new WeakMap(), Bu = /* @__PURE__ */ new WeakSet(), Vu = /* @__PURE__ */ new WeakMap());
	};
}
function Ju(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t;
	return qu(e, Rs(e[0]).body, n, { mark: r });
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useId.mjs
J();
var Yu = 0;
function Xu(e, t = "mui") {
	let n = G(void 0), r = Bs(), i = e ?? n.current;
	return W(() => {
		n.current ?? (Yu += 1, n.current = `${t}-${Yu}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var Zu = Mo.useId;
function Qu(e, t) {
	if (Zu !== void 0) {
		let n = Zu();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return Xu(e, t);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/getReactElementRef.mjs
J();
function $u(e) {
	if (!/*#__PURE__*/ Tt(e)) return null;
	let t = e, n = t.props;
	return (Ko(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/mergeObjects.mjs
function ed(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function td(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
		} else i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveClassName.mjs
function nd(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveStyle.mjs
function rd(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/merge-props/mergeProps.mjs
var id = {};
function ad(e, t, n, r, i) {
	if (!n && !r && !i && !e) return sd(t);
	let a = sd(e);
	return t && (a = cd(a, t)), n && (a = cd(a, n)), r && (a = cd(a, r)), i && (a = cd(a, i)), a;
}
function od(e) {
	if (e.length === 0) return id;
	if (e.length === 1) return sd(e[0]);
	let t = sd(e[0]);
	for (let n = 1; n < e.length; n += 1) t = cd(t, e[n]);
	return t;
}
function sd(e) {
	return fd(e) ? { ...e(id) } : ld(e);
}
function cd(e, t) {
	return fd(t) ? t(e) : ud(e, t);
}
function ld(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		dd(e, n) && (t[e] = md(n));
	}
	return t;
}
function ud(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = ed(e.style, r);
				break;
			case "className":
				e[n] = gd(e.className, r);
				break;
			default: e[n] = dd(n, r) ? pd(e[n], r) : r;
		}
	}
	return e;
}
function dd(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function fd(e) {
	return typeof e == "function";
}
function pd(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (_d(r)) {
			let i = r;
			hd(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : md(t) : e;
}
function md(e) {
	return e && ((...t) => {
		let n = t[0];
		return _d(n) && hd(n), e(...t);
	});
}
function hd(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function gd(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function _d(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useRenderElement.mjs
J();
function vd(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = Sd(r));
	let i = yd(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? us;
	return Cd(e, r, i, a);
}
function yd(e, t, n) {
	let { className: r, style: i } = e, { state: a = us, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? nd(r, a) : void 0, d = l ? rd(i, a) : void 0, f = l ? td(a, c) : us, p = l && s ? bd(s) : void 0, m = l ? ed(f, p) ?? {} : us;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? Co([
		m.ref,
		$u(n),
		...o
	]) : So(m.ref, $u(n), o) : So(null, null)), l ? (u !== void 0 && (m.className = gd(m.className, u)), d !== void 0 && (m.style = ed(m.style, d)), m) : us;
}
function bd(e) {
	return Array.isArray(e) ? od(e) : ad(void 0, e);
}
var xd = Symbol.for("react.lazy");
function Sd(e) {
	if (e?.$$typeof !== xd) return e;
	let t = Nt.toArray(e)[0];
	return /*#__PURE__*/ Tt(t) ? t : e;
}
function Cd(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = ad(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ Ot(t, e);
	}
	return wd(e, n);
}
function wd(e, t) {
	return e === "button" ? /*#__PURE__*/ w("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ w("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ w(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/constants.mjs
var Td = { style: { transition: "none" } }, Ed = { fallbackAxisSide: "none" }, Dd = { fallbackAxisSide: "end" }, Od = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingPortal.mjs
J();
var kd = /*#__PURE__*/ ue(null), Ad = () => Pe(kd), jd = Fu("portal");
function Md(e = {}) {
	let { ref: t, container: n, componentProps: r = us, elementProps: i } = e, a = Qu(), o = Ad()?.portalNode, [s, c] = U(null), [l, u] = U(null), d = Z((e) => {
		e !== null && u(e);
	}), f = G(null);
	X(() => {
		if (n === null) {
			f.current && (f.current = null, u(null), c(null));
			return;
		}
		let e = (n && (gs(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? f.current && (f.current = null, u(null), c(null)) : f.current !== e && (f.current = e, u(null), c(e));
	}, [n, o]);
	let p = vd("div", r, {
		ref: [t, d],
		props: [{
			id: a,
			[jd]: ""
		}, i]
	}), m = s && p ? /*#__PURE__*/ ht(p, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ Tt(p) ? p.props.id : void 0,
		subtree: m
	};
}
var Nd = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = Md({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), f = G(null), p = G(null), m = G(null), h = G(null), [g, _] = U(null), v = G(!1), y = g?.modal, b = g?.open, x = !!g && !g.modal && g.open && !!l;
	W(() => {
		if (!l || y) return;
		function e(e) {
			l && e.relatedTarget && Au(e) && (e.type === "focusin" ? v.current &&= (Mu(l), !1) : (ju(l), v.current = !0));
		}
		return Ls(zs(l, "focusin", e, !0), zs(l, "focusout", e, !0));
	}, [l, y]), X(() => {
		l && b === !0 && v.current && (Mu(l), v.current = !1);
	}, [b, l]);
	let S = K(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: _
	}), [l]);
	return /*#__PURE__*/ Y(O, { children: [d, /*#__PURE__*/ Y(kd.Provider, {
		value: S,
		children: [
			x && l && /*#__PURE__*/ Y(kl, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					Au(e, l) ? m.current?.focus() : ku(g ? g.domReference : null)?.focus();
				}
			}),
			x && l && /*#__PURE__*/ Y("span", {
				role: s,
				"aria-owns": u,
				style: Od
			}),
			l && /*#__PURE__*/ ht(a, l),
			x && l && /*#__PURE__*/ Y(kl, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					Au(e, l) ? h.current?.focus() : (Ou(g ? g.domReference : null)?.focus(), g?.closeOnFocusOut && g?.onOpenChange(!1, $("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function Pd() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
J();
var Fd = /*#__PURE__*/ ue(null), Id = /*#__PURE__*/ ue(null), Ld = () => Pe(Fd)?.id || null, Rd = (e) => {
	let t = Pe(Id);
	return e ?? t;
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveRef.mjs
function zd(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
J();
function Bd(e, t) {
	let n = ms(_c(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (dc(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var Vd = 20, Hd = [];
function Ud() {
	Hd = Hd.filter((e) => e.deref()?.isConnected);
}
function Wd(e) {
	Ud(), e && ps(e) !== "body" && (Hd.push(new WeakRef(e)), Hd.length > Vd && (Hd = Hd.slice(-20)));
}
function Gd() {
	return Ud(), Hd[Hd.length - 1]?.deref();
}
function Kd(e) {
	return e ? wu(e) ? e : Eu(e)[0] || e : null;
}
function qd(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = Tu(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return wu(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Jd(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, externalTree: m, getInsideElements: h } = e, g = t.useState("open"), _ = t.useState("domReferenceElement"), v = t.useState("floatingElement"), { events: y, dataRef: b } = t.context, x = Z(() => b.current.floatingContext?.nodeId), S = i === !1, C = Yc(_) && S, w = Lo(i), T = Lo(a), E = Lo(o), D = Lo(u), k = Lo(g), A = Rd(m), j = Ad(), M = G(!1), N = G(!1), P = G(!1), F = G(null), I = G(""), ee = G(""), L = G(null), te = G(null), R = So(L, p, j?.beforeInsideRef), ne = So(te, j?.afterInsideRef), z = Js(), re = Js(), ie = Gs(), ae = j != null, B = Zc(v), oe = Z((e = B) => e ? Eu(e) : []), se = Z(() => h?.().filter((e) => e != null) ?? []);
	W(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && Q(B, hc(Rs(B))) && oe().length === 0 && !C && lc(e);
		}
		return zs(Rs(B), "keydown", e);
	}, [
		r,
		B,
		c,
		C,
		oe
	]), W(() => {
		if (r || !g) return;
		let e = Rs(B);
		function t() {
			P.current = !1;
		}
		function n(e) {
			let t = _c(e), n = se(), r = Q(v, t) || Q(_, t) || Q(j?.portalNode, t) || n.some((e) => e === t || Q(e, t));
			P.current = !r, ee.current = e.pointerType || "keyboard", gc(t, "[data-base-ui-click-trigger]") && (N.current = !0, re.start(0, () => {
				N.current = !1;
			}));
		}
		function i() {
			ee.current = "keyboard";
		}
		return Ls(zs(e, "pointerdown", n, !0), zs(e, "pointerup", t, !0), zs(e, "pointercancel", t, !0), zs(e, "keydown", i, !0), t);
	}, [
		r,
		v,
		_,
		B,
		g,
		j,
		re,
		se
	]), W(() => {
		if (r || !l) return;
		let e = Rs(B);
		function n() {
			N.current = !0, re.start(0, () => {
				N.current = !1;
			});
		}
		function i(e) {
			let t = _c(e);
			wu(t) && (F.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = _c(n);
			c && r == null && a != null && Q(v, a) && Wd(a), queueMicrotask(() => {
				let o = x(), l = t.context.triggerElements, u = se(), p = r?.hasAttribute(Fu("focus-guard")) && [
					L.current,
					te.current,
					j?.beforeInsideRef.current,
					j?.afterInsideRef.current,
					j?.beforeOutsideRef.current,
					j?.afterOutsideRef.current,
					zd(f),
					zd(d)
				].includes(r), m = !(Q(_, r) || Q(v, r) || Q(r, v) || Q(j?.portalNode, r) || u.some((e) => e === r || Q(e, r)) || l.hasMatchingElement((e) => Q(e, r)) || p || A && (Nu(A.nodesRef.current, o).find((e) => Q(e.context?.elements.floating, r) || Q(e.context?.elements.domReference, r)) || Pu(A.nodesRef.current, o).find((e) => [e.context?.elements.floating, Zc(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === _ && B && qd(B), s && i !== _ && !uu(a) && hc(e) === e.body) {
					if (vs(B) && (B.focus(), s === "popup")) {
						ie.request(() => {
							B.focus();
						});
						return;
					}
					let e = oe(), t = F.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || B;
					vs(n) && n.focus();
				}
				b.current.insideReactTree ? b.current.insideReactTree = !1 : (C || !c) && r && m && !N.current && (C || r !== Gd()) && (M.current = !0, t.setOpen(!1, $(_l, n)));
			});
		}
		function o() {
			P.current || (b.current.insideReactTree = !0, z.start(0, () => {
				b.current.insideReactTree = !1;
			}));
		}
		let u = vs(_) ? _ : null;
		if (v || u) return Ls(u && zs(u, "focusout", a), u && zs(u, "pointerdown", n), v && zs(v, "focusin", i), v && zs(v, "focusout", a), v && j && zs(v, "focusout", o, !0));
	}, [
		r,
		_,
		v,
		B,
		c,
		A,
		j,
		t,
		l,
		s,
		oe,
		C,
		x,
		b,
		z,
		re,
		ie,
		d,
		f,
		se
	]), W(() => {
		if (r || !v || !g) return;
		let e = Array.from(j?.portalNode?.querySelectorAll(`[${Fu("portal")}]`) || []), t = (A ? Pu(A.nodesRef.current, x()) : []).find((e) => Yc(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Ju([
			v,
			...e,
			L.current,
			te.current,
			j?.beforeOutsideRef.current,
			j?.afterOutsideRef.current,
			...se(),
			t,
			zd(f),
			zd(d),
			C ? _ : null
		].filter((e) => e != null), {
			ariaHidden: c || C,
			mark: !1
		}), i = Ju([v, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		g,
		r,
		_,
		v,
		c,
		j,
		C,
		A,
		x,
		d,
		f,
		se
	]), X(() => {
		if (!g || r || !vs(B)) return;
		I.current = "", ee.current = "";
		let e = Rs(B), t = hc(e);
		queueMicrotask(() => {
			let n = w.current, r = typeof n == "function" ? n(D.current || "") : n;
			if (r === void 0 || r === !1 || Q(B, t)) return;
			let i = null, a = () => (i ??= oe(B), i[0] || B), o;
			o = r === !0 || r === null ? a() : zd(r), o ||= a();
			let s = Q(B, hc(e)), c = b.current.openEvent, l = c?.type === "mousedown" && dc(c);
			Lu(o, {
				sync: l,
				preventScroll: o === B,
				shouldFocus() {
					if (!k.current) return !1;
					if (s) return !0;
					let t = hc(e);
					return !(t !== o && Q(B, t));
				}
			});
		});
	}, [
		r,
		g,
		B,
		oe,
		w,
		D,
		k,
		b
	]);
	let ce = G(null);
	X(() => {
		if (r || !B) {
			ce.current = null;
			return;
		}
		ce.current &&= (ce.current.cancelled = !0, null);
		let e = Rs(B), t = hc(e), n = D.current == null;
		Wd(t);
		function i(e) {
			if (e.open || (I.current = Bd(e.nativeEvent, ee.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(Fu("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (M.current = !0), e.reason === "outside-press") {
				if (e.nested) M.current = !1;
				else if (dc(e.nativeEvent) || fc(e.nativeEvent)) M.current = !1;
				else {
					let e = !1;
					Rs(B).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? M.current = !1 : M.current = !0;
				}
			}
		}
		y.on("openchange", i);
		function a(e) {
			let r = T.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = _?.isConnected ? _ : null, o = t?.isConnected && ps(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= Gd() || null, typeof i == "boolean" ? s : zd(i) || s || null;
		}
		return () => {
			y.off("openchange", i);
			let t = hc(e), n = se(), r = Q(v, t) || n.some((e) => e === t || Q(e, t)) || A && Nu(A.nodesRef.current, x(), !1).some((e) => Q(e.context?.elements.floating, t)), o = T.current, s = I.current, c = a(s), l = { cancelled: !1 };
			ce.current = l, queueMicrotask(() => {
				ce.current === l && (ce.current = null);
				let n = Kd(c), i = E.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !M.current && vs(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				M.current = !1;
			});
		};
	}, [
		r,
		v,
		B,
		T,
		E,
		D,
		y,
		A,
		_,
		x,
		se
	]), X(() => {
		if (!oc || g || !v) return;
		let e = hc(Rs(v));
		vs(e) && qc(e) && Q(v, e) && e.blur();
	}, [g, v]), X(() => {
		if (!r && j) return j.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: g,
			onOpenChange: t.setOpen,
			domReference: _
		}), () => {
			j.setFocusManagerState(null);
		};
	}, [
		r,
		j,
		c,
		g,
		t,
		l,
		_
	]), X(() => {
		if (!r && B) return qd(B), () => {
			queueMicrotask(Ud);
		};
	}, [r, B]);
	let le = !r && (!c || !C) && (ae || c);
	return /*#__PURE__*/ Y(O, { children: [
		le && /*#__PURE__*/ Y(kl, {
			"data-type": "inside",
			ref: R,
			onFocus: (e) => {
				if (c) {
					let e = oe();
					Lu(e[e.length - 1]);
				} else j?.portalNode && (M.current = !1, Au(e, j.portalNode) ? Ou(_)?.focus() : zd(f ?? j.beforeOutsideRef)?.focus());
			}
		}),
		n,
		le && /*#__PURE__*/ Y(kl, {
			"data-type": "inside",
			ref: ne,
			onFocus: (e) => {
				c ? Lu(oe()[0]) : j?.portalNode && (l && (M.current = !0), Au(e, j.portalNode) ? ku(_)?.focus() : zd(d ?? j.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
J();
function Yd(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = al } = t, l = e.context.dataRef, u = G(void 0), d = Gs(), f = Js(), p = K(() => {
		function t(t, n, r, i) {
			let a = $(c, n, r);
			t && i === "touch" && s > 0 ? f.start(s, () => {
				e.setOpen(!0, a);
			}) : e.setOpen(t, a);
		}
		function n(t, n, r) {
			let a = l.current.openEvent, s = e.select("domReferenceElement") !== n;
			return t && s || !t || !i ? !0 : a && (typeof o == "function" ? o() : o) ? !r(a.type) : !1;
		}
		return {
			onPointerDown(e) {
				u.current = pc(e.pointerType, !0) && fc(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || pc(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = _c(s), p = qc(f);
				if (p || o === "virtual") {
					t(l, s, p ? f : i.currentTarget, o);
					return;
				}
				let m = i.currentTarget;
				d.request(() => {
					t(l, s, m, o);
				});
			},
			onClick(i) {
				if (r === "mousedown-only") return;
				let o = u.current;
				r === "mousedown" && o ? u.current = void 0 : pc(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
			},
			onKeyDown() {
				u.current = void 0;
			}
		};
	}, [
		l,
		r,
		a,
		c,
		e,
		o,
		i,
		d,
		f,
		s
	]);
	return K(() => n ? { reference: p } : us, [n, p]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useClientPoint.mjs
J();
function Xd(e, t) {
	let n = null, r = null, i = !1;
	return {
		contextElement: e || void 0,
		getBoundingClientRect() {
			let a = e?.getBoundingClientRect() || {
				width: 0,
				height: 0,
				x: 0,
				y: 0
			}, o = t.axis === "x" || t.axis === "both", s = t.axis === "y" || t.axis === "both", c = ["mouseenter", "mousemove"].includes(t.dataRef.current.openEvent?.type || "") && t.pointerType !== "touch", l = t.axis === "y" ? a.width : 0, u = t.axis === "x" ? a.height : 0, d = a.x, f = a.y;
			return n == null && t.x && o && (n = a.x - t.x), r == null && t.y && s && (r = a.y - t.y), d -= n || 0, f -= r || 0, (!i || c) && (d = o && t.x != null ? t.x : d, f = s && t.y != null ? t.y : f), i = !0, {
				width: l,
				height: u,
				x: d,
				y: f,
				top: f,
				right: d + l,
				bottom: f + u,
				left: d
			};
		}
	};
}
function Zd(e) {
	return e != null && e.clientX != null;
}
function Qd(e, t = {}) {
	let { enabled: n = !0, axis: r = "both" } = t, i = e.useState("open"), a = e.useState("floatingElement"), o = e.useState("domReferenceElement"), s = e.context.dataRef, c = G(!1), l = G(null), [u, d] = U(), [f, p] = U([]), m = Z((t) => {
		e.set("positionReference", t);
	}), h = Z((t, n, i) => {
		c.current || (!s.current.openEvent || Zd(s.current.openEvent)) && e.set("positionReference", Xd(i ?? o, {
			x: t,
			y: n,
			axis: r,
			dataRef: s,
			pointerType: u
		}));
	}), g = Z((e) => {
		i ? l.current || (h(e.clientX, e.clientY, e.currentTarget), p([])) : h(e.clientX, e.clientY, e.currentTarget);
	}), _ = pc(u) ? a : i;
	W(() => {
		if (!n) {
			m(o);
			return;
		}
		if (!_) return;
		function e() {
			l.current?.(), l.current = null;
		}
		let t = ms(a);
		function r(t) {
			let n = _c(t);
			Q(a, n) ? e() : h(t.clientX, t.clientY);
		}
		return !s.current.openEvent || Zd(s.current.openEvent) ? l.current = zs(t, "mousemove", r) : m(o), e;
	}, [
		_,
		n,
		a,
		s,
		o,
		e,
		h,
		m,
		f
	]), W(() => () => {
		e.set("positionReference", null);
	}, [e]), W(() => {
		n && !a && (c.current = !1);
	}, [n, a]), W(() => {
		!n && i && (c.current = !0);
	}, [n, i]);
	let v = K(() => {
		function e(e) {
			d(e.pointerType);
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove: g,
			onMouseEnter: g
		};
	}, [g]);
	return K(() => n ? {
		reference: v,
		trigger: v
	} : {}, [n, v]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
J();
function $d() {
	return !1;
}
function ef(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function tf(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = $d, bubbles: s, externalTree: c } = t, l = e.useState("open"), u = e.useState("floatingElement"), { dataRef: d, events: f } = e.context, p = Rd(c), m = Z(typeof i == "function" ? i : () => !1), h = typeof i == "function" ? m : i, g = h !== !1, _ = Z(() => a), { escapeKey: v, outsidePress: y } = ef(s), b = G(!1), x = G(!1), S = G(!1), C = G(!1), w = G(!1), T = G(""), E = G(null), D = Js(), O = Js(), k = Js(), A = Z(() => {
		O.clear(), d.current.insideReactTree = !1;
	}), j = Z((e) => {
		let t = d.current.floatingContext?.nodeId;
		return (p ? Nu(p.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), M = Z((t) => Gc(t, e.select("floatingElement")) || Gc(t, e.select("domReferenceElement"))), N = Z((t) => {
		o() && e.setOpen(!1, $(al, t.nativeEvent));
	}), P = Z((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = uc(t) ? t.nativeEvent : t;
		if (w.current || i.isComposing || !v && j("__escapeKeyBubbles")) return;
		let a = $(vl, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !v && !a.isPropagationAllowed && t.stopPropagation();
	}), F = Z(() => {
		d.current.insideReactTree = !0, O.start(0, A);
	}), I = Z((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = _c(t.nativeEvent);
		Q(e.select("floatingElement"), r) && (b.current || (b.current = !0, x.current = !1));
	}), ee = Z((e) => {
		l && n && (e.defaultPrevented || e.nativeEvent.defaultPrevented) && b.current && (x.current = !0);
	});
	W(() => {
		function e(e) {
			e.open || (C.current = !1);
		}
		return f.on("openchange", e), () => {
			f.off("openchange", e);
		};
	}, [f]), W(() => A, [A]), W(() => {
		if (!l || !n) return l || (C.current = !1, w.current = !1, T.current = "", E.current = null), A;
		d.current.__escapeKeyBubbles = v, d.current.__outsidePressBubbles = y;
		let t = new qs(), i = Rs(u);
		function a() {
			k.clear(), w.current = !0;
		}
		function o() {
			w.current = !0, k.start(oc ? 5 : 0, () => {
				w.current = !1;
			});
		}
		function s() {
			S.current = !0, t.start(0, () => {
				S.current = !1;
			});
		}
		function c() {
			b.current = !1, x.current = !1;
		}
		function f() {
			let e = T.current, t = e === "pen" || !e ? "mouse" : e, n = _(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function m(e) {
			let t = f();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function O(e) {
			let t = d.current.floatingContext?.nodeId, n = p && Nu(p.nodesRef.current, t).some((t) => Gc(e, t.context?.elements.floating));
			return M(e) || n;
		}
		function N(n) {
			if (m(n)) {
				n.type !== "click" && !M(n) && (t.clear(), S.current = !1), A();
				return;
			}
			if (d.current.insideReactTree) {
				A();
				return;
			}
			let r = _c(n), i = `[${Fu("inert")}]`, a = _s(r) ? r.getRootNode() : null, o = Array.from((ys(a) ? a : Rs(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => Q(e, r)))) return;
			let c = _s(r) ? r : null;
			for (; c && !As(c);) {
				let e = Ns(c);
				if (As(e) || !_s(e)) break;
				c = e;
			}
			if (!(o.length && _s(r) && !Kc(r) && !Q(r, e.select("floatingElement")) && o.every((e) => !Q(c, e)))) {
				if (vs(r) && !("touches" in n)) {
					let e = As(r), t = js(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!O(n)) {
					if (f() === "intentional") {
						if (n.detail !== 0 && !dc(n) && !C.current) return;
						if (S.current) {
							t.clear(), S.current = !1;
							return;
						}
					}
					typeof h == "function" && !h(n) || j("__outsidePressBubbles") || (e.setOpen(!1, $(cl, n)), A());
				}
			}
		}
		function F(t) {
			f() === "sloppy" && t.pointerType !== "touch" && e.select("open") && n && !M(t) && N(t);
		}
		function I(t) {
			if (f() !== "sloppy" || !e.select("open") || !n || M(t)) return;
			let r = t.touches[0];
			r && (E.current = {
				startTime: Date.now(),
				startX: r.clientX,
				startY: r.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, D.start(1e3, () => {
				E.current && (E.current.dismissOnTouchEnd = !1, E.current.dismissOnMouseDown = !1);
			}));
		}
		function ee(e, t) {
			let n = _c(e);
			if (!n) return;
			let r = zs(n, e.type, () => {
				t(e), r();
			});
		}
		function L(e) {
			T.current = "touch", ee(e, I);
		}
		function te(e) {
			D.clear(), e.type === "pointerdown" && (e.button === 0 && (C.current = !0), T.current = e.pointerType), (e.type !== "mousedown" || !E.current || E.current.dismissOnMouseDown) && ee(e, (e) => {
				e.type === "pointerdown" ? F(e) : N(e);
			});
		}
		function R(e) {
			if (e.type === "pointercancel" && (C.current = !1), !b.current) return;
			let n = x.current;
			c(), f() === "intentional" && (e.type === "pointercancel" ? n && s() : O(e) || (n ? s() : (typeof h != "function" || h(e)) && (t.clear(), S.current = !0, A())));
		}
		function ne(e) {
			if (f() !== "sloppy" || !E.current || M(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - E.current.startX), r = Math.abs(t.clientY - E.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (E.current.dismissOnTouchEnd = !0), i > 10 && (N(e), D.clear(), E.current = null);
		}
		function z(e) {
			ee(e, ne);
		}
		function re(e) {
			f() === "sloppy" && E.current && !M(e) && (E.current.dismissOnTouchEnd && N(e), D.clear(), E.current = null);
		}
		function ie(e) {
			ee(e, re);
		}
		let ae = Ls(r && Ls(zs(i, "keydown", P), zs(i, "compositionstart", a), zs(i, "compositionend", o)), g && Ls(zs(i, "click", te, !0), zs(i, "pointerdown", te, !0), zs(i, "pointerup", R, !0), zs(i, "pointercancel", R, !0), zs(i, "mousedown", te, !0), zs(i, "mouseup", R, !0), zs(i, "touchstart", L, {
			capture: !0,
			passive: !0
		}), zs(i, "touchmove", z, {
			capture: !0,
			passive: !0
		}), zs(i, "touchend", ie, {
			capture: !0,
			passive: !0
		})));
		return () => {
			ae(), t.clear(), c(), S.current = !1;
		};
	}, [
		d,
		u,
		r,
		g,
		h,
		l,
		n,
		v,
		y,
		P,
		A,
		_,
		j,
		M,
		p,
		e,
		D,
		k
	]);
	let L = K(() => ({
		onKeyDown: P,
		onPointerDown: N,
		onClick: N
	}), [P, N]), te = K(() => ({
		onKeyDown: P,
		onPointerDown: ee,
		onMouseDown: ee,
		onClickCapture: F,
		onMouseDownCapture(e) {
			F(), I(e);
		},
		onPointerDownCapture(e) {
			F(), I(e);
		},
		onMouseUpCapture: F,
		onTouchEndCapture: F,
		onTouchMoveCapture: F
	}), [
		P,
		F,
		I,
		ee
	]);
	return K(() => n ? {
		reference: L,
		floating: te,
		trigger: L
	} : {}, [
		n,
		L,
		te
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useSyncedFloatingRootContext.mjs
function nf(e) {
	let { popupStore: t, treatPopupAsFloatingElement: n = !1, floatingRootContext: r, floatingId: i, nested: a, onOpenChange: o } = e, s = t.useState("open"), c = t.useState("activeTriggerElement"), l = t.useState(n ? "popupElement" : "positionerElement"), u = o;
	return t.useSyncedValue("floatingId", i), X(() => {
		let e = {
			open: s,
			floatingId: i,
			referenceElement: c,
			floatingElement: l
		};
		_s(c) && (e.domReferenceElement = c), r.state.positionReference === r.state.referenceElement && (e.positionReference = c), r.update(e);
	}, [
		s,
		i,
		c,
		l,
		r
	]), r.context.onOpenChange = u, r.context.nested = a, r;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useTransitionStatus.mjs
J();
function rf(e, t = !1, n = !1, r = !1) {
	let [i, a] = U(e && t ? "idle" : void 0), [o, s] = U(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), X(() => {
		if (!e && o && i !== "ending" && n) {
			let e = Ws.request(() => {
				a("ending");
			});
			return () => {
				Ws.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), X(() => {
		if (!e || t || i === void 0) return;
		let n = Ws.request(() => {
			a(void 0);
		});
		return () => {
			Ws.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), X(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = Ws.request(() => {
			a("idle");
		});
		return () => {
			Ws.cancel(n);
		};
	}, [
		t,
		e,
		o,
		i
	]), {
		mounted: o,
		setMounted: s,
		transitionStatus: i
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/getFiniteAnimations.mjs
function af(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== 1e400 && t?.iterations !== 1e400;
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
J();
var of = null;
function sf(e) {
	if (!of) {
		let e = [];
		of = e, queueMicrotask(() => {
			of = null, nn(() => {
				for (let t of e) t();
			});
		});
	}
	of.push(e);
}
function cf(e, t = !1, n = !1) {
	let r = Gs();
	return Z((i, a = null) => {
		r.cancel();
		let o = zd(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? sf(() => {
				a?.aborted || i();
			}) : nn(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(af(s).map((e) => e.finished.then(cs))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (af(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = wc;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
		} else r.request(l);
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
J();
function lf(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = Z(a), s = cf(r, n, i);
	W(() => {
		if (!t) return;
		let e = new AbortController();
		return s(o, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		o,
		s
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useUnmountAfterClose.mjs
J();
function uf(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = Z(i), { mounted: c, setMounted: l, transitionStatus: u } = rf(t, !1, !1, o), d = !t && r;
	X(() => {
		t && s(!1);
	}, [t, s]);
	let f = G(c), p = G(!1), m = Bs(), h = () => {
		f.current = !1, l(!1), a();
	};
	X(() => {
		f.current = c, p.current && (p.current = !1, !t && c && h());
	});
	let g = Z(() => {
		f.current && (t ? (p.current = !0, m()) : h());
	});
	return lf({
		enabled: c && !t && !d,
		open: t,
		ref: n,
		onComplete() {
			t || g();
		}
	}), {
		mounted: c,
		transitionStatus: u,
		preventUnmountingOnClose: d,
		forceUnmount: g
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
J();
var df = {
	tabIndex: -1,
	[vc]: ""
};
function ff(e) {
	return (t) => t !== "touch" || e.current;
}
function pf(e, t = !1) {
	let n = Qu(), r = Ld() != null, i = xo(() => e(n, r)).current;
	return nf({
		popupStore: i,
		treatPopupAsFloatingElement: t,
		floatingRootContext: i.state.floatingRootContext,
		floatingId: n,
		nested: r,
		onOpenChange: i.setOpen
	}), i;
}
function mf({ handle: e, store: t }) {
	return X(() => e.attachStore(t), [e, t]), null;
}
function hf(e) {
	let t = e.context.triggerElements.size;
	e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function gf(e, t) {
	let n = G(null);
	return Z((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), hf(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), hf(t));
	});
}
function _f(e, t, n, r = !1) {
	let i = e.preventUnmountingOnClose;
	t ? i = !1 : r && (i = !0);
	let a = n?.id ?? null, o = e.activeTriggerId, s = e.activeTriggerElement;
	return (a || t) && (o = a, s = n ?? null), {
		open: t,
		preventUnmountingOnClose: i,
		activeTriggerId: o,
		activeTriggerElement: s,
		openedWithoutTrigger: t ? n == null : e.openedWithoutTrigger
	};
}
function vf(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
function yf(e, t, n, r = {}) {
	let i = n.reason, a = i === ol, o = t && i === "trigger-focus", s = !t && (i === "trigger-press" || i === "escape-key"), c = vf(n);
	if (e.context.onOpenChange?.(t, n), n.isCanceled) return;
	r.onBeforeDispatch?.(), e.state.floatingRootContext.dispatchOpenChange(t, n);
	let l = () => {
		let i = _f(e.state, t, n.trigger, c()), l = {
			...r.extraState,
			...i
		};
		o ? l.instantType = "focus" : s ? l.instantType = "dismiss" : a && (l.instantType = void 0), e.update(l);
	};
	a ? nn(l) : l();
}
function bf(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = gf(e, n), o = Z((t) => {
		let i = n.select("open"), a = n.select("activeTriggerId");
		if (a === e) {
			let e = {
				activeTriggerElement: t,
				...i ? r : null
			};
			n.update(e);
		} else if (a == null && i && !n.state.openedWithoutTrigger) {
			let i = {
				activeTriggerId: e ?? null,
				activeTriggerElement: t,
				...r
			};
			n.update(i);
		}
	}), s = Z((e) => {
		a(e), e && o(e);
	});
	return X(() => (s(t.current), () => s(null)), [
		s,
		t,
		n,
		e
	]), X(() => {
		if (i) {
			let e = {
				activeTriggerElement: t.current,
				...r
			};
			n.update(e);
		}
	}, [
		i,
		n,
		t,
		...Object.values(r)
	]), {
		registerTrigger: s,
		isMountedByThisTrigger: i
	};
}
function xf(e, t = {}) {
	let { closeOnActiveTriggerUnmount: n = !1 } = t, r = G(null), i = e.useState("open");
	X(() => {
		if (!i) {
			r.current = null, e.state.triggerCount !== 0 && e.set("triggerCount", 0), e.state.openedWithoutTrigger && e.set("openedWithoutTrigger", !1);
			return;
		}
		let t = e.context.triggerElements.size, a = {};
		e.state.triggerCount !== t && (a.triggerCount = t);
		let o = e.select("activeTriggerId"), s = null;
		if (o) {
			let t = e.context.triggerElements.getById(o);
			if (t) r.current = o, t !== e.state.activeTriggerElement && (a.activeTriggerElement = t);
			else {
				for (let [t, n] of e.context.triggerElements.entries()) if (n === e.state.activeTriggerElement) {
					a.activeTriggerId = t, a.activeTriggerElement = n, r.current = t;
					break;
				}
				a.activeTriggerId === void 0 && (r.current === o ? s = o : r.current = null);
			}
		} else r.current = null;
		if (!s && !o && !e.state.openedWithoutTrigger && t === 1) {
			let t = e.context.triggerElements.entries().next();
			if (!t.done) {
				let [e, n] = t.value;
				a.activeTriggerId = e, a.activeTriggerElement = n, r.current = e;
			}
		}
		(a.triggerCount !== void 0 || a.activeTriggerId !== void 0 || a.activeTriggerElement !== void 0) && e.update(a), s && n && queueMicrotask(() => {
			if (e.select("open") && e.select("activeTriggerId") === s && !e.context.triggerElements.getById(s)) {
				let t = $(il);
				e.setOpen(!1, t), t.isCanceled || e.update({
					activeTriggerId: null,
					activeTriggerElement: null
				});
			}
		});
	}, [
		i,
		e,
		e.useState("triggerCount"),
		e.useState("activeTriggerId"),
		e.useState("activeTriggerElement"),
		n
	]);
}
function Sf(e, t, n, r) {
	let { mounted: i, transitionStatus: a, forceUnmount: o } = uf({
		open: e,
		ref: t.context.popupRef,
		preventUnmountOnClose: t.useState("preventUnmountingOnClose"),
		setPreventUnmountOnClose: (e) => t.set("preventUnmountingOnClose", e),
		animateInitialOpen: r,
		onUnmount() {
			t.update({
				activeTriggerId: null,
				activeTriggerElement: null,
				mounted: !1,
				preventUnmountingOnClose: !1
			}), n?.(), t.context.onOpenChangeComplete?.(!1);
		}
	});
	return xo(() => (t.set("mounted", i), null)), t.useSyncedValues({
		mounted: i,
		transitionStatus: a
	}), {
		forceUnmount: o,
		transitionStatus: a
	};
}
function Cf(e, t) {
	e.useSyncedValues(t), X(() => () => {
		e.update({
			activeTriggerProps: us,
			inactiveTriggerProps: us,
			popupProps: us
		});
	}, [e]);
}
function wf(e, t) {
	X(() => {
		!t && e.state.openMethod !== null && e.set("openMethod", null);
	}, [t, e]), X(() => () => {
		e.state.openMethod !== null && e.set("openMethod", null);
	}, [e]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Tf = class {
	idMap = /* @__PURE__ */ new Map();
	add(e, t) {
		this.idMap.set(e, t);
	}
	delete(e) {
		this.idMap.delete(e);
	}
	hasElement(e) {
		for (let t of this.idMap.values()) if (t === e) return !0;
		return !1;
	}
	hasMatchingElement(e) {
		for (let t of this.idMap.values()) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.idMap.values();
	}
	get size() {
		return this.idMap.size;
	}
}, Ef = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Df = class extends ds {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: Pd(),
			nested: n,
			triggerElements: i
		}, Ef), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && mc(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		this.syncOnly || this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/popups/store.mjs
function Of(e, t, n = !1) {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		floatingRootContext: new Df({
			open: !1,
			transitionStatus: void 0,
			floatingElement: null,
			referenceElement: null,
			triggerElements: e,
			floatingId: t,
			syncOnly: !0,
			nested: n,
			onOpenChange: void 0
		}),
		floatingId: t,
		triggerCount: 0,
		preventUnmountingOnClose: !1,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		openedWithoutTrigger: !1,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		activeTriggerProps: us,
		inactiveTriggerProps: us,
		popupProps: us
	};
}
var kf = (e) => e.triggerIdProp ?? e.activeTriggerId, Af = (e) => e.openProp ?? e.open, jf = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
function Mf(e, t) {
	return t !== void 0 && Af(e) && kf(e) === t;
}
function Nf(e, t) {
	return Mf(e, t) ? !0 : t !== void 0 && Af(e) && kf(e) == null && !e.openedWithoutTrigger && e.triggerCount === 1;
}
var Pf = {
	open: Af,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => Af(e) && !e.mounted ? "starting" : e.transitionStatus,
	floatingRootContext: (e) => e.floatingRootContext,
	triggerCount: (e) => e.triggerCount,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: kf,
	activeTriggerElement: (e) => e.mounted ? e.activeTriggerElement : null,
	popupId: jf,
	isTriggerActive: (e, t) => t !== void 0 && kf(e) === t,
	isOpenedByTrigger: (e, t) => Mf(e, t),
	isMountedByTrigger: (e, t) => t !== void 0 && kf(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => Nf(e, t) ? jf(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => e.positionerElement
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
J();
function Ff(e) {
	let t = q((t) => e === void 0 ? cs : e.subscribeStore(t), [e]), n = q(() => e === void 0 ? void 0 : e.store, [e]);
	return (0, es.useSyncExternalStore)(t, n, () => e?.serverStore);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function If(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = Qu(), a = Ld() != null, o = xo(() => new Df({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new Tf(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return X(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = _s(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useFocus.mjs
J();
var Lf = ic && oc;
function Rf(e, t = {}) {
	let { enabled: n = !0, delay: r } = t, { events: i, dataRef: a } = e.context, o = G(!1), s = G(null), c = G(!0), l = Js();
	W(() => {
		let t = e.select("domReferenceElement");
		if (!n) return;
		let r = ms(t);
		function i() {
			let t = e.select("domReferenceElement");
			!e.select("open") && vs(t) && t === hc(Rs(t)) && (o.current = !0, s.current = t);
		}
		function a() {
			c.current = !0;
		}
		function l() {
			c.current = !1;
		}
		return Ls(zs(r, "blur", i), Lf && zs(r, "keydown", a, !0), Lf && zs(r, "pointerdown", l, !0));
	}, [e, n]), W(() => {
		if (!n) return;
		function t(t) {
			if (t.reason === "trigger-press" || t.reason === "escape-key") {
				let t = e.select("domReferenceElement");
				_s(t) && (s.current = t, o.current = !0);
			}
		}
		return i.on("openchange", t), () => {
			i.off("openchange", t);
		};
	}, [
		i,
		n,
		e
	]);
	let u = K(() => {
		function t() {
			o.current = !1, s.current = null;
		}
		return {
			onMouseLeave() {
				t();
			},
			onFocus(n) {
				let i = n.currentTarget;
				if (o.current) {
					if (s.current === i) return;
					t();
				}
				let a = _c(n.nativeEvent);
				if (_s(a)) {
					if (Lf && !n.relatedTarget) {
						if (!c.current && !qc(a)) return;
					} else if (!Xc(a)) return;
				}
				let u = Wc(n.relatedTarget, e.context.triggerElements), { nativeEvent: d, currentTarget: f } = n;
				e.select("open") && u || !r ? e.setOpen(!0, $(sl, d, f)) : l.start(r, () => {
					o.current || e.setOpen(!0, $(sl, d, f));
				});
			},
			onBlur(n) {
				t();
				let r = n.relatedTarget, i = n.nativeEvent, o = _s(r) && r.hasAttribute(Fu("focus-guard")) && r.getAttribute("data-type") === "outside";
				l.start(0, () => {
					let t = e.select("domReferenceElement"), n = hc(Rs(t));
					!r && n === t || Q(a.current.floatingContext?.refs.floating.current, n) || Q(t, n) || o || Wc(r ?? n, e.context.triggerElements) || e.setOpen(!1, $(sl, i));
				});
			}
		};
	}, [
		a,
		r,
		e,
		l
	]);
	return K(() => n ? {
		reference: u,
		trigger: u
	} : {}, [n, u]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverInteractionSharedState.mjs
var zf = class e {
	pointerType = void 0;
	interactedInside = !1;
	handler = void 0;
	blockMouseMove = !0;
	performedPointerEventsMutation = !1;
	pointerEventsScopeElement = null;
	pointerEventsReferenceElement = null;
	pointerEventsFloatingElement = null;
	restTimeoutPending = !1;
	openChangeTimeout = new qs();
	restTimeout = new qs();
	handleCloseOptions = void 0;
	static create() {
		return new e();
	}
	dispose = () => {
		this.openChangeTimeout.clear(), this.restTimeout.clear();
	};
	disposeEffect = () => this.dispose;
}, Bf = /* @__PURE__ */ new WeakMap();
function Vf(e) {
	if (!e.performedPointerEventsMutation) return;
	let t = e.pointerEventsScopeElement;
	t && Bf.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), Bf.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function Hf(e, t) {
	let { scopeElement: n, referenceElement: r, floatingElement: i } = t, a = Bf.get(n);
	a && a !== e && Vf(a), Vf(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = r, e.pointerEventsFloatingElement = i, Bf.set(n, e), n.style.pointerEvents = "none", r.style.pointerEvents = "auto", i.style.pointerEvents = "auto";
}
function Uf(e) {
	let t = e.context.dataRef.current, n = xo(() => t.hoverInteractionState ?? zf.create()).current;
	return t.hoverInteractionState ||= n, Vs(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverFloatingInteraction.mjs
J();
function Wf(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0, nodeId: i } = t, a = e.useState("open"), o = e.useState("floatingElement"), s = e.useState("domReferenceElement"), { dataRef: c } = e.context, l = Rd(), u = Ld(), d = Uf(e), f = Js(), p = Z(() => tl(c.current.openEvent?.type, d.interactedInside)), m = Z(() => nl(c.current.openEvent?.type)), h = Z(() => {
		Vf(d);
	});
	X(() => {
		a || (d.pointerType = void 0, d.restTimeoutPending = !1, d.interactedInside = !1, h());
	}, [
		a,
		d,
		h
	]), W(() => h, [h]), X(() => {
		if (n && a && d.handleCloseOptions?.blockPointerEvents && m() && _s(s) && o) {
			let e = s, t = o, n = Rs(o), r = l?.nodesRef.current.find((e) => e.id === u)?.context?.elements.floating;
			r && (r.style.pointerEvents = "");
			let i = d.pointerEventsScopeElement === t ? null : d.pointerEventsScopeElement, a = r === t ? null : r, c = d.handleCloseOptions?.getScope?.() ?? i ?? a ?? gc(e, "[data-rootownerid]") ?? n.body;
			return Hf(d, {
				scopeElement: c,
				referenceElement: e,
				floatingElement: t
			}), () => {
				h();
			};
		}
	}, [
		n,
		a,
		s,
		o,
		d,
		m,
		l,
		u,
		h
	]), W(() => {
		if (!n) return;
		function t() {
			return !!(l && u && Nu(l.nodesRef.current, u).length > 0);
		}
		function a(t) {
			let n = $c(r, "close", d.pointerType), i = () => {
				e.setOpen(!1, $(ol, t)), l?.events.emit("floating.closed", t);
			};
			n ? d.openChangeTimeout.start(n, i) : (d.openChangeTimeout.clear(), i());
		}
		function s(e) {
			let t = _c(e);
			Jc(t) ? d.interactedInside = gc(t, "[aria-haspopup]") != null : d.interactedInside = !1;
		}
		function g() {
			d.openChangeTimeout.clear(), f.clear(), l?.events.off("floating.closed", v), h();
		}
		function _(n) {
			if (t() && l) {
				l.events.on("floating.closed", v);
				return;
			}
			if (Wc(n.relatedTarget, e.context.triggerElements)) return;
			let r = c.current.floatingContext?.nodeId ?? i, o = n.relatedTarget;
			l && r && _s(o) && Nu(l.nodesRef.current, r, !1).some((e) => Q(e.context?.elements.floating, o)) || (d.handler ? d.handler(n) : (h(), m() && !p() && a(n)));
		}
		function v(n) {
			l && u && !t() && f.start(0, () => {
				l.events.off("floating.closed", v), e.setOpen(!1, $(ol, n)), l.events.emit("floating.closed", n);
			});
		}
		let y = o;
		return Ls(y && zs(y, "mouseenter", g), y && zs(y, "mouseleave", _), y && zs(y, "pointerdown", s, !0), () => {
			l?.events.off("floating.closed", v);
		});
	}, [
		n,
		o,
		e,
		c,
		r,
		i,
		m,
		p,
		h,
		d,
		l,
		u,
		f
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverReferenceInteraction.mjs
J();
var Gf = { current: null };
function Kf(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: o = 0, move: s = !0, triggerElementRef: c = Gf, externalTree: l, isActiveTrigger: u = !0, getHandleCloseContext: d, isClosing: f, shouldOpen: p, guardStaleOpen: m = !1 } = t, { dataRef: h, events: g } = e.context, _ = Rd(l), v = Uf(e), y = G(!1), b = Lo(i), x = Lo(r), S = Lo(o), C = Lo(n), w = Lo(p), T = Lo(f), E = Z(() => tl(h.current.openEvent?.type, v.interactedInside)), D = Z(() => w.current?.() !== !1), O = Z((t, n, r) => {
		let i = e.context.triggerElements;
		if (i.hasElement(n)) return !t || !Q(t, n);
		if (!_s(r)) return !1;
		let a = r;
		return i.hasMatchingElement((e) => Q(e, a)) && (!t || !Q(t, a));
	}), k = Z(() => {
		v.handler &&= (Rs(e.select("domReferenceElement")).removeEventListener("mousemove", v.handler), void 0);
	}), A = Z(() => {
		Vf(v);
	});
	return u && (v.handleCloseOptions = i?.__options), W(() => k, [k]), W(() => {
		if (!n) return;
		function e(e) {
			e.open ? y.current = !1 : (y.current = e.reason === ol, k(), v.openChangeTimeout.clear(), v.restTimeout.clear(), v.blockMouseMove = !0, v.restTimeoutPending = !1);
		}
		return g.on("openchange", e), () => {
			g.off("openchange", e);
		};
	}, [
		n,
		g,
		v,
		k
	]), W(() => {
		if (!n) return;
		function t(t, n = !0) {
			let r = $c(x.current, "close", v.pointerType);
			r ? v.openChangeTimeout.start(r, () => {
				e.setOpen(!1, $(ol, t)), _?.events.emit("floating.closed", t);
			}) : n && (v.openChangeTimeout.clear(), e.setOpen(!1, $(ol, t)), _?.events.emit("floating.closed", t));
		}
		let r = c.current ?? (u ? e.select("domReferenceElement") : null);
		if (!_s(r)) return;
		function i(t) {
			if (v.openChangeTimeout.clear(), v.blockMouseMove = !1, a && !pc(v.pointerType)) return;
			let n = el(S.current), r = $c(x.current, "open", v.pointerType), i = _c(t), o = t.currentTarget ?? null, s = e.select("domReferenceElement"), c = o;
			if (_s(i) && !e.context.triggerElements.hasElement(i)) {
				for (let t of e.context.triggerElements.elements()) if (Q(t, i)) {
					c = t;
					break;
				}
			}
			_s(o) && _s(s) && !e.context.triggerElements.hasElement(o) && Q(o, s) && (c = s);
			let l = c != null && O(s, c, i), u = e.select("open"), d = T.current?.() ?? e.select("transitionStatus") === "ending", f = !u && d && y.current, p = !l && _s(c) && _s(s) && Q(s, c) && f, m = n > 0 && !r, h = l && (u || f) || p, g = !u || l;
			h ? D() && e.setOpen(!0, $(ol, t, c)) : m || (r ? v.openChangeTimeout.start(r, () => {
				g && D() && e.setOpen(!0, $(ol, t, c));
			}) : g && D() && e.setOpen(!0, $(ol, t, c)));
		}
		function o(n) {
			if (E()) {
				A();
				return;
			}
			k();
			let r = Rs(e.select("domReferenceElement"));
			v.restTimeout.clear(), v.restTimeoutPending = !1;
			let i = h.current.floatingContext ?? d?.();
			if (!Wc(n.relatedTarget, e.context.triggerElements)) {
				if (b.current && i) {
					e.select("open") || v.openChangeTimeout.clear();
					let a = c.current;
					v.handler = b.current({
						...i,
						tree: _,
						x: n.clientX,
						y: n.clientY,
						onClose() {
							A(), k(), C.current && !E() && a === e.select("domReferenceElement") && t(n, !0);
						}
					}), r.addEventListener("mousemove", v.handler), v.handler(n);
				} else v.pointerType === "touch" && Q(e.select("floatingElement"), n.relatedTarget) || t(n);
			}
		}
		function l(e) {
			Q(r, e.relatedTarget) || (v.openChangeTimeout.clear(), v.restTimeout.clear(), v.restTimeoutPending = !1);
		}
		let f = m ? zs(r, "mouseout", l) : void 0;
		return s ? Ls(zs(r, "mousemove", i, { once: !0 }), zs(r, "mouseenter", i), zs(r, "mouseleave", o), f) : Ls(zs(r, "mouseenter", i), zs(r, "mouseleave", o), f);
	}, [
		k,
		A,
		h,
		x,
		e,
		n,
		b,
		v,
		u,
		O,
		E,
		a,
		s,
		S,
		c,
		_,
		C,
		d,
		T,
		D,
		m
	]), K(() => {
		if (!n) return;
		function t(e) {
			v.pointerType = e.pointerType;
		}
		return {
			onPointerDown: t,
			onPointerEnter: t,
			onMouseMove(t) {
				let { nativeEvent: n } = t, r = t.currentTarget, i = e.select("domReferenceElement"), o = e.select("open"), s = O(i, r, t.target);
				if (a && !pc(v.pointerType)) return;
				if (o && s && v.handleCloseOptions?.blockPointerEvents) {
					let t = e.select("floatingElement");
					if (t) {
						let e = v.handleCloseOptions?.getScope?.() ?? r.ownerDocument.body;
						Hf(v, {
							scopeElement: e,
							referenceElement: r,
							floatingElement: t
						});
					}
				}
				let c = el(S.current);
				if (o && !s || c === 0 || !s && v.restTimeoutPending && t.movementX ** 2 + t.movementY ** 2 < 2) return;
				v.restTimeout.clear();
				function l() {
					if (v.restTimeoutPending = !1, E()) return;
					let t = e.select("open");
					!v.blockMouseMove && (!t || s) && D() && e.setOpen(!0, $(ol, n, r));
				}
				v.pointerType === "touch" ? nn(() => {
					l();
				}) : s && o ? l() : (v.restTimeoutPending = !0, v.restTimeout.start(c, l));
			}
		};
	}, [
		n,
		v,
		E,
		O,
		a,
		e,
		S,
		D
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
J();
function qf(e) {
	return oc && e.movementX === 0 && e.movementY === 0;
}
function Jf(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Yf(e, t) {
	return Jf(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function Xf(e, t, n) {
	return Jf(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function Zf(e, t, n) {
	return Jf(t, n ? e === bc : e === xc, e === Cc);
}
function Qf(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : Jf(t, n ? e === xc : e === bc, e === Sc);
}
function $f(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: f = "auto", focusItemOnHover: p = !0, openOnArrowKeyDown: m = !0, disabledIndices: h = void 0, orientation: g = "vertical", triggerOrientation: _ = g, parentOrientation: v, id: y, resetOnPointerLeave: b = !0, externalTree: x, nestedReturnFocusRef: S, grid: C } = t, w = C != null, T = e.useState("open"), E = e.useState("floatingElement"), D = e.useState("domReferenceElement"), O = e.context.dataRef, k = Zc(E), A = Yc(D), j = Lo(k), M = Ld(), N = Rd(x), P = G(f), F = G(o ?? -1), I = G(null), ee = G(!0), L = Z((e) => {
		i(F.current === -1 ? null : F.current, e);
	}), te = G(!!E), R = G(T), ne = G(!1), z = G(!1), re = G(null), ie = Lo(h), ae = Lo(T), B = Lo(o), oe = Lo(b), se = Gs(), ce = Gs(), le = Z(() => {
		se.cancel();
		function e(e) {
			d || (re.current = Lu(e, {
				sync: ne.current,
				preventScroll: !0
			}));
		}
		let t = n.current[F.current], r = z.current;
		t && e(t), (ne.current ? (e) => e() : (e) => se.request(e))(() => {
			let i = n.current[F.current] || t;
			i && (t || e(i), me && (r || !ee.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	X(() => {
		O.current.orientation = g;
	}, [O, g]), X(() => {
		T || (I.current = null), T && f === "auto" || (P.current = f);
	}, [T, f]), X(() => {
		a && (T && E ? (F.current = o ?? -1, P.current && o != null && (z.current = !0, L())) : te.current && (F.current = -1, L()));
	}, [
		a,
		T,
		E,
		o,
		L
	]), X(() => {
		if (a) {
			if (!T) ne.current = !1;
			else if (E) {
				if (r == null) {
					if (ne.current = !1, B.current != null) return;
					if (te.current && (F.current = -1, le()), (!R.current || !te.current) && P.current && (I.current != null || P.current === !0 && I.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => ce.request(e) : queueMicrotask)(t), e += 1) : (F.current = I.current == null || Xf(I.current, _, u) || l ? iu(n) : au(n), I.current = null, L());
						};
						t();
					}
				} else ru(n.current, r) || (F.current = r, le(), z.current = !1);
			}
		}
	}, [
		a,
		T,
		E,
		r,
		B,
		l,
		n,
		_,
		u,
		L,
		le,
		ce
	]), X(() => {
		if (!a || E || !N || d || !te.current) return;
		let e = N.nodesRef.current, t = e.find((e) => e.id === M)?.context?.elements.floating, n = hc(Rs(D ?? t ?? null)), r = e.some((e) => e.context && Q(e.context.elements.floating, n));
		t && !r && ee.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		E,
		D,
		N,
		M,
		d
	]), X(() => {
		R.current = T, te.current = !!E;
	});
	let ue = r != null, de = Z((e) => {
		if (!ae.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (F.current !== t || r !== t) && (F.current = t, L(e));
	}), fe = Z(() => v ?? N?.nodesRef.current.find((e) => e.id === M)?.context?.dataRef?.current.orientation), V = Z(() => iu(n, ie.current)), pe = Z((t) => {
		if (ee.current = !1, ne.current = !0, t.which === 229 || !ae.current && t.currentTarget === j.current) return;
		if (l && Qf(t.key, g, u, w)) {
			Yf(t.key, fe()) || lc(t), e.setOpen(!1, $(yl, t.nativeEvent));
			let n = S?.current ?? D;
			vs(n) && n.focus();
			return;
		}
		r != null && r !== F.current && !ru(n.current, r) && (F.current = r);
		let i = F.current, a = iu(n, h), o = au(n, h);
		if (A || (t.key === "Home" && (lc(t), F.current = a, L(t)), t.key === "End" && (lc(t), F.current = o, L(t))), C != null) {
			let e = C(t, F.current, n, g, c, u, h, a, o);
			if (e != null && e !== F.current && (F.current = e, L(t)), g === "both") return;
		}
		if (Yf(t.key, g)) {
			lc(t);
			let e = hc(t.currentTarget.ownerDocument);
			if (T && !d && Q(t.currentTarget, e) && !n.current.some((t) => t != null && Q(t, e))) {
				F.current = Xf(t.key, g, u) ? a : o, L(t), r === F.current && le();
				return;
			}
			let { index: l, wrapped: f } = ou(n.current, i, {
				decrement: !Xf(t.key, g, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: h,
				minIndex: a,
				maxIndex: o
			});
			f && (ne.current = !1), F.current = l, L(t);
		}
	}), me = K(() => ({
		onFocus(e) {
			ne.current = !0, de(e);
		},
		onClick({ currentTarget: e }) {
			d || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			qf(e) || (ne.current = !0, z.current = !1, p && de(e));
		},
		onPointerLeave(e) {
			if (!ae.current || !ee.current || e.pointerType === "touch") return;
			ne.current = !0;
			let t = e.relatedTarget;
			if (p && !n.current.includes(t) && oe.current && (re.current?.(), re.current = null, F.current = -1, L(e), !d)) {
				let e = j.current, t = hc(Rs(e));
				e && Q(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		de,
		ae,
		j,
		p,
		n,
		L,
		oe,
		d
	]), H = K(() => d && T && ue && { "aria-activedescendant": `${y}-${r}` }, [
		d,
		T,
		ue,
		y,
		r
	]), he = K(() => ({
		...A ? {} : H,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && T && !d) {
				let n = _c(t.nativeEvent);
				if (n && !Q(j.current, n)) return;
				lc(t);
				let r = $(_l, t.nativeEvent);
				e.setOpen(!1, r);
				let i = S?.current ?? D;
				!r.isCanceled && vs(i) && i.focus();
			} else pe(t);
		},
		onPointerMove(e) {
			qf(e) || (ee.current = !0);
		}
	}), [
		H,
		pe,
		j,
		A,
		e,
		T,
		d,
		D,
		S
	]), ge = K(() => {
		function t(t) {
			e.setOpen(!0, $(yl, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			f === "auto" && dc(e.nativeEvent) && (P.current = !d);
		}
		function r(e) {
			P.current = f, f === "auto" && fc(e.nativeEvent) && (P.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				ee.current = !1;
				let i = n.key.startsWith("Arrow"), a = Zf(n.key, fe(), u), o = Yf(n.key, r ? g : _), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (d && r && (!l || qc(n.currentTarget))) return pe(n);
				if (r || m || !i) {
					if (s) {
						let e = Yf(n.key, fe());
						I.current = l && e ? null : n.key;
					}
					l ? a && (lc(n), r ? (F.current = V(), L(n), d && j.current?.focus()) : t(n)) : o && (B.current != null && (F.current = B.current), lc(n), !r && m ? t(n) : pe(n), r && L(n));
				}
			},
			onFocus(t) {
				t.target === t.currentTarget && e.select("open") && !d && (F.current = -1, L(t));
			},
			onPointerDown: r,
			onPointerEnter: r,
			onMouseDown: n,
			onClick: n
		};
	}, [
		pe,
		f,
		V,
		l,
		L,
		e,
		m,
		g,
		_,
		fe,
		u,
		B,
		d,
		j
	]), _e = K(() => ({
		...H,
		...ge
	}), [H, ge]);
	return K(() => a ? {
		reference: _e,
		floating: he,
		item: me,
		trigger: ge
	} : {}, [
		a,
		_e,
		he,
		ge,
		me
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
J();
function ep(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: u = null } = t, d = Z(s), f = e.useState("open"), p = Js(), m = G(""), h = G(u ?? i ?? -1), g = G(null), _ = Z((e) => {
		function t(e) {
			return r?.current[e];
		}
		function s(e) {
			let n = t(e);
			return n && !uu(n) || n?.matches(":disabled") ? !1 : o == null || !cu(ls, e, o);
		}
		function c(e, t, n = 0) {
			if (e.length === 0) return -1;
			let r = (n % e.length + e.length) % e.length, i = t.toLowerCase();
			for (let t = 0; t < e.length; t += 1) {
				let n = (r + t) % e.length;
				if (e[n]?.toLowerCase().startsWith(i) && s(n)) return n;
			}
			return -1;
		}
		let _ = n.current;
		if (m.current.length > 0 && e.key === " " && (lc(e), d?.(!0)), m.current.length > 0 && m.current[0] !== " " && c(_, m.current) === -1 && e.key !== " " && d?.(!1), _ == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		f && e.key !== " " && (lc(e), d?.(!0));
		let v = m.current === "";
		v && (h.current = u ?? i ?? -1), _.every((e, t) => e && s(t) ? e[0]?.toLowerCase() !== e[1]?.toLowerCase() : !0) && m.current === e.key && (m.current = "", h.current = g.current), m.current += e.key, p.start(l, () => {
			m.current = "", h.current = g.current, d?.(!1);
		});
		let y = ((v ? u ?? i ?? -1 : h.current) ?? 0) + 1, b = c(_, m.current, y);
		b === -1 ? e.key !== " " && (m.current = "", d?.(!1)) : (a?.(b, e), g.current = b);
	}), v = Z((t) => {
		let n = t.relatedTarget, r = e.select("domReferenceElement"), i = e.select("floatingElement");
		Q(r, n) || Q(i, n) || (p.clear(), m.current = "", h.current = g.current, d?.(!1));
	});
	X(() => {
		(f || u === null) && (p.clear(), g.current = null, m.current !== "" && (m.current = "", d?.(!1)));
	}, [
		f,
		u,
		p,
		d
	]);
	let y = K(() => ({
		onKeyDown: _,
		onBlur: v
	}), [_, v]);
	return K(() => c ? {
		reference: y,
		floating: y
	} : {}, [c, y]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/safePolygon.mjs
var tp = .1, np = tp * tp, rp = .5;
function ip(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function ap(e, t, n, r, i, a, o, s, c, l) {
	let u = !1;
	return ip(e, t, n, r, i, a) && (u = !u), ip(e, t, i, a, o, s) && (u = !u), ip(e, t, o, s, c, l) && (u = !u), ip(e, t, c, l, n, r) && (u = !u), u;
}
function op(e, t, n) {
	return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function sp(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function cp(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new qs(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * np;
			return u = e, d = t, f = n, o < s;
		}
		function m() {
			n.clear(), a();
		}
		return function(r) {
			n.clear();
			let a = i.domReference, u = i.floating;
			if (!a || !u || c == null || e == null || t == null) return;
			let { clientX: d, clientY: f } = r, h = _c(r), g = r.type === "mouseleave", _ = Q(u, h), v = Q(a, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && _s(r.relatedTarget) && Q(u, r.relatedTarget)) return;
			function y() {
				return !!(s && Nu(s.nodesRef.current, o).length > 0);
			}
			function b() {
				y() || m();
			}
			if (y()) return;
			let x = a.getBoundingClientRect(), S = u.getBoundingClientRect(), C = e > S.right - S.width / 2, w = t > S.bottom - S.height / 2, T = S.width > x.width, E = S.height > x.height, D = (T ? x : S).left, O = (T ? x : S).right, k = (E ? x : S).top, A = (E ? x : S).bottom;
			if (c === "top" && t >= x.bottom - 1 || c === "bottom" && t <= x.top + 1 || c === "left" && e >= x.right - 1 || c === "right" && e <= x.left + 1) {
				b();
				return;
			}
			let j = !1;
			switch (c) {
				case "top":
					j = sp(d, f, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = sp(d, f, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = sp(d, f, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = sp(d, f, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !op(d, f, x) || !g && p(d, f)) {
				b();
				return;
			}
			let M = !1;
			switch (c) {
				case "top": {
					let n = T ? rp / 2 : rp * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t + rp + 1, o = C || T ? S.bottom - rp : S.top, s = C ? T ? S.bottom - rp : S.top : S.bottom - rp;
					M = ap(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "bottom": {
					let n = T ? rp / 2 : rp * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t - rp, o = C || T ? S.top + rp : S.bottom, s = C ? T ? S.top + rp : S.bottom : S.top + rp;
					M = ap(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "left": {
					let n = E ? rp / 2 : rp * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e + rp + 1, o = w || E ? S.right - rp : S.left, s = w ? E ? S.right - rp : S.left : S.right - rp;
					M = ap(d, f, o, S.top, s, S.bottom, a, r, a, i);
					break;
				}
				case "right": {
					let n = E ? rp / 2 : rp * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e - rp, o = w || E ? S.left + rp : S.right, s = w ? E ? S.left + rp : S.right : S.left + rp;
					M = ap(d, f, a, r, a, i, o, S.top, s, S.bottom);
					break;
				}
			}
			M ? l || n.start(40, b) : b();
		};
	};
	return r.__options = {
		...e,
		blockPointerEvents: t
	}, r;
}
// node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function lp(e, t, n) {
	let { reference: r, floating: i } = e, a = Hl(t), o = Ul(t), s = Vl(o), c = Rl(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = zl(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function up(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Ll(t, e), p = tu(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = nu(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = nu(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var dp = 50, fp = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: up
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = lp(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < dp && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = lp(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, pp = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Ll(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Rl(r), _ = Hl(o), v = Rl(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [$l(o)] : Gl(o)), x = p !== "none";
			!d && x && b.push(...Ql(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Wl(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === Hl(t) || T.every((e) => Hl(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = Hl(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, mp = /*#__PURE__*/ new Set(["left", "top"]);
async function hp(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Rl(n), s = zl(n), c = Hl(n) === "y", l = mp.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Ll(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var gp = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await hp(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, _p = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = Ll(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Hl(i), p = Bl(f), m = u[p], h = u[f], g = (e, t) => Il(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, vp = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Ll(e, t), u = {
				x: n,
				y: r
			}, d = Hl(i), f = Bl(d), p = u[f], m = u[d], h = Ll(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = mp.has(Rl(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, yp = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = Ll(e, t), c = await i.detectOverflow(t, s), l = Rl(n), u = zl(n), d = Hl(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = Al(p - c[m], g), y = Al(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * jl(c.left, c.right) : S = p - 2 * jl(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
// node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function bp(e) {
	let t = js(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = vs(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Ml(n) !== a || Ml(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function xp(e) {
	return _s(e) ? e : e.contextElement;
}
function Sp(e) {
	let t = xp(e);
	if (!vs(t)) return Pl(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = bp(t), o = (a ? Ml(n.width) : n.width) / r, s = (a ? Ml(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Cp = /*#__PURE__*/ Pl(0);
function wp(e) {
	let t = ms(e);
	return !ks() || !t.visualViewport ? Cp : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Tp(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === ms(e);
}
function Ep(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = xp(e), o = Pl(1);
	t && (r ? _s(r) && (o = Sp(r)) : o = Sp(e));
	let s = Tp(a, n, r) ? wp(a) : Pl(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = ms(a), t = _s(r) ? ms(r) : r, n = e, i = Is(n);
		for (; i && t !== n;) {
			let e = Sp(i), t = i.getBoundingClientRect(), r = js(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = ms(i), i = Is(n);
		}
	}
	return nu({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Dp(e, t) {
	let n = Ms(e).scrollLeft;
	return t ? t.left + n : Ep(hs(e)).left + n;
}
function Op(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Dp(e, n),
		y: n.top + t.scrollTop
	};
}
function kp(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = hs(r), s = t ? Ss(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Pl(1), u = Pl(0), d = vs(r);
	if ((d || !a) && ((ps(r) !== "body" || bs(o)) && (c = Ms(r)), d)) {
		let e = Ep(r);
		l = Sp(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Op(o, c) : Pl(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Ap(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function jp(e) {
	let t = Ms(e), n = e.ownerDocument.body, r = jl(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = jl(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Dp(e), o = -t.scrollTop;
	return js(n).direction === "rtl" && (a += jl(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Mp = 25;
function Np(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = ms(e), a = hs(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !ks() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Dp(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Mp && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Pp(e, t) {
	let n = Ep(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Sp(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Fp(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Np(e, n, t);
	else if (t === "document") r = jp(hs(e));
	else if (_s(t)) r = Pp(t, n);
	else {
		let n = wp(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return nu(r);
}
function Ip(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Fs(e, [], !1).filter((e) => _s(e) && ps(e) !== "body"), i = null, a = js(e).position === "fixed", o = a ? Ns(e) : e;
	for (; _s(o) && !As(o);) {
		let e = js(o), t = Ds(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Ns(o);
	}
	return t.set(e, r), r;
}
function Lp(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Ss(t) ? [] : Ip(t, this._c) : [].concat(n), r], o = Fp(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Fp(t, a[e], i);
		s = jl(n.top, s), c = Al(n.right, c), l = Al(n.bottom, l), u = jl(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Rp(e) {
	let { width: t, height: n } = bp(e);
	return {
		width: t,
		height: n
	};
}
function zp(e, t, n) {
	let r = vs(t), i = hs(t), a = n === "fixed", o = Ep(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Pl(0);
	if ((r || !a) && ((ps(t) !== "body" || bs(i)) && (s = Ms(t)), r)) {
		let e = Ep(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Dp(i));
	let l = i && !r && !a ? Op(i, s) : Pl(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Bp(e) {
	return js(e).position === "static";
}
function Vp(e, t) {
	if (!vs(e) || js(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return hs(e) === n && (n = n.ownerDocument.body), n;
}
function Hp(e, t) {
	let n = ms(e);
	if (Ss(e)) return n;
	if (!vs(e)) {
		let t = Ns(e);
		for (; t && !As(t);) {
			if (_s(t) && !Bp(t)) return t;
			t = Ns(t);
		}
		return n;
	}
	let r = Vp(e, t);
	for (; r && xs(r) && Bp(r);) r = Vp(r, t);
	return r && As(r) && Bp(r) && !Ds(r) ? n : r || Os(e) || n;
}
var Up = async function(e) {
	let t = this.getOffsetParent || Hp, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: zp(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function Wp(e) {
	return js(e).direction === "rtl";
}
var Gp = {
	convertOffsetParentRelativeRectToViewportRelativeRect: kp,
	getDocumentElement: hs,
	getClippingRect: Lp,
	getOffsetParent: Hp,
	getElementRects: Up,
	getClientRects: Ap,
	getDimensions: Rp,
	getScale: Sp,
	isElement: _s,
	isRTL: Wp
};
function Kp(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function qp(e, t, n) {
	let r = null, i, a = hs(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = Nl(d), h = Nl(a.clientWidth - (u + f)), g = Nl(a.clientHeight - (d + p)), _ = Nl(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: jl(0, Al(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Kp(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = ms(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function Jp(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = xp(e), u = i || a ? [...l ? Fs(l) : [], ...t ? Fs(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? qp(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Ep(e) : null;
	c && g();
	function g() {
		let t = Ep(e);
		h && !Kp(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Yp = gp, Xp = _p, Zp = pp, Qp = yp, $p = vp, em = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Gp,
		...i.platform,
		_c: r
	};
	return fp(e, t, {
		...i,
		platform: a
	});
};
// node_modules/.pnpm/@floating-ui+react-dom@2.1.9_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0_/node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
J();
var tm = typeof document < "u" ? Me : function() {};
function nm(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!nm(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !nm(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function rm(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function im(e, t) {
	let n = rm(e);
	return Math.round(t * n) / n;
}
function am(e) {
	let t = G(e);
	return tm(() => {
		t.current = e;
	}), t;
}
function om(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = U({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = U(r);
	nm(f, r) || p(r);
	let [m, h] = U(null), [g, _] = U(null), v = q((e) => {
		e !== S.current && (S.current = e, h(e));
	}, []), y = q((e) => {
		e !== C.current && (C.current = e, _(e));
	}, []), b = a || m, x = o || g, S = G(null), C = G(null), w = G(u), T = c != null, E = am(c), D = am(i), O = am(l), k = q(() => {
		if (!S.current || !C.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: f
		};
		D.current && (e.platform = D.current), em(S.current, C.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: O.current !== !1
			};
			A.current && !nm(w.current, t) && (w.current = t, nn(() => {
				d(t);
			}));
		});
	}, [
		f,
		t,
		n,
		D,
		O
	]);
	tm(() => {
		l === !1 && w.current.isPositioned && (w.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let A = G(!1);
	tm(() => (A.current = !0, () => {
		A.current = !1;
	}), []), tm(() => {
		if (b && (S.current = b), x && (C.current = x), b && x) {
			if (E.current) return E.current(b, x, k);
			k();
		}
	}, [
		b,
		x,
		k,
		E,
		T
	]);
	let j = K(() => ({
		reference: S,
		floating: C,
		setReference: v,
		setFloating: y
	}), [v, y]), M = K(() => ({
		reference: b,
		floating: x
	}), [b, x]), N = K(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!M.floating) return e;
		let t = im(M.floating, u.x), r = im(M.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...rm(M.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		M.floating,
		u.x,
		u.y
	]);
	return K(() => ({
		...u,
		update: k,
		refs: j,
		elements: M,
		floatingStyles: N
	}), [
		u,
		k,
		j,
		M,
		N
	]);
}
var sm = (e, t) => {
	let n = Yp(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, cm = (e, t) => {
	let n = Xp(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, lm = (e, t) => ({
	fn: $p(e).fn,
	options: [e, t]
}), um = (e, t) => {
	let n = Zp(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, dm = (e, t) => {
	let n = Qp(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/root/SelectRootContext.mjs
J();
var fm = /*#__PURE__*/ ue(void 0), pm = /*#__PURE__*/ ue(void 0);
function mm() {
	let e = Pe(fm);
	if (e === void 0) throw Error(Bo(60));
	return e;
}
function hm() {
	let e = Pe(pm);
	if (e === void 0) throw Error(Bo(61));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var gm = "data-valid", _m = "data-invalid", vm = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, ym = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, bm = { valid(e) {
	return e === null ? null : e ? { [gm]: "" } : { [_m]: "" };
} };
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/field-root-context/FieldRootContext.mjs
J();
var xm = /*#__PURE__*/ ue({
	invalid: void 0,
	name: void 0,
	validityData: {
		state: vm,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: cs,
	disabled: void 0,
	setTouched: cs,
	setDirty: cs,
	setFilled: cs,
	setFocused: cs,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: ym,
	registerFieldControl: cs,
	validation: {
		getValidationProps: (e, t = us) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: cs,
		getInputControl: () => null,
		commit: async () => {},
		change: cs
	}
});
function Sm(e = !0) {
	let t = Pe(xm);
	if (t.setValidityData === cs && !e) throw Error(Bo(28));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function Cm(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = Sm(), s = xo(() => Symbol());
	X(() => {
		let c = s.current;
		i ? o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}) : o(c, void 0);
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		s,
		n
	]), X(() => {
		let e = s.current;
		return () => {
			o(e, void 0);
		};
	}, [o, s]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useBaseUiId.mjs
function wm(e) {
	return Qu(e, "base-ui");
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
J();
var Tm = /*#__PURE__*/ ue({
	controlId: void 0,
	registerControlId: cs,
	resetControlId: cs,
	labelId: void 0,
	setLabelId: cs,
	messageIds: [],
	setMessageIds: cs,
	getDescriptionProps: (e) => e
});
function Em() {
	return Pe(Tm);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
J();
function Dm(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = Em(), o = wm(), s = xo(() => Symbol()), c = G(!1), l = G(!1), u = Z(() => {
		c.current && i !== cs && (c.current = !1, i(s.current, void 0));
	});
	return X(() => {
		if (!n || i === cs) {
			u();
			return;
		}
		let e;
		if (t !== void 0) l.current = !0, e = t;
		else if (l.current) e = o;
		else {
			a();
			return;
		}
		e === void 0 ? u() : (c.current = !0, i(s.current, e));
	}, [
		t,
		n,
		i,
		a,
		o,
		s,
		u
	]), X(() => u, [u]), (n ? r : void 0) ?? t ?? o;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/areArraysEqual.mjs
function Om(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/itemEquality.mjs
var km = (e, t) => Object.is(e, t);
function Am(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function jm(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !Om(e, t, (e, t) => Am(e, t, n)) : e !== t;
}
function Mm(e, t, n) {
	return e ? e.some((e) => e !== void 0 && Am(t, e, n)) : !1;
}
function Nm(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && Am(e, t, n)) : -1;
}
function Pm(e, t) {
	if (t !== km) return (n) => Mm(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function Fm(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(Pm(t, n)) : Nm(e, t, n);
	return i === -1 ? null : i;
}
function Im(e, t, n, r, i, a) {
	return Mm(r, t, i) ? a != null && e > a && Mm(r, n[a], i) ? a : e : e === a ? Fm(n, r, i, !0) : a;
}
function Lm(e, t, n) {
	return e.filter((e) => !Am(t, e, n));
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/serializeValue.mjs
function Rm(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/resolveValueLabel.mjs
J();
function zm(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function Bm(e) {
	return zm(e?.[0]);
}
function Vm(e) {
	return Bm(e) ? e.flatMap((e) => e.items) : e;
}
function Hm(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (Bm(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function Um(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return Rm(e);
}
function Wm(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Rm(e.value) : Rm(e);
}
function Gm(e, t, n) {
	function r() {
		return Um(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? r();
	if (Array.isArray(t)) {
		let n = Vm(t);
		if (typeof e != "object" || !e) {
			let t = n.find((t) => t.value === e);
			return t && t.label != null ? t.label : r();
		}
		if ("value" in e) {
			let t = n.find((t) => t && t.value === e.value);
			if (t && t.label != null) return t.label;
		}
	}
	return r();
}
function Km(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/*#__PURE__*/ Y(O, { children: Gm(r, t, n) }, i)), e), []);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/store.mjs
var qm = {
	id: (e) => e.id,
	labelId: (e) => e.labelId,
	modal: (e) => e.modal,
	multiple: (e) => e.multiple,
	disabled: (e) => e.disabled,
	readOnly: (e) => e.readOnly,
	required: (e) => e.required,
	highlightItemOnHover: (e) => e.highlightItemOnHover,
	items: (e) => e.items,
	itemToStringLabel: (e) => e.itemToStringLabel,
	isItemEqualToValue: (e) => e.isItemEqualToValue,
	value: (e) => e.value,
	hasSelectedValue: (e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : Wm(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? Hm(e.items) : !1,
	open: (e) => e.open,
	mounted: (e) => e.mounted,
	forceMount: (e) => e.forceMount,
	transitionStatus: (e) => e.transitionStatus,
	openMethod: (e) => e.openMethod,
	activeIndex: (e) => e.activeIndex,
	selectedIndex: (e) => e.selectedIndex,
	isActive: (e, t) => e.activeIndex === t,
	isSelected: (e, t) => {
		let n = e.isItemEqualToValue, r = e.value;
		return e.multiple ? Array.isArray(r) && r.some((e) => Am(t, e, n)) : Am(t, r, n);
	},
	isSelectedByFocus: (e, t) => e.selectedIndex === t,
	popupProps: (e) => e.popupProps,
	triggerProps: (e) => e.triggerProps,
	itemRoot: (e) => e.itemRoot,
	triggerElement: (e) => e.triggerElement,
	positionerElement: (e) => e.positionerElement,
	listElement: (e) => e.listElement,
	popupSide: (e) => e.popupSide,
	scrollUpArrowVisible: (e) => e.scrollUpArrowVisible,
	scrollDownArrowVisible: (e) => e.scrollDownArrowVisible,
	hasScrollArrows: (e) => e.hasScrollArrows
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/form-context/FormContext.mjs
J();
var Jm = /*#__PURE__*/ ue({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: cs,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function Ym() {
	return Pe(Jm);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useValueChanged.mjs
J();
function Xm(e, t) {
	let n = G(e), r = Z(t);
	X(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
J();
function Zm(e) {
	let t = G(""), n = q((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: q((n) => {
			n.detail === 0 ? e(n, "keyboard") : ("pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "");
		}, [e]),
		onPointerDown: n
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
J();
function Qm(e, t) {
	let { onClick: n, onPointerDown: r } = Zm(Z((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (tc ? "touch" : ""));
	}));
	return K(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function $m(e) {
	let [t, n] = U(null), r = Qm(e, n);
	return Xm(e, (t) => {
		t && !e && n(null);
	}), K(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/clamp.mjs
function eh(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function th(e, t) {
	return Math.max(0, e - t);
}
function nh(e, t) {
	if (t <= 0) return 0;
	let n = eh(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/root/SelectRoot.mjs
J();
function rh(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: u, disabled: d = !1, readOnly: f = !1, required: p = !1, modal: m = !0, actionsRef: h, inputRef: g, onOpenChangeComplete: _, items: v, multiple: y = !1, itemToStringLabel: b, itemToStringValue: x, isItemEqualToValue: S = km, highlightItemOnHover: C = !0, children: w } = e, { clearErrors: T } = Ym(), { setDirty: E, setTouched: D, setFocused: O, validityData: k, setFilled: A, name: j, disabled: M, validation: N, validationMode: P } = Sm(), F = Dm({ id: t }), I = M || d, ee = j ?? c, [L, te] = jo({
		controlled: n,
		default: y ? r ?? ls : r,
		name: "Select",
		state: "value"
	}), [R, ne] = jo({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), z = G([]), re = G([]), ie = G(null), ae = G(null), B = G(0), oe = G(null), se = G([]), ce = G(!1), le = G(null), ue = G(null), de = G({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), fe = G(!1), V = G(L), { openMethod: pe, triggerProps: me } = $m(R), H = xo(() => new ds({
		id: F,
		labelId: void 0,
		modal: m,
		multiple: y,
		disabled: I,
		readOnly: f,
		required: p,
		highlightItemOnHover: C,
		itemToStringLabel: b,
		itemToStringValue: x,
		isItemEqualToValue: S,
		value: L,
		open: R,
		mounted: R,
		transitionStatus: void 0,
		items: v,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: us,
		triggerProps: us,
		itemRoot: {
			props: us,
			multiple: y,
			disabled: I,
			readOnly: f,
			isItemEqualToValue: S
		},
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		popupSide: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	}, {
		setValue: cs,
		setOpen: cs,
		handleScrollArrowVisibility: cs,
		onOpenChangeComplete: cs,
		listRef: z,
		popupRef: ie,
		scrollHandlerRef: ae,
		scrollArrowsMountedCountRef: B,
		valueRef: oe,
		valuesRef: se,
		labelsRef: re,
		typingRef: ce,
		selectionRef: de,
		firstItemTextRef: le,
		selectedItemTextRef: ue,
		alignItemWithTriggerActiveRef: fe,
		initialValueRef: V
	}, qm)).current, [he, ge] = U(!1), { mounted: _e, transitionStatus: ve, forceUnmount: ye } = uf({
		open: R,
		ref: ie,
		preventUnmountOnClose: he,
		setPreventUnmountOnClose: ge,
		onUnmount() {
			H.update({
				activeIndex: null,
				openMethod: null,
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			}), _?.(!1);
		}
	}), be = H.useState("activeIndex"), xe = H.useState("selectedIndex"), Se = H.useState("triggerElement"), Ce = H.useState("positionerElement"), we = ko(pe), Te = pe ?? we, Ee = K(() => y ? "" : Wm(L, x), [
		y,
		L,
		x
	]), De = K(() => y && Array.isArray(L) ? L.map((e) => Wm(e, x)) : Wm(L, x), [
		y,
		L,
		x
	]);
	Cm(Lo(Se), F, L, Z(() => De), !I, c);
	let Oe = y ? Array.isArray(L) && L.length > 0 : L != null && Ee !== "";
	X(() => {
		A(Oe);
	}, [Oe, A]), X(function() {
		let e = Fm(se.current, L, S, y);
		e === null && (ue.current = null), R || H.set("selectedIndex", e);
	}, [
		y,
		R,
		L,
		S,
		H
	]), Xm(L, () => {
		T(ee), E(jm(L, k.initialValue, S)), N.change(L);
	});
	let ke = Z((e, t) => {
		let n = t, r = vf(n);
		s?.(e, n), t.isCanceled || (e || ge(r()), ne(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (D(!0), O(!1), P === "onBlur" && N.commit(L)));
	});
	Ne(h, () => ({
		unmount: ye,
		close: () => {
			H.state.open && ke(!1, $(wl));
		}
	}), [
		ye,
		ke,
		H
	]);
	let Ae = Z((e, t) => {
		i?.(e, t), t.isCanceled || te(e);
	}), je = Z((e) => {
		let t = th(e.scrollHeight, e.clientHeight), n = nh(e.scrollTop, t), r = n > 0, i = n < t;
		H.set("scrollUpArrowVisible", r), H.set("scrollDownArrowVisible", i);
	}), W = If({
		open: R,
		onOpenChange: ke,
		elements: {
			reference: Se,
			floating: Ce
		}
	}), Me = Yd(W, {
		enabled: !I,
		event: "mousedown"
	}), q = tf(W), Pe = $f(W, {
		enabled: !I,
		listRef: z,
		activeIndex: be,
		selectedIndex: xe,
		disabledIndices: ls,
		onNavigate(e) {
			(e !== null || R) && H.set("activeIndex", e);
		},
		focusItemOnHover: C
	}), Fe = ep(W, {
		enabled: !I && (R || !f && !y),
		listRef: re,
		activeIndex: be,
		selectedIndex: xe,
		disabledIndices: (e) => Ao(z.current[e]),
		onMatch(e) {
			R ? H.set("activeIndex", e) : Ae(se.current[e], $(il));
		},
		onTyping(e) {
			ce.current = e;
		}
	}), Ie = K(() => ad(Fe.reference, Pe.reference, q.reference, Me.reference, me), [
		Me.reference,
		Fe.reference,
		Pe.reference,
		q.reference,
		me
	]), Le = K(() => ad(df, Fe.floating, Pe.floating, q.floating), [
		Fe.floating,
		Pe.floating,
		q.floating
	]), Re = Pe.item ?? us, ze = K(() => ({
		props: Re,
		multiple: y,
		disabled: I,
		readOnly: f,
		isItemEqualToValue: S
	}), [
		Re,
		y,
		I,
		f,
		S
	]);
	H.useContextCallback("setValue", Ae), H.useContextCallback("setOpen", ke), H.useContextCallback("handleScrollArrowVisibility", je), H.useContextCallback("onOpenChangeComplete", _), Oo(() => {
		H.update({
			popupProps: Le,
			triggerProps: Ie,
			itemRoot: ze
		});
	}), H.useSyncedValues({
		id: F,
		modal: m,
		multiple: y,
		disabled: I,
		readOnly: f,
		required: p,
		highlightItemOnHover: C,
		value: L,
		open: R,
		mounted: _e,
		transitionStatus: ve,
		popupProps: Le,
		triggerProps: Ie,
		itemRoot: ze,
		items: v,
		itemToStringLabel: b,
		itemToStringValue: x,
		isItemEqualToValue: S,
		openMethod: Te
	});
	let Be = So(g, N.inputRef), Ve = y ? void 0 : ee, He = K(() => !y || !Array.isArray(L) || !ee ? null : L.map((e) => {
		let t = Wm(e, x);
		return /*#__PURE__*/ Y("input", {
			type: "hidden",
			form: l,
			name: ee,
			value: t,
			disabled: I
		}, t);
	}), [
		y,
		L,
		l,
		ee,
		x,
		I
	]);
	return /*#__PURE__*/ Y(fm.Provider, {
		value: H,
		children: [
			/*#__PURE__*/ Y(pm.Provider, {
				value: W,
				children: w
			}),
			/*#__PURE__*/ Y("input", {
				...N.getValidationProps(I, {
					onFocus() {
						H.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || I || f) return;
						let t = e.currentTarget.value, n = $(il, e.nativeEvent);
						function r() {
							if (y) return;
							let e = t.toLowerCase(), r = se.current.findIndex((t) => Wm(t, x).toLowerCase() === e || Um(t, b).toLowerCase() === e);
							r === -1 && (r = se.current.findIndex((t, n) => {
								let r = re.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = se.current[r];
							i != null && Ae(i, n);
						}
						H.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: F && Ve == null ? `${F}-hidden-input` : void 0,
				form: l,
				name: Ve,
				autoComplete: u,
				value: Ee,
				disabled: I,
				required: p && !(y && Oe),
				readOnly: f,
				ref: Be,
				style: ee ? yo : vo,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			He
		]
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function ih(e, t) {
	let n = wm(e);
	return X(() => (t(n), () => {
		t((e) => e === n ? void 0 : e);
	}), [n, t]), n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/useLabel.mjs
function ah(e = {}) {
	let { id: t, fallbackControlId: n, native: r = !1, setLabelId: i, focusControl: a } = e, { controlId: o, setLabelId: s } = Em(), c = ih(t, Z((e) => {
		s(e), i?.(e);
	})), l = o ?? n;
	function u(e) {
		if (a) {
			a(e, l);
			return;
		}
		if (!l) return;
		let t = oh(e.currentTarget, l);
		vs(t) && sh(t);
	}
	function d(e) {
		gc(_c(e.nativeEvent), "button,input,select,textarea") || (!e.defaultPrevented && e.detail > 1 && e.preventDefault(), r || u(e));
	}
	return r ? {
		id: c,
		htmlFor: l,
		onMouseDown: d
	} : {
		id: c,
		onClick: d,
		onPointerDown(e) {
			e.preventDefault();
		}
	};
}
function oh(e, t) {
	let n = e.getRootNode();
	for (; ys(n);) {
		let e = n.getElementById(t);
		if (e) return e;
		n = n.host.getRootNode();
	}
	return Rs(e).getElementById(t);
}
function sh(e) {
	e.focus({ focusVisible: !0 });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function ch(e) {
	return e == null ? void 0 : `${e}-label`;
}
function lh(e, t) {
	return e ?? t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/label/SelectLabel.mjs
J();
var uh = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = a;
	delete o.id;
	let s = Sm(), c = mm(), l = c.useState("triggerElement"), u = c.useState("id"), d = ah({
		id: ch(u),
		fallbackControlId: l?.id ?? u,
		setLabelId(e) {
			let t = typeof e == "function" ? e(c.state.labelId) : e;
			c.set("labelId", t);
		}
	});
	return vd("div", e, {
		ref: t,
		state: s.state,
		props: [d, a],
		stateAttributesMapping: bm
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function dh(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = Sm(), a = Z((t) => {
		(t ? !e : i.current === a) && (i.current = t && a, n?.(t), r(t));
	});
	return X(() => {
		let e = t.current;
		return e?.getRootNode()?.activeElement === e && a(!0), () => a(!1);
	}, [
		e,
		t,
		a
	]), a;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/getPseudoElementBounds.mjs
var fh = 5;
function ph(e, t) {
	let n = mh(t);
	return e.clientX >= n.left - fh && e.clientX <= n.right + fh && e.clientY >= n.top - fh && e.clientY <= n.bottom + fh;
}
function mh(e) {
	let t = e.getBoundingClientRect(), n = ms(e);
	if (cc) return t;
	let r = n.getComputedStyle(e, "::before"), i = n.getComputedStyle(e, "::after");
	if (r.content === "none" && i.content === "none") return t;
	let a = parseFloat(r.width) || 0, o = parseFloat(r.height) || 0, s = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0, l = Math.max(t.width, a, s), u = Math.max(t.height, o, c), d = l - t.width, f = u - t.height;
	return {
		left: t.left - d / 2,
		right: t.right + d / 2,
		top: t.top - f / 2,
		bottom: t.bottom + f / 2
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
J();
var hh = /*#__PURE__*/ ue(void 0);
function gh(e = !1) {
	let t = Pe(hh);
	if (t === void 0 && !e) throw Error(Bo(16));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
J();
function _h(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: K(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || o) || !a && n) && (e["aria-disabled"] = n), a && (!t || s) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		o,
		s,
		a,
		i
	]) };
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/dispatchClickWithModifiers.mjs
function vh(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (ms(e)).PointerEvent("click", {
		bubbles: !0,
		cancelable: !0,
		composed: !0,
		detail: n,
		pointerType: r,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		altKey: t.altKey,
		metaKey: t.metaKey
	}));
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/use-button/useButton.mjs
J();
function yh(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = G(null), s = gh(!0), c = a ?? s !== void 0, { props: l } = _h({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = q(() => {
		let e = o.current;
		bh(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return X(u, [u]), {
		getButtonProps: q((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return ad({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (hd(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = bh(r), s = !i && xh(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), vh(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), vh(r, e)));
				},
				onKeyUp(e) {
					t || (hd(e), a?.(e), e.target === e.currentTarget && i && c && bh(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), vh(e.currentTarget, e)));
				},
				onPointerDown(e) {
					t ? e.preventDefault() : s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: Z((e) => {
			o.current = e, u();
		})
	};
}
function bh(e) {
	return vs(e) && e.tagName === "BUTTON";
}
function xh(e) {
	return vs(e) && e.tagName === "A" && !!e.href;
}
var Sh = "data-popup-side";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/trigger/SelectTrigger.mjs
J();
var Ch = 400, wh = {
	...Bc,
	...bm,
	popupSide: (e) => e ? { [Sh]: e } : null,
	value: () => null
}, Th = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, validationMode: u, validation: d, state: f, disabled: p } = Sm(), { labelId: m } = Em(), h = mm(), g = h.useState("readOnly"), _ = h.useState("required"), v = h.useState("disabled"), y = p || v || a, b = h.useState("open"), x = h.useState("mounted"), S = h.useState("value"), C = h.useState("triggerProps"), w = h.useState("positionerElement"), T = h.useState("listElement"), E = h.useState("popupSide"), D = h.useState("id"), O = h.useState("labelId"), k = h.useState("hasSelectedValue"), A = x && w ? E : null, j = i ?? D, M = lh(m, O);
	Dm({ id: i });
	let N = Lo(w), P = G(null), F = dh(y, P), { getButtonProps: I, buttonRef: ee } = yh({
		disabled: y,
		native: o
	}), L = h.useStateSetter("triggerElement"), te = Js(), R = Js(), ne = Js();
	W(() => {
		if (b) return ne.start(Ch, () => {
			h.context.selectionRef.current.allowUnselectedMouseUp = !0, h.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			ne.clear();
		};
		h.context.selectionRef.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1,
			dragY: 0
		}, R.clear();
	}, [
		b,
		h,
		R,
		ne
	]);
	let z = ad(C, {
		id: j,
		role: "combobox",
		"aria-expanded": b,
		"aria-haspopup": "listbox",
		"aria-controls": b ? T?.id ?? Zc(w)?.id : void 0,
		"aria-labelledby": M,
		"aria-readonly": g || void 0,
		"aria-required": _ || void 0,
		tabIndex: y ? -1 : 0,
		onFocus(e) {
			F(!0), b && h.context.alignItemWithTriggerActiveRef.current && h.context.setOpen(!1, $(il, e.nativeEvent)), te.start(0, () => {
				h.set("forceMount", !0);
			});
		},
		onBlur(e) {
			Q(w, e.relatedTarget) || (l(!0), F(!1), u === "onBlur" && d.commit(S));
		},
		onMouseDown(e) {
			if (b) return;
			let t = Rs(e.currentTarget);
			function n(e) {
				if (!P.current) return;
				let t = e.target;
				Q(P.current, t) || Q(N.current, t) || ph(e, P.current) || h.context.setOpen(!1, $(Sl, e));
			}
			R.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, I), re = d.getValidationProps(y, z);
	re.role = "combobox";
	let ie = {
		...f,
		open: b,
		disabled: y,
		value: S,
		readOnly: g,
		popupSide: A,
		placeholder: !k
	};
	return vd("button", e, {
		ref: [
			t,
			P,
			ee,
			L
		],
		state: ie,
		stateAttributesMapping: wh,
		props: re
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/value/SelectValue.mjs
J();
var Eh = { value: () => null }, Dh = /*#__PURE__*/ lt(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = mm(), l = c.useState("value"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? Km(l, u, d) : Gm(l, u, d)), vd("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: Eh
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/icon/SelectIcon.mjs
J();
var Oh = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return vd("span", e, {
		state: { open: mm().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: zc
	});
});
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/inertValue.mjs
function kh(e) {
	return Ko(19) ? e : e ? "true" : void 0;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
J();
var Ah = /*#__PURE__*/ ue({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function jh() {
	return Pe(Ah);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
J();
function Mh(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = Z(i), [, o] = U(0), s = xo(Ph).current, c = xo(Nh).current, l = G(0), u = G(!0), d = G(null), f = G(null), p = Z(() => {
		u.current || (u.current = !0, o((e) => e + 1));
	}), m = Z((e, t) => {
		c.set(e, t), p();
	}), h = Z((e) => {
		c.delete(e), p();
	}), g = Z((e) => {
		let t = /* @__PURE__ */ new Map();
		return n.current.length = 0, r && (r.current.length = 0), e.forEach((e) => {
			t.set(e.element, {
				...e.registration.metadata ?? {},
				index: e.index
			}), n.current[e.index] = e.element, r && (r.current[e.index] = e.registration.label === void 0 ? e.registration.textRef?.current?.textContent ?? e.element.textContent : e.registration.label);
		}), l.current = n.current.length, t;
	});
	function _(e) {
		if (f.current?.disconnect(), f.current = null, typeof MutationObserver != "function" || e.length < 2) return;
		let t = new MutationObserver((n) => {
			if (!Lh(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && Rh(r, n) > 0) {
					t.disconnect(), p();
					return;
				}
				r = n;
			}
		});
		f.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = Ih(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let v = Z(() => {
		let [e, t] = Fh(c), n = g(e), r = d.current, i = !r || r.length !== e.length || e.some((e, t) => {
			let n = r[t];
			return e.index !== n.index || e.element !== n.element || e.registration.index !== n.registration.index || e.registration.metadata !== n.registration.metadata;
		});
		_(t), d.current = e, u.current = !1, i && (s.forEach((e) => e(n)), a(n));
	});
	X(() => (!u.current && d.current && g(d.current), () => {
		n.current = [], r && (r.current = []);
	}), [
		n,
		r,
		g
	]), X(() => {
		u.current && v();
	}), X(() => () => {
		f.current?.disconnect(), u.current = !0;
	}, []);
	let y = Z((e) => (s.add(e), () => {
		s.delete(e);
	})), b = K(() => ({
		register: m,
		unregister: h,
		subscribeMapChange: y,
		nextIndexRef: l
	}), [
		m,
		h,
		y,
		l
	]);
	return /*#__PURE__*/ Y(Ah.Provider, {
		value: b,
		children: t
	});
}
function Nh() {
	return /* @__PURE__ */ new Map();
}
function Ph() {
	return /* @__PURE__ */ new Set();
}
function Fh(e) {
	let t = /* @__PURE__ */ new Set(), n = [], r = [];
	e.forEach((e, i) => {
		if (!i.isConnected) return;
		let a = e.index, o = {
			index: a ?? -1,
			element: i,
			registration: e
		};
		a === null ? r.push(o) : a >= 0 && (t.add(a), n.push(o));
	});
	let i = 0;
	return r.sort((e, t) => Rh(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function Ih(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function Lh(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function Rh(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
J();
function zh(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, u] = U(null), d = G(null), f = Rd(n), p = K(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), m = om({
		...e,
		elements: {
			...p,
			...l && { reference: l }
		}
	}), h = q((e) => {
		let t = _s(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		u(t), m.refs.setReference(t);
	}, [m.refs]), g = K(() => ({
		...m.refs,
		setPositionReference: h,
		domReference: d
	}), [m.refs, h]), _ = K(() => ({
		...m.elements,
		domReference: o
	}), [m.elements, o]), v = K(() => ({
		...m,
		dataRef: r.context.dataRef,
		open: s,
		onOpenChange: r.setOpen,
		events: r.context.events,
		floatingId: c,
		refs: g,
		elements: _,
		nodeId: t,
		rootStore: r
	}), [
		m,
		g,
		_,
		t,
		r,
		s,
		c
	]);
	return X(() => {
		o && (d.current = o);
	}, [o]), X(() => {
		r.context.dataRef.current.floatingContext = v;
		let e = f?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = v);
	}), K(() => ({
		...m,
		context: v,
		refs: g,
		elements: _,
		rootStore: r
	}), [
		m,
		g,
		_,
		v,
		r
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/direction-context/DirectionContext.mjs
J();
var Bh = /*#__PURE__*/ ue(void 0);
function Vh() {
	return Pe(Bh)?.direction ?? "ltr";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var Hh = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Ll(e, t) || {};
		if (l == null) return {};
		let d = tu(u), f = {
			x: n,
			y: r
		}, p = Ul(i), m = Vl(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = Il(D, k, O), j = !c.arrow && zl(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Uh = (e, t) => {
	let { name: n, fn: r } = Hh(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, Wh = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, Gh = {
	sideX: "left",
	sideY: "top"
}, Kh = "--available-width", qh = "--available-height", Jh = "--anchor-width", Yh = "--anchor-height", Xh = "--transform-origin";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useAnchorPositioning.mjs
J();
var Zh = Kh, Qh = qh;
function $h(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function eg(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: $h(t, Rl(i), n),
		align: zl(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function tg(e) {
	return ng(e, zh);
}
function ng(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: u = !1, arrowPadding: d = 5, disableAnchorTracking: f = !1, inline: p, keepMounted: m = !1, floatingRootContext: h, mounted: g, collisionAvoidance: _, shift: v, nodeId: y, adaptiveOrigin: b, lazyFlip: x = !1, externalTree: S } = e, C = _.side || "flip", w = _.align || "flip", T = _.fallbackAxisSide || "end", E = v?.crossAxis ?? !1, D = v?.rootBoundary, O = typeof n == "function" ? n : void 0, k = Z(O), A = O ? k : n, j = Lo(n), M = Lo(g), N = Vh() === "rtl", [P, F] = U(null);
	!g && P !== null && F(null);
	let I = x === "placement", ee = P ? Rl(P) : null, L = P && I ? zl(P) || "center" : null, te = ee || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": N ? "left" : "right",
		"inline-start": N ? "right" : "left"
	}[i], R = L || o, ne = R === "center" ? te : `${te}-${R}`, z = l;
	typeof z == "number" ? z = {
		top: z,
		right: z,
		bottom: z,
		left: z
	} : z &&= {
		top: z.top || 0,
		right: z.right || 0,
		bottom: z.bottom || 0,
		left: z.left || 0
	};
	let re = +(i === "bottom"), ie = +(i === "top"), ae = +(i === "right"), B = +(i === "left"), oe = {
		boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
		padding: z
	}, se = G(null), ce = Lo(a), le = Lo(s), ue = typeof a == "function" ? 0 : a, de = typeof s == "function" ? 0 : s, fe = [];
	p && fe.push(p), fe.push(sm((e) => {
		let t = eg(e, i, N), n = typeof ce.current == "function" ? ce.current(t) : ce.current, r = typeof le.current == "function" ? le.current(t) : le.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		ue,
		de,
		N,
		i
	]));
	let V = w === "none" && C !== "shift", pe = !V && (u || E || C === "shift"), me = C === "none" ? null : um({
		...oe,
		padding: {
			top: z.top + 1 + re,
			right: z.right + 1 + B,
			bottom: z.bottom + 1 + ie,
			left: z.left + 1 + ae
		},
		mainAxis: !E && C === "flip",
		crossAxis: w === "flip" && "alignment",
		fallbackAxisSideDirection: T
	}), H = V ? null : cm({
		...oe,
		rootBoundary: D,
		mainAxis: w !== "none",
		crossAxis: pe,
		limiter: u || E ? void 0 : lm((e) => {
			if (!se.current) return {};
			let { width: t, height: n } = se.current.getBoundingClientRect(), r = Hl(Rl(e.placement)), i = r === "y" ? t : n, a = r === "y" ? z.left + z.right : z.top + z.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		oe,
		u,
		E,
		D,
		z,
		w
	]);
	C === "shift" || w === "shift" || R === "center" ? fe.push(H, me) : fe.push(me, H), fe.push(dm({
		...oe,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!M.current) return;
			let i = e.style;
			i.setProperty(Zh, `${t}px`), i.setProperty(Qh, `${n}px`);
			let a = ms(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(Jh, `${u}px`), i.setProperty(Yh, `${d}px`);
		}
	}), Uh((e) => ({
		element: se.current || Rs(e.elements.floating).createElement("div"),
		padding: se.current ? d : 0
	}), [d]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = Rl(r), u = zl(r), d = Hl(l) === "y", f = se.current, p = typeof a == "function" ? a(eg(e, i, N)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return pe && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(Xh, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, Wh, b), X(() => {
		!g && h && h.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [g, h]);
	let he = K(() => ({
		ancestorScroll: !f,
		elementResize: !f && typeof ResizeObserver < "u",
		layoutShift: !f && typeof IntersectionObserver < "u"
	}), [f]), { refs: ge, elements: _e, x: ve, y: ye, middlewareData: be, update: xe, placement: Se, context: Ce, isPositioned: we, floatingStyles: Te } = t({
		rootContext: h,
		open: m ? g : void 0,
		placement: ne,
		middleware: fe,
		strategy: r,
		whileElementsMounted: m ? void 0 : (...e) => Jp(...e, he),
		nodeId: y,
		externalTree: S
	}), { sideX: Ee, sideY: De } = be.adaptiveOrigin || Gh, Oe = we ? r : "fixed", ke = K(() => {
		let e;
		return e = we ? b ? {
			position: Oe,
			[Ee]: ve,
			[De]: ye
		} : {
			...Te,
			position: Oe
		} : {
			position: Oe,
			top: 0,
			left: 0
		}, e[Zh] = "100vw", e[Qh] = "100vh", we || (e.opacity = 0), e;
	}, [
		b,
		Oe,
		Ee,
		ve,
		De,
		ye,
		Te,
		we
	]), Ae = G(null);
	X(() => {
		if (!g) return;
		let e = j.current, t = typeof e == "function" ? e() : e, n = (rg(t) ? t.current : t) || null;
		n !== Ae.current && (ge.setPositionReference(n), Ae.current = n);
	}, [
		g,
		ge,
		A,
		j
	]), W(() => {
		if (!g) return;
		let e = j.current;
		typeof e != "function" && rg(e) && e.current !== Ae.current && (ge.setPositionReference(e.current), Ae.current = e.current);
	}, [
		g,
		ge,
		A,
		j
	]), W(() => {
		if (m && g && _e.reference && _e.floating) return Jp(_e.reference, _e.floating, xe, he);
	}, [
		m,
		g,
		_e,
		xe,
		he
	]);
	let je = Rl(Se), Me = $h(i, je, N), Ne = zl(Se) || "center", q = !!be.hide?.referenceHidden;
	X(() => {
		x && g && we && (je !== te || I && Ne !== R) && F(Se);
	}, [
		x,
		I,
		g,
		we,
		Se,
		je,
		Ne,
		te,
		R
	]);
	let Pe = K(() => ({
		position: "absolute",
		top: be.arrow?.y,
		left: be.arrow?.x
	}), [be.arrow]), Fe = be.arrow?.centerOffset !== 0;
	return K(() => ({
		positionerStyles: ke,
		arrowStyles: Pe,
		arrowRef: se,
		arrowUncentered: Fe,
		side: Me,
		align: Ne,
		physicalSide: je,
		anchorHidden: q,
		refs: ge,
		context: Ce,
		isPositioned: we,
		update: xe
	}), [
		ke,
		Pe,
		se,
		Fe,
		Me,
		Ne,
		je,
		q,
		ge,
		Ce,
		we,
		xe
	]);
}
function rg(e) {
	return e != null && "current" in e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
J();
var ig = /*#__PURE__*/ ue(void 0);
function ag() {
	let e = Pe(ig);
	if (!e) throw Error(Bo(59));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/InternalBackdrop.mjs
J();
var og = /*#__PURE__*/ lt(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ Y("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/popup/utils.mjs
function sg(e, t) {
	e && Object.assign(e.style, t);
}
var cg = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function lg(e) {
	return e === "starting" ? Td : us;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/usePositioner.mjs
function ug(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), vd("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			lg(r),
			i
		],
		stateAttributesMapping: Vc
	});
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useScrollLock.mjs
var dg = {}, fg = {}, pg = "";
function mg(e, t) {
	return bs(e) ? e : t;
}
function hg(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(mg(t, n)).overflowY);
}
function gg(e) {
	if (typeof document > "u") return !1;
	let t = Rs(e);
	return ms(t).innerWidth - t.documentElement.clientWidth > 0;
}
function _g(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = Rs(e), n = t.documentElement, r = mg(n, t.body), i = r.style.overflowY, a = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", r.style.overflowY = "scroll";
	let o = r.offsetWidth;
	r.style.overflowY = "hidden";
	let s = r.offsetWidth;
	return r.style.overflowY = i, n.style.scrollbarGutter = a, o === s;
}
function vg(e) {
	let t = Rs(e), n = mg(t.documentElement, t.body), r = {
		overflowY: n.style.overflowY,
		overflowX: n.style.overflowX
	};
	return Object.assign(n.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(n.style, r);
	};
}
function yg(e) {
	let t = Rs(e), n = t.documentElement, r = t.body, i = ms(n), a = 0, o = 0, s = !1, c = Ws.create();
	if (oc && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, dg = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, pg = n.style.scrollBehavior, fg = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = mg(n, r);
		(s = _g(e)) ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflowY: "hidden",
			overflowX: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset");
	}
	function u() {
		Object.assign(n.style, dg), Object.assign(r.style, fg), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = pg);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = zs(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var bg = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = qs.create();
	timeoutUnlock = qs.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = Rs(e), n = t.documentElement, r = t.body, i = ms(n);
		if (hg(i, n, r)) {
			let t = new i.MutationObserver(() => {
				hg(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = tc || !gg(e);
		this.restore = a ? vg(e) : yg(e);
	}
}();
function xg(e = !0, t = null) {
	X(() => {
		if (e) return bg.acquire(t);
	}, [e, t]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
J();
var Sg = 20;
function Cg(e, t, n, r) {
	let [i, a] = U(!1);
	X(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = Rs(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - Sg);
	}, [
		e,
		t,
		n
	]), xg(e && (!t || i), r);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
J();
var wg = { position: "fixed" }, Tg = /*#__PURE__*/ lt(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m, alignItemWithTrigger: h = !0, collisionAvoidance: g = Ed, style: _, ...v } = e, y = mm(), b = hm(), x = y.useState("open"), S = y.useState("mounted"), C = y.useState("modal"), w = y.useState("value"), T = y.useState("openMethod"), E = y.useState("positionerElement"), D = y.useState("triggerElement"), O = y.useState("isItemEqualToValue"), k = y.useState("transitionStatus"), A = G(null), j = G(null), [M, N] = U(h), P = S && M && T !== "touch";
	!S && M !== h && N(h), Ne(y.context.alignItemWithTriggerActiveRef, () => P), Cg((P || C) && x, T === "touch", E, D);
	let F = tg({
		anchor: n,
		floatingRootContext: b,
		positionMethod: a,
		mounted: S,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m ?? P,
		collisionAvoidance: g,
		keepMounted: !0
	}), I = P ? "none" : F.side, ee = P ? wg : F.positionerStyles, L = {
		open: x,
		side: I,
		align: F.align,
		anchorHidden: F.anchorHidden
	};
	X(() => {
		y.set("popupSide", F.side);
	}, [y, F.side]);
	let te = ug(e, L, {
		styles: ee,
		transitionStatus: k,
		props: v,
		refs: [t, y.useStateSetter("positionerElement")],
		hidden: !S,
		inert: !x
	}), R = G(0), ne = Z((e) => {
		if (y.context.valuesRef.current.length === 0) return;
		let t = R.current;
		R.current = e.size;
		let n = $(il);
		if (t !== 0 && !y.state.multiple && w !== null && Nm(y.context.valuesRef.current, w, O) === -1) {
			let e = y.context.initialValueRef.current, t = e != null && Nm(y.context.valuesRef.current, e, O) !== -1 ? e : null;
			y.context.setValue(t, n), t === null && (y.set("selectedIndex", null), y.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && y.state.multiple && Array.isArray(w)) {
			let e = w.filter((e) => Nm(y.context.valuesRef.current, e, O) !== -1);
			e.length !== w.length && (y.context.setValue(e, n), e.length === 0 && (y.set("selectedIndex", null), y.context.selectedItemTextRef.current = null));
		}
		if (x && P) {
			y.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			sg(E, e), sg(y.context.popupRef.current, e);
		}
	}), z = K(() => ({
		...F,
		side: I,
		alignItemWithTriggerActive: P,
		setControlledAlignItemWithTrigger: N,
		scrollUpArrowRef: A,
		scrollDownArrowRef: j
	}), [
		F,
		I,
		P,
		N
	]);
	return /*#__PURE__*/ Y(Mh, {
		elementsRef: y.context.listRef,
		labelsRef: y.context.labelsRef,
		onMapChange: ne,
		children: /*#__PURE__*/ Y(ig.Provider, {
			value: z,
			children: [S && C && /*#__PURE__*/ Y(og, {
				inert: kh(!x),
				cutout: D
			}), te]
		})
	});
}), Eg = "base-ui-disable-scrollbar", Dg = {
	className: Eg,
	getElement(e) {
		return /*#__PURE__*/ Y("style", {
			nonce: e,
			href: Eg,
			precedence: "base-ui:low",
			children: `.${Eg}{scrollbar-width:none}.${Eg}::-webkit-scrollbar{display:none}`
		});
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
J();
var Og = /*#__PURE__*/ ue(void 0);
function kg(e) {
	let t = Pe(Og);
	if (t === void 0 && !e) throw Error(Bo(69));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/composite.mjs
var Ag = "ArrowUp", jg = "ArrowDown", Mg = "ArrowLeft", Ng = "ArrowRight", Pg = /* @__PURE__ */ new Set([
	Ag,
	jg,
	Mg,
	Ng,
	"Home",
	"End"
]), Fg = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function Ig(e) {
	return vs(e) && e.tagName === "INPUT";
}
function Lg(e) {
	return !!(Ig(e) && e.selectionStart != null || vs(e) && e.tagName === "TEXTAREA");
}
function Rg(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = zg(e, t, "left"), a = Bg(e), o = Bg(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = zg(e, t, "top"), r = Bg(e), i = Bg(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function zg(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Bg(e) {
	let t = getComputedStyle(e);
	return {
		scrollMarginTop: parseFloat(t.scrollMarginTop) || 0,
		scrollMarginRight: parseFloat(t.scrollMarginRight) || 0,
		scrollMarginBottom: parseFloat(t.scrollMarginBottom) || 0,
		scrollMarginLeft: parseFloat(t.scrollMarginLeft) || 0,
		scrollPaddingTop: parseFloat(t.scrollPaddingTop) || 0,
		scrollPaddingRight: parseFloat(t.scrollPaddingRight) || 0,
		scrollPaddingBottom: parseFloat(t.scrollPaddingBottom) || 0,
		scrollPaddingLeft: parseFloat(t.scrollPaddingLeft) || 0
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/csp-context/CSPContext.mjs
J();
var Vg = /*#__PURE__*/ ue(void 0), Hg = { disableStyleElements: !1 };
function Ug() {
	return Pe(Vg) ?? Hg;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var Wg = "--transform-origin";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/popup/SelectPopup.mjs
J();
var Gg = {
	...Vc,
	...Oc
}, Kg = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = mm(), c = s.useState("multiple"), l = s.useState("readOnly"), u = s.useState("highlightItemOnHover"), d = hm(), { side: f, align: p, alignItemWithTriggerActive: m, isPositioned: h, setControlledAlignItemWithTrigger: g } = ag(), _ = kg(!0) != null, v = Vh(), { nonce: y, disableStyleElements: b } = Ug(), x = s.useState("id"), S = s.useState("open"), C = s.useState("openMethod"), w = s.useState("mounted"), T = s.useState("popupProps"), E = s.useState("transitionStatus"), D = s.useState("triggerElement"), k = s.useState("positionerElement"), A = s.useState("listElement"), j = G(!1), M = G(!1), N = G({}), P = Gs(), F = Z((e) => {
		if (!k || !s.context.popupRef.current || !M.current) return;
		let t = k.style.top === "0px", n = k.style.bottom === "0px";
		if (j.current || !m || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = Yg(k), i = Xg(k.getBoundingClientRect().height, "y", r), a = Rs(k), o = ms(k), c = o.getComputedStyle(k), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = qg(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, h = Jg(e), g = null, _ = (e) => {
			k.style.height = `${e}px`;
		}, v = t ? h - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = eh(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? h : 0, f - (i + n) <= 1 && (j.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? 1e400 : 0 : n && p < h && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = eh(g, 0, Jg(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (j.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	Ne(s.context.scrollHandlerRef, () => F, [F]), lf({
		open: S,
		ref: s.context.popupRef,
		onComplete() {
			S && s.context.onOpenChangeComplete(!0);
		}
	});
	let I = {
		open: S,
		transitionStatus: E,
		side: f,
		align: p
	};
	X(() => {
		k && s.context.popupRef.current && !Object.keys(N.current).length && (N.current = {
			top: k.style.top || "0",
			left: k.style.left || "0",
			right: k.style.right,
			height: k.style.height,
			bottom: k.style.bottom,
			minHeight: k.style.minHeight,
			maxHeight: k.style.maxHeight,
			marginTop: k.style.marginTop,
			marginBottom: k.style.marginBottom
		});
	}, [s, k]), X(() => {
		S || m || (M.current = !1, j.current = !1, sg(k, N.current));
	}, [
		S,
		m,
		k
	]), X(() => {
		let e = s.context.popupRef.current;
		if (!S || !D || !k || !e || m && !h || s.state.transitionStatus === "ending") return;
		if (M.current = !0, e.style.removeProperty(Wg), !m) {
			P.request(() => s.context.handleScrollArrowVisibility(A || e));
			return;
		}
		let t = $g(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = ms(k), i = r.getComputedStyle(k), a = r.getComputedStyle(e), o = Rs(D), c = Yg(D), l = Zg(D.getBoundingClientRect(), c), d = Zg(k.getBoundingClientRect(), c), f = l.height, p = A || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), _ = parseFloat(i.marginTop) || 10, y = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = qg(a), S = o.documentElement.clientHeight - _ - y, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = v === "rtl" ? l.right - d.width : l.left, O = 0;
			if (t && n) {
				let e = Zg(n.getBoundingClientRect(), c);
				T = Zg(t.getBoundingClientRect(), c), E = d.left + (v === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				O = T.top - d.top + T.height / 2 - r;
			}
			let M = w + O + y + h, P = Math.min(S, M), F = S - _ - y, I = M - P, ee = C - 5;
			k.style.left = `${eh(E, 5, ee - d.width)}px`, k.style.height = `${P}px`, k.style.maxHeight = "none", k.style.marginTop = `${_}px`, k.style.marginBottom = `${y}px`, e.style.height = "100%";
			let L = Jg(p), te = I >= L - 1;
			te && (P = Math.min(S, d.height) - (I - L));
			let R = l.top < 20 || l.bottom > S - 20 || Math.ceil(P) + 1 < Math.min(m, b), ne = (r.visualViewport?.scale ?? 1) !== 1 && oc;
			if (R || ne) {
				sg(k, N.current), g(!1);
				return;
			}
			let z = Math.max(b, P);
			if (te) {
				let e = Math.max(0, S - M);
				k.style.top = d.height >= F ? "0" : `${e}px`, k.style.height = `${P}px`, p.scrollTop = Jg(p);
			} else k.style.bottom = "0", p.scrollTop = I;
			if (T) {
				let t = d.top, n = d.height, r = T.top + T.height / 2, i = eh(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(Wg, `50% ${i}%`);
			}
			(z === S || P >= x) && (j.current = !0), s.context.handleScrollArrowVisibility(p), u && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		S,
		k,
		D,
		m,
		g,
		P,
		A,
		u,
		v,
		h
	]), W(() => {
		if (!m || !k || !S) return;
		let e = ms(k);
		function t(e) {
			s.context.setOpen(!1, $(Tl, e));
		}
		return zs(e, "resize", t);
	}, [
		s,
		m,
		k,
		S
	]);
	let ee = {
		...A ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": c || void 0,
			"aria-readonly": l || void 0,
			id: `${x}-list`
		},
		onKeyDown(e) {
			_ && Pg.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			A || F(e.currentTarget);
		},
		...m && { style: A ? { height: "100%" } : cg },
		className: !A && m ? Dg.className : void 0
	}, L = vd("div", e, {
		ref: [t, s.context.popupRef],
		state: I,
		stateAttributesMapping: Gg,
		props: [
			T,
			ee,
			lg(E),
			o
		]
	});
	return /*#__PURE__*/ Y(O, { children: [!b && Dg.getElement(y), /*#__PURE__*/ Y(Jd, {
		context: d,
		modal: !1,
		disabled: !w,
		openInteractionType: C,
		returnFocus: a,
		restoreFocus: !0,
		children: L
	})] });
});
function qg(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || 1e400;
}
function Jg(e) {
	return th(e.scrollHeight, e.clientHeight);
}
function Yg(e) {
	return Gp.getScale(e);
}
function Xg(e, t, n) {
	return e / n[t];
}
function Zg(e, t) {
	return nu({
		x: Xg(e.x, "x", t),
		y: Xg(e.y, "y", t),
		width: Xg(e.width, "x", t),
		height: Xg(e.height, "y", t)
	});
}
var Qg = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function $g(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of Qg) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of Qg) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/list/SelectList.mjs
J();
var e_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = mm(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = ag(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: cg },
		className: u && d !== "touch" ? Dg.className : void 0
	};
	return vd("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
J();
function t_(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = jh(), u = G(-1), [d, f] = U(a == null && t ? () => {
		if (u.current === -1) {
			let e = l.current;
			l.current += 1, u.current = e;
		}
		return u.current;
	} : -1), p = a ?? d, m = G(null), h = q((e) => {
		let t = m.current;
		t && s(t), m.current = e, e && o(e, {
			metadata: r ?? null,
			index: a ?? null,
			label: n,
			textRef: i
		});
	}, [
		a,
		o,
		s,
		r,
		n,
		i
	]);
	return X(() => {
		if (a == null) return c((e) => {
			let t = m.current ? e.get(m.current)?.index : null;
			t != null && f(t);
		});
	}, [a, c]), {
		ref: h,
		index: p
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/item/SelectItemContext.mjs
J();
var n_ = /*#__PURE__*/ ue(void 0);
function r_() {
	let e = Pe(n_);
	if (!e) throw Error(Bo(57));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/item/SelectItem.mjs
J();
var i_ = /*#__PURE__*/ mt(/*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = G(null), d = t_({
		guess: !0,
		label: o,
		textRef: u
	}), f = mm(), { props: p, multiple: m, disabled: h, readOnly: g, isItemEqualToValue: _ } = f.useState("itemRoot"), v = h || s, y = f.useState("isActive", d.index), b = f.useState("open"), x = f.useState("isSelected", a), S = f.useState("isSelectedByFocus", d.index), C = d.index, w = G(null);
	X(() => {
		let e = f.context.valuesRef.current;
		return e[C] = a, () => {
			delete e[C];
		};
	}, [
		C,
		a,
		f
	]), X(() => {
		let e = f.state.value, t = f.state.selectedIndex, n = t, r;
		m && Array.isArray(e) ? (n = Im(C, a, f.context.valuesRef.current, e, _, t), r = n === C, C === t && !r && (f.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && Am(a, e, _), r && (n = C)), f.set("selectedIndex", n), r && u.current && (f.context.selectedItemTextRef.current = u.current);
	}, [
		C,
		m,
		_,
		f,
		a
	]);
	let T = G("mouse"), E = G(!1), { getButtonProps: D, buttonRef: O } = yh({
		disabled: v,
		focusableWhenDisabled: !0,
		native: c,
		composite: !0
	}), k = {
		disabled: v,
		selected: x,
		highlighted: y
	};
	function A(e) {
		if (h || g) return;
		let t = f.state.value;
		if (m) {
			let n = Array.isArray(t) ? t : [], r = x ? Lm(n, a, _) : [...n, a];
			f.context.setValue(r, $(ll, e));
		} else f.context.setValue(a, $(ll, e)), f.context.setOpen(!1, $(ll, e));
	}
	function j() {
		f.context.selectionRef.current.dragY = 0;
	}
	let M = {
		role: "option",
		"aria-selected": x,
		tabIndex: b && y ? 0 : -1,
		onKeyDown(e) {
			f.set("activeIndex", C), e.key === " " && f.context.typingRef.current && e.preventDefault();
		},
		onClick(e) {
			let t = T.current !== "touch", n = e.nativeEvent.pointerType, r = t && dc(e.nativeEvent) && (n !== void 0 || y), i = t && !r && !E.current;
			E.current = !1, v || i || A(e.nativeEvent);
		},
		onPointerEnter(e) {
			T.current = e.pointerType;
		},
		onPointerMove(e) {
			if (e.pointerType === "mouse" && e.buttons === 1) {
				let t = f.context.selectionRef.current;
				t.dragY += e.movementY, t.dragY ** 2 >= 64 && (t.allowUnselectedMouseUp = !0);
			}
		},
		onPointerDown(e) {
			T.current = e.pointerType, E.current = !0, j();
		},
		onMouseUp() {
			if (j(), v || T.current === "touch" || E.current) return;
			let e = !f.context.selectionRef.current.allowSelectedMouseUp && x, t = !f.context.selectionRef.current.allowUnselectedMouseUp && !x;
			e || t || (E.current = !0, w.current?.click(), E.current = !1);
		}
	}, N = vd("div", e, {
		ref: [
			O,
			t,
			d.ref,
			w
		],
		state: k,
		props: [
			p,
			M,
			l,
			D
		]
	}), P = K(() => ({
		selected: x,
		index: C,
		textRef: u,
		selectedByFocus: S
	}), [
		x,
		C,
		u,
		S
	]);
	return /*#__PURE__*/ Y(n_.Provider, {
		value: P,
		children: N
	});
}));
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/item-text/SelectItemText.mjs
J();
var a_ = /*#__PURE__*/ mt(/*#__PURE__*/ lt(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = r_(), a = mm(), { render: o, className: s, style: c, ...l } = e;
	return vd("div", e, {
		ref: [
			q((e) => {
				e && (n === 0 && (a.context.firstItemTextRef.current = e), i && (a.context.selectedItemTextRef.current = e));
			}, [
				a,
				n,
				i
			]),
			t,
			r
		],
		props: l
	});
}));
J(), at();
var o_ = (e) => {
	let { options: t } = e;
	return /* @__PURE__ */ Y(O, { children: t.map((e) => /* @__PURE__ */ Y(i_, {
		className: "ha-vacuum-scheduler-ui-select-item",
		label: e.label,
		value: e.value,
		children: /* @__PURE__ */ Y(a_, { children: e.label })
	}, e.value)) });
}, s_ = (e) => {
	let { className: t, disabled: n = !1, label: r, onChange: i, options: a, value: o } = e;
	return /* @__PURE__ */ Y(rh, {
		disabled: n,
		items: a,
		value: o,
		onValueChange: q((e) => {
			e !== null && i(e);
		}, [i]),
		children: /* @__PURE__ */ Y("div", {
			className: ["ha-vacuum-scheduler-ui-select-field", t].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ Y(uh, {
				className: "ha-vacuum-scheduler-ui-select-label",
				children: r
			}), /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-ui-select",
				children: [/* @__PURE__ */ Y(Th, {
					className: "ha-vacuum-scheduler-ui-select-trigger",
					children: [/* @__PURE__ */ Y(Dh, {}), /* @__PURE__ */ Y(Oh, {
						className: "ha-vacuum-scheduler-ui-select-icon",
						children: /* @__PURE__ */ Y("span", {
							"aria-hidden": "true",
							className: "ha-vacuum-scheduler-ui-select-chevron"
						})
					})]
				}), /* @__PURE__ */ Y(Tg, {
					align: "start",
					alignItemWithTrigger: !1,
					className: "ha-vacuum-scheduler-ui-select-positioner",
					sideOffset: 4,
					children: /* @__PURE__ */ Y(Kg, {
						className: "ha-vacuum-scheduler-ui-select-menu",
						children: /* @__PURE__ */ Y(e_, {
							className: "ha-vacuum-scheduler-ui-select-list",
							children: /* @__PURE__ */ Y(o_, { options: a })
						})
					})
				})]
			})]
		})
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/switch/root/SwitchRootContext.mjs
J();
var c_ = /*#__PURE__*/ ue(void 0), l_ = "data-checked", u_ = "data-unchecked", d_ = {
	...bm,
	checked(e) {
		return e ? { [l_]: "" } : { [u_]: "" };
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/useAriaLabelledBy.mjs
J();
function f_(e, t, n, r = !0, i, a) {
	let [o, s] = U(), c = wm(i ? `${i}-label` : void 0), l = !!a?.trim(), u = e ?? (l ? void 0 : t) ?? o;
	return X(() => {
		let i = e || t || l || !r ? void 0 : p_(n.current, c);
		o !== i && s(i);
	}), u;
}
function p_(e, t) {
	let n = m_(e);
	if (n) return !n.id && t && (n.id = t), n.id || void 0;
}
function m_(e) {
	if (!e) return;
	let t = e.parentElement;
	if (t && t.tagName === "LABEL") return t;
	let n = e.id;
	if (n) {
		let t = e.nextElementSibling;
		if (t && t.htmlFor === n) return t;
	}
	let r = e.labels;
	return r && r[0];
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/switch/root/SwitchRoot.mjs
J();
var h_ = /*#__PURE__*/ lt(function(e, t) {
	let { checked: n, className: r, defaultChecked: i, "aria-labelledby": a, form: o, id: s, inputRef: c, name: l, nativeButton: u = !1, onCheckedChange: d, readOnly: f = !1, required: p = !1, disabled: m = !1, render: h, uncheckedValue: g, value: _, style: v, ...y } = e, { clearErrors: b } = Ym(), { state: x, setTouched: S, setDirty: C, validityData: w, setFilled: T, validationMode: E, disabled: D, name: O, validation: k } = Sm(), { labelId: A } = Em(), j = D || m, M = O ?? l, N = G(null), P = So(N, c, k.inputRef), F = G(null), I = dh(j, F), ee = wm(), L = Dm({ id: s }), te = u ? void 0 : L, [R, ne] = jo({
		controlled: n,
		default: !!i,
		name: "Switch",
		state: "checked"
	});
	Cm(F, ee, R, void 0, !j, l), X(() => {
		T(R);
	}, [R, T]), Xm(R, () => {
		b(M), C(R !== w.initialValue), k.change(R);
	});
	let { getButtonProps: z, buttonRef: re } = yh({
		disabled: j,
		native: u
	}), ie = f_(a, A, N, !u, te, y["aria-label"]), ae = {
		id: u ? L : ee,
		role: "switch",
		"aria-checked": R,
		"aria-readonly": f || void 0,
		"aria-required": p || void 0,
		"aria-labelledby": ie,
		onFocus() {
			I(!0);
		},
		onBlur() {
			let e = N.current;
			e && !j && (S(!0), I(!1), E === "onBlur" && k.commit(e.checked));
		},
		onClick(e) {
			if (f || j) return;
			e.preventDefault();
			let t = N.current;
			t && vh(t, e);
		}
	}, B = {
		...k.getValidationProps(j),
		checked: R,
		disabled: j,
		form: o,
		id: te,
		name: M,
		required: p,
		style: M ? yo : vo,
		tabIndex: -1,
		type: "checkbox",
		"aria-hidden": !0,
		ref: P,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented) return;
			if (f) {
				e.preventDefault();
				return;
			}
			let t = e.currentTarget.checked, n = $(il, e.nativeEvent);
			d?.(t, n), n.isCanceled || ne(t);
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			F.current?.focus();
		},
		..._ === void 0 ? us : { value: _ }
	}, oe = K(() => ({
		...x,
		checked: R,
		disabled: j,
		readOnly: f,
		required: p
	}), [
		x,
		R,
		j,
		f,
		p
	]), se = vd("span", e, {
		state: oe,
		ref: [
			t,
			F,
			re
		],
		props: [
			ae,
			y,
			z,
			(e) => k.getValidationProps(j, e)
		],
		stateAttributesMapping: d_
	});
	return /*#__PURE__*/ Y(c_.Provider, {
		value: oe,
		children: [
			se,
			!R && M && g !== void 0 && /*#__PURE__*/ Y("input", {
				type: "hidden",
				form: o,
				name: M,
				value: g,
				disabled: j
			}),
			/*#__PURE__*/ Y("input", {
				...B,
				suppressHydrationWarning: !0
			})
		]
	});
});
// src/components/Switch.tsx
J();
var g_ = (e) => {
	let { ariaLabel: t, checked: n, className: r, disabled: i = !1, onChange: a } = e;
	return /* @__PURE__ */ Y(h_, {
		"aria-label": t,
		checked: n,
		className: ["ha-vacuum-scheduler-toggle-switch", r].filter(Boolean).join(" "),
		disabled: i,
		onCheckedChange: a
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/field/control/FieldControl.mjs
J();
var __ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, id: i, name: a, value: o, disabled: s = !1, onValueChange: c, defaultValue: l, autoFocus: u = !1, style: d, ...f } = e, { state: p, name: m, disabled: h, setTouched: g, setDirty: _, validityData: v, setFilled: y, validationMode: b, validation: x } = Sm(), { clearErrors: S, elementRef: C, submitCountRef: w } = Ym(), T = h || s, E = m ?? a, D = {
		...p,
		disabled: T
	}, { labelId: O } = Em(), k = Dm({ id: i }), A = o !== void 0, j = o == null ? void 0 : String(o), M = Z(() => x.inputRef.current?.value);
	Cm(x.inputRef, k, j, M, !T, a), X(() => {
		let e = j ?? x.inputRef.current?.value;
		e !== void 0 && y(e !== "");
	}, [
		j,
		l,
		x.inputRef,
		y
	]), Xm(j, () => {
		j !== void 0 && (S(E), _(j !== (v.initialValue ?? "")), x.change(j));
	});
	let N = G(null), P = dh(T, N), F = Js();
	return vd("input", e, {
		ref: [t, N],
		state: D,
		props: [
			{
				id: k,
				disabled: T,
				name: E,
				ref: x.inputRef,
				"aria-labelledby": O,
				autoFocus: u,
				...A ? { value: o } : { defaultValue: l },
				onChange(e) {
					let t = e.currentTarget.value, n = $(il, e.nativeEvent);
					c?.(t, n), A || (_(t !== (v.initialValue ?? "")), y(t !== ""), !e.nativeEvent.defaultPrevented && !n.isCanceled && (S(E), x.change(t)));
				},
				onFocus() {
					P(!0);
				},
				onBlur(e) {
					if (g(!0), P(!1), b === "onBlur") {
						let t = e.currentTarget.value;
						x.commit(t), A && queueMicrotask(() => {
							let e = x.inputRef.current?.value;
							e !== void 0 && e !== t && e !== (v.initialValue ?? "") && x.commit(e);
						});
					}
				},
				onKeyDown(e) {
					if (e.currentTarget.tagName === "INPUT" && e.key === "Enter") {
						g(!0);
						let t = e.currentTarget.value, n = e.currentTarget.form;
						if (n && n === C.current && !e.defaultPrevented) {
							let t = e.currentTarget, n = w.current;
							F.start(0, () => {
								w.current === n && x.commit(t.value);
							});
						} else x.commit(t);
					}
				}
			},
			f,
			(e) => x.getValidationProps(T, e)
		],
		stateAttributesMapping: bm
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/input/Input.mjs
J();
var v_ = /*#__PURE__*/ lt(function(e, t) {
	return /*#__PURE__*/ Y(__, {
		ref: t,
		...e
	});
});
J(), at();
var y_ = (e) => {
	let { className: t, disabled: n = !1, onChange: r, placeholder: i, value: a } = e;
	return /* @__PURE__ */ Y(v_, {
		className: ["ha-vacuum-scheduler-ui-text-input", t].filter(Boolean).join(" "),
		disabled: n,
		placeholder: i,
		type: "text",
		value: a,
		onValueChange: q((e) => {
			r(e);
		}, [r])
	});
};
// src/vacuum-scheduler-card-settings.tsx
at();
var b_ = (e) => {
	let t = /* @__PURE__ */ new Map(), n = e?.states, r = e?.entities;
	for (let [e, i] of Object.entries(r ?? {})) {
		if (i?.platform !== "vacuum_scheduler") continue;
		let r = n?.[i.entity_id ?? e], a = r && typeof r == "object" ? r.attributes : void 0, o = a && typeof a.scheduler_id == "string" ? a.scheduler_id : i.entity_id ?? e;
		if (t.has(o)) continue;
		let s = a && typeof a.vacuum_entity == "string" ? a.vacuum_entity : "";
		t.set(o, {
			entity_id: i.entity_id ?? e,
			scheduler_id: o,
			title: (a && typeof a.scheduler_name == "string" ? a.scheduler_name : i.name) ?? o,
			vacuum_entity: s
		});
	}
	for (let [e, r] of Object.entries(n ?? {})) {
		if (!r || typeof r != "object") continue;
		let n = r.attributes;
		if (!n || typeof n != "object") continue;
		let i = typeof n.scheduler_id == "string" ? n.scheduler_id : "", a = typeof n.vacuum_entity == "string" ? n.vacuum_entity : "";
		i && a && !t.has(i) && t.set(i, {
			entity_id: e,
			scheduler_id: i,
			title: typeof n.scheduler_name == "string" ? n.scheduler_name : i,
			vacuum_entity: a
		});
	}
	return [...t.values()].sort((e, t) => e.title.localeCompare(t.title));
}, x_ = (e) => {
	let t = {
		...e,
		type: h
	};
	return (t.title === void 0 || typeof t.title == "string" && t.title.trim().length === 0) && delete t.title, (t.selected_scheduler_id === void 0 || typeof t.selected_scheduler_id == "string" && t.selected_scheduler_id.trim().length === 0) && delete t.selected_scheduler_id, t;
}, S_ = ({ feature: e, onToggle: t }) => {
	let n = fn(), { attributes: r, listeners: i, setActivatorNodeRef: a, setNodeRef: o, transform: s, transition: c } = lo({ id: e.id });
	return /* @__PURE__ */ Y("li", {
		ref: o,
		style: {
			transform: xr.Transform.toString(s),
			transition: c
		},
		className: "ha-vacuum-scheduler-card-editor-feature",
		role: "listitem",
		children: [
			/* @__PURE__ */ Y("button", {
				"aria-label": `${n("Reorder")} ${n(y[e.id])}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-card-editor-feature-handle",
				ref: a,
				type: "button",
				...r,
				...i,
				children: /* @__PURE__ */ Y("span", {
					"aria-hidden": "true",
					className: "ha-vacuum-scheduler-card-editor-drag-bars"
				})
			}),
			/* @__PURE__ */ Y("span", {
				className: "ha-vacuum-scheduler-card-editor-feature-title",
				children: n(y[e.id])
			}),
			/* @__PURE__ */ Y(g_, {
				ariaLabel: `${n(y[e.id])} · ${n("enabled")}`,
				checked: e.visible,
				className: "ha-vacuum-scheduler-card-editor-feature-switch",
				onChange: (n) => t(e, n)
			})
		]
	});
}, C_ = ({ config: e, hass: t, onConfigChanged: n }) => {
	let r = fn(), i = K(() => x(e), [e]), a = K(() => b_(t), [t]), o = K(() => {
		let e = [{
			label: r("Auto-select"),
			value: ""
		}];
		return e.push(...a.map((e) => ({
			label: e.vacuum_entity ? `${e.title} (${e.vacuum_entity})` : e.title,
			value: e.scheduler_id
		}))), i.selected_scheduler_id && !a.some((e) => e.scheduler_id === i.selected_scheduler_id) && e.push({
			label: i.selected_scheduler_id,
			value: i.selected_scheduler_id
		}), e;
	}, [
		i.selected_scheduler_id,
		a,
		r
	]), [s, c] = U(i.feature_layout.map((e) => ({ ...e })));
	W(() => {
		c(i.feature_layout.map((e) => ({ ...e })));
	}, [i.feature_layout]);
	let l = Lr(Ir(zi), Ir(Pi, { coordinateGetter: mo })), u = q((t) => {
		n(x_({
			...e,
			...t,
			type: h
		}));
	}, [e, n]), d = q((e) => {
		u({ feature_layout: e.map((e) => ({ ...e })) });
	}, [u]), f = q((e) => {
		e = e.trim(), u({ title: e.length > 0 ? e : void 0 });
	}, [u]), p = q((e) => {
		u({ selected_scheduler_id: e.length > 0 ? e : void 0 });
	}, [u]), m = q((e, t) => {
		c((n) => {
			let r = n.map((n) => n.id === e.id ? {
				...n,
				visible: t
			} : n);
			return d(r), r;
		});
	}, [d]), g = q((e) => {
		let { active: t, over: n } = e;
		n && t.id !== n.id && c((e) => {
			let r = e.findIndex((e) => e.id === t.id), i = e.findIndex((e) => e.id === n.id);
			if (r === -1 || i === -1 || r === i) return e;
			let a = [...e], [o] = a.splice(r, 1);
			return a.splice(i, 0, o), d(a), a;
		});
	}, [d]), _ = s.map((e) => e.id);
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-card-editor",
		children: [
			/* @__PURE__ */ Y("label", {
				className: "ha-vacuum-scheduler-card-editor-field",
				children: [/* @__PURE__ */ Y("span", {
					className: "ha-vacuum-scheduler-ui-text-label",
					children: r("Title")
				}), /* @__PURE__ */ Y(y_, {
					onChange: f,
					placeholder: r("Vacuum Scheduler"),
					value: i.title ?? ""
				})]
			}),
			/* @__PURE__ */ Y(s_, {
				className: "ha-vacuum-scheduler-card-editor-field",
				label: r("Integration"),
				onChange: p,
				options: o,
				value: i.selected_scheduler_id ?? ""
			}),
			/* @__PURE__ */ Y("section", {
				className: "ha-vacuum-scheduler-card-editor-features",
				children: [/* @__PURE__ */ Y("h3", { children: r("Features") }), /* @__PURE__ */ Y(Fa, {
					sensors: l,
					collisionDetection: Gr,
					onDragEnd: g,
					children: /* @__PURE__ */ Y(to, {
						items: _,
						strategy: Za,
						children: /* @__PURE__ */ Y("ul", {
							className: "ha-vacuum-scheduler-card-editor-feature-list",
							role: "list",
							"aria-label": r("Card feature layout"),
							children: s.map((e) => /* @__PURE__ */ Y(S_, {
								feature: e,
								onToggle: m
							}, e.id))
						})
					})
				})]
			})
		]
	});
}, w_ = "vacuum-scheduler-card-editor", T_ = class extends HTMLElement {
	constructor(...e) {
		super(...e), this.config = {
			type: h,
			feature_layout: _.map((e) => ({ ...e }))
		}, this.handleConfigChanged = (e) => {
			this.config = e, this.dispatchEvent(new CustomEvent("config-changed", {
				bubbles: !0,
				composed: !0,
				detail: { config: e }
			})), this.render();
		};
	}
	set hass(e) {
		this.hassValue = e, this.render();
	}
	get hass() {
		return this.hassValue;
	}
	connectedCallback() {
		p(this, mn, "vacuum-scheduler-card"), this.container || (this.container = document.createElement("div"), this.appendChild(this.container), this.root = pn(this.container)), this.render();
	}
	disconnectedCallback() {
		this.root?.unmount(), this.container?.remove(), this.root = void 0, this.container = void 0;
	}
	setConfig(e) {
		this.config = x_({
			...e,
			feature_layout: x(e).feature_layout,
			type: h
		}), this.render();
	}
	render() {
		this.root && this.root.render(/* @__PURE__ */ Y(on.Provider, {
			value: sn(this.hassValue),
			children: /* @__PURE__ */ Y(C_, {
				config: this.config,
				hass: this.hassValue,
				onConfigChanged: this.handleConfigChanged
			})
		}));
	}
};
// src/cleaning-plan.ts
function E_(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.flatMap((e) => {
		let t = n.get(e);
		return t ? (n.delete(e), [t]) : [];
	}), ...e.filter((e) => n.has(e.id))];
}
function D_(e, t) {
	let n = new Map(e.rooms.map((e) => [e.id, e])), r = [], i = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = n.get(e);
		if (!t) throw Error(`Unknown room_id: ${e}`);
		i.has(e) || (i.add(e), r.push(t));
	}
	let a = [], o = [];
	for (let t of r) {
		let n = t.cleaning_mode === "vacuum" || t.cleaning_mode === "vacuum_mop" || t.cleaning_mode === "mop_after_vacuum", r = t.cleaning_mode === "mop" || t.cleaning_mode === "vacuum_mop" || t.cleaning_mode === "mop_after_vacuum", i = n ? [{
			room_id: t.id,
			kind: "vacuum",
			iterations: t.repeats,
			suction_level: t.suction_level
		}] : [], s = r ? Array.from({ length: t.mop_passes }, () => ({
			room_id: t.id,
			kind: "mop",
			water_volume: t.water_volume
		})) : [];
		a.push(...i), e.mop_after_vacuum_strategy === "after_all" && (t.cleaning_mode === "vacuum_mop" || t.cleaning_mode === "mop_after_vacuum") ? o.push(...s) : a.push(...s);
	}
	return [...a, ...o];
}
// src/sections/QuickClean.tsx
at();
var O_ = [
	[
		"default",
		"Default",
		"mdi:tune-variant"
	],
	[
		"vacuum",
		"Dry",
		"mdi:robot-vacuum"
	],
	[
		"mop",
		"Wet",
		"mdi:water-outline"
	],
	[
		"vacuum_mop",
		"Both",
		"mdi:robot-vacuum-variant"
	]
], k_ = ({ state: e, rooms: t, dueRooms: n, selected: r, mode: i, busy: a, onSelect: o, onMode: s, onFavorite: c, onEdit: l }) => {
	let u = fn(), { actions: d } = Jn(), [f, p] = U(!1), m = e.favorites ?? [], h = t.filter((e) => r.includes(e.id)).map((e) => e.id), g = D_(i === "default" ? e : {
		...e,
		rooms: t.map((e) => ({
			...e,
			cleaning_mode: i
		}))
	}, h), _ = h.length !== r.length, v = a || g.length === 0 || _;
	return /* @__PURE__ */ Y("section", {
		className: "ha-vacuum-scheduler-quick",
		children: [
			m.length > 0 && /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("div", {
				className: "quick-heading",
				children: [/* @__PURE__ */ Y("h3", { children: u("Favorites") }), /* @__PURE__ */ Y("button", {
					type: "button",
					"aria-pressed": f,
					onClick: () => p(!f),
					children: u(f ? "Done" : "Edit")
				})]
			}), /* @__PURE__ */ Y("div", {
				className: "quick-favorites",
				children: m.map((e) => {
					let n = e.steps.some((e) => !t.some((t) => t.id === e.room_id));
					return /* @__PURE__ */ Y("button", {
						type: "button",
						disabled: a || !f && n,
						"aria-label": f ? u("Edit {name}", { name: e.name }) : n ? void 0 : u("Start {name}", { name: e.name }),
						onClick: () => {
							f ? c(e.steps, e) : d.startPlan("custom", e.steps);
						},
						children: [/* @__PURE__ */ Y("ha-icon", { icon: f ? "mdi:pencil-outline" : "mdi:play-circle" }), /* @__PURE__ */ Y("span", { children: [e.name, n && /* @__PURE__ */ Y("small", { children: u("Room unavailable") })] })]
					}, e.name);
				})
			})] }),
			/* @__PURE__ */ Y("div", { children: [
				/* @__PURE__ */ Y("div", {
					className: "quick-heading",
					children: [/* @__PURE__ */ Y("h3", { children: u("Where to clean?") }), r.length > 0 ? /* @__PURE__ */ Y("button", {
						type: "button",
						onClick: () => o([]),
						children: u("Clear")
					}) : n.length > 0 && /* @__PURE__ */ Y("button", {
						type: "button",
						onClick: () => o(n.map((e) => e.id)),
						children: u("Select due")
					})]
				}),
				t.length === 0 && /* @__PURE__ */ Y("p", { children: u("No rooms configured") }),
				_ && /* @__PURE__ */ Y("p", {
					role: "alert",
					children: u("Room unavailable")
				}),
				/* @__PURE__ */ Y("div", {
					className: "quick-rooms",
					children: t.map((e) => {
						let t = r.includes(e.id), a = n.includes(e), s = i === "default" ? e.cleaning_mode : i;
						return /* @__PURE__ */ Y("button", {
							type: "button",
							"aria-pressed": t,
							onClick: () => o(t ? r.filter((t) => t !== e.id) : [...r, e.id]),
							children: [/* @__PURE__ */ Y("span", { children: [e.name, /* @__PURE__ */ Y("small", { children: [
								u(s === "vacuum" ? "Dry" : s === "mop" ? "Wet" : "Dry + wet"),
								a && " · ",
								a && u("Due")
							] })] }), /* @__PURE__ */ Y("ha-icon", { icon: t ? "mdi:check-circle" : "mdi:circle-outline" })]
						}, e.id);
					})
				})
			] }),
			/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("h3", { children: u("How to clean?") }), /* @__PURE__ */ Y("div", {
				className: "quick-modes",
				role: "group",
				"aria-label": u("Cleaning mode"),
				children: O_.map(([e, t, n]) => /* @__PURE__ */ Y("button", {
					type: "button",
					"aria-pressed": i === e,
					onClick: () => s(e),
					children: [/* @__PURE__ */ Y("ha-icon", {
						"aria-hidden": "true",
						icon: n
					}), u(t)]
				}, e))
			})] }),
			/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("button", {
				type: "button",
				className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
				disabled: v,
				onClick: () => void d.startPlan("custom", g),
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:play" }), h.length ? u("Start cleaning ({count})", { count: h.length }) : u("Select rooms")]
			}), h.length > 0 && /* @__PURE__ */ Y("div", {
				className: "quick-tools",
				children: [/* @__PURE__ */ Y("button", {
					type: "button",
					disabled: v,
					onClick: () => l(g),
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:tune" }), u("Advanced")]
				}), /* @__PURE__ */ Y("button", {
					type: "button",
					disabled: v,
					onClick: () => c(g),
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:star-outline" }), u("Save favorite")]
				})]
			})] })
		]
	});
}, A_ = ({ onOpenSettings: e, onOpenStatus: t, subtitle: n, title: r }) => {
	let i = fn();
	return /* @__PURE__ */ Y("header", {
		className: "ha-vacuum-scheduler-card-header",
		"data-layout-id": "header",
		children: [/* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-card-header-copy",
			children: [/* @__PURE__ */ Y("h2", { children: r }), n ? /* @__PURE__ */ Y("p", { children: n }) : null]
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-card-header-actions",
			children: [/* @__PURE__ */ Y("button", {
				"aria-label": i("Open vacuum status"),
				className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
				type: "button",
				onClick: t,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:robot-vacuum" })
			}), /* @__PURE__ */ Y("button", {
				"aria-label": i("Open settings"),
				className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
				type: "button",
				onClick: e,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:cog-outline" })
			})]
		})]
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/root/useDialogRoot.mjs
J();
function j_({ store: e, parentContext: t, isDrawer: n }) {
	let r = e.useState("open"), i = e.useState("mounted"), a = e.useState("disablePointerDismissal"), o = e.useState("modal"), s = e.useState("popupElement"), c = e.useState("floatingRootContext"), [l, u] = U(0), [d, f] = U(0), p = l === 0, m = tf(c, {
		outsidePressEvent() {
			return e.context.internalBackdropRef.current || e.context.backdropRef.current ? "intentional" : {
				mouse: o === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(t) {
			if (!e.context.outsidePressEnabledRef.current || "button" in t && t.button !== 0) return !1;
			if ("touches" in t) {
				if (t.type === "touchend") {
					if (t.changedTouches.length !== 1 || t.touches.length !== 0) return !1;
				} else if (t.touches.length !== 1) return !1;
			}
			let n = _c(t);
			if (p && !a) {
				if (o) {
					let t = e.context.internalBackdropRef.current, r = e.context.backdropRef.current;
					return t || r ? t === n || r === n || Q(n, s) && !n?.hasAttribute("data-base-ui-portal") : !0;
				}
				return !0;
			}
			return !1;
		},
		escapeKey: p
	});
	return xg(r && o === !0, s), e.useContextCallback("onNestedDialogOpen", (t, n) => {
		(e.select("open") || e.select("mounted")) && (u(t), f(n));
	}), X(() => {
		!r && !i && (u(0), f(0));
	}, [r, i]), X(() => (t?.onNestedDialogOpen && r && t.onNestedDialogOpen(l + 1, d + +!!n), () => {
		t?.onNestedDialogOpen && r && t.onNestedDialogOpen(0, 0);
	}), [
		n,
		r,
		l,
		d,
		t
	]), Cf(e, {
		activeTriggerProps: m.reference,
		inactiveTriggerProps: m.trigger,
		popupProps: m.floating,
		nestedOpenDialogCount: l,
		nestedOpenDrawerCount: d
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/root/DialogRootContext.mjs
J();
var M_ = /*#__PURE__*/ ue(void 0);
function N_(e) {
	let t = Pe(M_);
	if (!e && t === void 0) throw Error(Bo(27));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/store/DialogStore.mjs
J();
var P_ = {
	...Pf,
	modal: (e) => e.modal,
	nested: (e) => e.nested,
	nestedOpenDialogCount: (e) => e.nestedOpenDialogCount,
	nestedOpenDrawerCount: (e) => e.nestedOpenDrawerCount,
	disablePointerDismissal: (e) => e.disablePointerDismissal,
	openMethod: (e) => e.openMethod,
	descriptionElementId: (e) => e.descriptionElementId,
	titleElementId: (e) => e.titleElementId,
	viewportElement: (e) => e.viewportElement,
	role: (e) => e.role
}, F_ = class extends ds {
	constructor(e, t, n) {
		let r = new Tf(), i = I_(e, r, t, n);
		super(i, L_(r), P_);
	}
	setOpen = (e, t) => {
		t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled || (this.state.floatingRootContext.dispatchOpenChange(e, t), this.update(_f(this.state, e, t.trigger)));
	};
};
function I_(e, t, n, r = !1) {
	return {
		...Of(t, n, r),
		modal: !0,
		disablePointerDismissal: !1,
		viewportElement: null,
		descriptionElementId: void 0,
		titleElementId: void 0,
		openMethod: null,
		nested: !1,
		nestedOpenDialogCount: 0,
		nestedOpenDrawerCount: 0,
		role: "dialog",
		...e
	};
}
function L_(e) {
	return {
		popupRef: /*#__PURE__*/ D(),
		backdropRef: /*#__PURE__*/ D(),
		internalBackdropRef: /*#__PURE__*/ D(),
		outsidePressEnabledRef: { current: !0 },
		triggerElements: e,
		onOpenChange: void 0,
		onOpenChangeComplete: void 0
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
J();
function R_(e, t) {
	let { children: n, open: r, defaultOpen: i = !1, onOpenChange: a, onOpenChangeComplete: o, disablePointerDismissal: s = !1, modal: c = !0, actionsRef: l, handle: u, triggerId: d, defaultTriggerId: f = null } = t, p = e === "drawer", m = e === "alert-dialog", h = m ? !0 : c, g = m || s, _ = m ? "alertdialog" : "dialog", v = N_(!0), y = {
		modal: h,
		disablePointerDismissal: g,
		nested: v != null,
		role: _
	}, b = pf((e, t) => new F_({
		open: i,
		openProp: r,
		activeTriggerId: f,
		triggerIdProp: d,
		...y
	}, e, t), !0);
	b.useControlledProp("openProp", r), b.useControlledProp("triggerIdProp", d), b.useSyncedValues(y), b.useContextCallback("onOpenChange", a), b.useContextCallback("onOpenChangeComplete", o);
	let x = b.useState("open"), S = b.useState("mounted"), C = b.useState("payload");
	wf(b, x), xf(b);
	let { forceUnmount: w } = Sf(x, b);
	Ne(l, () => ({
		unmount: w,
		close: () => b.setOpen(!1, $(wl))
	}), [w, b]);
	let T = x || S || u != null;
	return /*#__PURE__*/ Y(M_.Provider, {
		value: b,
		children: [
			u && /*#__PURE__*/ Y(mf, {
				handle: u,
				store: b
			}),
			T && /*#__PURE__*/ Y(j_, {
				store: b,
				parentContext: v?.context,
				isDrawer: p
			}),
			typeof n == "function" ? n({ payload: C }) : n
		]
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function z_(e) {
	return R_("alert-dialog", e);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
J();
var B_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = N_(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted");
	return vd("div", e, {
		state: {
			open: c,
			transitionStatus: s.useState("transitionStatus")
		},
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: Hc,
		props: [{
			role: "presentation",
			hidden: !u,
			style: {
				userSelect: "none",
				WebkitUserSelect: "none"
			}
		}, o],
		enabled: a || !l
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/close/DialogClose.mjs
J();
var V_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e, c = N_(), l = c.useState("open"), { getButtonProps: u, buttonRef: d } = yh({
		disabled: a,
		native: o
	}), f = { disabled: a };
	function p(e) {
		l && c.setOpen(!1, $(ul, e.nativeEvent));
	}
	return vd("button", e, {
		state: f,
		ref: [t, d],
		props: [
			{ onClick: p },
			s,
			u
		]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/description/DialogDescription.mjs
J();
var H_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = N_(), c = wm(a);
	return s.useSyncedValueWithCleanup("descriptionElementId", c), vd("p", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
J();
var U_ = /*#__PURE__*/ ue(void 0);
function W_() {
	let e = Pe(U_);
	if (e === void 0) throw Error(Bo(26));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var G_ = "--nested-dialogs", K_ = "data-nested-dialog-open", q_ = {
	...Vc,
	...Oc,
	nestedDialogOpen(e) {
		return e ? { [K_]: "" } : null;
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/popup/DialogPopup.mjs
J();
var J_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = N_(), l = c.useState("descriptionElementId"), u = c.useState("disablePointerDismissal"), d = c.useState("floatingRootContext"), f = c.useState("popupProps"), p = c.useState("modal"), m = c.useState("mounted"), h = c.useState("nested"), g = c.useState("nestedOpenDialogCount"), _ = c.useState("open"), v = c.useState("openMethod"), y = c.useState("titleElementId"), b = c.useState("transitionStatus"), x = c.useState("role"), S = d.useState("floatingId");
	W_(), lf({
		open: _,
		ref: c.context.popupRef,
		onComplete() {
			_ && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let C = o === void 0 ? ff(c.context.popupRef) : o, w = g > 0, T = c.useStateSetter("popupElement"), E = vd("div", e, {
		state: {
			open: _,
			nested: h,
			transitionStatus: b,
			nestedDialogOpen: w
		},
		props: [
			f,
			{
				id: S,
				"aria-labelledby": y,
				"aria-describedby": l,
				role: x,
				...df,
				hidden: !m,
				onKeyDown(e) {
					Pg.has(e.key) && e.stopPropagation();
				},
				style: { [G_]: g }
			},
			s
		],
		ref: [
			t,
			c.context.popupRef,
			T
		],
		stateAttributesMapping: q_
	});
	return /*#__PURE__*/ Y(Jd, {
		context: d,
		openInteractionType: v,
		disabled: !m,
		closeOnFocusOut: !u,
		initialFocus: C,
		returnFocus: a,
		modal: p !== !1,
		restoreFocus: "popup",
		children: E
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/portal/DialogPortal.mjs
J();
var Y_ = /*#__PURE__*/ lt(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = N_(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return a || n ? /*#__PURE__*/ Y(U_.Provider, {
		value: n,
		children: /*#__PURE__*/ Y(Nd, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ Y(og, {
				ref: i.context.internalBackdropRef,
				inert: kh(!s)
			}), e.children]
		})
	}) : null;
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/title/DialogTitle.mjs
J();
var X_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = N_(), c = wm(a);
	return s.useSyncedValueWithCleanup("titleElementId", c), vd("h2", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/viewport/DialogViewport.mjs
J();
var Z_ = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = W_(), c = N_(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return vd("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, m],
		stateAttributesMapping: q_,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: a
		}, o]
	});
}), Q_ = ({ busy: e = !1, cancelLabel: t, confirmLabel: n, container: r, description: i, onConfirm: a, onOpenChange: o, open: s, title: c }) => /* @__PURE__ */ Y(z_, {
	open: s,
	onOpenChange: (t) => {
		e || o(t);
	},
	children: /* @__PURE__ */ Y(Y_, {
		container: r,
		children: [/* @__PURE__ */ Y(B_, { className: "ha-vacuum-scheduler-confirmation-backdrop" }), /* @__PURE__ */ Y(Z_, {
			className: "ha-vacuum-scheduler-confirmation-viewport",
			children: /* @__PURE__ */ Y(J_, {
				className: "ha-vacuum-scheduler-confirmation-dialog",
				children: [
					/* @__PURE__ */ Y("ha-icon", { icon: "mdi:alert-outline" }),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-confirmation-copy",
						children: [/* @__PURE__ */ Y(X_, {
							className: "ha-vacuum-scheduler-confirmation-title",
							children: c
						}), /* @__PURE__ */ Y(H_, {
							className: "ha-vacuum-scheduler-confirmation-description",
							children: i
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-confirmation-actions",
						children: [/* @__PURE__ */ Y(V_, {
							autoFocus: !0,
							className: "ha-vacuum-scheduler-action-button",
							disabled: e,
							children: t
						}), /* @__PURE__ */ Y("button", {
							className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-confirm-action",
							disabled: e,
							type: "button",
							onClick: () => void a(),
							children: n
						})]
					})
				]
			})
		})]
	})
}), $_ = ({ active: e, message: t, onDismiss: n, onResume: r, onSendHome: i, title: a }) => {
	let o = fn();
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-inline-error",
		role: "alert",
		children: [/* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-inline-error-copy",
			children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:alert-circle" }), /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("strong", { children: a }), /* @__PURE__ */ Y("span", { children: t })] })]
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-inline-error-actions",
			children: [
				/* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					type: "button",
					onClick: n,
					children: o("Dismiss")
				}),
				e && i ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					type: "button",
					onClick: i,
					children: o("Send home")
				}) : null,
				e && r ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					type: "button",
					onClick: r,
					children: o("Resume")
				}) : null
			]
		})]
	});
}, e1 = ({ actions: e, onBack: t, subtitle: n, title: r }) => /* @__PURE__ */ Y("div", {
	className: "ha-vacuum-scheduler-view-head",
	children: [
		/* @__PURE__ */ Y("button", {
			"aria-label": fn()("Back"),
			className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
			type: "button",
			onClick: t,
			children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:arrow-left" })
		}),
		/* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-view-head-copy",
			children: [/* @__PURE__ */ Y("h3", { children: r }), n ? /* @__PURE__ */ Y("p", { children: n }) : null]
		}),
		e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-view-head-actions",
			children: e
		}) : null
	]
}), t1 = ({ busy: e, current: t, onMarkDone: n, onRemove: r, onSkip: i, passNumber: a, step: o }) => {
	let s = fn(), c = o.status === "pending" && !e, { attributes: l, isDragging: u, listeners: d, setActivatorNodeRef: f, setNodeRef: p, transform: m, transition: h } = lo({
		disabled: !c,
		id: o.step_id
	}), g = o.kind === "mop" ? `${o.room_name} ${s("Mop pass")} ${a}` : `${o.room_name} ${s("Vacuum")}`, _ = t ? "running" : o.status;
	return /* @__PURE__ */ Y("div", {
		ref: p,
		"aria-label": `${g}, ${s(In(_))}`,
		className: `ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queue-step${c ? " ha-vacuum-scheduler-queue-step-editable" : ""}${t ? " ha-vacuum-scheduler-running" : ""}`,
		"data-dragging": u ? "true" : void 0,
		role: "listitem",
		style: {
			transform: xr.Transform.toString(m),
			transition: h
		},
		children: [
			c ? /* @__PURE__ */ Y("button", {
				ref: f,
				"aria-label": `${s("Reorder")} ${g}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
				type: "button",
				...l,
				...d,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}) : null,
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-main",
				children: [/* @__PURE__ */ Y("ha-icon", {
					className: "ha-vacuum-scheduler-timeline-icon",
					icon: Ln(_)
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-timeline-copy",
					children: [/* @__PURE__ */ Y("strong", { children: o.room_name }), /* @__PURE__ */ Y("span", { children: Fn(o, a, s) })]
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-side",
				children: t ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-active-step-actions",
					children: [/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: e,
						type: "button",
						onClick: i,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:skip-next" }), s("Skip")]
					}), /* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: e,
						type: "button",
						onClick: n,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:check" }), s("Mark done")]
					})]
				}) : c ? /* @__PURE__ */ Y("button", {
					"aria-label": s("Remove {name} from queue", { name: g }),
					className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
					type: "button",
					onClick: r,
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:close" })
				}) : /* @__PURE__ */ Y("span", {
					className: `ha-vacuum-scheduler-timeline-badge ha-vacuum-scheduler-status-${_}`,
					children: s(In(_))
				})
			})
		]
	});
}, n1 = ({ onAddRooms: e, onCancel: t }) => {
	let n = fn(), { actions: r } = Jn(), i = Yn((e) => e.schedulerState), a = Yn((e) => e.loading), o = i?.active_run ?? null, s = Lr(Ir(zi, { activationConstraint: { distance: 6 } }), Ir(Pi, { coordinateGetter: mo })), c = o?.steps ?? [], l = c.filter((e) => e.status === "pending").map((e) => e.step_id), u = c.filter((e) => e.status === "done").length, d = i?.vacuum_status?.state, f = o?.status === "home_requested" && (d === "paused" || d === "error" || d === "errored"), p = o?.status === "pause_requested" || o?.status === "resume_requested" || o?.status === "home_requested" && !f || o?.status === "cancel_requested", m = o?.status === "waiting_for_charge", h = !m && (f || o?.status === "paused" || o?.status === "paused_at_home" || d === "paused" || d === "error" || d === "errored"), g = o?.status === "home_requested" && !f, _ = g || o?.status === "paused_at_home" || m && (d === "docked" || d === "charging"), v = o?.status === "pause_requested" ? "Pausing" : o?.status === "resume_requested" ? "Resuming" : g ? "Returning" : o?.status === "cancel_requested" ? "Cancelling" : h ? "Resume" : "Pause", y = o?.status === "pause_requested" ? "mdi:pause-circle-outline" : o?.status === "resume_requested" ? "mdi:play-circle-outline" : g ? "mdi:home-clock" : o?.status === "cancel_requested" ? "mdi:stop-circle-outline" : h ? "mdi:play" : "mdi:pause";
	if (!o) return null;
	let b = c.find((e) => e.step_id === o.current_step_id), x = c.find((e) => e.status === "pending"), S = n(d === "docked" || d === "charging" ? "At the dock. Once fully charged, I’ll restart this step." : "Low battery. I’ll retry this step after docking and fully charging.");
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "current-run",
		children: [
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-progress",
				role: "status",
				children: [
					m && /* @__PURE__ */ Y("p", { children: S }),
					[b, x].map((e) => e && /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("span", { children: n(e === b ? "Current step" : "Up next") }), /* @__PURE__ */ Y("strong", { children: [
						e.room_name,
						" · ",
						e.kind === "mop" ? n("Mop") : n("Vacuum")
					] })] }, e.step_id)),
					/* @__PURE__ */ Y("progress", {
						value: u,
						max: Math.max(1, c.length)
					}),
					/* @__PURE__ */ Y("p", { children: n("{done}/{total} steps done", {
						done: u,
						total: c.length
					}) })
				]
			}),
			/* @__PURE__ */ Y("details", {
				className: "ha-vacuum-scheduler-queue",
				children: [
					/* @__PURE__ */ Y("summary", { children: n("Edit queue") }),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-section-head-actions",
						children: /* @__PURE__ */ Y("button", {
							className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
							disabled: a || p,
							type: "button",
							onClick: e,
							children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:playlist-plus" }), n("Add rooms")]
						})
					}),
					/* @__PURE__ */ Y(Fa, {
						collisionDetection: Gr,
						sensors: s,
						onDragEnd: (e) => {
							if (p || !e.over || e.active.id === e.over.id) return;
							let t = l.findIndex((t) => t === e.active.id), n = l.findIndex((t) => t === e.over?.id);
							t !== -1 && n !== -1 && r.reorderPendingSteps(Wa(l, t, n));
						},
						children: /* @__PURE__ */ Y(to, {
							items: l,
							strategy: Za,
							children: /* @__PURE__ */ Y("div", {
								"aria-label": n("Active cleaning queue"),
								className: "ha-vacuum-scheduler-timeline-list",
								role: "list",
								children: c.map((e, t) => /* @__PURE__ */ Y(t1, {
									busy: a || p,
									current: e.step_id === o.current_step_id,
									passNumber: e.kind === "mop" ? Pn(c, t, e.room_id) : 0,
									step: e,
									onMarkDone: () => void r.markCurrentStepDone(e.step_id),
									onRemove: () => void r.removePendingStep(e.step_id),
									onSkip: () => void r.skipCurrentStep(e.step_id)
								}, e.step_id))
							})
						})
					})
				]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions ha-vacuum-scheduler-run-actions",
				children: [
					/* @__PURE__ */ Y("button", {
						"aria-haspopup": "dialog",
						className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger-action",
						disabled: a || p,
						type: "button",
						onClick: t,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:stop-circle-outline" }), n("Cancel")]
					}),
					/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: a || p || _,
						type: "button",
						onClick: () => void r.sendVacuumHome(),
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-map-marker" }), n(f ? "Retry home" : "Home")]
					}),
					/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: a || p,
						type: "button",
						onClick: () => void (h ? r.resumeActiveRun() : r.pauseActiveRun()),
						children: [/* @__PURE__ */ Y("ha-icon", { icon: y }), n(v)]
					})
				]
			})
		]
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toggle-group/ToggleGroupContext.mjs
J();
var r1 = /*#__PURE__*/ ue(void 0);
function i1() {
	return Pe(r1);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
J();
function a1(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = gh(), { ref: i, index: a } = t_(e), o = n === a, s = G(null), c = So(i, s);
	return {
		compositeProps: {
			tabIndex: o ? 0 : -1,
			onFocus() {
				r(a);
			},
			onMouseMove() {
				let e = s.current;
				if (!t || !e) return;
				let n = e.hasAttribute("disabled") || e.ariaDisabled === "true";
				!o && !n && e.focus();
			}
		},
		compositeRef: c,
		index: a
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/item/CompositeItem.mjs
function o1(e) {
	let { render: t, className: n, style: r, state: i = us, props: a = ls, refs: o = ls, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = a1({ metadata: s });
	return vd(l, e, {
		state: i,
		ref: [f, ...o],
		props: [
			d,
			...a,
			u
		],
		stateAttributesMapping: c
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toggle/Toggle.mjs
J();
var s1 = /*#__PURE__*/ lt(function(e, t) {
	let { className: n, defaultPressed: r = !1, disabled: i = !1, form: a, onPressedChange: o, pressed: s, render: c, type: l, value: u, nativeButton: d = !0, style: f, ...p } = e, m = wm(u || void 0), h = i1(), g = h?.value ?? [], _ = (i || h?.disabled) ?? !1, [v, y] = jo({
		controlled: h ? m !== void 0 && g.indexOf(m) > -1 : s,
		default: r,
		name: "Toggle",
		state: "pressed"
	}), { getButtonProps: b, buttonRef: x } = yh({
		disabled: _,
		native: d
	}), S = {
		disabled: _,
		pressed: v
	}, C = [x, t], w = [
		{
			"aria-pressed": v,
			onClick(e) {
				let t = !v, n = $(il, e.nativeEvent);
				o?.(t, n), n.isCanceled || (m && h?.setGroupValue?.(m, t, n), n.isCanceled || y(t));
			}
		},
		p,
		b
	], T = vd("button", e, {
		enabled: !h,
		state: S,
		ref: C,
		props: w
	}), E = K(() => ({
		disabled: _,
		focusableWhenDisabled: !1
	}), [_]);
	return h ? /*#__PURE__*/ Y(o1, {
		tag: "button",
		render: c,
		className: n,
		style: f,
		metadata: E,
		state: S,
		refs: C,
		props: w
	}) : T;
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/root/useCompositeRoot.mjs
J();
function c1(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: o, onHighlightedIndexChange: s, rootRef: c, enableHomeAndEndKeys: l = !1, stopEventPropagation: u, disabledIndices: d, modifierKeys: f = ls } = e, [p, m] = U(0), h = r != null, g = G(null), _ = So(g, c), v = G([]), y = G(!1), b = G(null), x = o ?? p, S = Z((e, t = !1) => {
		if (b.current = v.current[e] ?? null, (s ?? m)(e), t) {
			let t = v.current[e];
			Rg(g.current, t, a, n);
		}
	}), C = Z((e) => {
		if (e.size === 0) return;
		if (y.current) {
			let e = v.current, t = e.indexOf(b.current);
			if (t === -1) {
				let t = e[x];
				!t || cu(e, x, d) ? S(l1(e, d)) : b.current = t;
			} else t !== x && S(t);
			return;
		}
		y.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) S(i);
		else if (cu(t, x, d)) {
			let e = su(t, { disabledIndices: d });
			ru(t, e) || S(e);
		}
		Rg(g.current, r, a, n);
	});
	X(() => {
		if (d == null || o != null || !y.current) return;
		let e = v.current;
		if (cu(e, x, d)) {
			let t = su(e, { disabledIndices: d });
			ru(e, t) || S(t);
		}
	}, [
		d,
		o,
		x,
		v,
		S
	]);
	let w = Z((e, t, n) => i ? i(e, t, n, v) : n), T = Z((e) => {
		let o = e.key === "Home" || e.key === "End";
		if (!Pg.has(e.key) || !l && o || u1(e, f) || !g.current) return;
		let s = a === "rtl", c = s ? Mg : Ng, p = s ? Ng : Mg, m = n === "vertical" ? jg : c, _ = n === "vertical" ? Ag : p, y = _c(e.nativeEvent);
		if (y != null && Lg(y) && !Ao(y)) {
			let t = y.selectionStart, n = y.selectionEnd, r = y.value;
			if (t == null || e.shiftKey || t !== n || e.key !== _ && t < r.length || e.key !== m && t > 0) return;
		}
		let b = x, C = iu(v, d), T = au(v, d);
		r != null && (b = r({
			disabledIndices: d,
			elementsRef: v,
			event: e,
			highlightedIndex: x,
			loopFocus: t,
			maxIndex: T,
			minIndex: C,
			onLoop: w,
			orientation: n,
			rtl: s
		}));
		let E = n !== "vertical" && e.key === c || n !== "horizontal" && e.key === "ArrowDown", D = n !== "vertical" && e.key === p || n !== "horizontal" && e.key === "ArrowUp";
		l && (e.key === "Home" ? b = C : e.key === "End" && (b = T)), b === x && (E || D) && (t && b === T && E ? (b = C, i && (b = i(e, x, b, v))) : t && b === C && D ? (b = T, i && (b = i(e, x, b, v))) : b = su(v.current, {
			startingIndex: b,
			decrement: D,
			disabledIndices: d
		})), b !== x && !ru(v.current, b) && (u && e.stopPropagation(), (h || o || E || D) && e.preventDefault(), S(b, !0), queueMicrotask(() => {
			v.current[b]?.focus();
		}));
	});
	return {
		props: {
			ref: _,
			onFocus(e) {
				let t = g.current, n = _c(e.nativeEvent);
				t && n != null && Lg(n) && n.setSelectionRange(0, n.value.length);
			},
			onKeyDown: T
		},
		highlightedIndex: x,
		onHighlightedIndexChange: S,
		elementsRef: v,
		onMapChange: C,
		relayKeyboardEvent: T
	};
}
function l1(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !cu(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function u1(e, t) {
	for (let n of Fg) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
J();
function d1(e) {
	let { render: t, className: n, style: r, refs: i = ls, props: a = ls, state: o = us, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, grid: d, loopFocus: f, onLoop: p, enableHomeAndEndKeys: m, onMapChange: h, stopEventPropagation: g = !0, rootRef: _, disabledIndices: v, modifierKeys: y, highlightItemOnHover: b = !1, tag: x = "div", ...S } = e, { props: C, highlightedIndex: w, onHighlightedIndexChange: T, elementsRef: E, onMapChange: D, relayKeyboardEvent: O } = c1({
		grid: d,
		loopFocus: f,
		onLoop: p,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: _,
		stopEventPropagation: g,
		enableHomeAndEndKeys: m,
		direction: Vh(),
		disabledIndices: v,
		modifierKeys: y
	}), k = vd(x, e, {
		state: o,
		ref: i,
		props: [
			C,
			...a,
			S
		],
		stateAttributesMapping: s
	}), A = K(() => ({
		highlightedIndex: w,
		onHighlightedIndexChange: T,
		highlightItemOnHover: b,
		relayKeyboardEvent: O
	}), [
		w,
		T,
		b,
		O
	]);
	return /*#__PURE__*/ Y(hh.Provider, {
		value: A,
		children: /*#__PURE__*/ Y(Mh, {
			elementsRef: E,
			onMapChange: (e) => {
				h?.(e), D(e);
			},
			children: k
		})
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toolbar/group/ToolbarGroupContext.mjs
J();
var f1 = /*#__PURE__*/ ue(void 0);
function p1() {
	return Pe(f1);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
J();
var m1 = /*#__PURE__*/ lt(function(e, t) {
	let { defaultValue: n, disabled: r = !1, loopFocus: i = !0, onValueChange: a, orientation: o = "horizontal", multiple: s = !1, value: c, className: l, render: u, style: d, ...f } = e, p = kg(!0), m = p1(), h = n ?? ls, g = c !== void 0 || n !== void 0, _ = (p?.disabled ?? !1) || (m?.disabled ?? !1) || r, [v, y] = jo({
		controlled: c,
		default: h,
		name: "ToggleGroup",
		state: "value"
	}), b = Z((e, t, n) => {
		let r;
		s ? (r = v.slice(), t ? r.push(e) : r.splice(v.indexOf(e), 1)) : r = t ? [e] : [], a?.(r, n), n.isCanceled || y(r);
	}), x = {
		disabled: _,
		multiple: s,
		orientation: o
	}, S = K(() => ({
		disabled: _,
		setGroupValue: b,
		value: v,
		isValueInitialized: g
	}), [
		_,
		b,
		v,
		g
	]), C = { role: "group" }, w = vd("div", e, {
		enabled: !!p,
		state: x,
		ref: t,
		props: [C, f]
	});
	return /*#__PURE__*/ Y(r1.Provider, {
		value: S,
		children: p ? w : /*#__PURE__*/ Y(d1, {
			render: u,
			className: l,
			style: d,
			state: x,
			refs: [t],
			props: [C, f],
			loopFocus: i,
			enableHomeAndEndKeys: !0,
			orientation: o
		})
	});
});
J(), at();
var h1 = (e) => {
	let { ariaLabel: t, className: n, disabled: r = !1, multiple: i = !1, onChange: a, options: o, value: s } = e, c = Array.isArray(s) ? s : [s];
	return /* @__PURE__ */ Y(m1, {
		"aria-label": t,
		className: ["ha-vacuum-scheduler-segment-group", n].filter(Boolean).join(" "),
		disabled: r,
		multiple: i,
		value: c,
		onValueChange: q((e) => {
			if (i) {
				a(e);
				return;
			}
			let [t] = e;
			t !== void 0 && a(t);
		}, [i, a]),
		children: o.map((e) => /* @__PURE__ */ Y(s1, {
			title: e.title,
			value: e.value,
			children: e.content
		}, e.value))
	});
}, g1 = ({ onRemove: e, position: t, room: n }) => {
	let r = fn(), { attributes: i, listeners: a, setActivatorNodeRef: o, setNodeRef: s, transform: c, transition: l } = lo({ id: n.id }), u = [n.cleaning_mode !== "mop" && `${r("Vacuum")} ×${n.repeats}`, n.cleaning_mode !== "vacuum" && `${r("Mop")} ×${n.mop_passes}`].filter(Boolean).join(" · ");
	return /* @__PURE__ */ Y("div", {
		ref: s,
		"aria-label": `${n.name} · ${r("Cleaning order")} ${t}`,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-selected-room-row",
		role: "listitem",
		style: {
			transform: xr.Transform.toString(c),
			transition: l
		},
		children: [
			/* @__PURE__ */ Y("button", {
				ref: o,
				"aria-label": `${r("Reorder")} ${n.name}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
				type: "button",
				...i,
				...a,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-copy",
				children: [/* @__PURE__ */ Y("strong", { children: n.name }), /* @__PURE__ */ Y("span", { children: u })]
			}),
			/* @__PURE__ */ Y("button", {
				"aria-label": r("Remove {name} from cleaning order", { name: n.name }),
				className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
				type: "button",
				onClick: e,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:close" })
			})
		]
	});
}, _1 = ({ busy: e, excludedRoomIds: t = [], notice: n, onBack: r, onReview: i, onSelectedRoomIdsChange: a, rooms: o, selectedRoomIds: s, title: c }) => {
	let l = fn(), u = Lr(Ir(zi, { activationConstraint: { distance: 6 } }), Ir(Pi, { coordinateGetter: mo })), d = new Map(o.map((e) => [e.id, e])), f = s.flatMap((e) => {
		let t = d.get(e);
		return t ? [t] : [];
	}), p = o.filter((e) => !s.includes(e.id) && !t.includes(e.id));
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(e1, {
				actions: p.length > 0 ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: e,
					type: "button",
					onClick: () => a([...s, ...p.map((e) => e.id)]),
					children: l("Add all")
				}) : f.length > 0 ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: e,
					type: "button",
					onClick: () => a([]),
					children: l("Clear")
				}) : void 0,
				onBack: r,
				title: c
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [
					n,
					f.length > 0 ? /* @__PURE__ */ Y("section", {
						className: "ha-vacuum-scheduler-picker-section",
						children: [/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-section-head",
							children: /* @__PURE__ */ Y("h3", { children: l("Cleaning order") })
						}), /* @__PURE__ */ Y(Fa, {
							collisionDetection: Gr,
							sensors: u,
							onDragEnd: (e) => {
								if (!e.over || e.active.id === e.over.id) return;
								let t = s.findIndex((t) => t === e.active.id), n = s.findIndex((t) => t === e.over?.id);
								t !== -1 && n !== -1 && a(Wa([...s], t, n));
							},
							children: /* @__PURE__ */ Y(to, {
								items: [...s],
								strategy: Za,
								children: /* @__PURE__ */ Y("div", {
									"aria-label": l("Selected rooms in cleaning order"),
									className: "ha-vacuum-scheduler-timeline-list",
									role: "list",
									children: f.map((e, t) => /* @__PURE__ */ Y(g1, {
										position: t + 1,
										room: e,
										onRemove: () => a(s.filter((t) => t !== e.id))
									}, e.id))
								})
							})
						})]
					}) : null,
					p.length > 0 ? /* @__PURE__ */ Y("section", {
						className: "ha-vacuum-scheduler-picker-section",
						children: [/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-section-head",
							children: /* @__PURE__ */ Y("h3", { children: l("Available rooms") })
						}), /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-timeline-list",
							children: p.map((e) => /* @__PURE__ */ Y("div", {
								className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-available-room-row",
								children: [/* @__PURE__ */ Y("div", {
									className: "ha-vacuum-scheduler-timeline-main",
									children: [/* @__PURE__ */ Y("ha-icon", {
										className: "ha-vacuum-scheduler-timeline-icon",
										icon: "mdi:floor-plan"
									}), /* @__PURE__ */ Y("div", {
										className: "ha-vacuum-scheduler-timeline-copy",
										children: [/* @__PURE__ */ Y("strong", { children: e.name }), /* @__PURE__ */ Y("span", { children: e.enabled ? l("Automated") : l("Automation off") })]
									})]
								}), /* @__PURE__ */ Y("button", {
									className: "ha-vacuum-scheduler-action-button",
									type: "button",
									onClick: () => a([...s, e.id]),
									children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" }), l("Add")]
								})]
							}, e.id))
						})]
					}) : null
				]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions",
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					disabled: e || s.length === 0,
					type: "button",
					onClick: i,
					children: l("Review plan")
				})
			})
		]
	});
}, v1 = ({ canAddMopPass: e, entry: t, onAddMopPass: n, onEdit: r, onRemove: i, passNumber: a, roomName: o }) => {
	let s = fn(), { attributes: c, isDragging: l, listeners: u, setActivatorNodeRef: d, setNodeRef: f, transform: p, transition: m } = lo({ id: t.draftId }), h = t.step.kind === "mop" ? `${o} ${s("Mop pass")} ${a}` : `${o} ${s("Vacuum")}`;
	return /* @__PURE__ */ Y("div", {
		ref: f,
		"aria-label": h,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-plan-step",
		"data-dragging": l ? "true" : void 0,
		role: "listitem",
		style: {
			transform: xr.Transform.toString(p),
			transition: m
		},
		children: [
			/* @__PURE__ */ Y("button", {
				ref: d,
				"aria-label": `${s("Reorder")} ${h}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
				type: "button",
				...c,
				...u,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-main",
				children: [/* @__PURE__ */ Y("ha-icon", {
					className: "ha-vacuum-scheduler-timeline-icon",
					icon: t.step.kind === "vacuum" ? "mdi:robot-vacuum" : "mdi:water"
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-timeline-copy",
					children: [/* @__PURE__ */ Y("strong", { children: o }), /* @__PURE__ */ Y("span", { children: Fn(t.step, a, s) })]
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-side",
				children: [
					e ? /* @__PURE__ */ Y("button", {
						"aria-label": t.step.kind === "vacuum" ? s("Add mop pass for {name}", { name: o }) : s("Add another mop pass for {name}", { name: o }),
						className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
						type: "button",
						onClick: n,
						children: /* @__PURE__ */ Y("ha-icon", { icon: t.step.kind === "vacuum" ? "mdi:water" : "mdi:plus" })
					}) : null,
					/* @__PURE__ */ Y("button", {
						"aria-label": `${s("Edit")} ${h}`,
						className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
						type: "button",
						onClick: r,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:tune" })
					}),
					/* @__PURE__ */ Y("button", {
						"aria-label": `${s("Remove")} ${h}`,
						className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
						type: "button",
						onClick: i,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:close" })
					})
				]
			})
		]
	});
}, y1 = ({ busy: e, entries: t, favorite: n, notice: r, onAddMopPass: i, onAddRooms: a, onBack: o, onEdit: s, onRemove: c, onReorder: l, onSubmit: u, rooms: d, submitLabel: f, title: p }) => {
	let m = fn(), h = Lr(Ir(zi, { activationConstraint: { distance: 6 } }), Ir(Pi, { coordinateGetter: mo })), g = new Map(d.map((e) => [e.id, e.name])), _ = e || t.length === 0 || n && (!n.name.trim() || !!n.error), v = t.map((e) => e.step);
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(e1, {
				onBack: o,
				title: p,
				actions: n?.onDelete && /* @__PURE__ */ Y("button", {
					type: "button",
					className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
					"aria-label": m("Delete favorite"),
					disabled: e,
					onClick: n.onDelete,
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:trash-can-outline" })
				})
			}),
			n && /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-favorite",
				children: [/* @__PURE__ */ Y("label", { children: [m("Favorite name"), /* @__PURE__ */ Y("input", {
					type: "text",
					maxLength: 60,
					value: n.name,
					placeholder: m("After dinner"),
					disabled: e,
					onInput: (e) => n.onChange(e.currentTarget.value),
					onKeyDown: (e) => {
						e.key === "Enter" && !e.nativeEvent.isComposing && !_ && u();
					}
				})] }), n.error ? /* @__PURE__ */ Y("p", {
					role: "alert",
					children: n.error
				}) : /* @__PURE__ */ Y("p", { children: m("Shared with everyone using this scheduler.") })]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [r, t.length === 0 ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-empty",
					children: m("Plan is empty. Add a room to continue.")
				}) : /* @__PURE__ */ Y(Fa, {
					collisionDetection: Gr,
					sensors: h,
					onDragEnd: (e) => {
						if (!e.over || e.active.id === e.over.id) return;
						let n = t.map((e) => e.draftId), r = n.findIndex((t) => t === e.active.id), i = n.findIndex((t) => t === e.over?.id);
						r !== -1 && i !== -1 && l(Wa(n, r, i));
					},
					children: /* @__PURE__ */ Y(to, {
						items: t.map((e) => e.draftId),
						strategy: Za,
						children: /* @__PURE__ */ Y("div", {
							"aria-label": m("Cleaning steps"),
							className: "ha-vacuum-scheduler-timeline-list",
							role: "list",
							children: t.map((e, n) => {
								let r = t.filter((t) => t.step.kind === "mop" && t.step.room_id === e.step.room_id).length;
								return /* @__PURE__ */ Y(v1, {
									canAddMopPass: r < 2 && (e.step.kind === "mop" || r === 0),
									entry: e,
									passNumber: e.step.kind === "mop" ? Pn(v, n, e.step.room_id) : 0,
									roomName: g.get(e.step.room_id) ?? m("Room unavailable"),
									onAddMopPass: () => i(e.draftId),
									onEdit: () => s(e),
									onRemove: () => c(e.draftId)
								}, e.draftId);
							})
						})
					})
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions",
				children: [/* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					type: "button",
					onClick: a,
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" }), m("Add rooms")]
				}), /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					disabled: _,
					type: "button",
					onClick: u,
					children: [n && /* @__PURE__ */ Y("ha-icon", { icon: "mdi:star-outline" }), f]
				})]
			})
		]
	});
}, b1 = ({ alternative: e, draft: t, notice: n, onApply: r, onBack: i, onChange: a, roomName: o }) => {
	let s = fn();
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(e1, {
				onBack: i,
				title: `${o} · ${t.kind === "vacuum" ? s("Vacuum") : s("Mop pass")}`
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [n, /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-plan-editor",
					children: [e && /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: s("Mode")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: s("Cleaning mode"),
							value: t.kind,
							options: [{
								content: s("Dry"),
								value: "vacuum"
							}, {
								content: s("Wet"),
								value: "mop"
							}],
							onChange: (t) => {
								t === e.kind && a(e);
							}
						})]
					}), t.kind === "vacuum" ? /* @__PURE__ */ Y(O, { children: [/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: s("Repeat")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: s("Vacuum repeat count"),
							className: "ha-vacuum-scheduler-touch-segments",
							options: wn.map((e) => ({
								content: e,
								value: String(e)
							})),
							value: String(t.iterations),
							onChange: (e) => {
								Array.isArray(e) || a({
									...t,
									iterations: Number(e)
								});
							}
						})]
					}), /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: s("Suction")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: s("Vacuum suction"),
							className: "ha-vacuum-scheduler-touch-segments",
							options: Tn.map((e) => ({
								content: e.value,
								title: s(e.label),
								value: String(e.value)
							})),
							value: String(t.suction_level),
							onChange: (e) => {
								Array.isArray(e) || a({
									...t,
									suction_level: Number(e)
								});
							}
						})]
					})] }) : /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: s("Water")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: s("Mop water"),
							className: "ha-vacuum-scheduler-touch-segments",
							options: En.map((e) => ({
								content: e.value,
								title: s(e.label),
								value: String(e.value)
							})),
							value: String(t.water_volume),
							onChange: (e) => {
								Array.isArray(e) || a({
									...t,
									water_volume: Number(e)
								});
							}
						})]
					})]
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions",
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					type: "button",
					onClick: r,
					children: s("Apply")
				})
			})
		]
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/root/TooltipRootContext.mjs
J();
var x1 = /*#__PURE__*/ ue(void 0);
function S1(e) {
	let t = Pe(x1);
	if (t === void 0 && !e) throw Error(Bo(72));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/store/TooltipStore.mjs
J();
var C1 = {
	...Pf,
	disabled: (e) => e.disabled,
	instantType: (e) => e.instantType,
	isInstantPhase: (e) => e.isInstantPhase,
	trackCursorAxis: (e) => e.trackCursorAxis,
	disableHoverablePopup: (e) => e.disableHoverablePopup,
	lastOpenChangeReason: (e) => e.openChangeReason,
	closeOnClick: (e) => e.closeOnClick,
	appliedTriggerProps: (e, t) => t ? e.activeTriggerProps : void 0,
	closeDelay: (e) => e.closeDelay,
	adaptiveOrigin: (e) => e.adaptiveOrigin
}, w1 = class extends ds {
	constructor(e, t, n) {
		let r = new Tf();
		super(T1(e, r, t, n), E1(r), C1);
	}
	setOpen = (e, t) => {
		yf(this, e, t, { extraState: { openChangeReason: t.reason } });
	};
	cancelPendingOpen(e) {
		this.state.floatingRootContext.dispatchOpenChange(!1, $(al, e));
	}
};
function T1(e, t, n, r = !1) {
	return {
		...Of(t, n, r),
		disabled: !1,
		instantType: void 0,
		isInstantPhase: !1,
		trackCursorAxis: "none",
		disableHoverablePopup: !1,
		openChangeReason: null,
		closeOnClick: !0,
		closeDelay: 0,
		adaptiveOrigin: void 0,
		...e
	};
}
function E1(e) {
	return {
		popupRef: /*#__PURE__*/ D(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerElements: e
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/root/TooltipRoot.mjs
J();
var D1 = Zo(function(e) {
	let { disabled: t = !1, defaultOpen: n = !1, open: r, disableHoverablePopup: i = !1, trackCursorAxis: a = "none", actionsRef: o, onOpenChange: s, onOpenChangeComplete: c, handle: l, triggerId: u, defaultTriggerId: d = null, children: f } = e, p = pf((e, t) => new w1({
		open: n,
		openProp: r,
		activeTriggerId: d,
		triggerIdProp: u
	}, e, t));
	p.useControlledProp("openProp", r), p.useControlledProp("triggerIdProp", u), p.useContextCallback("onOpenChange", s), p.useContextCallback("onOpenChangeComplete", c);
	let m = p.useState("open"), h = !t && m, g = p.useState("activeTriggerId"), _ = p.useState("mounted"), v = p.useState("payload");
	p.useSyncedValues({
		trackCursorAxis: a,
		disableHoverablePopup: i,
		disabled: t
	}), xf(p, { closeOnActiveTriggerUnmount: !0 });
	let { forceUnmount: y, transitionStatus: b } = Sf(h, p), x = p.useState("isInstantPhase"), S = p.useState("instantType"), C = p.useState("lastOpenChangeReason"), w = G(null);
	X(() => {
		m && t && p.setOpen(!1, $(Cl));
	}, [
		m,
		t,
		p
	]), X(() => {
		b === "ending" && C === "none" || b !== "ending" && x ? (S !== "delay" && (w.current = S), p.set("instantType", "delay")) : w.current !== null && (p.set("instantType", w.current), w.current = null);
	}, [
		b,
		x,
		C,
		S,
		p
	]), X(() => {
		h && (g ?? p.set("payload", void 0));
	}, [
		p,
		g,
		h
	]), Ne(o, () => ({
		unmount: y,
		close: () => p.setOpen(!1, $(wl))
	}), [y, p]);
	let T = h || _ || !t && a !== "none";
	return /*#__PURE__*/ Y(x1.Provider, {
		value: p,
		children: [
			l && /*#__PURE__*/ Y(mf, {
				handle: l,
				store: p
			}),
			T && /*#__PURE__*/ Y(O1, {
				store: p,
				disabled: t,
				trackCursorAxis: a
			}),
			typeof f == "function" ? f({ payload: v }) : f
		]
	});
});
function O1({ store: e, disabled: t, trackCursorAxis: n }) {
	let r = e.useState("floatingRootContext"), i = tf(r, {
		enabled: !t,
		referencePress: () => e.select("closeOnClick")
	}), a = Qd(r, {
		enabled: !t && n !== "none",
		axis: n === "none" ? void 0 : n
	}), o = K(() => ad(a.reference, i.reference), [a.reference, i.reference]);
	return Cf(e, {
		activeTriggerProps: o,
		inactiveTriggerProps: o,
		popupProps: i.floating ?? us
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/provider/TooltipProviderContext.mjs
J();
var k1 = /*#__PURE__*/ ue(void 0);
function A1() {
	return Pe(k1);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/trigger/TooltipTrigger.mjs
J();
var j1 = "data-base-ui-tooltip-trigger";
function M1(e) {
	let t = _c(e);
	return _s(t) ? t : null;
}
var N1 = Qo(function(e, t) {
	let { render: n, className: r, style: i, handle: a, payload: o, disabled: s, delay: c, closeOnClick: l = !0, closeDelay: u, id: d, ...f } = e, p = S1(!0), m = Ff(a) ?? p;
	if (!m) throw Error(Bo(82));
	let h = wm(d), g = m.useState("isTriggerActive", h), _ = m.useState("isOpenedByTrigger", h), v = m.useState("floatingRootContext"), y = G(null), b = u ?? 0, { registerTrigger: x, isMountedByThisTrigger: S } = bf(h, y, m, {
		payload: o,
		closeOnClick: l,
		closeDelay: b
	}), C = A1(), { activeIdRef: w, delayRef: T, isInstantPhase: E, hasProvider: D } = Ol(v, { open: _ }), O = Uf(v);
	m.useSyncedValue("isInstantPhase", E);
	let k = m.useState("disabled"), A = s ?? k, j = Lo(A), M = m.useState("trackCursorAxis"), N = m.useState("disableHoverablePopup"), P = G(!1), F = Js(), I = G(void 0);
	function ee() {
		return D && w.current != null ? 0 : c ?? C ?? 600;
	}
	function L(e) {
		let t = y.current;
		if (!t || !e) return !1;
		let n = gc(e, `[${j1}]`);
		return n !== null && n !== t && Q(t, n);
	}
	function te(e) {
		let t = L(e);
		return P.current = t, t && (O.openChangeTimeout.clear(), O.restTimeout.clear(), O.restTimeoutPending = !1, F.clear()), t;
	}
	let R = Kf(v, {
		enabled: !A,
		mouseOnly: !0,
		move: !1,
		handleClose: !N && M !== "both" ? cp() : null,
		restMs: ee,
		delay() {
			return u == null && D ? { close: $c(T.current, "close") } : { close: b };
		},
		triggerElementRef: y,
		isActiveTrigger: g,
		isClosing: () => m.select("transitionStatus") === "ending",
		shouldOpen() {
			return !P.current;
		}
	}), ne = Rf(v, { enabled: !A }).reference, z = (e) => {
		let t = P.current, n = M1(e), r = te(n), i = y.current, a = i && n && Q(i, n);
		if (r && m.select("open") && m.select("lastOpenChangeReason") === "trigger-hover") m.setOpen(!1, $(ol, e));
		else if (t && !r && a && !j.current && !m.select("open") && i && pc(I.current)) {
			let t = () => {
				P.current || j.current || m.select("open") || m.setOpen(!0, $(ol, e, i));
			}, n = ee();
			n === 0 ? (F.clear(), t()) : F.start(n, t);
		}
	}, re = m.useState("appliedTriggerProps", S || M !== "none");
	return vd("button", e, {
		state: { open: _ },
		ref: [
			t,
			x,
			y
		],
		props: [
			R,
			ne,
			re,
			{
				onMouseOver(e) {
					z(e.nativeEvent);
				},
				onFocus(e) {
					L(M1(e.nativeEvent)) && e.preventBaseUIHandler();
				},
				onMouseLeave() {
					P.current = !1, F.clear(), I.current = void 0;
				},
				onPointerEnter(e) {
					I.current = e.pointerType;
				},
				onPointerDown(e) {
					I.current = e.pointerType, m.set("closeOnClick", l), l && !m.select("open") && m.cancelPendingOpen(e.nativeEvent);
				},
				onClick(e) {
					l && !m.select("open") && m.cancelPendingOpen(e.nativeEvent);
				},
				id: h,
				[Uc]: A ? "" : void 0,
				[j1]: A ? void 0 : ""
			},
			f
		],
		stateAttributesMapping: zc
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/portal/TooltipPortalContext.mjs
J();
var P1 = /*#__PURE__*/ ue(void 0);
function F1() {
	let e = Pe(P1);
	if (e === void 0) throw Error(Bo(70));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/FloatingPortalLite.mjs
J();
var I1 = /*#__PURE__*/ lt(function(e, t) {
	let { children: n, container: r, className: i, render: a, style: o, ...s } = e, { node: c, subtree: l } = Md({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: s
	});
	return !l && !c ? null : /*#__PURE__*/ Y(O, { children: [l, c && /*#__PURE__*/ ht(n, c)] });
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/portal/TooltipPortal.mjs
J();
var L1 = /*#__PURE__*/ lt(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return S1().useState("mounted") || n ? /*#__PURE__*/ Y(P1.Provider, {
		value: n,
		children: /*#__PURE__*/ Y(I1, {
			ref: t,
			...r
		})
	}) : null;
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/positioner/TooltipPositionerContext.mjs
J();
var R1 = /*#__PURE__*/ ue(void 0);
function z1() {
	let e = Pe(R1);
	if (e === void 0) throw Error(Bo(71));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/positioner/TooltipPositioner.mjs
J();
var B1 = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a = "absolute", side: o = "top", align: s = "center", sideOffset: c = 0, alignOffset: l = 0, collisionBoundary: u = "clipping-ancestors", collisionPadding: d = 5, arrowPadding: f = 5, sticky: p = !1, disableAnchorTracking: m = !1, collisionAvoidance: h = Dd, style: g, ..._ } = e, v = S1(), y = F1(), b = v.useState("open"), x = v.useState("mounted"), S = v.useState("trackCursorAxis"), C = v.useState("disableHoverablePopup"), w = v.useState("floatingRootContext"), T = v.useState("instantType"), E = v.useState("transitionStatus"), D = tg({
		anchor: i,
		positionMethod: a,
		floatingRootContext: w,
		mounted: x,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		arrowPadding: f,
		disableAnchorTracking: m,
		keepMounted: y,
		collisionAvoidance: h,
		adaptiveOrigin: v.useState("adaptiveOrigin")
	}), O = ug(e, K(() => ({
		open: b,
		side: D.side,
		align: D.align,
		anchorHidden: D.anchorHidden,
		instant: S === "none" ? T : "tracking-cursor"
	}), [
		b,
		D.side,
		D.align,
		D.anchorHidden,
		S,
		T
	]), {
		styles: D.positionerStyles,
		transitionStatus: E,
		props: _,
		refs: [t, v.useStateSetter("positionerElement")],
		hidden: !x,
		inert: !b || S === "both" || C
	});
	return /*#__PURE__*/ Y(R1.Provider, {
		value: D,
		children: O
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/popup/TooltipPopup.mjs
J();
var V1 = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = S1(), { side: s, align: c } = z1(), l = o.useState("open"), u = o.useState("instantType"), d = o.useState("transitionStatus"), f = o.useState("popupProps"), p = o.useState("floatingRootContext"), m = o.useState("disabled"), h = o.useState("closeDelay");
	lf({
		open: l,
		ref: o.context.popupRef,
		onComplete() {
			l && o.context.onOpenChangeComplete?.(!0);
		}
	}), Wf(p, {
		enabled: !m,
		closeDelay: h
	});
	let g = o.useStateSetter("popupElement");
	return vd("div", e, {
		state: {
			open: l,
			side: s,
			align: c,
			instant: u,
			transitionStatus: d
		},
		ref: [
			t,
			o.context.popupRef,
			g
		],
		props: [
			df,
			f,
			lg(d),
			a
		],
		stateAttributesMapping: Hc
	});
});
// src/components/Tooltip.tsx
J();
var H1 = ({ children: e, content: t }) => /* @__PURE__ */ Y(D1, { children: [/* @__PURE__ */ Y(N1, { render: e }), /* @__PURE__ */ Y(L1, { children: /* @__PURE__ */ Y(B1, {
	className: "ha-vacuum-scheduler-ui-tooltip-positioner",
	sideOffset: 6,
	children: /* @__PURE__ */ Y(V1, {
		className: "ha-vacuum-scheduler-ui-tooltip",
		children: t
	})
}) })] });
J(), at();
var U1 = Dn, W1 = (e) => {
	let t = fn(), { disabled: n, onChange: r, value: i } = e;
	return /* @__PURE__ */ Y(s_, {
		className: "ha-vacuum-scheduler-strategy-field",
		disabled: n,
		label: t("Execution"),
		options: U1.map((e) => ({
			...e,
			label: t(e.label)
		})),
		value: i,
		onChange: r
	});
}, G1 = ({ showHeading: e = !0 }) => {
	let t = fn(), { actions: n } = Jn(), r = Yn((e) => e.loading), i = Yn((e) => e.schedulerState?.mop_after_vacuum_strategy ?? "per_room"), a = q((e) => {
		n.updateMopAfterVacuumStrategy(e);
	}, [n]);
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "mop-strategy-section",
		children: [e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-section-head",
			children: /* @__PURE__ */ Y("h3", { children: t("Preferences") })
		}) : null, /* @__PURE__ */ Y(W1, {
			disabled: r,
			value: i,
			onChange: a
		})]
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/root/useCollapsibleRoot.mjs
J();
function K1(e) {
	let { open: t, defaultOpen: n = !1, onOpenChange: r, disabled: i } = e, [a, o] = jo({
		controlled: t,
		default: n,
		name: "Collapsible",
		state: "open"
	}), { mounted: s, setMounted: c, transitionStatus: l } = rf(a, !0, !0), u = wm(), [d, f] = U(), p = d === null ? void 0 : d ?? u, m = Z((e) => {
		let t = !a, n = $(al, e.nativeEvent);
		r(t, n), n.isCanceled || o(t);
	});
	return K(() => ({
		defaultPanelId: u,
		disabled: i,
		handleTrigger: m,
		mounted: s,
		open: a,
		panelId: p,
		setMounted: c,
		setOpen: o,
		setPanelIdState: f,
		transitionStatus: l
	}), [
		u,
		i,
		m,
		s,
		a,
		p,
		c,
		o,
		f,
		l
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/root/CollapsibleRootContext.mjs
J();
var q1 = /*#__PURE__*/ ue(void 0);
function J1() {
	let e = Pe(q1);
	if (e === void 0) throw Error(Bo(15));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelDataAttributes.mjs
var Y1 = "data-open", X1 = "data-closed", Z1 = wc, Q1 = "data-panel-open", $1 = { [Y1]: "" }, e0 = { [X1]: "" }, t0 = { open(e) {
	return e ? { [Q1]: "" } : null;
} }, n0 = {
	open(e) {
		return e ? $1 : e0;
	},
	...Oc
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/root/CollapsibleRoot.mjs
J();
var r0 = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, defaultOpen: i = !1, disabled: a = !1, onOpenChange: o, open: s, style: c, ...l } = e, u = Z(o), d = K1({
		open: s,
		defaultOpen: i,
		onOpenChange: u,
		disabled: a
	}), f = K(() => ({
		open: d.open,
		disabled: d.disabled,
		transitionStatus: d.transitionStatus
	}), [
		d.open,
		d.disabled,
		d.transitionStatus
	]), p = K(() => ({
		...d,
		onOpenChange: u,
		state: f
	}), [
		d,
		u,
		f
	]), m = vd("div", e, {
		state: f,
		ref: t,
		props: l,
		stateAttributesMapping: n0
	});
	return /*#__PURE__*/ Y(q1.Provider, {
		value: p,
		children: m
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/trigger/CollapsibleTrigger.mjs
J();
var i0 = {
	...t0,
	...Oc
}, a0 = /*#__PURE__*/ lt(function(e, t) {
	let { panelId: n, open: r, handleTrigger: i, state: a, disabled: o } = J1(), { className: s, disabled: c = o, render: l, nativeButton: u = !0, style: d, ...f } = e, { getButtonProps: p, buttonRef: m } = yh({
		disabled: c,
		native: u
	});
	return vd("button", e, {
		state: a,
		ref: [t, m],
		props: [
			{
				"aria-controls": r ? n : void 0,
				"aria-expanded": r,
				onClick: i
			},
			f,
			p
		],
		stateAttributesMapping: i0
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/panel/useCollapsiblePanel.mjs
J();
var o0 = {
	height: void 0,
	width: void 0
};
function s0(e) {
	let { externalRef: t, hiddenUntilFound: n, id: r, keepMounted: i, mounted: a, onOpenChange: o, open: s, setMounted: c, setOpen: l, transitionStatus: u } = e, d = G(null), f = G(null), [p, m] = U(o0), h = G(o0), g = G(!1), _ = G(s), v = G(!1), [y, b] = U(!1), x = G(null), S = So(t, d), C = Lo(s), w = cf(d), T = !s && !a, E = y ? "idle" : u, D = s && (_.current || v.current), O = !s && a && f.current === "css-animation" && p.height === void 0 && p.width === void 0 ? h.current : p, k = n && T && f.current !== "css-animation", A = Z((e, t = !0) => {
		t && (h.current = e), m(e);
	}), j = Z(() => {
		x.current?.(), x.current = null;
	}), M = Z((e) => {
		j(), x.current = () => {
			x.current = null, e();
		};
	}), N = Z(() => {
		s && a && f.current === "css-animation" && (v.current = !0);
	});
	X(() => {
		y && u !== "starting" && b(!1);
	}, [y, u]), W(() => () => {
		N(), j();
	}, [N, j]), X(() => {
		s || (_.current = !1, v.current = !1);
		let e = d.current;
		if (!e) return;
		!s && x.current && j();
		let t = l0(e, D);
		if (f.current = t, s && u === "idle" && _.current && t === "css-animation") {
			h.current = c0(e);
			return;
		}
		if (s && u === "starting") {
			let n = g.current;
			if (g.current = !1, t === "none") {
				A(c0(e)), b(!0);
				return;
			}
			if (t === "css-transition") {
				let t = f0(e);
				if (A(c0(e)), !n) return t;
				let r = d0(e, "transition-duration", "0s");
				return M(r), b(!0), t;
			}
			A(c0(e));
			let r = d0(e, "animation-name", "none");
			if (!n) {
				r();
				return;
			}
			let i = d0(e, "animation-duration", "0s");
			r(), M(i), b(!0);
			return;
		}
		if (!s && a && (u === "idle" || u === "starting")) {
			if (t === "none") {
				A(o0, !1), c(!1);
				return;
			}
			A(c0(e));
			return;
		}
		if (u !== "ending") return;
		if (t === "none") {
			c(!1);
			return;
		}
		let n = c0(e);
		n.height > 0 || n.width > 0 ? (A(n), t === "css-animation" && d0(e, "animation-name", "none")()) : c(!1);
	}, [
		a,
		s,
		j,
		A,
		c,
		M,
		D,
		u
	]), lf({
		enabled: s && a && E === "idle",
		open: !0,
		ref: d,
		onComplete() {
			s && A(o0, !1);
		}
	}), W(() => {
		if (s || !a || E !== "ending") return;
		if (!d.current) {
			c(!1), A(o0, !1);
			return;
		}
		let e = new AbortController(), t = -1;
		function n() {
			C.current || (c(!1), A(o0, !1));
		}
		return t = Ws.request(() => {
			w(n, e.signal);
		}), () => {
			Ws.cancel(t), e.abort();
		};
	}, [
		C,
		a,
		s,
		E,
		w,
		A,
		c
	]), X(() => {
		let e = d.current;
		e && n && T && e.setAttribute("hidden", "until-found");
	}, [T, n]), W(function() {
		let e = d.current;
		if (!e) return;
		let t = qs.create(), n = -1, r = (r, i) => {
			t.start(0, () => {
				C.current || (n = Ws.request(() => {
					C.current || (r && (g.current = !1), i && e.setAttribute(Z1, ""), e.setAttribute("hidden", "until-found"));
				}));
			});
		}, i = zs(e, "beforematch", (t) => {
			let n = $(il, t);
			if (o(!0, n), n.isCanceled) {
				r(!1, !1);
				return;
			}
			g.current = !0;
			let i = e.hasAttribute(Z1);
			e.removeAttribute(Z1), l(!0), r(!0, i);
		});
		return () => {
			t.clear(), Ws.cancel(n), i();
		};
	}, [
		C,
		o,
		l
	]);
	let P = i || n || a || s;
	return {
		height: O.height,
		props: {
			...k ? { [Z1]: "" } : void 0,
			hidden: T,
			id: r
		},
		ref: S,
		shouldPreventOpenAnimation: D,
		shouldRender: P,
		transitionStatus: E,
		width: O.width
	};
}
function c0(e) {
	return {
		height: e.scrollHeight,
		width: e.scrollWidth
	};
}
function l0(e, t) {
	let n = ms(e).getComputedStyle(e), r = (n.animationName.split(",").map((e) => e.trim()).some((e) => e !== "" && e !== "none") || t) && u0(n.animationDuration), i = u0(n.transitionDuration);
	return r && i || i ? "css-transition" : r ? "css-animation" : "none";
}
function u0(e) {
	return e.split(",").map((e) => e.trim()).some((e) => e !== "" && Number.parseFloat(e) > 0);
}
function d0(e, t, n) {
	let r = e.style.getPropertyValue(t), i = e.style.getPropertyPriority(t);
	return e.style.setProperty(t, n), () => {
		r === "" ? e.style.removeProperty(t) : e.style.setProperty(t, r, i);
	};
}
function f0(e) {
	let t = {
		"justify-content": e.style.justifyContent,
		"align-items": e.style.alignItems,
		"align-content": e.style.alignContent,
		"justify-items": e.style.justifyItems
	};
	Object.keys(t).forEach((t) => {
		e.style.setProperty(t, "initial", "important");
	});
	function n() {
		Object.entries(t).forEach(([t, n]) => {
			n === "" ? e.style.removeProperty(t) : e.style.setProperty(t, n);
		});
	}
	let r = Ws.request(n);
	return () => {
		Ws.cancel(r), n();
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanelCssVars.mjs
var p0 = "--collapsible-panel-height", m0 = "--collapsible-panel-width";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/collapsible/panel/CollapsiblePanel.mjs
J();
var h0 = /*#__PURE__*/ lt(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, render: a, id: o, style: s, ...c } = e, { defaultPanelId: l, mounted: u, onOpenChange: d, open: f, setMounted: p, setPanelIdState: m, setOpen: h, state: g, transitionStatus: _ } = J1(), v = r ?? !1, y = i ?? !1, b = o || void 0, x = b ?? l;
	X(() => (m((e) => b ?? (e === null ? void 0 : e)), () => {
		m((e) => e === b ? null : e);
	}), [b, m]);
	let { height: S, props: C, ref: w, shouldPreventOpenAnimation: T, shouldRender: E, transitionStatus: D, width: O } = s0({
		externalRef: t,
		hiddenUntilFound: v,
		id: x,
		keepMounted: y,
		mounted: u,
		onOpenChange: d,
		open: f,
		setMounted: p,
		setOpen: h,
		transitionStatus: _
	}), k = {
		...g,
		transitionStatus: D
	}, A = rd(s, k), j = vd("div", {
		...e,
		style: void 0
	}, {
		state: k,
		ref: w,
		props: [
			C,
			{ style: {
				[p0]: S === void 0 ? "auto" : `${S}px`,
				[m0]: O === void 0 ? "auto" : `${O}px`
			} },
			c,
			A ? { style: A } : void 0,
			T ? { style: { animationName: "none" } } : void 0
		],
		stateAttributesMapping: n0
	});
	return E ? j : null;
}), g0 = /* @__PURE__ */ o({
	Panel: () => h0,
	Root: () => r0,
	Trigger: () => a0
});
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/stringifyLocale.mjs
function _0(e) {
	return Array.isArray(e) ? e.map((e) => _0(e)).join(",") : e == null ? "" : String(e);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/formatNumber.mjs
var v0 = /* @__PURE__ */ new Map();
function y0(e, t) {
	let n = JSON.stringify({
		locale: _0(e),
		options: t
	}), r = v0.get(n);
	if (r) return r;
	let i = new Intl.NumberFormat(e, t);
	return v0.set(n, i), i;
}
function b0(e, t, n) {
	return e == null ? "" : y0(t, n).format(e);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/root/NumberFieldRootContext.mjs
J();
var x0 = /*#__PURE__*/ ue(void 0);
function S0() {
	let e = Pe(x0);
	if (e === void 0) throw Error(Bo(43));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/utils/stateAttributesMapping.mjs
var C0 = {
	inputValue: () => null,
	value: () => null,
	...bm
}, w0 = "零〇一二三四五六七八九", T0 = /[٠-٩۰-۹０-９]/g, E0 = /[零〇一二三四五六七八九]/g, D0 = [
	"%",
	"٪",
	"％",
	"﹪"
], O0 = ["‰", "؉"], k0 = /[%٪％﹪]/, A0 = /[‰؉]/, j0 = /[%٪％﹪]/g, M0 = /[‰؉]/g, N0 = /[٠-٩۰-۹]/, P0 = /[零〇一二三四五六七八九]/, F0 = /[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;
function I0(e) {
	return F0.test(e);
}
var L0 = [
	".",
	",",
	"．",
	"，",
	"٫",
	"٬"
], R0 = /\p{Zs}/u, z0 = /\p{Cf}/u, B0 = /\p{Cf}/gu, V0 = [
	"+",
	"＋",
	"﹢"
], H0 = [
	"-",
	"−",
	"－",
	"‒",
	"–",
	"—",
	"﹣"
], U0 = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function W0(e, t) {
	let [n, r = "0"] = String(e).split("e");
	return Number(`${n}e${Number(r) + t}`);
}
var G0 = /[-−－‒–—﹣]/gu, K0 = /[+＋﹢]/gu, q0 = /[-−－‒–—﹣]/, J0 = /[+＋﹢]/, Y0 = 11111.1;
function X0(e, t) {
	return y0(e, t).formatToParts(Y0);
}
function Z0(e, t) {
	let n = X0(e, t), r = {};
	n.forEach((e) => {
		r[e.type] = e.value;
	});
	let i = ".";
	return y0(e).formatToParts(.1).forEach((e) => {
		e.type === "decimal" && (i = e.value);
	}), {
		...r,
		decimal: i
	};
}
function Q0(e, t, n) {
	let r = e.replace(B0, "").trim();
	r = r.replace(G0, "-").replace(K0, "+");
	let i = !1, a = (e, t) => (t === "-" && (i = !0), "");
	r = r.replace(/([+-])\s*$/, a).replace(/^\s*([+-])/, a);
	let o = t;
	o === void 0 && (N0.test(r) ? o = "ar" : P0.test(r) && (o = "zh"));
	let { group: s, decimal: c, currency: l, exponentSeparator: u } = Z0(o, n), d = y0(o, n).formatToParts(1).filter((e) => e.type === "unit").map((e) => U0(e.value)), f = d.length ? new RegExp(d.join("|"), "g") : null, p = null;
	s && (p = /\p{Zs}/u.test(s) ? /\p{Zs}/gu : s === "'" || s === "’" ? /['’]/g : new RegExp(U0(s), "g"));
	let m = [
		[p, ""],
		[new RegExp(U0(c), "g"), "."],
		[/[．٫]/g, "."],
		[/[，٬]/g, ""],
		[l ? new RegExp(U0(l), "g") : null, ""],
		[f, ""],
		[j0, ""],
		[M0, ""],
		[u ? new RegExp(U0(u), "g") : null, "e"],
		[T0, (e) => String(e.charCodeAt(0) % 16)],
		[E0, (e) => String(Math.max(w0.indexOf(e) - 1, 0))]
	].reduce((e, [t, n]) => t ? e.replace(t, n) : e, r), h = m.lastIndexOf(".");
	if (h !== -1 && (m = `${m.slice(0, h).replace(/\./g, "")}.${m.slice(h + 1).replace(/\./g, "")}`), /^[-+]?Infinity$/i.test(r) || r.includes("∞")) return null;
	let g = (i ? "-" : "") + m, _ = parseFloat(g), v = n?.style, y = v === "unit" && n?.unit === "percent", b = k0.test(e) || v === "percent";
	return A0.test(e) ? _ = W0(_, -3) : !y && b && (_ = W0(_, -2)), Number.isFinite(_) ? _ : null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/utils/validate.mjs
var $0 = 1e-10, ev = 1e-10;
function tv(e) {
	return e?.maximumFractionDigits != null || e?.minimumFractionDigits != null || e?.maximumSignificantDigits != null || e?.minimumSignificantDigits != null || e?.roundingIncrement != null || e?.roundingMode != null || e?.roundingPriority != null;
}
function nv(e, t) {
	if (!Number.isFinite(e)) return e;
	if (!tv(t)) {
		let t = parseFloat(e.toPrecision(15));
		return Math.abs(t - e) <= Math.min(2 ** -52 * Math.max(1, Math.abs(e)), ev) ? t : e;
	}
	let n = y0("en-US", {
		...t,
		signDisplay: "auto",
		currencySign: "standard",
		notation: t.notation === "compact" ? "standard" : t.notation,
		useGrouping: !1
	}), r = n.format(e), i = Q0(r, "en-US", t);
	return i === null ? e : n.format(i) === r ? i : e;
}
function rv(e, t, n, r) {
	let i = Math.abs(n), a = Math.sign(n), o = i * $0 * a, s = e - t + o;
	return r ? t + Math.round(s / n) * n : t + (a > 0 ? Math.floor(s / i) : Math.ceil(s / i)) * i;
}
function iv(e, t, n, r, i, a, o, s, c) {
	if (e === null) return e;
	let l = e;
	if (t != null && o && t !== 0 && (l = rv(l, s || n === -(2 ** 53 - 1) ? i : n, t, s)), c && (l = eh(l, n, r)), t == null && !tv(a)) return l;
	let u = nv(l, a);
	return c ? eh(u, n, r) : u;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/root/NumberFieldRoot.mjs
J();
var av = /*#__PURE__*/ lt(function(e, t) {
	let { id: n, min: r, max: i, smallStep: a = .1, step: o = 1, largeStep: s = 10, required: c = !1, disabled: l = !1, readOnly: u = !1, form: d, name: f, defaultValue: p = null, value: m, onValueChange: h, onValueCommitted: g, allowWheelScrub: _ = !1, snapOnStep: v = !1, allowOutOfRange: y = !1, format: b, locale: x, render: S, className: C, inputRef: w, style: T, ...E } = e, { setDirty: D, validityData: O, disabled: k, setFilled: A, name: j, state: M, validation: N } = Sm(), { clearErrors: P } = Ym(), F = k || l, I = j ?? f, ee = o === "any" ? 1 : o, [L, te] = U(!1), R = r ?? -(2 ** 53 - 1), ne = i ?? 2 ** 53 - 1, z = r ?? 0, re = b?.style, ie = G(null), ae = So(w, N.inputRef), B = Dm({ id: n }), [oe, se] = jo({
		controlled: m,
		default: p,
		name: "NumberField",
		state: "value"
	}), ce = Lo(oe);
	X(() => {
		A(oe !== null);
	}, [A, oe]);
	let le = Bs(), ue = Lo(b), de = G(!1), fe = Z((e, t) => {
		de.current = !1, g?.(e, t);
	}), V = G(!0), pe = G(null), [me, H] = U(() => b0(oe, x, b)), [he, ge] = U("numeric"), _e = Z(() => {
		let e = X0(x, b), t = new Set(L0), n = (e) => e.forEach((e) => t.add(e)), r = e.find((e) => e.type === "decimal")?.value ?? Z0(x, b).decimal;
		t.add(r), e.forEach((e) => {
			e.type !== "integer" && e.type !== "fraction" && e.type !== "exponentInteger" && e.type !== "compact" && (n(Array.from(e.value)), R0.test(e.value) && t.add(" "));
		});
		let i = re === "percent" || re === "unit" && b?.unit === "percent", a = re === "percent" || re === "unit" && b?.unit === "permille";
		return i && n(D0), a && n(O0), n(V0), (R < 0 || y) && n(H0), t;
	}), ve = Z((e) => e?.altKey ? a : e?.shiftKey ? s : ee), ye = Z((e, t) => {
		let n = t.event, r = t.direction, i = t.reason.startsWith("input-") || t.reason === "none", a = !y || !i, o = iv(e, r ? ve(n) * r : void 0, R, ne, z, ue.current, v, n?.altKey ?? !1, a), s = o !== oe || i && (e !== oe || V.current === !1);
		if (s) {
			if (h?.(o, t), t.isCanceled) return !1;
			se(o), D(o !== O.initialValue), de.current = !0;
		}
		return pe.current = o, V.current && H(b0(o, x, b)), le(), s;
	}), be = Z((e, { direction: t, currentValue: n, event: r, reason: i }) => {
		let a = n ?? ce.current, o = r;
		return typeof a == "number" ? ye(a + e * t, $(i, o, void 0, { direction: t })) : ye(0, $(i, o));
	});
	X(function() {
		if (!V.current) return;
		let e = b0(oe, x, b);
		e !== me && H(e);
	}), X(function() {
		if (!tc) return;
		let e = "text";
		R >= 0 && (e = "decimal"), ge(e);
	}, [R]);
	let xe = Z(() => {
		let e = ie.current;
		if (!e) return;
		let t = e.value.length;
		e.setSelectionRange(t, t), e.focus();
	});
	W(function() {
		let e = ie.current;
		if (F || u || !_ || !e) return;
		function t(e) {
			if (e.ctrlKey || hc(Rs(ie.current)) !== ie.current) return;
			let t = Math.abs(e.deltaX) > Math.abs(e.deltaY), n = e.shiftKey && t ? e.deltaX : e.deltaY;
			if (n === 0 || !e.shiftKey && t) return;
			e.preventDefault(), V.current = !0;
			let r = ve(e);
			be(r, {
				direction: n > 0 ? -1 : 1,
				event: e,
				reason: "wheel"
			}) && fe(pe.current, rl(xl, e));
		}
		return zs(e, "wheel", t);
	}, [
		_,
		be,
		F,
		u,
		ve,
		fe,
		pe,
		ce
	]);
	let Se = K(() => ({
		...M,
		disabled: F,
		readOnly: u,
		required: c,
		value: oe,
		inputValue: me,
		scrubbing: L
	}), [
		M,
		F,
		u,
		c,
		oe,
		me,
		L
	]), Ce = K(() => ({
		inputRef: ie,
		focusInput: xe,
		minWithDefault: R,
		maxWithDefault: ne,
		id: B,
		setValue: ye,
		incrementValue: be,
		getStepAmount: ve,
		allowInputSyncRef: V,
		formatOptionsRef: ue,
		valueRef: ce,
		lastChangedValueRef: pe,
		hasPendingCommitRef: de,
		name: I,
		nameProp: f,
		inputMode: he,
		getAllowedNonNumericKeys: _e,
		min: r,
		max: i,
		setInputValue: H,
		locale: x,
		setIsScrubbing: te,
		state: Se,
		onValueCommitted: fe
	}), [
		ie,
		xe,
		R,
		ne,
		B,
		ye,
		be,
		ve,
		ue,
		ce,
		I,
		f,
		he,
		_e,
		r,
		i,
		H,
		x,
		Se,
		fe
	]), we = vd("div", e, {
		ref: t,
		state: Se,
		props: E,
		stateAttributesMapping: C0
	});
	return /*#__PURE__*/ Y(x0.Provider, {
		value: Ce,
		children: [we, /*#__PURE__*/ Y("input", {
			...N.getValidationProps(F, {
				onFocus() {
					xe();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || F || u) return;
					let t = e.currentTarget.valueAsNumber, n = Number.isNaN(t) ? null : t, r = $(il, e.nativeEvent);
					ye(n, r), P(I), N.change(pe.current ?? n);
				}
			}),
			ref: ae,
			type: "number",
			form: d,
			name: I,
			value: oe ?? "",
			min: r,
			max: i,
			step: o,
			disabled: F,
			readOnly: u,
			required: c,
			"aria-hidden": !0,
			tabIndex: -1,
			style: I ? yo : vo,
			suppressHydrationWarning: !0
		})]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/group/NumberFieldGroup.mjs
J();
var ov = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { state: o } = S0();
	return vd("div", e, {
		ref: t,
		state: o,
		props: [{ role: "group" }, a],
		stateAttributesMapping: C0
	});
}), sv = 0, cv = class e extends qs {
	static create() {
		return new e();
	}
	start(e, t) {
		this.clear(), this.currentId = setInterval(() => {
			t();
		}, e);
	}
	clear = () => {
		this.currentId !== sv && (clearInterval(this.currentId), this.currentId = sv);
	};
};
function lv() {
	let e = xo(cv.create).current;
	return Vs(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/usePressAndHold.mjs
J();
var uv = 60, dv = 400, fv = 8, pv = 50, mv = 3;
function hv(e) {
	return e === "touch" || e === "pen";
}
function gv(e) {
	let { disabled: t, tick: n, onStop: r, tickDelay: i = uv, startDelay: a = dv, scrollDistance: o = fv, elementRef: s } = e, c = Js(), l = lv(), u = Js(), d = G(!1), f = G(0), p = G({
		x: 0,
		y: 0
	}), m = G(!1), h = G(!1), g = G(""), _ = G(cs), v = G(cs), y = Z(() => {
		u.clear(), c.clear(), l.clear(), _.current(), f.current = 0;
	});
	function b(e) {
		y();
		let t = s.current;
		if (!t) return;
		let o = ms(t);
		function u(e) {
			e.preventDefault();
		}
		_.current = zs(o, "contextmenu", u), v.current(), v.current = zs(o, "pointerup", (e) => {
			d.current = !1, y(), r?.(e);
		}, { once: !0 }), n(e) ? c.start(a, () => {
			l.start(i, () => {
				n(e) || y();
			});
		}) : y();
	}
	return W(() => () => {
		y(), v.current();
	}, [y]), W(() => {
		t && (d.current = !1, m.current = !1, g.current = "", y());
	}, [t, y]), {
		pointerHandlers: {
			onTouchStart() {
				m.current = !0;
			},
			onTouchEnd() {
				m.current = !1;
			},
			onPointerDown(e) {
				e.defaultPrevented || e.button || t || (g.current = e.pointerType, h.current = !1, d.current = !0, p.current = {
					x: e.clientX,
					y: e.clientY
				}, hv(e.pointerType) ? u.start(pv, () => {
					let t = f.current;
					f.current = 0, d.current && t < mv ? (b(e.nativeEvent), h.current = !0) : (h.current = !1, y());
				}) : (e.preventDefault(), b(e.nativeEvent)));
			},
			onPointerUp(e) {
				hv(e.pointerType) && (d.current = !1);
			},
			onPointerMove(e) {
				if (t || !hv(e.pointerType) || !d.current) return;
				f.current += 1;
				let { x: n, y: r } = p.current, i = n - e.clientX, a = r - e.clientY;
				i ** 2 + a ** 2 > o ** 2 && y();
			},
			onMouseEnter(e) {
				e.defaultPrevented || t || !d.current || m.current || hv(g.current) || b(e.nativeEvent);
			},
			onMouseLeave() {
				m.current || y();
			},
			onMouseUp() {
				m.current || y();
			}
		},
		shouldSkipClick: Z((e) => e.defaultPrevented ? !0 : hv(g.current) ? h.current : e.detail !== 0)
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/root/useNumberFieldStepperButton.mjs
var _v = {
	WebkitUserSelect: "none",
	userSelect: "none"
};
function vv(e, t, n) {
	let { render: r, className: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { allowInputSyncRef: l, formatOptionsRef: u, getStepAmount: d, id: f, incrementValue: p, inputRef: m, focusInput: h, maxWithDefault: g, minWithDefault: _, setValue: v, state: y, valueRef: b, locale: x, lastChangedValueRef: S, onValueCommitted: C } = S0(), { disabled: w, readOnly: T, value: E, inputValue: D } = y, O = a || w || E != null && (n ? E >= g : E <= _), k = n ? dl : fl;
	function A(e) {
		let t = !l.current;
		if (l.current = !0, !t) {
			S.current = b.current;
			return;
		}
		let n = Q0(D, x, u.current);
		if (n !== null) {
			let t = $(k, e);
			v(n, t), t.isCanceled || (b.current = n);
		}
	}
	let { pointerHandlers: j, shouldSkipClick: M } = gv({
		disabled: O || T,
		elementRef: m,
		tick(e) {
			let t = d(e);
			return p(t, {
				direction: n ? 1 : -1,
				event: e,
				reason: k
			});
		},
		onStop(e) {
			let t = S.current ?? b.current;
			C(t, rl(k, e));
		}
	}), N = {
		disabled: O,
		"aria-label": n ? "Increase" : "Decrease",
		"aria-controls": f,
		tabIndex: -1,
		style: _v,
		...j,
		onClick(e) {
			let t = O || T;
			if (e.defaultPrevented || t || M(e)) return;
			A(e.nativeEvent);
			let r = d(e), i = b.current;
			p(r, {
				direction: n ? 1 : -1,
				event: e.nativeEvent,
				reason: k
			});
			let a = S.current ?? b.current;
			a !== i && C(a, rl(k, e.nativeEvent));
		},
		onPointerDown(e) {
			e.defaultPrevented || T || e.button || O || (A(e.nativeEvent), S.current = null, hv(e.pointerType) || h(), j.onPointerDown(e));
		}
	}, { getButtonProps: P, buttonRef: F } = yh({
		disabled: O || T,
		native: o,
		focusableWhenDisabled: !0
	}), I = {
		...y,
		disabled: O
	};
	return vd("button", e, {
		ref: [t, F],
		state: I,
		props: [
			N,
			c,
			P
		],
		stateAttributesMapping: C0
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrement.mjs
J();
var yv = /*#__PURE__*/ lt(function(e, t) {
	return vv(e, t, !0);
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/decrement/NumberFieldDecrement.mjs
J();
var bv = /*#__PURE__*/ lt(function(e, t) {
	return vv(e, t, !1);
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/input/NumberFieldInput.mjs
J();
var xv = /* @__PURE__ */ new Set([
	"Backspace",
	"Delete",
	"ArrowLeft",
	"ArrowRight",
	"Tab",
	"Enter",
	"Escape"
]), Sv = /*#__PURE__*/ lt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { allowInputSyncRef: o, formatOptionsRef: s, getAllowedNonNumericKeys: c, getStepAmount: l, id: u, incrementValue: d, inputMode: f, max: p, min: m, name: h, nameProp: g, setValue: _, state: v, setInputValue: y, locale: b, inputRef: x, onValueCommitted: S, lastChangedValueRef: C, hasPendingCommitRef: w, valueRef: T } = S0(), { disabled: E, readOnly: D, required: O, value: k, inputValue: A } = v, { clearErrors: j } = Ym(), { validationMode: M, setTouched: N, invalid: P, shouldValidateOnChange: F, validation: I } = Sm(), { labelId: ee } = Em(), L = dh(E, x), te = G(!1), R = G(null);
	return Cm(x, u, k, void 0, !E, g), X(() => {
		if (R.current != null) {
			let e = R.current;
			R.current = null, x.current?.setSelectionRange(e, e);
		}
	}), Xm(k, () => {
		j(h), te.current && !F() ? te.current = !1 : I.change(k);
	}), vd("input", e, {
		ref: [t, x],
		state: v,
		props: [
			{
				id: u,
				required: O,
				disabled: E,
				readOnly: D,
				inputMode: f,
				value: A,
				type: "text",
				autoComplete: "off",
				autoCorrect: "off",
				spellCheck: "false",
				"aria-roledescription": "Number field",
				"aria-invalid": !E && P ? !0 : void 0,
				"aria-labelledby": ee,
				suppressHydrationWarning: !0,
				onFocus(e) {
					e.defaultPrevented || E || L(!0);
				},
				onBlur(e) {
					if (e.defaultPrevented || E || (N(!0), L(!1), D)) return;
					let t = !o.current, n = w.current;
					if (o.current = !0, A.trim() === "") {
						let r = $(ml, e.nativeEvent);
						if (_(null, r), r.isCanceled) return;
						M === "onBlur" && I.commit(null), (t || n || k !== null) && S(null, rl(ml, e.nativeEvent));
						return;
					}
					let r = s.current, i = Q0(A, b, r);
					if (i === null) return;
					let a = tv(r), c;
					c = !t && !a ? k : a ? nv(i, r) : i;
					let l = rl(hl, e.nativeEvent), u = k !== c, d = t || u || n, f = c;
					if (u) {
						let t = $(hl, e.nativeEvent);
						if (te.current = !0, _(c, t), t.isCanceled) {
							te.current = !1;
							return;
						}
						f = C.current, f === k && (te.current = !1);
					}
					M === "onBlur" && I.commit(f), d && S(f, l);
					let p = b0(f, b, r);
					A !== p && y(p);
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented) return;
					o.current = !1;
					let t = e.currentTarget.value;
					if (t.trim() === "") {
						y(t), _(null, $(ml, e.nativeEvent));
						return;
					}
					let n = c();
					if (!Array.from(t).every((e) => I0(e) || q0.test(e) || n.has(e) || z0.test(e))) return;
					let r = Q0(t, b, s.current);
					y(t), r !== null && _(r, $(pl, e.nativeEvent));
				},
				onKeyDown(e) {
					if (e.defaultPrevented || D || E) return;
					let t = e.nativeEvent, n = !o.current, r = c(), i = r.has(e.key), { decimal: a, currency: u, percentSign: f } = Z0(b, s.current), h = e.currentTarget.selectionStart, g = e.currentTarget.selectionEnd, v = h === 0 && g === A.length, y = (e) => h != null && g != null && e >= h && e < g;
					[[q0, G0], [J0, K0]].forEach(([t, n]) => {
						if (t.test(e.key) && Array.from(r).some((e) => t.test(e))) {
							let e = A.search(n), t = e !== -1 && y(e);
							i = !(q0.test(A) || J0.test(A)) || v || t;
						}
					}), [
						a,
						u,
						f
					].forEach((t) => {
						if (e.key === t) {
							let e = A.indexOf(t), n = y(e);
							i = e === -1 || v || n;
						}
					});
					let x = xv.has(e.key), w = e.key === "ArrowUp" || e.key === "ArrowDown";
					if (e.which === 229 || e.altKey && !w || e.ctrlKey || e.metaKey || i || I0(e.key) || x) return;
					let O = null;
					if (e.key === "Home" && m != null ? O = m : e.key === "End" && p != null && (O = p), e.key.length > 1 && !w && O === null) return;
					let k = n ? Q0(A, b, s.current) : null, j = l(e);
					e.preventDefault(), e.stopPropagation();
					let M = rl(bl, t), N = !1;
					(w || O !== null) && (o.current = !0), w ? (n || (C.current = T.current), N = d(j, {
						direction: e.key === "ArrowUp" ? 1 : -1,
						currentValue: k,
						event: t,
						reason: bl
					})) : O !== null && (N = _(O, $(bl, t))), N && S(C.current, M);
				},
				onPaste(e) {
					if (e.defaultPrevented || D || E) return;
					let t = "";
					try {
						t = e.clipboardData?.getData("text/plain") ?? "";
					} catch {
						return;
					}
					e.preventDefault();
					let n = e.currentTarget, r = n.selectionStart, i = n.selectionEnd, a = A.slice(0, r) + t + A.slice(i), c = Q0(a, b, s.current);
					c !== null && (o.current = !1, R.current = r + t.length, _(c, $(gl, e.nativeEvent)), y(a));
				}
			},
			a,
			(e) => I.getValidationProps(E, e)
		],
		stateAttributesMapping: C0
	});
});
J(), at();
var Cv = (e) => {
	let { ariaLabel: t, className: n, decrementLabel: r, disabled: i = !1, incrementLabel: a, max: o, min: s, onChange: c, step: l = 1, value: u } = e;
	return /* @__PURE__ */ Y(av, {
		className: "ha-vacuum-scheduler-number-stepper-root",
		disabled: i,
		max: o,
		min: s,
		step: l,
		value: u,
		onValueChange: q((e) => {
			e !== null && c(e);
		}, [c]),
		children: /* @__PURE__ */ Y(ov, {
			className: n,
			children: [
				/* @__PURE__ */ Y(H1, {
					content: r,
					children: /* @__PURE__ */ Y(bv, {
						"aria-label": r,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:minus" })
					})
				}),
				/* @__PURE__ */ Y(Sv, { "aria-label": t }),
				/* @__PURE__ */ Y(H1, {
					content: a,
					children: /* @__PURE__ */ Y(yv, {
						"aria-label": a,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
					})
				})
			]
		})
	});
}, wv = [{
	content: 1,
	title: "1 mop pass",
	value: "1"
}, {
	content: 2,
	title: "2 mop passes",
	value: "2"
}], Tv = {
	1: 1,
	2: 2
}, Ev = {
	1: "1",
	2: "2"
}, Dv = (e) => {
	let t = fn(), { room: n, loading: r = !1, onUpdateRoom: i, onUpdateRoomValue: a } = e, o = e.kind === "settings" || (e.expanded ?? !1), s = r || e.kind === "cleaning" && !n.enabled;
	return /* @__PURE__ */ Y(g0.Root, {
		open: o,
		render: /* @__PURE__ */ Y("article", { className: `${e.kind === "settings" ? "ha-vacuum-scheduler-room-settings" : ""} ${o ? "" : "ha-vacuum-scheduler-collapsed"} ${e.kind === "cleaning" && n.due ? "ha-vacuum-scheduler-due" : ""}` }),
		onOpenChange: e.kind === "cleaning" ? (t) => {
			e.kind === "cleaning" && t !== o && e.onToggleRoomExpanded(n.id);
		} : void 0,
		children: [
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-room-head",
				children: [/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-checkbox-row ha-vacuum-scheduler-room-title",
					children: [e.kind === "cleaning" ? /* @__PURE__ */ Y("input", {
						"aria-label": `${n.name} · ${t("selected")}`,
						checked: e.selected ?? !1,
						className: "ha-vacuum-scheduler-room-checkbox",
						type: "checkbox",
						onChange: (t) => {
							e.onToggleSelected(n.id, t.currentTarget.checked);
						}
					}) : null, /* @__PURE__ */ Y("span", { children: n.name })]
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-room-head-actions",
					children: [
						e.kind === "cleaning" ? /* @__PURE__ */ Y(O, { children: [/* @__PURE__ */ Y("button", {
							className: "ha-vacuum-scheduler-room-mini-action",
							disabled: r,
							title: t("Mark clean"),
							type: "button",
							onClick: () => {
								e.onMarkRoomClean(n);
							},
							children: t("Mark clean")
						}), /* @__PURE__ */ Y("button", {
							className: `ha-vacuum-scheduler-room-mini-action${e.skippedToday ? " ha-vacuum-scheduler-selected" : ""}`,
							disabled: r,
							title: e.skippedToday ? t("Undo skip today") : t("Skip today"),
							type: "button",
							onClick: () => {
								e.onSkipRoomToday(n);
							},
							children: e.skippedToday ? t("Skipped") : t("Skip today")
						})] }) : null,
						e.kind === "settings" ? /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-room-settings-meta",
							children: [/* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("small", { children: t("Next") }), /* @__PURE__ */ Y("strong", { children: t(Nn(n.next_clean)) })] }), /* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("small", { children: t("Last") }), /* @__PURE__ */ Y("strong", { children: t(Nn(n.last_cleaned)) })] })]
						}) : null,
						e.kind === "cleaning" ? /* @__PURE__ */ Y(g_, {
							ariaLabel: `${n.name} · ${t("automatic schedule")}`,
							checked: n.enabled,
							className: "ha-vacuum-scheduler-room-enabled-switch",
							onChange: (e) => {
								i(n, { enabled: e });
							}
						}) : null,
						e.kind === "cleaning" ? /* @__PURE__ */ Y(H1, {
							content: t(o ? "Collapse room" : "Expand room"),
							children: /* @__PURE__ */ Y(g0.Trigger, {
								"aria-label": t(o ? "Collapse room" : "Expand room"),
								className: "ha-vacuum-scheduler-room-expand",
								type: "button",
								children: /* @__PURE__ */ Y("ha-icon", { icon: o ? "mdi:chevron-up" : "mdi:chevron-down" })
							})
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ Y(g0.Panel, {
				className: `ha-vacuum-scheduler-room-controls${e.kind === "cleaning" && !n.enabled ? " ha-vacuum-scheduler-disabled" : ""}`,
				children: [
					e.kind === "settings" ? /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-room-schedule-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Automation")
						}), /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-room-schedule-control",
							children: [
								/* @__PURE__ */ Y(g_, {
									ariaLabel: `${n.name} · ${t("automatic schedule")}`,
									checked: n.enabled,
									className: "ha-vacuum-scheduler-room-enabled-switch",
									disabled: r,
									onChange: (e) => {
										i(n, { enabled: e });
									}
								}),
								/* @__PURE__ */ Y("span", {
									className: "ha-vacuum-scheduler-control-label",
									children: t("Every")
								}),
								/* @__PURE__ */ Y(Cv, {
									ariaLabel: `${n.name} · ${t("frequency days")}`,
									className: "ha-vacuum-scheduler-frequency-stepper",
									decrementLabel: t("Decrease days"),
									disabled: r,
									incrementLabel: t("Increase days"),
									min: 1,
									value: n.frequency_days,
									onChange: (e) => {
										i(n, { frequency_days: e });
									}
								}),
								/* @__PURE__ */ Y("span", {
									className: "ha-vacuum-scheduler-control-label",
									children: t("days")
								})
							]
						})]
					}) : /* @__PURE__ */ Y(O, { children: [/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-readonly-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Next")
						}), /* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-readonly-value",
							children: t(Nn(n.next_clean))
						})]
					}), /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-readonly-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Last")
						}), /* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-readonly-value",
							children: t(Nn(n.last_cleaned))
						})]
					})] }),
					e.kind === "cleaning" ? /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-frequency-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Every")
						}), /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-field-control ha-vacuum-scheduler-frequency-control",
							children: [/* @__PURE__ */ Y(Cv, {
								ariaLabel: `${n.name} · ${t("frequency days")}`,
								className: "ha-vacuum-scheduler-frequency-stepper",
								decrementLabel: t("Decrease days"),
								disabled: s,
								incrementLabel: t("Increase days"),
								min: 1,
								value: n.frequency_days,
								onChange: (e) => {
									i(n, { frequency_days: e });
								}
							}), /* @__PURE__ */ Y("span", {
								className: "ha-vacuum-scheduler-control-label",
								children: t("days")
							})]
						})]
					}) : null,
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-mode-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Mode")
						}), /* @__PURE__ */ Y(h1, {
							className: "ha-vacuum-scheduler-mode-segments",
							ariaLabel: `${n.name} · ${t("cleaning mode")}`,
							disabled: s,
							options: Cn.map((e) => ({
								content: /* @__PURE__ */ Y("ha-icon", { icon: e.icon }),
								title: t(e.label),
								value: e.value
							})),
							value: n.cleaning_mode,
							onChange: (e) => {
								Array.isArray(e) || a(n, "cleaning_mode", e);
							}
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Repeat")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: `${n.name} · ${t("repeat count")}`,
							disabled: s,
							options: wn.map((e) => ({
								content: e,
								title: `${t("Repeat")} ×${e}`,
								value: String(e)
							})),
							value: String(n.repeats),
							onChange: (e) => {
								a(n, "repeats", Number(e));
							}
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Suction")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: `${n.name} · ${t("suction level")}`,
							disabled: s,
							options: Tn.map((e) => ({
								content: /* @__PURE__ */ Y(O, { children: [/* @__PURE__ */ Y("ha-icon", { icon: e.icon }), /* @__PURE__ */ Y("span", { children: e.value })] }),
								title: t(e.label),
								value: String(e.value)
							})),
							value: String(n.suction_level),
							onChange: (e) => {
								a(n, "suction_level", Number(e));
							}
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Water")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: `${n.name} · ${t("water level")}`,
							disabled: s,
							options: En.map((e) => ({
								content: /* @__PURE__ */ Y(O, { children: [/* @__PURE__ */ Y("ha-icon", { icon: e.icon }), /* @__PURE__ */ Y("span", { children: e.value })] }),
								title: t(e.label),
								value: String(e.value)
							})),
							value: String(n.water_volume),
							onChange: (e) => {
								a(n, "water_volume", Number(e));
							}
						})]
					}),
					e.kind === "settings" ? /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: t("Mop passes")
						}), /* @__PURE__ */ Y(h1, {
							ariaLabel: `${n.name} · ${t("mop passes")}`,
							disabled: r || n.cleaning_mode === "vacuum",
							options: wv.map((e) => ({
								...e,
								title: e.title && t(e.title)
							})),
							value: Ev[n.mop_passes],
							onChange: (e) => {
								Array.isArray(e) || i(n, { mop_passes: Tv[e] });
							}
						})]
					}) : null,
					e.kind === "settings" && /* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						type: "button",
						disabled: r,
						onClick: e.onMarkRoomClean,
						children: t("Mark as cleaned manually")
					})
				]
			}),
			e.kind === "cleaning" && !o ? /* @__PURE__ */ Y("div", {
				className: `ha-vacuum-scheduler-room-summary${n.enabled ? "" : " ha-vacuum-scheduler-disabled"}`,
				children: [
					/* @__PURE__ */ Y("span", {
						title: t("Next clean"),
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-clock" }),
							/* @__PURE__ */ Y("strong", { children: t("Next") }),
							t(Nn(n.next_clean))
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: t("Frequency"),
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-sync" }),
							/* @__PURE__ */ Y("strong", { children: t("Every") }),
							n.frequency_days,
							"d"
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: jn(n.cleaning_mode).label,
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: jn(n.cleaning_mode).icon }),
							/* @__PURE__ */ Y("strong", { children: t("Mode") }),
							Mn(n.cleaning_mode)
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: t("Repeats"),
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:repeat" }),
							/* @__PURE__ */ Y("strong", { children: t("Repeat") }),
							n.repeats
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: t("Suction"),
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:fan" }),
							/* @__PURE__ */ Y("strong", { children: t("Suction") }),
							n.suction_level
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: t("Water"),
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:water" }),
							/* @__PURE__ */ Y("strong", { children: t("Water") }),
							n.water_volume
						]
					})
				]
			}) : null
		]
	});
};
// src/sections/ScheduleSection.tsx
at();
var Ov = ({ item: e, busy: t, onToggleDay: n, onToggleEnabled: r, onTimeChange: i, onRemove: a, onFocusSelect: o }) => {
	let s = fn(), { attributes: c, listeners: l, setActivatorNodeRef: u, setNodeRef: d, transform: f, transition: p } = lo({ id: e.id }), m = On(e), h = {
		transform: xr.Transform.toString(f),
		transition: p
	}, g = (t) => {
		if (!Array.isArray(t)) return;
		let r = Sn.map(([e]) => e).find((e) => m.includes(e) !== t.includes(e)) ?? null;
		r !== null && n(e.id, r);
	};
	return /* @__PURE__ */ Y("li", {
		ref: d,
		style: h,
		...c,
		className: "ha-vacuum-scheduler-schedule-item",
		"aria-label": `${s("Reorder schedule")} ${e.id}`,
		role: "listitem",
		children: [
			/* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-drag-handle",
				ref: u,
				...l,
				type: "button",
				"aria-label": s("Reorder schedule"),
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y(g_, {
				ariaLabel: s("Schedule enabled"),
				className: "ha-vacuum-scheduler-schedule-enabled",
				disabled: t,
				checked: e.enabled,
				onChange: (t) => r(e.id, t)
			}),
			/* @__PURE__ */ Y(h1, {
				ariaLabel: s("Schedule days"),
				className: "ha-vacuum-scheduler-schedule-days",
				disabled: t,
				multiple: !0,
				options: Sn.map(([e, t]) => ({
					content: s(t),
					value: e
				})),
				value: m,
				onChange: g
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-schedule-time",
				role: "group",
				"aria-label": s("Schedule time"),
				children: [
					/* @__PURE__ */ Y("input", {
						"aria-label": s("Schedule hour"),
						disabled: t,
						inputMode: "numeric",
						maxLength: 2,
						pattern: "[0-9]*",
						type: "text",
						value: An(e.time, "hour"),
						onFocus: o,
						onChange: (t) => i(e.id, "hour", t.currentTarget.value)
					}),
					/* @__PURE__ */ Y("span", { children: ":" }),
					/* @__PURE__ */ Y("input", {
						"aria-label": s("Schedule minute"),
						disabled: t,
						inputMode: "numeric",
						maxLength: 2,
						pattern: "[0-9]*",
						type: "text",
						value: An(e.time, "minute"),
						onFocus: o,
						onChange: (t) => i(e.id, "minute", t.currentTarget.value)
					})
				]
			}),
			/* @__PURE__ */ Y(H1, {
				content: s("Remove schedule"),
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-delete-btn",
					disabled: t,
					"aria-label": s("Remove schedule"),
					type: "button",
					onClick: () => a(e.id),
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:delete" })
				})
			})
		]
	});
}, kv = ({ showHeading: e = !0 }) => {
	let t = fn(), { actions: n } = Jn(), r = Yn((e) => e.schedulerState?.schedule ?? []), i = Yn((e) => e.loading), [a, o] = U(r);
	W(() => {
		o(r.map((e) => ({
			...e,
			days: [...e.days]
		})));
	}, [r]);
	let s = Lr(Ir(zi), Ir(Pi, { coordinateGetter: mo })), c = q((e) => {
		let { active: t, over: r } = e;
		r && t.id !== r.id && o((e) => {
			let i = e.findIndex((e) => e.id === t.id), a = e.findIndex((e) => e.id === r.id);
			if (i === -1 || a === -1 || i === a) return e;
			let o = [...e], [s] = o.splice(i, 1);
			return o.splice(a, 0, s), n.schedule.reorderSchedule(t.id, r.id), o;
		});
	}, [n]), l = q((e, t) => {
		n.schedule.toggleScheduleDay(e, t);
	}, [n]), u = q((e, t) => {
		n.schedule.updateScheduleEnabled(e, t);
	}, [n]), d = q((e, t, r) => {
		n.schedule.updateScheduleTimePart(e, t, r);
	}, [n]), f = q((e) => {
		n.schedule.removeSchedule(e);
	}, [n]), p = q((e) => {
		e.currentTarget.select();
	}, []);
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "schedule-section",
		children: [e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-section-head",
			children: [/* @__PURE__ */ Y("h3", { children: t("Schedule") }), /* @__PURE__ */ Y(H1, {
				content: t("Add schedule"),
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-add-btn",
					disabled: i,
					"aria-label": t("Add schedule"),
					type: "button",
					onClick: () => void n.schedule.addSchedule(),
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
				})
			})]
		}) : null, /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-schedule-list",
			children: a.length === 0 ? /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-plus" }), /* @__PURE__ */ Y("strong", { children: t("No schedule yet") })]
			}) : /* @__PURE__ */ Y(Fa, {
				sensors: s,
				collisionDetection: Gr,
				onDragEnd: c,
				children: /* @__PURE__ */ Y(to, {
					items: a.map((e) => e.id),
					strategy: Za,
					children: /* @__PURE__ */ Y("ul", {
						className: "ha-vacuum-scheduler-schedule-rows",
						role: "list",
						"aria-label": t("Schedule entries"),
						children: a.map((e) => /* @__PURE__ */ Y(Ov, {
							item: e,
							busy: i,
							onToggleDay: l,
							onToggleEnabled: u,
							onTimeChange: d,
							onRemove: f,
							onFocusSelect: p
						}, e.id))
					})
				})
			})
		})]
	});
};
// src/sections/CleaningPlanSettingsView.tsx
at();
var Av = ({ busy: e, position: t, room: n }) => {
	let r = fn(), { attributes: i, listeners: a, setActivatorNodeRef: o, setNodeRef: s, transform: c, transition: l } = lo({
		disabled: e,
		id: n.id
	});
	return /* @__PURE__ */ Y("div", {
		ref: s,
		"aria-label": `${n.name} · ${r("Room position")} ${t}`,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-settings-order-row",
		role: "listitem",
		style: {
			transform: xr.Transform.toString(c),
			transition: l
		},
		children: [/* @__PURE__ */ Y("button", {
			ref: o,
			"aria-label": `${r("Reorder")} ${n.name}`,
			className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
			disabled: e,
			type: "button",
			...i,
			...a,
			children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-timeline-copy",
			children: /* @__PURE__ */ Y("strong", { children: n.name })
		})]
	});
}, jv = ({ initialTab: e = "rooms", notice: t, onBack: n, onEditFavorite: r }) => {
	let i = fn(), { actions: a } = Jn(), o = Yn((e) => e.schedulerState), s = Yn((e) => e.loading), [c, l] = U(e), [u, d] = U(!1), f = Lr(Ir(zi, { activationConstraint: { distance: 6 } }), Ir(Pi, { coordinateGetter: mo })), p = o?.rooms ?? [], m = o?.room_order ?? [], h = K(() => E_(p, m), [m, p]), g = h.map((e) => e.id);
	return u ? /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(e1, {
				onBack: () => d(!1),
				title: i("Reorder rooms")
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [t, h.length === 0 ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-search" }), /* @__PURE__ */ Y("strong", { children: i("No rooms configured") })]
				}) : /* @__PURE__ */ Y(Fa, {
					collisionDetection: Gr,
					sensors: f,
					onDragEnd: (e) => {
						if (s || !e.over || e.active.id === e.over.id) return;
						let t = g.findIndex((t) => t === e.active.id), n = g.findIndex((t) => t === e.over?.id);
						t !== -1 && n !== -1 && a.updateRoomOrder(Wa(g, t, n));
					},
					children: /* @__PURE__ */ Y(to, {
						items: g,
						strategy: Za,
						children: /* @__PURE__ */ Y("div", {
							"aria-label": i("Room display order"),
							className: "ha-vacuum-scheduler-timeline-list",
							role: "list",
							children: h.map((e, t) => /* @__PURE__ */ Y(Av, {
								busy: s,
								position: t + 1,
								room: e
							}, e.id))
						})
					})
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions",
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					type: "button",
					onClick: () => d(!1),
					children: i("Done")
				})
			})
		]
	}) : /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [/* @__PURE__ */ Y(e1, {
			actions: c === "rooms" && h.length > 1 ? /* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-action-button",
				type: "button",
				onClick: () => d(!0),
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:sort" }), i("Reorder")]
			}) : c === "schedule" ? /* @__PURE__ */ Y(H1, {
				content: i("Add schedule"),
				children: /* @__PURE__ */ Y("button", {
					"aria-label": i("Add schedule"),
					className: "ha-vacuum-scheduler-add-btn",
					disabled: s,
					type: "button",
					onClick: () => void a.schedule.addSchedule(),
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
				})
			}) : void 0,
			onBack: n,
			title: i("Settings")
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-view-scroll",
			children: [
				t,
				/* @__PURE__ */ Y(h1, {
					ariaLabel: i("Scheduler settings"),
					className: "ha-vacuum-scheduler-settings-tabs",
					options: [
						{
							content: i("Rooms"),
							value: "rooms"
						},
						{
							content: i("Schedule"),
							value: "schedule"
						},
						{
							content: i("Preferences"),
							value: "preferences"
						}
					],
					value: c,
					onChange: (e) => {
						Array.isArray(e) || l(e);
					}
				}),
				c === "rooms" ? /* @__PURE__ */ Y("section", {
					className: "ha-vacuum-scheduler-settings-rooms",
					"data-layout-id": "rooms-section",
					children: /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-rooms",
						children: h.length === 0 ? /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
							children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-search" }), /* @__PURE__ */ Y("strong", { children: i("No rooms configured") })]
						}) : h.map((e) => /* @__PURE__ */ Y(Dv, {
							kind: "settings",
							onMarkRoomClean: () => void a.markRoomClean(e),
							loading: s,
							room: e,
							onUpdateRoom: (e, t) => void a.updateRoom(e, t),
							onUpdateRoomValue: (e, t, n) => void a.updateRoomValue(e, t, n)
						}, e.id))
					})
				}) : c === "schedule" ? /* @__PURE__ */ Y(kv, { showHeading: !1 }) : /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-settings-preferences",
					children: [
						/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-preference-row",
							children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("strong", { children: i("Automation") }), /* @__PURE__ */ Y("span", { children: i("Run enabled schedules automatically") })] }), /* @__PURE__ */ Y(g_, {
								ariaLabel: i("Automatic cleaning"),
								checked: o?.enabled ?? !1,
								disabled: s,
								onChange: (e) => void a.updateGlobal({ enabled: e })
							})]
						}),
						/* @__PURE__ */ Y(G1, { showHeading: !1 }),
						o?.favorites?.map((e) => /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-preference-row",
							children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("strong", { children: e.name }), /* @__PURE__ */ Y("span", { children: i("Shared favorite") })] }), /* @__PURE__ */ Y("button", {
								className: "ha-vacuum-scheduler-action-button",
								type: "button",
								disabled: s,
								"aria-label": i("Edit {name}", { name: e.name }),
								onClick: () => r(e),
								children: i("Edit")
							})]
						}, e.name))
					]
				})
			]
		})]
	});
}, Mv = {
	Battery: "mdi:battery",
	Dock: "mdi:ev-station",
	Fan: "mdi:fan",
	Flag: "mdi:flag",
	Mode: "mdi:robot-vacuum",
	"Mop pad": "mdi:water-check",
	State: "mdi:information-outline",
	Water: "mdi:water",
	Error: "mdi:alert-circle"
}, Nv = ({ showHeading: e = !0 }) => {
	let t = fn(), n = Rn(Yn((e) => e.schedulerState));
	return /* @__PURE__ */ Y("section", { children: [e ? /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-section-head",
		children: /* @__PURE__ */ Y("h3", { children: t("Vacuum status") })
	}) : null, /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-vacuum-status-grid",
		children: n.map(([e, n]) => /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-status-chip",
			children: [/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-status-chip-label",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: Mv[e] ?? "mdi:circle-small" }), /* @__PURE__ */ Y("strong", { children: t(e) })]
			}), /* @__PURE__ */ Y("span", { children: t(n) })]
		}, e))
	})] });
};
J(), at();
function Pv(e) {
	let t = e?.trim();
	return t && ![
		"unknown",
		"none",
		"no error"
	].includes(t.toLowerCase()) ? t : void 0;
}
function Fv(e) {
	switch (e.status) {
		case "waiting_for_charge": return "Waiting for full charge";
		case "paused":
		case "paused_at_home": return "Paused";
		case "pause_requested": return "Pausing";
		case "home_requested": return "Returning home";
		case "resume_requested": return "Resuming";
		case "cancel_requested": return "Cancelling";
		case "running": return e.current_step_id ? "Cleaning" : e.steps.some((e) => e.status === "pending") ? "Preparing next" : "Finishing";
	}
}
var Iv = ({ config: e }) => {
	let t = fn(), { actions: n } = Jn(), r = Yn((e) => e.config), i = Yn((e) => e.selectedSchedulerId), a = Yn((e) => e.schedulerState), o = Yn((e) => e.loading), s = Yn((e) => e.errorMessage), c = K(() => e === void 0 ? r : x(e), [e, r]), l = G(null), u = G(0), [d, f] = U({ kind: "main" }), [p, m] = U("custom"), [h, g] = U([]), _ = Pe(on), [v, y] = U("default"), [b, S] = U([]), [C, w] = U([]), [T, E] = U(!1), [D, k] = U(!1), [A, j] = U(!1), [M, N] = U(), P = a?.scheduler_id ?? i ?? c.selected_scheduler_id ?? "default";
	Me(() => {
		f({ kind: "main" }), m("custom"), E(!1), g([]), w([]), k(!1), j(!1), N(void 0);
	}, [P]);
	let F = E_(a?.rooms ?? [], a?.room_order ?? []), I = new Set(a?.due_room_ids ?? []), ee = F.filter((e) => e.due || I.has(e.id)), L = a?.active_run ?? null, te = L?.status === "waiting_for_charge", R = a?.vacuum_status?.battery_level ? `${a.vacuum_status.battery_level}%` : t("battery unknown"), ne = Pv(a?.vacuum_status?.error), z = (te && ne?.toLowerCase() === "low battery" ? void 0 : ne) ?? Pv(a?.last_error), re = Pv(s) ?? z, ie = re !== void 0 && M !== re;
	W(() => {
		re || N(void 0);
	}, [re]);
	let ae = L?.status === "paused" || L?.status === "paused_at_home", B = a?.vacuum_status?.state, oe = L?.status === "home_requested" && (B === "paused" || B === "error" || B === "errored"), se = L?.status === "pause_requested" || L?.status === "resume_requested" || L?.status === "home_requested" && !oe || L?.status === "cancel_requested", ce = oe || ae || B === "paused" || B === "error" || B === "errored", le = [t(ie ? "Needs attention" : L ? Fv(L) : B ?? "Ready"), R].join(" · "), ue = a?.enabled ? a.next_scheduled ? new Intl.DateTimeFormat(_, {
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		month: "short"
	}).format(new Date(a.next_scheduled)) : t("Not scheduled") : t("Automation off"), de = a?.dismissed_today || A;
	Me(() => {
		k(!1), S([]), y("default");
	}, [L?.run_id, P]);
	let fe = ie ? /* @__PURE__ */ Y($_, {
		active: L !== null,
		message: L && z === re ? `${t(re)}. ${t("The queue remains unchanged.")}` : t(re),
		title: t(z === re ? "Vacuum needs attention" : a ? "Action failed" : "Scheduler unavailable"),
		onDismiss: () => {
			s && n.dismissError(), N(re);
		},
		onResume: L && z === re && !se && !te && ce ? () => void n.resumeActiveRun() : void 0,
		onSendHome: L && !se && L.status !== "paused_at_home" ? () => void n.sendVacuumHome() : void 0
	}) : null, V = (e) => e.map((e) => (u.current += 1, {
		draftId: `plan-step-${u.current}`,
		step: e
	})), pe = async (e) => {
		let t = await n.previewPlan([...C]);
		if (t.length === 0) return;
		let r = V(t);
		e === "plan-add" ? g((e) => [...e, ...r]) : (m(e), g(r)), w([]), f({ kind: "plan" });
	}, me = (e) => {
		g((t) => {
			let n = t.findIndex((t) => t.draftId === e);
			if (n === -1) return t;
			let r = t[n];
			if (t.filter((e) => e.step.kind === "mop" && e.step.room_id === r.step.room_id).length >= 2) return t;
			let i = F.find((e) => e.id === r.step.room_id);
			if (!i) return t;
			u.current += 1;
			let a = [...t];
			return a.splice(n + 1, 0, {
				draftId: `plan-step-${u.current}`,
				step: {
					kind: "mop",
					room_id: r.step.room_id,
					water_volume: r.step.kind === "mop" ? r.step.water_volume : i.water_volume
				}
			}), a;
		});
	}, H = p === "custom" || p === "append" ? void 0 : p, he = H?.previous, ge = H && a?.favorites?.some((e) => e.name !== he?.name && e.name.toLowerCase() === H.name.trim().toLowerCase()) ? t("Favorite already exists") : H && h.some((e) => !F.some((t) => t.id === e.step.room_id)) ? t("Remove unavailable rooms before saving.") : void 0, _e = (e, t, n = !1) => {
		m({
			name: t?.name ?? "",
			previous: t,
			fromSettings: n
		}), g(V(e)), f({ kind: "plan" });
	}, ve = () => {
		g([]), w([]), m("custom"), f(H?.fromSettings ? {
			kind: "settings",
			preferences: !0
		} : { kind: "main" });
	}, ye = async () => {
		let e = h.map((e) => e.step);
		if (!o && e.length) {
			if (H) {
				let t = H.name.trim();
				if (!t || ge) return;
				await n.updateGlobal({ save_favorite: {
					name: t,
					steps: e,
					...he && { previous: he }
				} }) && ve();
			} else (p === "append" ? await n.appendSteps(e) : await n.startPlan("custom", e)) && ve();
		}
	};
	return /* @__PURE__ */ Y("div", {
		ref: l,
		className: "ha-vacuum-scheduler-card ha-vacuum-scheduler-cleaning-plan-card",
		lang: _,
		"data-layout-id": "card-root",
		"data-secondary-view": d.kind === "main" ? void 0 : "true",
		children: [
			d.kind === "main" ? a ? /* @__PURE__ */ Y(O, { children: [
				/* @__PURE__ */ Y(A_, {
					onOpenSettings: () => f({ kind: "settings" }),
					onOpenStatus: () => f({ kind: "status" }),
					subtitle: le,
					title: c.title ?? t("Vacuum Scheduler")
				}),
				fe,
				L ? /* @__PURE__ */ Y(n1, {
					onAddRooms: () => {
						m("append"), g([]), w([]), f({
							intent: "append",
							kind: "room-picker"
						});
					},
					onCancel: () => k(!0)
				}) : /* @__PURE__ */ Y(k_, {
					state: a,
					rooms: F,
					dueRooms: ee,
					selected: b,
					mode: v,
					busy: o,
					onSelect: S,
					onMode: y,
					onFavorite: _e,
					onEdit: (e) => {
						g(V(e)), m("custom"), f({ kind: "plan" });
					}
				}, P),
				L === null ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-next-cleanup",
					children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("span", { children: t("Next cleanup") }), /* @__PURE__ */ Y("strong", { children: ue })] }), a.enabled && a.next_scheduled && ee.length > 0 ? /* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: o || de,
						type: "button",
						onClick: () => {
							n.dismissToday().then((e) => {
								e && j(!0);
							});
						},
						children: t(de ? "Skipped today" : "Skip today")
					}) : null]
				}) : null
			] }) : /* @__PURE__ */ Y(O, { children: [
				/* @__PURE__ */ Y(A_, {
					onOpenSettings: () => f({ kind: "settings" }),
					onOpenStatus: () => f({ kind: "status" }),
					subtitle: t("Scheduler unavailable"),
					title: c.title ?? t("Vacuum Scheduler")
				}),
				fe,
				/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-empty",
					children: t(o ? "Loading" : "Vacuum Scheduler is not configured.")
				})
			] }) : (() => {
				if (d.kind === "status") return /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-view-frame",
					children: [/* @__PURE__ */ Y(e1, {
						onBack: () => f({ kind: "main" }),
						title: t("Vacuum status")
					}), /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-view-scroll",
						children: [fe, /* @__PURE__ */ Y(Nv, { showHeading: !1 })]
					})]
				});
				if (d.kind === "settings") return /* @__PURE__ */ Y(jv, {
					initialTab: d.preferences ? "preferences" : "rooms",
					onEditFavorite: (e) => _e(e.steps, e, !0),
					notice: fe,
					onBack: () => f({ kind: "main" })
				});
				if (d.kind === "room-picker") {
					let e = h.reduce((e, t) => e.includes(t.step.room_id) ? e : [...e, t.step.room_id], []), n = L?.steps.reduce((e, t) => e.includes(t.room_id) ? e : [...e, t.room_id], []) ?? [], r = d.intent === "plan-add" ? [.../* @__PURE__ */ new Set([...e, ...p === "append" ? n : []])] : n;
					return /* @__PURE__ */ Y(_1, {
						busy: o,
						excludedRoomIds: r,
						notice: fe,
						rooms: F,
						selectedRoomIds: C,
						title: d.intent === "append" ? t("Add rooms to queue") : t("Add rooms to plan"),
						onBack: () => {
							w([]), f(d.intent === "plan-add" ? { kind: "plan" } : { kind: "main" });
						},
						onReview: () => void pe(d.intent),
						onSelectedRoomIdsChange: w
					});
				}
				if (d.kind === "task-settings") {
					let e = F.find((e) => e.id === d.draft.room_id), n = e?.name ?? t("Room unavailable"), r = d.draft.kind === "vacuum" ? "mop" : "vacuum", i = h.filter((e) => e.draftId !== d.draftId && e.step.room_id === d.draft.room_id && e.step.kind === r), a;
					return e && i.length < (r === "mop" ? 2 : 1) && (a = d.otherMode ?? (r === "mop" ? {
						room_id: e.id,
						kind: "mop",
						water_volume: e.water_volume
					} : {
						room_id: e.id,
						kind: "vacuum",
						iterations: e.repeats,
						suction_level: e.suction_level
					})), /* @__PURE__ */ Y(b1, {
						alternative: a,
						draft: d.draft,
						notice: fe,
						roomName: n,
						onApply: () => {
							g((e) => e.map((e) => e.draftId === d.draftId ? {
								...e,
								step: d.draft
							} : e)), f({ kind: "plan" });
						},
						onBack: () => f({ kind: "plan" }),
						onChange: (e) => f({
							...d,
							draft: e,
							otherMode: e.kind === d.draft.kind ? d.otherMode : d.draft
						})
					});
				}
				return d.kind === "plan" ? /* @__PURE__ */ Y(y1, {
					busy: o,
					entries: h,
					notice: fe,
					rooms: F,
					favorite: H && {
						name: H.name,
						error: ge,
						onChange: (e) => m({
							...H,
							name: e
						}),
						onDelete: he ? () => E(!0) : void 0
					},
					submitLabel: t(H ? "Save" : p === "append" ? "Add to queue" : "Start cleaning"),
					title: t(H ? he ? "Edit favorite" : "New favorite" : p === "append" ? "Add to queue" : "Cleaning plan"),
					onAddMopPass: me,
					onAddRooms: () => {
						w([]), f({
							intent: "plan-add",
							kind: "room-picker"
						});
					},
					onBack: () => {
						p === "append" ? (w(h.reduce((e, t) => e.includes(t.step.room_id) ? e : [...e, t.step.room_id], [])), f({
							intent: p,
							kind: "room-picker"
						})) : ve();
					},
					onEdit: (e) => f({
						draft: e.step,
						draftId: e.draftId,
						kind: "task-settings"
					}),
					onRemove: (e) => g((t) => t.filter((t) => t.draftId !== e)),
					onReorder: (e) => {
						let t = new Map(h.map((e) => [e.draftId, e]));
						g(e.flatMap((e) => {
							let n = t.get(e);
							return n ? [n] : [];
						}));
					},
					onSubmit: () => void ye()
				}) : null;
			})(),
			he && /* @__PURE__ */ Y(Q_, {
				busy: o,
				cancelLabel: t("Keep"),
				confirmLabel: t("Remove"),
				title: t("Delete favorite?"),
				description: t("“{name}” will be removed for everyone.", { name: he.name }),
				container: l.current,
				open: T,
				onOpenChange: E,
				onConfirm: async () => {
					let e = await n.updateGlobal({ delete_favorite: he.name });
					E(!1), e && ve();
				}
			}),
			/* @__PURE__ */ Y(Q_, {
				busy: o,
				cancelLabel: t("Keep cleaning"),
				confirmLabel: t("Cancel cleaning"),
				container: l.current,
				description: t("The current run will stop and pending queue steps will not be cleaned."),
				open: D,
				title: t("Cancel cleaning?"),
				onConfirm: async () => {
					await n.cancelActiveRun() && k(!1);
				},
				onOpenChange: k
			})
		]
	});
}, Lv = m({
	assertConfig: S,
	styles: mn,
	styleId: "vacuum-scheduler-card",
	connected: (e, t) => {
		let n = x(t.config), r = new yn(t.hass ?? {}, n);
		e.__vacuumSchedulerBackend = r, e.__vacuumSchedulerCardConfig = n, e.__vacuumSchedulerStore = Kn(r);
	},
	hassChanged: (e, t) => {
		e.__vacuumSchedulerBackend.updateHass(t.hass);
	},
	disconnected: (e) => {
		e.__reactRoot?.unmount(), e.__vacuumSchedulerStore?.dispose(), delete e.__reactRoot, delete e.__vacuumSchedulerBackend, delete e.__vacuumSchedulerCardConfig, delete e.__vacuumSchedulerStore;
	},
	render: (e, t) => {
		let n = e.querySelector(":scope > div");
		n || (n = document.createElement("div"), e.appendChild(n)), e.__reactRoot ||= pn(n), e.__reactRoot.render(/* @__PURE__ */ Y(on.Provider, {
			value: sn(t.hass),
			children: /* @__PURE__ */ Y("ha-card", {
				"data-layout-id": "card-shell",
				children: /* @__PURE__ */ Y(qn, {
					store: e.__vacuumSchedulerStore,
					children: /* @__PURE__ */ Y(Iv, { config: e.__vacuumSchedulerCardConfig })
				})
			})
		}));
	}
}), Rv = class extends Lv {
	static getConfigElement() {
		return customElements.get("vacuum-scheduler-card-editor") || customElements.define(w_, T_), document.createElement(w_);
	}
	static getConfigForm() {
		return { schema: [{
			name: "title",
			selector: { text: {} }
		}, {
			name: "selected_scheduler_id",
			selector: { integration: { domain: "vacuum_scheduler" } }
		}] };
	}
	static getStubConfig() {
		return { type: h };
	}
	getCardSize() {
		return 8;
	}
	getGridOptions() {
		return {
			columns: 12,
			min_columns: 6
		};
	}
}, zv = {
	description: "Vacuum Scheduler room cadence and Dreame run control card.",
	documentationURL: "https://github.com/tarik02/ha-vacuum-scheduler-integration",
	name: "Vacuum Scheduler Card",
	type: g
};
d(g, Rv), f(zv);
export { g as CARD_TAG_NAME, h as CARD_TYPE, _ as DEFAULT_FEATURE_LAYOUT, Rv as VacuumSchedulerCard, S as assertVacuumSchedulerCardConfig, gn as fetchSchedulerList, hn as fetchSchedulerState, x as normalizeVacuumSchedulerCardConfig, _n as sendSchedulerCommand };
