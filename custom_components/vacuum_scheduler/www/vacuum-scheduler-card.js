//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = Object.getOwnPropertyDescriptor, n = Object.getOwnPropertyNames, r = Object.prototype.hasOwnProperty, i = (e, t) => () => (e && (t = e(e = 0)), t), a = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), o = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
}, s = (i, a, o, s) => {
	if (a && typeof a == "object" || typeof a == "function") for (var c = n(a), l = 0, u = c.length, d; l < u; l++) d = c[l], !r.call(i, d) && d !== o && e(i, d, {
		get: ((e) => a[e]).bind(null, d),
		enumerable: !(s = t(a, d)) || s.enumerable
	});
	return i;
}, c = (t) => r.call(t, "module.exports") ? t["module.exports"] : s(e({}, "__esModule", { value: !0 }), t);
//#endregion
//#region src/runtime.ts
function l(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Configuration should be an object.");
}
function u(e, t) {
	customElements.get(e) || customElements.define(e, t);
}
function d(e) {
	let t = window.customCards ??= [];
	t.some((t) => t.type === e.type) || t.push(e);
}
function f(e, t, n) {
	if (e.querySelector(`:scope > style[data-style-id="${n}"]`)) return;
	let r = document.createElement("style");
	r.dataset.styleId = n, r.textContent = t, e.prepend(r);
}
function p(e) {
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
			e.styles && f(this, e.styles, e.styleId ?? "home-assistant-card"), e.connected?.(this, {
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
//#endregion
//#region src/card-config.ts
var m = "custom:vacuum-scheduler-card", h = "vacuum-scheduler-card", g = [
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
], _ = new Map(g.map((e) => [e.id, e])), v = {
	"active-run": "Active run",
	issues: "Issues",
	"mop-strategy": "Mop strategy",
	rooms: "Rooms",
	schedule: "Schedule",
	"vacuum-status": "Vacuum status"
};
function y(e) {
	let t = [], n = /* @__PURE__ */ new Set(), r = Array.isArray(e) ? e : [];
	for (let e of r) {
		if (!e || typeof e != "object") continue;
		let r = e, i = typeof r.id == "string" ? r.id : void 0;
		if (!(i !== void 0 && _.has(i)) || n.has(i)) continue;
		let a = typeof r.visible == "boolean" ? r.visible : _.get(i)?.visible ?? !0;
		t.push({
			id: i,
			visible: a
		}), n.add(i);
	}
	for (let e of g) n.has(e.id) || t.push({ ...e });
	return t;
}
function b(e) {
	let t = typeof e?.selected_scheduler_id == "string" ? e.selected_scheduler_id.trim() : void 0;
	return {
		type: m,
		...e ?? {},
		feature_layout: y(e?.feature_layout),
		selected_scheduler_id: t && t.length > 0 ? t : void 0
	};
}
function x(e) {
	if (l(e), e.type !== "custom:vacuum-scheduler-card") throw Error(`Card type must be "${m}".`);
	if (e.title !== void 0 && (typeof e.title != "string" || e.title.trim().length === 0)) throw Error("title must be a non-empty string.");
	if (e.selected_scheduler_id !== void 0 && (typeof e.selected_scheduler_id != "string" || e.selected_scheduler_id.trim().length === 0)) throw Error("selected_scheduler_id must be a non-empty string.");
}
//#endregion
//#region node_modules/.pnpm/preact@10.29.1/node_modules/preact/dist/preact.module.js
function S(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}
function C(e) {
	e && e.parentNode && e.parentNode.removeChild(e);
}
function w(e, t, n) {
	var r, i, a, o = {};
	for (a in t) a == "key" ? r = t[a] : a == "ref" ? i = t[a] : o[a] = t[a];
	if (arguments.length > 2 && (o.children = arguments.length > 3 ? fe.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (a in e.defaultProps) o[a] === void 0 && (o[a] = e.defaultProps[a]);
	return T(e, o, r, i, null);
}
function T(e, t, n, r, i) {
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
		constructor: void 0,
		__v: i ?? ++pe,
		__i: -1,
		__u: 0
	};
	return i == null && H.vnode != null && H.vnode(a), a;
}
function E() {
	return { current: null };
}
function D(e) {
	return e.children;
}
function O(e, t) {
	this.props = e, this.context = t;
}
function k(e, t) {
	if (t == null) return e.__ ? k(e.__, e.__i + 1) : null;
	for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
	return typeof e.type == "function" ? k(e) : null;
}
function A(e) {
	if (e.__P && e.__d) {
		var t = e.__v, n = t.__e, r = [], i = [], a = S({}, t);
		a.__v = t.__v + 1, H.vnode && H.vnode(a), z(e.__P, a, t, e.__n, e.__P.namespaceURI, 32 & t.__u ? [n] : null, r, n ?? k(t), !!(32 & t.__u), i), a.__v = t.__v, a.__.__k[a.__i] = a, B(r, a, i), t.__e = t.__ = null, a.__e != n && j(a);
	}
}
function j(e) {
	if ((e = e.__) != null && e.__c != null) return e.__e = e.__c.base = null, e.__k.some(function(t) {
		if (t != null && t.__e != null) return e.__e = e.__c.base = t.__e;
	}), j(e);
}
function M(e) {
	(!e.__d && (e.__d = !0) && me.push(e) && !N.__r++ || he != H.debounceRendering) && ((he = H.debounceRendering) || ge)(N);
}
function N() {
	try {
		for (var e, t = 1; me.length;) me.length > t && me.sort(_e), e = me.shift(), t = me.length, A(e);
	} finally {
		me.length = N.__r = 0;
	}
}
function P(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, g, _, v = r && r.__k || De, y = t.length;
	for (c = ee(n, t, v, c, y), d = 0; d < y; d++) (p = n.__k[d]) != null && (f = p.__i != -1 && v[p.__i] || Ee, p.__i = d, g = z(e, p, f, i, a, o, s, c, l, u), m = p.__e, p.ref && f.ref != p.ref && (f.ref && ae(f.ref, null, p), u.push(p.ref, p.__c || m, p)), h == null && m != null && (h = m), (_ = !!(4 & p.__u)) || f.__k === p.__k ? (c = F(p, c, e, _), _ && f.__e && (f.__e = null)) : typeof p.type == "function" && g !== void 0 ? c = g : m && (c = m.nextSibling), p.__u &= -7);
	return n.__e = h, c;
}
function ee(e, t, n, r, i) {
	var a, o, s, c, l, u = n.length, d = u, f = 0;
	for (e.__k = Array(i), a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o == "string" || typeof o == "number" || typeof o == "bigint" || o.constructor == String ? o = e.__k[a] = T(null, o, null, null, null) : ke(o) ? o = e.__k[a] = T(D, { children: o }, null, null, null) : o.constructor === void 0 && o.__b > 0 ? o = e.__k[a] = T(o.type, o.props, o.key, o.ref ? o.ref : null, o.__v) : e.__k[a] = o, c = a + f, o.__ = e, o.__b = e.__b + 1, s = null, (l = o.__i = I(o, n, c, d)) != -1 && (d--, (s = n[l]) && (s.__u |= 2)), s == null || s.__v == null ? (l == -1 && (i > u ? f-- : i < u && f++), typeof o.type != "function" && (o.__u |= 4)) : l != c && (l == c - 1 ? f-- : l == c + 1 ? f++ : (l > c ? f-- : f++, o.__u |= 4))) : e.__k[a] = null;
	if (d) for (a = 0; a < u; a++) (s = n[a]) != null && !(2 & s.__u) && (s.__e == r && (r = k(s)), oe(s, s));
	return r;
}
function F(e, t, n, r) {
	var i, a;
	if (typeof e.type == "function") {
		for (i = e.__k, a = 0; i && a < i.length; a++) i[a] && (i[a].__ = e, t = F(i[a], t, n, r));
		return t;
	}
	e.__e != t && (r && (t && e.type && !t.parentNode && (t = k(e)), n.insertBefore(e.__e, t || null)), t = e.__e);
	do
		t &&= t.nextSibling;
	while (t != null && t.nodeType == 8);
	return t;
}
function te(e, t) {
	return t ||= [], e == null || typeof e == "boolean" || (ke(e) ? e.some(function(e) {
		te(e, t);
	}) : t.push(e)), t;
}
function I(e, t, n, r) {
	var i, a, o, s = e.key, c = e.type, l = t[n], u = l != null && (2 & l.__u) == 0;
	if (l === null && s == null || u && s == l.key && c == l.type) return n;
	if (r > +!!u) {
		for (i = n - 1, a = n + 1; i >= 0 || a < t.length;) if ((l = t[o = i >= 0 ? i-- : a++]) != null && !(2 & l.__u) && s == l.key && c == l.type) return o;
	}
	return -1;
}
function L(e, t, n) {
	t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || Oe.test(t) ? n : n + "px";
}
function ne(e, t, n, r, i) {
	var a, o;
	n: if (t == "style") if (typeof n == "string") e.style.cssText = n;
	else {
		if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || L(e.style, t, "");
		if (n) for (t in n) r && n[t] == r[t] || L(e.style, t, n[t]);
	}
	else if (t[0] == "o" && t[1] == "n") a = t != (t = t.replace(xe, "$1")), o = t.toLowerCase(), t = o in e || t == "onFocusOut" || t == "onFocusIn" ? o.slice(2) : t.slice(2), e.l ||= {}, e.l[t + a] = n, n ? r ? n[be] = r[be] : (n[be] = Se, e.addEventListener(t, a ? we : Ce, a)) : e.removeEventListener(t, a ? we : Ce, a);
	else {
		if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
		else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
			e[t] = n ?? "";
			break n;
		} catch {}
		typeof n == "function" || (n == null || !1 === n && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
	}
}
function R(e) {
	return function(t) {
		if (this.l) {
			var n = this.l[t.type + e];
			if (t[ye] == null) t[ye] = Se++;
			else if (t[ye] < n[be]) return;
			return n(H.event ? H.event(t) : t);
		}
	};
}
function z(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v, y, b, x, w, T, E, k = t.type;
	if (t.constructor !== void 0) return null;
	128 & n.__u && (c = !!(32 & n.__u), a = [s = t.__e = n.__e]), (u = H.__b) && u(t);
	n: if (typeof k == "function") try {
		if (_ = t.props, v = k.prototype && k.prototype.render, y = (u = k.contextType) && r[u.__c], b = u ? y ? y.props.value : u.__ : r, n.__c ? g = (d = t.__c = n.__c).__ = d.__E : (v ? t.__c = d = new k(_, b) : (t.__c = d = new O(_, b), d.constructor = k, d.render = se), y && y.sub(d), d.state ||= {}, d.__n = r, f = d.__d = !0, d.__h = [], d._sb = []), v && d.__s == null && (d.__s = d.state), v && k.getDerivedStateFromProps != null && (d.__s == d.state && (d.__s = S({}, d.__s)), S(d.__s, k.getDerivedStateFromProps(_, d.__s))), p = d.props, m = d.state, d.__v = t, f) v && k.getDerivedStateFromProps == null && d.componentWillMount != null && d.componentWillMount(), v && d.componentDidMount != null && d.__h.push(d.componentDidMount);
		else {
			if (v && k.getDerivedStateFromProps == null && _ !== p && d.componentWillReceiveProps != null && d.componentWillReceiveProps(_, b), t.__v == n.__v || !d.__e && d.shouldComponentUpdate != null && !1 === d.shouldComponentUpdate(_, d.__s, b)) {
				t.__v != n.__v && (d.props = _, d.state = d.__s, d.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(e) {
					e && (e.__ = t);
				}), De.push.apply(d.__h, d._sb), d._sb = [], d.__h.length && o.push(d);
				break n;
			}
			d.componentWillUpdate != null && d.componentWillUpdate(_, d.__s, b), v && d.componentDidUpdate != null && d.__h.push(function() {
				d.componentDidUpdate(p, m, h);
			});
		}
		if (d.context = b, d.props = _, d.__P = e, d.__e = !1, x = H.__r, w = 0, v) d.state = d.__s, d.__d = !1, x && x(t), u = d.render(d.props, d.state, d.context), De.push.apply(d.__h, d._sb), d._sb = [];
		else do
			d.__d = !1, x && x(t), u = d.render(d.props, d.state, d.context), d.state = d.__s;
		while (d.__d && ++w < 25);
		d.state = d.__s, d.getChildContext != null && (r = S(S({}, r), d.getChildContext())), v && !f && d.getSnapshotBeforeUpdate != null && (h = d.getSnapshotBeforeUpdate(p, m)), T = u != null && u.type === D && u.key == null ? V(u.props.children) : u, s = P(e, ke(T) ? T : [T], t, n, r, i, a, o, s, c, l), d.base = t.__e, t.__u &= -161, d.__h.length && o.push(d), g && (d.__E = d.__ = null);
	} catch (e) {
		if (t.__v = null, c || a != null) if (e.then) {
			for (t.__u |= c ? 160 : 128; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
			a[a.indexOf(s)] = null, t.__e = s;
		} else {
			for (E = a.length; E--;) C(a[E]);
			re(t);
		}
		else t.__e = n.__e, t.__k = n.__k, e.then || re(t);
		H.__e(e, t, n);
	}
	else a == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : s = t.__e = ie(n.__e, t, n, r, i, a, o, c, l);
	return (u = H.diffed) && u(t), 128 & t.__u ? void 0 : s;
}
function re(e) {
	e && (e.__c && (e.__c.__e = !0), e.__k && e.__k.some(re));
}
function B(e, t, n) {
	for (var r = 0; r < n.length; r++) ae(n[r], n[++r], n[++r]);
	H.__c && H.__c(t, e), e.some(function(t) {
		try {
			e = t.__h, t.__h = [], e.some(function(e) {
				e.call(t);
			});
		} catch (e) {
			H.__e(e, t.__v);
		}
	});
}
function V(e) {
	return typeof e != "object" || !e || e.__b > 0 ? e : ke(e) ? e.map(V) : S({}, e);
}
function ie(e, t, n, r, i, a, o, s, c) {
	var l, u, d, f, p, m, h, g = n.props || Ee, _ = t.props, v = t.type;
	if (v == "svg" ? i = "http://www.w3.org/2000/svg" : v == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i ||= "http://www.w3.org/1999/xhtml", a != null) {
		for (l = 0; l < a.length; l++) if ((p = a[l]) && "setAttribute" in p == !!v && (v ? p.localName == v : p.nodeType == 3)) {
			e = p, a[l] = null;
			break;
		}
	}
	if (e == null) {
		if (v == null) return document.createTextNode(_);
		e = document.createElementNS(i, v, _.is && _), s &&= (H.__m && H.__m(t, a), !1), a = null;
	}
	if (v == null) g === _ || s && e.data == _ || (e.data = _);
	else {
		if (a &&= fe.call(e.childNodes), !s && a != null) for (g = {}, l = 0; l < e.attributes.length; l++) g[(p = e.attributes[l]).name] = p.value;
		for (l in g) p = g[l], l == "dangerouslySetInnerHTML" ? d = p : l == "children" || l in _ || l == "value" && "defaultValue" in _ || l == "checked" && "defaultChecked" in _ || ne(e, l, null, p, i);
		for (l in _) p = _[l], l == "children" ? f = p : l == "dangerouslySetInnerHTML" ? u = p : l == "value" ? m = p : l == "checked" ? h = p : s && typeof p != "function" || g[l] === p || ne(e, l, p, g[l], i);
		if (u) s || d && (u.__html == d.__html || u.__html == e.innerHTML) || (e.innerHTML = u.__html), t.__k = [];
		else if (d && (e.innerHTML = ""), P(t.type == "template" ? e.content : e, ke(f) ? f : [f], t, n, r, v == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, a, o, a ? a[0] : n.__k && k(n, 0), s, c), a != null) for (l = a.length; l--;) C(a[l]);
		s || (l = "value", v == "progress" && m == null ? e.removeAttribute("value") : m != null && (m !== e[l] || v == "progress" && !m || v == "option" && m != g[l]) && ne(e, l, m, g[l], i), l = "checked", h != null && h != e[l] && ne(e, l, h, g[l], i));
	}
	return e;
}
function ae(e, t, n) {
	try {
		if (typeof e == "function") {
			var r = typeof e.__u == "function";
			r && e.__u(), r && t == null || (e.__u = e(t));
		} else e.current = t;
	} catch (e) {
		H.__e(e, n);
	}
}
function oe(e, t, n) {
	var r, i;
	if (H.unmount && H.unmount(e), (r = e.ref) && (r.current && r.current != e.__e || ae(r, null, t)), (r = e.__c) != null) {
		if (r.componentWillUnmount) try {
			r.componentWillUnmount();
		} catch (e) {
			H.__e(e, t);
		}
		r.base = r.__P = null;
	}
	if (r = e.__k) for (i = 0; i < r.length; i++) r[i] && oe(r[i], t, n || typeof e.type != "function");
	n || C(e.__e), e.__c = e.__ = e.__e = void 0;
}
function se(e, t, n) {
	return this.constructor(e, n);
}
function ce(e, t, n) {
	var r, i, a, o;
	t == document && (t = document.documentElement), H.__ && H.__(e, t), i = (r = typeof n == "function") ? null : n && n.__k || t.__k, a = [], o = [], z(t, e = (!r && n || t).__k = w(D, null, [e]), i || Ee, Ee, t.namespaceURI, !r && n ? [n] : i ? null : t.firstChild ? fe.call(t.childNodes) : null, a, !r && n ? n : i ? i.__e : t.firstChild, r, o), B(a, e, o);
}
function le(e, t) {
	ce(e, t, le);
}
function ue(e, t, n) {
	var r, i, a, o, s = S({}, e.props);
	for (a in e.type && e.type.defaultProps && (o = e.type.defaultProps), t) a == "key" ? r = t[a] : a == "ref" ? i = t[a] : s[a] = t[a] === void 0 && o != null ? o[a] : t[a];
	return arguments.length > 2 && (s.children = arguments.length > 3 ? fe.call(arguments, 2) : n), T(e.type, s, r || e.key, i || e.ref, null);
}
function de(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.componentWillUnmount = function() {
			n = null;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__e = !0, M(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n && n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + Te++, t.__ = e, t.Provider = t.__l = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
var fe, H, pe, me, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae = i((() => {
	Ee = {}, De = [], Oe = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, ke = Array.isArray, fe = De.slice, H = { __e: function(e, t, n, r) {
		for (var i, a, o; t = t.__;) if ((i = t.__c) && !i.__) try {
			if ((a = i.constructor) && a.getDerivedStateFromError != null && (i.setState(a.getDerivedStateFromError(e)), o = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, r || {}), o = i.__d), o) return i.__E = i;
		} catch (t) {
			e = t;
		}
		throw e;
	} }, pe = 0, O.prototype.setState = function(e, t) {
		var n = this.__s != null && this.__s != this.state ? this.__s : this.__s = S({}, this.state);
		typeof e == "function" && (e = e(S({}, n), this.props)), e && S(n, e), e != null && this.__v && (t && this._sb.push(t), M(this));
	}, O.prototype.forceUpdate = function(e) {
		this.__v && (this.__e = !0, e && this.__h.push(e), M(this));
	}, O.prototype.render = D, me = [], ge = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, _e = function(e, t) {
		return e.__v.__b - t.__v.__b;
	}, N.__r = 0, ve = Math.random().toString(8), ye = "__d" + ve, be = "__a" + ve, xe = /(PointerCapture)$|Capture$/i, Se = 0, Ce = R(!1), we = R(!0), Te = 0;
}));
//#endregion
//#region node_modules/.pnpm/preact@10.29.1/node_modules/preact/hooks/dist/hooks.module.js
function je(e, t) {
	Ze.__h && Ze.__h(Ke, e, Ye || t), Ye = 0;
	var n = Ke.__H ||= {
		__: [],
		__h: []
	};
	return e >= n.__.length && n.__.push({}), n.__[e];
}
function U(e) {
	return Ye = 1, Me(We, e);
}
function Me(e, t, n) {
	var r = je(Ge++, 2);
	if (r.t = e, !r.__c && (r.__ = [n ? n(t) : We(void 0, t), function(e) {
		var t = r.__N ? r.__N[0] : r.__[0], n = r.t(t, e);
		t !== n && (r.__N = [n, r.__[1]], r.__c.setState({}));
	}], r.__c = Ke, !Ke.__f)) {
		var i = function(e, t, n) {
			if (!r.__c.__H) return !0;
			var i = r.__c.__H.__.filter(function(e) {
				return e.__c;
			});
			if (i.every(function(e) {
				return !e.__N;
			})) return !a || a.call(this, e, t, n);
			var o = r.__c.props !== e;
			return i.some(function(e) {
				if (e.__N) {
					var t = e.__[0];
					e.__ = e.__N, e.__N = void 0, t !== e.__[0] && (o = !0);
				}
			}), a && a.call(this, e, t, n) || o;
		};
		Ke.__f = !0;
		var a = Ke.shouldComponentUpdate, o = Ke.componentWillUpdate;
		Ke.componentWillUpdate = function(e, t, n) {
			if (this.__e) {
				var r = a;
				a = void 0, i(e, t, n), a = r;
			}
			o && o.call(this, e, t, n);
		}, Ke.shouldComponentUpdate = i;
	}
	return r.__N || r.__;
}
function W(e, t) {
	var n = je(Ge++, 3);
	!Ze.__s && Ue(n.__H, t) && (n.__ = e, n.u = t, Ke.__H.__h.push(n));
}
function Ne(e, t) {
	var n = je(Ge++, 4);
	!Ze.__s && Ue(n.__H, t) && (n.__ = e, n.u = t, Ke.__h.push(n));
}
function G(e) {
	return Ye = 5, K(function() {
		return { current: e };
	}, []);
}
function Pe(e, t, n) {
	Ye = 6, Ne(function() {
		if (typeof e == "function") {
			var n = e(t());
			return function() {
				e(null), n && typeof n == "function" && n();
			};
		}
		if (e) return e.current = t(), function() {
			return e.current = null;
		};
	}, n == null ? n : n.concat(e));
}
function K(e, t) {
	var n = je(Ge++, 7);
	return Ue(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
}
function q(e, t) {
	return Ye = 8, K(function() {
		return e;
	}, t);
}
function Fe(e) {
	var t = Ke.context[e.__c], n = je(Ge++, 9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(Ke)), t.props.value) : e.__;
}
function Ie(e, t) {
	Ze.useDebugValue && Ze.useDebugValue(t ? t(e) : e);
}
function Le(e) {
	var t = je(Ge++, 10), n = U();
	return t.__ = e, Ke.componentDidCatch ||= function(e, r) {
		t.__ && t.__(e, r), n[1](e);
	}, [n[0], function() {
		n[1](void 0);
	}];
}
function Re() {
	var e = je(Ge++, 11);
	if (!e.__) {
		for (var t = Ke.__v; t !== null && !t.__m && t.__ !== null;) t = t.__;
		var n = t.__m ||= [0, 0];
		e.__ = "P" + n[0] + "-" + n[1]++;
	}
	return e.__;
}
function ze() {
	for (var e; e = Xe.shift();) {
		var t = e.__H;
		if (e.__P && t) try {
			t.__h.some(Ve), t.__h.some(He), t.__h = [];
		} catch (n) {
			t.__h = [], Ze.__e(n, e.__v);
		}
	}
}
function Be(e) {
	var t, n = function() {
		clearTimeout(r), it && cancelAnimationFrame(t), setTimeout(e);
	}, r = setTimeout(n, 35);
	it && (t = requestAnimationFrame(n));
}
function Ve(e) {
	var t = Ke, n = e.__c;
	typeof n == "function" && (e.__c = void 0, n()), Ke = t;
}
function He(e) {
	var t = Ke;
	e.__c = e.__(), Ke = t;
}
function Ue(e, t) {
	return !e || e.length !== t.length || t.some(function(t, n) {
		return t !== e[n];
	});
}
function We(e, t) {
	return typeof t == "function" ? t(e) : t;
}
var Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it, at = i((() => {
	Ae(), Ye = 0, Xe = [], Ze = H, Qe = Ze.__b, $e = Ze.__r, et = Ze.diffed, tt = Ze.__c, nt = Ze.unmount, rt = Ze.__, Ze.__b = function(e) {
		Ke = null, Qe && Qe(e);
	}, Ze.__ = function(e, t) {
		e && t.__k && t.__k.__m && (e.__m = t.__k.__m), rt && rt(e, t);
	}, Ze.__r = function(e) {
		$e && $e(e), Ge = 0;
		var t = (Ke = e.__c).__H;
		t && (qe === Ke ? (t.__h = [], Ke.__h = [], t.__.some(function(e) {
			e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
		})) : (t.__h.some(Ve), t.__h.some(He), t.__h = [], Ge = 0)), qe = Ke;
	}, Ze.diffed = function(e) {
		et && et(e);
		var t = e.__c;
		t && t.__H && (t.__H.__h.length && (Xe.push(t) !== 1 && Je === Ze.requestAnimationFrame || ((Je = Ze.requestAnimationFrame) || Be)(ze)), t.__H.__.some(function(e) {
			e.u && (e.__H = e.u), e.u = void 0;
		})), qe = Ke = null;
	}, Ze.__c = function(e, t) {
		t.some(function(e) {
			try {
				e.__h.some(Ve), e.__h = e.__h.filter(function(e) {
					return !e.__ || He(e);
				});
			} catch (n) {
				t.some(function(e) {
					e.__h &&= [];
				}), t = [], Ze.__e(n, e.__v);
			}
		}), tt && tt(e, t);
	}, Ze.unmount = function(e) {
		nt && nt(e);
		var t, n = e.__c;
		n && n.__H && (n.__H.__.some(function(e) {
			try {
				Ve(e);
			} catch (e) {
				t = e;
			}
		}), n.__H = void 0, t && Ze.__e(t, n.__v));
	}, it = typeof requestAnimationFrame == "function";
})), ot = /* @__PURE__ */ o({
	Children: () => zt,
	Component: () => O,
	Fragment: () => D,
	PureComponent: () => mt,
	StrictMode: () => D,
	Suspense: () => yt,
	SuspenseList: () => St,
	__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => tn,
	cloneElement: () => Mt,
	createContext: () => de,
	createElement: () => w,
	createFactory: () => Ot,
	createPortal: () => Tt,
	createRef: () => E,
	default: () => sn,
	findDOMNode: () => Pt,
	flushSync: () => an,
	forwardRef: () => gt,
	hydrate: () => Dt,
	isElement: () => on,
	isFragment: () => At,
	isMemo: () => jt,
	isValidElement: () => kt,
	lazy: () => xt,
	memo: () => ht,
	render: () => Et,
	startTransition: () => dt,
	unmountComponentAtNode: () => Nt,
	unstable_batchedUpdates: () => rn,
	useCallback: () => q,
	useContext: () => Fe,
	useDebugValue: () => Ie,
	useDeferredValue: () => ft,
	useEffect: () => W,
	useErrorBoundary: () => Le,
	useId: () => Re,
	useImperativeHandle: () => Pe,
	useInsertionEffect: () => Ft,
	useLayoutEffect: () => Ne,
	useMemo: () => K,
	useReducer: () => Me,
	useRef: () => G,
	useState: () => U,
	useSyncExternalStore: () => lt,
	useTransition: () => pt,
	version: () => nn
});
function st(e, t) {
	for (var n in t) e[n] = t[n];
	return e;
}
function ct(e, t) {
	for (var n in e) if (n !== "__source" && !(n in t)) return !0;
	for (var r in t) if (r !== "__source" && e[r] !== t[r]) return !0;
	return !1;
}
function lt(e, t) {
	var n = t(), r = U({ t: {
		__: n,
		u: t
	} }), i = r[0].t, a = r[1];
	return Ne(function() {
		i.__ = n, i.u = t, ut(i) && a({ t: i });
	}, [
		e,
		n,
		t
	]), W(function() {
		return ut(i) && a({ t: i }), e(function() {
			ut(i) && a({ t: i });
		});
	}, [e]), n;
}
function ut(e) {
	try {
		return !((t = e.__) === (n = e.u()) && (t !== 0 || 1 / t == 1 / n) || t != t && n != n);
	} catch {
		return !0;
	}
	var t, n;
}
function dt(e) {
	e();
}
function ft(e) {
	return e;
}
function pt() {
	return [!1, dt];
}
function mt(e, t) {
	this.props = e, this.context = t;
}
function ht(e, t) {
	function n(e) {
		var n = this.props.ref;
		return n != e.ref && n && (typeof n == "function" ? n(null) : n.current = null), t ? !t(this.props, e) || n != e.ref : ct(this.props, e);
	}
	function r(t) {
		return this.shouldComponentUpdate = n, w(e, t);
	}
	return r.displayName = "Memo(" + (e.displayName || e.name) + ")", r.__f = r.prototype.isReactComponent = !0, r.type = e, r;
}
function gt(e) {
	function t(t) {
		var n = st({}, t);
		return delete n.ref, e(n, t.ref || null);
	}
	return t.$$typeof = Lt, t.render = e, t.prototype.isReactComponent = t.__f = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function _t(e, t, n) {
	return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(e) {
		typeof e.__c == "function" && e.__c();
	}), e.__c.__H = null), (e = st({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c.__e = !0, e.__c = null), e.__k = e.__k && e.__k.map(function(e) {
		return _t(e, t, n);
	})), e;
}
function vt(e, t, n) {
	return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(e) {
		return vt(e, t, n);
	}), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
}
function yt() {
	this.__u = 0, this.o = null, this.__b = null;
}
function bt(e) {
	var t = e.__ && e.__.__c;
	return t && t.__a && t.__a(e);
}
function xt(e) {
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
	return a.displayName = "Lazy", a.__f = !0, a;
}
function St() {
	this.i = null, this.l = null;
}
function Ct(e) {
	return this.getChildContext = function() {
		return e.context;
	}, e.children;
}
function wt(e) {
	var t = this, n = e.h;
	if (t.componentWillUnmount = function() {
		ce(null, t.v), t.v = null, t.h = null;
	}, t.h && t.h !== n && t.componentWillUnmount(), !t.v) {
		for (var r = t.__v; r !== null && !r.__m && r.__ !== null;) r = r.__;
		t.h = n, t.v = {
			nodeType: 1,
			parentNode: n,
			childNodes: [],
			__k: { __m: r.__m },
			contains: function() {
				return !0;
			},
			namespaceURI: n.namespaceURI,
			insertBefore: function(e, n) {
				this.childNodes.push(e), t.h.insertBefore(e, n);
			},
			removeChild: function(e) {
				this.childNodes.splice(this.childNodes.indexOf(e) >>> 1, 1), t.h.removeChild(e);
			}
		};
	}
	ce(w(Ct, { context: t.context }, e.__v), t.v);
}
function Tt(e, t) {
	var n = w(wt, {
		__v: e,
		h: t
	});
	return n.containerInfo = t, n;
}
function Et(e, t, n) {
	return t.__k ?? (t.textContent = ""), ce(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Dt(e, t, n) {
	return le(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Ot(e) {
	return w.bind(null, e);
}
function kt(e) {
	return !!e && e.$$typeof === Ut;
}
function At(e) {
	return kt(e) && e.type === D;
}
function jt(e) {
	return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function Mt(e) {
	return kt(e) ? ue.apply(null, arguments) : e;
}
function Nt(e) {
	return !!e.__k && (ce(null, e), !0);
}
function Pt(e) {
	return e && (e.base || e.nodeType === 1 && e) || null;
}
var Ft, It, Lt, Rt, zt, Bt, Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, J = i((() => {
	Ae(), at(), at(), Ft = Ne, (mt.prototype = new O()).isPureReactComponent = !0, mt.prototype.shouldComponentUpdate = function(e, t) {
		return ct(this.props, e) || ct(this.state, t);
	}, It = H.__b, H.__b = function(e) {
		e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), It && It(e);
	}, Lt = typeof Symbol < "u" && Symbol.for && Symbol.for("react.forward_ref") || 3911, Rt = function(e, t) {
		return e == null ? null : te(te(e).map(t));
	}, zt = {
		map: Rt,
		forEach: Rt,
		count: function(e) {
			return e ? te(e).length : 0;
		},
		only: function(e) {
			var t = te(e);
			if (t.length !== 1) throw "Children.only";
			return t[0];
		},
		toArray: te
	}, Bt = H.__e, H.__e = function(e, t, n, r) {
		if (e.then) {
			for (var i, a = t; a = a.__;) if ((i = a.__c) && i.__c) return t.__e ?? (t.__e = n.__e, t.__k = n.__k), i.__c(e, t);
		}
		Bt(e, t, n, r);
	}, Vt = H.unmount, H.unmount = function(e) {
		var t = e.__c;
		t && (t.__z = !0), t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Vt && Vt(e);
	}, (yt.prototype = new O()).__c = function(e, t) {
		var n = t.__c, r = this;
		r.o ??= [], r.o.push(n);
		var i = bt(r.__v), a = !1, o = function() {
			a || r.__z || (a = !0, n.__R = null, i ? i(c) : c());
		};
		n.__R = o;
		var s = n.__P;
		n.__P = null;
		var c = function() {
			if (!--r.__u) {
				if (r.state.__a) {
					var e = r.state.__a;
					r.__v.__k[0] = vt(e, e.__c.__P, e.__c.__O);
				}
				var t;
				for (r.setState({ __a: r.__b = null }); t = r.o.pop();) t.__P = s, t.forceUpdate();
			}
		};
		r.__u++ || 32 & t.__u || r.setState({ __a: r.__b = r.__v.__k[0] }), e.then(o, o);
	}, yt.prototype.componentWillUnmount = function() {
		this.o = [];
	}, yt.prototype.render = function(e, t) {
		if (this.__b) {
			if (this.__v.__k) {
				var n = document.createElement("div"), r = this.__v.__k[0].__c;
				this.__v.__k[0] = _t(this.__b, n, r.__O = r.__P);
			}
			this.__b = null;
		}
		var i = t.__a && w(D, null, e.fallback);
		return i && (i.__u &= -33), [w(D, null, t.__a ? null : e.children), i];
	}, Ht = function(e, t, n) {
		if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n;) {
			for (; n.length > 3;) n.pop()();
			if (n[1] < n[0]) break;
			e.i = n = n[2];
		}
	}, (St.prototype = new O()).__a = function(e) {
		var t = this, n = bt(t.__v), r = t.l.get(e);
		return r[0]++, function(i) {
			var a = function() {
				t.props.revealOrder ? (r.push(i), Ht(t, e, r)) : i();
			};
			n ? n(a) : a();
		};
	}, St.prototype.render = function(e) {
		this.i = null, this.l = /* @__PURE__ */ new Map();
		var t = te(e.children);
		e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
		for (var n = t.length; n--;) this.l.set(t[n], this.i = [
			1,
			0,
			this.i
		]);
		return e.children;
	}, St.prototype.componentDidUpdate = St.prototype.componentDidMount = function() {
		var e = this;
		this.l.forEach(function(t, n) {
			Ht(e, n, t);
		});
	}, Ut = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, Wt = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Gt = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Kt = /[A-Z0-9]/g, qt = typeof document < "u", Jt = function(e) {
		return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
	}, O.prototype.isReactComponent = !0, [
		"componentWillMount",
		"componentWillReceiveProps",
		"componentWillUpdate"
	].forEach(function(e) {
		Object.defineProperty(O.prototype, e, {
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
	}), Yt = H.event, H.event = function(e) {
		return Yt && (e = Yt(e)), e.persist = function() {}, e.isPropagationStopped = function() {
			return this.cancelBubble;
		}, e.isDefaultPrevented = function() {
			return this.defaultPrevented;
		}, e.nativeEvent = e;
	}, Zt = {
		configurable: !0,
		get: function() {
			return this.class;
		}
	}, Qt = H.vnode, H.vnode = function(e) {
		typeof e.type == "string" && function(e) {
			var t = e.props, n = e.type, r = {}, i = n.indexOf("-") == -1;
			for (var a in t) {
				var o = t[a];
				if (!(a === "value" && "defaultValue" in t && o == null || qt && a === "children" && n === "noscript" || a === "class" || a === "className")) {
					var s = a.toLowerCase();
					a === "defaultValue" && "value" in t && t.value == null ? a = "value" : a === "download" && !0 === o ? o = "" : s === "translate" && o === "no" ? o = !1 : s[0] === "o" && s[1] === "n" ? s === "ondoubleclick" ? a = "ondblclick" : s !== "onchange" || n !== "input" && n !== "textarea" || Jt(t.type) ? s === "onfocus" ? a = "onfocusin" : s === "onblur" ? a = "onfocusout" : Gt.test(a) && (a = s) : s = a = "oninput" : i && Wt.test(a) ? a = a.replace(Kt, "-$&").toLowerCase() : o === null && (o = void 0), s === "oninput" && r[a = s] && (a = "oninputCapture"), r[a] = o;
				}
			}
			n == "select" && (r.multiple && Array.isArray(r.value) && (r.value = te(t.children).forEach(function(e) {
				e.props.selected = r.value.indexOf(e.props.value) != -1;
			})), r.defaultValue != null && (r.value = te(t.children).forEach(function(e) {
				e.props.selected = r.multiple ? r.defaultValue.indexOf(e.props.value) != -1 : r.defaultValue == e.props.value;
			}))), t.class && !t.className ? (r.class = t.class, Object.defineProperty(r, "className", Zt)) : t.className && (r.class = r.className = t.className), e.props = r;
		}(e), e.$$typeof = Ut, Qt && Qt(e);
	}, $t = H.__r, H.__r = function(e) {
		$t && $t(e), Xt = e.__c;
	}, en = H.diffed, H.diffed = function(e) {
		en && en(e);
		var t = e.props, n = e.__e;
		n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value), Xt = null;
	}, tn = { ReactCurrentDispatcher: { current: {
		readContext: function(e) {
			return Xt.__n[e.__c].props.value;
		},
		useCallback: q,
		useContext: Fe,
		useDebugValue: Ie,
		useDeferredValue: ft,
		useEffect: W,
		useId: Re,
		useImperativeHandle: Pe,
		useInsertionEffect: Ft,
		useLayoutEffect: Ne,
		useMemo: K,
		useReducer: Me,
		useRef: G,
		useState: U,
		useSyncExternalStore: lt,
		useTransition: pt
	} } }, nn = "18.3.1", rn = function(e, t) {
		return e(t);
	}, an = function(e, t) {
		var n = H.debounceRendering;
		H.debounceRendering = function(e) {
			return e();
		};
		var r = e(t);
		return H.debounceRendering = n, r;
	}, on = kt, sn = {
		useState: U,
		useId: Re,
		useReducer: Me,
		useEffect: W,
		useLayoutEffect: Ne,
		useInsertionEffect: Ft,
		useTransition: pt,
		useDeferredValue: ft,
		useSyncExternalStore: lt,
		startTransition: dt,
		useRef: G,
		useImperativeHandle: Pe,
		useMemo: K,
		useCallback: q,
		useContext: Fe,
		useDebugValue: Ie,
		version: "18.3.1",
		Children: zt,
		render: Et,
		hydrate: Dt,
		unmountComponentAtNode: Nt,
		createPortal: Tt,
		createElement: w,
		createContext: de,
		createFactory: Ot,
		cloneElement: Mt,
		createRef: E,
		Fragment: D,
		isValidElement: kt,
		isElement: on,
		isFragment: At,
		isMemo: jt,
		findDOMNode: Pt,
		Component: O,
		PureComponent: mt,
		memo: ht,
		forwardRef: gt,
		flushSync: an,
		unstable_batchedUpdates: rn,
		StrictMode: D,
		Suspense: yt,
		SuspenseList: St,
		lazy: xt,
		__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: tn
	};
}));
//#endregion
//#region node_modules/.pnpm/preact@10.29.1/node_modules/preact/compat/client.mjs
J();
function cn(e) {
	return {
		render: function(t) {
			Et(t, e);
		},
		unmount: function() {
			Nt(e);
		}
	};
}
//#endregion
//#region src/styles.css?inline
var ln = ".ha-vacuum-scheduler-card{flex-direction:column;gap:16px;min-width:0;min-height:500px;padding:16px;display:flex}section,header,.ha-vacuum-scheduler-rooms{min-width:0}header{justify-content:space-between;align-items:center;gap:12px;display:flex}h2,h3,p{margin:0}h2{font-size:20px;font-weight:600}h3{margin-bottom:10px;font-size:15px;font-weight:600}p{color:var(--secondary-text-color);font-size:13px}.ha-vacuum-scheduler-header-switch{flex:none;align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-header-switch span{color:var(--secondary-text-color);font-size:12px;font-weight:600}.ha-vacuum-scheduler-toggle-switch{appearance:none;cursor:pointer;background:#5b6f7957;border:0;border-radius:999px;width:42px;height:24px;margin:0;transition:background .15s;display:inline-block;position:relative}.ha-vacuum-scheduler-toggle-switch:after{content:\"\";background:#fff;border-radius:50%;width:18px;height:18px;transition:transform .15s;position:absolute;top:3px;left:3px;box-shadow:0 1px 2px #0f172a3d}.ha-vacuum-scheduler-toggle-switch:checked,.ha-vacuum-scheduler-toggle-switch[data-checked]{background:var(--primary-color,#0f766e)}.ha-vacuum-scheduler-toggle-switch:checked:after,.ha-vacuum-scheduler-toggle-switch[data-checked]:after{transform:translate(18px)}.ha-vacuum-scheduler-toggle-switch:disabled,.ha-vacuum-scheduler-toggle-switch[data-disabled]{cursor:default;opacity:.5}.ha-vacuum-scheduler-room-checkbox{accent-color:var(--primary-color,#0f766e);flex:none;width:18px;height:18px;margin:0;display:inline-block}.ha-vacuum-scheduler-room-checkbox:disabled{cursor:default;opacity:.5}.ha-vacuum-scheduler-scheduler-picker{align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-scheduler-picker span{color:var(--secondary-text-color);font-size:12px;font-weight:600}.ha-vacuum-scheduler-scheduler-picker select{background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);font:inherit;border-radius:6px;min-width:240px;padding:8px 10px}.ha-vacuum-scheduler-card-editor{gap:16px;min-width:0;padding:4px 0;display:grid}.ha-vacuum-scheduler-card-editor-field,.ha-vacuum-scheduler-card-editor-features{gap:8px;min-width:0;display:grid}.ha-vacuum-scheduler-card-editor-features h3{color:var(--secondary-text-color);margin:0;font-size:12px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-ui-text-input{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;border-radius:6px;width:100%;min-width:0;min-height:40px;padding:8px 10px}.ha-vacuum-scheduler-ui-text-input:focus{border-color:var(--primary-color);outline:0}.ha-vacuum-scheduler-ui-text-input:disabled{cursor:default;opacity:.6}.ha-vacuum-scheduler-card-editor-feature-list{gap:8px;min-width:0;margin:0;padding:0;list-style:none;display:grid}.ha-vacuum-scheduler-card-editor-feature{background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:6px;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:10px;min-width:0;min-height:44px;padding:7px 10px;display:grid}.ha-vacuum-scheduler-card-editor-feature-title{color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:13px;font-weight:600;overflow:hidden}.ha-vacuum-scheduler-card-editor-feature-handle{justify-self:start;align-items:center}.ha-vacuum-scheduler-card-editor-drag-bars{background:linear-gradient(currentColor,currentColor) 50% 3px/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 50% 8px/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 50% 13px/14px 2px no-repeat;width:18px;height:18px;display:block}.ha-vacuum-scheduler-card-editor-feature-switch{justify-self:end}.ha-vacuum-scheduler-notice{background:var(--secondary-background-color);border-radius:8px;gap:3px;padding:9px 10px;display:grid}.ha-vacuum-scheduler-notice.ha-vacuum-scheduler-issue{background:color-mix(in srgb, var(--error-color) 14%, var(--secondary-background-color))}.ha-vacuum-scheduler-rooms{gap:8px;display:grid}.ha-vacuum-scheduler-strategy-field{justify-content:space-between;align-items:center;gap:12px;display:flex}.ha-vacuum-scheduler-ui-text-label,.ha-vacuum-scheduler-ui-select-label{color:var(--secondary-text-color);font-size:12px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-ui-select{min-width:170px;position:relative}.ha-vacuum-scheduler-ui-select-trigger{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);cursor:pointer;font:inherit;border-radius:6px;justify-content:space-between;align-items:center;width:100%;min-height:38px;padding:8px 10px;display:flex}.ha-vacuum-scheduler-ui-select-trigger:disabled,.ha-vacuum-scheduler-ui-select-trigger[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-ui-select-icon{flex:none;align-items:center;display:flex}.ha-vacuum-scheduler-ui-select-chevron{border-bottom:2px solid var(--secondary-text-color);border-right:2px solid var(--secondary-text-color);width:7px;height:7px;display:block;transform:translateY(-2px)rotate(45deg)}.ha-vacuum-scheduler-ui-select-positioner{z-index:30}.ha-vacuum-scheduler-ui-select-menu{background:var(--card-background-color);border:1px solid var(--divider-color);min-width:max(170px, var(--anchor-width));border-radius:6px;overflow:hidden;box-shadow:0 8px 18px #00000029}.ha-vacuum-scheduler-ui-select-list{display:grid}.ha-vacuum-scheduler-ui-select-item{color:var(--primary-text-color);cursor:pointer;font:inherit;text-align:start;-webkit-user-select:none;user-select:none;outline:none;padding:9px 10px}.ha-vacuum-scheduler-ui-select-item[data-highlighted],.ha-vacuum-scheduler-ui-select-item[data-selected]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-ui-select-item[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-section-head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;display:flex}.ha-vacuum-scheduler-section-head h3{margin-bottom:0;font-size:15px;font-weight:600}.ha-vacuum-scheduler-section-head-actions{flex:none;justify-content:flex-end;align-items:center;gap:6px;margin-left:auto;display:flex}.ha-vacuum-scheduler-rooms{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}.ha-vacuum-scheduler-action-button{appearance:none;background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);cursor:pointer;font:inherit;white-space:nowrap;border-radius:6px;min-width:0;height:30px;padding:0 10px;font-size:12px;font-weight:700;line-height:1}.ha-vacuum-scheduler-action-button:hover{border-color:var(--primary-color)}.ha-vacuum-scheduler-action-button:disabled{color:var(--disabled-text-color);cursor:default;opacity:.55}.ha-vacuum-scheduler-error{background:var(--error-color);color:var(--text-primary-color);border-radius:8px;padding:10px}.ha-vacuum-scheduler-empty{color:var(--secondary-text-color);padding:12px 0}.ha-vacuum-scheduler-vacuum-status-grid{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;display:grid}.ha-vacuum-scheduler-status-chip{background:var(--secondary-background-color);border-radius:6px;justify-content:space-between;align-items:start;gap:4px;min-height:48px;padding:8px 10px 7px;display:grid}.ha-vacuum-scheduler-status-chip-label{align-items:center;gap:6px;min-width:0;display:flex}.ha-vacuum-scheduler-status-chip-label ha-icon{--mdc-icon-size:17px;color:var(--secondary-text-color);flex:none}.ha-vacuum-scheduler-status-chip strong{color:var(--secondary-text-color);text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:500;line-height:1;overflow:hidden}.ha-vacuum-scheduler-status-chip span{color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:13px;font-weight:600;line-height:1;overflow:hidden}.ha-vacuum-scheduler-timeline-actions,.ha-vacuum-scheduler-timeline-main,.ha-vacuum-scheduler-timeline-side,.ha-vacuum-scheduler-run-meta{align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-timeline-actions{flex-wrap:wrap;justify-content:flex-end}.ha-vacuum-scheduler-run-meta{color:var(--secondary-text-color);justify-content:space-between;margin-bottom:10px;font-size:12px}.ha-vacuum-scheduler-timeline-list{gap:8px;display:grid}.ha-vacuum-scheduler-timeline-item{background:var(--secondary-background-color);border-radius:8px;justify-content:space-between;align-items:center;gap:10px;padding:10px;display:flex}.ha-vacuum-scheduler-timeline-main{min-width:0}.ha-vacuum-scheduler-timeline-copy{gap:2px;min-width:0;display:grid}.ha-vacuum-scheduler-timeline-copy strong{color:var(--secondary-text-color);font-size:12px;font-weight:500}.ha-vacuum-scheduler-timeline-copy span,.ha-vacuum-scheduler-timeline-badge{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-timeline-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-running{border:1px solid color-mix(in srgb, var(--primary-color) 40%, transparent)}.ha-vacuum-scheduler-timeline-badge{background:color-mix(in srgb, var(--primary-color) 14%, transparent);border-radius:999px;padding:3px 8px}.ha-vacuum-scheduler-timeline-detail{color:var(--secondary-text-color);white-space:nowrap;font-size:12px}.ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-queued{border:1px solid color-mix(in srgb, var(--primary-color) 24%, transparent)}.ha-vacuum-scheduler-clean-state,.ha-vacuum-scheduler-section-empty{background:var(--secondary-background-color);text-align:center;border-radius:8px;place-items:center;gap:4px;padding:12px;display:grid}.ha-vacuum-scheduler-clean-state{box-sizing:border-box;flex:auto;align-content:center}.ha-vacuum-scheduler-rooms-empty{grid-column:1/-1}.ha-vacuum-scheduler-clean-state ha-icon,.ha-vacuum-scheduler-section-empty ha-icon{--mdc-icon-size:28px;color:var(--primary-color)}.ha-vacuum-scheduler-clean-state strong,.ha-vacuum-scheduler-section-empty strong{color:var(--primary-text-color);font-size:13px}.ha-vacuum-scheduler-clean-state span,.ha-vacuum-scheduler-section-empty span{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-room-mini-action,.ha-vacuum-scheduler-action-button{appearance:none;cursor:pointer;font:inherit;white-space:nowrap;border-radius:6px;min-width:0;font-size:11px;font-weight:700;line-height:1}.ha-vacuum-scheduler-room-mini-action{background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--secondary-text-color);height:26px;padding:0 7px}.ha-vacuum-scheduler-room-mini-action:hover{color:var(--primary-text-color)}.ha-vacuum-scheduler-room-mini-action:disabled{cursor:default;opacity:.45}article{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:10px}article.ha-vacuum-scheduler-due{border-color:var(--primary-color)}.ha-vacuum-scheduler-checkbox-row{color:var(--secondary-text-color);align-items:center;gap:6px;font-size:12px;font-weight:500;display:flex}.ha-vacuum-scheduler-room-head{justify-content:space-between;align-items:center;gap:12px;display:flex}.ha-vacuum-scheduler-room-head-actions{flex:none;align-items:center;gap:4px;min-width:0;display:flex}.ha-vacuum-scheduler-room-enabled-switch{margin-inline-start:6px}.ha-vacuum-scheduler-room-mini-action.ha-vacuum-scheduler-selected{background:color-mix(in srgb, var(--primary-color) 16%, transparent);border-color:color-mix(in srgb, var(--primary-color) 42%, var(--divider-color));color:var(--primary-color)}.ha-vacuum-scheduler-room-expand{appearance:none;color:var(--secondary-text-color);cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;width:36px;min-width:0;height:36px;padding:0;display:flex}.ha-vacuum-scheduler-room-expand:hover{background:var(--secondary-background-color)}.ha-vacuum-scheduler-room-expand ha-icon{--mdc-icon-size:20px}.ha-vacuum-scheduler-room-title span{color:var(--primary-text-color);font-size:15px;font-weight:600}.ha-vacuum-scheduler-room-controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;min-width:0;display:grid}.ha-vacuum-scheduler-room-controls.ha-vacuum-scheduler-disabled{opacity:.48}.ha-vacuum-scheduler-room-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;min-width:0;margin-top:8px;display:grid}.ha-vacuum-scheduler-room-summary.ha-vacuum-scheduler-disabled{opacity:.52}.ha-vacuum-scheduler-room-summary span{background:var(--secondary-background-color);color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;border-radius:6px;align-items:center;gap:4px;min-width:0;min-height:26px;padding:0 7px;font-size:12px;display:flex;overflow:hidden}.ha-vacuum-scheduler-room-summary ha-icon{--mdc-icon-size:15px;color:var(--secondary-text-color);flex:none}.ha-vacuum-scheduler-room-summary strong{color:var(--secondary-text-color);flex:none;font-size:10px;font-weight:700}.ha-vacuum-scheduler-compact-field{background:var(--secondary-background-color);border-radius:7px;grid-template-columns:52px minmax(0,1fr);align-items:center;column-gap:8px;min-width:0;min-height:32px;padding:3px 6px;display:grid}.ha-vacuum-scheduler-field-control{min-width:0}.ha-vacuum-scheduler-readonly-value{color:var(--primary-text-color);text-align:right;text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:12px;overflow:hidden}.ha-vacuum-scheduler-frequency-field{min-width:0}.ha-vacuum-scheduler-frequency-control{justify-content:space-between;align-items:center;gap:6px;display:flex}.ha-vacuum-scheduler-frequency-stepper{grid-template-columns:24px 42px 24px;min-width:0;display:grid}.ha-vacuum-scheduler-number-stepper-root{display:contents}.ha-vacuum-scheduler-frequency-field button,.ha-vacuum-scheduler-room-schedule-field button{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;border-radius:0;justify-content:center;align-items:center;width:24px;min-width:0;height:24px;padding:0;display:flex}.ha-vacuum-scheduler-frequency-stepper button:first-child{border-radius:6px 0 0 6px}.ha-vacuum-scheduler-frequency-stepper button:last-child{border-inline-start:0;border-radius:0 6px 6px 0}.ha-vacuum-scheduler-frequency-field button:disabled,.ha-vacuum-scheduler-frequency-field button[data-disabled],.ha-vacuum-scheduler-room-schedule-field button:disabled,.ha-vacuum-scheduler-room-schedule-field button[data-disabled]{cursor:default;opacity:.45}.ha-vacuum-scheduler-frequency-field button ha-icon,.ha-vacuum-scheduler-room-schedule-field button ha-icon{--mdc-icon-size:16px}.ha-vacuum-scheduler-frequency-field input,.ha-vacuum-scheduler-room-schedule-field input{appearance:textfield;background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;text-align:center;border-inline-start:0;border-radius:0;width:42px;min-width:0;height:24px;padding:0 4px;font-size:13px}.ha-vacuum-scheduler-frequency-field input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-frequency-field input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-room-schedule-field input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-room-schedule-field input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-control-label{color:var(--secondary-text-color);white-space:nowrap;font-size:11px;font-weight:600;line-height:1}.ha-vacuum-scheduler-segment-group{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:7px;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;min-width:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-segment-group button{appearance:none;border:0;border-inline-end:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;background:0 0;justify-content:center;align-items:center;gap:3px;min-width:0;min-height:24px;padding:0 5px;font-size:12px;font-weight:600;display:flex}.ha-vacuum-scheduler-segment-group button:last-child{border-inline-end:0}.ha-vacuum-scheduler-segment-group button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-segment-group button[data-pressed]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-segment-group button:disabled,.ha-vacuum-scheduler-segment-group button[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-segment-group ha-icon{--mdc-icon-size:16px;flex:none}.ha-vacuum-scheduler-mode-segments ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-add-btn{appearance:none;color:var(--secondary-text-color);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:none;justify-content:center;align-items:center;width:32px;min-width:0;height:32px;padding:0;display:flex}.ha-vacuum-scheduler-add-btn:hover{background:var(--secondary-background-color)}.ha-vacuum-scheduler-add-btn:disabled{cursor:default;opacity:.45}.ha-vacuum-scheduler-add-btn ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-schedule-list{gap:8px;display:grid}.ha-vacuum-scheduler-schedule-rows{gap:8px;width:100%;min-height:48px;margin:0;padding:0;list-style:none;display:grid}.ha-vacuum-scheduler-schedule-item{border:1px solid var(--divider-color);border-radius:8px;grid-template-columns:20px 48px minmax(0,1fr) minmax(88px,108px) 32px;align-items:center;gap:6px;min-width:0;min-height:42px;padding:5px 7px;list-style:none;display:grid}.ha-vacuum-scheduler-schedule-days,.ha-vacuum-scheduler-schedule-time{background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;border-radius:6px;width:100%;min-width:0;min-height:30px;font-size:13px}.ha-vacuum-scheduler-schedule-days{grid-template-columns:repeat(7,minmax(0,1fr));padding:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-schedule-days button{appearance:none;border:0;border-right:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;background:0 0;justify-content:center;align-items:center;min-width:0;min-height:28px;padding:0;font-size:11px;font-weight:700;line-height:1;display:flex}.ha-vacuum-scheduler-schedule-days button:last-child{border-right:0}.ha-vacuum-scheduler-schedule-days button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-schedule-days button[data-pressed]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-schedule-days button:disabled,.ha-vacuum-scheduler-schedule-days button[data-disabled]{cursor:default}.ha-vacuum-scheduler-ui-tooltip-positioner{z-index:20}.ha-vacuum-scheduler-ui-tooltip{background:var(--primary-text-color,#1c1c1c);color:var(--card-background-color,#fff);font:inherit;pointer-events:none;border-radius:5px;max-width:220px;padding:5px 7px;font-size:11px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-schedule-time{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:2px;height:30px;padding:0 5px;display:grid}.ha-vacuum-scheduler-schedule-time input{appearance:textfield;color:var(--primary-text-color);font:inherit;text-align:center;background:0 0;border:0;min-width:0;height:100%;padding:0;font-size:13px;font-weight:700}.ha-vacuum-scheduler-schedule-time input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-schedule-time input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-schedule-time input:focus{outline:0}.ha-vacuum-scheduler-schedule-time:focus-within{border-color:var(--primary-color)}.ha-vacuum-scheduler-schedule-time span{color:var(--secondary-text-color);font-size:13px;font-weight:700;line-height:1}.ha-vacuum-scheduler-drag-handle{color:var(--secondary-text-color);cursor:grab;background:0 0;border:0;justify-content:center;min-width:20px;padding:0;display:inline-flex}.ha-vacuum-scheduler-drag-handle ha-icon{--mdc-icon-size:18px;pointer-events:none}.ha-vacuum-scheduler-drag-handle:hover,.ha-vacuum-scheduler-drag-handle:focus-visible{color:var(--primary-text-color)}.ha-vacuum-scheduler-drag-handle:active{cursor:grabbing}.ha-vacuum-scheduler-schedule-enabled{justify-self:center;min-width:0;max-width:48px}.ha-vacuum-scheduler-delete-btn{appearance:none;color:var(--error-color);cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;justify-self:center;align-items:center;width:32px;min-width:0;height:32px;padding:0;display:flex}.ha-vacuum-scheduler-delete-btn:hover{background:color-mix(in srgb, var(--error-color) 10%, transparent)}.ha-vacuum-scheduler-delete-btn:disabled{cursor:default;opacity:.45}.ha-vacuum-scheduler-delete-btn ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-schedule-error{color:var(--error-color);margin:0;font-size:12px}@media (width<=760px){.ha-vacuum-scheduler-section-head{flex-direction:column;align-items:stretch}[data-layout-id=schedule-section]>.ha-vacuum-scheduler-section-head,[data-layout-id=current-run]>.ha-vacuum-scheduler-section-head,[data-layout-id=rooms-section]>.ha-vacuum-scheduler-section-head{flex-direction:row;align-items:center}[data-layout-id=schedule-section] .ha-vacuum-scheduler-add-btn{margin-left:auto}.ha-vacuum-scheduler-rooms{grid-template-columns:1fr}.ha-vacuum-scheduler-room-controls{grid-template-columns:repeat(2,minmax(0,1fr))}.ha-vacuum-scheduler-schedule-item{grid-template-columns:20px 48px minmax(0,1fr) 32px}.ha-vacuum-scheduler-schedule-days{grid-area:2/1/auto/-1}.ha-vacuum-scheduler-schedule-time{grid-area:1/3}.ha-vacuum-scheduler-delete-btn,.ha-vacuum-scheduler-drag-handle,.ha-vacuum-scheduler-schedule-enabled{grid-row:1}}@media (width<=420px){.ha-vacuum-scheduler-room-controls{grid-template-columns:1fr}.ha-vacuum-scheduler-compact-field{grid-template-columns:58px minmax(0,1fr)}.ha-vacuum-scheduler-frequency-stepper{grid-template-columns:28px 64px 28px}.ha-vacuum-scheduler-frequency-field button{width:28px}.ha-vacuum-scheduler-frequency-field input{width:64px}}.ha-vacuum-scheduler-cleaning-plan-card{color:var(--ha-color-text-primary,var(--primary-text-color));font-family:var(--ha-font-family-body,Roboto, \"Noto Sans\", sans-serif);gap:var(--ha-space-3,12px);padding:var(--ha-space-4,16px);position:relative}.ha-vacuum-scheduler-cleaning-plan-card,.ha-vacuum-scheduler-cleaning-plan-card *{box-sizing:border-box}.ha-vacuum-scheduler-cleaning-plan-card [data-layout-id=current-run],.ha-vacuum-scheduler-cleaning-plan-card>.ha-vacuum-scheduler-view-frame{flex-direction:column;flex:auto;min-height:0;display:flex}.ha-vacuum-scheduler-card-header{align-items:center;gap:var(--ha-space-2,8px);grid-template-columns:minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-card-header-copy{min-width:0}.ha-vacuum-scheduler-card-header-copy h2,.ha-vacuum-scheduler-card-header-copy p{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.ha-vacuum-scheduler-card-header-copy p,.ha-vacuum-scheduler-view-head-copy p{color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-card-header-actions,.ha-vacuum-scheduler-view-head-actions,.ha-vacuum-scheduler-timeline-main,.ha-vacuum-scheduler-timeline-side,.ha-vacuum-scheduler-footer-actions,.ha-vacuum-scheduler-inline-error-actions{align-items:center;gap:var(--ha-space-2,8px);display:flex}.ha-vacuum-scheduler-card-header-actions,.ha-vacuum-scheduler-view-head-actions{flex:none;justify-content:flex-end}.ha-vacuum-scheduler-icon-button{appearance:none;color:var(--ha-color-text-secondary,var(--secondary-text-color));cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;min-width:0;padding:0;display:inline-flex}.ha-vacuum-scheduler-icon-button:hover{background:var(--ha-color-fill-neutral-normal-hover,var(--secondary-background-color));color:var(--ha-color-text-primary,var(--primary-text-color))}.ha-vacuum-scheduler-touch-button{width:40px;height:40px}.ha-vacuum-scheduler-touch-button ha-icon{--mdc-icon-size:21px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-primary,var(--primary-text-color));height:40px;padding:0 var(--ha-space-3,12px);justify-content:center;align-items:center;gap:5px;font-size:12px;display:inline-flex}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button:hover{background:var(--ha-color-fill-neutral-normal-hover,var(--secondary-background-color));border-color:var(--ha-color-border-neutral-normal,var(--divider-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button:disabled{color:var(--ha-color-text-disabled,var(--disabled-text-color));opacity:.55}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-primary-action{background:var(--ha-color-fill-primary-loud-resting,var(--primary-color));border-color:var(--ha-color-border-primary-loud,var(--primary-color));color:var(--ha-color-on-primary-loud,var(--text-primary-color,#fff))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-primary-action:hover{background:var(--ha-color-fill-primary-loud-hover,var(--primary-color));border-color:var(--ha-color-border-primary-loud,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-danger-action{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));border-color:var(--ha-color-border-danger-normal,var(--error-color));color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-view-frame{align-self:stretch;gap:var(--ha-space-3,12px);flex-direction:column;min-width:0;min-height:100%;display:flex}.ha-vacuum-scheduler-view-head{align-items:center;gap:var(--ha-space-2,8px);grid-template-columns:40px minmax(0,1fr) auto;min-height:44px;display:grid}.ha-vacuum-scheduler-view-head-copy{min-width:0}.ha-vacuum-scheduler-view-head-copy h3,.ha-vacuum-scheduler-view-head-copy p{margin:0}.ha-vacuum-scheduler-view-head-copy h3{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px}.ha-vacuum-scheduler-view-head-copy p{font-size:12px}.ha-vacuum-scheduler-view-scroll{align-content:start;gap:var(--ha-space-3,12px);flex:auto;min-width:0;min-height:0;display:grid}.ha-vacuum-scheduler-footer-actions{padding-top:var(--ha-space-2,8px);flex-wrap:wrap;justify-content:flex-end;margin-top:auto}.ha-vacuum-scheduler-flow-actions{grid-template-columns:repeat(auto-fit,minmax(120px,1fr));width:100%;display:grid}.ha-vacuum-scheduler-flow-actions .ha-vacuum-scheduler-action-button{width:100%;height:44px}.ha-vacuum-scheduler-run-actions{grid-template-columns:repeat(3,minmax(0,1fr))}.ha-vacuum-scheduler-plan-summary{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-secondary,var(--secondary-text-color));align-items:center;gap:var(--ha-space-2,8px);border:1px solid #0000;justify-content:space-between;min-height:42px;padding:0 10px;font-size:12px;display:flex}.ha-vacuum-scheduler-plan-summary>span{align-items:center;gap:6px;min-width:0;display:flex}.ha-vacuum-scheduler-plan-summary>span:last-child{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.ha-vacuum-scheduler-plan-summary strong{color:var(--ha-color-text-primary,var(--primary-text-color))}.ha-vacuum-scheduler-plan-summary ha-icon{--mdc-icon-size:18px;color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-next-cleanup{border-top:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));align-items:center;gap:var(--ha-space-3,12px);min-height:44px;padding-top:var(--ha-space-2,8px);justify-content:space-between;display:flex}.ha-vacuum-scheduler-next-cleanup>div{align-items:baseline;gap:var(--ha-space-1,4px) var(--ha-space-2,8px);flex-wrap:wrap;min-width:0;display:flex}.ha-vacuum-scheduler-next-cleanup span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-next-cleanup strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px;font-weight:500}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head{margin-bottom:var(--ha-space-2,8px);flex-direction:row;align-items:center}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head>div{min-width:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head-actions-only{justify-content:flex-end}.ha-vacuum-scheduler-active-queue-head p{font-size:12px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-list{gap:6px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border-radius:var(--ha-border-radius-md,8px);gap:var(--ha-space-2,8px);min-height:52px;padding:var(--ha-space-2,8px);border:1px solid #0000}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-running,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-queued{border-color:var(--ha-color-border-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-main{min-width:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-copy strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px;font-weight:600}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-copy span{color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-badge{background:var(--ha-color-fill-primary-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-status-failed{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-queue-step-editable{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr) 40px;display:grid}.ha-vacuum-scheduler-queue-step:not(.ha-vacuum-scheduler-queue-step-editable){grid-template-columns:minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-active-step-actions{gap:var(--ha-space-1,4px);display:flex}.ha-vacuum-scheduler-active-step-actions .ha-vacuum-scheduler-action-button{height:36px;padding-inline:var(--ha-space-2,8px)}.ha-vacuum-scheduler-queue-step[data-dragging=true],.ha-vacuum-scheduler-plan-step[data-dragging=true]{box-shadow:var(--ha-card-box-shadow,0 4px 12px #0000002e);opacity:.82;z-index:2}.ha-vacuum-scheduler-plan-step{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-icon{--mdc-icon-size:25px}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-side{flex-wrap:nowrap;gap:0}.ha-vacuum-scheduler-sort-handle{touch-action:none;border-radius:50%;justify-content:center;align-items:center;width:40px;height:40px}.ha-vacuum-scheduler-sort-handle ha-icon{--mdc-icon-size:22px}.ha-vacuum-scheduler-selected-room-row{border-color:var(--ha-color-border-primary-normal,var(--primary-color));grid-template-columns:40px minmax(0,1fr) 40px;display:grid}.ha-vacuum-scheduler-settings-order-row{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr);display:grid}.ha-vacuum-scheduler-available-room-row{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color))}.ha-vacuum-scheduler-picker-section{gap:6px;display:grid}.ha-vacuum-scheduler-picker-section .ha-vacuum-scheduler-section-head{margin-bottom:0}.ha-vacuum-scheduler-compact-empty{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px dashed var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-secondary,var(--secondary-text-color));min-height:44px;padding:var(--ha-space-2,8px) 10px;align-items:center;font-size:12px;display:flex}.ha-vacuum-scheduler-plan-editor{gap:var(--ha-space-2,8px);display:grid}.ha-vacuum-scheduler-plan-editor .ha-vacuum-scheduler-compact-field{grid-template-columns:74px minmax(0,1fr);min-height:52px}.ha-vacuum-scheduler-touch-segments button{min-height:40px}.ha-vacuum-scheduler-inline-error{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-danger-normal,var(--error-color));border-radius:var(--ha-border-radius-md,8px);gap:var(--ha-space-2,8px);padding:10px;display:grid}.ha-vacuum-scheduler-inline-error-copy{align-items:flex-start;gap:var(--ha-space-2,8px);display:flex}.ha-vacuum-scheduler-inline-error-copy>ha-icon{--mdc-icon-size:22px;color:var(--ha-color-on-danger-normal,var(--error-color));flex:none}.ha-vacuum-scheduler-inline-error-copy>div{gap:2px;display:grid}.ha-vacuum-scheduler-inline-error-copy strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px}.ha-vacuum-scheduler-inline-error-copy span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-inline-error-actions{flex-wrap:wrap;justify-content:flex-end}.ha-vacuum-scheduler-confirmation-backdrop,.ha-vacuum-scheduler-confirmation-viewport{position:absolute;inset:0}.ha-vacuum-scheduler-confirmation-backdrop{background:var(--ha-color-overlay-backdrop,#00000070);border-radius:var(--ha-card-border-radius,var(--ha-border-radius-lg,12px));z-index:30}.ha-vacuum-scheduler-confirmation-viewport{padding:var(--ha-space-4,16px);z-index:31;justify-content:center;align-items:center;display:flex}.ha-vacuum-scheduler-confirmation-dialog{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border:1px solid var(--ha-color-border-neutral-normal,var(--divider-color));border-radius:var(--ha-border-radius-lg,12px);box-shadow:var(--ha-card-box-shadow,0 8px 24px #0000003d);gap:var(--ha-space-3,12px);max-width:320px;padding:var(--ha-space-4,16px);width:100%;display:grid}.ha-vacuum-scheduler-confirmation-dialog>ha-icon{--mdc-icon-size:28px;color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-confirmation-copy{gap:var(--ha-space-1,4px);display:grid}.ha-vacuum-scheduler-confirmation-title,.ha-vacuum-scheduler-confirmation-description{margin:0}.ha-vacuum-scheduler-confirmation-title{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px;font-weight:600}.ha-vacuum-scheduler-confirmation-description{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:13px;line-height:1.4}.ha-vacuum-scheduler-confirmation-actions{gap:var(--ha-space-2,8px);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.ha-vacuum-scheduler-confirmation-actions .ha-vacuum-scheduler-action-button{width:100%;height:44px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-confirm-action{background:var(--ha-color-fill-danger-loud-resting,var(--error-color));border-color:var(--ha-color-border-danger-loud,var(--error-color));color:var(--ha-color-on-danger-loud,#fff)}.ha-vacuum-scheduler-settings-tabs{z-index:2;position:sticky;top:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group{background:var(--ha-color-form-background,var(--secondary-background-color));border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button[data-pressed]{background:var(--ha-color-fill-primary-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border:0;border-bottom:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:0;min-height:48px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs button{color:var(--ha-color-text-secondary,var(--secondary-text-color));min-height:48px;padding:0 var(--ha-space-3,12px);background:0 0;border:0;border-bottom:3px solid #0000;border-radius:0;font-size:14px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs button[data-pressed]{border-bottom-color:var(--ha-color-border-primary-normal,var(--primary-color));color:var(--ha-color-on-primary-normal,var(--primary-color));background:0 0}.ha-vacuum-scheduler-settings-rooms,.ha-vacuum-scheduler-settings-rooms .ha-vacuum-scheduler-rooms{gap:var(--ha-space-2,8px);display:grid}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border-color:var(--ha-card-border-color,var(--ha-color-border-neutral-quiet,var(--divider-color)));border-radius:var(--ha-card-border-radius,var(--ha-border-radius-lg,12px));gap:0;padding:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-head{min-height:52px;padding:0 var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-title span{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px}.ha-vacuum-scheduler-room-settings-meta{gap:var(--ha-space-2,8px);grid-template-columns:repeat(2,auto);display:grid}.ha-vacuum-scheduler-room-settings-meta>span{justify-items:end;line-height:1.2;display:grid}.ha-vacuum-scheduler-room-settings-meta small{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:10px}.ha-vacuum-scheduler-room-settings-meta strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:11px;font-weight:500}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-controls{padding-bottom:var(--ha-space-1,4px);grid-template-columns:minmax(0,1fr);gap:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-compact-field{min-height:52px;padding:6px var(--ha-space-3,12px);background:0 0;border-radius:0;grid-template-columns:82px minmax(0,1fr)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-segment-group button{min-height:40px;padding-inline:var(--ha-space-1,4px);font-size:13px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-stepper{grid-template-columns:40px 56px 40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-control{justify-content:flex-end}.ha-vacuum-scheduler-room-schedule-control{align-items:center;gap:var(--ha-space-1,4px);justify-content:flex-end;min-width:0;display:flex}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field{grid-template-columns:74px minmax(0,1fr)}.ha-vacuum-scheduler-room-schedule-control .ha-vacuum-scheduler-room-enabled-switch{margin-inline:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field .ha-vacuum-scheduler-frequency-stepper{grid-template-columns:30px 40px 30px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field button{width:30px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field input,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-field button{width:40px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-field input{width:56px;height:40px}.ha-vacuum-scheduler-settings-preferences{gap:var(--ha-space-3,12px);display:grid}.ha-vacuum-scheduler-preference-row{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);align-items:center;gap:var(--ha-space-3,12px);min-height:56px;padding:var(--ha-space-2,8px) var(--ha-space-3,12px);justify-content:space-between;display:flex}.ha-vacuum-scheduler-preference-row>div{gap:2px;display:grid}.ha-vacuum-scheduler-preference-row strong{font-size:13px}.ha-vacuum-scheduler-preference-row span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-strategy-field{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);min-height:56px;padding:var(--ha-space-2,8px) var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-rows{gap:var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-item{gap:var(--ha-space-2,8px);grid-template-columns:40px 48px minmax(0,1fr) 40px;padding:10px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-add-btn,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-delete-btn,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-item>.ha-vacuum-scheduler-drag-handle{align-items:center;width:40px;min-width:40px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-days button,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-time{min-height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-time{grid-area:1/3;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-days{grid-area:2/1/auto/-1}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch{background:var(--ha-color-fill-neutral-loud-resting,var(--switch-unchecked-track-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch:checked,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch[data-checked]{background:var(--ha-color-fill-primary-loud-resting,var(--switch-checked-track-color))}@media (width<=520px){.ha-vacuum-scheduler-cleaning-plan-card{gap:var(--ha-space-3,12px);padding:var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button{padding-inline:var(--ha-space-2,8px)}.ha-vacuum-scheduler-card-header-actions{gap:var(--ha-space-1,4px)}.ha-vacuum-scheduler-plan-step{grid-template-columns:40px minmax(0,1fr)}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-side{grid-column:2;justify-self:end}.ha-vacuum-scheduler-queue-step.ha-vacuum-scheduler-running{grid-template-columns:minmax(0,1fr)}.ha-vacuum-scheduler-queue-step.ha-vacuum-scheduler-running .ha-vacuum-scheduler-timeline-side{justify-self:stretch}.ha-vacuum-scheduler-active-step-actions,.ha-vacuum-scheduler-active-step-actions .ha-vacuum-scheduler-action-button{flex:1 1 0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-head{padding-block:var(--ha-space-2,8px);align-items:flex-start}.ha-vacuum-scheduler-room-settings-meta{gap:var(--ha-space-1,4px)}}";
//#endregion
//#region src/ha-client.ts
async function un(e, t) {
	let n = e?.connection;
	if (!n?.sendMessagePromise) throw Error("Home Assistant websocket API is unavailable.");
	return await n.sendMessagePromise({
		type: "vacuum_scheduler/get_state",
		...t === void 0 ? {} : { scheduler_id: t }
	});
}
async function dn(e) {
	let t = e?.connection;
	if (!t?.sendMessagePromise) throw Error("Home Assistant websocket API is unavailable.");
	return await t.sendMessagePromise({ type: "vacuum_scheduler/list" });
}
async function fn(e, t, n) {
	let r = e?.connection;
	if (!r?.sendMessagePromise) throw Error("Home Assistant websocket API is unavailable.");
	return await r.sendMessagePromise({
		...t,
		...n === void 0 ? {} : { scheduler_id: n }
	});
}
//#endregion
//#region src/state/backends/home-assistant-scheduler-backend.ts
var pn = (e, t) => t ? e.find((e) => e.scheduler_id === t || e.entity_id === t)?.scheduler_id ?? e[0]?.scheduler_id : e[0]?.scheduler_id, mn = class {
	constructor(e, t) {
		this.listeners = /* @__PURE__ */ new Set(), this.getState = () => this.state, this.updateHass = (e) => {
			this.hass = e, this.resolveAndPublishState();
		}, this.subscribe = (e) => (this.listeners.add(e), e(this.state), () => {
			this.listeners.delete(e);
		}), this.hass = e, this.config = b(t), this.state = this.resolveFromHassState(this.config.selected_scheduler_id);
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
		return await fn(this.hass, {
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
		let n = await fn(this.hass, t, e);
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
			!r || !a || i.set(r, {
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
		let a = pn(r, e ?? this.config.selected_scheduler_id), o = a === void 0 ? void 0 : this.resolveSchedulerState(t, r, a), s = o === void 0 ? "Selected scheduler is unavailable." : void 0;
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
}, hn = /* @__PURE__ */ a(((e) => {
	var t = (J(), c(ot));
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useSyncExternalStore, a = t.useRef, o = t.useEffect, s = t.useMemo, l = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, c, u) {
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
					if (i = !0, a = e, e = c(e), u !== void 0 && f.hasValue) {
						var t = f.value;
						if (u(t, e)) return o = t;
					}
					return o = e;
				}
				if (t = o, r(a, e)) return t;
				var n = c(e);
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
			c,
			u
		]);
		var p = i(e, d[0], d[1]);
		return o(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), l(p), p;
	};
})), gn = (/* @__PURE__ */ a(((e, t) => {
	t.exports = hn();
})))(), _n = [
	["monday", "Mon"],
	["tuesday", "Tue"],
	["wednesday", "Wed"],
	["thursday", "Thu"],
	["friday", "Fri"],
	["saturday", "Sat"],
	["sunday", "Sun"]
], vn = [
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
], yn = [
	1,
	2,
	3,
	4
], bn = [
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
], xn = [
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
], Sn = [{
	label: "Mop each room",
	value: "per_room"
}, {
	label: "Mop after all",
	value: "after_all"
}];
function Cn(e) {
	if (Array.isArray(e.days)) return e.days;
	let t = e.day;
	return t ? [t] : [];
}
function wn(e) {
	let t = e.trim().match(/^(\d{1,2}):?(\d{2})$/);
	if (!t) return "10:00";
	let n = Math.min(23, Math.max(0, Number(t[1]))), r = Math.min(59, Math.max(0, Number(t[2])));
	return `${n.toString().padStart(2, "0")}:${r.toString().padStart(2, "0")}`;
}
function Tn(e, t) {
	let [n = "10", r = "00"] = wn(e).split(":");
	return t === "hour" ? n : r;
}
function En(e) {
	return vn.find((t) => t.value === e) ?? vn[2];
}
function Dn(e) {
	return e === "vacuum" ? "Vac" : e === "mop" ? "Mop" : e === "mop_after_vacuum" ? "M+V" : "V+M";
}
function On(e) {
	return e ? e.slice(0, 10) : "Never";
}
function kn(e, t, n) {
	return e.slice(0, t + 1).filter((e) => e.kind === "mop" && e.room_id === n).length;
}
function An(e, t) {
	return e.kind === "vacuum" ? `Vacuum ×${e.iterations} · suction ${e.suction_level}` : `Mop pass ${t} · water ${e.water_volume}`;
}
function jn(e) {
	switch (e) {
		case "pending": return "pending";
		case "running": return "cleaning";
		case "done": return "done";
		case "skipped": return "skipped";
		case "cancelled": return "cancelled";
		case "failed": return "failed";
	}
}
function Mn(e) {
	switch (e) {
		case "done": return "mdi:check-circle";
		case "skipped": return "mdi:skip-next-circle";
		case "cancelled": return "mdi:close-circle";
		case "failed": return "mdi:alert-circle";
		case "running": return "mdi:play-circle";
		case "pending": return "mdi:circle-outline";
	}
}
function Nn(e) {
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
//#endregion
//#region node_modules/.pnpm/preact@10.29.1/node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
Ae();
var Pn = 0;
Array.isArray;
function Y(e, t, n, r, i, a) {
	t ||= {};
	var o, s, c = t;
	if ("ref" in c) for (s in c = {}, t) s == "ref" ? o = t[s] : c[s] = t[s];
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
		constructor: void 0,
		__v: --Pn,
		__i: -1,
		__u: 0,
		__source: i,
		__self: a
	};
	if (typeof e == "function" && (o = e.defaultProps)) for (s in o) c[s] === void 0 && (c[s] = o[s]);
	return H.vnode && H.vnode(l), l;
}
//#endregion
//#region src/state/vacuum-scheduler-store.tsx
J();
var Fn = "10:00", In = "monday";
function Ln() {
	return `schedule-${crypto.randomUUID()}`;
}
var Rn = de(void 0);
function zn(e) {
	return e.map((e) => ({
		...e,
		days: [...e.days]
	}));
}
function Bn(e) {
	let t = /* @__PURE__ */ new Set(), n = null, r = {
		config: b(void 0),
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
		if (!t) {
			a(() => ({ errorMessage: "No vacuum scheduler selected." }));
			return;
		}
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
	}, d = async (t) => await u((n) => e.updateGlobal(n, t)), f = async (e) => await d({ mop_after_vacuum_strategy: e }), p = async (t, n) => await u((r) => e.updateRoom(r, t.id, n)), m = async (e, t, n) => {
		let r = {};
		return r[t] = n, await p(e, r);
	}, h = async (e) => await d({ room_order: e }), g = async (e, t) => await p(e, { frequency_days: Math.max(1, e.frequency_days + t) }), _ = async (t) => await u((n) => e.markRoomClean(n, t.id)), v = async (t) => await u((n) => e.skipRoomToday(n, t.id)), y = async () => await u((t) => e.dismissToday(t)), x = async (t) => {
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
		let t = await x(e);
		return t.length === 0 ? void 0 : await S("custom", t);
	}, w = async () => {
		let e = await x(r.schedulerState?.due_room_ids ?? []);
		return e.length === 0 ? void 0 : await S("due", e);
	}, T = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((r) => e.appendSteps(r, n, t));
	}, E = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((r) => e.reorderPendingSteps(r, n, t));
	}, D = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((r) => e.removePendingStep(r, n, t));
	}, O = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((r) => e.skipCurrentStep(r, n, t));
	}, k = async (t) => {
		let n = r.schedulerState?.active_run?.run_id;
		if (!n) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((r) => e.markCurrentStepDone(r, n, t));
	}, A = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((n) => e.pauseActiveRun(n, t));
	}, j = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((n) => e.resumeActiveRun(n, t));
	}, M = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((n) => e.cancelActiveRun(n, t));
	}, N = async () => {
		let t = r.schedulerState?.active_run?.run_id;
		if (!t) {
			a(() => ({ errorMessage: "No cleaning run is active." }));
			return;
		}
		return await u((n) => e.sendVacuumHome(n, t));
	}, P = async (e) => await d({ schedule: zn(e) }), ee = {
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
		previewPlan: x,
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
			addSchedule: async () => await P([...zn(r.schedulerState?.schedule ?? []), {
				id: Ln(),
				enabled: !0,
				days: [In],
				time: Fn
			}]),
			removeSchedule: async (e) => await P(zn(r.schedulerState?.schedule ?? []).filter((t) => t.id !== e)),
			reorderSchedule: async (e, t) => {
				let n = zn(r.schedulerState?.schedule ?? []), i = n.findIndex((t) => t.id === e), a = n.findIndex((e) => e.id === t);
				if (i === -1 || a === -1 || i === a) return r.schedulerState;
				let o = [...n], s = o.splice(i, 1)[0];
				return s ? (o.splice(a, 0, s), await P(o)) : r.schedulerState;
			},
			toggleScheduleDay: async (e, t) => await P(zn(r.schedulerState?.schedule ?? []).map((n) => {
				if (n.id !== e) return n;
				let r = new Set(n.days);
				return r.has(t) ? r.delete(t) : r.add(t), {
					...n,
					days: [...r]
				};
			})),
			updateScheduleEnabled: async (e, t) => await P(zn(r.schedulerState?.schedule ?? []).map((n) => n.id === e ? {
				...n,
				enabled: t
			} : n)),
			updateScheduleTimePart: async (e, t, n) => await P(zn(r.schedulerState?.schedule ?? []).map((r) => {
				if (r.id !== e) return r;
				let [i, a] = wn(r.time).split(":");
				return {
					...r,
					time: t === "hour" ? `${Tn(n, "hour")}:${a}` : `${i}:${Tn(n, "minute")}`
				};
			}))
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
		actions: ee
	};
}
function Vn({ store: e, children: t }) {
	return /* @__PURE__ */ Y(Rn.Provider, {
		value: e,
		children: t
	});
}
function Hn() {
	let e = Fe(Rn);
	if (!e) throw Error("useVacuumSchedulerCardStore must be used within VacuumSchedulerCardStoreProvider");
	return e;
}
function Un(e, t) {
	let n = Hn();
	return (0, gn.useSyncExternalStoreWithSelector)(n.subscribe, n.getSnapshot, void 0, e, t);
}
//#endregion
//#region node_modules/.pnpm/@dnd-kit+utilities@3.2.2_@preact+compat@18.3.2_preact@10.29.1_/node_modules/@dnd-kit/utilities/dist/utilities.esm.js
J();
function Wn() {
	var e = [...arguments];
	return K(() => (t) => {
		e.forEach((e) => e(t));
	}, e);
}
var Gn = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function Kn(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function qn(e) {
	return "nodeType" in e;
}
function Jn(e) {
	return e ? Kn(e) ? e : qn(e) ? e.ownerDocument?.defaultView ?? window : window : window;
}
function Yn(e) {
	let { Document: t } = Jn(e);
	return e instanceof t;
}
function Xn(e) {
	return Kn(e) ? !1 : e instanceof Jn(e).HTMLElement;
}
function Zn(e) {
	return e instanceof Jn(e).SVGElement;
}
function Qn(e) {
	return e ? Kn(e) ? e.document : qn(e) ? Yn(e) ? e : Xn(e) || Zn(e) ? e.ownerDocument : document : document : document;
}
var $n = Gn ? Ne : W;
function er(e) {
	let t = G(e);
	return $n(() => {
		t.current = e;
	}), q(function() {
		var e = [...arguments];
		return t.current == null ? void 0 : t.current(...e);
	}, []);
}
function tr() {
	let e = G(null);
	return [q((t, n) => {
		e.current = setInterval(t, n);
	}, []), q(() => {
		e.current !== null && (clearInterval(e.current), e.current = null);
	}, [])];
}
function nr(e, t) {
	t === void 0 && (t = [e]);
	let n = G(e);
	return $n(() => {
		n.current !== e && (n.current = e);
	}, t), n;
}
function rr(e, t) {
	let n = G();
	return K(() => {
		let t = e(n.current);
		return n.current = t, t;
	}, [...t]);
}
function ir(e) {
	let t = er(e), n = G(null);
	return [n, q((e) => {
		e !== n.current && t?.(e, n.current), n.current = e;
	}, [])];
}
function ar(e) {
	let t = G();
	return W(() => {
		t.current = e;
	}, [e]), t.current;
}
var or = {};
function sr(e, t) {
	return K(() => {
		if (t) return t;
		let n = or[e] == null ? 0 : or[e] + 1;
		return or[e] = n, e + "-" + n;
	}, [e, t]);
}
function cr(e) {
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
var lr = /* @__PURE__ */ cr(1), ur = /* @__PURE__ */ cr(-1);
function dr(e) {
	return "clientX" in e && "clientY" in e;
}
function fr(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = Jn(e.target);
	return t && e instanceof t;
}
function pr(e) {
	if (!e) return !1;
	let { TouchEvent: t } = Jn(e.target);
	return t && e instanceof t;
}
function mr(e) {
	if (pr(e)) {
		if (e.touches && e.touches.length) {
			let { clientX: t, clientY: n } = e.touches[0];
			return {
				x: t,
				y: n
			};
		} else if (e.changedTouches && e.changedTouches.length) {
			let { clientX: t, clientY: n } = e.changedTouches[0];
			return {
				x: t,
				y: n
			};
		}
	}
	return dr(e) ? {
		x: e.clientX,
		y: e.clientY
	} : null;
}
var hr = /* @__PURE__ */ Object.freeze({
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
		if (e) return [hr.Translate.toString(e), hr.Scale.toString(e)].join(" ");
	} },
	Transition: { toString(e) {
		let { property: t, duration: n, easing: r } = e;
		return t + " " + n + "ms " + r;
	} }
}), gr = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function _r(e) {
	return e.matches(gr) ? e : e.querySelector(gr);
}
//#endregion
//#region node_modules/.pnpm/@dnd-kit+accessibility@3.1.1_@preact+compat@18.3.2_preact@10.29.1_/node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js
J();
var vr = { display: "none" };
function yr(e) {
	let { id: t, value: n } = e;
	return sn.createElement("div", {
		id: t,
		style: vr
	}, n);
}
function br(e) {
	let { id: t, announcement: n, ariaLiveType: r = "assertive" } = e;
	return sn.createElement("div", {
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
function xr() {
	let [e, t] = U("");
	return {
		announce: q((e) => {
			e != null && t(e);
		}, []),
		announcement: e
	};
}
//#endregion
//#region node_modules/.pnpm/@dnd-kit+core@6.3.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1_/node_modules/@dnd-kit/core/dist/core.esm.js
J();
var Sr = /* @__PURE__ */ de(null);
function Cr(e) {
	let t = Fe(Sr);
	W(() => {
		if (!t) throw Error("useDndMonitor must be used within a children of <DndContext>");
		return t(e);
	}, [e, t]);
}
function wr() {
	let [e] = U(() => /* @__PURE__ */ new Set()), t = q((t) => (e.add(t), () => e.delete(t)), [e]);
	return [q((t) => {
		let { type: n, event: r } = t;
		e.forEach((e) => e[n]?.call(e, r));
	}, [e]), t];
}
var Tr = { draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  " }, Er = {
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
function Dr(e) {
	let { announcements: t = Er, container: n, hiddenTextDescribedById: r, screenReaderInstructions: i = Tr } = e, { announce: a, announcement: o } = xr(), s = sr("DndLiveRegion"), [c, l] = U(!1);
	if (W(() => {
		l(!0);
	}, []), Cr(K(() => ({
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
	let u = sn.createElement(sn.Fragment, null, sn.createElement(yr, {
		id: r,
		value: i.draggable
	}), sn.createElement(br, {
		id: s,
		announcement: o
	}));
	return n ? Tt(u, n) : u;
}
var Or;
(function(e) {
	e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(Or ||= {});
function kr() {}
function Ar(e, t) {
	return K(() => ({
		sensor: e,
		options: t ?? {}
	}), [e, t]);
}
function jr() {
	var e = [...arguments];
	return K(() => [...e].filter((e) => e != null), [...e]);
}
var Mr = /* @__PURE__ */ Object.freeze({
	x: 0,
	y: 0
});
function Nr(e, t) {
	return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function Pr(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return n - r;
}
function Fr(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return r - n;
}
function Ir(e) {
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
function Lr(e, t) {
	if (!e || e.length === 0) return null;
	let [n] = e;
	return t ? n[t] : n;
}
function Rr(e, t, n) {
	return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
		x: t + e.width * .5,
		y: n + e.height * .5
	};
}
var zr = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = Rr(t, t.left, t.top), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = Nr(Rr(r), i);
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return a.sort(Pr);
}, Br = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = Ir(t), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = Ir(r), o = i.reduce((e, t, r) => e + Nr(n[r], t), 0), s = Number((o / 4).toFixed(4));
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: s
				}
			});
		}
	}
	return a.sort(Pr);
};
function Vr(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	if (r < i && n < a) {
		let n = t.width * t.height, r = e.width * e.height, i = o * s, a = i / (n + r - i);
		return Number(a.toFixed(4));
	}
	return 0;
}
var Hr = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = [];
	for (let e of r) {
		let { id: r } = e, a = n.get(r);
		if (a) {
			let n = Vr(a, t);
			n > 0 && i.push({
				id: r,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return i.sort(Fr);
};
function Ur(e, t, n) {
	return {
		...e,
		scaleX: t && n ? t.width / n.width : 1,
		scaleY: t && n ? t.height / n.height : 1
	};
}
function Wr(e, t) {
	return e && t ? {
		x: e.left - t.left,
		y: e.top - t.top
	} : Mr;
}
function Gr(e) {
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
var Kr = /* @__PURE__ */ Gr(1);
function qr(e) {
	if (e.startsWith("matrix3d(")) {
		let t = e.slice(9, -1).split(/, /);
		return {
			x: +t[12],
			y: +t[13],
			scaleX: +t[0],
			scaleY: +t[5]
		};
	} else if (e.startsWith("matrix(")) {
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
function Jr(e, t, n) {
	let r = qr(t);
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
var Yr = { ignoreTransform: !1 };
function Xr(e, t) {
	t === void 0 && (t = Yr);
	let n = e.getBoundingClientRect();
	if (t.ignoreTransform) {
		let { transform: t, transformOrigin: r } = Jn(e).getComputedStyle(e);
		t && (n = Jr(n, t, r));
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
function Zr(e) {
	return Xr(e, { ignoreTransform: !0 });
}
function Qr(e) {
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
function $r(e, t) {
	return t === void 0 && (t = Jn(e).getComputedStyle(e)), t.position === "fixed";
}
function ei(e, t) {
	t === void 0 && (t = Jn(e).getComputedStyle(e));
	let n = /(auto|scroll|overlay)/;
	return [
		"overflow",
		"overflowX",
		"overflowY"
	].some((e) => {
		let r = t[e];
		return typeof r == "string" ? n.test(r) : !1;
	});
}
function ti(e, t) {
	let n = [];
	function r(i) {
		if (t != null && n.length >= t || !i) return n;
		if (Yn(i) && i.scrollingElement != null && !n.includes(i.scrollingElement)) return n.push(i.scrollingElement), n;
		if (!Xn(i) || Zn(i) || n.includes(i)) return n;
		let a = Jn(e).getComputedStyle(i);
		return i !== e && ei(i, a) && n.push(i), $r(i, a) ? n : r(i.parentNode);
	}
	return e ? r(e) : n;
}
function ni(e) {
	let [t] = ti(e, 1);
	return t ?? null;
}
function ri(e) {
	return !Gn || !e ? null : Kn(e) ? e : qn(e) ? Yn(e) || e === Qn(e).scrollingElement ? window : Xn(e) ? e : null : null;
}
function ii(e) {
	return Kn(e) ? e.scrollX : e.scrollLeft;
}
function ai(e) {
	return Kn(e) ? e.scrollY : e.scrollTop;
}
function oi(e) {
	return {
		x: ii(e),
		y: ai(e)
	};
}
var si;
(function(e) {
	e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(si ||= {});
function ci(e) {
	return !Gn || !e ? !1 : e === document.scrollingElement;
}
function li(e) {
	let t = {
		x: 0,
		y: 0
	}, n = ci(e) ? {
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
var ui = {
	x: .2,
	y: .2
};
function di(e, t, n, r, i) {
	let { top: a, left: o, right: s, bottom: c } = n;
	r === void 0 && (r = 10), i === void 0 && (i = ui);
	let { isTop: l, isBottom: u, isLeft: d, isRight: f } = li(e), p = {
		x: 0,
		y: 0
	}, m = {
		x: 0,
		y: 0
	}, h = {
		height: t.height * i.y,
		width: t.width * i.x
	};
	return !l && a <= t.top + h.height ? (p.y = si.Backward, m.y = r * Math.abs((t.top + h.height - a) / h.height)) : !u && c >= t.bottom - h.height && (p.y = si.Forward, m.y = r * Math.abs((t.bottom - h.height - c) / h.height)), !f && s >= t.right - h.width ? (p.x = si.Forward, m.x = r * Math.abs((t.right - h.width - s) / h.width)) : !d && o <= t.left + h.width && (p.x = si.Backward, m.x = r * Math.abs((t.left + h.width - o) / h.width)), {
		direction: p,
		speed: m
	};
}
function fi(e) {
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
function pi(e) {
	return e.reduce((e, t) => lr(e, oi(t)), Mr);
}
function mi(e) {
	return e.reduce((e, t) => e + ii(t), 0);
}
function hi(e) {
	return e.reduce((e, t) => e + ai(t), 0);
}
function gi(e, t) {
	if (t === void 0 && (t = Xr), !e) return;
	let { top: n, left: r, bottom: i, right: a } = t(e);
	ni(e) && (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
		block: "center",
		inline: "center"
	});
}
var _i = [[
	"x",
	["left", "right"],
	mi
], [
	"y",
	["top", "bottom"],
	hi
]], vi = class {
	constructor(e, t) {
		this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
		let n = ti(t), r = pi(n);
		this.rect = { ...e }, this.width = e.width, this.height = e.height;
		for (let [e, t, i] of _i) for (let a of t) Object.defineProperty(this, a, {
			get: () => {
				let t = i(n), o = r[e] - t;
				return this.rect[a] + o;
			},
			enumerable: !0
		});
		Object.defineProperty(this, "rect", { enumerable: !1 });
	}
}, yi = class {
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
function bi(e) {
	let { EventTarget: t } = Jn(e);
	return e instanceof t ? e : Qn(e);
}
function xi(e, t) {
	let n = Math.abs(e.x), r = Math.abs(e.y);
	return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t ? r > t.y : !1;
}
var Si;
(function(e) {
	e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(Si ||= {});
function Ci(e) {
	e.preventDefault();
}
function wi(e) {
	e.stopPropagation();
}
var Ti;
(function(e) {
	e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(Ti ||= {});
var Ei = {
	start: [Ti.Space, Ti.Enter],
	cancel: [Ti.Esc],
	end: [
		Ti.Space,
		Ti.Enter,
		Ti.Tab
	]
}, Di = (e, t) => {
	let { currentCoordinates: n } = t;
	switch (e.code) {
		case Ti.Right: return {
			...n,
			x: n.x + 25
		};
		case Ti.Left: return {
			...n,
			x: n.x - 25
		};
		case Ti.Down: return {
			...n,
			y: n.y + 25
		};
		case Ti.Up: return {
			...n,
			y: n.y - 25
		};
	}
}, Oi = class {
	constructor(e) {
		this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = e;
		let { event: { target: t } } = e;
		this.props = e, this.listeners = new yi(Qn(t)), this.windowListeners = new yi(Jn(t)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
	}
	attach() {
		this.handleStart(), this.windowListeners.add(Si.Resize, this.handleCancel), this.windowListeners.add(Si.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(Si.Keydown, this.handleKeyDown));
	}
	handleStart() {
		let { activeNode: e, onStart: t } = this.props, n = e.node.current;
		n && gi(n), t(Mr);
	}
	handleKeyDown(e) {
		if (fr(e)) {
			let { active: t, context: n, options: r } = this.props, { keyboardCodes: i = Ei, coordinateGetter: a = Di, scrollBehavior: o = "smooth" } = r, { code: s } = e;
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
			} : Mr;
			this.referenceCoordinates ||= l;
			let u = a(e, {
				active: t,
				context: n.current,
				currentCoordinates: l
			});
			if (u) {
				let t = ur(u, l), r = {
					x: 0,
					y: 0
				}, { scrollableAncestors: i } = n.current;
				for (let n of i) {
					let i = e.code, { isTop: a, isRight: s, isLeft: c, isBottom: l, maxScroll: d, minScroll: f } = li(n), p = fi(n), m = {
						x: Math.min(i === Ti.Right ? p.right - p.width / 2 : p.right, Math.max(i === Ti.Right ? p.left : p.left + p.width / 2, u.x)),
						y: Math.min(i === Ti.Down ? p.bottom - p.height / 2 : p.bottom, Math.max(i === Ti.Down ? p.top : p.top + p.height / 2, u.y))
					}, h = i === Ti.Right && !s || i === Ti.Left && !c, g = i === Ti.Down && !l || i === Ti.Up && !a;
					if (h && m.x !== u.x) {
						let e = n.scrollLeft + t.x, a = i === Ti.Right && e <= d.x || i === Ti.Left && e >= f.x;
						if (a && !t.y) {
							n.scrollTo({
								left: e,
								behavior: o
							});
							return;
						}
						a ? r.x = n.scrollLeft - e : r.x = i === Ti.Right ? n.scrollLeft - d.x : n.scrollLeft - f.x, r.x && n.scrollBy({
							left: -r.x,
							behavior: o
						});
						break;
					} else if (g && m.y !== u.y) {
						let e = n.scrollTop + t.y, a = i === Ti.Down && e <= d.y || i === Ti.Up && e >= f.y;
						if (a && !t.x) {
							n.scrollTo({
								top: e,
								behavior: o
							});
							return;
						}
						a ? r.y = n.scrollTop - e : r.y = i === Ti.Down ? n.scrollTop - d.y : n.scrollTop - f.y, r.y && n.scrollBy({
							top: -r.y,
							behavior: o
						});
						break;
					}
				}
				this.handleMove(e, lr(ur(u, this.referenceCoordinates), r));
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
Oi.activators = [{
	eventName: "onKeyDown",
	handler: (e, t, n) => {
		let { keyboardCodes: r = Ei, onActivation: i } = t, { active: a } = n, { code: o } = e.nativeEvent;
		if (r.start.includes(o)) {
			let t = a.activatorNode.current;
			return t && e.target !== t ? !1 : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
		}
		return !1;
	}
}];
function ki(e) {
	return !!(e && "distance" in e);
}
function Ai(e) {
	return !!(e && "delay" in e);
}
var ji = class {
	constructor(e, t, n) {
		n === void 0 && (n = bi(e.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = e, this.events = t;
		let { event: r } = e, { target: i } = r;
		this.props = e, this.events = t, this.document = Qn(i), this.documentListeners = new yi(this.document), this.listeners = new yi(n), this.windowListeners = new yi(Jn(i)), this.initialCoordinates = mr(r) ?? Mr, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
	}
	attach() {
		let { events: e, props: { options: { activationConstraint: t, bypassActivationConstraint: n } } } = this;
		if (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }), this.listeners.add(e.end.name, this.handleEnd), e.cancel && this.listeners.add(e.cancel.name, this.handleCancel), this.windowListeners.add(Si.Resize, this.handleCancel), this.windowListeners.add(Si.DragStart, Ci), this.windowListeners.add(Si.VisibilityChange, this.handleCancel), this.windowListeners.add(Si.ContextMenu, Ci), this.documentListeners.add(Si.Keydown, this.handleKeydown), t) {
			if (n != null && n({
				event: this.props.event,
				activeNode: this.props.activeNode,
				options: this.props.options
			})) return this.handleStart();
			if (Ai(t)) {
				this.timeoutId = setTimeout(this.handleStart, t.delay), this.handlePending(t);
				return;
			}
			if (ki(t)) {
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
		e && (this.activated = !0, this.documentListeners.add(Si.Click, wi, { capture: !0 }), this.removeTextSelection(), this.documentListeners.add(Si.SelectionChange, this.removeTextSelection), t(e));
	}
	handleMove(e) {
		let { activated: t, initialCoordinates: n, props: r } = this, { onMove: i, options: { activationConstraint: a } } = r;
		if (!n) return;
		let o = mr(e) ?? Mr, s = ur(n, o);
		if (!t && a) {
			if (ki(a)) {
				if (a.tolerance != null && xi(s, a.tolerance)) return this.handleCancel();
				if (xi(s, a.distance)) return this.handleStart();
			}
			if (Ai(a) && xi(s, a.tolerance)) return this.handleCancel();
			this.handlePending(a, s);
			return;
		}
		e.cancelable && e.preventDefault(), i(o);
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
		e.code === Ti.Esc && this.handleCancel();
	}
	removeTextSelection() {
		var e;
		(e = this.document.getSelection()) == null || e.removeAllRanges();
	}
}, Mi = {
	cancel: { name: "pointercancel" },
	move: { name: "pointermove" },
	end: { name: "pointerup" }
}, Ni = class extends ji {
	constructor(e) {
		let { event: t } = e, n = Qn(t.target);
		super(e, Mi, n);
	}
};
Ni.activators = [{
	eventName: "onPointerDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
	}
}];
var Pi = {
	move: { name: "mousemove" },
	end: { name: "mouseup" }
}, Fi;
(function(e) {
	e[e.RightClick = 2] = "RightClick";
})(Fi ||= {});
var Ii = class extends ji {
	constructor(e) {
		super(e, Pi, Qn(e.event.target));
	}
};
Ii.activators = [{
	eventName: "onMouseDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return n.button === Fi.RightClick ? !1 : (r?.({ event: n }), !0);
	}
}];
var Li = {
	cancel: { name: "touchcancel" },
	move: { name: "touchmove" },
	end: { name: "touchend" }
}, Ri = class extends ji {
	constructor(e) {
		super(e, Li);
	}
	static setup() {
		return window.addEventListener(Li.move.name, e, {
			capture: !1,
			passive: !1
		}), function() {
			window.removeEventListener(Li.move.name, e);
		};
		function e() {}
	}
};
Ri.activators = [{
	eventName: "onTouchStart",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t, { touches: i } = n;
		return i.length > 1 ? !1 : (r?.({ event: n }), !0);
	}
}];
var zi;
(function(e) {
	e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(zi ||= {});
var Bi;
(function(e) {
	e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(Bi ||= {});
function Vi(e) {
	let { acceleration: t, activator: n = zi.Pointer, canScroll: r, draggingRect: i, enabled: a, interval: o = 5, order: s = Bi.TreeOrder, pointerCoordinates: c, scrollableAncestors: l, scrollableAncestorRects: u, delta: d, threshold: f } = e, p = Ui({
		delta: d,
		disabled: !a
	}), [m, h] = tr(), g = G({
		x: 0,
		y: 0
	}), _ = G({
		x: 0,
		y: 0
	}), v = K(() => {
		switch (n) {
			case zi.Pointer: return c ? {
				top: c.y,
				bottom: c.y,
				left: c.x,
				right: c.x
			} : null;
			case zi.DraggableRect: return i;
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
	}, []), x = K(() => s === Bi.TreeOrder ? [...l].reverse() : l, [s, l]);
	W(() => {
		if (!a || !l.length || !v) {
			h();
			return;
		}
		for (let e of x) {
			if (r?.(e) === !1) continue;
			let n = u[l.indexOf(e)];
			if (!n) continue;
			let { direction: i, speed: a } = di(e, n, v, t, f);
			for (let e of ["x", "y"]) p[e][i[e]] || (a[e] = 0, i[e] = 0);
			if (a.x > 0 || a.y > 0) {
				h(), y.current = e, m(b, o), g.current = a, _.current = i;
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
var Hi = {
	x: {
		[si.Backward]: !1,
		[si.Forward]: !1
	},
	y: {
		[si.Backward]: !1,
		[si.Forward]: !1
	}
};
function Ui(e) {
	let { delta: t, disabled: n } = e, r = ar(t);
	return rr((e) => {
		if (n || !r || !e) return Hi;
		let i = {
			x: Math.sign(t.x - r.x),
			y: Math.sign(t.y - r.y)
		};
		return {
			x: {
				[si.Backward]: e.x[si.Backward] || i.x === -1,
				[si.Forward]: e.x[si.Forward] || i.x === 1
			},
			y: {
				[si.Backward]: e.y[si.Backward] || i.y === -1,
				[si.Forward]: e.y[si.Forward] || i.y === 1
			}
		};
	}, [
		n,
		t,
		r
	]);
}
function Wi(e, t) {
	let n = t == null ? void 0 : e.get(t), r = n ? n.node.current : null;
	return rr((e) => t == null ? null : r ?? e ?? null, [r, t]);
}
function Gi(e, t) {
	return K(() => e.reduce((e, n) => {
		let { sensor: r } = n, i = r.activators.map((e) => ({
			eventName: e.eventName,
			handler: t(e.handler, n)
		}));
		return [...e, ...i];
	}, []), [e, t]);
}
var Ki;
(function(e) {
	e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(Ki ||= {});
var qi;
(function(e) {
	e.Optimized = "optimized";
})(qi ||= {});
var Ji = /* @__PURE__ */ new Map();
function Yi(e, t) {
	let { dragging: n, dependencies: r, config: i } = t, [a, o] = U(null), { frequency: s, measure: c, strategy: l } = i, u = G(e), d = g(), f = nr(d), p = q(function(e) {
		e === void 0 && (e = []), !f.current && o((t) => t === null ? e : t.concat(e.filter((e) => !t.includes(e))));
	}, [f]), m = G(null), h = rr((t) => {
		if (d && !n) return Ji;
		if (!t || t === Ji || u.current !== e || a != null) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				if (!n) continue;
				if (a && a.length > 0 && !a.includes(n.id) && n.rect.current) {
					t.set(n.id, n.rect.current);
					continue;
				}
				let e = n.node.current, r = e ? new vi(c(e), e) : null;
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
			case Ki.Always: return !1;
			case Ki.BeforeDragging: return n;
			default: return !n;
		}
	}
}
function Xi(e, t) {
	return rr((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function Zi(e, t) {
	return Xi(e, t);
}
function Qi(e) {
	let { callback: t, disabled: n } = e, r = er(t), i = K(() => {
		if (n || typeof window > "u" || window.MutationObserver === void 0) return;
		let { MutationObserver: e } = window;
		return new e(r);
	}, [r, n]);
	return W(() => () => i?.disconnect(), [i]), i;
}
function $i(e) {
	let { callback: t, disabled: n } = e, r = er(t), i = K(() => {
		if (n || typeof window > "u" || window.ResizeObserver === void 0) return;
		let { ResizeObserver: e } = window;
		return new e(r);
	}, [n]);
	return W(() => () => i?.disconnect(), [i]), i;
}
function ea(e) {
	return new vi(Xr(e), e);
}
function ta(e, t, n) {
	t === void 0 && (t = ea);
	let [r, i] = U(null);
	function a() {
		i((r) => {
			if (!e) return null;
			if (e.isConnected === !1) return r ?? n ?? null;
			let i = t(e);
			return JSON.stringify(r) === JSON.stringify(i) ? r : i;
		});
	}
	let o = Qi({ callback(t) {
		if (e) for (let n of t) {
			let { type: t, target: r } = n;
			if (t === "childList" && r instanceof HTMLElement && r.contains(e)) {
				a();
				break;
			}
		}
	} }), s = $i({ callback: a });
	return $n(() => {
		a(), e ? (s?.observe(e), o?.observe(document.body, {
			childList: !0,
			subtree: !0
		})) : (s?.disconnect(), o?.disconnect());
	}, [e]), r;
}
function na(e) {
	return Wr(e, Xi(e));
}
var ra = [];
function ia(e) {
	let t = G(e), n = rr((n) => e ? n && n !== ra && e && t.current && e.parentNode === t.current.parentNode ? n : ti(e) : ra, [e]);
	return W(() => {
		t.current = e;
	}, [e]), n;
}
function aa(e) {
	let [t, n] = U(null), r = G(e), i = q((e) => {
		let t = ri(e.target);
		t && n((e) => e ? (e.set(t, oi(t)), new Map(e)) : null);
	}, []);
	return W(() => {
		let t = r.current;
		if (e !== t) {
			a(t);
			let o = e.map((e) => {
				let t = ri(e);
				return t ? (t.addEventListener("scroll", i, { passive: !0 }), [t, oi(t)]) : null;
			}).filter((e) => e != null);
			n(o.length ? new Map(o) : null), r.current = e;
		}
		return () => {
			a(e), a(t);
		};
		function a(e) {
			e.forEach((e) => {
				ri(e)?.removeEventListener("scroll", i);
			});
		}
	}, [i, e]), K(() => e.length ? t ? Array.from(t.values()).reduce((e, t) => lr(e, t), Mr) : pi(e) : Mr, [e, t]);
}
function oa(e, t) {
	t === void 0 && (t = []);
	let n = G(null);
	return W(() => {
		n.current = null;
	}, t), W(() => {
		let t = e !== Mr;
		t && !n.current && (n.current = e), !t && n.current && (n.current = null);
	}, [e]), n.current ? ur(e, n.current) : Mr;
}
function sa(e) {
	W(() => {
		if (!Gn) return;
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
function ca(e, t) {
	return K(() => e.reduce((e, n) => {
		let { eventName: r, handler: i } = n;
		return e[r] = (e) => {
			i(e, t);
		}, e;
	}, {}), [e, t]);
}
function la(e) {
	return K(() => e ? Qr(e) : null, [e]);
}
var ua = [];
function da(e, t) {
	t === void 0 && (t = Xr);
	let [n] = e, r = la(n ? Jn(n) : null), [i, a] = U(ua);
	function o() {
		a(() => e.length ? e.map((e) => ci(e) ? r : new vi(t(e), e)) : ua);
	}
	let s = $i({ callback: o });
	return $n(() => {
		s?.disconnect(), o(), e.forEach((e) => s?.observe(e));
	}, [e]), i;
}
function fa(e) {
	if (!e) return null;
	if (e.children.length > 1) return e;
	let t = e.children[0];
	return Xn(t) ? t : e;
}
function pa(e) {
	let { measure: t } = e, [n, r] = U(null), i = $i({ callback: q((e) => {
		for (let { target: n } of e) if (Xn(n)) {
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
	}, [t]) }), [a, o] = ir(q((e) => {
		let n = fa(e);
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
var ma = [{
	sensor: Ni,
	options: {}
}, {
	sensor: Oi,
	options: {}
}], ha = { current: {} }, ga = {
	draggable: { measure: Zr },
	droppable: {
		measure: Zr,
		strategy: Ki.WhileDragging,
		frequency: qi.Optimized
	},
	dragOverlay: { measure: Xr }
}, _a = class extends Map {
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
}, va = {
	activatorEvent: null,
	active: null,
	activeNode: null,
	activeNodeRect: null,
	collisions: null,
	containerNodeRect: null,
	draggableNodes: /* @__PURE__ */ new Map(),
	droppableRects: /* @__PURE__ */ new Map(),
	droppableContainers: /* @__PURE__ */ new _a(),
	over: null,
	dragOverlay: {
		nodeRef: { current: null },
		rect: null,
		setRef: kr
	},
	scrollableAncestors: [],
	scrollableAncestorRects: [],
	measuringConfiguration: ga,
	measureDroppableContainers: kr,
	windowRect: null,
	measuringScheduled: !1
}, ya = /* @__PURE__ */ de({
	activatorEvent: null,
	activators: [],
	active: null,
	activeNodeRect: null,
	ariaDescribedById: { draggable: "" },
	dispatch: kr,
	draggableNodes: /* @__PURE__ */ new Map(),
	over: null,
	measureDroppableContainers: kr
}), ba = /* @__PURE__ */ de(va);
function xa() {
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
		droppable: { containers: new _a() }
	};
}
function Sa(e, t) {
	switch (t.type) {
		case Or.DragStart: return {
			...e,
			draggable: {
				...e.draggable,
				initialCoordinates: t.initialCoordinates,
				active: t.active
			}
		};
		case Or.DragMove: return e.draggable.active == null ? e : {
			...e,
			draggable: {
				...e.draggable,
				translate: {
					x: t.coordinates.x - e.draggable.initialCoordinates.x,
					y: t.coordinates.y - e.draggable.initialCoordinates.y
				}
			}
		};
		case Or.DragEnd:
		case Or.DragCancel: return {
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
		case Or.RegisterDroppable: {
			let { element: n } = t, { id: r } = n, i = new _a(e.droppable.containers);
			return i.set(r, n), {
				...e,
				droppable: {
					...e.droppable,
					containers: i
				}
			};
		}
		case Or.SetDroppableDisabled: {
			let { id: n, key: r, disabled: i } = t, a = e.droppable.containers.get(n);
			if (!a || r !== a.key) return e;
			let o = new _a(e.droppable.containers);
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
		case Or.UnregisterDroppable: {
			let { id: n, key: r } = t, i = e.droppable.containers.get(n);
			if (!i || r !== i.key) return e;
			let a = new _a(e.droppable.containers);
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
function Ca(e) {
	let { disabled: t } = e, { active: n, activatorEvent: r, draggableNodes: i } = Fe(ya), a = ar(r), o = ar(n?.id);
	return W(() => {
		if (!t && !r && a && o != null) {
			if (!fr(a) || document.activeElement === a.target) return;
			let e = i.get(o);
			if (!e) return;
			let { activatorNode: t, node: n } = e;
			if (!t.current && !n.current) return;
			requestAnimationFrame(() => {
				for (let e of [t.current, n.current]) {
					if (!e) continue;
					let t = _r(e);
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
function wa(e, t) {
	let { transform: n, ...r } = t;
	return e != null && e.length ? e.reduce((e, t) => t({
		transform: e,
		...r
	}), n) : n;
}
function Ta(e) {
	return K(() => ({
		draggable: {
			...ga.draggable,
			...e?.draggable
		},
		droppable: {
			...ga.droppable,
			...e?.droppable
		},
		dragOverlay: {
			...ga.dragOverlay,
			...e?.dragOverlay
		}
	}), [
		e?.draggable,
		e?.droppable,
		e?.dragOverlay
	]);
}
function Ea(e) {
	let { activeNode: t, measure: n, initialRect: r, config: i = !0 } = e, a = G(!1), { x: o, y: s } = typeof i == "boolean" ? {
		x: i,
		y: i
	} : i;
	$n(() => {
		if (!o && !s || !t) {
			a.current = !1;
			return;
		}
		if (a.current || !r) return;
		let e = t?.node.current;
		if (!e || e.isConnected === !1) return;
		let i = Wr(n(e), r);
		if (o || (i.x = 0), s || (i.y = 0), a.current = !0, Math.abs(i.x) > 0 || Math.abs(i.y) > 0) {
			let t = ni(e);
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
var Da = /* @__PURE__ */ de({
	...Mr,
	scaleX: 1,
	scaleY: 1
}), Oa;
(function(e) {
	e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(Oa ||= {});
var ka = /* @__PURE__ */ ht(function(e) {
	let { id: t, accessibility: n, autoScroll: r = !0, children: i, sensors: a = ma, collisionDetection: o = Hr, measuring: s, modifiers: c, ...l } = e, [u, d] = Me(Sa, void 0, xa), [f, p] = wr(), [m, h] = U(Oa.Uninitialized), g = m === Oa.Initialized, { draggable: { active: _, nodes: v, translate: y }, droppable: { containers: b } } = u, x = _ == null ? null : v.get(_), S = G({
		initial: null,
		translated: null
	}), C = K(() => _ == null ? null : {
		id: _,
		data: x?.data ?? ha,
		rect: S
	}, [_, x]), w = G(null), [T, E] = U(null), [D, O] = U(null), k = nr(l, Object.values(l)), A = sr("DndDescribedBy", t), j = K(() => b.getEnabled(), [b]), M = Ta(s), { droppableRects: N, measureDroppableContainers: P, measuringScheduled: ee } = Yi(j, {
		dragging: g,
		dependencies: [y.x, y.y],
		config: M.droppable
	}), F = Wi(v, _), te = K(() => D ? mr(D) : null, [D]), I = Ee(), L = Zi(F, M.draggable.measure);
	Ea({
		activeNode: _ == null ? null : v.get(_),
		config: I.layoutShiftCompensation,
		initialRect: L,
		measure: M.draggable.measure
	});
	let ne = ta(F, M.draggable.measure, L), R = ta(F ? F.parentElement : null), z = G({
		activatorEvent: null,
		active: null,
		activeNode: F,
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
	}), re = b.getNodeFor(z.current.over?.id), B = pa({ measure: M.dragOverlay.measure }), V = B.nodeRef.current ?? F, ie = g ? B.rect ?? ne : null, ae = !!(B.nodeRef.current && B.rect), oe = na(ae ? null : ne), se = la(V ? Jn(V) : null), ce = ia(g ? re ?? F : null), le = da(ce), ue = wa(c, {
		transform: {
			x: y.x - oe.x,
			y: y.y - oe.y,
			scaleX: 1,
			scaleY: 1
		},
		activatorEvent: D,
		active: C,
		activeNodeRect: ne,
		containerNodeRect: R,
		draggingNodeRect: ie,
		over: z.current.over,
		overlayNodeRect: B.rect,
		scrollableAncestors: ce,
		scrollableAncestorRects: le,
		windowRect: se
	}), de = te ? lr(te, y) : null, fe = aa(ce), H = oa(fe), pe = oa(fe, [ne]), me = lr(ue, H), he = ie ? Kr(ie, ue) : null, ge = C && he ? o({
		active: C,
		collisionRect: he,
		droppableRects: N,
		droppableContainers: j,
		pointerCoordinates: de
	}) : null, _e = Lr(ge, "id"), [ve, ye] = U(null), be = Ur(ae ? ue : lr(ue, pe), ve?.rect ?? null, ne), xe = G(null), Se = q((e, t) => {
		let { sensor: n, options: r } = t;
		if (w.current == null) return;
		let i = v.get(w.current);
		if (!i) return;
		let a = e.nativeEvent;
		xe.current = new n({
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
				rn(() => {
					r?.(i), h(Oa.Initializing), d({
						type: Or.DragStart,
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
					type: Or.DragMove,
					coordinates: e
				});
			},
			onEnd: o(Or.DragEnd),
			onCancel: o(Or.DragCancel)
		});
		function o(e) {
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
					}, e === Or.DragEnd && typeof s == "function" && await Promise.resolve(s(o)) && (e = Or.DragCancel);
				}
				w.current = null, rn(() => {
					d({ type: e }), h(Oa.Uninitialized), ye(null), E(null), O(null), xe.current = null;
					let t = e === Or.DragEnd ? "onDragEnd" : "onDragCancel";
					if (o) {
						let e = k.current[t];
						e?.(o), f({
							type: t,
							event: o
						});
					}
				});
			};
		}
	}, [v]), Ce = Gi(a, q((e, t) => (n, r) => {
		let i = n.nativeEvent, a = v.get(r);
		if (w.current !== null || !a || i.dndKit || i.defaultPrevented) return;
		let o = { active: a };
		e(n, t.options, o) === !0 && (i.dndKit = { capturedBy: t.sensor }, w.current = r, Se(n, t));
	}, [v, Se]));
	sa(a), $n(() => {
		ne && m === Oa.Initializing && h(Oa.Initialized);
	}, [ne, m]), W(() => {
		let { onDragMove: e } = k.current, { active: t, activatorEvent: n, collisions: r, over: i } = z.current;
		if (!t || !n) return;
		let a = {
			active: t,
			activatorEvent: n,
			collisions: r,
			delta: {
				x: me.x,
				y: me.y
			},
			over: i
		};
		rn(() => {
			e?.(a), f({
				type: "onDragMove",
				event: a
			});
		});
	}, [me.x, me.y]), W(() => {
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
		rn(() => {
			ye(s), a?.(c), f({
				type: "onDragOver",
				event: c
			});
		});
	}, [_e]), $n(() => {
		z.current = {
			activatorEvent: D,
			active: C,
			activeNode: F,
			collisionRect: he,
			collisions: ge,
			droppableRects: N,
			draggableNodes: v,
			draggingNode: V,
			draggingNodeRect: ie,
			droppableContainers: b,
			over: ve,
			scrollableAncestors: ce,
			scrollAdjustedTranslate: me
		}, S.current = {
			initial: ie,
			translated: he
		};
	}, [
		C,
		F,
		ge,
		he,
		v,
		V,
		ie,
		N,
		b,
		ve,
		ce,
		me
	]), Vi({
		...I,
		delta: y,
		draggingRect: he,
		pointerCoordinates: de,
		scrollableAncestors: ce,
		scrollableAncestorRects: le
	});
	let we = K(() => ({
		active: C,
		activeNode: F,
		activeNodeRect: ne,
		activatorEvent: D,
		collisions: ge,
		containerNodeRect: R,
		dragOverlay: B,
		draggableNodes: v,
		droppableContainers: b,
		droppableRects: N,
		over: ve,
		measureDroppableContainers: P,
		scrollableAncestors: ce,
		scrollableAncestorRects: le,
		measuringConfiguration: M,
		measuringScheduled: ee,
		windowRect: se
	}), [
		C,
		F,
		ne,
		D,
		ge,
		R,
		B,
		v,
		b,
		N,
		ve,
		P,
		ce,
		le,
		M,
		ee,
		se
	]), Te = K(() => ({
		activatorEvent: D,
		activators: Ce,
		active: C,
		activeNodeRect: ne,
		ariaDescribedById: { draggable: A },
		dispatch: d,
		draggableNodes: v,
		over: ve,
		measureDroppableContainers: P
	}), [
		D,
		Ce,
		C,
		ne,
		d,
		A,
		v,
		ve,
		P
	]);
	return sn.createElement(Sr.Provider, { value: p }, sn.createElement(ya.Provider, { value: Te }, sn.createElement(ba.Provider, { value: we }, sn.createElement(Da.Provider, { value: be }, i)), sn.createElement(Ca, { disabled: n?.restoreFocus === !1 })), sn.createElement(Dr, {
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
}), Aa = /* @__PURE__ */ de(null), ja = "button", Ma = "Draggable";
function Na(e) {
	let { id: t, data: n, disabled: r = !1, attributes: i } = e, a = sr(Ma), { activators: o, activatorEvent: s, active: c, activeNodeRect: l, ariaDescribedById: u, draggableNodes: d, over: f } = Fe(ya), { role: p = ja, roleDescription: m = "draggable", tabIndex: h = 0 } = i ?? {}, g = c?.id === t, _ = Fe(g ? Da : Aa), [v, y] = ir(), [b, x] = ir(), S = ca(o, t), C = nr(n);
	return $n(() => (d.set(t, {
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
			"aria-pressed": g && p === ja ? !0 : void 0,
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
function Pa() {
	return Fe(ba);
}
var Fa = "Droppable", Ia = { timeout: 25 };
function La(e) {
	let { data: t, disabled: n = !1, id: r, resizeObserverConfig: i } = e, a = sr(Fa), { active: o, dispatch: s, over: c, measureDroppableContainers: l } = Fe(ya), u = G({ disabled: n }), d = G(!1), f = G(null), p = G(null), { disabled: m, updateMeasurementsFor: h, timeout: g } = {
		...Ia,
		...i
	}, _ = nr(h ?? r), v = $i({
		callback: q(() => {
			if (!d.current) {
				d.current = !0;
				return;
			}
			p.current != null && clearTimeout(p.current), p.current = setTimeout(() => {
				l(Array.isArray(_.current) ? _.current : [_.current]), p.current = null;
			}, g);
		}, [g]),
		disabled: m || !o
	}), [y, b] = ir(q((e, t) => {
		v && (t && (v.unobserve(t), d.current = !1), e && v.observe(e));
	}, [v])), x = nr(t);
	return W(() => {
		!v || !y.current || (v.disconnect(), d.current = !1, v.observe(y.current));
	}, [y, v]), W(() => (s({
		type: Or.RegisterDroppable,
		element: {
			id: r,
			key: a,
			disabled: n,
			node: y,
			rect: f,
			data: x
		}
	}), () => s({
		type: Or.UnregisterDroppable,
		key: a,
		id: r
	})), [r]), W(() => {
		n !== u.current.disabled && (s({
			type: Or.SetDroppableDisabled,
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
//#endregion
//#region node_modules/.pnpm/@dnd-kit+sortable@10.0.0_@dnd-kit+core@6.3.1_@preact+compat@18.3.2_preact@10.29.1__@pre_c515f2e0757eae5cb579c684e4858d44/node_modules/@dnd-kit/sortable/dist/sortable.esm.js
J();
function Ra(e, t, n) {
	let r = e.slice();
	return r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r;
}
function za(e, t) {
	return e.reduce((e, n, r) => {
		let i = t.get(n);
		return i && (e[r] = i), e;
	}, Array(e.length));
}
function Ba(e) {
	return e !== null && e >= 0;
}
function Va(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function Ha(e) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: e
	} : e;
}
var Ua = (e) => {
	let { rects: t, activeIndex: n, overIndex: r, index: i } = e, a = Ra(t, r, n), o = t[i], s = a[i];
	return !s || !o ? null : {
		x: s.left - o.left,
		y: s.top - o.top,
		scaleX: s.width / o.width,
		scaleY: s.height / o.height
	};
}, Wa = {
	scaleX: 1,
	scaleY: 1
}, Ga = (e) => {
	let { activeIndex: t, activeNodeRect: n, index: r, rects: i, overIndex: a } = e, o = i[t] ?? n;
	if (!o) return null;
	if (r === t) {
		let e = i[a];
		return e ? {
			x: 0,
			y: t < a ? e.top + e.height - (o.top + o.height) : e.top - o.top,
			...Wa
		} : null;
	}
	let s = Ka(i, r, t);
	return r > t && r <= a ? {
		x: 0,
		y: -o.height - s,
		...Wa
	} : r < t && r >= a ? {
		x: 0,
		y: o.height + s,
		...Wa
	} : {
		x: 0,
		y: 0,
		...Wa
	};
};
function Ka(e, t, n) {
	let r = e[t], i = e[t - 1], a = e[t + 1];
	return r ? n < t ? i ? r.top - (i.top + i.height) : a ? a.top - (r.top + r.height) : 0 : a ? a.top - (r.top + r.height) : i ? r.top - (i.top + i.height) : 0 : 0;
}
var qa = "Sortable", Ja = /* @__PURE__ */ sn.createContext({
	activeIndex: -1,
	containerId: qa,
	disableTransforms: !1,
	items: [],
	overIndex: -1,
	useDragOverlay: !1,
	sortedRects: [],
	strategy: Ua,
	disabled: {
		draggable: !1,
		droppable: !1
	}
});
function Ya(e) {
	let { children: t, id: n, items: r, strategy: i = Ua, disabled: a = !1 } = e, { active: o, dragOverlay: s, droppableRects: c, over: l, measureDroppableContainers: u } = Pa(), d = sr(qa, n), f = s.rect !== null, p = K(() => r.map((e) => typeof e == "object" && "id" in e ? e.id : e), [r]), m = o != null, h = o ? p.indexOf(o.id) : -1, g = l ? p.indexOf(l.id) : -1, _ = G(p), v = !Va(p, _.current), y = g !== -1 && h === -1 || v, b = Ha(a);
	$n(() => {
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
		sortedRects: za(p, c),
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
	return sn.createElement(Ja.Provider, { value: x }, t);
}
var Xa = (e) => {
	let { id: t, items: n, activeIndex: r, overIndex: i } = e;
	return Ra(n, r, i).indexOf(t);
}, Za = (e) => {
	let { containerId: t, isSorting: n, wasDragging: r, index: i, items: a, newIndex: o, previousItems: s, previousContainerId: c, transition: l } = e;
	return !l || !r || s !== a && i === o ? !1 : n ? !0 : o !== i && t === c;
}, Qa = {
	duration: 200,
	easing: "ease"
}, $a = "transform", eo = /* @__PURE__ */ hr.Transition.toString({
	property: $a,
	duration: 0,
	easing: "linear"
}), to = { roleDescription: "sortable" };
function no(e) {
	let { disabled: t, index: n, node: r, rect: i } = e, [a, o] = U(null), s = G(n);
	return $n(() => {
		if (!t && n !== s.current && r.current) {
			let e = i.current;
			if (e) {
				let t = Xr(r.current, { ignoreTransform: !0 }), n = {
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
function ro(e) {
	let { animateLayoutChanges: t = Za, attributes: n, disabled: r, data: i, getNewIndex: a = Xa, id: o, strategy: s, resizeObserverConfig: c, transition: l = Qa } = e, { items: u, containerId: d, activeIndex: f, disabled: p, disableTransforms: m, sortedRects: h, overIndex: g, useDragOverlay: _, strategy: v } = Fe(Ja), y = io(r, p), b = u.indexOf(o), x = K(() => ({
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
	]), S = K(() => u.slice(u.indexOf(o)), [u, o]), { rect: C, node: w, isOver: T, setNodeRef: E } = La({
		id: o,
		data: x,
		disabled: y.droppable,
		resizeObserverConfig: {
			updateMeasurementsFor: S,
			...c
		}
	}), { active: D, activatorEvent: O, activeNodeRect: k, attributes: A, setNodeRef: j, listeners: M, isDragging: N, over: P, setActivatorNodeRef: ee, transform: F } = Na({
		id: o,
		data: x,
		attributes: {
			...to,
			...n
		},
		disabled: y.draggable
	}), te = Wn(E, j), I = !!D, L = I && !m && Ba(f) && Ba(g), ne = !_ && N, R = L ? (ne && L ? F : null) ?? (s ?? v)({
		rects: h,
		activeNodeRect: k,
		activeIndex: f,
		overIndex: g,
		index: b
	}) : null, z = Ba(f) && Ba(g) ? a({
		id: o,
		items: u,
		activeIndex: f,
		overIndex: g
	}) : b, re = D?.id, B = G({
		activeId: re,
		items: u,
		newIndex: z,
		containerId: d
	}), V = u !== B.current.items, ie = t({
		active: D,
		containerId: d,
		isDragging: N,
		isSorting: I,
		id: o,
		index: b,
		items: u,
		newIndex: B.current.newIndex,
		previousItems: B.current.items,
		previousContainerId: B.current.containerId,
		transition: l,
		wasDragging: B.current.activeId != null
	}), ae = no({
		disabled: !ie,
		index: b,
		node: w,
		rect: C
	});
	return W(() => {
		I && B.current.newIndex !== z && (B.current.newIndex = z), d !== B.current.containerId && (B.current.containerId = d), u !== B.current.items && (B.current.items = u);
	}, [
		I,
		z,
		d,
		u
	]), W(() => {
		if (re === B.current.activeId) return;
		if (re != null && B.current.activeId == null) {
			B.current.activeId = re;
			return;
		}
		let e = setTimeout(() => {
			B.current.activeId = re;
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
		isSorting: I,
		isDragging: N,
		listeners: M,
		node: w,
		overIndex: g,
		over: P,
		setNodeRef: te,
		setActivatorNodeRef: ee,
		setDroppableNodeRef: E,
		setDraggableNodeRef: j,
		transform: ae ?? R,
		transition: oe()
	};
	function oe() {
		if (ae || V && B.current.newIndex === b) return eo;
		if (!(ne && !fr(O) || !l) && (I || ie)) return hr.Transition.toString({
			...l,
			property: $a
		});
	}
}
function io(e, t) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: !1
	} : {
		draggable: e?.draggable ?? t.draggable,
		droppable: e?.droppable ?? t.droppable
	};
}
function ao(e) {
	if (!e) return !1;
	let t = e.data.current;
	return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
var oo = [
	Ti.Down,
	Ti.Right,
	Ti.Up,
	Ti.Left
], so = (e, t) => {
	let { context: { active: n, collisionRect: r, droppableRects: i, droppableContainers: a, over: o, scrollableAncestors: s } } = t;
	if (oo.includes(e.code)) {
		if (e.preventDefault(), !n || !r) return;
		let t = [];
		a.getEnabled().forEach((n) => {
			if (!n || n != null && n.disabled) return;
			let a = i.get(n.id);
			if (a) switch (e.code) {
				case Ti.Down:
					r.top < a.top && t.push(n);
					break;
				case Ti.Up:
					r.top > a.top && t.push(n);
					break;
				case Ti.Left:
					r.left > a.left && t.push(n);
					break;
				case Ti.Right:
					r.left < a.left && t.push(n);
					break;
			}
		});
		let c = Br({
			active: n,
			collisionRect: r,
			droppableRects: i,
			droppableContainers: t,
			pointerCoordinates: null
		}), l = Lr(c, "id");
		if (l === o?.id && c.length > 1 && (l = c[1].id), l != null) {
			let e = a.get(n.id), t = a.get(l), o = t ? i.get(t.id) : null, c = t?.node.current;
			if (c && o && e && t) {
				let n = ti(c).some((e, t) => s[t] !== e), i = co(e, t), a = lo(e, t), l = n || !i ? {
					x: 0,
					y: 0
				} : {
					x: a ? r.width - o.width : 0,
					y: a ? r.height - o.height : 0
				}, u = {
					x: o.left,
					y: o.top
				};
				return l.x && l.y ? u : ur(u, l);
			}
		}
	}
};
function co(e, t) {
	return !ao(e) || !ao(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function lo(e, t) {
	return !ao(e) || !ao(t) || !co(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/visuallyHidden.js
var uo = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, fo = {
	...uo,
	position: "fixed",
	top: 0,
	left: 0
}, po = {
	...uo,
	position: "absolute"
};
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useRefWithInit.js
J();
var mo = {};
function ho(e, t) {
	let n = G(mo);
	return n.current === mo && (n.current = e(t)), n;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useMergedRefs.js
function go(e, t, n, r) {
	let i = ho(vo).current;
	return yo(i, e, t, n, r) && xo(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function _o(e) {
	let t = ho(vo).current;
	return bo(t, e) && xo(t, e), t.callback;
}
function vo() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function yo(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function bo(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function xo(e, t) {
	if (e.refs = t, t.every((e) => e == null)) {
		e.callback = null;
		return;
	}
	e.callback = (n) => {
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
					case "object":
						i.current = n;
						break;
					default:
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
						case "object":
							n.current = null;
							break;
						default:
					}
				}
			};
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useOnFirstRender.js
J();
function So(e) {
	let t = G(!0);
	t.current && (t.current = !1, e());
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/usePreviousValue.js
J();
function Co(e) {
	let [t, n] = U({
		current: e,
		previous: null
	});
	return e !== t.current && n({
		current: e,
		previous: t.current
	}), t.previous;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useControlled.js
J();
function wo({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = G(e !== void 0), [a, o] = U(t);
	return [i ? e : a, q((e) => {
		i || o(e);
	}, [])];
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useIsoLayoutEffect.js
J();
var X = typeof document < "u" ? Ne : () => {};
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useStableCallback.js
J();
var To = ot[`useInsertionEffect${Math.random().toFixed(1)}`.slice(0, -3)], Eo = To && To !== Ne ? To : (e) => e();
function Z(e) {
	let t = ho(Do).current;
	return t.next = e, Eo(t.effect), t.trampoline;
}
function Do() {
	let e = {
		next: void 0,
		callback: Oo,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function Oo() {}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useValueAsRef.js
function ko(e) {
	let t = ho(Ao, e).current;
	return t.next = e, X(t.effect), t;
}
function Ao(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/formatErrorMessage.js
function jo(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var Mo = jo("https://base-ui.com/production-error", "Base UI"), Q = (e, t, n, r, i, a, ...o) => {
	if (o.length > 0) throw Error(Mo(1));
	let s;
	if (e && t && n && r && i && a) s = (o, s, c, l) => a(e(o, s, c, l), t(o, s, c, l), n(o, s, c, l), r(o, s, c, l), i(o, s, c, l), s, c, l);
	else if (e && t && n && r && i) s = (a, o, s, c) => i(e(a, o, s, c), t(a, o, s, c), n(a, o, s, c), r(a, o, s, c), o, s, c);
	else if (e && t && n && r) s = (i, a, o, s) => r(e(i, a, o, s), t(i, a, o, s), n(i, a, o, s), a, o, s);
	else if (e && t && n) s = (r, i, a, o) => n(e(r, i, a, o), t(r, i, a, o), i, a, o);
	else if (e && t) s = (n, r, i, a) => t(e(n, r, i, a), r, i, a);
	else if (e) s = e;
	else throw Error("Missing arguments");
	return s;
}, No = /* @__PURE__ */ a(((e) => {
	var t = (J(), c(ot));
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, i = t.useState, a = t.useEffect, o = t.useLayoutEffect, s = t.useDebugValue;
	function l(e, t) {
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
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), Po = /* @__PURE__ */ a(((e, t) => {
	t.exports = No();
})), Fo = /* @__PURE__ */ a(((e) => {
	var t = (J(), c(ot)), n = Po();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useSyncExternalStore, o = t.useRef, s = t.useEffect, l = t.useMemo, u = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, c) {
		var d = o(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = l(function() {
			function e(e) {
				if (!a) {
					if (a = !0, o = e, e = r(e), c !== void 0 && f.hasValue) {
						var t = f.value;
						if (c(t, e)) return s = t;
					}
					return s = e;
				}
				if (t = s, i(o, e)) return t;
				var n = r(e);
				return c !== void 0 && c(t, n) ? (o = e, t) : (o = e, s = n);
			}
			var a = !1, o, s, l = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			t,
			n,
			r,
			c
		]);
		var p = a(e, d[0], d[1]);
		return s(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), Io = /* @__PURE__ */ a(((e, t) => {
	t.exports = Fo();
}));
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/reactVersion.js
J();
var Lo = parseInt(nn, 10);
function Ro(e) {
	return Lo >= e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/fastHooks.js
J();
var zo = [], Bo = void 0;
function Vo() {
	return Bo;
}
function Ho(e) {
	zo.push(e);
}
function Uo(e) {
	let t = (t, n) => {
		let r = ho(Go).current, i;
		try {
			Bo = r;
			for (let e of zo) e.before(r);
			i = e(t, n);
			for (let e of zo) e.after(r);
			r.didInitialize = !0;
		} finally {
			Bo = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function Wo(e) {
	return /* @__PURE__ */ gt(Uo(e));
}
function Go() {
	return { didInitialize: !1 };
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/store/useStore.js
J();
var Ko = Po(), qo = Io(), Jo = Ro(19) ? Zo : Qo;
function Yo(e, t, n, r, i) {
	return Jo(e, t, n, r, i);
}
function Xo(e, t, n, r, i) {
	let a = q(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, Ko.useSyncExternalStore)(e.subscribe, a, a);
}
Ho({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				(r.didChange || !Object.is(r.value, i)) && (t = !0, r.value = i, r.didChange = !1);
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
		}), (0, Ko.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function Zo(e, t, n, r, i) {
	let a = Vo();
	if (!a) return Xo(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], (s.store !== e || s.selector !== t || !Object.is(s.a1, n) || !Object.is(s.a2, r) || !Object.is(s.a3, i)) && (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.didChange = !0)) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i),
		didChange: !1
	}, a.syncHooks.push(s)), s.value;
}
function Qo(e, t, n, r, i) {
	return (0, qo.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/store/Store.js
var $o = class {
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
		return Yo(this, e, t, n, r);
	}
};
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/empty.js
function es() {}
var ts = Object.freeze([]), ns = Object.freeze({});
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/store/ReactStore.js
J();
var rs = class extends $o {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		Ie(e), X(() => {
			this.state[e] !== t && this.set(e, t);
		}, [e, t]);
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
		Ie(e);
		let n = t !== void 0;
		X(() => {
			n && !Object.is(this.state[e], t) && super.setState({
				...this.state,
				[e]: t
			});
		}, [
			e,
			t,
			n
		]);
	}
	select(e, t, n, r) {
		let i = this.selectors[e];
		return i(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return Ie(e), Yo(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		Ie(e);
		let n = Z(t ?? es);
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
//#endregion
//#region node_modules/.pnpm/@floating-ui+utils@0.2.11/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function is() {
	return typeof window < "u";
}
function as(e) {
	return cs(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function os(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function ss(e) {
	return ((cs(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function cs(e) {
	return is() ? e instanceof Node || e instanceof os(e).Node : !1;
}
function ls(e) {
	return is() ? e instanceof Element || e instanceof os(e).Element : !1;
}
function us(e) {
	return is() ? e instanceof HTMLElement || e instanceof os(e).HTMLElement : !1;
}
function ds(e) {
	return !is() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof os(e).ShadowRoot;
}
function fs(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Cs(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function ps(e) {
	return /^(table|td|th)$/.test(as(e));
}
function ms(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var hs = /transform|translate|scale|rotate|perspective|filter/, gs = /paint|layout|strict|content/, _s = (e) => !!e && e !== "none", vs;
function ys(e) {
	let t = ls(e) ? Cs(e) : e;
	return _s(t.transform) || _s(t.translate) || _s(t.scale) || _s(t.rotate) || _s(t.perspective) || !xs() && (_s(t.backdropFilter) || _s(t.filter)) || hs.test(t.willChange || "") || gs.test(t.contain || "");
}
function bs(e) {
	let t = Ts(e);
	for (; us(t) && !Ss(t);) {
		if (ys(t)) return t;
		if (ms(t)) return null;
		t = Ts(t);
	}
	return null;
}
function xs() {
	return vs ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), vs;
}
function Ss(e) {
	return /^(html|body|#document)$/.test(as(e));
}
function Cs(e) {
	return os(e).getComputedStyle(e);
}
function ws(e) {
	return ls(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Ts(e) {
	if (as(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ds(e) && e.host || ss(e);
	return ds(t) ? t.host : t;
}
function Es(e) {
	let t = Ts(e);
	return Ss(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : us(t) && fs(t) ? t : Es(t);
}
function Ds(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Es(e), i = r === e.ownerDocument?.body, a = os(r);
	if (i) {
		let e = Os(a);
		return t.concat(a, a.visualViewport || [], fs(r) ? r : [], e && n ? Ds(e) : []);
	} else return t.concat(r, Ds(r, [], n));
}
function Os(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/mergeCleanups.js
function ks(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/owner.js
function As(e) {
	return e?.ownerDocument || document;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/addEventListener.js
function js(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useForcedRerendering.js
J();
function Ms() {
	let [, e] = U({});
	return q(() => {
		e({});
	}, []);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useOnMount.js
J();
var Ns = [];
function Ps(e) {
	W(e, Ns);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useAnimationFrame.js
var Fs = null;
globalThis.requestAnimationFrame;
var Is = new class {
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
		t < 0 || t >= this.callbacks.length || (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), Ls = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return Is.request(e);
	}
	static cancel(e) {
		return Is.cancel(e);
	}
	currentId = Fs;
	request(e) {
		this.cancel(), this.currentId = Is.request(() => {
			this.currentId = Fs, e();
		});
	}
	cancel = () => {
		this.currentId !== Fs && (Is.cancel(this.currentId), this.currentId = Fs);
	};
	disposeEffect = () => this.cancel;
};
function Rs() {
	let e = ho(Ls.create).current;
	return Ps(e.disposeEffect), e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useTimeout.js
var zs = 0, Bs = class e {
	static create() {
		return new e();
	}
	currentId = zs;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = zs, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== zs;
	}
	clear = () => {
		this.currentId !== zs && (clearTimeout(this.currentId), this.currentId = zs);
	};
	disposeEffect = () => this.clear;
};
function Vs() {
	let e = ho(Bs.create).current;
	return Ps(e.disposeEffect), e;
}
//#endregion
//#region node_modules/.pnpm/preact@10.29.1/node_modules/preact/compat/jsx-runtime.mjs
J();
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/detectBrowser.js
var Hs = typeof navigator < "u", Us = Qs(), Ws = ec(), Gs = $s(), Ks = typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter:none"), qs = Us.platform === "MacIntel" && Us.maxTouchPoints > 1 ? !0 : /iP(hone|ad|od)|iOS/.test(Us.platform);
Hs && /firefox/i.test(Gs);
var Js = Hs && /apple/i.test(navigator.vendor);
Hs && /Edg/i.test(Gs);
var Ys = Hs && /android/i.test(Ws) || /android/i.test(Gs), Xs = Hs && Ws.toLowerCase().startsWith("mac") && !navigator.maxTouchPoints, Zs = Gs.includes("jsdom/");
function Qs() {
	if (!Hs) return {
		platform: "",
		maxTouchPoints: -1
	};
	let e = navigator.userAgentData;
	return e?.platform ? {
		platform: e.platform,
		maxTouchPoints: navigator.maxTouchPoints
	} : {
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? -1
	};
}
function $s() {
	if (!Hs) return "";
	let e = navigator.userAgentData;
	return e && Array.isArray(e.brands) ? e.brands.map(({ brand: e, version: t }) => `${e}/${t}`).join(" ") : navigator.userAgent;
}
function ec() {
	if (!Hs) return "";
	let e = navigator.userAgentData;
	return e?.platform ? e.platform : navigator.platform ?? "";
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/event.js
function tc(e) {
	e.preventDefault(), e.stopPropagation();
}
function nc(e) {
	return "nativeEvent" in e;
}
function rc(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : Ys && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function ic(e) {
	return Zs ? !1 : !Ys && e.width === 0 && e.height === 0 || Ys && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function ac(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function oc(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useHoverShared.js
function sc(e, t) {
	return t != null && !ac(t) ? 0 : typeof e == "function" ? e() : e;
}
function cc(e, t, n) {
	let r = sc(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function lc(e) {
	return typeof e == "function" ? e() : e;
}
function uc(e, t) {
	return t || e === "click" || e === "mousedown";
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/reason-parts.js
var dc = "none", fc = "trigger-press", pc = "trigger-hover", mc = "trigger-focus", hc = "outside-press", gc = "item-press", _c = "close-press", vc = "increment-press", yc = "decrement-press", bc = "input-change", xc = "input-clear", Sc = "input-blur", Cc = "input-paste", wc = "focus-out", Tc = "escape-key", Ec = "list-navigation", Dc = "keyboard", Oc = "cancel-open", kc = "disabled", Ac = "imperative-action", jc = "window-resize";
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/createBaseUIEventDetails.js
function $(e, t, n, r) {
	let i = !1, a = !1, o = r ?? ns;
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
function Mc(e, t, n) {
	let r = n ?? ns;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/components/FloatingDelayGroup.js
J();
var Nc = /* @__PURE__ */ de({
	hasProvider: !1,
	timeoutMs: 0,
	delayRef: { current: 0 },
	initialDelayRef: { current: 0 },
	timeout: new Bs(),
	currentIdRef: { current: null },
	currentContextRef: { current: null }
});
function Pc(e, t = { open: !1 }) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.useState("floatingId"), { open: i } = t, { currentIdRef: a, delayRef: o, timeoutMs: s, initialDelayRef: c, currentContextRef: l, hasProvider: u, timeout: d } = Fe(Nc), [f, p] = U(!1);
	return X(() => {
		function e() {
			p(!1), l.current?.setIsInstantPhase(!1), a.current = null, l.current = null, o.current = c.current;
		}
		if (a.current && !i && a.current === r) {
			if (p(!1), s) {
				let t = r;
				return d.start(s, () => {
					n.select("open") || a.current && a.current !== t || e();
				}), () => {
					d.clear();
				};
			}
			e();
		}
	}, [
		i,
		r,
		a,
		o,
		s,
		c,
		l,
		d,
		n
	]), X(() => {
		if (!i) return;
		let e = l.current, t = a.current;
		d.clear(), l.current = {
			onOpenChange: n.setOpen,
			setIsInstantPhase: p
		}, a.current = r, o.current = {
			open: 0,
			close: cc(c.current, "close")
		}, t !== null && t !== r ? (p(!0), e?.setIsInstantPhase(!0), e?.onOpenChange(!1, $(dc))) : (p(!1), e?.setIsInstantPhase(!1));
	}, [
		i,
		r,
		n,
		a,
		o,
		s,
		c,
		l,
		d
	]), X(() => () => {
		l.current = null;
	}, [l]), K(() => ({
		hasProvider: u,
		delayRef: o,
		isInstantPhase: f
	}), [
		u,
		o,
		f
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/FocusGuard.js
J();
var Fc = /* @__PURE__ */ gt(function(e, t) {
	let [n, r] = U();
	X(() => {
		Js && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /* @__PURE__ */ Y("span", {
		...e,
		ref: t,
		style: fo,
		"aria-hidden": n ? void 0 : !0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), Ic = "data-base-ui-focusable", Lc = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", Rc = "ArrowLeft", zc = "ArrowRight", Bc = "ArrowUp", Vc = "ArrowDown";
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/shadowDom.js
function Hc(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function Uc(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && ds(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function Wc(e) {
	return "composedPath" in e ? e.composedPath()[0] : e.target;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/element.js
function Gc(e, t) {
	if (!ls(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute("data-trigger-disabled");
	for (let [, e] of t.entries()) if (Uc(e, n)) return !e.hasAttribute("data-trigger-disabled");
	return !1;
}
function Kc(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function qc(e) {
	return e.matches("html,body");
}
function Jc(e) {
	return us(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Yc(e) {
	return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Lc}`) != null;
}
function Xc(e) {
	return e ? e.getAttribute("role") === "combobox" && Jc(e) : !1;
}
function Zc(e) {
	if (!e || Zs) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function Qc(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+utils@0.2.11/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var $c = [
	"top",
	"right",
	"bottom",
	"left"
], el = Math.min, tl = Math.max, nl = Math.round, rl = Math.floor, il = (e) => ({
	x: e,
	y: e
}), al = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function ol(e, t, n) {
	return tl(e, el(t, n));
}
function sl(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function cl(e) {
	return e.split("-")[0];
}
function ll(e) {
	return e.split("-")[1];
}
function ul(e) {
	return e === "x" ? "y" : "x";
}
function dl(e) {
	return e === "y" ? "height" : "width";
}
function fl(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function pl(e) {
	return ul(fl(e));
}
function ml(e, t, n) {
	n === void 0 && (n = !1);
	let r = ll(e), i = pl(e), a = dl(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Cl(o)), [o, Cl(o)];
}
function hl(e) {
	let t = Cl(e);
	return [
		gl(e),
		t,
		gl(t)
	];
}
function gl(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var _l = ["left", "right"], vl = ["right", "left"], yl = ["top", "bottom"], bl = ["bottom", "top"];
function xl(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? vl : _l : t ? _l : vl;
		case "left":
		case "right": return t ? yl : bl;
		default: return [];
	}
}
function Sl(e, t, n, r) {
	let i = ll(e), a = xl(cl(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(gl)))), a;
}
function Cl(e) {
	let t = cl(e);
	return al[t] + e.slice(t.length);
}
function wl(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function Tl(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : wl(e);
}
function El(e) {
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/composite.js
function Dl(e, t, n) {
	return Math.floor(e / t) !== n;
}
function Ol(e, t) {
	return t < 0 || t >= e.length;
}
function kl(e, t) {
	return jl(e.current, { disabledIndices: t });
}
function Al(e, t) {
	return jl(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function jl(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && Il(e, a, r));
	return a;
}
function Ml(e, { event: t, orientation: n, loopFocus: r, onLoop: i, rtl: a, cols: o, disabledIndices: s, minIndex: c, maxIndex: l, prevIndex: u, stopEvent: d = !1 }) {
	let f = u, p;
	if (t.key === "ArrowUp" ? p = "up" : t.key === "ArrowDown" && (p = "down"), p) {
		let n = [], a = [], m = !1, h = 0;
		{
			let t = null, r = -1;
			e.forEach((e, i) => {
				if (e == null) return;
				h += 1;
				let o = e.closest("[role=\"row\"]");
				o && (m = !0), (o !== t || r === -1) && (t = o, r += 1, n[r] = []), n[r].push(i), a[i] = r;
			});
		}
		let g = !1, _ = 0;
		if (m) for (let e of n) {
			let t = e.length;
			t > _ && (_ = t), t !== o && (g = !0);
		}
		let v = g && h < e.length, y = _ || o, b = (o) => {
			if (!g || u === -1) return;
			let c = a[u];
			if (c == null) return;
			let l = n[c].indexOf(u), d = o === "up" ? -1 : 1;
			for (let o = c + d, f = 0; f < n.length; f += 1, o += d) {
				if (o < 0 || o >= n.length) {
					if (!r || v) return;
					if (o = o < 0 ? n.length - 1 : 0, i) {
						let e = Math.min(l, n[o].length - 1);
						o = a[i(t, u, n[o][e] ?? n[o][0])] ?? o;
					}
				}
				let c = n[o];
				for (let t = Math.min(l, c.length - 1); t >= 0; --t) {
					let n = c[t];
					if (!Il(e, n, s)) return n;
				}
			}
		}, x = (t) => {
			if (!v || u === -1) return;
			let n = u % y, i = t === "up" ? -y : y, a = l - l % y, o = rl(l / y) + 1;
			for (let t = u - n + i, c = 0; c < o; c += 1, t += i) {
				if (t < 0 || t > l) {
					if (!r) return;
					t = t < 0 ? a : 0;
				}
				let i = Math.min(t + y - 1, l);
				for (let r = Math.min(t + n, i); r >= t; --r) if (!Il(e, r, s)) return r;
			}
		};
		d && tc(t);
		let S = b(p) ?? x(p);
		if (S !== void 0) f = S;
		else if (u === -1) f = p === "up" ? l : c;
		else if (f = jl(e, {
			startingIndex: u,
			amount: y,
			decrement: p === "up",
			disabledIndices: s
		}), r) {
			if (p === "up" && (u - y < c || f < 0)) {
				let e = u % y, n = l % y, r = l - (n - e);
				f = n === e ? l : n > e ? r : r - y, i && (f = i(t, u, f));
			}
			p === "down" && u + y > l && (f = jl(e, {
				startingIndex: u % y - y,
				amount: y,
				disabledIndices: s
			}), i && (f = i(t, u, f)));
		}
		Ol(e, f) && (f = u);
	}
	if (n === "both") {
		let n = rl(u / o);
		t.key === (a ? "ArrowLeft" : "ArrowRight") && (d && tc(t), u % o === o - 1 ? r && (f = jl(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = jl(e, {
			startingIndex: u,
			disabledIndices: s
		}), r && Dl(f, o, n) && (f = jl(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), Dl(f, o, n) && (f = u)), t.key === (a ? "ArrowRight" : "ArrowLeft") && (d && tc(t), u % o === 0 ? r && (f = jl(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = jl(e, {
			startingIndex: u,
			decrement: !0,
			disabledIndices: s
		}), r && Dl(f, o, n) && (f = jl(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), Dl(f, o, n) && (f = u));
		let c = rl(l / o) === n;
		Ol(e, f) && (r && c ? (f = t.key === (a ? "ArrowRight" : "ArrowLeft") ? l : jl(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : f = u);
	}
	return f;
}
function Nl(e, t, n) {
	let r = [], i = 0;
	return e.forEach(({ width: e, height: a }, o) => {
		let s = !1;
		for (n && (i = 0); !s;) {
			let n = [];
			for (let r = 0; r < e; r += 1) for (let e = 0; e < a; e += 1) n.push(i + r + e * t);
			i % t + e <= t && n.every((e) => r[e] == null) ? (n.forEach((e) => {
				r[e] = o;
			}), s = !0) : i += 1;
		}
	}), [...r];
}
function Pl(e, t, n, r, i) {
	if (e === -1) return -1;
	let a = n.indexOf(e), o = t[e];
	switch (i) {
		case "tl": return a;
		case "tr": return o ? a + o.width - 1 : a;
		case "bl": return o ? a + (o.height - 1) * r : a;
		case "br": return n.lastIndexOf(e);
		default: return -1;
	}
}
function Fl(e, t) {
	return t.flatMap((t, n) => e.includes(t) ? [n] : []);
}
function Il(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? Rl(r) ? !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !0 : !1;
}
function Ll(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Rl(e, t = e ? Cs(e) : null) {
	return !e || !e.isConnected || !t || Ll(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/tabbable.js
var zl = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function Bl(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return ds(n) ? n.host : null;
}
function Vl(e) {
	for (let t of Array.from(e.children)) if (as(t) === "summary") return t;
	return null;
}
function Hl(e, t) {
	let n = Vl(t);
	return !!n && (e === n || Uc(n, e));
}
function Ul(e) {
	let t = e ? as(e) : "";
	return e != null && e.matches(zl) && (t !== "summary" || e.parentElement != null && as(e.parentElement) === "details" && Vl(e.parentElement) === e) && (t !== "details" || Vl(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Wl(e) {
	if (!Ul(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = Bl(t)) {
		let n = t !== e, r = as(t) === "slot";
		if (t.hasAttribute("inert") || n && as(t) === "details" && !t.open && !Hl(e, t) || t.hasAttribute("hidden") || !r && !Gl(t, n)) return !1;
	}
	return !0;
}
function Gl(e, t) {
	let n = Cs(e);
	return t ? n.display !== "none" : Rl(e, n);
}
function Kl(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = as(e);
		if (t === "details" || t === "audio" || t === "video" || us(e) && e.isContentEditable) return 0;
	}
	return t;
}
function ql(e) {
	if (as(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Jl(e, t) {
	let n = ql(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = ql(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = ql(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function Yl(e) {
	if (us(e) && as(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return us(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Xl(e, t) {
	Yl(e).forEach((e) => {
		Ul(e) && t.push(e), Xl(e, t);
	});
}
function Zl(e, t, n) {
	Yl(e).forEach((e) => {
		us(e) && e.matches(t) && n.push(e), Zl(e, t, n);
	});
}
function Ql(e) {
	return Wl(e) && Kl(e) >= 0;
}
function $l(e) {
	let t = [];
	return Xl(e, t), t.filter(Wl);
}
function eu(e) {
	let t = $l(e);
	return t.filter((e) => Kl(e) >= 0 && Jl(e, t));
}
function tu(e, t) {
	let n = eu(e), r = n.length;
	if (r === 0) return;
	let i = Hc(As(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function nu(e) {
	return tu(As(e).body, 1) || e;
}
function ru(e) {
	return tu(As(e).body, -1) || e;
}
function iu(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Uc(n, r);
}
function au(e) {
	eu(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function ou(e) {
	let t = [];
	Zl(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/nodes.js
function su(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...su(e, t.id, n)]);
}
function cu(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/createAttribute.js
function lu(e) {
	return `data-base-ui-${e}`;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/enqueueFocus.js
var uu = 0;
function du(e, t = {}) {
	let { preventScroll: n = !1, cancelPrevious: r = !0, sync: i = !1 } = t;
	r && cancelAnimationFrame(uu);
	let a = () => e?.focus({ preventScroll: n });
	if (i) return a(), es;
	let o = requestAnimationFrame(a);
	return uu = o, () => {
		uu === o && (cancelAnimationFrame(o), uu = 0);
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/markOthers.js
var fu = {
	inert: /* @__PURE__ */ new WeakMap(),
	"aria-hidden": /* @__PURE__ */ new WeakMap()
}, pu = "data-base-ui-inert", mu = {
	inert: /* @__PURE__ */ new WeakSet(),
	"aria-hidden": /* @__PURE__ */ new WeakSet()
}, hu = /* @__PURE__ */ new WeakMap(), gu = 0;
function _u(e) {
	return mu[e];
}
function vu(e) {
	return e ? ds(e) ? e.host : vu(e.parentNode) : null;
}
var yu = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = vu(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), bu = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, xu = (e, t, n) => {
	let r = [], i = (e) => {
		!e || n.has(e) || Array.from(e.children).forEach((e) => {
			as(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function Su(e, t, n, r, { mark: i = !0, markerIgnoreElements: a = [] }) {
	let o = r ? "inert" : n ? "aria-hidden" : null, s = null, c = null, l = yu(t, e), u = i ? yu(t, a) : [], d = new Set(u), f = i ? xu(t, bu(l), new Set(l)).filter((e) => !d.has(e)) : [], p = [], m = [];
	if (o) {
		let e = fu[o], n = _u(o);
		c = n, s = e;
		let r = yu(t, Array.from(t.querySelectorAll("[aria-live]"))), i = l.concat(r);
		xu(t, bu(i), new Set(i)).forEach((t) => {
			let r = t.getAttribute(o), i = r !== null && r !== "false", a = (e.get(t) || 0) + 1;
			e.set(t, a), p.push(t), a === 1 && i && n.add(t), i || t.setAttribute(o, o === "inert" ? "" : "true");
		});
	}
	return i && f.forEach((e) => {
		let t = (hu.get(e) || 0) + 1;
		hu.set(e, t), m.push(e), t === 1 && e.setAttribute(pu, "");
	}), gu += 1, () => {
		s && p.forEach((e) => {
			let t = (s.get(e) || 0) - 1;
			s.set(e, t), t || (!c?.has(e) && o && e.removeAttribute(o), c?.delete(e));
		}), i && m.forEach((e) => {
			let t = (hu.get(e) || 0) - 1;
			hu.set(e, t), t || e.removeAttribute(pu);
		}), --gu, gu || (fu.inert = /* @__PURE__ */ new WeakMap(), fu["aria-hidden"] = /* @__PURE__ */ new WeakMap(), mu.inert = /* @__PURE__ */ new WeakSet(), mu["aria-hidden"] = /* @__PURE__ */ new WeakSet(), hu = /* @__PURE__ */ new WeakMap());
	};
}
function Cu(e, t = {}) {
	let { ariaHidden: n = !1, inert: r = !1, mark: i = !0, markerIgnoreElements: a = [] } = t, o = As(e[0]).body;
	return Su(e, o, n, r, {
		mark: i,
		markerIgnoreElements: a
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/safeReact.js
J();
var wu = { ...ot };
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useId.js
J();
var Tu = 0;
function Eu(e, t = "mui") {
	let [n, r] = U(e), i = e || n;
	return W(() => {
		n ?? (Tu += 1, r(`${t}-${Tu}`));
	}, [n, t]), i;
}
var Du = wu.useId;
function Ou(e, t) {
	if (Du !== void 0) {
		let n = Du();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return Eu(e, t);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/getReactElementRef.js
J();
function ku(e) {
	if (!/* @__PURE__ */ kt(e)) return null;
	let t = e, n = t.props;
	return (Ro(19) ? n?.ref : t.ref) ?? null;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/mergeObjects.js
function Au(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/getStateAttributesProps.js
function ju(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
			continue;
		}
		i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/resolveClassName.js
function Mu(e, t) {
	return typeof e == "function" ? e(t) : e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/resolveStyle.js
function Nu(e, t) {
	return typeof e == "function" ? e(t) : e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/merge-props/mergeProps.js
var Pu = {};
function Fu(e, t, n, r, i) {
	if (!n && !r && !i && !e) return Lu(t);
	let a = Lu(e);
	return t && (a = Ru(a, t)), n && (a = Ru(a, n)), r && (a = Ru(a, r)), i && (a = Ru(a, i)), a;
}
function Iu(e) {
	if (e.length === 0) return Pu;
	if (e.length === 1) return Lu(e[0]);
	let t = Lu(e[0]);
	for (let n = 1; n < e.length; n += 1) t = Ru(t, e[n]);
	return t;
}
function Lu(e) {
	return Hu(e) ? { ...Uu(e, Pu) } : zu(e);
}
function Ru(e, t) {
	return Hu(t) ? Uu(t, e) : Bu(e, t);
}
function zu(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Vu(e, n) && (t[e] = Gu(n));
	}
	return t;
}
function Bu(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = Au(e.style, r);
				break;
			case "className":
				e[n] = qu(e.className, r);
				break;
			default: Vu(n, r) ? e[n] = Wu(e[n], r) : e[n] = r;
		}
	}
	return e;
}
function Vu(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function Hu(e) {
	return typeof e == "function";
}
function Uu(e, t) {
	return Hu(e) ? e(t) : e ?? Pu;
}
function Wu(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Ju(r)) {
			let i = r;
			Ku(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : Gu(t) : e;
}
function Gu(e) {
	return e && ((...t) => {
		let n = t[0];
		return Ju(n) && Ku(n), e(...t);
	});
}
function Ku(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function qu(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Ju(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/useRenderElement.js
J();
function Yu(e, t, n = {}) {
	let r = t.render, i = Xu(t, n);
	return n.enabled === !1 ? null : $u(e, r, i, n.state ?? ns);
}
function Xu(e, t = {}) {
	let { className: n, style: r, render: i } = e, { state: a = ns, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? Mu(n, a) : void 0, d = l ? Nu(r, a) : void 0, f = l ? ju(a, c) : ns, p = l && s ? Zu(s) : void 0, m = l ? Au(f, p) ?? {} : ns;
	return typeof document < "u" && (l ? Array.isArray(o) ? m.ref = _o([
		m.ref,
		ku(i),
		...o
	]) : m.ref = go(m.ref, ku(i), o) : go(null, null)), l ? (u !== void 0 && (m.className = qu(m.className, u)), d !== void 0 && (m.style = Au(m.style, d)), m) : ns;
}
function Zu(e) {
	return Array.isArray(e) ? Iu(e) : Fu(void 0, e);
}
var Qu = Symbol.for("react.lazy");
function $u(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = Fu(n, t.props);
		e.ref = n.ref;
		let i = t;
		return i?.$$typeof === Qu && (i = zt.toArray(t)[0]), /* @__PURE__ */ Mt(i, e);
	}
	if (e && typeof e == "string") return ed(e, n);
	throw Error(Mo(8));
}
function ed(e, t) {
	return e === "button" ? /* @__PURE__ */ w("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /* @__PURE__ */ w("img", {
		alt: "",
		...t,
		key: t.key
	}) : /* @__PURE__ */ w(e, t);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/constants.js
var td = { style: { transition: "none" } }, nd = { fallbackAxisSide: "none" }, rd = { fallbackAxisSide: "end" }, id = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/components/FloatingPortal.js
J();
var ad = /* @__PURE__ */ de(null), od = () => Fe(ad), sd = lu("portal");
function cd(e = {}) {
	let { ref: t, container: n, componentProps: r = ns, elementProps: i } = e, a = Ou(), o = od()?.portalNode, [s, c] = U(null), [l, u] = U(null), d = Z((e) => {
		e !== null && u(e);
	}), f = G(null);
	X(() => {
		if (n === null) {
			f.current && (f.current = null, u(null), c(null));
			return;
		}
		if (a == null) return;
		let e = (n && (cs(n) ? n : n.current)) ?? o ?? document.body;
		if (e == null) {
			f.current && (f.current = null, u(null), c(null));
			return;
		}
		f.current !== e && (f.current = e, u(null), c(e));
	}, [
		n,
		o,
		a
	]);
	let p = Yu("div", r, {
		ref: [t, d],
		props: [{
			id: a,
			[sd]: ""
		}, i]
	});
	return {
		portalNode: l,
		portalSubtree: s && p ? /* @__PURE__ */ Tt(p, s) : null
	};
}
var ld = /* @__PURE__ */ gt(function(e, t) {
	let { children: n, container: r, className: i, render: a, renderGuards: o, style: s, ...c } = e, { portalNode: l, portalSubtree: u } = cd({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: c
	}), d = G(null), f = G(null), p = G(null), m = G(null), [h, g] = U(null), _ = G(!1), v = h?.modal, y = h?.open, b = typeof o == "boolean" ? o : !!h && !h.modal && h.open && !!l;
	W(() => {
		if (!l || v) return;
		function e(e) {
			l && e.relatedTarget && iu(e) && (e.type === "focusin" ? _.current &&= (ou(l), !1) : (au(l), _.current = !0));
		}
		return ks(js(l, "focusin", e, !0), js(l, "focusout", e, !0));
	}, [l, v]), W(() => {
		!l || y !== !1 || (ou(l), _.current = !1);
	}, [y, l]);
	let x = K(() => ({
		beforeOutsideRef: d,
		afterOutsideRef: f,
		beforeInsideRef: p,
		afterInsideRef: m,
		portalNode: l,
		setFocusManagerState: g
	}), [l]);
	return /* @__PURE__ */ Y(D, { children: [u, /* @__PURE__ */ Y(ad.Provider, {
		value: x,
		children: [
			b && l && /* @__PURE__ */ Y(Fc, {
				"data-type": "outside",
				ref: d,
				onFocus: (e) => {
					iu(e, l) ? p.current?.focus() : ru(h ? h.domReference : null)?.focus();
				}
			}),
			b && l && /* @__PURE__ */ Y("span", {
				"aria-owns": l.id,
				style: id
			}),
			l && /* @__PURE__ */ Tt(n, l),
			b && l && /* @__PURE__ */ Y(Fc, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					iu(e, l) ? m.current?.focus() : (nu(h ? h.domReference : null)?.focus(), h?.closeOnFocusOut && h?.onOpenChange(!1, $("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/createEventEmitter.js
function ud() {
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/components/FloatingTree.js
J();
var dd = /* @__PURE__ */ de(null), fd = /* @__PURE__ */ de(null), pd = () => Fe(dd)?.id || null, md = (e) => {
	let t = Fe(fd);
	return e ?? t;
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/resolveRef.js
function hd(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/components/FloatingFocusManager.js
J();
function gd(e, t) {
	let n = os(Wc(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var _d = 20, vd = [];
function yd() {
	vd = vd.filter((e) => e.deref()?.isConnected);
}
function bd(e) {
	yd(), e && as(e) !== "body" && (vd.push(new WeakRef(e)), vd.length > _d && (vd = vd.slice(-_d)));
}
function xd() {
	return yd(), vd[vd.length - 1]?.deref();
}
function Sd(e) {
	return e ? Ql(e) ? e : eu(e)[0] || e : null;
}
function Cd(e, t) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !t.current.includes("floating") && !e.getAttribute("role")?.includes("dialog")) return;
	let n = $l(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return Ql(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), r = e.getAttribute("tabindex");
	t.current.includes("floating") || n.length === 0 ? r !== "0" && e.setAttribute("tabindex", "0") : (r !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function wd(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, restoreFocus: o = !1, modal: s = !0, closeOnFocusOut: c = !0, openInteractionType: l = "", nextFocusableElement: u, previousFocusableElement: d, beforeContentFocusGuardRef: f, externalTree: p, getInsideElements: m } = e, h = "rootStore" in t ? t.rootStore : t, g = h.useState("open"), _ = h.useState("domReferenceElement"), v = h.useState("floatingElement"), { events: y, dataRef: b } = h.context, x = Z(() => b.current.floatingContext?.nodeId), S = i === !1, C = Xc(_) && S, w = G(["content"]), T = ko(i), E = ko(a), O = ko(l), k = md(p), A = od(), j = G(!1), M = G(!1), N = G(!1), P = G(null), ee = G(""), F = G(""), te = G(null), I = G(null), L = go(te, f, A?.beforeInsideRef), ne = go(I, A?.afterInsideRef), R = Vs(), z = Vs(), re = Rs(), B = A != null, V = Qc(v), ie = Z((e = V) => e ? eu(e) : []), ae = Z(() => m?.().filter((e) => e != null) ?? []);
	W(() => {
		if (r || !s) return;
		function e(e) {
			e.key === "Tab" && Uc(V, Hc(As(V))) && ie().length === 0 && !C && tc(e);
		}
		return js(As(V), "keydown", e);
	}, [
		r,
		_,
		V,
		s,
		w,
		C,
		ie
	]), W(() => {
		if (r || !g) return;
		let e = As(V);
		function t() {
			N.current = !1;
		}
		function n(e) {
			let t = Wc(e), n = ae();
			N.current = !(Uc(v, t) || Uc(_, t) || Uc(A?.portalNode, t) || n.some((e) => e === t || Uc(e, t))), F.current = e.pointerType || "keyboard", t?.closest("[data-base-ui-click-trigger]") && (M.current = !0);
		}
		function i() {
			F.current = "keyboard";
		}
		return ks(js(e, "pointerdown", n, !0), js(e, "pointerup", t, !0), js(e, "pointercancel", t, !0), js(e, "keydown", i, !0));
	}, [
		r,
		v,
		_,
		V,
		g,
		A,
		ae
	]), W(() => {
		if (r || !c) return;
		let e = As(V);
		function t() {
			M.current = !0, z.start(0, () => {
				M.current = !1;
			});
		}
		function n(e) {
			let t = Wc(e);
			Ql(t) && (P.current = t);
		}
		function i(t) {
			let n = t.relatedTarget, r = t.currentTarget, i = Wc(t);
			queueMicrotask(() => {
				let a = x(), c = h.context.triggerElements, l = ae(), f = n?.hasAttribute(lu("focus-guard")) && [
					te.current,
					I.current,
					A?.beforeInsideRef.current,
					A?.afterInsideRef.current,
					A?.beforeOutsideRef.current,
					A?.afterOutsideRef.current,
					hd(d),
					hd(u)
				].includes(n), p = !(Uc(_, n) || Uc(v, n) || Uc(n, v) || Uc(A?.portalNode, n) || l.some((e) => e === n || Uc(e, n)) || n != null && c.hasElement(n) || c.hasMatchingElement((e) => Uc(e, n)) || f || k && (su(k.nodesRef.current, a).find((e) => Uc(e.context?.elements.floating, n) || Uc(e.context?.elements.domReference, n)) || cu(k.nodesRef.current, a).find((e) => [e.context?.elements.floating, Qc(e.context?.elements.floating)].includes(n) || e.context?.elements.domReference === n)));
				if (r === _ && V && Cd(V, w), o && r !== _ && !Rl(i) && Hc(e) === e.body) {
					if (us(V) && (V.focus(), o === "popup")) {
						re.request(() => {
							V.focus();
						});
						return;
					}
					let e = ie(), t = P.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || V;
					us(n) && n.focus();
				}
				if (b.current.insideReactTree) {
					b.current.insideReactTree = !1;
					return;
				}
				(C || !s) && n && p && !M.current && (C || n !== xd()) && (j.current = !0, h.setOpen(!1, $(wc, t)));
			});
		}
		function a() {
			N.current || (b.current.insideReactTree = !0, R.start(0, () => {
				b.current.insideReactTree = !1;
			}));
		}
		let l = us(_) ? _ : null;
		if (!(!v && !l)) return ks(l && js(l, "focusout", i), l && js(l, "pointerdown", t), v && js(v, "focusin", n), v && js(v, "focusout", i), v && A && js(v, "focusout", a, !0));
	}, [
		r,
		_,
		v,
		V,
		s,
		k,
		A,
		h,
		c,
		o,
		ie,
		C,
		x,
		w,
		b,
		R,
		z,
		re,
		u,
		d,
		ae
	]), W(() => {
		if (r || !v || !g) return;
		let e = Array.from(A?.portalNode?.querySelectorAll(`[${lu("portal")}]`) || []), t = (k ? cu(k.nodesRef.current, x()) : []).find((e) => Xc(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Cu([
			...[
				v,
				...e,
				te.current,
				I.current,
				A?.beforeOutsideRef.current,
				A?.afterOutsideRef.current,
				...ae()
			],
			t,
			hd(d),
			hd(u),
			C ? _ : null
		].filter((e) => e != null), {
			ariaHidden: s || C,
			mark: !1
		}), i = Cu([v, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		g,
		r,
		_,
		v,
		s,
		w,
		A,
		C,
		k,
		x,
		u,
		d,
		ae
	]), X(() => {
		if (!g || r || !us(V)) return;
		let e = Hc(As(V));
		queueMicrotask(() => {
			let t = T.current, n = typeof t == "function" ? t(O.current || "") : t;
			if (n === void 0 || n === !1 || Uc(V, e)) return;
			let r = null, i = () => (r ??= ie(V), r[0] || V), a;
			a = n === !0 || n === null ? i() : hd(n), a ||= i(), du(a, { preventScroll: a === V });
		});
	}, [
		r,
		g,
		V,
		S,
		ie,
		T,
		O
	]), X(() => {
		if (r || !V) return;
		let e = As(V);
		bd(Hc(e));
		function t(e) {
			if (e.open || (ee.current = gd(e.nativeEvent, F.current)), e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave" && (j.current = !0), e.reason === "outside-press") if (e.nested) j.current = !1;
			else if (rc(e.nativeEvent) || ic(e.nativeEvent)) j.current = !1;
			else {
				let e = !1;
				As(V).createElement("div").focus({ get preventScroll() {
					return e = !0, !1;
				} }), e ? j.current = !1 : j.current = !0;
			}
		}
		y.on("openchange", t);
		function n() {
			let e = E.current, t = typeof e == "function" ? e(ee.current) : e;
			if (t === void 0 || t === !1) return null;
			if (t === null && (t = !0), typeof t == "boolean") {
				let e = _ || xd();
				return e && e.isConnected ? e : null;
			}
			let n = _ || xd();
			return hd(t) || n || null;
		}
		return () => {
			y.off("openchange", t);
			let r = Hc(e), i = ae(), a = Uc(v, r) || i.some((e) => e === r || Uc(e, r)) || k && su(k.nodesRef.current, x(), !1).some((e) => Uc(e.context?.elements.floating, r)), o = E.current, s = n();
			queueMicrotask(() => {
				let t = Sd(s), n = typeof o != "boolean";
				o && !j.current && us(t) && (!(!n && t !== r && r !== e.body) || a) && t.focus({ preventScroll: !0 }), j.current = !1;
			});
		};
	}, [
		r,
		v,
		V,
		E,
		b,
		y,
		k,
		_,
		x,
		ae
	]), X(() => {
		if (!Ks || g || !v) return;
		let e = Hc(As(v));
		!us(e) || !Jc(e) || Uc(v, e) && e.blur();
	}, [g, v]), X(() => {
		if (!(r || !A)) return A.setFocusManagerState({
			modal: s,
			closeOnFocusOut: c,
			open: g,
			onOpenChange: h.setOpen,
			domReference: _
		}), () => {
			A.setFocusManagerState(null);
		};
	}, [
		r,
		A,
		s,
		g,
		h,
		c,
		_
	]), X(() => {
		if (!(r || !V)) return Cd(V, w), () => {
			queueMicrotask(yd);
		};
	}, [
		r,
		V,
		w
	]);
	let oe = !r && (s ? !C : !0) && (B || s);
	return /* @__PURE__ */ Y(D, { children: [
		oe && /* @__PURE__ */ Y(Fc, {
			"data-type": "inside",
			ref: L,
			onFocus: (e) => {
				if (s) {
					let e = ie();
					du(e[e.length - 1]);
				} else A?.portalNode && (j.current = !1, iu(e, A.portalNode) ? nu(_)?.focus() : hd(d ?? A.beforeOutsideRef)?.focus());
			}
		}),
		n,
		oe && /* @__PURE__ */ Y(Fc, {
			"data-type": "inside",
			ref: ne,
			onFocus: (e) => {
				s ? du(ie()[0]) : A?.portalNode && (c && (j.current = !0), iu(e, A.portalNode) ? ru(_)?.focus() : hd(u ?? A.afterOutsideRef)?.focus());
			}
		})
	] });
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useClick.js
J();
function Td(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.context.dataRef, { enabled: i = !0, event: a = "click", toggle: o = !0, ignoreMouse: s = !1, stickIfOpen: c = !0, touchOpenDelay: l = 0, reason: u = fc } = t, d = G(void 0), f = Rs(), p = Vs(), m = K(() => ({
		onPointerDown(e) {
			d.current = e.pointerType;
		},
		onMouseDown(e) {
			let t = d.current, i = e.nativeEvent, m = n.select("open");
			if (e.button !== 0 || a === "click" || ac(t, !0) && s) return;
			let h = r.current.openEvent, g = h?.type, _ = n.select("domReferenceElement") !== e.currentTarget, v = m && _ || !(m && o && (!(h && c) || g === "click" || g === "mousedown")), y = Wc(i);
			if (Jc(y)) {
				let e = $(u, i, y);
				v && t === "touch" && l > 0 ? p.start(l, () => {
					n.setOpen(!0, e);
				}) : n.setOpen(v, e);
				return;
			}
			let b = e.currentTarget;
			f.request(() => {
				let e = $(u, i, b);
				v && t === "touch" && l > 0 ? p.start(l, () => {
					n.setOpen(!0, e);
				}) : n.setOpen(v, e);
			});
		},
		onClick(e) {
			if (a === "mousedown-only") return;
			let t = d.current;
			if (a === "mousedown" && t) {
				d.current = void 0;
				return;
			}
			if (ac(t, !0) && s) return;
			let i = n.select("open"), f = r.current.openEvent, m = n.select("domReferenceElement") !== e.currentTarget, h = i && m || !(i && o && (!(f && c) || oc(f))), g = $(u, e.nativeEvent, e.currentTarget);
			h && t === "touch" && l > 0 ? p.start(l, () => {
				n.setOpen(!0, g);
			}) : n.setOpen(h, g);
		},
		onKeyDown() {
			d.current = void 0;
		}
	}), [
		r,
		a,
		s,
		n,
		c,
		o,
		f,
		p,
		l,
		u
	]);
	return K(() => i ? { reference: m } : ns, [i, m]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useClientPoint.js
J();
function Ed(e, t) {
	let n = null, r = null, i = !1;
	return {
		contextElement: e || void 0,
		getBoundingClientRect() {
			let a = e?.getBoundingClientRect() || {
				width: 0,
				height: 0,
				x: 0,
				y: 0
			}, o = t.axis === "x" || t.axis === "both", s = t.axis === "y" || t.axis === "both", c = ["mouseenter", "mousemove"].includes(t.dataRef.current.openEvent?.type || "") && t.pointerType !== "touch", l = a.width, u = a.height, d = a.x, f = a.y;
			return n == null && t.x && o && (n = a.x - t.x), r == null && t.y && s && (r = a.y - t.y), d -= n || 0, f -= r || 0, l = 0, u = 0, !i || c ? (l = t.axis === "y" ? a.width : 0, u = t.axis === "x" ? a.height : 0, d = o && t.x != null ? t.x : d, f = s && t.y != null ? t.y : f) : i && !c && (u = t.axis === "x" ? a.height : u, l = t.axis === "y" ? a.width : l), i = !0, {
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
function Dd(e) {
	return e != null && e.clientX != null;
}
function Od(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.useState("open"), i = n.useState("floatingElement"), a = n.useState("domReferenceElement"), o = n.context.dataRef, { enabled: s = !0, axis: c = "both" } = t, l = G(!1), u = G(null), [d, f] = U(), [p, m] = U([]), h = Z((e, t, r) => {
		l.current || o.current.openEvent && !Dd(o.current.openEvent) || n.set("positionReference", Ed(r ?? a, {
			x: e,
			y: t,
			axis: c,
			dataRef: o,
			pointerType: d
		}));
	}), g = Z((e) => {
		r ? u.current || m([]) : h(e.clientX, e.clientY, e.currentTarget);
	}), _ = ac(d) ? i : r, v = q(() => {
		if (!_ || !s) return;
		let e = os(i);
		function t(e) {
			Uc(i, Wc(e)) ? (u.current?.(), u.current = null) : h(e.clientX, e.clientY);
		}
		if (!o.current.openEvent || Dd(o.current.openEvent)) return u.current = js(e, "mousemove", t), () => {
			u.current?.(), u.current = null;
		};
		n.set("positionReference", a);
	}, [
		_,
		s,
		i,
		o,
		a,
		n,
		h
	]);
	W(() => v(), [v, p]), W(() => {
		s && !i && (l.current = !1);
	}, [s, i]), W(() => {
		!s && r && (l.current = !0);
	}, [s, r]);
	let y = K(() => {
		function e(e) {
			f(e.pointerType);
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove: g,
			onMouseEnter: g
		};
	}, [g]);
	return K(() => s ? {
		reference: y,
		trigger: y
	} : {}, [s, y]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useDismiss.js
J();
var kd = {
	intentional: "onClick",
	sloppy: "onPointerDown"
};
function Ad() {
	return !1;
}
function jd(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function Md(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.useState("open"), i = n.useState("floatingElement"), { dataRef: a } = n.context, { enabled: o = !0, escapeKey: s = !0, outsidePress: c = !0, outsidePressEvent: l = "sloppy", referencePress: u = Ad, referencePressEvent: d = "sloppy", bubbles: f, externalTree: p } = t, m = md(p), h = Z(typeof c == "function" ? c : () => !1), g = typeof c == "function" ? h : c, _ = g !== !1, v = Z(() => l), y = G(!1), b = G(!1), x = G(!1), { escapeKey: S, outsidePress: C } = jd(f), w = G(null), T = Vs(), E = Vs(), D = Z(() => {
		E.clear(), a.current.insideReactTree = !1;
	}), O = G(!1), k = G(""), A = Z(u), j = Z((e) => {
		if (!r || !o || !s || e.key !== "Escape" || O.current) return;
		let t = a.current.floatingContext?.nodeId, i = m ? su(m.nodesRef.current, t) : [];
		if (!S && i.length > 0) {
			let e = !0;
			if (i.forEach((t) => {
				t.context?.open && !t.context.dataRef.current.__escapeKeyBubbles && (e = !1);
			}), !e) return;
		}
		let c = $(Tc, nc(e) ? e.nativeEvent : e);
		n.setOpen(!1, c), !S && !c.isPropagationAllowed && e.stopPropagation();
	}), M = Z(() => {
		a.current.insideReactTree = !0, E.start(0, D);
	});
	W(() => {
		if (!r || !o) return;
		a.current.__escapeKeyBubbles = S, a.current.__outsidePressBubbles = C;
		let e = new Bs(), t = new Bs();
		function c() {
			e.clear(), O.current = !0;
		}
		function l() {
			e.start(xs() ? 5 : 0, () => {
				O.current = !1;
			});
		}
		function u() {
			x.current = !0, t.start(0, () => {
				x.current = !1;
			});
		}
		function d() {
			y.current = !1, b.current = !1;
		}
		function f() {
			let e = k.current, t = e === "pen" || !e ? "mouse" : e, n = v(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function p(e) {
			let t = f();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function h(e) {
			let t = a.current.floatingContext?.nodeId, r = m && su(m.nodesRef.current, t).some((t) => Kc(e, t.context?.elements.floating));
			return Kc(e, n.select("floatingElement")) || Kc(e, n.select("domReferenceElement")) || r;
		}
		function E(e) {
			if (p(e)) {
				D();
				return;
			}
			if (a.current.insideReactTree) {
				D();
				return;
			}
			let r = Wc(e), i = `[${lu("inert")}]`, o = ls(r) ? r.getRootNode() : null, s = Array.from((ds(o) ? o : As(n.select("floatingElement"))).querySelectorAll(i)), c = n.context.triggerElements;
			if (r && (c.hasElement(r) || c.hasMatchingElement((e) => Uc(e, r)))) return;
			let l = ls(r) ? r : null;
			for (; l && !Ss(l);) {
				let e = Ts(l);
				if (Ss(e) || !ls(e)) break;
				l = e;
			}
			if (s.length && ls(r) && !qc(r) && !Uc(r, n.select("floatingElement")) && s.every((e) => !Uc(l, e))) return;
			if (us(r) && !("touches" in e)) {
				let t = Ss(r), n = Cs(r), i = /auto|scroll/, a = t || i.test(n.overflowX), o = t || i.test(n.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = n.direction === "rtl", u = c && (l ? e.offsetX <= r.offsetWidth - r.clientWidth : e.offsetX > r.clientWidth), d = s && e.offsetY > r.clientHeight;
				if (u || d) return;
			}
			if (h(e)) return;
			if (f() === "intentional" && x.current) {
				t.clear(), x.current = !1;
				return;
			}
			if (typeof g == "function" && !g(e)) return;
			let u = a.current.floatingContext?.nodeId, d = m ? su(m.nodesRef.current, u) : [];
			if (d.length > 0) {
				let e = !0;
				if (d.forEach((t) => {
					t.context?.open && !t.context.dataRef.current.__outsidePressBubbles && (e = !1);
				}), !e) return;
			}
			n.setOpen(!1, $(hc, e)), D();
		}
		function A(e) {
			f() !== "sloppy" || e.pointerType === "touch" || !n.select("open") || !o || Kc(e, n.select("floatingElement")) || Kc(e, n.select("domReferenceElement")) || E(e);
		}
		function M(e) {
			if (f() !== "sloppy" || !n.select("open") || !o || Kc(e, n.select("floatingElement")) || Kc(e, n.select("domReferenceElement"))) return;
			let t = e.touches[0];
			t && (w.current = {
				startTime: Date.now(),
				startX: t.clientX,
				startY: t.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, T.start(1e3, () => {
				w.current && (w.current.dismissOnTouchEnd = !1, w.current.dismissOnMouseDown = !1);
			}));
		}
		function N(e, t) {
			let n = Wc(e);
			if (!n) return;
			let r = js(n, e.type, () => {
				t(e), r();
			});
		}
		function P(e) {
			k.current = "touch", N(e, M);
		}
		function ee(e) {
			T.clear(), e.type === "pointerdown" && (k.current = e.pointerType), !(e.type === "mousedown" && w.current && !w.current.dismissOnMouseDown) && N(e, (e) => {
				e.type === "pointerdown" ? A(e) : E(e);
			});
		}
		function F(e) {
			if (!y.current) return;
			let n = b.current;
			if (d(), f() === "intentional") {
				if (e.type === "pointercancel") {
					n && u();
					return;
				}
				if (!h(e)) {
					if (n) {
						u();
						return;
					}
					typeof g == "function" && !g(e) || (t.clear(), x.current = !0, D());
				}
			}
		}
		function te(e) {
			if (f() !== "sloppy" || !w.current || Kc(e, n.select("floatingElement")) || Kc(e, n.select("domReferenceElement"))) return;
			let t = e.touches[0];
			if (!t) return;
			let r = Math.abs(t.clientX - w.current.startX), i = Math.abs(t.clientY - w.current.startY), a = Math.sqrt(r * r + i * i);
			a > 5 && (w.current.dismissOnTouchEnd = !0), a > 10 && (E(e), T.clear(), w.current = null);
		}
		function I(e) {
			N(e, te);
		}
		function L(e) {
			f() !== "sloppy" || !w.current || Kc(e, n.select("floatingElement")) || Kc(e, n.select("domReferenceElement")) || (w.current.dismissOnTouchEnd && E(e), T.clear(), w.current = null);
		}
		function ne(e) {
			N(e, L);
		}
		let R = As(i), z = ks(s && ks(js(R, "keydown", j), js(R, "compositionstart", c), js(R, "compositionend", l)), _ && ks(js(R, "click", ee, !0), js(R, "pointerdown", ee, !0), js(R, "pointerup", F, !0), js(R, "pointercancel", F, !0), js(R, "mousedown", ee, !0), js(R, "mouseup", F, !0), js(R, "touchstart", P, !0), js(R, "touchmove", I, !0), js(R, "touchend", ne, !0)));
		return () => {
			z(), e.clear(), t.clear(), d(), x.current = !1;
		};
	}, [
		a,
		i,
		s,
		_,
		g,
		r,
		o,
		S,
		C,
		j,
		D,
		v,
		m,
		n,
		T
	]), W(D, [g, D]);
	let N = K(() => ({
		onKeyDown: j,
		[kd[d]]: (e) => {
			A() && n.setOpen(!1, $(fc, e.nativeEvent));
		},
		...d !== "intentional" && { onClick(e) {
			A() && n.setOpen(!1, $("trigger-press", e.nativeEvent));
		} }
	}), [
		j,
		n,
		d,
		A
	]), P = Z((e) => {
		if (!r || !o || e.button !== 0) return;
		let t = Wc(e.nativeEvent);
		Uc(n.select("floatingElement"), t) && (y.current || (y.current = !0, b.current = !1));
	}), ee = Z((e) => {
		!r || !o || (e.defaultPrevented || e.nativeEvent.defaultPrevented) && y.current && (b.current = !0);
	}), F = K(() => ({
		onKeyDown: j,
		onPointerDown: ee,
		onMouseDown: ee,
		onClickCapture: M,
		onMouseDownCapture(e) {
			M(), P(e);
		},
		onPointerDownCapture(e) {
			M(), P(e);
		},
		onMouseUpCapture: M,
		onTouchEndCapture: M,
		onTouchMoveCapture: M
	}), [
		j,
		M,
		P,
		ee
	]);
	return K(() => o ? {
		reference: N,
		floating: F,
		trigger: N
	} : {}, [
		o,
		N,
		F
	]);
}
//#endregion
//#region node_modules/.pnpm/@floating-ui+core@1.7.5/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Nd(e, t, n) {
	let { reference: r, floating: i } = e, a = fl(t), o = pl(t), s = dl(o), c = cl(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	switch (ll(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end":
			p[o] += f * (n && l ? -1 : 1);
			break;
	}
	return p;
}
async function Pd(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = sl(t, e), p = Tl(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = El(await i.getClippingRect({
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
	}, y = El(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var Fd = 50, Id = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Pd
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Nd(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < Fd && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Nd(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Ld = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = sl(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = cl(r), _ = fl(o), v = cl(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Cl(o)] : hl(o)), x = p !== "none";
			!d && x && b.push(...Sl(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = ml(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== fl(t)) || T.every((e) => fl(e.placement) === _ ? e.overflows[0] > 0 : !0))) return {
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
								let t = fl(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function Rd(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function zd(e) {
	return $c.some((t) => e[t] >= 0);
}
var Bd = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = sl(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = Rd(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: zd(e)
					} };
				}
				case "escaped": {
					let e = Rd(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: zd(e)
					} };
				}
				default: return {};
			}
		}
	};
}, Vd = /* @__PURE__ */ new Set(["left", "top"]);
async function Hd(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = cl(n), s = ll(n), c = fl(n) === "y", l = Vd.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = sl(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var Ud = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Hd(t, e);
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
}, Wd = function(e) {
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
			} }, ...l } = sl(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = fl(cl(i)), p = ul(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = ol(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = ol(n, h, r);
			}
			let g = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, Gd = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = sl(e, t), u = {
				x: n,
				y: r
			}, d = fl(i), f = ul(d), p = u[f], m = u[d], h = sl(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: 0,
				crossAxis: 0,
				...h
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = Vd.has(cl(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, Kd = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = sl(e, t), u = await o.detectOverflow(t, l), d = cl(i), f = ll(i), p = fl(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = el(h - u[g], v), x = el(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = tl(u.left, 0), t = tl(u.right, 0), n = tl(u.top, 0), r = tl(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : tl(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : tl(u.top, u.bottom));
			}
			await c({
				...t,
				availableWidth: w,
				availableHeight: C
			});
			let T = await o.getDimensions(s.floating);
			return m !== T.width || h !== T.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region node_modules/.pnpm/@floating-ui+dom@1.7.6/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function qd(e) {
	let t = Cs(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = us(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = nl(n) !== a || nl(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Jd(e) {
	return ls(e) ? e : e.contextElement;
}
function Yd(e) {
	let t = Jd(e);
	if (!us(t)) return il(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = qd(t), o = (a ? nl(n.width) : n.width) / r, s = (a ? nl(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var Xd = /* @__PURE__ */ il(0);
function Zd(e) {
	let t = os(e);
	return !xs() || !t.visualViewport ? Xd : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Qd(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== os(e) ? !1 : t;
}
function $d(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Jd(e), o = il(1);
	t && (r ? ls(r) && (o = Yd(r)) : o = Yd(e));
	let s = Qd(a, n, r) ? Zd(a) : il(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = os(a), t = r && ls(r) ? os(r) : r, n = e, i = Os(n);
		for (; i && r && t !== n;) {
			let e = Yd(i), t = i.getBoundingClientRect(), r = Cs(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = os(i), i = Os(n);
		}
	}
	return El({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function ef(e, t) {
	let n = ws(e).scrollLeft;
	return t ? t.left + n : $d(ss(e)).left + n;
}
function tf(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ef(e, n),
		y: n.top + t.scrollTop
	};
}
function nf(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = ss(r), s = t ? ms(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = il(1), u = il(0), d = us(r);
	if ((d || !d && !a) && ((as(r) !== "body" || fs(o)) && (c = ws(r)), d)) {
		let e = $d(r);
		l = Yd(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? tf(o, c) : il(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function rf(e) {
	return Array.from(e.getClientRects());
}
function af(e) {
	let t = ss(e), n = ws(e), r = e.ownerDocument.body, i = tl(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = tl(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + ef(e), s = -n.scrollTop;
	return Cs(r).direction === "rtl" && (o += tl(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var of = 25;
function sf(e, t) {
	let n = os(e), r = ss(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = xs();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = ef(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= of && (a -= o);
	} else l <= of && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function cf(e, t) {
	let n = $d(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = us(e) ? Yd(e) : il(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function lf(e, t, n) {
	let r;
	if (t === "viewport") r = sf(e, n);
	else if (t === "document") r = af(ss(e));
	else if (ls(t)) r = cf(t, n);
	else {
		let n = Zd(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return El(r);
}
function uf(e, t) {
	let n = Ts(e);
	return n === t || !ls(n) || Ss(n) ? !1 : Cs(n).position === "fixed" || uf(n, t);
}
function df(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Ds(e, [], !1).filter((e) => ls(e) && as(e) !== "body"), i = null, a = Cs(e).position === "fixed", o = a ? Ts(e) : e;
	for (; ls(o) && !Ss(o);) {
		let t = Cs(o), n = ys(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || fs(o) && !n && uf(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Ts(o);
	}
	return t.set(e, r), r;
}
function ff(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ms(t) ? [] : df(t, this._c) : [].concat(n), r], o = lf(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = lf(t, a[e], i);
		s = tl(n.top, s), c = el(n.right, c), l = el(n.bottom, l), u = tl(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function pf(e) {
	let { width: t, height: n } = qd(e);
	return {
		width: t,
		height: n
	};
}
function mf(e, t, n) {
	let r = us(t), i = ss(t), a = n === "fixed", o = $d(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = il(0);
	function l() {
		c.x = ef(i);
	}
	if (r || !r && !a) if ((as(t) !== "body" || fs(i)) && (s = ws(t)), r) {
		let e = $d(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? tf(i, s) : il(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function hf(e) {
	return Cs(e).position === "static";
}
function gf(e, t) {
	if (!us(e) || Cs(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return ss(e) === n && (n = n.ownerDocument.body), n;
}
function _f(e, t) {
	let n = os(e);
	if (ms(e)) return n;
	if (!us(e)) {
		let t = Ts(e);
		for (; t && !Ss(t);) {
			if (ls(t) && !hf(t)) return t;
			t = Ts(t);
		}
		return n;
	}
	let r = gf(e, t);
	for (; r && ps(r) && hf(r);) r = gf(r, t);
	return r && Ss(r) && hf(r) && !ys(r) ? n : r || bs(e) || n;
}
var vf = async function(e) {
	let t = this.getOffsetParent || _f, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: mf(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function yf(e) {
	return Cs(e).direction === "rtl";
}
var bf = {
	convertOffsetParentRelativeRectToViewportRelativeRect: nf,
	getDocumentElement: ss,
	getClippingRect: ff,
	getOffsetParent: _f,
	getElementRects: vf,
	getClientRects: rf,
	getDimensions: pf,
	getScale: Yd,
	isElement: ls,
	isRTL: yf
};
function xf(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Sf(e, t) {
	let n = null, r, i = ss(e);
	function a() {
		var e;
		clearTimeout(r), (e = n) == null || e.disconnect(), n = null;
	}
	function o(s, c) {
		s === void 0 && (s = !1), c === void 0 && (c = 1), a();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (s || t(), !f || !p) return;
		let m = rl(d), h = rl(i.clientWidth - (u + f)), g = rl(i.clientHeight - (d + p)), _ = rl(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: tl(0, el(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (n !== c) {
				if (!y) return o();
				n ? o(!1, n) : r = setTimeout(() => {
					o(!1, 1e-7);
				}, 1e3);
			}
			n === 1 && !xf(l, e.getBoundingClientRect()) && o(), y = !1;
		}
		try {
			n = new IntersectionObserver(b, {
				...v,
				root: i.ownerDocument
			});
		} catch {
			n = new IntersectionObserver(b, v);
		}
		n.observe(e);
	}
	return o(!0), a;
}
function Cf(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Jd(e), u = i || a ? [...l ? Ds(l) : [], ...t ? Ds(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n, { passive: !0 }), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Sf(l, n) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? $d(e) : null;
	c && g();
	function g() {
		let t = $d(e);
		h && !xf(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var wf = Ud, Tf = Wd, Ef = Ld, Df = Kd, Of = Bd, kf = Gd, Af = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: bf,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return Id(e, t, {
		...i,
		platform: a
	});
};
//#endregion
//#region node_modules/.pnpm/@floating-ui+react-dom@2.1.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1_/node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
J();
var jf = typeof document < "u" ? Ne : function() {};
function Mf(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Mf(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Mf(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function Nf(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Pf(e, t) {
	let n = Nf(e);
	return Math.round(t * n) / n;
}
function Ff(e) {
	let t = G(e);
	return jf(() => {
		t.current = e;
	}), t;
}
function If(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = U({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = U(r);
	Mf(f, r) || p(r);
	let [m, h] = U(null), [g, _] = U(null), v = q((e) => {
		e !== S.current && (S.current = e, h(e));
	}, []), y = q((e) => {
		e !== C.current && (C.current = e, _(e));
	}, []), b = a || m, x = o || g, S = G(null), C = G(null), w = G(u), T = c != null, E = Ff(c), D = Ff(i), O = Ff(l), k = q(() => {
		if (!S.current || !C.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: f
		};
		D.current && (e.platform = D.current), Af(S.current, C.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: O.current !== !1
			};
			A.current && !Mf(w.current, t) && (w.current = t, an(() => {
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
	jf(() => {
		l === !1 && w.current.isPositioned && (w.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let A = G(!1);
	jf(() => (A.current = !0, () => {
		A.current = !1;
	}), []), jf(() => {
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
		let t = Pf(M.floating, u.x), r = Pf(M.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...Nf(M.floating) >= 1.5 && { willChange: "transform" }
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
var Lf = (e, t) => {
	let n = wf(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Rf = (e, t) => {
	let n = Tf(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, zf = (e, t) => ({
	fn: kf(e).fn,
	options: [e, t]
}), Bf = (e, t) => {
	let n = Ef(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Vf = (e, t) => {
	let n = Df(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Hf = (e, t) => {
	let n = Of(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Uf = {
	open: Q((e) => e.open),
	transitionStatus: Q((e) => e.transitionStatus),
	domReferenceElement: Q((e) => e.domReferenceElement),
	referenceElement: Q((e) => e.positionReference ?? e.referenceElement),
	floatingElement: Q((e) => e.floatingElement),
	floatingId: Q((e) => e.floatingId)
}, Wf = class extends rs {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: ud(),
			nested: n,
			triggerElements: i
		}, Uf), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && oc(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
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
		if (this.syncOnly) {
			this.context.onOpenChange?.(e, t);
			return;
		}
		this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/useTransitionStatus.js
J();
function Gf(e, t = !1, n = !1) {
	let [r, i] = U(e && t ? "idle" : void 0), [a, o] = U(e);
	return e && !a && (o(!0), i("starting")), !e && a && r !== "ending" && !n && i("ending"), !e && !a && r === "ending" && i(void 0), X(() => {
		if (!e && a && r !== "ending" && n) {
			let e = Ls.request(() => {
				i("ending");
			});
			return () => {
				Ls.cancel(e);
			};
		}
	}, [
		e,
		a,
		r,
		n
	]), X(() => {
		if (!e || t) return;
		let n = Ls.request(() => {
			i(void 0);
		});
		return () => {
			Ls.cancel(n);
		};
	}, [t, e]), X(() => {
		if (!e || !t) return;
		e && a && r !== "idle" && i("starting");
		let n = Ls.request(() => {
			i("idle");
		});
		return () => {
			Ls.cancel(n);
		};
	}, [
		t,
		e,
		a,
		r
	]), {
		mounted: a,
		setMounted: o,
		transitionStatus: r
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/stateAttributesMapping.js
var Kf = /* @__PURE__ */ function(e) {
	return e.startingStyle = "data-starting-style", e.endingStyle = "data-ending-style", e;
}({}), qf = { [Kf.startingStyle]: "" }, Jf = { [Kf.endingStyle]: "" }, Yf = { transitionStatus(e) {
	return e === "starting" ? qf : e === "ending" ? Jf : null;
} };
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/useAnimationsFinished.js
J();
function Xf(e, t = !1, n = !0) {
	let r = Rs();
	return Z((i, a = null) => {
		r.cancel();
		let o = hd(e);
		if (o == null) return;
		let s = o, c = () => {
			an(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(s.getAnimations().map((e) => e.finished)).then(() => {
				a?.aborted || c();
			}).catch(() => {
				if (n) {
					a?.aborted || c();
					return;
				}
				let e = s.getAnimations();
				!a?.aborted && e.length > 0 && e.some((e) => e.pending || e.playState !== "finished") && l();
			});
		}
		if (t) {
			let e = Kf.startingStyle;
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
			return;
		}
		r.request(l);
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/useOpenChangeComplete.js
J();
function Zf(e) {
	let { enabled: t = !0, open: n, ref: r, onComplete: i } = e, a = Z(i), o = Xf(r, n, !1);
	W(() => {
		if (!t) return;
		let e = new AbortController();
		return o(a, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		a,
		o
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/popups/popupStoreUtils.js
J();
function Qf(e, t) {
	let n = G(null), r = G(null);
	return q((i) => {
		if (e !== void 0) {
			if (n.current !== null) {
				let e = n.current, i = r.current, a = t.context.triggerElements.getById(e);
				i && a === i && t.context.triggerElements.delete(e), n.current = null, r.current = null;
			}
			i !== null && (n.current = e, r.current = i, t.context.triggerElements.add(e, i));
		}
	}, [t, e]);
}
function $f(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = Qf(e, n), o = Z((t) => {
		if (a(t), !t || !n.select("open")) return;
		let i = n.select("activeTriggerId");
		if (i === e) {
			n.update({
				activeTriggerElement: t,
				...r
			});
			return;
		}
		i ?? n.update({
			activeTriggerId: e,
			activeTriggerElement: t,
			...r
		});
	});
	return X(() => {
		i && n.update({
			activeTriggerElement: t.current,
			...r
		});
	}, [
		i,
		n,
		t,
		...Object.values(r)
	]), {
		registerTrigger: o,
		isMountedByThisTrigger: i
	};
}
function ep(e) {
	let t = e.useState("open");
	X(() => {
		if (t && !e.select("activeTriggerId") && e.context.triggerElements.size === 1) {
			let t = e.context.triggerElements.entries().next();
			if (!t.done) {
				let [n, r] = t.value;
				e.update({
					activeTriggerId: n,
					activeTriggerElement: r
				});
			}
		}
	}, [t, e]);
}
function tp(e, t, n) {
	let { mounted: r, setMounted: i, transitionStatus: a } = Gf(e);
	t.useSyncedValues({
		mounted: r,
		transitionStatus: a
	});
	let o = Z(() => {
		i(!1), t.update({
			activeTriggerId: null,
			activeTriggerElement: null,
			mounted: !1
		}), n?.(), t.context.onOpenChangeComplete?.(!1);
	});
	return Zf({
		enabled: !t.useState("preventUnmountingOnClose"),
		open: e,
		ref: t.context.popupRef,
		onComplete() {
			e || o();
		}
	}), {
		forceUnmount: o,
		transitionStatus: a
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/popups/popupTriggerMap.js
var np = class {
	constructor() {
		this.elementsSet = /* @__PURE__ */ new Set(), this.idMap = /* @__PURE__ */ new Map();
	}
	add(e, t) {
		let n = this.idMap.get(e);
		n !== t && (n !== void 0 && this.elementsSet.delete(n), this.elementsSet.add(t), this.idMap.set(e, t));
	}
	delete(e) {
		let t = this.idMap.get(e);
		t && (this.elementsSet.delete(t), this.idMap.delete(e));
	}
	hasElement(e) {
		return this.elementsSet.has(e);
	}
	hasMatchingElement(e) {
		for (let t of this.elementsSet) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.elementsSet.values();
	}
	get size() {
		return this.idMap.size;
	}
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/utils/getEmptyRootContext.js
function rp() {
	return new Wf({
		open: !1,
		transitionStatus: void 0,
		floatingElement: null,
		referenceElement: null,
		triggerElements: new np(),
		floatingId: "",
		syncOnly: !1,
		nested: !1,
		onOpenChange: void 0
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/popups/store.js
function ip() {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		floatingRootContext: rp(),
		preventUnmountingOnClose: !1,
		payload: void 0,
		activeTriggerId: null,
		activeTriggerElement: null,
		triggerIdProp: void 0,
		popupElement: null,
		positionerElement: null,
		activeTriggerProps: ns,
		inactiveTriggerProps: ns,
		popupProps: ns
	};
}
var ap = Q((e) => e.triggerIdProp ?? e.activeTriggerId), op = {
	open: Q((e) => e.openProp ?? e.open),
	mounted: Q((e) => e.mounted),
	transitionStatus: Q((e) => e.transitionStatus),
	floatingRootContext: Q((e) => e.floatingRootContext),
	preventUnmountingOnClose: Q((e) => e.preventUnmountingOnClose),
	payload: Q((e) => e.payload),
	activeTriggerId: ap,
	activeTriggerElement: Q((e) => e.mounted ? e.activeTriggerElement : null),
	isTriggerActive: Q((e, t) => t !== void 0 && ap(e) === t),
	isOpenedByTrigger: Q((e, t) => t !== void 0 && ap(e) === t && e.open),
	isMountedByTrigger: Q((e, t) => t !== void 0 && ap(e) === t && e.mounted),
	triggerProps: Q((e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps),
	popupProps: Q((e) => e.popupProps),
	popupElement: Q((e) => e.popupElement),
	positionerElement: Q((e) => e.positionerElement)
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useFloatingRootContext.js
function sp(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = Ou(), a = pd() != null, o = ho(() => new Wf({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new np(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return X(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = ls(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useFloating.js
J();
function cp(e = {}) {
	let { nodeId: t, externalTree: n } = e, r = sp(e), i = e.rootContext || r, a = {
		reference: i.useState("referenceElement"),
		floating: i.useState("floatingElement"),
		domReference: i.useState("domReferenceElement")
	}, [o, s] = U(null), c = G(null), l = md(n);
	X(() => {
		a.domReference && (c.current = a.domReference);
	}, [a.domReference]);
	let u = If({
		...e,
		elements: {
			...a,
			...o && { reference: o }
		}
	}), d = q((e) => {
		let t = ls(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		s(t), u.refs.setReference(t);
	}, [u.refs]), [f, p] = U(void 0), [m, h] = U(null);
	i.useSyncedValue("referenceElement", f ?? null);
	let g = ls(f) ? f : null;
	i.useSyncedValue("domReferenceElement", f === void 0 ? a.domReference : g), i.useSyncedValue("floatingElement", m);
	let _ = q((e) => {
		(ls(e) || e === null) && (c.current = e, p(e)), (ls(u.refs.reference.current) || u.refs.reference.current === null || e !== null && !ls(e)) && u.refs.setReference(e);
	}, [u.refs, p]), v = q((e) => {
		h(e), u.refs.setFloating(e);
	}, [u.refs]), y = K(() => ({
		...u.refs,
		setReference: _,
		setFloating: v,
		setPositionReference: d,
		domReference: c
	}), [
		u.refs,
		_,
		v,
		d
	]), b = K(() => ({
		...u.elements,
		domReference: a.domReference
	}), [u.elements, a.domReference]), x = i.useState("open"), S = i.useState("floatingId"), C = K(() => ({
		...u,
		dataRef: i.context.dataRef,
		open: x,
		onOpenChange: i.setOpen,
		events: i.context.events,
		floatingId: S,
		refs: y,
		elements: b,
		nodeId: t,
		rootStore: i
	}), [
		u,
		y,
		b,
		t,
		i,
		x,
		S
	]);
	return X(() => {
		i.context.dataRef.current.floatingContext = C;
		let e = l?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = C);
	}), K(() => ({
		...u,
		context: C,
		refs: y,
		elements: b,
		rootStore: i
	}), [
		u,
		y,
		b,
		C,
		i
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useSyncedFloatingRootContext.js
function lp(e) {
	let { popupStore: t, treatPopupAsFloatingElement: n = !1, onOpenChange: r } = e, i = Ou(), a = pd() != null, o = t.useState("open"), s = t.useState("activeTriggerElement"), c = t.useState(n ? "popupElement" : "positionerElement"), l = t.context.triggerElements, u = ho(() => new Wf({
		open: o,
		transitionStatus: void 0,
		referenceElement: s,
		floatingElement: c,
		triggerElements: l,
		onOpenChange: r,
		floatingId: i,
		syncOnly: !0,
		nested: a
	})).current;
	return X(() => {
		let e = {
			open: o,
			floatingId: i,
			referenceElement: s,
			floatingElement: c
		};
		ls(s) && (e.domReferenceElement = s), u.state.positionReference === u.state.referenceElement && (e.positionReference = s), u.update(e);
	}, [
		o,
		i,
		s,
		c,
		u
	]), u.context.onOpenChange = r, u.context.nested = a, u;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useFocus.js
J();
var up = Xs && Js;
function dp(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, { events: r, dataRef: i } = n.context, { enabled: a = !0, delay: o } = t, s = G(!1), c = G(null), l = Vs(), u = G(!0);
	W(() => {
		let e = n.select("domReferenceElement");
		if (!a) return;
		let t = os(e);
		function r() {
			let e = n.select("domReferenceElement");
			!n.select("open") && us(e) && e === Hc(As(e)) && (s.current = !0);
		}
		function i() {
			u.current = !0;
		}
		function o() {
			u.current = !1;
		}
		return ks(js(t, "blur", r), up && js(t, "keydown", i, !0), up && js(t, "pointerdown", o, !0));
	}, [n, a]), W(() => {
		if (!a) return;
		function e(e) {
			if (e.reason === "trigger-press" || e.reason === "escape-key") {
				let e = n.select("domReferenceElement");
				ls(e) && (c.current = e, s.current = !0);
			}
		}
		return r.on("openchange", e), () => {
			r.off("openchange", e);
		};
	}, [
		r,
		a,
		n
	]);
	let d = K(() => ({
		onMouseLeave() {
			s.current = !1, c.current = null;
		},
		onFocus(e) {
			let t = e.currentTarget;
			if (s.current) {
				if (c.current === t) return;
				s.current = !1, c.current = null;
			}
			let r = Wc(e.nativeEvent);
			if (ls(r)) {
				if (up && !e.relatedTarget) {
					if (!u.current && !Jc(r)) return;
				} else if (!Zc(r)) return;
			}
			let i = Gc(e.relatedTarget, n.context.triggerElements), { nativeEvent: a, currentTarget: d } = e, f = typeof o == "function" ? o() : o;
			if (n.select("open") && i || f === 0 || f === void 0) {
				n.setOpen(!0, $(mc, a, d));
				return;
			}
			l.start(f, () => {
				s.current || n.setOpen(!0, $(mc, a, d));
			});
		},
		onBlur(e) {
			s.current = !1, c.current = null;
			let t = e.relatedTarget, r = e.nativeEvent, a = ls(t) && t.hasAttribute(lu("focus-guard")) && t.getAttribute("data-type") === "outside";
			l.start(0, () => {
				let e = n.select("domReferenceElement"), o = Hc(As(e));
				!t && o === e || Uc(i.current.floatingContext?.refs.floating.current, o) || Uc(e, o) || a || Gc(t ?? o, n.context.triggerElements) || n.setOpen(!1, $(mc, r));
			});
		}
	}), [
		i,
		n,
		l,
		o
	]);
	return K(() => a ? {
		reference: d,
		trigger: d
	} : {}, [a, d]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useHoverInteractionSharedState.js
var fp = class e {
	constructor() {
		this.pointerType = void 0, this.interactedInside = !1, this.handler = void 0, this.blockMouseMove = !0, this.performedPointerEventsMutation = !1, this.pointerEventsScopeElement = null, this.pointerEventsReferenceElement = null, this.pointerEventsFloatingElement = null, this.restTimeoutPending = !1, this.openChangeTimeout = new Bs(), this.restTimeout = new Bs(), this.handleCloseOptions = void 0;
	}
	static create() {
		return new e();
	}
	dispose = () => {
		this.openChangeTimeout.clear(), this.restTimeout.clear();
	};
	disposeEffect = () => this.dispose;
}, pp = /* @__PURE__ */ new WeakMap();
function mp(e) {
	if (!e.performedPointerEventsMutation) return;
	let t = e.pointerEventsScopeElement;
	t && pp.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), pp.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function hp(e, t) {
	let { scopeElement: n, referenceElement: r, floatingElement: i } = t, a = pp.get(n);
	a && a !== e && mp(a), mp(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = r, e.pointerEventsFloatingElement = i, pp.set(n, e), n.style.pointerEvents = "none", r.style.pointerEvents = "auto", i.style.pointerEvents = "auto";
}
function gp(e) {
	let t = ho(fp.create).current, n = e.context.dataRef.current;
	return n.hoverInteractionState ||= t, Ps(n.hoverInteractionState.disposeEffect), n.hoverInteractionState;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useHoverFloatingInteraction.js
J();
function _p(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.useState("open"), i = n.useState("floatingElement"), a = n.useState("domReferenceElement"), { dataRef: o } = n.context, { enabled: s = !0, closeDelay: c = 0, nodeId: l } = t, u = gp(n), d = md(), f = pd(), p = Z(() => uc(o.current.openEvent?.type, u.interactedInside)), m = Z(() => {
		let e = o.current.openEvent?.type;
		return e?.includes("mouse") && e !== "mousedown";
	}), h = Z((e) => Gc(e, n.context.triggerElements)), g = q((e) => {
		let t = cc(c, "close", u.pointerType), r = () => {
			n.setOpen(!1, $(pc, e)), d?.events.emit("floating.closed", e);
		};
		t ? u.openChangeTimeout.start(t, r) : (u.openChangeTimeout.clear(), r());
	}, [
		c,
		n,
		u,
		d
	]), _ = Z(() => {
		mp(u);
	}), v = Z((e) => {
		let t = Wc(e);
		if (!Yc(t)) {
			u.interactedInside = !1;
			return;
		}
		u.interactedInside = t?.closest("[aria-haspopup]") != null;
	});
	X(() => {
		r || (u.pointerType = void 0, u.restTimeoutPending = !1, u.interactedInside = !1, _());
	}, [
		r,
		u,
		_
	]), W(() => _, [_]), X(() => {
		if (s && r && u.handleCloseOptions?.blockPointerEvents && m() && ls(a) && i) {
			let e = a, t = i, n = As(i), r = d?.nodesRef.current.find((e) => e.id === f)?.context?.elements.floating;
			return r && (r.style.pointerEvents = ""), hp(u, {
				scopeElement: u.handleCloseOptions?.getScope?.() ?? u.pointerEventsScopeElement ?? r ?? e.closest("[data-rootownerid]") ?? n.body,
				referenceElement: e,
				floatingElement: t
			}), () => {
				_();
			};
		}
	}, [
		s,
		r,
		a,
		i,
		u,
		m,
		d,
		f,
		_
	]);
	let y = Vs();
	W(() => {
		if (!s) return;
		function e() {
			u.openChangeTimeout.clear(), y.clear(), d?.events.off("floating.closed", r), _();
		}
		function t(e) {
			if (d && f && su(d.nodesRef.current, f).length > 0) {
				d.events.on("floating.closed", r);
				return;
			}
			if (h(e.relatedTarget)) return;
			let t = o.current.floatingContext?.nodeId ?? l, n = e.relatedTarget;
			if (!(d && t && ls(n) && su(d.nodesRef.current, t, !1).some((e) => Uc(e.context?.elements.floating, n)))) {
				if (u.handler) {
					u.handler(e);
					return;
				}
				_(), p() || g(e);
			}
		}
		function r(e) {
			!d || !f || su(d.nodesRef.current, f).length > 0 || y.start(0, () => {
				d.events.off("floating.closed", r), n.setOpen(!1, $(pc, e)), d.events.emit("floating.closed", e);
			});
		}
		let a = i;
		return ks(a && js(a, "mouseenter", e), a && js(a, "mouseleave", t), a && js(a, "pointerdown", v, !0), () => {
			d?.events.off("floating.closed", r);
		});
	}, [
		s,
		i,
		n,
		o,
		l,
		p,
		h,
		g,
		_,
		v,
		u,
		d,
		f,
		y
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useHoverReferenceInteraction.js
J();
var vp = { current: null };
function yp(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, { dataRef: r, events: i } = n.context, { enabled: a = !0, delay: o = 0, handleClose: s = null, mouseOnly: c = !1, restMs: l = 0, move: u = !0, triggerElementRef: d = vp, externalTree: f, isActiveTrigger: p = !0, getHandleCloseContext: m, isClosing: h } = t, g = md(f), _ = gp(n), v = G(!1), y = ko(s), b = ko(o), x = ko(l), S = ko(a), C = ko(h);
	p && (_.handleCloseOptions = y.current?.__options);
	let w = Z(() => uc(r.current.openEvent?.type, _.interactedInside)), T = Z((e) => Gc(e, n.context.triggerElements)), E = Z((e, t, r) => {
		let i = n.context.triggerElements;
		if (i.hasElement(t)) return !e || !Uc(e, t);
		if (!ls(r)) return !1;
		let a = r;
		return i.hasMatchingElement((e) => Uc(e, a)) && (!e || !Uc(e, a));
	}), D = Z((e, t = !0) => {
		let r = cc(b.current, "close", _.pointerType);
		r ? _.openChangeTimeout.start(r, () => {
			n.setOpen(!1, $(pc, e)), g?.events.emit("floating.closed", e);
		}) : t && (_.openChangeTimeout.clear(), n.setOpen(!1, $(pc, e)), g?.events.emit("floating.closed", e));
	}), O = Z(() => {
		_.handler &&= (As(n.select("domReferenceElement")).removeEventListener("mousemove", _.handler), void 0);
	}), k = Z(() => {
		mp(_);
	});
	return W(() => O, [O]), W(() => {
		if (!a) return;
		function e(e) {
			e.open ? v.current = !1 : (v.current = e.reason === pc, O(), _.openChangeTimeout.clear(), _.restTimeout.clear(), _.blockMouseMove = !0, _.restTimeoutPending = !1);
		}
		return i.on("openchange", e), () => {
			i.off("openchange", e);
		};
	}, [
		a,
		i,
		_,
		O
	]), W(() => {
		if (!a) return;
		let e = d.current ?? (p ? n.select("domReferenceElement") : null);
		if (!ls(e)) return;
		function t(e) {
			if (_.openChangeTimeout.clear(), _.blockMouseMove = !1, c && !ac(_.pointerType)) return;
			let t = lc(x.current), r = cc(b.current, "open", _.pointerType), i = Wc(e), a = e.currentTarget ?? null, o = n.select("domReferenceElement"), s = a;
			if (ls(i) && !n.context.triggerElements.hasElement(i)) {
				for (let e of n.context.triggerElements.elements()) if (Uc(e, i)) {
					s = e;
					break;
				}
			}
			ls(a) && ls(o) && !n.context.triggerElements.hasElement(a) && Uc(a, o) && (s = o);
			let l = s == null ? !1 : E(o, s, i), u = n.select("open"), d = C.current?.() ?? n.select("transitionStatus") === "ending", f = !u && d && v.current, p = !l && ls(s) && ls(o) && Uc(o, s) && f, m = t > 0 && !r, h = l && (u || f) || p, g = !u || l;
			if (h) {
				n.setOpen(!0, $(pc, e, s));
				return;
			}
			m || (r ? _.openChangeTimeout.start(r, () => {
				g && n.setOpen(!0, $(pc, e, s));
			}) : g && n.setOpen(!0, $(pc, e, s)));
		}
		function i(e) {
			if (w()) {
				k();
				return;
			}
			O();
			let t = As(n.select("domReferenceElement"));
			_.restTimeout.clear(), _.restTimeoutPending = !1;
			let i = r.current.floatingContext ?? m?.();
			if (!T(e.relatedTarget)) {
				if (y.current && i) {
					n.select("open") || _.openChangeTimeout.clear();
					let r = d.current;
					_.handler = y.current({
						...i,
						tree: g,
						x: e.clientX,
						y: e.clientY,
						onClose() {
							k(), O(), S.current && !w() && r === n.select("domReferenceElement") && D(e, !0);
						}
					}), t.addEventListener("mousemove", _.handler), _.handler(e);
					return;
				}
				(_.pointerType !== "touch" || !Uc(n.select("floatingElement"), e.relatedTarget)) && D(e);
			}
		}
		return u ? ks(js(e, "mousemove", t, { once: !0 }), js(e, "mouseenter", t), js(e, "mouseleave", i)) : ks(js(e, "mouseenter", t), js(e, "mouseleave", i));
	}, [
		O,
		k,
		r,
		b,
		D,
		n,
		a,
		y,
		_,
		p,
		E,
		w,
		T,
		c,
		u,
		x,
		d,
		g,
		S,
		m,
		C
	]), K(() => {
		if (!a) return;
		function e(e) {
			_.pointerType = e.pointerType;
		}
		return {
			onPointerDown: e,
			onPointerEnter: e,
			onMouseMove(e) {
				let { nativeEvent: t } = e, r = e.currentTarget, i = n.select("domReferenceElement"), a = n.select("open"), o = E(i, r, e.target);
				if (c && !ac(_.pointerType)) return;
				if (a && o && _.handleCloseOptions?.blockPointerEvents) {
					let e = n.select("floatingElement");
					e && hp(_, {
						scopeElement: _.handleCloseOptions?.getScope?.() ?? r.ownerDocument.body,
						referenceElement: r,
						floatingElement: e
					});
				}
				let s = lc(x.current);
				if (a && !o || s === 0 || !o && _.restTimeoutPending && e.movementX ** 2 + e.movementY ** 2 < 2) return;
				_.restTimeout.clear();
				function l() {
					if (_.restTimeoutPending = !1, w()) return;
					let e = n.select("open");
					!_.blockMouseMove && (!e || o) && n.setOpen(!0, $(pc, t, r));
				}
				_.pointerType === "touch" ? an(() => {
					l();
				}) : o && a ? l() : (_.restTimeoutPending = !0, _.restTimeout.start(s, l));
			}
		};
	}, [
		a,
		_,
		w,
		E,
		c,
		n,
		x
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useInteractions.js
J();
function bp(e = []) {
	let t = e.map((e) => e?.reference), n = e.map((e) => e?.floating), r = e.map((e) => e?.item), i = e.map((e) => e?.trigger), a = q((t) => xp(t, e, "reference"), t), o = q((t) => xp(t, e, "floating"), n), s = q((t) => xp(t, e, "item"), r), c = q((t) => xp(t, e, "trigger"), i);
	return K(() => ({
		getReferenceProps: a,
		getFloatingProps: o,
		getItemProps: s,
		getTriggerProps: c
	}), [
		a,
		o,
		s,
		c
	]);
}
function xp(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = n === "item", a = {};
	n === "floating" && (a.tabIndex = -1, a[Ic] = "");
	for (let t in e) i && e && (t === "active" || t === "selected") || (a[t] = e[t]);
	for (let o = 0; o < t.length; o += 1) {
		let s, c = t[o]?.[n];
		s = typeof c == "function" ? e ? c(e) : null : c, s && Sp(a, s, i, r);
	}
	return Sp(a, e, i, r), a;
}
function Sp(e, t, n, r) {
	for (let i in t) {
		let a = t[i];
		n && (i === "active" || i === "selected") || (i.startsWith("on") ? (r.has(i) || r.set(i, []), typeof a == "function" && (r.get(i)?.push(a), e[i] = (...e) => r.get(i)?.map((t) => t(...e)).find((e) => e !== void 0))) : e[i] = a);
	}
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useListNavigation.js
J();
var Cp = "Escape";
function wp(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function Tp(e, t) {
	return wp(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function Ep(e, t, n) {
	return wp(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function Dp(e, t, n) {
	return wp(t, n ? e === Rc : e === zc, e === Vc);
}
function Op(e, t, n, r) {
	return t === "both" || t === "horizontal" && r && r > 1 ? e === Cp : wp(t, n ? e === zc : e === Rc, e === Bc);
}
function kp(e, t) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.useState("open"), i = n.useState("floatingElement"), a = n.useState("domReferenceElement"), o = n.context.dataRef, { listRef: s, activeIndex: c, onNavigate: l = () => {}, enabled: u = !0, selectedIndex: d = null, allowEscape: f = !1, loopFocus: p = !1, nested: m = !1, rtl: h = !1, virtual: g = !1, focusItemOnOpen: _ = "auto", focusItemOnHover: v = !0, openOnArrowKeyDown: y = !0, disabledIndices: b = void 0, orientation: x = "vertical", parentOrientation: S, cols: C = 1, id: w, resetOnPointerLeave: T = !0, externalTree: E } = t, D = ko(Qc(i)), O = pd(), k = md(E);
	X(() => {
		o.current.orientation = x;
	}, [o, x]);
	let A = Xc(a), j = G(_), M = G(d ?? -1), N = G(null), P = G(!0), ee = Z((e) => {
		l(M.current === -1 ? null : M.current, e);
	}), F = G(ee), te = G(!!i), I = G(r), L = G(!1), ne = G(!1), R = G(null), z = ko(b), re = ko(r), B = ko(d), V = ko(T), ie = Z(() => {
		function e(e) {
			g ? k?.events.emit("virtualfocus", e) : R.current = du(e, {
				sync: L.current,
				preventScroll: !0
			});
		}
		let t = s.current[M.current], n = ne.current;
		t && e(t), (L.current ? (e) => e() : requestAnimationFrame)(() => {
			let r = s.current[M.current] || t;
			r && (t || e(r), se && (n || !P.current) && r.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	X(() => {
		u && (r && i ? (M.current = d ?? -1, j.current && d != null && (ne.current = !0, ee())) : te.current && (M.current = -1, F.current()));
	}, [
		u,
		r,
		i,
		d,
		ee
	]), X(() => {
		if (u) {
			if (!r) {
				L.current = !1;
				return;
			}
			if (i) if (c == null) {
				if (L.current = !1, B.current != null) return;
				if (te.current && (M.current = -1, ie()), (!I.current || !te.current) && j.current && (N.current != null || j.current === !0 && N.current == null)) {
					let e = 0, t = () => {
						s.current[0] == null ? (e < 2 && (e ? requestAnimationFrame : queueMicrotask)(t), e += 1) : (M.current = N.current == null || Ep(N.current, x, h) || m ? kl(s) : Al(s), N.current = null, ee());
					};
					t();
				}
			} else Ol(s.current, c) || (M.current = c, ie(), ne.current = !1);
		}
	}, [
		u,
		r,
		i,
		c,
		B,
		m,
		s,
		x,
		h,
		ee,
		ie,
		z
	]), X(() => {
		if (!u || i || !k || g || !te.current) return;
		let e = k.nodesRef.current, t = e.find((e) => e.id === O)?.context?.elements.floating, n = Hc(As(i)), r = e.some((e) => e.context && Uc(e.context.elements.floating, n));
		t && !r && P.current && t.focus({ preventScroll: !0 });
	}, [
		u,
		i,
		k,
		O,
		g
	]), X(() => {
		F.current = ee, I.current = r, te.current = !!i;
	}), X(() => {
		r || (N.current = null, j.current = _);
	}, [r, _]);
	let ae = c != null, oe = Z((e) => {
		if (!re.current) return;
		let t = s.current.indexOf(e.currentTarget);
		t !== -1 && (M.current !== t || c !== t) && (M.current = t, ee(e));
	}), se = K(() => ({
		onFocus(e) {
			L.current = !0, oe(e);
		},
		onClick: ({ currentTarget: e }) => e.focus({ preventScroll: !0 }),
		onMouseMove(e) {
			L.current = !0, ne.current = !1, v && oe(e);
		},
		onPointerLeave(e) {
			if (!re.current || !P.current || e.pointerType === "touch") return;
			L.current = !0;
			let t = e.relatedTarget;
			if (!(!v || s.current.includes(t)) && V.current && (R.current?.(), R.current = null, M.current = -1, ee(e), !g)) {
				let e = D.current, t = Hc(As(e));
				e && Uc(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		oe,
		re,
		D,
		v,
		s,
		ee,
		V,
		g
	]), ce = q(() => S ?? k?.nodesRef.current.find((e) => e.id === O)?.context?.dataRef?.current.orientation, [
		O,
		k,
		S
	]), le = Z((e) => {
		if (P.current = !1, L.current = !0, e.which === 229 || !re.current && e.currentTarget === D.current) return;
		if (m && Op(e.key, x, h, C)) {
			Tp(e.key, ce()) || tc(e), n.setOpen(!1, $(Ec, e.nativeEvent)), us(a) && (g ? k?.events.emit("virtualfocus", a) : a.focus());
			return;
		}
		let t = M.current, i = kl(s, b), o = Al(s, b);
		if (A || (e.key === "Home" && (tc(e), M.current = i, ee(e)), e.key === "End" && (tc(e), M.current = o, ee(e))), C > 1) {
			let t = Array.from({ length: s.current.length }, () => ({
				width: 1,
				height: 1
			})), n = Nl(t, C, !1), r = n.findIndex((e) => e != null && !Il(s.current, e, b)), a = n.reduce((e, t, n) => t != null && !Il(s.current, t, b) ? n : e, -1), c = n[Ml(n.map((e) => e == null ? null : s.current[e]), {
				event: e,
				orientation: x,
				loopFocus: p,
				rtl: h,
				cols: C,
				disabledIndices: Fl([...(typeof b == "function" ? null : b) || s.current.map((e, t) => Il(s.current, t, b) ? t : void 0), void 0], n),
				minIndex: r,
				maxIndex: a,
				prevIndex: Pl(M.current > o ? i : M.current, t, n, C, e.key === "ArrowDown" ? "bl" : e.key === (h ? "ArrowLeft" : "ArrowRight") ? "tr" : "tl"),
				stopEvent: !0
			})];
			if (c != null && (M.current = c, ee(e)), x === "both") return;
		}
		if (Tp(e.key, x)) {
			if (tc(e), r && !g && Hc(e.currentTarget.ownerDocument) === e.currentTarget) {
				M.current = Ep(e.key, x, h) ? i : o, ee(e);
				return;
			}
			Ep(e.key, x, h) ? p ? t >= o ? f && t !== s.current.length ? M.current = -1 : (L.current = !1, M.current = i) : M.current = jl(s.current, {
				startingIndex: t,
				disabledIndices: b
			}) : M.current = Math.min(o, jl(s.current, {
				startingIndex: t,
				disabledIndices: b
			})) : p ? t <= i ? f && t !== -1 ? M.current = s.current.length : (L.current = !1, M.current = o) : M.current = jl(s.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: b
			}) : M.current = Math.max(i, jl(s.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: b
			})), Ol(s.current, M.current) && (M.current = -1), ee(e);
		}
	}), ue = K(() => g && r && ae && { "aria-activedescendant": `${w}-${c}` }, [
		g,
		r,
		ae,
		w,
		c
	]), de = K(() => ({
		"aria-orientation": x === "both" ? void 0 : x,
		...A ? {} : ue,
		onKeyDown(e) {
			if (e.key === "Tab" && e.shiftKey && r && !g) {
				let t = Wc(e.nativeEvent);
				if (t && !Uc(D.current, t)) return;
				tc(e), n.setOpen(!1, $(wc, e.nativeEvent)), us(a) && a.focus();
				return;
			}
			le(e);
		},
		onPointerMove() {
			P.current = !0;
		}
	}), [
		ue,
		le,
		D,
		x,
		A,
		n,
		r,
		g,
		a
	]), fe = K(() => {
		function e(e) {
			_ === "auto" && rc(e.nativeEvent) && (j.current = !g);
		}
		function t(e) {
			j.current = _, _ === "auto" && ic(e.nativeEvent) && (j.current = !0);
		}
		return {
			onKeyDown(e) {
				let t = n.select("open");
				P.current = !1;
				let r = e.key.startsWith("Arrow"), i = Dp(e.key, ce(), h), a = Tp(e.key, x), o = (m ? i : a) || e.key === "Enter" || e.key.trim() === "";
				if (g && t) return le(e);
				if (!(!t && !y && r)) {
					if (o) {
						let t = Tp(e.key, ce());
						N.current = m && t ? null : e.key;
					}
					if (m) {
						i && (tc(e), t ? (M.current = kl(s, z.current), ee(e)) : n.setOpen(!0, $(Ec, e.nativeEvent, e.currentTarget)));
						return;
					}
					a && (B.current != null && (M.current = B.current), tc(e), !t && y ? n.setOpen(!0, $(Ec, e.nativeEvent, e.currentTarget)) : le(e), t && ee(e));
				}
			},
			onFocus(e) {
				n.select("open") && !g && (M.current = -1, ee(e));
			},
			onPointerDown: t,
			onPointerEnter: t,
			onMouseDown: e,
			onClick: e
		};
	}, [
		le,
		z,
		_,
		s,
		m,
		ee,
		n,
		y,
		x,
		ce,
		h,
		B,
		g
	]), H = K(() => ({
		...ue,
		...fe
	}), [ue, fe]);
	return K(() => u ? {
		reference: H,
		floating: de,
		item: se,
		trigger: fe
	} : {}, [
		u,
		H,
		de,
		fe,
		se
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useRole.js
J();
var Ap = new Map([
	["select", "listbox"],
	["combobox", "listbox"],
	["label", !1]
]);
function jp(e, t = {}) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.useState("open"), i = n.useState("floatingId"), a = n.useState("domReferenceElement"), o = n.useState("floatingElement"), { role: s = "dialog" } = t, c = Ou(), l = a?.id || c, u = K(() => Qc(o)?.id || i, [o, i]), d = Ap.get(s) ?? s, f = pd() != null, p = K(() => d === "tooltip" || s === "label" ? ns : {
		"aria-haspopup": d === "alertdialog" ? "dialog" : d,
		"aria-expanded": "false",
		...d === "listbox" && { role: "combobox" },
		...d === "menu" && f && { role: "menuitem" },
		...s === "select" && { "aria-autocomplete": "none" },
		...s === "combobox" && { "aria-autocomplete": "list" }
	}, [
		d,
		f,
		s
	]), m = K(() => d === "tooltip" || s === "label" ? { [`aria-${s === "label" ? "labelledby" : "describedby"}`]: r ? u : void 0 } : {
		...p,
		"aria-expanded": r ? "true" : "false",
		"aria-controls": r ? u : void 0,
		...d === "menu" && { id: l }
	}, [
		d,
		u,
		r,
		l,
		s,
		p
	]), h = K(() => {
		let e = {
			id: u,
			...d && { role: d }
		};
		return d === "tooltip" || s === "label" ? e : {
			...e,
			...d === "menu" && { "aria-labelledby": l }
		};
	}, [
		d,
		u,
		l,
		s
	]), g = q(({ active: e, selected: t }) => {
		let n = {
			role: "option",
			...e && { id: `${u}-fui-option` }
		};
		switch (s) {
			case "select":
			case "combobox": return {
				...n,
				"aria-selected": t
			};
			default:
		}
		return {};
	}, [u, s]);
	return K(() => ({
		reference: m,
		floating: h,
		item: g,
		trigger: p
	}), [
		m,
		h,
		p,
		g
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/hooks/useTypeahead.js
J();
function Mp(e, t) {
	let n = "rootStore" in e ? e.rootStore : e, r = n.context.dataRef, i = n.useState("open"), { listRef: a, elementsRef: o, activeIndex: s, onMatch: c, onTypingChange: l, enabled: u = !0, resetMs: d = 750, selectedIndex: f = null } = t, p = Vs(), m = G(""), h = G(f ?? s ?? -1), g = G(null);
	X(() => {
		!i && f !== null || (p.clear(), g.current = null, m.current !== "" && (m.current = ""));
	}, [
		i,
		f,
		p
	]), X(() => {
		i && m.current === "" && (h.current = f ?? s ?? -1);
	}, [
		i,
		f,
		s
	]);
	let _ = Z((e) => {
		e ? r.current.typing || (r.current.typing = e, l?.(e)) : r.current.typing && (r.current.typing = e, l?.(e));
	}), v = Z((e) => {
		function t(e) {
			let t = o?.current[e];
			return !t || Rl(t);
		}
		function n(e, n, r = 0) {
			if (e.length === 0) return -1;
			let i = (r % e.length + e.length) % e.length, a = n.toLocaleLowerCase();
			for (let n = 0; n < e.length; n += 1) {
				let r = (i + n) % e.length;
				if (!(!e[r]?.toLocaleLowerCase().startsWith(a) || !t(r))) return r;
			}
			return -1;
		}
		let r = a.current;
		if (m.current.length > 0 && e.key === " " && (tc(e), _(!0)), m.current.length > 0 && m.current[0] !== " " && n(r, m.current) === -1 && e.key !== " " && _(!1), r == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		i && e.key !== " " && (tc(e), _(!0));
		let l = m.current === "";
		l && (h.current = f ?? s ?? -1), r.every((e) => e ? e[0]?.toLocaleLowerCase() !== e[1]?.toLocaleLowerCase() : !0) && m.current === e.key && (m.current = "", h.current = g.current), m.current += e.key, p.start(d, () => {
			m.current = "", h.current = g.current, _(!1);
		});
		let u = ((l ? f ?? s ?? -1 : h.current) ?? 0) + 1, v = n(r, m.current, u);
		v === -1 ? e.key !== " " && (m.current = "", _(!1)) : (c?.(v), g.current = v);
	}), y = Z((e) => {
		let t = e.relatedTarget, r = n.select("domReferenceElement"), i = n.select("floatingElement"), a = Uc(r, t), o = Uc(i, t);
		a || o || (p.clear(), m.current = "", h.current = g.current, _(!1));
	}), b = K(() => ({
		onKeyDown: v,
		onBlur: y
	}), [v, y]), x = K(() => ({
		onKeyDown: v,
		onBlur: y
	}), [v, y]);
	return K(() => u ? {
		reference: b,
		floating: x
	} : {}, [
		u,
		b,
		x
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/safePolygon.js
var Np = .1, Pp = Np * Np, Fp = .5;
function Ip(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function Lp(e, t, n, r, i, a, o, s, c, l) {
	let u = !1;
	return Ip(e, t, n, r, i, a) && (u = !u), Ip(e, t, i, a, o, s) && (u = !u), Ip(e, t, o, s, c, l) && (u = !u), Ip(e, t, c, l, n, r) && (u = !u), u;
}
function Rp(e, t, n) {
	return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function zp(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function Bp(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new Bs(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * Pp;
			return u = e, d = t, f = n, o < s;
		}
		function m() {
			n.clear(), a();
		}
		return function(r) {
			n.clear();
			let a = i.domReference, u = i.floating;
			if (!a || !u || c == null || e == null || t == null) return;
			let { clientX: d, clientY: f } = r, h = Wc(r), g = r.type === "mouseleave", _ = Uc(u, h), v = Uc(a, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && ls(r.relatedTarget) && Uc(u, r.relatedTarget)) return;
			function y() {
				return !!(s && su(s.nodesRef.current, o).length > 0);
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
					j = zp(d, f, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = zp(d, f, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = zp(d, f, S.right - 1, A, x.left + 1, k);
					break;
				case "right":
					j = zp(d, f, x.right - 1, A, S.left + 1, k);
					break;
				default:
			}
			if (j) return;
			if (l && !Rp(d, f, x)) {
				b();
				return;
			}
			if (!g && p(d, f)) {
				b();
				return;
			}
			let M = !1;
			switch (c) {
				case "top": {
					let n = T ? Fp / 2 : Fp * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t + Fp + 1, o = C || T ? S.bottom - Fp : S.top, s = C ? T ? S.bottom - Fp : S.top : S.bottom - Fp;
					M = Lp(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "bottom": {
					let n = T ? Fp / 2 : Fp * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t - Fp, o = C || T ? S.top + Fp : S.bottom, s = C ? T ? S.top + Fp : S.bottom : S.top + Fp;
					M = Lp(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "left": {
					let n = E ? Fp / 2 : Fp * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e + Fp + 1, o = w || E ? S.right - Fp : S.left, s = w ? E ? S.right - Fp : S.left : S.right - Fp;
					M = Lp(d, f, o, S.top, s, S.bottom, a, r, a, i);
					break;
				}
				case "right": {
					let n = E ? Fp / 2 : Fp * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e - Fp, o = w || E ? S.left + Fp : S.right, s = w ? E ? S.left + Fp : S.right : S.left + Fp;
					M = Lp(d, f, a, r, a, i, o, S.top, s, S.bottom);
					break;
				}
				default:
			}
			M ? l || n.start(40, b) : b();
		};
	};
	return r.__options = {
		...e,
		blockPointerEvents: t
	}, r;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/root/SelectRootContext.js
J();
var Vp = /* @__PURE__ */ de(null), Hp = /* @__PURE__ */ de(null);
function Up() {
	let e = Fe(Vp);
	if (e === null) throw Error(Mo(60));
	return e;
}
function Wp() {
	let e = Fe(Hp);
	if (e === null) throw Error(Mo(61));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/field/control/FieldControlDataAttributes.js
var Gp = /* @__PURE__ */ function(e) {
	return e.disabled = "data-disabled", e.valid = "data-valid", e.invalid = "data-invalid", e.touched = "data-touched", e.dirty = "data-dirty", e.filled = "data-filled", e.focused = "data-focused", e;
}({}), Kp = {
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
}, qp = {
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, Jp = {
	disabled: !1,
	...qp
}, Yp = { valid(e) {
	return e === null ? null : e ? { [Gp.valid]: "" } : { [Gp.invalid]: "" };
} };
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/field-root-context/FieldRootContext.js
J();
var Xp = /* @__PURE__ */ de({
	invalid: void 0,
	name: void 0,
	validityData: {
		state: Kp,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: es,
	disabled: void 0,
	touched: qp.touched,
	setTouched: es,
	dirty: qp.dirty,
	setDirty: es,
	filled: qp.filled,
	setFilled: es,
	focused: qp.focused,
	setFocused: es,
	validate: () => null,
	validationMode: "onSubmit",
	validationDebounceTime: 0,
	shouldValidateOnChange: () => !1,
	state: Jp,
	markedDirtyRef: { current: !1 },
	registerFieldControl: es,
	validation: {
		getValidationProps: (e = ns) => e,
		getInputValidationProps: (e = ns) => e,
		inputRef: { current: null },
		commit: async () => {}
	}
});
function Zp(e = !0) {
	let t = Fe(Xp);
	if (t.setValidityData === es && !e) throw Error(Mo(28));
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/field-register-control/useRegisterFieldControl.js
J();
function Qp(e, t) {
	let { enabled: n = !0, getValue: r, id: i, value: a } = t, { registerFieldControl: o } = Zp(), s = G(null);
	s.current ||= Symbol(), X(() => {
		let t = s.current;
		if (!(!t || !n)) return o(t, {
			controlRef: e,
			getValue: r,
			id: i,
			value: a
		}), () => {
			o(t, void 0);
		};
	}, [
		e,
		n,
		r,
		i,
		o,
		a
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/useBaseUiId.js
function $p(e) {
	return Ou(e, "base-ui");
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/labelable-provider/LabelableContext.js
J();
var em = /* @__PURE__ */ de({
	controlId: void 0,
	registerControlId: es,
	labelId: void 0,
	setLabelId: es,
	messageIds: [],
	setMessageIds: es,
	getDescriptionProps: (e) => e
});
function tm() {
	return Fe(em);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/labelable-provider/useLabelableId.js
J();
function nm(e = {}) {
	let { id: t, implicit: n = !1, controlRef: r } = e, { controlId: i, registerControlId: a } = tm(), o = $p(t), s = n ? i : void 0, c = ho(() => Symbol("labelable-control")), l = G(!1), u = G(t != null), d = Z(() => {
		!l.current || a === es || (l.current = !1, a(c.current, void 0));
	});
	return X(() => {
		if (a === es) return;
		let e;
		if (n) {
			let n = r?.current;
			e = ls(n) && n.closest("label") != null ? t ?? null : s ?? o;
		} else if (t != null) u.current = !0, e = t;
		else if (u.current) e = o;
		else {
			d();
			return;
		}
		if (e === void 0) {
			d();
			return;
		}
		l.current = !0, a(c.current, e);
	}, [
		t,
		r,
		s,
		a,
		n,
		o,
		c,
		d
	]), W(() => d, [d]), i ?? o;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/itemEquality.js
var rm = (e, t) => Object.is(e, t);
function im(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function am(e, t, n) {
	return !e || e.length === 0 ? !1 : e.some((e) => e === void 0 ? !1 : im(t, e, n));
}
function om(e, t, n) {
	return !e || e.length === 0 ? -1 : e.findIndex((e) => e === void 0 ? !1 : im(e, t, n));
}
function sm(e, t, n) {
	return e.filter((e) => !im(t, e, n));
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/serializeValue.js
function cm(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/resolveValueLabel.js
J();
function lm(e) {
	return e != null && e.length > 0 && typeof e[0] == "object" && e[0] != null && "items" in e[0];
}
function um(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (lm(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function dm(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return cm(e);
}
function fm(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? cm(e.value) : cm(e);
}
function pm(e, t, n) {
	function r() {
		return dm(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return t[e] ?? r();
	if (Array.isArray(t)) {
		let n = t, i = lm(n) ? n.flatMap((e) => e.items) : n;
		if (typeof e != "object" || !e) {
			let t = i.find((t) => t.value === e);
			return t && t.label != null ? t.label : r();
		}
		if ("value" in e) {
			let t = i.find((t) => t && t.value === e.value);
			if (t && t.label != null) return t.label;
		}
	}
	return r();
}
function mm(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/* @__PURE__ */ Y(D, { children: pm(r, t, n) }, i)), e), []);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/store.js
var hm = {
	id: Q((e) => e.id),
	labelId: Q((e) => e.labelId),
	modal: Q((e) => e.modal),
	multiple: Q((e) => e.multiple),
	items: Q((e) => e.items),
	itemToStringLabel: Q((e) => e.itemToStringLabel),
	itemToStringValue: Q((e) => e.itemToStringValue),
	isItemEqualToValue: Q((e) => e.isItemEqualToValue),
	value: Q((e) => e.value),
	hasSelectedValue: Q((e) => {
		let { value: t, multiple: n, itemToStringValue: r } = e;
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : fm(t, r) !== "";
	}),
	hasNullItemLabel: Q((e, t) => t ? um(e.items) : !1),
	open: Q((e) => e.open),
	mounted: Q((e) => e.mounted),
	forceMount: Q((e) => e.forceMount),
	transitionStatus: Q((e) => e.transitionStatus),
	openMethod: Q((e) => e.openMethod),
	activeIndex: Q((e) => e.activeIndex),
	selectedIndex: Q((e) => e.selectedIndex),
	isActive: Q((e, t) => e.activeIndex === t),
	isSelected: Q((e, t, n) => {
		let r = e.isItemEqualToValue, i = e.value;
		return e.multiple ? Array.isArray(i) && i.some((e) => im(n, e, r)) : e.selectedIndex === t && e.selectedIndex !== null ? !0 : im(n, i, r);
	}),
	isSelectedByFocus: Q((e, t) => e.selectedIndex === t),
	popupProps: Q((e) => e.popupProps),
	triggerProps: Q((e) => e.triggerProps),
	triggerElement: Q((e) => e.triggerElement),
	positionerElement: Q((e) => e.positionerElement),
	listElement: Q((e) => e.listElement),
	scrollUpArrowVisible: Q((e) => e.scrollUpArrowVisible),
	scrollDownArrowVisible: Q((e) => e.scrollDownArrowVisible),
	hasScrollArrows: Q((e) => e.hasScrollArrows)
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/form-context/FormContext.js
J();
var gm = /* @__PURE__ */ de({
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: es,
	validationMode: "onSubmit",
	submitAttemptedRef: { current: !1 }
});
function _m() {
	return Fe(gm);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/useValueChanged.js
J();
function vm(e, t) {
	let n = G(e), r = Z(t);
	X(() => {
		n.current !== e && r(n.current);
	}, [e, r]), X(() => {
		n.current = e;
	}, [e]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useEnhancedClickHandler.js
J();
function ym(e) {
	let t = G(""), n = q((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: q((n) => {
			if (n.detail === 0) {
				e(n, "keyboard");
				return;
			}
			"pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "";
		}, [e]),
		onPointerDown: n
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/useOpenInteractionType.js
J();
function bm(e) {
	let [t, n] = U(null), r = Z((t, r) => {
		e || n(r || (qs ? "touch" : ""));
	});
	vm(e, (t) => {
		t && !e && n(null);
	});
	let { onClick: i, onPointerDown: a } = ym(r);
	return K(() => ({
		openMethod: t,
		triggerProps: {
			onClick: i,
			onPointerDown: a
		}
	}), [
		t,
		i,
		a
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/clamp.js
function xm(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function Sm(e, t) {
	return Math.max(0, e - t);
}
function Cm(e, t) {
	if (t <= 0) return 0;
	let n = xm(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/root/SelectRoot.js
J();
function wm(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: u, disabled: d = !1, readOnly: f = !1, required: p = !1, modal: m = !0, actionsRef: h, inputRef: g, onOpenChangeComplete: _, items: v, multiple: y = !1, itemToStringLabel: b, itemToStringValue: x, isItemEqualToValue: S = rm, highlightItemOnHover: C = !0, children: w } = e, { clearErrors: T } = _m(), { setDirty: E, setTouched: D, setFocused: O, shouldValidateOnChange: k, validityData: A, setFilled: j, name: M, disabled: N, validation: P, validationMode: ee } = Zp(), F = nm({ id: t }), te = N || d, I = M ?? c, [L, ne] = wo({
		controlled: n,
		default: y ? r ?? ts : r,
		name: "Select",
		state: "value"
	}), [R, z] = wo({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), re = G([]), B = G([]), V = G(null), ie = G(null), ae = G(0), oe = G(null), se = G([]), ce = G(!1), le = G(!1), ue = G(null), de = G({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1
	}), fe = G(!1), { mounted: H, setMounted: pe, transitionStatus: me } = Gf(R), { openMethod: he, triggerProps: ge } = bm(R), _e = ho(() => new $o({
		id: F,
		labelId: void 0,
		modal: m,
		multiple: y,
		itemToStringLabel: b,
		itemToStringValue: x,
		isItemEqualToValue: S,
		value: L,
		open: R,
		mounted: H,
		transitionStatus: me,
		items: v,
		forceMount: !1,
		openMethod: null,
		activeIndex: null,
		selectedIndex: null,
		popupProps: {},
		triggerProps: {},
		triggerElement: null,
		positionerElement: null,
		listElement: null,
		scrollUpArrowVisible: !1,
		scrollDownArrowVisible: !1,
		hasScrollArrows: !1
	})).current, ve = Yo(_e, hm.activeIndex), ye = Yo(_e, hm.selectedIndex), be = Yo(_e, hm.triggerElement), xe = Yo(_e, hm.positionerElement), Se = Co(he), Ce = he ?? Se, we = K(() => y && Array.isArray(L) && L.length === 0 ? "" : fm(L, x), [
		y,
		L,
		x
	]), Te = K(() => y && Array.isArray(L) ? L.map((e) => fm(e, x)) : fm(L, x), [
		y,
		L,
		x
	]);
	Qp(ko(_e.state.triggerElement), {
		id: F,
		value: L,
		getValue: Z(() => Te)
	});
	let Ee = G(L);
	X(() => {
		L !== Ee.current && _e.set("forceMount", !0);
	}, [_e, L]), X(() => {
		j(y ? Array.isArray(L) && L.length > 0 : L != null);
	}, [
		y,
		L,
		j
	]), X(function() {
		if (R) return;
		let e = se.current;
		if (y) {
			let t = Array.isArray(L) ? L : [];
			if (t.length === 0) {
				_e.set("selectedIndex", null);
				return;
			}
			let n = t[t.length - 1], r = om(e, n, S);
			_e.set("selectedIndex", r === -1 ? null : r);
			return;
		}
		let t = om(e, L, S);
		_e.set("selectedIndex", t === -1 ? null : t);
	}, [
		y,
		R,
		L,
		se,
		S,
		_e
	]), vm(L, () => {
		T(I), E(L !== A.initialValue), k() ? P.commit(L) : P.commit(L, !0);
	});
	let De = Z((e, t) => {
		if (s?.(e, t), !t.isCanceled && (z(e), !e && (t.reason === "focus-out" || t.reason === "outside-press") && (D(!0), O(!1), ee === "onBlur" && P.commit(L)), !e && _e.state.activeIndex !== null)) {
			let e = re.current[_e.state.activeIndex];
			queueMicrotask(() => {
				e?.setAttribute("tabindex", "-1");
			});
		}
	}), Oe = Z(() => {
		pe(!1), _e.update({
			activeIndex: null,
			openMethod: null
		}), _?.(!1);
	});
	Zf({
		enabled: !h,
		open: R,
		ref: V,
		onComplete() {
			R || Oe();
		}
	}), Pe(h, () => ({ unmount: Oe }), [Oe]);
	let ke = Z((e, t) => {
		i?.(e, t), !t.isCanceled && ne(e);
	}), Ae = Z(() => {
		let e = _e.state.listElement || V.current;
		if (!e) return;
		let t = Sm(e.scrollHeight, e.clientHeight), n = Cm(e.scrollTop, t), r = n > 0, i = n < t;
		_e.state.scrollUpArrowVisible !== r && _e.set("scrollUpArrowVisible", r), _e.state.scrollDownArrowVisible !== i && _e.set("scrollDownArrowVisible", i);
	}), je = sp({
		open: R,
		onOpenChange: De,
		elements: {
			reference: be,
			floating: xe
		}
	}), { getReferenceProps: U, getFloatingProps: Me, getItemProps: W } = bp([
		Td(je, {
			enabled: !f && !te,
			event: "mousedown"
		}),
		Md(je, { bubbles: !1 }),
		kp(je, {
			enabled: !f && !te,
			listRef: re,
			activeIndex: ve,
			selectedIndex: ye,
			disabledIndices: ts,
			onNavigate(e) {
				e === null && !R || _e.set("activeIndex", e);
			},
			focusItemOnHover: C
		}),
		Mp(je, {
			enabled: !f && !te && (R || !y),
			listRef: B,
			activeIndex: ve,
			selectedIndex: ye,
			onMatch(e) {
				R ? _e.set("activeIndex", e) : ke(se.current[e], $("none"));
			},
			onTypingChange(e) {
				ce.current = e;
			}
		})
	]), Ne = K(() => Fu(U(), ge, F ? { id: F } : ns), [
		U,
		ge,
		F
	]);
	So(() => {
		_e.update({
			popupProps: Me(),
			triggerProps: Ne
		});
	}), X(() => {
		_e.update({
			id: F,
			modal: m,
			multiple: y,
			value: L,
			open: R,
			mounted: H,
			transitionStatus: me,
			popupProps: Me(),
			triggerProps: Ne,
			items: v,
			itemToStringLabel: b,
			itemToStringValue: x,
			isItemEqualToValue: S,
			openMethod: Ce
		});
	}, [
		_e,
		F,
		m,
		y,
		L,
		R,
		H,
		me,
		Me,
		Ne,
		v,
		b,
		x,
		S,
		Ce
	]);
	let q = K(() => ({
		store: _e,
		name: I,
		required: p,
		disabled: te,
		readOnly: f,
		multiple: y,
		highlightItemOnHover: C,
		setValue: ke,
		setOpen: De,
		listRef: re,
		popupRef: V,
		scrollHandlerRef: ie,
		handleScrollArrowVisibility: Ae,
		scrollArrowsMountedCountRef: ae,
		getItemProps: W,
		events: je.context.events,
		valueRef: oe,
		valuesRef: se,
		labelsRef: B,
		typingRef: ce,
		selectionRef: de,
		selectedItemTextRef: ue,
		validation: P,
		onOpenChangeComplete: _,
		keyboardActiveRef: le,
		alignItemWithTriggerActiveRef: fe,
		initialValueRef: Ee
	}), [
		_e,
		I,
		p,
		te,
		f,
		y,
		C,
		ke,
		De,
		W,
		je.context.events,
		P,
		_,
		Ae
	]), Fe = go(g, P.inputRef), Ie = y && Array.isArray(L) && L.length > 0, Le = y ? void 0 : I, Re = K(() => !y || !Array.isArray(L) || !I ? null : L.map((e) => {
		let t = fm(e, x);
		return /* @__PURE__ */ Y("input", {
			type: "hidden",
			form: l,
			name: I,
			value: t
		}, t);
	}), [
		y,
		L,
		l,
		I,
		x
	]);
	return /* @__PURE__ */ Y(Vp.Provider, {
		value: q,
		children: /* @__PURE__ */ Y(Hp.Provider, {
			value: je,
			children: [
				w,
				/* @__PURE__ */ Y("input", {
					...P.getInputValidationProps({
						onFocus() {
							_e.state.triggerElement?.focus({ focusVisible: !0 });
						},
						onChange(e) {
							if (e.nativeEvent.defaultPrevented) return;
							let t = e.currentTarget.value, n = $(dc, e.nativeEvent);
							function r() {
								if (y) return;
								let e = se.current.find((e) => fm(e, x).toLowerCase() === t.toLowerCase() || dm(e, b).toLowerCase() === t.toLowerCase());
								e != null && (E(e !== A.initialValue), ke(e, n), k() && P.commit(e));
							}
							_e.set("forceMount", !0), queueMicrotask(r);
						}
					}),
					id: F && Le == null ? `${F}-hidden-input` : void 0,
					form: l,
					name: Le,
					autoComplete: u,
					value: we,
					disabled: te,
					required: p && !Ie,
					readOnly: f,
					ref: Fe,
					style: I ? po : fo,
					tabIndex: -1,
					"aria-hidden": !0,
					suppressHydrationWarning: !0
				}),
				Re
			]
		})
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/useRegisteredLabelId.js
function Tm(e, t) {
	let n = $p(e);
	return X(() => (t(n), () => {
		t(void 0);
	}), [n, t]), n;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/labelable-provider/useLabel.js
function Em(e = {}) {
	let { id: t, fallbackControlId: n, native: r = !1, setLabelId: i, focusControl: a } = e, { controlId: o, setLabelId: s } = tm(), c = Tm(t, Z((e) => {
		s(e), i?.(e);
	})), l = o ?? n;
	function u(e) {
		if (a) {
			a(e, l);
			return;
		}
		if (!l) return;
		let t = As(e.currentTarget).getElementById(l);
		us(t) && Dm(t);
	}
	function d(e) {
		Wc(e.nativeEvent)?.closest("button,input,select,textarea") || (!e.defaultPrevented && e.detail > 1 && e.preventDefault(), !r && u(e));
	}
	return r ? {
		id: c,
		htmlFor: l ?? void 0,
		onMouseDown: d
	} : {
		id: c,
		onClick: d,
		onPointerDown(e) {
			e.preventDefault();
		}
	};
}
function Dm(e) {
	e.focus({ focusVisible: !0 });
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/resolveAriaLabelledBy.js
function Om(e) {
	return e == null ? void 0 : `${e}-label`;
}
function km(e, t) {
	return e ?? t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/label/SelectLabel.js
J();
var Am = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = a;
	delete o.id;
	let s = Zp(), { store: c } = Up(), l = Yo(c, hm.triggerElement), u = Yo(c, hm.id), d = Em({
		id: Om(u),
		fallbackControlId: l?.id ?? u,
		setLabelId(e) {
			c.set("labelId", e);
		}
	});
	return Yu("div", e, {
		ref: t,
		state: s.state,
		props: [d, a],
		stateAttributesMapping: Yp
	});
}), jm = function(e) {
	return e.open = "data-open", e.closed = "data-closed", e[e.startingStyle = Kf.startingStyle] = "startingStyle", e[e.endingStyle = Kf.endingStyle] = "endingStyle", e.anchorHidden = "data-anchor-hidden", e.side = "data-side", e.align = "data-align", e;
}({}), Mm = /* @__PURE__ */ function(e) {
	return e.popupOpen = "data-popup-open", e.pressed = "data-pressed", e;
}({}), Nm = { [Mm.popupOpen]: "" }, Pm = {
	[Mm.popupOpen]: "",
	[Mm.pressed]: ""
}, Fm = { [jm.open]: "" }, Im = { [jm.closed]: "" }, Lm = { [jm.anchorHidden]: "" }, Rm = { open(e) {
	return e ? Nm : null;
} }, zm = { open(e) {
	return e ? Pm : null;
} }, Bm = {
	open(e) {
		return e ? Fm : Im;
	},
	anchorHidden(e) {
		return e ? Lm : null;
	}
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/getPseudoElementBounds.js
function Vm(e) {
	let t = e.getBoundingClientRect(), n = os(e), r = n.getComputedStyle(e, "::before"), i = n.getComputedStyle(e, "::after");
	if (!(r.content !== "none" || i.content !== "none")) return t;
	let a = parseFloat(r.width) || 0, o = parseFloat(r.height) || 0, s = parseFloat(i.width) || 0, c = parseFloat(i.height) || 0, l = Math.max(t.width, a, s), u = Math.max(t.height, o, c), d = l - t.width, f = u - t.height;
	return {
		left: t.left - d / 2,
		right: t.right + d / 2,
		top: t.top - f / 2,
		bottom: t.bottom + f / 2
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/root/CompositeRootContext.js
J();
var Hm = /* @__PURE__ */ de(void 0);
function Um(e = !1) {
	let t = Fe(Hm);
	if (t === void 0 && !e) throw Error(Mo(16));
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/useFocusableWhenDisabled.js
J();
function Wm(e) {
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/use-button/useButton.js
J();
function Gm(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = G(null), s = Um(!0), c = a ?? s !== void 0, { props: l } = Wm({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = q(() => {
		let e = o.current;
		Km(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return X(u, [u]), {
		getButtonProps: q((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return Fu({
				type: i ? "button" : void 0,
				onClick(e) {
					if (t) {
						e.preventDefault();
						return;
					}
					n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (Ku(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let r = e.target === e.currentTarget, a = e.currentTarget, s = Km(a), l = !i && qm(a), u = r && (i ? s : !l), d = e.key === "Enter", f = e.key === " ", p = a.getAttribute("role"), m = p?.startsWith("menuitem") || p === "option" || p === "gridcell";
					if (r && c && f) {
						if (e.defaultPrevented && m) return;
						e.preventDefault(), l || i && s ? (a.click(), e.preventBaseUIHandler()) : u && (n?.(e), e.preventBaseUIHandler());
						return;
					}
					u && (!i && (f || d) && e.preventDefault(), !i && d && n?.(e));
				},
				onKeyUp(e) {
					if (!t) {
						if (Ku(e), a?.(e), e.target === e.currentTarget && i && c && Km(e.currentTarget) && e.key === " ") {
							e.preventDefault();
							return;
						}
						e.baseUIHandlerPrevented || e.target === e.currentTarget && !i && !c && e.key === " " && n?.(e);
					}
				},
				onPointerDown(e) {
					if (t) {
						e.preventDefault();
						return;
					}
					s?.(e);
				}
			}, i ? void 0 : { role: "button" }, l, u);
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
function Km(e) {
	return us(e) && e.tagName === "BUTTON";
}
function qm(e) {
	return !!(e?.tagName === "A" && e?.href);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/trigger/SelectTrigger.js
J();
var Jm = 2, Ym = 400, Xm = 200, Zm = {
	...zm,
	...Yp,
	value: () => null
}, Qm = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, setFocused: u, validationMode: d, state: f, disabled: p } = Zp(), { labelId: m } = tm(), { store: h, setOpen: g, selectionRef: _, validation: v, readOnly: y, required: b, alignItemWithTriggerActiveRef: x, disabled: S, keyboardActiveRef: C } = Up(), w = p || S || a, T = Yo(h, hm.open), E = Yo(h, hm.value), D = Yo(h, hm.triggerProps), O = Yo(h, hm.positionerElement), k = Yo(h, hm.listElement), A = Yo(h, hm.id), j = Yo(h, hm.labelId), M = Yo(h, hm.hasSelectedValue), N = !M && T, P = Yo(h, hm.hasNullItemLabel, N), ee = i ?? A, F = km(m, j);
	nm({ id: ee });
	let te = ko(O), I = G(null), { getButtonProps: L, buttonRef: ne } = Gm({
		disabled: w,
		native: o
	}), R = go(t, I, ne, Z((e) => {
		h.set("triggerElement", e);
	})), z = Vs(), re = Vs(), B = Vs(), V = Vs();
	W(() => {
		if (T) return M || P ? V.start(Xm, () => {
			_.current.allowUnselectedMouseUp = !0, B.start(Xm, () => {
				_.current.allowSelectedMouseUp = !0;
			});
		}) : B.start(Ym, () => {
			_.current.allowUnselectedMouseUp = !0, _.current.allowSelectedMouseUp = !0;
		}), () => {
			B.clear(), V.clear();
		};
		_.current = {
			allowSelectedMouseUp: !1,
			allowUnselectedMouseUp: !1
		}, re.clear();
	}, [
		T,
		M,
		P,
		_,
		re,
		B,
		V
	]);
	let ie = K(() => k?.id ?? Qc(O)?.id, [k, O]), ae = Fu(D, {
		id: ee,
		role: "combobox",
		"aria-expanded": T ? "true" : "false",
		"aria-haspopup": "listbox",
		"aria-controls": T ? ie : void 0,
		"aria-labelledby": F,
		"aria-readonly": y || void 0,
		"aria-required": b || void 0,
		tabIndex: w ? -1 : 0,
		ref: R,
		onFocus(e) {
			u(!0), T && x.current && g(!1, $(dc, e.nativeEvent)), z.start(0, () => {
				h.set("forceMount", !0);
			});
		},
		onBlur(e) {
			Uc(O, e.relatedTarget) || (l(!0), u(!1), d === "onBlur" && v.commit(E));
		},
		onPointerMove() {
			C.current = !1;
		},
		onKeyDown() {
			C.current = !0;
		},
		onMouseDown(e) {
			if (T) return;
			let t = As(e.currentTarget);
			function n(e) {
				if (!I.current) return;
				let t = e.target;
				if (Uc(I.current, t) || Uc(te.current, t) || t === I.current) return;
				let n = Vm(I.current);
				e.clientX >= n.left - Jm && e.clientX <= n.right + Jm && e.clientY >= n.top - Jm && e.clientY <= n.bottom + Jm || g(!1, $(Oc, e));
			}
			re.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, v.getValidationProps, c, L);
	ae.role = "combobox";
	let oe = {
		...f,
		open: T,
		disabled: w,
		value: E,
		readOnly: y,
		placeholder: !M
	};
	return Yu("button", e, {
		ref: [t, I],
		state: oe,
		stateAttributesMapping: Zm,
		props: ae
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/value/SelectValue.js
J();
var $m = { value: () => null }, eh = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, { store: c, valueRef: l } = Up(), u = Yo(c, hm.value), d = Yo(c, hm.items), f = Yo(c, hm.itemToStringLabel), p = Yo(c, hm.hasSelectedValue), m = !p && a != null && i == null, h = Yo(c, hm.hasNullItemLabel, m), g = {
		value: u,
		placeholder: !p
	}, _ = null;
	return _ = typeof i == "function" ? i(u) : i ?? (!p && a != null && !h ? a : Array.isArray(u) ? mm(u, d, f) : pm(u, d, f)), Yu("span", e, {
		state: g,
		ref: [t, l],
		props: [{ children: _ }, s],
		stateAttributesMapping: $m
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/icon/SelectIcon.js
J();
var th = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, render: r, style: i, ...a } = e, { store: o } = Up();
	return Yu("span", e, {
		state: { open: Yo(o, hm.open) },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: Rm
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/inertValue.js
function nh(e) {
	return Ro(19) ? e : e ? "true" : void 0;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/list/CompositeListContext.js
J();
var rh = /* @__PURE__ */ de({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	elementsRef: { current: [] },
	nextIndexRef: { current: 0 }
});
function ih() {
	return Fe(rh);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/list/CompositeList.js
J();
function ah(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = Z(i), o = G(0), s = ho(sh).current, c = ho(oh).current, [l, u] = U(0), d = G(l), f = Z((e, t) => {
		c.set(e, t ?? null), d.current += 1, u(d.current);
	}), p = Z((e) => {
		c.delete(e), d.current += 1, u(d.current);
	}), m = K(() => {
		let e = /* @__PURE__ */ new Map();
		return Array.from(c.keys()).filter((e) => e.isConnected).sort(ch).forEach((t, n) => {
			let r = c.get(t) ?? {};
			e.set(t, {
				...r,
				index: n
			});
		}), e;
	}, [c, l]);
	X(() => {
		if (typeof MutationObserver != "function" || m.size === 0) return;
		let e = new MutationObserver((e) => {
			let t = /* @__PURE__ */ new Set(), n = (e) => t.has(e) ? t.delete(e) : t.add(e);
			e.forEach((e) => {
				e.removedNodes.forEach(n), e.addedNodes.forEach(n);
			}), t.size === 0 && (d.current += 1, u(d.current));
		});
		return m.forEach((t, n) => {
			n.parentElement && e.observe(n.parentElement, { childList: !0 });
		}), () => {
			e.disconnect();
		};
	}, [m]), X(() => {
		d.current === l && (n.current.length !== m.size && (n.current.length = m.size), r && r.current.length !== m.size && (r.current.length = m.size), o.current = m.size), a(m);
	}, [
		a,
		m,
		n,
		r,
		l
	]), X(() => () => {
		n.current = [];
	}, [n]), X(() => () => {
		r && (r.current = []);
	}, [r]);
	let h = Z((e) => (s.add(e), () => {
		s.delete(e);
	}));
	X(() => {
		s.forEach((e) => e(m));
	}, [s, m]);
	let g = K(() => ({
		register: f,
		unregister: p,
		subscribeMapChange: h,
		elementsRef: n,
		labelsRef: r,
		nextIndexRef: o
	}), [
		f,
		p,
		h,
		n,
		r,
		o
	]);
	return /* @__PURE__ */ Y(rh.Provider, {
		value: g,
		children: t
	});
}
function oh() {
	return /* @__PURE__ */ new Map();
}
function sh() {
	return /* @__PURE__ */ new Set();
}
function ch(e, t) {
	let n = e.compareDocumentPosition(t);
	return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/direction-context/DirectionContext.js
J();
var lh = /* @__PURE__ */ de(void 0);
function uh() {
	return Fe(lh)?.direction ?? "ltr";
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/floating-ui-react/middleware/arrow.js
var dh = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0, offsetParent: d = "real" } = sl(e, t) || {};
		if (l == null) return {};
		let f = Tl(u), p = {
			x: n,
			y: r
		}, m = pl(i), h = dl(m), g = await o.getDimensions(l), _ = m === "y", v = _ ? "top" : "left", y = _ ? "bottom" : "right", b = _ ? "clientHeight" : "clientWidth", x = a.reference[h] + a.reference[m] - p[m] - a.floating[h], S = p[m] - a.reference[m], C = d === "real" ? await o.getOffsetParent?.(l) : s.floating, w = s.floating[b] || a.floating[h];
		(!w || !await o.isElement?.(C)) && (w = s.floating[b] || a.floating[h]);
		let T = x / 2 - S / 2, E = w / 2 - g[h] / 2 - 1, D = Math.min(f[v], E), O = Math.min(f[y], E), k = D, A = w - g[h] - O, j = w / 2 - g[h] / 2 + T, M = ol(k, j, A), N = !c.arrow && ll(i) != null && j !== M && a.reference[h] / 2 - (j < k ? D : O) - g[h] / 2 < 0, P = N ? j < k ? j - k : j - A : 0;
		return {
			[m]: p[m] + P,
			data: {
				[m]: M,
				centerOffset: j - M - P,
				...N && { alignmentOffset: P }
			},
			reset: N
		};
	}
}), fh = (e, t) => ({
	...dh(e),
	options: [e, t]
}), ph = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0;
		return { data: { referenceHidden: (await Hf().fn(e)).data?.referenceHidden || a } };
	}
}, mh = {
	sideX: "left",
	sideY: "top"
}, hh = {
	name: "adaptiveOrigin",
	async fn(e) {
		let { x: t, y: n, rects: { floating: r }, elements: { floating: i }, platform: a, strategy: o, placement: s } = e, c = os(i), l = c.getComputedStyle(i);
		if (!(l.transitionDuration !== "0s" && l.transitionDuration !== "")) return {
			x: t,
			y: n,
			data: mh
		};
		let u = await a.getOffsetParent?.(i), d = {
			width: 0,
			height: 0
		};
		if (o === "fixed" && c?.visualViewport) d = {
			width: c.visualViewport.width,
			height: c.visualViewport.height
		};
		else if (u === c) {
			let e = As(i);
			d = {
				width: e.documentElement.clientWidth,
				height: e.documentElement.clientHeight
			};
		} else await a.isElement?.(u) && (d = await a.getDimensions(u));
		let f = cl(s), p = t, m = n;
		f === "left" && (p = d.width - (t + r.width)), f === "top" && (m = d.height - (n + r.height));
		let h = f === "left" ? "right" : mh.sideX, g = f === "top" ? "bottom" : mh.sideY;
		return {
			x: p,
			y: m,
			data: {
				sideX: h,
				sideY: g
			}
		};
	}
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/useAnchorPositioning.js
J();
function gh(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function _h(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: gh(t, cl(i), n),
		align: ll(i) || "center",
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
function vh(e) {
	let { anchor: t, positionMethod: n = "absolute", side: r = "bottom", sideOffset: i = 0, align: a = "center", alignOffset: o = 0, collisionBoundary: s, collisionPadding: c = 5, sticky: l = !1, arrowPadding: u = 5, disableAnchorTracking: d = !1, keepMounted: f = !1, floatingRootContext: p, mounted: m, collisionAvoidance: h, shiftCrossAxis: g = !1, nodeId: _, adaptiveOrigin: v, lazyFlip: y = !1, externalTree: b } = e, [x, S] = U(null);
	!m && x !== null && S(null);
	let C = h.side || "flip", w = h.align || "flip", T = h.fallbackAxisSide || "end", E = typeof t == "function" ? t : void 0, D = Z(E), O = E ? D : t, k = ko(t), A = ko(m), j = uh() === "rtl", M = x || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": j ? "left" : "right",
		"inline-start": j ? "right" : "left"
	}[r], N = a === "center" ? M : `${M}-${a}`, P = c, ee = +(r === "bottom"), F = +(r === "top"), te = +(r === "right"), I = +(r === "left");
	typeof P == "number" ? P = {
		top: P + ee,
		right: P + I,
		bottom: P + F,
		left: P + te
	} : P &&= {
		top: (P.top || 0) + ee,
		right: (P.right || 0) + I,
		bottom: (P.bottom || 0) + F,
		left: (P.left || 0) + te
	};
	let L = {
		boundary: s === "clipping-ancestors" ? "clippingAncestors" : s,
		padding: P
	}, ne = G(null), R = ko(i), z = ko(o), re = [Lf((e) => {
		let t = _h(e, r, j), n = typeof R.current == "function" ? R.current(t) : R.current, i = typeof z.current == "function" ? z.current(t) : z.current;
		return {
			mainAxis: n,
			crossAxis: i,
			alignmentAxis: i
		};
	}, [
		typeof i == "function" ? 0 : i,
		typeof o == "function" ? 0 : o,
		j,
		r
	])], B = w === "none" && C !== "shift", V = !B && (l || g || C === "shift"), ie = C === "none" ? null : Bf({
		...L,
		padding: {
			top: P.top + 1,
			right: P.right + 1,
			bottom: P.bottom + 1,
			left: P.left + 1
		},
		mainAxis: !g && C === "flip",
		crossAxis: w === "flip" ? "alignment" : !1,
		fallbackAxisSideDirection: T
	}), ae = B ? null : Rf((e) => {
		let t = As(e.elements.floating).documentElement;
		return {
			...L,
			rootBoundary: g ? {
				x: 0,
				y: 0,
				width: t.clientWidth,
				height: t.clientHeight
			} : void 0,
			mainAxis: w !== "none",
			crossAxis: V,
			limiter: l || g ? void 0 : zf((e) => {
				if (!ne.current) return {};
				let { width: t, height: n } = ne.current.getBoundingClientRect(), r = fl(cl(e.placement)), i = r === "y" ? t : n, a = r === "y" ? P.left + P.right : P.top + P.bottom;
				return { offset: i / 2 + a / 2 };
			})
		};
	}, [
		L,
		l,
		g,
		P,
		w
	]);
	C === "shift" || w === "shift" || a === "center" ? re.push(ae, ie) : re.push(ie, ae), re.push(Vf({
		...L,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!A.current) return;
			let i = e.style;
			i.setProperty("--available-width", `${t}px`), i.setProperty("--available-height", `${n}px`);
			let a = os(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty("--anchor-width", `${u}px`), i.setProperty("--anchor-height", `${d}px`);
		}
	}), fh(() => ({
		element: ne.current || As(ne.current).createElement("div"),
		padding: u,
		offsetParent: "floating"
	}), [u]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: t, middlewareData: n, placement: a, rects: o, y: s } = e, c = cl(a), l = fl(c), u = ne.current, d = n.arrow?.x || 0, f = n.arrow?.y || 0, p = u?.clientWidth || 0, m = u?.clientHeight || 0, h = d + p / 2, g = f + m / 2, _ = Math.abs(n.shift?.y || 0), v = o.reference.height / 2, y = typeof i == "function" ? i(_h(e, r, j)) : i, b = _ > y, x = {
				top: `${h}px calc(100% + ${y}px)`,
				bottom: `${h}px ${-y}px`,
				left: `calc(100% + ${y}px) ${g}px`,
				right: `${-y}px ${g}px`
			}[c], S = `${h}px ${o.reference.y + v - s}px`;
			return t.floating.style.setProperty("--transform-origin", V && l === "y" && b ? S : x), {};
		}
	}, ph, v), X(() => {
		!m && p && p.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [m, p]);
	let oe = K(() => ({
		elementResize: !d && typeof ResizeObserver < "u",
		layoutShift: !d && typeof IntersectionObserver < "u"
	}), [d]), { refs: se, elements: ce, x: le, y: ue, middlewareData: de, update: fe, placement: H, context: pe, isPositioned: me, floatingStyles: he } = cp({
		rootContext: p,
		open: f ? m : void 0,
		placement: N,
		middleware: re,
		strategy: n,
		whileElementsMounted: f ? void 0 : (...e) => Cf(...e, oe),
		nodeId: _,
		externalTree: b
	}), { sideX: ge, sideY: _e } = de.adaptiveOrigin || mh, ve = me ? n : "fixed", ye = K(() => {
		let e = v ? {
			position: ve,
			[ge]: le,
			[_e]: ue
		} : {
			position: ve,
			...he
		};
		return me || (e.opacity = 0), e;
	}, [
		v,
		ve,
		ge,
		le,
		_e,
		ue,
		he,
		me
	]), be = G(null);
	X(() => {
		if (!m) return;
		let e = k.current, t = typeof e == "function" ? e() : e, n = (yh(t) ? t.current : t) || null;
		n !== be.current && (se.setPositionReference(n), be.current = n);
	}, [
		m,
		se,
		O,
		k
	]), W(() => {
		if (!m) return;
		let e = k.current;
		typeof e != "function" && yh(e) && e.current !== be.current && (se.setPositionReference(e.current), be.current = e.current);
	}, [
		m,
		se,
		O,
		k
	]), W(() => {
		if (f && m && ce.domReference && ce.floating) return Cf(ce.domReference, ce.floating, fe, oe);
	}, [
		f,
		m,
		ce,
		fe,
		oe
	]);
	let xe = cl(H), Se = gh(r, xe, j), Ce = ll(H) || "center", we = !!de.hide?.referenceHidden;
	X(() => {
		y && m && me && S(xe);
	}, [
		y,
		m,
		me,
		xe
	]);
	let Te = K(() => ({
		position: "absolute",
		top: de.arrow?.y,
		left: de.arrow?.x
	}), [de.arrow]), Ee = de.arrow?.centerOffset !== 0;
	return K(() => ({
		positionerStyles: ye,
		arrowStyles: Te,
		arrowRef: ne,
		arrowUncentered: Ee,
		side: Se,
		align: Ce,
		physicalSide: xe,
		anchorHidden: we,
		refs: se,
		context: pe,
		isPositioned: me,
		update: fe
	}), [
		ye,
		Te,
		ne,
		Ee,
		Se,
		Ce,
		xe,
		we,
		se,
		pe,
		me,
		fe
	]);
}
function yh(e) {
	return e != null && "current" in e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/positioner/SelectPositionerContext.js
J();
var bh = /* @__PURE__ */ de(void 0);
function xh() {
	let e = Fe(bh);
	if (!e) throw Error(Mo(59));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/InternalBackdrop.js
J();
var Sh = /* @__PURE__ */ gt(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /* @__PURE__ */ Y("div", {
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/popup/utils.js
function Ch(e, t) {
	e && Object.assign(e.style, t);
}
var wh = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/getDisabledMountTransitionStyles.js
function Th(e) {
	return e === "starting" ? td : ns;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/usePositioner.js
function Eh(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Yu("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			Th(r),
			i
		],
		stateAttributesMapping: Bm
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/useScrollLock.js
var Dh = {}, Oh = {}, kh = "";
function Ah(e) {
	if (typeof document > "u") return !1;
	let t = As(e);
	return os(t).innerWidth - t.documentElement.clientWidth > 0;
}
function jh(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = As(e), n = t.documentElement, r = t.body, i = fs(n) ? n : r, a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function Mh(e) {
	let t = As(e), n = t.documentElement, r = t.body, i = fs(n) ? n : r, a = {
		overflowY: i.style.overflowY,
		overflowX: i.style.overflowX
	};
	return Object.assign(i.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(i.style, a);
	};
}
function Nh(e) {
	let t = As(e), n = t.documentElement, r = t.body, i = os(n), a = 0, o = 0, s = !1, c = Ls.create();
	if (Ks && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, Dh = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, kh = n.style.scrollBehavior, Oh = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = fs(n) ? n : r;
		if (s = jh(e), s) {
			n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden";
			return;
		}
		Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || p) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: g || h ? `calc(100dvh - ${g + h}px)` : "100dvh",
			width: _ || m ? `calc(100vw - ${_ + m}px)` : "100vw",
			boxSizing: "border-box",
			overflow: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset";
	}
	function u() {
		Object.assign(n.style, Dh), Object.assign(r.style, Oh), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = kh);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = js(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var Ph = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = Bs.create();
	timeoutUnlock = Bs.create();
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
		let t = As(e).documentElement, n = os(t).getComputedStyle(t).overflowY;
		if (n === "hidden" || n === "clip") {
			this.restore = es;
			return;
		}
		let r = qs || !Ah(e);
		this.restore = r ? Mh(e) : Nh(e);
	}
}();
function Fh(e = !0, t = null) {
	X(() => {
		if (e) return Ph.acquire(t);
	}, [e, t]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/useAnchoredPopupScrollLock.js
J();
var Ih = 20;
function Lh(e, t, n, r) {
	let [i, a] = U(!1);
	X(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = As(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - Ih);
	}, [
		e,
		t,
		n
	]), Fh(e && (!t || i), r);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/positioner/SelectPositioner.js
J();
var Rh = { position: "fixed" }, zh = /* @__PURE__ */ gt(function(e, t) {
	let { anchor: n, positionMethod: r = "absolute", className: i, render: a, side: o = "bottom", align: s = "center", sideOffset: c = 0, alignOffset: l = 0, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f = 5, sticky: p = !1, disableAnchorTracking: m, alignItemWithTrigger: h = !0, collisionAvoidance: g = nd, style: _, ...v } = e, { store: y, listRef: b, labelsRef: x, alignItemWithTriggerActiveRef: S, selectedItemTextRef: C, valuesRef: w, initialValueRef: T, popupRef: E, setValue: D } = Up(), O = Wp(), k = Yo(y, hm.open), A = Yo(y, hm.mounted), j = Yo(y, hm.modal), M = Yo(y, hm.value), N = Yo(y, hm.openMethod), P = Yo(y, hm.positionerElement), ee = Yo(y, hm.triggerElement), F = Yo(y, hm.isItemEqualToValue), te = Yo(y, hm.transitionStatus), I = G(null), L = G(null), [ne, R] = U(h), z = A && ne && N !== "touch";
	!A && ne !== h && R(h), X(() => {
		A || (hm.scrollUpArrowVisible(y.state) && y.set("scrollUpArrowVisible", !1), hm.scrollDownArrowVisible(y.state) && y.set("scrollDownArrowVisible", !1));
	}, [y, A]), Pe(S, () => z), Lh((z || j) && k, N === "touch", P, ee);
	let re = vh({
		anchor: n,
		floatingRootContext: O,
		positionMethod: r,
		mounted: A,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m ?? z,
		collisionAvoidance: g,
		keepMounted: !0
	}), B = z ? "none" : re.side, V = z ? Rh : re.positionerStyles, ie = Eh(e, {
		open: k,
		side: B,
		align: re.align,
		anchorHidden: re.anchorHidden
	}, {
		styles: V,
		transitionStatus: te,
		props: v,
		refs: [t, Z((e) => {
			y.set("positionerElement", e);
		})],
		hidden: !A,
		inert: !k
	}), ae = G(0), oe = Z((e) => {
		if (e.size === 0 && ae.current === 0 || w.current.length === 0) return;
		let t = ae.current;
		if (ae.current = e.size, e.size === t) return;
		let n = $(dc);
		if (t !== 0 && !y.state.multiple && M !== null && om(w.current, M, F) === -1) {
			let e = T.current, t = e != null && om(w.current, e, F) !== -1 ? e : null;
			D(t, n), t === null && (y.set("selectedIndex", null), C.current = null);
		}
		if (t !== 0 && y.state.multiple && Array.isArray(M)) {
			let e = (e) => om(w.current, e, F) !== -1, t = M.filter((t) => e(t));
			(t.length !== M.length || t.some((e) => !am(M, e, F))) && (D(t, n), t.length === 0 && (y.set("selectedIndex", null), C.current = null));
		}
		if (k && z) {
			y.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			Ch(P, e), Ch(E.current, e);
		}
	}), se = K(() => ({
		...re,
		side: B,
		alignItemWithTriggerActive: z,
		setControlledAlignItemWithTrigger: R,
		scrollUpArrowRef: I,
		scrollDownArrowRef: L
	}), [
		re,
		B,
		z,
		R
	]);
	return /* @__PURE__ */ Y(ah, {
		elementsRef: b,
		labelsRef: x,
		onMapChange: oe,
		children: /* @__PURE__ */ Y(bh.Provider, {
			value: se,
			children: [A && j && /* @__PURE__ */ Y(Sh, {
				inert: nh(!k),
				cutout: ee
			}), ie]
		})
	});
}), Bh = "base-ui-disable-scrollbar", Vh = {
	className: Bh,
	getElement(e) {
		return /* @__PURE__ */ Y("style", {
			nonce: e,
			href: Bh,
			precedence: "base-ui:low",
			children: `.${Bh}{scrollbar-width:none}.${Bh}::-webkit-scrollbar{display:none}`
		});
	}
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/toolbar/root/ToolbarRootContext.js
J();
var Hh = /* @__PURE__ */ de(void 0);
function Uh(e) {
	let t = Fe(Hh);
	if (t === void 0 && !e) throw Error(Mo(69));
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/composite.js
var Wh = "ArrowUp", Gh = "ArrowDown", Kh = "ArrowLeft", qh = "ArrowRight", Jh = "Home", Yh = new Set([Kh, qh]), Xh = new Set([
	Kh,
	qh,
	Jh,
	"End"
]), Zh = new Set([Wh, Gh]), Qh = new Set([
	Wh,
	Gh,
	Jh,
	"End"
]), $h = new Set([...Yh, ...Zh]), eg = new Set([
	...$h,
	Jh,
	"End"
]), tg = new Set([
	Wh,
	Gh,
	Kh,
	qh,
	Jh,
	"End"
]), ng = new Set([
	"Shift",
	"Control",
	"Alt",
	"Meta"
]);
function rg(e) {
	return us(e) && e.tagName === "INPUT";
}
function ig(e) {
	return !!(rg(e) && e.selectionStart != null || us(e) && e.tagName === "TEXTAREA");
}
function ag(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = og(e, t, "left"), a = sg(e), o = sg(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginRight < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = og(e, t, "top"), r = sg(e), i = sg(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function og(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function sg(e) {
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/csp-provider/CSPContext.js
J();
var cg = /* @__PURE__ */ de(void 0), lg = { disableStyleElements: !1 };
function ug() {
	return Fe(cg) ?? lg;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/popup/SelectPopup.js
J();
var dg = {
	...Bm,
	...Yf
}, fg = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, { store: s, popupRef: c, onOpenChangeComplete: l, setOpen: u, valueRef: d, selectedItemTextRef: f, keyboardActiveRef: p, multiple: m, handleScrollArrowVisibility: h, scrollHandlerRef: g, listRef: _, highlightItemOnHover: v } = Up(), { side: y, align: b, alignItemWithTriggerActive: x, isPositioned: S, setControlledAlignItemWithTrigger: C, scrollDownArrowRef: w, scrollUpArrowRef: T } = xh(), E = Uh(!0) != null, O = Wp(), k = uh(), { nonce: A, disableStyleElements: j } = ug(), M = Yo(s, hm.id), N = Yo(s, hm.open), P = Yo(s, hm.mounted), ee = Yo(s, hm.popupProps), F = Yo(s, hm.transitionStatus), te = Yo(s, hm.triggerElement), I = Yo(s, hm.positionerElement), L = Yo(s, hm.listElement), ne = G(!1), R = G(!1), z = G({}), re = Rs(), B = Z((e) => {
		if (!I || !c.current || !R.current) return;
		if (ne.current || !x) {
			h();
			return;
		}
		let t = I.style.top === "0px", n = I.style.bottom === "0px";
		if (!t && !n) {
			h();
			return;
		}
		let r = hg(I), i = gg(I.getBoundingClientRect().height, "y", r), a = As(I), o = getComputedStyle(I), s = parseFloat(o.marginTop), l = parseFloat(o.marginBottom), u = pg(getComputedStyle(c.current)), d = Math.min(a.documentElement.clientHeight - s - l, u), f = e.scrollTop, p = mg(e), m = 0, g = null, _ = !1, v = !1, y = (e) => {
			I.style.height = `${e}px`;
		}, b = (t, n) => {
			let r = xm(t, 0, d - i);
			r > 0 && y(i + r), e.scrollTop = n, d - (i + r) <= 1 && (ne.current = !0), h();
		}, S = t ? p - f : f, C = Math.min(i + S, d);
		if (m = C, S <= 1) {
			b(S, t ? p : 0);
			return;
		}
		if (d - C > 1 ? t ? v = !0 : g = 0 : (_ = !0, n && f < p && (g = f - (S - (i + S - d)))), m = Math.ceil(m), m !== 0 && y(m), v || g != null) {
			let t = mg(e), n = v ? t : xm(g, 0, t);
			Math.abs(e.scrollTop - n) > 1 && (e.scrollTop = n);
		}
		(_ || m >= d - 1) && (ne.current = !0), h();
	});
	Pe(g, () => B, [B]), Zf({
		open: N,
		ref: c,
		onComplete() {
			N && l?.(!0);
		}
	});
	let V = {
		open: N,
		transitionStatus: F,
		side: y,
		align: b
	};
	X(() => {
		!I || !c.current || Object.keys(z.current).length || (z.current = {
			top: I.style.top || "0",
			left: I.style.left || "0",
			right: I.style.right,
			height: I.style.height,
			bottom: I.style.bottom,
			minHeight: I.style.minHeight,
			maxHeight: I.style.maxHeight,
			marginTop: I.style.marginTop,
			marginBottom: I.style.marginBottom
		});
	}, [c, I]), X(() => {
		N || x || (R.current = !1, ne.current = !1, Ch(I, z.current));
	}, [
		N,
		x,
		I,
		c
	]), X(() => {
		let e = c.current;
		if (!N || !te || !I || !e || x && !S || s.state.transitionStatus === "ending") return;
		if (!x) {
			R.current = !0, re.request(h), e.style.removeProperty("--transform-origin");
			return;
		}
		let t = yg(e);
		e.style.removeProperty("--transform-origin");
		try {
			let t = f.current, n = d.current, r = getComputedStyle(I), i = getComputedStyle(e), a = As(te), o = os(I), c = hg(te), l = _g(te.getBoundingClientRect(), c), u = _g(I.getBoundingClientRect(), c), p = l.height, m = L || e, g = m.scrollHeight, y = parseFloat(i.borderBottomWidth), b = parseFloat(r.marginTop) || 10, x = parseFloat(r.marginBottom) || 10, S = parseFloat(r.minHeight) || 100, w = pg(i), T = a.documentElement.clientHeight - b - x, E = a.documentElement.clientWidth, D = T - l.bottom + p, O, A = k === "rtl" ? l.right - u.width : l.left, j = 0;
			if (t && n) {
				let e = _g(n.getBoundingClientRect(), c);
				O = _g(t.getBoundingClientRect(), c), A = u.left + (k === "rtl" ? e.right - O.right : e.left - O.left);
				let r = e.top - l.top + e.height / 2;
				j = O.top - u.top + O.height / 2 - r;
			}
			let M = D + j + x + y, N = Math.min(T, M), P = T - b - x, ee = M - N, F = E - 5;
			I.style.left = `${xm(A, 5, F - u.width)}px`, I.style.height = `${N}px`, I.style.maxHeight = "auto", I.style.marginTop = `${b}px`, I.style.marginBottom = `${x}px`, e.style.height = "100%";
			let re = mg(m), B = ee >= re - 1;
			B && (N = Math.min(T, u.height) - (ee - re));
			let V = l.top < 20 || l.bottom > T - 20 || Math.ceil(N) + 1 < Math.min(g, S), ie = (o.visualViewport?.scale ?? 1) !== 1 && Ks;
			if (V || ie) {
				R.current = !0, Ch(I, z.current), C(!1);
				return;
			}
			let ae = Math.max(S, N);
			if (B) {
				let e = Math.max(0, T - M);
				I.style.top = u.height >= P ? "0" : `${e}px`, I.style.height = `${N}px`, m.scrollTop = mg(m);
			} else I.style.bottom = "0", m.scrollTop = ee;
			if (O) {
				let t = u.top, n = u.height, r = O.top + O.height / 2, i = xm(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty("--transform-origin", `50% ${i}%`);
			}
			(ae === T || N >= w) && (ne.current = !0), h(), v && s.state.selectedIndex === null && s.state.activeIndex === null && _.current[0] != null && s.set("activeIndex", 0), R.current = !0;
		} finally {
			t();
		}
	}, [
		s,
		N,
		I,
		te,
		d,
		f,
		c,
		h,
		x,
		C,
		re,
		w,
		T,
		L,
		_,
		v,
		k,
		S
	]), W(() => {
		if (!x || !I || !N) return;
		let e = os(I);
		function t(e) {
			u(!1, $(jc, e));
		}
		return js(e, "resize", t);
	}, [
		u,
		x,
		I,
		N
	]);
	let ie = {
		...L ? {
			role: "presentation",
			"aria-orientation": void 0
		} : {
			role: "listbox",
			"aria-multiselectable": m || void 0,
			id: `${M}-list`
		},
		onKeyDown(e) {
			p.current = !0, E && tg.has(e.key) && e.stopPropagation();
		},
		onMouseMove() {
			p.current = !1;
		},
		onScroll(e) {
			L || B(e.currentTarget);
		},
		...x && { style: L ? { height: "100%" } : wh }
	}, ae = Yu("div", e, {
		ref: [t, c],
		state: V,
		stateAttributesMapping: dg,
		props: [
			ee,
			ie,
			Th(F),
			{ className: !L && x ? Vh.className : void 0 },
			o
		]
	});
	return /* @__PURE__ */ Y(D, { children: [!j && Vh.getElement(A), /* @__PURE__ */ Y(wd, {
		context: O,
		modal: !1,
		disabled: !P,
		returnFocus: a,
		restoreFocus: !0,
		children: ae
	})] });
});
function pg(e) {
	let t = e.maxHeight || "";
	return t.endsWith("px") && parseFloat(t) || Infinity;
}
function mg(e) {
	return Sm(e.scrollHeight, e.clientHeight);
}
function hg(e) {
	return bf.getScale(e);
}
function gg(e, t, n) {
	return e / n[t];
}
function _g(e, t) {
	return El({
		x: gg(e.x, "x", t),
		y: gg(e.y, "y", t),
		width: gg(e.width, "x", t),
		height: gg(e.height, "y", t)
	});
}
var vg = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function yg(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of vg) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of vg) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/list/SelectList.js
J();
var bg = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, render: r, style: i, ...a } = e, { store: o, scrollHandlerRef: s } = Up(), { alignItemWithTriggerActive: c } = xh(), l = Yo(o, hm.hasScrollArrows), u = Yo(o, hm.openMethod), d = Yo(o, hm.multiple), f = {
		id: `${Yo(o, hm.id)}-list`,
		role: "listbox",
		"aria-multiselectable": d || void 0,
		onScroll(e) {
			s.current?.(e.currentTarget);
		},
		...c && { style: wh },
		className: l && u !== "touch" ? Vh.className : void 0
	};
	return Yu("div", e, {
		ref: [t, Z((e) => {
			o.set("listElement", e);
		})],
		props: [f, a]
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/list/useCompositeListItem.js
J();
var xg = /* @__PURE__ */ function(e) {
	return e[e.None = 0] = "None", e[e.GuessFromOrder = 1] = "GuessFromOrder", e;
}({});
function Sg(e = {}) {
	let { label: t, metadata: n, textRef: r, indexGuessBehavior: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, elementsRef: l, labelsRef: u, nextIndexRef: d } = ih(), f = G(-1), [p, m] = U(a ?? (i === xg.GuessFromOrder ? () => {
		if (f.current === -1) {
			let e = d.current;
			d.current += 1, f.current = e;
		}
		return f.current;
	} : -1)), h = G(null), g = q((e) => {
		if (h.current = e, p !== -1 && e !== null && (l.current[p] = e, u)) {
			let n = t !== void 0;
			u.current[p] = n ? t : r?.current?.textContent ?? e.textContent;
		}
	}, [
		p,
		l,
		u,
		t,
		r
	]);
	return X(() => {
		if (a != null) return;
		let e = h.current;
		if (e) return o(e, n), () => {
			s(e);
		};
	}, [
		a,
		o,
		s,
		n
	]), X(() => {
		if (a == null) return c((e) => {
			let t = h.current ? e.get(h.current)?.index : null;
			t != null && m(t);
		});
	}, [
		a,
		c,
		m
	]), K(() => ({
		ref: g,
		index: p
	}), [p, g]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/item/SelectItemContext.js
J();
var Cg = /* @__PURE__ */ de(void 0);
function wg() {
	let e = Fe(Cg);
	if (!e) throw Error(Mo(57));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/item/SelectItem.js
J();
var Tg = /* @__PURE__ */ ht(/* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, value: i = null, label: a, disabled: o = !1, nativeButton: s = !1, style: c, ...l } = e, u = G(null), d = Sg({
		label: a,
		textRef: u,
		indexGuessBehavior: xg.GuessFromOrder
	}), { store: f, getItemProps: p, setOpen: m, setValue: h, selectionRef: g, typingRef: _, valuesRef: v, multiple: y, selectedItemTextRef: b } = Up(), x = Yo(f, hm.isActive, d.index), S = Yo(f, hm.isSelected, d.index, i), C = Yo(f, hm.isSelectedByFocus, d.index), w = Yo(f, hm.isItemEqualToValue), T = d.index, E = T !== -1, D = G(null), O = ko(T);
	X(() => {
		if (!E) return;
		let e = v.current;
		return e[T] = i, () => {
			delete e[T];
		};
	}, [
		E,
		T,
		i,
		v
	]), X(() => {
		if (!E) return;
		let e = f.state.value, t = e;
		y && Array.isArray(e) && e.length > 0 && (t = e[e.length - 1]), t !== void 0 && im(i, t, w) && (f.set("selectedIndex", T), u.current && (b.current = u.current));
	}, [
		E,
		T,
		y,
		w,
		f,
		i,
		b
	]);
	let k = {
		disabled: o,
		selected: S,
		highlighted: x
	}, A = p({
		active: x,
		selected: S
	});
	A.id = void 0;
	let j = G(null), M = G("mouse"), N = G(!1), { getButtonProps: P, buttonRef: ee } = Gm({
		disabled: o,
		focusableWhenDisabled: !0,
		native: s,
		composite: !0
	});
	function F(e) {
		let t = f.state.value;
		if (y) {
			let n = Array.isArray(t) ? t : [];
			h(S ? sm(n, i, w) : [...n, i], $(gc, e));
		} else h(i, $(gc, e)), m(!1, $(gc, e));
	}
	let te = {
		role: "option",
		"aria-selected": S,
		tabIndex: x ? 0 : -1,
		onTouchStart() {
			g.current = {
				allowSelectedMouseUp: !1,
				allowUnselectedMouseUp: !1
			};
		},
		onKeyDown(e) {
			j.current = e.key, f.set("activeIndex", T), e.key === " " && _.current && e.preventDefault();
		},
		onClick(e) {
			N.current = !1, !(e.type === "keydown" && j.current === null) && (o || e.type === "keydown" && j.current === " " && _.current || M.current !== "touch" && !x || (j.current = null, F(e.nativeEvent)));
		},
		onPointerEnter(e) {
			M.current = e.pointerType;
		},
		onPointerDown(e) {
			M.current = e.pointerType, N.current = !0;
		},
		onMouseUp() {
			if (o) return;
			if (N.current) {
				N.current = !1;
				return;
			}
			let e = !g.current.allowSelectedMouseUp && S, t = !g.current.allowUnselectedMouseUp && !S;
			e || t || M.current !== "touch" && !x || D.current?.click();
		}
	}, I = Yu("div", e, {
		ref: [
			ee,
			t,
			d.ref,
			D
		],
		state: k,
		props: [
			A,
			te,
			l,
			P
		]
	}), L = K(() => ({
		selected: S,
		indexRef: O,
		textRef: u,
		selectedByFocus: C,
		hasRegistered: E
	}), [
		S,
		O,
		u,
		C,
		E
	]);
	return /* @__PURE__ */ Y(Cg.Provider, {
		value: L,
		children: I
	});
}));
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/select/item-text/SelectItemText.js
J();
var Eg = /* @__PURE__ */ ht(/* @__PURE__ */ gt(function(e, t) {
	let { indexRef: n, textRef: r, selectedByFocus: i, hasRegistered: a } = wg(), { selectedItemTextRef: o } = Up(), { className: s, render: c, style: l, ...u } = e;
	return Yu("div", e, {
		ref: [
			q((e) => {
				if (!e || !a) return;
				let t = o.current === null || !o.current.isConnected;
				(i || t && n.current === 0) && (o.current = e);
			}, [
				o,
				n,
				i,
				a
			]),
			t,
			r
		],
		props: u
	});
}));
J(), at();
var Dg = (e) => {
	let { options: t } = e;
	return /* @__PURE__ */ Y(D, { children: t.map((e) => /* @__PURE__ */ Y(Tg, {
		className: "ha-vacuum-scheduler-ui-select-item",
		label: e.label,
		value: e.value,
		children: /* @__PURE__ */ Y(Eg, { children: e.label })
	}, e.value)) });
}, Og = (e) => {
	let { className: t, disabled: n = !1, label: r, onChange: i, options: a, value: o } = e;
	return /* @__PURE__ */ Y(wm, {
		disabled: n,
		items: a,
		value: o,
		onValueChange: q((e) => {
			e !== null && i(e);
		}, [i]),
		children: /* @__PURE__ */ Y("div", {
			className: ["ha-vacuum-scheduler-ui-select-field", t].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ Y(Am, {
				className: "ha-vacuum-scheduler-ui-select-label",
				children: r
			}), /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-ui-select",
				children: [/* @__PURE__ */ Y(Qm, {
					className: "ha-vacuum-scheduler-ui-select-trigger",
					children: [/* @__PURE__ */ Y(eh, {}), /* @__PURE__ */ Y(th, {
						className: "ha-vacuum-scheduler-ui-select-icon",
						children: /* @__PURE__ */ Y("span", {
							"aria-hidden": "true",
							className: "ha-vacuum-scheduler-ui-select-chevron"
						})
					})]
				}), /* @__PURE__ */ Y(zh, {
					align: "start",
					alignItemWithTrigger: !1,
					className: "ha-vacuum-scheduler-ui-select-positioner",
					sideOffset: 4,
					children: /* @__PURE__ */ Y(fg, {
						className: "ha-vacuum-scheduler-ui-select-menu",
						children: /* @__PURE__ */ Y(bg, {
							className: "ha-vacuum-scheduler-ui-select-list",
							children: /* @__PURE__ */ Y(Dg, { options: a })
						})
					})
				})]
			})]
		})
	});
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/switch/root/SwitchRootContext.js
J();
var kg = /* @__PURE__ */ de(void 0), Ag = /* @__PURE__ */ function(e) {
	return e.checked = "data-checked", e.unchecked = "data-unchecked", e.disabled = "data-disabled", e.readonly = "data-readonly", e.required = "data-required", e.valid = "data-valid", e.invalid = "data-invalid", e.touched = "data-touched", e.dirty = "data-dirty", e.filled = "data-filled", e.focused = "data-focused", e;
}({}), jg = {
	...Yp,
	checked(e) {
		return e ? { [Ag.checked]: "" } : { [Ag.unchecked]: "" };
	}
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/labelable-provider/useAriaLabelledBy.js
J();
function Mg(e, t, n, r = !0, i) {
	let [a, o] = U(), s = $p(i ? `${i}-label` : void 0), c = e ?? t ?? a;
	return X(() => {
		let i = e || t || !r ? void 0 : Ng(n.current, s);
		a !== i && o(i);
	}), c;
}
function Ng(e, t) {
	let n = Pg(e);
	if (n) return !n.id && t && (n.id = t), n.id || void 0;
}
function Pg(e) {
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/switch/root/SwitchRoot.js
J();
var Fg = /* @__PURE__ */ gt(function(e, t) {
	let { checked: n, className: r, defaultChecked: i, "aria-labelledby": a, form: o, id: s, inputRef: c, name: l, nativeButton: u = !1, onCheckedChange: d, readOnly: f = !1, required: p = !1, disabled: m = !1, render: h, uncheckedValue: g, value: _, style: v, ...y } = e, { clearErrors: b } = _m(), { state: x, setTouched: S, setDirty: C, validityData: w, setFilled: T, setFocused: E, shouldValidateOnChange: D, validationMode: O, disabled: k, name: A, validation: j } = Zp(), { labelId: M } = tm(), N = k || m, P = A ?? l, ee = Z(d), F = G(null), te = go(F, c, j.inputRef), I = G(null), L = $p(), ne = nm({
		id: s,
		implicit: !1,
		controlRef: I
	}), R = u ? void 0 : ne, [z, re] = wo({
		controlled: n,
		default: !!i,
		name: "Switch",
		state: "checked"
	});
	Qp(I, {
		id: L,
		value: z
	}), X(() => {
		F.current && T(F.current.checked);
	}, [F, T]), vm(z, () => {
		b(P), C(z !== w.initialValue), T(z), D() ? j.commit(z) : j.commit(z, !0);
	});
	let { getButtonProps: B, buttonRef: V } = Gm({
		disabled: N,
		native: u
	}), ie = Mg(a, M, F, !u, R), ae = {
		id: u ? ne : L,
		role: "switch",
		"aria-checked": z,
		"aria-readonly": f || void 0,
		"aria-required": p || void 0,
		"aria-labelledby": ie,
		onFocus() {
			N || E(!0);
		},
		onBlur() {
			let e = F.current;
			!e || N || (S(!0), E(!1), O === "onBlur" && j.commit(e.checked));
		},
		onClick(e) {
			f || N || (e.preventDefault(), F.current?.dispatchEvent(new PointerEvent("click", {
				bubbles: !0,
				shiftKey: e.shiftKey,
				ctrlKey: e.ctrlKey,
				altKey: e.altKey,
				metaKey: e.metaKey
			})));
		}
	}, oe = K(() => Fu({
		checked: z,
		disabled: N,
		form: o,
		id: R,
		name: P,
		required: p,
		style: P ? po : fo,
		tabIndex: -1,
		type: "checkbox",
		"aria-hidden": !0,
		ref: te,
		onChange(e) {
			if (e.nativeEvent.defaultPrevented) return;
			if (f) {
				e.preventDefault();
				return;
			}
			let t = e.currentTarget.checked, n = $(dc, e.nativeEvent);
			ee?.(t, n), !n.isCanceled && re(t);
		},
		onFocus() {
			I.current?.focus();
		}
	}, j.getInputValidationProps, _ === void 0 ? ns : { value: _ }), [
		z,
		N,
		o,
		te,
		R,
		P,
		ee,
		f,
		p,
		re,
		j,
		_
	]), se = K(() => ({
		...x,
		checked: z,
		disabled: N,
		readOnly: f,
		required: p
	}), [
		x,
		z,
		N,
		f,
		p
	]), ce = Yu("span", e, {
		state: se,
		ref: [
			t,
			I,
			V
		],
		props: [
			ae,
			j.getValidationProps,
			y,
			B
		],
		stateAttributesMapping: jg
	});
	return /* @__PURE__ */ Y(kg.Provider, {
		value: se,
		children: [
			ce,
			!z && P && g !== void 0 && /* @__PURE__ */ Y("input", {
				type: "hidden",
				form: o,
				name: P,
				value: g
			}),
			/* @__PURE__ */ Y("input", {
				...oe,
				suppressHydrationWarning: !0
			})
		]
	});
});
//#endregion
//#region src/components/Switch.tsx
J();
var Ig = (e) => {
	let { ariaLabel: t, checked: n, className: r, disabled: i = !1, onChange: a } = e;
	return /* @__PURE__ */ Y(Fg, {
		"aria-label": t,
		checked: n,
		className: ["ha-vacuum-scheduler-toggle-switch", r].filter(Boolean).join(" "),
		disabled: i,
		onCheckedChange: a
	});
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/field/control/FieldControl.js
J();
var Lg = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, id: i, name: a, value: o, disabled: s = !1, onValueChange: c, defaultValue: l, autoFocus: u = !1, style: d, ...f } = e, { state: p, name: m, disabled: h, setTouched: g, setDirty: _, validityData: v, setFocused: y, setFilled: b, validationMode: x, validation: S } = Zp(), C = h || s, w = m ?? a, T = {
		...p,
		disabled: C
	}, { labelId: E } = tm(), D = nm({ id: i });
	X(() => {
		let e = o != null;
		S.inputRef.current?.value || e && o !== "" ? b(!0) : e && o === "" && b(!1);
	}, [
		S.inputRef,
		b,
		o
	]);
	let O = G(null);
	X(() => {
		u && O.current === Hc(As(O.current)) && y(!0);
	}, [u, y]);
	let [k] = wo({
		controlled: o,
		default: l,
		name: "FieldControl",
		state: "value"
	}), A = o !== void 0, j = A ? k : void 0, M = Z(() => S.inputRef.current?.value);
	return Qp(S.inputRef, {
		id: D,
		value: j,
		getValue: M
	}), Yu("input", e, {
		ref: [t, O],
		state: T,
		props: [
			{
				id: D,
				disabled: C,
				name: w,
				ref: S.inputRef,
				"aria-labelledby": E,
				autoFocus: u,
				...A ? { value: j } : { defaultValue: l },
				onChange(e) {
					let t = e.currentTarget.value;
					c?.(t, $(dc, e.nativeEvent)), _(t !== v.initialValue), b(t !== "");
				},
				onFocus() {
					y(!0);
				},
				onBlur(e) {
					g(!0), y(!1), x === "onBlur" && S.commit(e.currentTarget.value);
				},
				onKeyDown(e) {
					e.currentTarget.tagName === "INPUT" && e.key === "Enter" && (g(!0), S.commit(e.currentTarget.value));
				}
			},
			S.getInputValidationProps(),
			f
		],
		stateAttributesMapping: Yp
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/input/Input.js
J();
var Rg = /* @__PURE__ */ gt(function(e, t) {
	return /* @__PURE__ */ Y(Lg, {
		ref: t,
		...e
	});
});
J(), at();
var zg = (e) => {
	let { className: t, disabled: n = !1, onChange: r, placeholder: i, value: a } = e;
	return /* @__PURE__ */ Y(Rg, {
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
//#endregion
//#region src/vacuum-scheduler-card-settings.tsx
at();
var Bg = (e) => {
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
		!i || !a || t.has(i) || t.set(i, {
			entity_id: e,
			scheduler_id: i,
			title: typeof n.scheduler_name == "string" ? n.scheduler_name : i,
			vacuum_entity: a
		});
	}
	return [...t.values()].sort((e, t) => e.title.localeCompare(t.title));
}, Vg = (e) => {
	let t = {
		...e,
		type: m
	};
	return (t.title === void 0 || typeof t.title == "string" && t.title.trim().length === 0) && delete t.title, (t.selected_scheduler_id === void 0 || typeof t.selected_scheduler_id == "string" && t.selected_scheduler_id.trim().length === 0) && delete t.selected_scheduler_id, t;
}, Hg = ({ feature: e, onToggle: t }) => {
	let { attributes: n, listeners: r, setActivatorNodeRef: i, setNodeRef: a, transform: o, transition: s } = ro({ id: e.id });
	return /* @__PURE__ */ Y("li", {
		ref: a,
		style: {
			transform: hr.Transform.toString(o),
			transition: s
		},
		className: "ha-vacuum-scheduler-card-editor-feature",
		role: "listitem",
		children: [
			/* @__PURE__ */ Y("button", {
				"aria-label": `Reorder ${v[e.id]}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-card-editor-feature-handle",
				ref: i,
				type: "button",
				...n,
				...r,
				children: /* @__PURE__ */ Y("span", {
					"aria-hidden": "true",
					className: "ha-vacuum-scheduler-card-editor-drag-bars"
				})
			}),
			/* @__PURE__ */ Y("span", {
				className: "ha-vacuum-scheduler-card-editor-feature-title",
				children: v[e.id]
			}),
			/* @__PURE__ */ Y(Ig, {
				ariaLabel: `${v[e.id]} enabled`,
				checked: e.visible,
				className: "ha-vacuum-scheduler-card-editor-feature-switch",
				onChange: (n) => t(e, n)
			})
		]
	});
}, Ug = ({ config: e, hass: t, onConfigChanged: n }) => {
	let r = K(() => b(e), [e]), i = K(() => Bg(t), [t]), a = K(() => {
		let e = [{
			label: "Auto-select",
			value: ""
		}];
		return e.push(...i.map((e) => ({
			label: e.vacuum_entity ? `${e.title} (${e.vacuum_entity})` : e.title,
			value: e.scheduler_id
		}))), r.selected_scheduler_id && !i.some((e) => e.scheduler_id === r.selected_scheduler_id) && e.push({
			label: r.selected_scheduler_id,
			value: r.selected_scheduler_id
		}), e;
	}, [r.selected_scheduler_id, i]), [o, s] = U(r.feature_layout.map((e) => ({ ...e })));
	W(() => {
		s(r.feature_layout.map((e) => ({ ...e })));
	}, [r.feature_layout]);
	let c = jr(Ar(Ni), Ar(Oi, { coordinateGetter: so })), l = q((t) => {
		n(Vg({
			...e,
			...t,
			type: m
		}));
	}, [e, n]), u = q((e) => {
		l({ feature_layout: e.map((e) => ({ ...e })) });
	}, [l]), d = q((e) => {
		e = e.trim(), l({ title: e.length > 0 ? e : void 0 });
	}, [l]), f = q((e) => {
		l({ selected_scheduler_id: e.length > 0 ? e : void 0 });
	}, [l]), p = q((e, t) => {
		s((n) => {
			let r = n.map((n) => n.id === e.id ? {
				...n,
				visible: t
			} : n);
			return u(r), r;
		});
	}, [u]), h = q((e) => {
		let { active: t, over: n } = e;
		!n || t.id === n.id || s((e) => {
			let r = e.findIndex((e) => e.id === t.id), i = e.findIndex((e) => e.id === n.id);
			if (r === -1 || i === -1 || r === i) return e;
			let a = [...e], [o] = a.splice(r, 1);
			return a.splice(i, 0, o), u(a), a;
		});
	}, [u]), g = o.map((e) => e.id);
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-card-editor",
		children: [
			/* @__PURE__ */ Y("label", {
				className: "ha-vacuum-scheduler-card-editor-field",
				children: [/* @__PURE__ */ Y("span", {
					className: "ha-vacuum-scheduler-ui-text-label",
					children: "Title"
				}), /* @__PURE__ */ Y(zg, {
					onChange: d,
					placeholder: "Vacuum Scheduler",
					value: r.title ?? ""
				})]
			}),
			/* @__PURE__ */ Y(Og, {
				className: "ha-vacuum-scheduler-card-editor-field",
				label: "Integration",
				onChange: f,
				options: a,
				value: r.selected_scheduler_id ?? ""
			}),
			/* @__PURE__ */ Y("section", {
				className: "ha-vacuum-scheduler-card-editor-features",
				children: [/* @__PURE__ */ Y("h3", { children: "Features" }), /* @__PURE__ */ Y(ka, {
					sensors: c,
					collisionDetection: zr,
					onDragEnd: h,
					children: /* @__PURE__ */ Y(Ya, {
						items: g,
						strategy: Ga,
						children: /* @__PURE__ */ Y("ul", {
							className: "ha-vacuum-scheduler-card-editor-feature-list",
							role: "list",
							"aria-label": "Card feature layout",
							children: o.map((e) => /* @__PURE__ */ Y(Hg, {
								feature: e,
								onToggle: p
							}, e.id))
						})
					})
				})]
			})
		]
	});
}, Wg = "vacuum-scheduler-card-editor", Gg = class extends HTMLElement {
	constructor(...e) {
		super(...e), this.config = {
			type: m,
			feature_layout: g.map((e) => ({ ...e }))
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
		f(this, ln, "vacuum-scheduler-card"), this.container || (this.container = document.createElement("div"), this.appendChild(this.container), this.root = cn(this.container)), this.render();
	}
	disconnectedCallback() {
		this.root?.unmount(), this.container?.remove(), this.root = void 0, this.container = void 0;
	}
	setConfig(e) {
		this.config = Vg({
			...e,
			feature_layout: b(e).feature_layout,
			type: m
		}), this.render();
	}
	render() {
		this.root && this.root.render(/* @__PURE__ */ Y(Ug, {
			config: this.config,
			hass: this.hassValue,
			onConfigChanged: this.handleConfigChanged
		}));
	}
}, Kg = ({ onOpenSettings: e, onOpenStatus: t, subtitle: n, title: r }) => /* @__PURE__ */ Y("header", {
	className: "ha-vacuum-scheduler-card-header",
	"data-layout-id": "header",
	children: [/* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-card-header-copy",
		children: [/* @__PURE__ */ Y("h2", { children: r }), n ? /* @__PURE__ */ Y("p", { children: n }) : null]
	}), /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-card-header-actions",
		children: [/* @__PURE__ */ Y("button", {
			"aria-label": "Open vacuum status",
			className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
			type: "button",
			onClick: t,
			children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:robot-vacuum" })
		}), /* @__PURE__ */ Y("button", {
			"aria-label": "Open settings",
			className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
			type: "button",
			onClick: e,
			children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:cog-outline" })
		})]
	})]
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/root/useDialogRoot.js
J();
function qg(e) {
	let { store: t, parentContext: n, actionsRef: r, isDrawer: i } = e, a = t.useState("open"), o = t.useState("disablePointerDismissal"), s = t.useState("modal"), c = t.useState("popupElement"), { openMethod: l, triggerProps: u } = bm(a);
	ep(t);
	let { forceUnmount: d } = tp(a, t), f = q(() => {
		t.setOpen(!1, $(Ac));
	}, [t]);
	Pe(r, () => ({
		unmount: d,
		close: f
	}), [d, f]);
	let p = lp({
		popupStore: t,
		onOpenChange: t.setOpen,
		treatPopupAsFloatingElement: !0
	}), [m, h] = U(0), [g, _] = U(0), v = m === 0, y = jp(p), b = Md(p, {
		outsidePressEvent() {
			return t.context.internalBackdropRef.current || t.context.backdropRef.current ? "intentional" : {
				mouse: s === "trap-focus" ? "sloppy" : "intentional",
				touch: "sloppy"
			};
		},
		outsidePress(e) {
			if (!t.context.outsidePressEnabledRef.current || "button" in e && e.button !== 0 || "touches" in e && e.touches.length !== 1) return !1;
			let n = Wc(e);
			if (v && !o) {
				let e = n;
				return s && (t.context.internalBackdropRef.current || t.context.backdropRef.current) ? t.context.internalBackdropRef.current === e || t.context.backdropRef.current === e || Uc(e, c) && !e?.hasAttribute("data-base-ui-portal") : !0;
			}
			return !1;
		},
		escapeKey: v
	});
	Fh(a && s === !0, c);
	let { getReferenceProps: x, getFloatingProps: S, getTriggerProps: C } = bp([y, b]);
	t.useContextCallback("onNestedDialogOpen", (e, t) => {
		h(e), _(t);
	}), t.useContextCallback("onNestedDialogClose", () => {
		h(0), _(0);
	}), W(() => (n?.onNestedDialogOpen && a && n.onNestedDialogOpen(m + 1, g + +!!i), n?.onNestedDialogClose && !a && n.onNestedDialogClose(), () => {
		n?.onNestedDialogClose && a && n.onNestedDialogClose();
	}), [
		i,
		a,
		m,
		g,
		n
	]);
	let w = K(() => x(u), [x, u]), T = K(() => C(u), [C, u]), E = K(() => S(), [S]);
	t.useSyncedValues({
		openMethod: l,
		activeTriggerProps: w,
		inactiveTriggerProps: T,
		popupProps: E,
		floatingRootContext: p,
		nestedOpenDialogCount: m,
		nestedOpenDrawerCount: g
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/root/DialogRootContext.js
J();
var Jg = /* @__PURE__ */ de(void 0);
function Yg(e) {
	let t = Fe(Jg);
	if (e === !1 && t === void 0) throw Error(Mo(27));
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/store/DialogStore.js
J();
var Xg = {
	...op,
	modal: Q((e) => e.modal),
	nested: Q((e) => e.nested),
	nestedOpenDialogCount: Q((e) => e.nestedOpenDialogCount),
	nestedOpenDrawerCount: Q((e) => e.nestedOpenDrawerCount),
	disablePointerDismissal: Q((e) => e.disablePointerDismissal),
	openMethod: Q((e) => e.openMethod),
	descriptionElementId: Q((e) => e.descriptionElementId),
	titleElementId: Q((e) => e.titleElementId),
	viewportElement: Q((e) => e.viewportElement),
	role: Q((e) => e.role)
}, Zg = class e extends rs {
	constructor(e) {
		super(Qg(e), {
			popupRef: /* @__PURE__ */ E(),
			backdropRef: /* @__PURE__ */ E(),
			internalBackdropRef: /* @__PURE__ */ E(),
			outsidePressEnabledRef: { current: !0 },
			triggerElements: new np(),
			onOpenChange: void 0,
			onOpenChangeComplete: void 0
		}, Xg);
	}
	setOpen = (e, t) => {
		if (t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(e, t);
		let n = { open: e }, r = t.trigger?.id ?? null;
		(r || e) && (n.activeTriggerId = r, n.activeTriggerElement = t.trigger ?? null), this.update(n);
	};
	static useStore(t, n) {
		let r = ho(() => new e(n)).current;
		return t ?? r;
	}
};
function Qg(e = {}) {
	return {
		...ip(),
		modal: !0,
		disablePointerDismissal: !1,
		popupElement: null,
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/root/DialogRoot.js
J();
var $g = /* @__PURE__ */ de(!1);
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/alert-dialog/root/AlertDialogRoot.js
J();
function e_(e) {
	let { children: t, open: n, defaultOpen: r = !1, onOpenChange: i, onOpenChangeComplete: a, actionsRef: o, handle: s, triggerId: c, defaultTriggerId: l = null } = e, u = Yg(!0), d = !!u, f = Zg.useStore(s?.store, {
		open: r,
		openProp: n,
		activeTriggerId: l,
		triggerIdProp: c,
		modal: !0,
		disablePointerDismissal: !0,
		nested: d,
		role: "alertdialog"
	});
	f.useControlledProp("openProp", n), f.useControlledProp("triggerIdProp", c), f.useSyncedValue("nested", d), f.useContextCallback("onOpenChange", i), f.useContextCallback("onOpenChangeComplete", a);
	let p = f.useState("payload");
	qg({
		store: f,
		actionsRef: o,
		parentContext: u?.store.context,
		isDrawer: !1,
		onOpenChange: i,
		triggerIdProp: c
	});
	let m = K(() => ({ store: f }), [f]);
	return /* @__PURE__ */ Y($g.Provider, {
		value: !1,
		children: /* @__PURE__ */ Y(Jg.Provider, {
			value: m,
			children: typeof t == "function" ? t({ payload: p }) : t
		})
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/backdrop/DialogBackdrop.js
J();
var t_ = {
	...Bm,
	...Yf
}, n_ = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, { store: s } = Yg(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted");
	return Yu("div", e, {
		state: {
			open: c,
			transitionStatus: s.useState("transitionStatus")
		},
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: t_,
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
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/close/DialogClose.js
J();
var r_ = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, { store: c } = Yg(), l = c.useState("open");
	function u(e) {
		l && c.setOpen(!1, $(_c, e.nativeEvent));
	}
	let { getButtonProps: d, buttonRef: f } = Gm({
		disabled: i,
		native: a
	});
	return Yu("button", e, {
		state: { disabled: i },
		ref: [t, f],
		props: [
			{ onClick: u },
			s,
			d
		]
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/description/DialogDescription.js
J();
var i_ = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, { store: s } = Yg(), c = $p(a);
	return s.useSyncedValueWithCleanup("descriptionElementId", c), Yu("p", e, {
		ref: t,
		props: [{ id: c }, o]
	});
}), a_ = /* @__PURE__ */ function(e) {
	return e.nestedDialogs = "--nested-dialogs", e;
}({}), o_ = function(e) {
	return e[e.open = jm.open] = "open", e[e.closed = jm.closed] = "closed", e[e.startingStyle = jm.startingStyle] = "startingStyle", e[e.endingStyle = jm.endingStyle] = "endingStyle", e.nested = "data-nested", e.nestedDialogOpen = "data-nested-dialog-open", e;
}({});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/portal/DialogPortalContext.js
J();
var s_ = /* @__PURE__ */ de(void 0);
function c_() {
	let e = Fe(s_);
	if (e === void 0) throw Error(Mo(26));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/popup/DialogPopup.js
J();
var l_ = {
	...Bm,
	...Yf,
	nestedDialogOpen(e) {
		return e ? { [o_.nestedDialogOpen]: "" } : null;
	}
}, u_ = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, finalFocus: r, initialFocus: i, render: a, style: o, ...s } = e, { store: c } = Yg(), l = c.useState("descriptionElementId"), u = c.useState("disablePointerDismissal"), d = c.useState("floatingRootContext"), f = c.useState("popupProps"), p = c.useState("modal"), m = c.useState("mounted"), h = c.useState("nested"), g = c.useState("nestedOpenDialogCount"), _ = c.useState("open"), v = c.useState("openMethod"), y = c.useState("titleElementId"), b = c.useState("transitionStatus"), x = c.useState("role");
	c_(), Zf({
		open: _,
		ref: c.context.popupRef,
		onComplete() {
			_ && c.context.onOpenChangeComplete?.(!0);
		}
	});
	function S(e) {
		return e === "touch" ? c.context.popupRef.current : !0;
	}
	let C = i === void 0 ? S : i, w = Yu("div", e, {
		state: {
			open: _,
			nested: h,
			transitionStatus: b,
			nestedDialogOpen: g > 0
		},
		props: [
			f,
			{
				"aria-labelledby": y ?? void 0,
				"aria-describedby": l ?? void 0,
				role: x,
				tabIndex: -1,
				hidden: !m,
				onKeyDown(e) {
					tg.has(e.key) && e.stopPropagation();
				},
				style: { [a_.nestedDialogs]: g }
			},
			s
		],
		ref: [
			t,
			c.context.popupRef,
			c.useStateSetter("popupElement")
		],
		stateAttributesMapping: l_
	});
	return /* @__PURE__ */ Y(wd, {
		context: d,
		openInteractionType: v,
		disabled: !m,
		closeOnFocusOut: !u,
		initialFocus: C,
		returnFocus: r,
		modal: p !== !1,
		restoreFocus: "popup",
		children: w
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/portal/DialogPortal.js
J();
var d_ = /* @__PURE__ */ gt(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, { store: i } = Yg(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return a || n ? /* @__PURE__ */ Y(s_.Provider, {
		value: n,
		children: /* @__PURE__ */ Y(ld, {
			ref: t,
			...r,
			children: [a && o === !0 && /* @__PURE__ */ Y(Sh, {
				ref: i.context.internalBackdropRef,
				inert: nh(!s)
			}), e.children]
		})
	}) : null;
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/title/DialogTitle.js
J();
var f_ = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, { store: s } = Yg(), c = $p(a);
	return s.useSyncedValueWithCleanup("titleElementId", c), Yu("h2", e, {
		ref: t,
		props: [{ id: c }, o]
	});
}), p_ = function(e) {
	return e[e.open = jm.open] = "open", e[e.closed = jm.closed] = "closed", e[e.startingStyle = jm.startingStyle] = "startingStyle", e[e.endingStyle = jm.endingStyle] = "endingStyle", e.nested = "data-nested", e.nestedDialogOpen = "data-nested-dialog-open", e;
}({});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/dialog/viewport/DialogViewport.js
J();
var m_ = {
	...Bm,
	...Yf,
	nested(e) {
		return e ? { [p_.nested]: "" } : null;
	},
	nestedDialogOpen(e) {
		return e ? { [p_.nestedDialogOpen]: "" } : null;
	}
}, h_ = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, render: r, children: i, style: a, ...o } = e, s = c_(), { store: c } = Yg(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted");
	return Yu("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, c.useStateSetter("viewportElement")],
		stateAttributesMapping: m_,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: i
		}, o]
	});
}), g_ = ({ busy: e = !1, confirmLabel: t, container: n, description: r, onConfirm: i, onOpenChange: a, open: o, title: s }) => /* @__PURE__ */ Y(e_, {
	open: o,
	onOpenChange: (t) => {
		e || a(t);
	},
	children: /* @__PURE__ */ Y(d_, {
		container: n,
		children: [/* @__PURE__ */ Y(n_, { className: "ha-vacuum-scheduler-confirmation-backdrop" }), /* @__PURE__ */ Y(h_, {
			className: "ha-vacuum-scheduler-confirmation-viewport",
			children: /* @__PURE__ */ Y(u_, {
				className: "ha-vacuum-scheduler-confirmation-dialog",
				children: [
					/* @__PURE__ */ Y("ha-icon", { icon: "mdi:alert-outline" }),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-confirmation-copy",
						children: [/* @__PURE__ */ Y(f_, {
							className: "ha-vacuum-scheduler-confirmation-title",
							children: s
						}), /* @__PURE__ */ Y(i_, {
							className: "ha-vacuum-scheduler-confirmation-description",
							children: r
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-confirmation-actions",
						children: [/* @__PURE__ */ Y(r_, {
							autoFocus: !0,
							className: "ha-vacuum-scheduler-action-button",
							disabled: e,
							children: "Keep cleaning"
						}), /* @__PURE__ */ Y("button", {
							className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-confirm-action",
							disabled: e,
							type: "button",
							onClick: () => void i(),
							children: t
						})]
					})
				]
			})
		})]
	})
}), __ = ({ active: e, message: t, onDismiss: n, onResume: r, onSendHome: i, title: a }) => /* @__PURE__ */ Y("div", {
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
				children: "Dismiss"
			}),
			e && i ? /* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-action-button",
				type: "button",
				onClick: i,
				children: "Send home"
			}) : null,
			e && r ? /* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
				type: "button",
				onClick: r,
				children: "Resume"
			}) : null
		]
	})]
}), v_ = ({ actions: e, onBack: t, subtitle: n, title: r }) => /* @__PURE__ */ Y("div", {
	className: "ha-vacuum-scheduler-view-head",
	children: [
		/* @__PURE__ */ Y("button", {
			"aria-label": "Back",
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
});
//#endregion
//#region src/cleaning-plan.ts
function y_(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.flatMap((e) => {
		let t = n.get(e);
		return t ? (n.delete(e), [t]) : [];
	}), ...e.filter((e) => n.has(e.id))];
}
//#endregion
//#region src/sections/ActiveRunSection.tsx
var b_ = ({ busy: e, current: t, onMarkDone: n, onRemove: r, onSkip: i, passNumber: a, step: o }) => {
	let s = o.status === "pending" && !e, { attributes: c, isDragging: l, listeners: u, setActivatorNodeRef: d, setNodeRef: f, transform: p, transition: m } = ro({
		disabled: !s,
		id: o.step_id
	}), h = o.kind === "mop" ? `${o.room_name} mop pass ${a}` : `${o.room_name} vacuum`, g = t ? "running" : o.status;
	return /* @__PURE__ */ Y("div", {
		ref: f,
		"aria-label": `${h}, ${jn(g)}`,
		className: `ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queue-step${s ? " ha-vacuum-scheduler-queue-step-editable" : ""}${t ? " ha-vacuum-scheduler-running" : ""}`,
		"data-dragging": l ? "true" : void 0,
		role: "listitem",
		style: {
			transform: hr.Transform.toString(p),
			transition: m
		},
		children: [
			s ? /* @__PURE__ */ Y("button", {
				ref: d,
				"aria-label": `Reorder ${h}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
				type: "button",
				...c,
				...u,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}) : null,
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-main",
				children: [/* @__PURE__ */ Y("ha-icon", {
					className: "ha-vacuum-scheduler-timeline-icon",
					icon: Mn(g)
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-timeline-copy",
					children: [/* @__PURE__ */ Y("strong", { children: o.room_name }), /* @__PURE__ */ Y("span", { children: An(o, a) })]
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
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:skip-next" }), "Skip"]
					}), /* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: e,
						type: "button",
						onClick: n,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:check" }), "Mark done"]
					})]
				}) : s ? /* @__PURE__ */ Y("button", {
					"aria-label": `Remove ${h} from queue`,
					className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
					type: "button",
					onClick: r,
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:close" })
				}) : /* @__PURE__ */ Y("span", {
					className: `ha-vacuum-scheduler-timeline-badge ha-vacuum-scheduler-status-${g}`,
					children: jn(g)
				})
			})
		]
	});
}, x_ = ({ onAddRooms: e, onCancel: t, onCleanCustom: n, onCleanDue: r }) => {
	let { actions: i } = Hn(), a = Un((e) => e.schedulerState), o = Un((e) => e.loading), s = a?.active_run ?? null, c = jr(Ar(Ni, { activationConstraint: { distance: 6 } }), Ar(Oi, { coordinateGetter: so })), l = s?.steps ?? [], u = l.filter((e) => e.status === "pending").map((e) => e.step_id), d = l.filter((e) => e.status === "done").length, f = new Set(a?.due_room_ids ?? []), p = y_(a?.rooms ?? [], a?.room_order ?? []).filter((e) => e.due || f.has(e.id)), m = a?.vacuum_status?.state, h = s?.status === "home_requested" && (m === "paused" || m === "error" || m === "errored"), g = s?.status === "pause_requested" || s?.status === "resume_requested" || s?.status === "home_requested" && !h || s?.status === "cancel_requested", _ = s?.status === "waiting_for_charge", v = !_ && (h || s?.status === "paused" || s?.status === "paused_at_home" || m === "paused" || m === "error" || m === "errored"), y = s?.status === "home_requested" && !h, b = y || s?.status === "paused_at_home" || _ && (m === "docked" || m === "charging"), x = s?.status === "pause_requested" ? "Pausing" : s?.status === "resume_requested" ? "Resuming" : y ? "Returning" : s?.status === "cancel_requested" ? "Cancelling" : v ? "Resume" : "Pause", S = s?.status === "pause_requested" ? "mdi:pause-circle-outline" : s?.status === "resume_requested" ? "mdi:play-circle-outline" : y ? "mdi:home-clock" : s?.status === "cancel_requested" ? "mdi:stop-circle-outline" : v ? "mdi:play" : "mdi:pause";
	return s ? /* @__PURE__ */ Y("section", {
		"data-layout-id": "current-run",
		children: [
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-section-head ha-vacuum-scheduler-active-queue-head",
				children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("h3", { children: "Queue" }), /* @__PURE__ */ Y("p", { children: [
					d,
					"/",
					l.length,
					" steps done"
				] })] }), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-section-head-actions",
					children: /* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
						disabled: o || g,
						type: "button",
						onClick: e,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:playlist-plus" }), "Add rooms"]
					})
				})]
			}),
			/* @__PURE__ */ Y(ka, {
				collisionDetection: zr,
				sensors: c,
				onDragEnd: (e) => {
					if (g || !e.over || e.active.id === e.over.id) return;
					let t = u.findIndex((t) => t === e.active.id), n = u.findIndex((t) => t === e.over?.id);
					t !== -1 && n !== -1 && i.reorderPendingSteps(Ra(u, t, n));
				},
				children: /* @__PURE__ */ Y(Ya, {
					items: u,
					strategy: Ga,
					children: /* @__PURE__ */ Y("div", {
						"aria-label": "Active cleaning queue",
						className: "ha-vacuum-scheduler-timeline-list",
						role: "list",
						children: l.map((e, t) => /* @__PURE__ */ Y(b_, {
							busy: o || g,
							current: e.step_id === s.current_step_id,
							passNumber: e.kind === "mop" ? kn(l, t, e.room_id) : 0,
							step: e,
							onMarkDone: () => void i.markCurrentStepDone(e.step_id),
							onRemove: () => void i.removePendingStep(e.step_id),
							onSkip: () => void i.skipCurrentStep(e.step_id)
						}, e.step_id))
					})
				})
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions ha-vacuum-scheduler-run-actions",
				children: [
					/* @__PURE__ */ Y("button", {
						"aria-haspopup": "dialog",
						className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-danger-action",
						disabled: o || g,
						type: "button",
						onClick: t,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:stop-circle-outline" }), "Cancel"]
					}),
					/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: o || g || b,
						type: "button",
						onClick: () => void i.sendVacuumHome(),
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-map-marker" }), h ? "Retry home" : "Home"]
					}),
					/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: o || g,
						type: "button",
						onClick: () => void (v ? i.resumeActiveRun() : i.pauseActiveRun()),
						children: [/* @__PURE__ */ Y("ha-icon", { icon: S }), x]
					})
				]
			})
		]
	}) : /* @__PURE__ */ Y("section", {
		"data-layout-id": "current-run",
		children: [
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-section-head",
				children: /* @__PURE__ */ Y("h3", { children: "Queued" })
			}),
			p.length > 0 ? /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-list",
				children: p.map((e) => {
					let t = (e.cleaning_mode === "mop" ? 0 : 1) + (e.cleaning_mode === "vacuum" ? 0 : e.mop_passes);
					return /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queued",
						children: [/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-timeline-main",
							children: [/* @__PURE__ */ Y("ha-icon", {
								className: "ha-vacuum-scheduler-timeline-icon",
								icon: "mdi:clock-outline"
							}), /* @__PURE__ */ Y("div", {
								className: "ha-vacuum-scheduler-timeline-copy",
								children: [/* @__PURE__ */ Y("strong", { children: e.name }), /* @__PURE__ */ Y("span", { children: [
									"Due ",
									On(e.next_clean),
									" · ",
									t,
									" step",
									t === 1 ? "" : "s"
								] })]
							})]
						}), /* @__PURE__ */ Y("button", {
							className: "ha-vacuum-scheduler-action-button",
							disabled: o,
							type: "button",
							onClick: () => void i.markRoomClean(e),
							children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:check" }), "Mark clean"]
						})]
					}, e.id);
				})
			}) : /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-clean-state",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:check-decagram" }), /* @__PURE__ */ Y("strong", { children: "Everything is clean" })]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions",
				children: [/* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: o,
					type: "button",
					onClick: n,
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" }), "Custom clean"]
				}), /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					disabled: o || p.length === 0,
					type: "button",
					onClick: r,
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:robot-vacuum" }), "Clean due rooms"]
				})]
			})
		]
	});
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/toggle-group/ToggleGroupContext.js
J();
var S_ = /* @__PURE__ */ de(void 0);
function C_(e = !0) {
	let t = Fe(S_);
	if (t === void 0 && !e) throw Error(Mo(7));
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/item/useCompositeItem.js
J();
function w_(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = Um(), { ref: i, index: a } = Sg(e), o = n === a, s = G(null), c = go(i, s);
	return {
		compositeProps: K(() => ({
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
		}), [
			o,
			r,
			a,
			t
		]),
		compositeRef: c,
		index: a
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/item/CompositeItem.js
function T_(e) {
	let { render: t, className: n, style: r, state: i = ns, props: a = ts, refs: o = ts, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = w_({ metadata: s });
	return Yu(l, e, {
		state: i,
		ref: [...o, f],
		props: [
			d,
			...a,
			u
		],
		stateAttributesMapping: c
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/toggle/Toggle.js
J();
var E_ = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, defaultPressed: r = !1, disabled: i = !1, form: a, onPressedChange: o, pressed: s, render: c, type: l, value: u, nativeButton: d = !0, style: f, ...p } = e, m = $p(u || void 0), h = C_(), g = h?.value ?? [], _ = h ? void 0 : r, v = (i || h?.disabled) ?? !1, [y, b] = wo({
		controlled: h ? m !== void 0 && g.indexOf(m) > -1 : s,
		default: _,
		name: "Toggle",
		state: "pressed"
	}), x = Z((e, t) => {
		m && h?.setGroupValue?.(m, e, t), o?.(e, t);
	}), { getButtonProps: S, buttonRef: C } = Gm({
		disabled: v,
		native: d
	}), w = {
		disabled: v,
		pressed: y
	}, T = [C, t], E = [
		{
			"aria-pressed": y,
			onClick(e) {
				let t = !y, n = $(dc, e.nativeEvent);
				x(t, n), !n.isCanceled && b(t);
			}
		},
		p,
		S
	], D = Yu("button", e, {
		enabled: !h,
		state: w,
		ref: T,
		props: E
	});
	return h ? /* @__PURE__ */ Y(T_, {
		tag: "button",
		render: c,
		className: n,
		style: f,
		state: w,
		refs: T,
		props: E
	}) : D;
});
//#endregion
//#region node_modules/.pnpm/@base-ui+utils@0.2.8_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact@10.29.1__@types+react@19.2.14/node_modules/@base-ui/utils/esm/isElementDisabled.js
function D_(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/root/useCompositeRoot.js
J();
var O_ = [];
function k_(e) {
	let { itemSizes: t, cols: n = 1, loopFocus: r = !0, onLoop: i, dense: a = !1, orientation: o = "both", direction: s, highlightedIndex: c, onHighlightedIndexChange: l, rootRef: u, enableHomeAndEndKeys: d = !1, stopEventPropagation: f = !1, disabledIndices: p, modifierKeys: m = O_ } = e, [h, g] = U(0), _ = n > 1, v = G(null), y = go(v, u), b = G([]), x = G(!1), S = c ?? h, C = Z((e, t = !1) => {
		if ((l ?? g)(e), t) {
			let t = b.current[e];
			ag(v.current, t, s, o);
		}
	}), w = Z((e) => {
		if (e.size === 0 || x.current) return;
		x.current = !0;
		let t = Array.from(e.keys()), n = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, r = n ? t.indexOf(n) : -1;
		r !== -1 && C(r), ag(v.current, n, s, o);
	}), T = Z((e, t, n) => i ? i?.(e, t, n, b) : n), E = K(() => ({
		"aria-orientation": o === "both" ? void 0 : o,
		ref: y,
		onFocus(e) {
			let t = v.current, n = Wc(e.nativeEvent);
			!t || n == null || !ig(n) || n.setSelectionRange(0, n.value.length ?? 0);
		},
		onKeyDown(e) {
			let c = d ? eg : $h;
			if (!c.has(e.key) || A_(e, m) || !v.current) return;
			let l = s === "rtl", u = l ? Kh : qh, h = {
				horizontal: u,
				vertical: Gh,
				both: u
			}[o], g = l ? qh : Kh, y = {
				horizontal: g,
				vertical: Wh,
				both: g
			}[o], x = Wc(e.nativeEvent);
			if (x != null && ig(x) && !D_(x)) {
				let t = x.selectionStart, n = x.selectionEnd, r = x.value ?? "";
				if (t == null || e.shiftKey || t !== n || e.key !== y && t < r.length || e.key !== h && t > 0) return;
			}
			let w = S, E = kl(b, p), D = Al(b, p);
			if (_) {
				let i = t || Array.from({ length: b.current.length }, () => ({
					width: 1,
					height: 1
				})), s = Nl(i, n, a), c = s.findIndex((e) => e != null && !Il(b.current, e, p)), u = s.reduce((e, t, n) => t != null && !Il(b.current, t, p) ? n : e, -1);
				w = s[Ml(s.map((e) => e == null ? null : b.current[e]), {
					event: e,
					orientation: o,
					loopFocus: r,
					onLoop: T,
					cols: n,
					disabledIndices: Fl([...p || b.current.map((e, t) => Il(b.current, t) ? t : void 0), void 0], s),
					minIndex: c,
					maxIndex: u,
					prevIndex: Pl(S > D ? E : S, i, s, n, e.key === "ArrowDown" ? "bl" : e.key === "ArrowRight" ? "tr" : "tl"),
					rtl: l
				})];
			}
			let O = {
				horizontal: [u],
				vertical: [Gh],
				both: [u, Gh]
			}[o], k = {
				horizontal: [g],
				vertical: [Wh],
				both: [g, Wh]
			}[o], A = _ ? c : {
				horizontal: d ? Xh : Yh,
				vertical: d ? Qh : Zh,
				both: c
			}[o];
			d && (e.key === "Home" ? w = E : e.key === "End" && (w = D)), w === S && (O.includes(e.key) || k.includes(e.key)) && (r && w === D && O.includes(e.key) ? (w = E, i && (w = i(e, S, w, b))) : r && w === E && k.includes(e.key) ? (w = D, i && (w = i(e, S, w, b))) : w = jl(b.current, {
				startingIndex: w,
				decrement: k.includes(e.key),
				disabledIndices: p
			})), w !== S && !Ol(b.current, w) && (f && e.stopPropagation(), A.has(e.key) && e.preventDefault(), C(w, !0), queueMicrotask(() => {
				b.current[w]?.focus();
			}));
		}
	}), [
		n,
		a,
		s,
		p,
		b,
		d,
		S,
		_,
		t,
		r,
		i,
		T,
		y,
		m,
		C,
		o,
		f
	]);
	return K(() => ({
		props: E,
		highlightedIndex: S,
		onHighlightedIndexChange: C,
		elementsRef: b,
		disabledIndices: p,
		onMapChange: w,
		relayKeyboardEvent: E.onKeyDown
	}), [
		E,
		S,
		C,
		b,
		p,
		w
	]);
}
function A_(e, t) {
	for (let n of ng.values()) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/composite/root/CompositeRoot.js
J();
function j_(e) {
	let { render: t, className: n, style: r, refs: i = ts, props: a = ts, state: o = ns, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, dense: d, itemSizes: f, loopFocus: p, onLoop: m, cols: h, enableHomeAndEndKeys: g, onMapChange: _, stopEventPropagation: v = !0, rootRef: y, disabledIndices: b, modifierKeys: x, highlightItemOnHover: S = !1, tag: C = "div", ...w } = e, { props: T, highlightedIndex: E, onHighlightedIndexChange: D, elementsRef: O, onMapChange: k, relayKeyboardEvent: A } = k_({
		itemSizes: f,
		cols: h,
		loopFocus: p,
		onLoop: m,
		dense: d,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: y,
		stopEventPropagation: v,
		enableHomeAndEndKeys: g,
		direction: uh(),
		disabledIndices: b,
		modifierKeys: x
	}), j = Yu(C, e, {
		state: o,
		ref: i,
		props: [
			T,
			...a,
			w
		],
		stateAttributesMapping: s
	}), M = K(() => ({
		highlightedIndex: E,
		onHighlightedIndexChange: D,
		highlightItemOnHover: S,
		relayKeyboardEvent: A
	}), [
		E,
		D,
		S,
		A
	]);
	return /* @__PURE__ */ Y(Hm.Provider, {
		value: M,
		children: /* @__PURE__ */ Y(ah, {
			elementsRef: O,
			onMapChange: (e) => {
				_?.(e), k(e);
			},
			children: j
		})
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/toggle-group/ToggleGroupDataAttributes.js
var M_ = /* @__PURE__ */ function(e) {
	return e.disabled = "data-disabled", e.orientation = "data-orientation", e.multiple = "data-multiple", e;
}({});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/toggle-group/ToggleGroup.js
J();
var N_ = { multiple(e) {
	return e ? { [M_.multiple]: "" } : null;
} }, P_ = /* @__PURE__ */ gt(function(e, t) {
	let { defaultValue: n, disabled: r = !1, loopFocus: i = !0, onValueChange: a, orientation: o = "horizontal", multiple: s = !1, value: c, className: l, render: u, style: d, ...f } = e, p = Uh(!0), m = K(() => {
		if (c === void 0) return n ?? [];
	}, [c, n]), h = K(() => c !== void 0 || n !== void 0, [c, n]), g = (p?.disabled ?? !1) || r, [_, v] = wo({
		controlled: c,
		default: m,
		name: "ToggleGroup",
		state: "value"
	}), y = Z((e, t, n) => {
		let r;
		if (s ? (r = _.slice(), t ? r.push(e) : r.splice(_.indexOf(e), 1)) : r = t ? [e] : [], Array.isArray(r)) {
			if (a?.(r, n), n.isCanceled) return;
			v(r);
		}
	}), b = {
		disabled: g,
		multiple: s,
		orientation: o
	}, x = K(() => ({
		disabled: g,
		orientation: o,
		setGroupValue: y,
		value: _,
		isValueInitialized: h
	}), [
		g,
		o,
		y,
		_,
		h
	]), S = { role: "group" }, C = Yu("div", e, {
		enabled: !!p,
		state: b,
		ref: t,
		props: [S, f],
		stateAttributesMapping: N_
	});
	return /* @__PURE__ */ Y(S_.Provider, {
		value: x,
		children: p ? C : /* @__PURE__ */ Y(j_, {
			render: u,
			className: l,
			style: d,
			state: b,
			refs: [t],
			props: [S, f],
			stateAttributesMapping: N_,
			loopFocus: i,
			enableHomeAndEndKeys: !0,
			orientation: o
		})
	});
});
J(), at();
var F_ = (e) => {
	let { ariaLabel: t, className: n, disabled: r = !1, multiple: i = !1, onChange: a, options: o, value: s } = e, c = Array.isArray(s) ? s : [s];
	return /* @__PURE__ */ Y(P_, {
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
		children: o.map((e) => /* @__PURE__ */ Y(E_, {
			title: e.title,
			value: e.value,
			children: e.content
		}, e.value))
	});
}, I_ = ({ onRemove: e, position: t, room: n }) => {
	let { attributes: r, listeners: i, setActivatorNodeRef: a, setNodeRef: o, transform: s, transition: c } = ro({ id: n.id }), l = n.cleaning_mode === "vacuum" ? `Vacuum ×${n.repeats}` : n.cleaning_mode === "mop" ? `${n.mop_passes} mop pass${n.mop_passes === 1 ? "" : "es"}` : `Vacuum + ${n.mop_passes} mop pass${n.mop_passes === 1 ? "" : "es"}`;
	return /* @__PURE__ */ Y("div", {
		ref: o,
		"aria-label": `${n.name}, cleaning position ${t}`,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-selected-room-row",
		role: "listitem",
		style: {
			transform: hr.Transform.toString(s),
			transition: c
		},
		children: [
			/* @__PURE__ */ Y("button", {
				ref: a,
				"aria-label": `Reorder ${n.name}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
				type: "button",
				...r,
				...i,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-copy",
				children: [/* @__PURE__ */ Y("strong", { children: n.name }), /* @__PURE__ */ Y("span", { children: l })]
			}),
			/* @__PURE__ */ Y("button", {
				"aria-label": `Remove ${n.name} from cleaning order`,
				className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
				type: "button",
				onClick: e,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:close" })
			})
		]
	});
}, L_ = ({ busy: e, excludedRoomIds: t = [], notice: n, onBack: r, onReview: i, onSelectedRoomIdsChange: a, rooms: o, selectedRoomIds: s, title: c }) => {
	let l = jr(Ar(Ni, { activationConstraint: { distance: 6 } }), Ar(Oi, { coordinateGetter: so })), u = new Map(o.map((e) => [e.id, e])), d = s.flatMap((e) => {
		let t = u.get(e);
		return t ? [t] : [];
	}), f = o.filter((e) => !s.includes(e.id) && !t.includes(e.id));
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(v_, {
				actions: f.length > 0 ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: e,
					type: "button",
					onClick: () => a([...s, ...f.map((e) => e.id)]),
					children: "Add all"
				}) : d.length > 0 ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: e,
					type: "button",
					onClick: () => a([]),
					children: "Clear"
				}) : void 0,
				onBack: r,
				title: c
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [
					n,
					d.length > 0 ? /* @__PURE__ */ Y("section", {
						className: "ha-vacuum-scheduler-picker-section",
						children: [/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-section-head",
							children: /* @__PURE__ */ Y("h3", { children: "Cleaning order" })
						}), /* @__PURE__ */ Y(ka, {
							collisionDetection: zr,
							sensors: l,
							onDragEnd: (e) => {
								if (!e.over || e.active.id === e.over.id) return;
								let t = s.findIndex((t) => t === e.active.id), n = s.findIndex((t) => t === e.over?.id);
								t !== -1 && n !== -1 && a(Ra([...s], t, n));
							},
							children: /* @__PURE__ */ Y(Ya, {
								items: [...s],
								strategy: Ga,
								children: /* @__PURE__ */ Y("div", {
									"aria-label": "Selected rooms in cleaning order",
									className: "ha-vacuum-scheduler-timeline-list",
									role: "list",
									children: d.map((e, t) => /* @__PURE__ */ Y(I_, {
										position: t + 1,
										room: e,
										onRemove: () => a(s.filter((t) => t !== e.id))
									}, e.id))
								})
							})
						})]
					}) : null,
					f.length > 0 ? /* @__PURE__ */ Y("section", {
						className: "ha-vacuum-scheduler-picker-section",
						children: [/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-section-head",
							children: /* @__PURE__ */ Y("h3", { children: "Available rooms" })
						}), /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-timeline-list",
							children: f.map((e) => /* @__PURE__ */ Y("div", {
								className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-available-room-row",
								children: [/* @__PURE__ */ Y("div", {
									className: "ha-vacuum-scheduler-timeline-main",
									children: [/* @__PURE__ */ Y("ha-icon", {
										className: "ha-vacuum-scheduler-timeline-icon",
										icon: "mdi:floor-plan"
									}), /* @__PURE__ */ Y("div", {
										className: "ha-vacuum-scheduler-timeline-copy",
										children: [/* @__PURE__ */ Y("strong", { children: e.name }), /* @__PURE__ */ Y("span", { children: e.enabled ? "Automated" : "Automation off" })]
									})]
								}), /* @__PURE__ */ Y("button", {
									className: "ha-vacuum-scheduler-action-button",
									type: "button",
									onClick: () => a([...s, e.id]),
									children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" }), "Add"]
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
					children: "Review plan"
				})
			})
		]
	});
}, R_ = ({ canAddMopPass: e, entry: t, onAddMopPass: n, onEdit: r, onRemove: i, passNumber: a, roomName: o }) => {
	let { attributes: s, isDragging: c, listeners: l, setActivatorNodeRef: u, setNodeRef: d, transform: f, transition: p } = ro({ id: t.draftId }), m = t.step.kind === "mop" ? `${o} mop pass ${a}` : `${o} vacuum`;
	return /* @__PURE__ */ Y("div", {
		ref: d,
		"aria-label": m,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-plan-step",
		"data-dragging": c ? "true" : void 0,
		role: "listitem",
		style: {
			transform: hr.Transform.toString(f),
			transition: p
		},
		children: [
			/* @__PURE__ */ Y("button", {
				ref: u,
				"aria-label": `Reorder ${m}`,
				className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
				type: "button",
				...s,
				...l,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-main",
				children: [/* @__PURE__ */ Y("ha-icon", {
					className: "ha-vacuum-scheduler-timeline-icon",
					icon: t.step.kind === "vacuum" ? "mdi:robot-vacuum" : "mdi:water"
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-timeline-copy",
					children: [/* @__PURE__ */ Y("strong", { children: o }), /* @__PURE__ */ Y("span", { children: An(t.step, a) })]
				})]
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-timeline-side",
				children: [
					e ? /* @__PURE__ */ Y("button", {
						"aria-label": t.step.kind === "vacuum" ? `Add ${o} mop pass` : `Add another ${o} mop pass`,
						className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
						type: "button",
						onClick: n,
						children: /* @__PURE__ */ Y("ha-icon", { icon: t.step.kind === "vacuum" ? "mdi:water" : "mdi:plus" })
					}) : null,
					/* @__PURE__ */ Y("button", {
						"aria-label": `Edit ${m}`,
						className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
						type: "button",
						onClick: r,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:tune" })
					}),
					/* @__PURE__ */ Y("button", {
						"aria-label": `Remove ${m}`,
						className: "ha-vacuum-scheduler-icon-button ha-vacuum-scheduler-touch-button",
						type: "button",
						onClick: i,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:close" })
					})
				]
			})
		]
	});
}, z_ = ({ busy: e, entries: t, notice: n, onAddMopPass: r, onAddRooms: i, onBack: a, onEdit: o, onRemove: s, onReorder: c, onSubmit: l, rooms: u, submitLabel: d, title: f }) => {
	let p = jr(Ar(Ni, { activationConstraint: { distance: 6 } }), Ar(Oi, { coordinateGetter: so })), m = new Map(u.map((e) => [e.id, e.name])), h = t.map((e) => e.step);
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(v_, {
				onBack: a,
				title: f
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [n, t.length === 0 ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-empty",
					children: "Plan is empty. Add a room to continue."
				}) : /* @__PURE__ */ Y(ka, {
					collisionDetection: zr,
					sensors: p,
					onDragEnd: (e) => {
						if (!e.over || e.active.id === e.over.id) return;
						let n = t.map((e) => e.draftId), r = n.findIndex((t) => t === e.active.id), i = n.findIndex((t) => t === e.over?.id);
						r !== -1 && i !== -1 && c(Ra(n, r, i));
					},
					children: /* @__PURE__ */ Y(Ya, {
						items: t.map((e) => e.draftId),
						strategy: Ga,
						children: /* @__PURE__ */ Y("div", {
							"aria-label": "Cleaning steps",
							className: "ha-vacuum-scheduler-timeline-list",
							role: "list",
							children: t.map((e, n) => {
								let i = t.filter((t) => t.step.kind === "mop" && t.step.room_id === e.step.room_id).length;
								return /* @__PURE__ */ Y(R_, {
									canAddMopPass: i < 2 && (e.step.kind === "mop" || i === 0),
									entry: e,
									passNumber: e.step.kind === "mop" ? kn(h, n, e.step.room_id) : 0,
									roomName: m.get(e.step.room_id) ?? e.step.room_id,
									onAddMopPass: () => r(e.draftId),
									onEdit: () => o(e),
									onRemove: () => s(e.draftId)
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
					onClick: i,
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" }), "Add rooms"]
				}), /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
					disabled: e || t.length === 0,
					type: "button",
					onClick: l,
					children: d
				})]
			})
		]
	});
}, B_ = ({ draft: e, notice: t, onApply: n, onBack: r, onChange: i, roomName: a }) => /* @__PURE__ */ Y("div", {
	className: "ha-vacuum-scheduler-view-frame",
	children: [
		/* @__PURE__ */ Y(v_, {
			onBack: r,
			title: `${a} · ${e.kind === "vacuum" ? "Vacuum" : "Mop pass"}`
		}),
		/* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-view-scroll",
			children: [t, /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-plan-editor",
				children: e.kind === "vacuum" ? /* @__PURE__ */ Y(D, { children: [/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-field",
					children: [/* @__PURE__ */ Y("span", {
						className: "ha-vacuum-scheduler-control-label",
						children: "Repeat"
					}), /* @__PURE__ */ Y(F_, {
						ariaLabel: "Vacuum repeat count",
						className: "ha-vacuum-scheduler-touch-segments",
						options: yn.map((e) => ({
							content: e,
							value: String(e)
						})),
						value: String(e.iterations),
						onChange: (t) => {
							Array.isArray(t) || i({
								...e,
								iterations: Number(t)
							});
						}
					})]
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-field",
					children: [/* @__PURE__ */ Y("span", {
						className: "ha-vacuum-scheduler-control-label",
						children: "Suction"
					}), /* @__PURE__ */ Y(F_, {
						ariaLabel: "Vacuum suction",
						className: "ha-vacuum-scheduler-touch-segments",
						options: bn.map((e) => ({
							content: e.value,
							title: e.label,
							value: String(e.value)
						})),
						value: String(e.suction_level),
						onChange: (t) => {
							Array.isArray(t) || i({
								...e,
								suction_level: Number(t)
							});
						}
					})]
				})] }) : /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-field",
					children: [/* @__PURE__ */ Y("span", {
						className: "ha-vacuum-scheduler-control-label",
						children: "Water"
					}), /* @__PURE__ */ Y(F_, {
						ariaLabel: "Mop water",
						className: "ha-vacuum-scheduler-touch-segments",
						options: xn.map((e) => ({
							content: e.value,
							title: e.label,
							value: String(e.value)
						})),
						value: String(e.water_volume),
						onChange: (t) => {
							Array.isArray(t) || i({
								...e,
								water_volume: Number(t)
							});
						}
					})]
				})
			})]
		}),
		/* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-footer-actions ha-vacuum-scheduler-flow-actions",
			children: /* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-action-button ha-vacuum-scheduler-primary-action",
				type: "button",
				onClick: n,
				children: "Apply"
			})
		})
	]
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/root/TooltipRootContext.js
J();
var V_ = /* @__PURE__ */ de(void 0);
function H_(e) {
	let t = Fe(V_);
	if (t === void 0 && !e) throw Error(Mo(72));
	return t;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/store/TooltipStore.js
J();
var U_ = {
	...op,
	disabled: Q((e) => e.disabled),
	instantType: Q((e) => e.instantType),
	isInstantPhase: Q((e) => e.isInstantPhase),
	trackCursorAxis: Q((e) => e.trackCursorAxis),
	disableHoverablePopup: Q((e) => e.disableHoverablePopup),
	lastOpenChangeReason: Q((e) => e.openChangeReason),
	closeOnClick: Q((e) => e.closeOnClick),
	closeDelay: Q((e) => e.closeDelay),
	hasViewport: Q((e) => e.hasViewport)
}, W_ = class e extends rs {
	constructor(e) {
		super({
			...G_(),
			...e
		}, {
			popupRef: /* @__PURE__ */ E(),
			onOpenChange: void 0,
			onOpenChangeComplete: void 0,
			triggerElements: new np()
		}, U_);
	}
	setOpen = (e, t) => {
		let n = t.reason, r = n === pc, i = e && n === "trigger-focus", a = !e && (n === "trigger-press" || n === "escape-key");
		if (t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, this.context.onOpenChange?.(e, t), t.isCanceled) return;
		this.state.floatingRootContext.dispatchOpenChange(e, t);
		let o = () => {
			let r = {
				open: e,
				openChangeReason: n
			};
			i ? r.instantType = "focus" : a ? r.instantType = "dismiss" : n === "trigger-hover" && (r.instantType = void 0);
			let o = t.trigger?.id ?? null;
			(o || e) && (r.activeTriggerId = o, r.activeTriggerElement = t.trigger ?? null), this.update(r);
		};
		r ? an(o) : o();
	};
	static useStore(t, n) {
		let r = ho(() => new e(n)).current, i = t ?? r, a = lp({
			popupStore: i,
			onOpenChange: i.setOpen
		});
		return i.state.floatingRootContext = a, i;
	}
};
function G_() {
	return {
		...ip(),
		disabled: !1,
		instantType: void 0,
		isInstantPhase: !1,
		trackCursorAxis: "none",
		disableHoverablePopup: !1,
		openChangeReason: null,
		closeOnClick: !0,
		closeDelay: 0,
		hasViewport: !1
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/root/TooltipRoot.js
J();
var K_ = Uo(function(e) {
	let { disabled: t = !1, defaultOpen: n = !1, open: r, disableHoverablePopup: i = !1, trackCursorAxis: a = "none", actionsRef: o, onOpenChange: s, onOpenChangeComplete: c, handle: l, triggerId: u, defaultTriggerId: d = null, children: f } = e, p = W_.useStore(l?.store, {
		open: n,
		openProp: r,
		activeTriggerId: d,
		triggerIdProp: u
	});
	So(() => {
		r === void 0 && p.state.open === !1 && n === !0 && p.update({
			open: !0,
			activeTriggerId: d
		});
	}), p.useControlledProp("openProp", r), p.useControlledProp("triggerIdProp", u), p.useContextCallback("onOpenChange", s), p.useContextCallback("onOpenChangeComplete", c);
	let m = p.useState("open"), h = !t && m, g = p.useState("activeTriggerId"), _ = p.useState("payload");
	p.useSyncedValues({
		trackCursorAxis: a,
		disableHoverablePopup: i
	}), X(() => {
		m && t && p.setOpen(!1, $(kc));
	}, [
		m,
		t,
		p
	]), p.useSyncedValue("disabled", t), ep(p);
	let { forceUnmount: v, transitionStatus: y } = tp(h, p), b = p.select("floatingRootContext"), x = p.useState("isInstantPhase"), S = p.useState("instantType"), C = p.useState("lastOpenChangeReason"), w = G(null);
	X(() => {
		y === "ending" && C === "none" || y !== "ending" && x ? (S !== "delay" && (w.current = S), p.set("instantType", "delay")) : w.current !== null && (p.set("instantType", w.current), w.current = null);
	}, [
		y,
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
	]);
	let T = q(() => {
		p.setOpen(!1, $(Ac));
	}, [p]);
	Pe(o, () => ({
		unmount: v,
		close: T
	}), [v, T]);
	let { getReferenceProps: E, getFloatingProps: D, getTriggerProps: O } = bp([Md(b, {
		enabled: !t,
		referencePress: () => p.select("closeOnClick")
	}), Od(b, {
		enabled: !t && a !== "none",
		axis: a === "none" ? void 0 : a
	})]), k = K(() => E(), [E]), A = K(() => O(), [O]), j = K(() => D(), [D]);
	return p.useSyncedValues({
		activeTriggerProps: k,
		inactiveTriggerProps: A,
		popupProps: j
	}), /* @__PURE__ */ Y(V_.Provider, {
		value: p,
		children: typeof f == "function" ? f({ payload: _ }) : f
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/provider/TooltipProviderContext.js
J();
var q_ = /* @__PURE__ */ de(void 0);
function J_() {
	return Fe(q_);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/trigger/TooltipTriggerDataAttributes.js
var Y_ = function(e) {
	return e[e.popupOpen = Mm.popupOpen] = "popupOpen", e.triggerDisabled = "data-trigger-disabled", e;
}({});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/trigger/TooltipTrigger.js
J();
var X_ = Wo(function(e, t) {
	let { className: n, render: r, handle: i, payload: a, disabled: o, delay: s, closeOnClick: c = !0, closeDelay: l, id: u, style: d, ...f } = e, p = H_(!0), m = i?.store ?? p;
	if (!m) throw Error(Mo(82));
	let h = $p(u), g = m.useState("isTriggerActive", h), _ = m.useState("isOpenedByTrigger", h), v = m.useState("floatingRootContext"), y = G(null), b = s ?? 600, x = l ?? 0, { registerTrigger: S, isMountedByThisTrigger: C } = $f(h, y, m, {
		payload: a,
		closeOnClick: c,
		closeDelay: x
	}), w = J_(), { delayRef: T, isInstantPhase: E, hasProvider: D } = Pc(v, { open: _ });
	m.useSyncedValue("isInstantPhase", E);
	let O = m.useState("disabled"), k = o ?? O, A = m.useState("trackCursorAxis"), j = m.useState("disableHoverablePopup"), M = yp(v, {
		enabled: !k,
		mouseOnly: !0,
		move: !1,
		handleClose: !j && A !== "both" ? Bp() : null,
		restMs() {
			let e = w?.delay, t = typeof T.current == "object" ? T.current.open : void 0, n = b;
			return D && (n = t === 0 ? 0 : s ?? e ?? b), n;
		},
		delay() {
			let e = typeof T.current == "object" ? T.current.close : void 0, t = x;
			return l == null && D && (t = e), { close: t };
		},
		triggerElementRef: y,
		isActiveTrigger: g,
		isClosing: () => m.select("transitionStatus") === "ending"
	}), N = dp(v, { enabled: !k }).reference, P = { open: _ }, ee = m.useState("triggerProps", C);
	return Yu("button", e, {
		state: P,
		ref: [
			t,
			S,
			y
		],
		props: [
			M,
			N,
			ee,
			{
				onPointerDown() {
					m.set("closeOnClick", c);
				},
				id: h,
				[Y_.triggerDisabled]: k ? "" : void 0
			},
			f
		],
		stateAttributesMapping: Rm
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/portal/TooltipPortalContext.js
J();
var Z_ = /* @__PURE__ */ de(void 0);
function Q_() {
	let e = Fe(Z_);
	if (e === void 0) throw Error(Mo(70));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/utils/FloatingPortalLite.js
J();
var $_ = /* @__PURE__ */ gt(function(e, t) {
	let { children: n, container: r, className: i, render: a, style: o, ...s } = e, { portalNode: c, portalSubtree: l } = cd({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: s
	});
	return !l && !c ? null : /* @__PURE__ */ Y(D, { children: [l, c && /* @__PURE__ */ Tt(n, c)] });
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/portal/TooltipPortal.js
J();
var ev = /* @__PURE__ */ gt(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return H_().useState("mounted") || n ? /* @__PURE__ */ Y(Z_.Provider, {
		value: n,
		children: /* @__PURE__ */ Y($_, {
			ref: t,
			...r
		})
	}) : null;
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/positioner/TooltipPositionerContext.js
J();
var tv = /* @__PURE__ */ de(void 0);
function nv() {
	let e = Fe(tv);
	if (e === void 0) throw Error(Mo(71));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/positioner/TooltipPositioner.js
J();
var rv = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a = "absolute", side: o = "top", align: s = "center", sideOffset: c = 0, alignOffset: l = 0, collisionBoundary: u = "clipping-ancestors", collisionPadding: d = 5, arrowPadding: f = 5, sticky: p = !1, disableAnchorTracking: m = !1, collisionAvoidance: h = rd, style: g, ..._ } = e, v = H_(), y = Q_(), b = v.useState("open"), x = v.useState("mounted"), S = v.useState("trackCursorAxis"), C = v.useState("disableHoverablePopup"), w = v.useState("floatingRootContext"), T = v.useState("instantType"), E = v.useState("transitionStatus"), D = vh({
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
		adaptiveOrigin: v.useState("hasViewport") ? hh : void 0
	}), O = Eh(e, K(() => ({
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
	return /* @__PURE__ */ Y(tv.Provider, {
		value: D,
		children: O
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/tooltip/popup/TooltipPopup.js
J();
var iv = {
	...Bm,
	...Yf
}, av = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, render: r, style: i, ...a } = e, o = H_(), { side: s, align: c } = nv(), l = o.useState("open"), u = o.useState("instantType"), d = o.useState("transitionStatus"), f = o.useState("popupProps"), p = o.useState("floatingRootContext");
	Zf({
		open: l,
		ref: o.context.popupRef,
		onComplete() {
			l && o.context.onOpenChangeComplete?.(!0);
		}
	});
	let m = o.useState("disabled"), h = o.useState("closeDelay");
	return _p(p, {
		enabled: !m,
		closeDelay: h
	}), Yu("div", e, {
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
			o.useStateSetter("popupElement")
		],
		props: [
			f,
			Th(d),
			a
		],
		stateAttributesMapping: iv
	});
});
//#endregion
//#region src/components/Tooltip.tsx
J();
var ov = ({ children: e, content: t }) => /* @__PURE__ */ Y(K_, { children: [/* @__PURE__ */ Y(X_, { render: e }), /* @__PURE__ */ Y(ev, { children: /* @__PURE__ */ Y(rv, {
	className: "ha-vacuum-scheduler-ui-tooltip-positioner",
	sideOffset: 6,
	children: /* @__PURE__ */ Y(av, {
		className: "ha-vacuum-scheduler-ui-tooltip",
		children: t
	})
}) })] });
J(), at();
var sv = Sn, cv = (e) => {
	let { disabled: t, onChange: n, value: r } = e;
	return /* @__PURE__ */ Y(Og, {
		className: "ha-vacuum-scheduler-strategy-field",
		disabled: t,
		label: "Execution",
		options: sv,
		value: r,
		onChange: n
	});
}, lv = ({ showHeading: e = !0 }) => {
	let { actions: t } = Hn(), n = Un((e) => e.loading), r = Un((e) => e.schedulerState?.mop_after_vacuum_strategy ?? "per_room"), i = q((e) => {
		t.updateMopAfterVacuumStrategy(e);
	}, [t]);
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "mop-strategy-section",
		children: [e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-section-head",
			children: /* @__PURE__ */ Y("h3", { children: "Preferences" })
		}) : null, /* @__PURE__ */ Y(cv, {
			disabled: n,
			value: r,
			onChange: i
		})]
	});
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/root/useCollapsibleRoot.js
J();
function uv(e) {
	let { open: t, defaultOpen: n, onOpenChange: r, disabled: i } = e, a = t !== void 0, [o, s] = wo({
		controlled: t,
		default: n,
		name: "Collapsible",
		state: "open"
	}), { mounted: c, setMounted: l, transitionStatus: u } = Gf(o, !0, !0), [d, f] = U(o), [{ height: p, width: m }, h] = U({
		height: void 0,
		width: void 0
	}), g = $p(), [_, v] = U(), y = _ ?? g, [b, x] = U(!1), [S, C] = U(!1), w = G(null), T = G(null), E = G(null), D = G(null), O = Xf(D, !1), k = Z((e) => {
		let t = !o, n = $(fc, e.nativeEvent);
		if (r(t, n), n.isCanceled) return;
		let i = D.current;
		T.current === "css-animation" && i != null && i.style.removeProperty("animation-name"), !b && !S && (T.current != null && T.current !== "css-animation" && !c && t && l(!0), T.current === "css-animation" && (!d && t && f(!0), !c && t && l(!0))), s(t), T.current === "none" && c && !t && l(!1);
	});
	return X(() => {
		a && T.current === "none" && !o && l(!1);
	}, [
		a,
		o,
		t,
		l
	]), K(() => ({
		abortControllerRef: w,
		animationTypeRef: T,
		disabled: i,
		handleTrigger: k,
		height: p,
		mounted: c,
		open: o,
		panelId: y,
		panelRef: D,
		runOnceAnimationsFinish: O,
		setDimensions: h,
		setHiddenUntilFound: x,
		setKeepMounted: C,
		setMounted: l,
		setOpen: s,
		setPanelIdState: v,
		setVisible: f,
		transitionDimensionRef: E,
		transitionStatus: u,
		visible: d,
		width: m
	}), [
		w,
		T,
		i,
		k,
		p,
		c,
		o,
		y,
		D,
		O,
		h,
		x,
		C,
		l,
		s,
		f,
		E,
		u,
		d,
		m
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/root/CollapsibleRootContext.js
J();
var dv = /* @__PURE__ */ de(void 0);
function fv() {
	let e = Fe(dv);
	if (e === void 0) throw Error(Mo(15));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/panel/CollapsiblePanelDataAttributes.js
var pv = function(e) {
	return e.open = "data-open", e.closed = "data-closed", e[e.startingStyle = Kf.startingStyle] = "startingStyle", e[e.endingStyle = Kf.endingStyle] = "endingStyle", e;
}({}), mv = /* @__PURE__ */ function(e) {
	return e.panelOpen = "data-panel-open", e;
}({}), hv = { [pv.open]: "" }, gv = { [pv.closed]: "" }, _v = { open(e) {
	return e ? { [mv.panelOpen]: "" } : null;
} }, vv = {
	open(e) {
		return e ? hv : gv;
	},
	...Yf
};
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/root/CollapsibleRoot.js
J();
var yv = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, defaultOpen: i = !1, disabled: a = !1, onOpenChange: o, open: s, style: c, ...l } = e, u = Z(o), d = uv({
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
	]), m = Yu("div", e, {
		state: f,
		ref: t,
		props: l,
		stateAttributesMapping: vv
	});
	return /* @__PURE__ */ Y(dv.Provider, {
		value: p,
		children: m
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/trigger/CollapsibleTrigger.js
J();
var bv = {
	..._v,
	...Yf
}, xv = /* @__PURE__ */ gt(function(e, t) {
	let { panelId: n, open: r, handleTrigger: i, state: a, disabled: o } = fv(), { className: s, disabled: c = o, id: l, render: u, nativeButton: d = !0, style: f, ...p } = e, { getButtonProps: m, buttonRef: h } = Gm({
		disabled: c,
		focusableWhenDisabled: !0,
		native: d
	}), g = K(() => ({
		"aria-controls": r ? n : void 0,
		"aria-expanded": r,
		onClick: i
	}), [
		n,
		r,
		i
	]);
	return Yu("button", e, {
		state: a,
		ref: [t, h],
		props: [
			g,
			p,
			m
		],
		stateAttributesMapping: bv
	});
}), Sv = /* @__PURE__ */ function(e) {
	return e.disabled = "data-disabled", e.orientation = "data-orientation", e;
}({});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/panel/useCollapsiblePanel.js
J();
function Cv(e) {
	let { abortControllerRef: t, animationTypeRef: n, externalRef: r, height: i, hiddenUntilFound: a, keepMounted: o, id: s, mounted: c, onOpenChange: l, open: u, panelRef: d, runOnceAnimationsFinish: f, setDimensions: p, setMounted: m, setOpen: h, setVisible: g, transitionDimensionRef: _, visible: v, width: y } = e, b = G(!1), x = G(null), S = G(u), C = G(u), w = Rs(), T = K(() => n.current === "css-animation" ? !v : !u && !c, [
		u,
		c,
		v,
		n
	]), E = go(r, d, Z((e) => {
		if (!e) return;
		if (n.current == null || _.current == null) {
			let t = getComputedStyle(e), r = t.animationName !== "none" && t.animationName !== "", i = t.transitionDuration !== "0s" && t.transitionDuration !== "";
			r && i || (t.animationName === "none" && t.transitionDuration !== "0s" ? n.current = "css-transition" : t.animationName !== "none" && t.transitionDuration === "0s" ? n.current = "css-animation" : n.current = "none"), e.getAttribute(Sv.orientation) === "horizontal" || t.transitionProperty.indexOf("width") > -1 ? _.current = "width" : _.current = "height";
		}
		if (n.current !== "css-transition") return;
		(i === void 0 || y === void 0) && (p({
			height: e.scrollHeight,
			width: e.scrollWidth
		}), C.current && e.style.setProperty("transition-duration", "0s"));
		let t = -1, r = -1;
		return t = Ls.request(() => {
			C.current = !1, r = Ls.request(() => {
				setTimeout(() => {
					e.style.removeProperty("transition-duration");
				});
			});
		}), () => {
			Ls.cancel(t), Ls.cancel(r);
		};
	}));
	return X(() => {
		if (n.current !== "css-transition") return;
		let e = d.current;
		if (!e) return;
		let r = -1;
		if (t.current != null && (t.current.abort(), t.current = null), u) {
			let t = {
				"justify-content": e.style.justifyContent,
				"align-items": e.style.alignItems,
				"align-content": e.style.alignContent,
				"justify-items": e.style.justifyItems
			};
			Object.keys(t).forEach((t) => {
				e.style.setProperty(t, "initial", "important");
			}), !C.current && !o && e.setAttribute(pv.startingStyle, ""), p({
				height: e.scrollHeight,
				width: e.scrollWidth
			}), r = Ls.request(() => {
				Object.entries(t).forEach(([t, n]) => {
					n === "" ? e.style.removeProperty(t) : e.style.setProperty(t, n);
				});
			});
		} else {
			if (e.scrollHeight === 0 && e.scrollWidth === 0) return;
			p({
				height: e.scrollHeight,
				width: e.scrollWidth
			});
			let n = new AbortController();
			t.current = n;
			let r = n.signal, i = null, a = pv.endingStyle;
			return i = new MutationObserver((o) => {
				o.some((e) => e.type === "attributes" && e.attributeName === a) && (i?.disconnect(), i = null, f(() => {
					p({
						height: 0,
						width: 0
					}), e.style.removeProperty("content-visibility"), m(!1), t.current === n && (t.current = null);
				}, r));
			}), i.observe(e, {
				attributes: !0,
				attributeFilter: [a]
			}), () => {
				i?.disconnect(), w.cancel(), t.current === n && (n.abort(), t.current = null);
			};
		}
		return () => {
			Ls.cancel(r);
		};
	}, [
		t,
		n,
		w,
		a,
		o,
		c,
		u,
		d,
		f,
		p,
		m
	]), X(() => {
		if (n.current !== "css-animation") return;
		let e = d.current;
		e && (x.current = e.style.animationName || x.current, e.style.setProperty("animation-name", "none"), p({
			height: e.scrollHeight,
			width: e.scrollWidth
		}), !S.current && !b.current && e.style.removeProperty("animation-name"), u ? (t.current != null && (t.current.abort(), t.current = null), m(!0), g(!0)) : (t.current = new AbortController(), f(() => {
			m(!1), g(!1), t.current = null;
		}, t.current.signal)));
	}, [
		t,
		n,
		u,
		d,
		f,
		p,
		m,
		g,
		v
	]), Ps(() => {
		let e = Ls.request(() => {
			S.current = !1;
		});
		return () => Ls.cancel(e);
	}), X(() => {
		if (!a) return;
		let e = d.current;
		if (!e) return;
		let t = -1, n = -1;
		return u && b.current && (e.style.transitionDuration = "0s", p({
			height: e.scrollHeight,
			width: e.scrollWidth
		}), t = Ls.request(() => {
			b.current = !1, n = Ls.request(() => {
				setTimeout(() => {
					e.style.removeProperty("transition-duration");
				});
			});
		})), () => {
			Ls.cancel(t), Ls.cancel(n);
		};
	}, [
		a,
		u,
		d,
		p
	]), X(() => {
		let e = d.current;
		e && a && T && (e.setAttribute("hidden", "until-found"), n.current === "css-transition" && e.setAttribute(pv.startingStyle, ""));
	}, [
		a,
		T,
		n,
		d
	]), W(function() {
		let e = d.current;
		if (!e) return;
		function t(e) {
			b.current = !0, h(!0), l(!0, $(dc, e));
		}
		return js(e, "beforematch", t);
	}, [
		l,
		d,
		h
	]), K(() => ({ props: {
		hidden: T,
		id: s,
		ref: E
	} }), [
		T,
		s,
		E
	]);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/panel/CollapsiblePanelCssVars.js
var wv = /* @__PURE__ */ function(e) {
	return e.collapsiblePanelHeight = "--collapsible-panel-height", e.collapsiblePanelWidth = "--collapsible-panel-width", e;
}({});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/collapsible/panel/CollapsiblePanel.js
J();
var Tv = /* @__PURE__ */ gt(function(e, t) {
	let { className: n, hiddenUntilFound: r, keepMounted: i, render: a, id: o, style: s, ...c } = e, { abortControllerRef: l, animationTypeRef: u, height: d, mounted: f, onOpenChange: p, open: m, panelId: h, panelRef: g, runOnceAnimationsFinish: _, setDimensions: v, setHiddenUntilFound: y, setKeepMounted: b, setMounted: x, setPanelIdState: S, setOpen: C, setVisible: w, state: T, transitionDimensionRef: E, visible: D, width: O, transitionStatus: k } = fv(), A = r ?? !1, j = i ?? !1;
	X(() => {
		if (o) return S(o), () => {
			S(void 0);
		};
	}, [o, S]), X(() => {
		y(A);
	}, [y, A]), X(() => {
		b(j);
	}, [b, j]);
	let { props: M } = Cv({
		abortControllerRef: l,
		animationTypeRef: u,
		externalRef: t,
		height: d,
		hiddenUntilFound: A,
		id: h,
		keepMounted: j,
		mounted: f,
		onOpenChange: p,
		open: m,
		panelRef: g,
		runOnceAnimationsFinish: _,
		setDimensions: v,
		setMounted: x,
		setOpen: C,
		setVisible: w,
		transitionDimensionRef: E,
		visible: D,
		width: O
	});
	Zf({
		open: m && k === "idle",
		ref: g,
		onComplete() {
			m && v({
				height: void 0,
				width: void 0
			});
		}
	});
	let N = Yu("div", e, {
		state: K(() => ({
			...T,
			transitionStatus: k
		}), [T, k]),
		ref: [t, g],
		props: [
			M,
			{ style: {
				[wv.collapsiblePanelHeight]: d === void 0 ? "auto" : `${d}px`,
				[wv.collapsiblePanelWidth]: O === void 0 ? "auto" : `${O}px`
			} },
			c
		],
		stateAttributesMapping: vv
	});
	return j || A || f ? N : null;
}), Ev = /* @__PURE__ */ o({
	Panel: () => Tv,
	Root: () => yv,
	Trigger: () => xv
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/root/NumberFieldRootContext.js
J();
var Dv = /* @__PURE__ */ de(void 0);
function Ov() {
	let e = Fe(Dv);
	if (e === void 0) throw Error(Mo(43));
	return e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/utils/stateAttributesMapping.js
var kv = {
	inputValue: () => null,
	value: () => null,
	...Yp
}, Av = /* @__PURE__ */ new Map();
function jv(e, t) {
	let n = JSON.stringify({
		locale: e,
		options: t
	}), r = Av.get(n);
	if (r) return r;
	let i = new Intl.NumberFormat(e, t);
	return Av.set(n, i), i;
}
function Mv(e, t, n) {
	return e == null ? "" : jv(t, n).format(e);
}
function Nv(e, t, n) {
	return Mv(e, t, {
		...n,
		maximumFractionDigits: 20
	});
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/utils/parse.js
var Pv = [
	"零",
	"〇",
	"一",
	"二",
	"三",
	"四",
	"五",
	"六",
	"七",
	"八",
	"九"
], Fv = {
	零: "0",
	〇: "0",
	一: "1",
	二: "2",
	三: "3",
	四: "4",
	五: "5",
	六: "6",
	七: "7",
	八: "8",
	九: "9"
}, Iv = [
	"٠",
	"١",
	"٢",
	"٣",
	"٤",
	"٥",
	"٦",
	"٧",
	"٨",
	"٩"
], Lv = [
	"۰",
	"۱",
	"۲",
	"۳",
	"۴",
	"۵",
	"۶",
	"۷",
	"۸",
	"۹"
], Rv = [
	"０",
	"１",
	"２",
	"３",
	"４",
	"５",
	"６",
	"７",
	"８",
	"９"
], zv = [
	"%",
	"٪",
	"％",
	"﹪"
], Bv = ["‰", "؉"], Vv = [
	"−",
	"－",
	"‒",
	"–",
	"—",
	"﹣"
], Hv = ["＋", "﹢"], Uv = RegExp(`[${Iv.join("")}]`, "g"), Wv = RegExp(`[${Lv.join("")}]`, "g"), Gv = RegExp(`[${Rv.join("")}]`, "g"), Kv = RegExp(`[${Pv.join("")}]`, "g"), qv = RegExp(`[${zv.join("")}]`), Jv = RegExp(`[${Bv.join("")}]`), Yv = /[٠١٢٣٤٥٦٧٨٩]/, Xv = /[۰۱۲۳۴۵۶۷۸۹]/, Zv = /[零〇一二三四五六七八九]/, Qv = RegExp(`[${Rv.join("")}]`), $v = [
	".",
	",",
	"．",
	"，",
	"٫",
	"٬"
], ey = /\p{Zs}/u, ty = ["+", ...Hv], ny = ["-", ...Vv], ry = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), iy = (e) => e.replace(/[-\\\]^]/g, (e) => `\\${e}`), ay = (e) => `[${e.map(iy).join("")}]`, oy = ay(["-"].concat(Vv)), sy = ay(["+"].concat(Hv)), cy = new RegExp(oy, "gu"), ly = new RegExp(sy, "gu"), uy = new RegExp(oy), dy = new RegExp(sy);
function fy(e, t) {
	let n = jv(e, t).formatToParts(11111.1), r = {};
	return n.forEach((e) => {
		r[e.type] = e.value;
	}), jv(e).formatToParts(.1).forEach((e) => {
		e.type === "decimal" && (r[e.type] = e.value);
	}), r;
}
function py(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/\p{Cf}/gu, "").trim();
	r = r.replace(cy, "-").replace(ly, "+");
	let i = !1, a = r.match(/([+-])\s*$/);
	a && (a[1] === "-" && (i = !0), r = r.replace(/([+-])\s*$/, ""));
	let o = r.match(/^\s*([+-])/);
	o && (o[1] === "-" && (i = !0), r = r.replace(/^\s*[+-]/, ""));
	let s = t;
	s === void 0 && (Yv.test(r) || Xv.test(r) ? s = "ar" : Zv.test(r) && (s = "zh"));
	let { group: c, decimal: l, currency: u } = fy(s, n), d = jv(s, n).formatToParts(1).filter((e) => e.type === "unit").map((e) => ry(e.value)), f = d.length ? new RegExp(d.join("|"), "g") : null, p = null;
	c && (p = /\p{Zs}/u.test(c) ? /\p{Zs}/gu : c === "'" || c === "’" ? /['’]/g : new RegExp(ry(c), "g"));
	let m = [
		{
			regex: c ? p : null,
			replacement: ""
		},
		{
			regex: l ? new RegExp(ry(l), "g") : null,
			replacement: "."
		},
		{
			regex: /．/g,
			replacement: "."
		},
		{
			regex: /，/g,
			replacement: ""
		},
		{
			regex: /٫/g,
			replacement: "."
		},
		{
			regex: /٬/g,
			replacement: ""
		},
		{
			regex: u ? new RegExp(ry(u), "g") : null,
			replacement: ""
		},
		{
			regex: f,
			replacement: ""
		},
		{
			regex: Uv,
			replacement: (e) => String(Iv.indexOf(e))
		},
		{
			regex: Wv,
			replacement: (e) => String(Lv.indexOf(e))
		},
		{
			regex: Gv,
			replacement: (e) => String(Rv.indexOf(e))
		},
		{
			regex: Kv,
			replacement: (e) => Fv[e]
		}
	].reduce((e, { regex: t, replacement: n }) => t ? e.replace(t, n) : e, r), h = m.lastIndexOf(".");
	if (h !== -1 && (m = `${m.slice(0, h).replace(/\./g, "")}.${m.slice(h + 1).replace(/\./g, "")}`), /^[-+]?Infinity$/i.test(r) || /[∞]/.test(r)) return null;
	let g = (i ? "-" : "") + m, _ = parseFloat(g), v = n?.style, y = v === "unit" && n?.unit === "percent", b = qv.test(e) || v === "percent";
	return Jv.test(e) ? _ /= 1e3 : !y && b && (_ /= 100), Number.isNaN(_) ? null : _;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/utils/validate.js
var my = 1e-10;
function hy(e) {
	let t = jv("en-US").resolvedOptions(), n = e?.minimumFractionDigits ?? t.minimumFractionDigits ?? 0;
	return {
		maximumFractionDigits: Math.max(e?.maximumFractionDigits ?? t.maximumFractionDigits ?? 20, n),
		minimumFractionDigits: n
	};
}
function gy(e, t) {
	if (!Number.isFinite(e)) return e;
	let n = Math.min(Math.max(t, 0), 20);
	return Number(e.toFixed(n));
}
function _y(e, t) {
	let { maximumFractionDigits: n } = hy(t);
	return gy(e, n);
}
function vy(e, t, n, r = "directional") {
	if (n === 0) return e;
	let i = Math.abs(n), a = Math.sign(n), o = i * my * a, s = r === "nearest" ? n : i, c = (e - t + o) / s, l;
	return l = r === "nearest" ? Math.round(c) : a > 0 ? Math.floor(c) : Math.ceil(c), t + l * (r === "nearest" ? n : i);
}
function yy(e, { step: t, minWithDefault: n, maxWithDefault: r, minWithZeroDefault: i, format: a, snapOnStep: o, small: s, clamp: c }) {
	if (e === null) return e;
	let l = c ? xm(e, n, r) : e;
	if (t != null && o) {
		if (t === 0) return _y(l, a);
		let e = i;
		return !s && n !== -(2 ** 53 - 1) && (e = n), _y(vy(l, e, t, s ? "nearest" : "directional"), a);
	}
	return _y(l, a);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/root/NumberFieldRoot.js
J();
var by = /* @__PURE__ */ gt(function(e, t) {
	let { id: n, min: r, max: i, smallStep: a = .1, step: o = 1, largeStep: s = 10, required: c = !1, disabled: l = !1, readOnly: u = !1, form: d, name: f, defaultValue: p, value: m, onValueChange: h, onValueCommitted: g, allowWheelScrub: _ = !1, snapOnStep: v = !1, allowOutOfRange: y = !1, format: b, locale: x, render: S, className: C, inputRef: w, style: T, ...E } = e, { setDirty: D, validityData: O, disabled: k, setFilled: A, invalid: j, name: M, state: N, validation: P, shouldValidateOnChange: ee } = Zp(), F = k || l, te = M ?? f, I = o === "any" ? 1 : o, [L, ne] = U(!1), R = r ?? -(2 ** 53 - 1), z = i ?? 2 ** 53 - 1, re = r ?? 0, B = b?.style, V = G(null), ie = go(w, P.inputRef), ae = nm({ id: n }), [oe, se] = wo({
		controlled: m,
		default: p,
		name: "NumberField",
		state: "value"
	}), ce = oe ?? null, le = ko(ce);
	X(() => {
		A(ce !== null);
	}, [A, ce]);
	let ue = Ms(), de = ko(b), fe = G(!1), H = Z((e, t) => {
		fe.current = !1, g?.(e, t);
	}), pe = G(!0), me = G(null), [he, ge] = U(() => m === void 0 ? Mv(ce, x, b) : xy(ce, x, b)), [_e, ve] = U("numeric"), ye = Z(() => {
		let { decimal: e, group: t, currency: n, literal: r } = fy(x, b), i = /* @__PURE__ */ new Set();
		$v.forEach((e) => i.add(e)), e && i.add(e), t && (i.add(t), ey.test(t) && i.add(" "));
		let a = B === "percent" || B === "unit" && b?.unit === "percent", o = B === "percent" || B === "unit" && b?.unit === "permille";
		return a && zv.forEach((e) => i.add(e)), o && Bv.forEach((e) => i.add(e)), B === "currency" && n && i.add(n), r && (Array.from(r).forEach((e) => i.add(e)), ey.test(r) && i.add(" ")), ty.forEach((e) => i.add(e)), R < 0 && ny.forEach((e) => i.add(e)), i;
	}), be = Z((e) => e?.altKey ? a : e?.shiftKey ? s : I), xe = Z((e, t) => {
		let n = t.event, r = t.direction, i = t.reason, a = !y || !(i === "input-change" || i === "input-blur" || i === "input-paste" || i === "input-clear" || i === "none"), o = yy(e, {
			step: r ? be(n) * r : void 0,
			format: de.current,
			minWithDefault: R,
			maxWithDefault: z,
			minWithZeroDefault: re,
			snapOnStep: v,
			small: n?.altKey ?? !1,
			clamp: a
		}), s = t.reason === "input-change" || t.reason === "input-clear" || t.reason === "input-blur" || t.reason === "input-paste" || t.reason === "none", c = o !== ce || s && (e !== ce || pe.current === !1);
		if (c) {
			if (me.current = o, h?.(o, t), t.isCanceled) return c;
			se(o), D(o !== O.initialValue), fe.current = !0;
		}
		return pe.current && ge(Mv(o, x, b)), ue(), c;
	}), Se = Z((e, { direction: t, currentValue: n, event: i, reason: a }) => {
		let o = n ?? le.current;
		return xe(typeof o == "number" ? o + e * t : Math.max(0, r ?? 0), $(a, i, void 0, { direction: t }));
	});
	X(function() {
		if (!pe.current) return;
		let e = m === void 0 ? Mv(ce, x, b) : xy(ce, x, b);
		e !== he && ge(e);
	}), X(function() {
		if (!qs) return;
		let e = "text";
		R >= 0 && (e = "decimal"), ve(e);
	}, [R, B]), W(function() {
		let e = V.current;
		if (F || u || !_ || !e) return;
		function t(e) {
			e.ctrlKey || Hc(As(V.current)) !== V.current || (e.preventDefault(), Se(be(e) ?? 1, {
				direction: e.deltaY > 0 ? -1 : 1,
				event: e,
				reason: "wheel"
			}));
		}
		return js(e, "wheel", t);
	}, [
		_,
		Se,
		F,
		u,
		s,
		I,
		be
	]);
	let Ce = K(() => ({
		...N,
		disabled: F,
		readOnly: u,
		required: c,
		value: ce,
		inputValue: he,
		scrubbing: L
	}), [
		N,
		F,
		u,
		c,
		ce,
		he,
		L
	]), we = K(() => ({
		inputRef: V,
		inputValue: he,
		value: ce,
		minWithDefault: R,
		maxWithDefault: z,
		disabled: F,
		readOnly: u,
		id: ae,
		setValue: xe,
		incrementValue: Se,
		getStepAmount: be,
		allowInputSyncRef: pe,
		formatOptionsRef: de,
		valueRef: le,
		lastChangedValueRef: me,
		hasPendingCommitRef: fe,
		name: te,
		required: c,
		invalid: j,
		inputMode: _e,
		getAllowedNonNumericKeys: ye,
		min: r,
		max: i,
		setInputValue: ge,
		locale: x,
		isScrubbing: L,
		setIsScrubbing: ne,
		state: Ce,
		onValueCommitted: H
	}), [
		V,
		he,
		ce,
		R,
		z,
		F,
		u,
		ae,
		xe,
		Se,
		be,
		de,
		le,
		te,
		c,
		j,
		_e,
		ye,
		r,
		i,
		ge,
		x,
		L,
		Ce,
		H
	]), Te = Yu("div", e, {
		ref: t,
		state: Ce,
		props: E,
		stateAttributesMapping: kv
	});
	return /* @__PURE__ */ Y(Dv.Provider, {
		value: we,
		children: [Te, /* @__PURE__ */ Y("input", {
			...P.getInputValidationProps({
				onFocus() {
					V.current?.focus();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented) return;
					let t = e.currentTarget.valueAsNumber, n = Number.isNaN(t) ? null : t, r = $(dc, e.nativeEvent);
					D(n !== O.initialValue), xe(n, r), ee() && P.commit(n);
				}
			}),
			ref: ie,
			type: "number",
			form: d,
			name: te,
			value: ce ?? "",
			min: r,
			max: i,
			step: o,
			disabled: F,
			required: c,
			"aria-hidden": !0,
			tabIndex: -1,
			style: te ? po : fo,
			suppressHydrationWarning: !0
		})]
	});
});
function xy(e, t, n) {
	return n?.maximumFractionDigits != null || n?.minimumFractionDigits != null ? Mv(e, t, n) : Nv(e, t, n);
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/group/NumberFieldGroup.js
J();
var Sy = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { state: o } = Ov();
	return Yu("div", e, {
		ref: t,
		state: o,
		props: [{ role: "group" }, a],
		stateAttributesMapping: kv
	});
}), Cy = 0, wy = class e extends Bs {
	static create() {
		return new e();
	}
	start(e, t) {
		this.clear(), this.currentId = setInterval(() => {
			t();
		}, e);
	}
	clear = () => {
		this.currentId !== Cy && (clearInterval(this.currentId), this.currentId = Cy);
	};
};
function Ty() {
	let e = ho(wy.create).current;
	return Ps(e.disposeEffect), e;
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/internals/usePressAndHold.js
J();
var Ey = 60, Dy = 400, Oy = 8, ky = 50, Ay = 3;
function jy(e) {
	return e === "touch" || e === "pen";
}
function My(e) {
	let { disabled: t, readOnly: n = !1, tick: r, onStop: i, tickDelay: a = Ey, startDelay: o = Dy, scrollDistance: s = Oy, elementRef: c } = e, l = Vs(), u = Ty(), d = Vs(), f = G(!1), p = G(0), m = G({
		x: 0,
		y: 0
	}), h = G(!1), g = G(!1), _ = G(""), v = G(() => {}), y = Z(() => {
		d.clear(), l.clear(), u.clear(), v.current(), p.current = 0;
	}), b = Z((e) => {
		y();
		let t = c.current;
		if (!t) return;
		let n = os(t);
		function s(e) {
			e.preventDefault();
		}
		if (v.current = js(n, "contextmenu", s), js(n, "pointerup", (e) => {
			f.current = !1, y(), i?.(e);
		}, { once: !0 }), !r(e)) {
			y();
			return;
		}
		l.start(o, () => {
			u.start(a, () => {
				r(e) || y();
			});
		});
	});
	return W(() => () => y(), [y]), {
		pointerHandlers: {
			onTouchStart() {
				h.current = !0;
			},
			onTouchEnd() {
				h.current = !1;
			},
			onPointerDown(e) {
				let r = !e.button || e.button === 0;
				e.defaultPrevented || !r || t || n || (_.current = e.pointerType, g.current = !1, f.current = !0, m.current = {
					x: e.clientX,
					y: e.clientY
				}, jy(e.pointerType) ? d.start(ky, () => {
					let t = p.current;
					p.current = 0, f.current && t < Ay ? (b(e.nativeEvent), g.current = !0) : (g.current = !1, y());
				}) : (e.preventDefault(), b(e.nativeEvent)));
			},
			onPointerUp(e) {
				jy(e.pointerType) && (f.current = !1);
			},
			onPointerMove(e) {
				if (t || n || !jy(e.pointerType) || !f.current) return;
				p.current != null && (p.current += 1);
				let { x: r, y: i } = m.current, a = r - e.clientX, o = i - e.clientY;
				a ** 2 + o ** 2 > s ** 2 && y();
			},
			onMouseEnter(e) {
				e.defaultPrevented || t || n || !f.current || h.current || jy(_.current) || b(e.nativeEvent);
			},
			onMouseLeave() {
				h.current || y();
			},
			onMouseUp() {
				h.current || y();
			}
		},
		shouldSkipClick: Z((e) => e.defaultPrevented ? !0 : jy(_.current) ? g.current : e.detail !== 0)
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/root/useNumberFieldButton.js
function Ny(e) {
	return e === "touch" || e === "pen";
}
function Py(e) {
	let { allowInputSyncRef: t, disabled: n, formatOptionsRef: r, getStepAmount: i, id: a, incrementValue: o, inputRef: s, inputValue: c, isIncrement: l, locale: u, readOnly: d, setValue: f, valueRef: p, lastChangedValueRef: m, onValueCommitted: h } = e, g = l ? vc : yc;
	function _(e) {
		t.current = !0;
		let n = py(c, u, r.current);
		n !== null && (p.current = n, f(n, $(g, e, void 0, { direction: l ? 1 : -1 })));
	}
	let { pointerHandlers: v, shouldSkipClick: y } = My({
		disabled: n || d,
		elementRef: s,
		tickDelay: 60,
		startDelay: 400,
		scrollDistance: 8,
		tick(e) {
			return o(i(e) ?? 1, {
				direction: l ? 1 : -1,
				event: e,
				reason: g
			});
		},
		onStop(e) {
			h(m.current ?? p.current, Mc(g, e));
		}
	});
	return {
		disabled: n,
		"aria-readonly": d || void 0,
		"aria-label": l ? "Increase" : "Decrease",
		"aria-controls": a,
		tabIndex: -1,
		style: {
			WebkitUserSelect: "none",
			userSelect: "none"
		},
		...v,
		onClick(e) {
			let t = n || d;
			if (e.defaultPrevented || t || y(e)) return;
			_(e.nativeEvent);
			let r = i(e) ?? 1, a = p.current;
			o(r, {
				direction: l ? 1 : -1,
				event: e.nativeEvent,
				reason: g
			});
			let s = m.current ?? p.current;
			s !== a && h(s, Mc(g, e.nativeEvent));
		},
		onPointerDown(e) {
			let t = !e.button || e.button === 0;
			e.defaultPrevented || d || !t || n || (_(e.nativeEvent), Ny(e.pointerType) || s.current?.focus(), v.onPointerDown(e));
		}
	};
}
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/increment/NumberFieldIncrement.js
J();
var Fy = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, { allowInputSyncRef: c, disabled: l, formatOptionsRef: u, getStepAmount: d, id: f, incrementValue: p, inputRef: m, inputValue: h, locale: g, maxWithDefault: _, readOnly: v, setValue: y, state: b, value: x, valueRef: S, lastChangedValueRef: C, onValueCommitted: w } = Ov(), T = i || l || x != null && x >= _, E = Py({
		isIncrement: !0,
		inputRef: m,
		inputValue: h,
		disabled: T,
		readOnly: v,
		id: f,
		setValue: y,
		getStepAmount: d,
		incrementValue: p,
		allowInputSyncRef: c,
		formatOptionsRef: u,
		valueRef: S,
		locale: g,
		lastChangedValueRef: C,
		onValueCommitted: w
	}), { getButtonProps: D, buttonRef: O } = Gm({
		disabled: T,
		native: a,
		focusableWhenDisabled: !0
	}), k = K(() => ({
		...b,
		disabled: T
	}), [b, T]);
	return Yu("button", e, {
		ref: [t, O],
		state: k,
		props: [
			E,
			s,
			D
		],
		stateAttributesMapping: kv
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/decrement/NumberFieldDecrement.js
J();
var Iy = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, { allowInputSyncRef: c, disabled: l, formatOptionsRef: u, getStepAmount: d, id: f, incrementValue: p, inputRef: m, inputValue: h, minWithDefault: g, readOnly: _, setValue: v, state: y, value: b, valueRef: x, locale: S, lastChangedValueRef: C, onValueCommitted: w } = Ov(), T = i || l || b != null && b <= g, E = Py({
		isIncrement: !1,
		inputRef: m,
		inputValue: h,
		disabled: T,
		readOnly: _,
		id: f,
		setValue: v,
		getStepAmount: d,
		incrementValue: p,
		allowInputSyncRef: c,
		formatOptionsRef: u,
		valueRef: x,
		locale: S,
		lastChangedValueRef: C,
		onValueCommitted: w
	}), { getButtonProps: D, buttonRef: O } = Gm({
		disabled: T,
		native: a,
		focusableWhenDisabled: !0
	}), k = K(() => ({
		...y,
		disabled: T
	}), [y, T]);
	return Yu("button", e, {
		ref: [t, O],
		state: k,
		props: [
			E,
			s,
			D
		],
		stateAttributesMapping: kv
	});
});
//#endregion
//#region node_modules/.pnpm/@base-ui+react@1.4.1_@preact+compat@18.3.2_preact@10.29.1__@preact+compat@18.3.2_preact_15cc227b9bf779c21821e951a0dfd177/node_modules/@base-ui/react/esm/number-field/input/NumberFieldInput.js
J();
var Ly = {
	...Yp,
	...kv
}, Ry = new Set([
	"Backspace",
	"Delete",
	"ArrowLeft",
	"ArrowRight",
	"Tab",
	"Enter",
	"Escape"
]), zy = /* @__PURE__ */ gt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { allowInputSyncRef: o, disabled: s, formatOptionsRef: c, getAllowedNonNumericKeys: l, getStepAmount: u, id: d, incrementValue: f, inputMode: p, inputValue: m, max: h, min: g, name: _, readOnly: v, required: y, setValue: b, state: x, setInputValue: S, locale: C, inputRef: w, value: T, onValueCommitted: E, lastChangedValueRef: D, hasPendingCommitRef: O, valueRef: k } = Ov(), { clearErrors: A } = _m(), { validationMode: j, setTouched: M, setFocused: N, invalid: P, shouldValidateOnChange: ee, validation: F } = Zp(), { labelId: te } = tm(), I = G(!1), L = G(!1);
	return Qp(w, {
		id: d,
		value: T
	}), vm(T, (e) => {
		let t = ee();
		if (A(_), t && F.commit(T), !(e === T || t)) {
			if (L.current) {
				L.current = !1;
				return;
			}
			F.commit(T, !0);
		}
	}), Yu("input", e, {
		ref: [t, w],
		state: x,
		props: [
			{
				id: d,
				required: y,
				disabled: s,
				readOnly: v,
				inputMode: p,
				value: m,
				type: "text",
				autoComplete: "off",
				autoCorrect: "off",
				spellCheck: "false",
				"aria-roledescription": "Number field",
				"aria-invalid": P || void 0,
				"aria-labelledby": te,
				suppressHydrationWarning: !0,
				onFocus(e) {
					if (e.defaultPrevented || v || s || (N(!0), I.current)) return;
					I.current = !0;
					let t = e.currentTarget, n = t.value.length;
					t.setSelectionRange(n, n);
				},
				onBlur(e) {
					if (e.defaultPrevented || v || s) return;
					M(!0), N(!1);
					let t = !o.current, n = O.current;
					if (o.current = !0, m.trim() === "") {
						b(null, $(xc, e.nativeEvent)), j === "onBlur" && F.commit(null), E(null, Mc(xc, e.nativeEvent));
						return;
					}
					let r = c.current, i = py(m, C, r);
					if (i === null) return;
					let a = r?.maximumFractionDigits != null || r?.minimumFractionDigits != null, l = r?.maximumFractionDigits, u = a && typeof l == "number" ? Number(i.toFixed(l)) : i, d = Mc(Sc, e.nativeEvent), f = T !== u, p = t || f || n;
					j === "onBlur" && F.commit(u), f && (L.current = !0, b(u, $(Sc, e.nativeEvent))), p && E(u, d);
					let h = Mv(u, C, r);
					!(!a && i === T && m === Nv(i, C, r)) && m !== h && S(h);
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented) return;
					o.current = !1;
					let t = e.currentTarget.value;
					if (t.trim() === "") {
						S(t), b(null, $(xc, e.nativeEvent));
						return;
					}
					let n = l();
					if (!Array.from(t).every((e) => {
						let t = e >= "0" && e <= "9", r = Yv.test(e), i = Zv.test(e), a = Xv.test(e), o = Qv.test(e), s = uy.test(e);
						return t || r || i || a || o || s || n.has(e);
					})) return;
					let r = py(t, C, c.current);
					S(t), r !== null && b(r, $(bc, e.nativeEvent));
				},
				onKeyDown(e) {
					if (e.defaultPrevented || v || s) return;
					let t = e.nativeEvent;
					o.current = !0;
					let n = l(), r = n.has(e.key), { decimal: i, currency: a, percentSign: d } = fy(C, c.current), p = e.currentTarget.selectionStart, _ = e.currentTarget.selectionEnd, y = p === 0 && _ === m.length, x = (e) => p != null && _ != null && e >= p && e < _;
					if (uy.test(e.key) && Array.from(n).some((e) => uy.test(e || ""))) {
						let e = m.search(cy), t = e != null && e !== -1 && x(e);
						r = !(uy.test(m) || dy.test(m)) || y || t;
					}
					if (dy.test(e.key) && Array.from(n).some((e) => dy.test(e || ""))) {
						let e = m.search(ly), t = e != null && e !== -1 && x(e);
						r = !(uy.test(m) || dy.test(m)) || y || t;
					}
					[
						i,
						a,
						d
					].forEach((t) => {
						if (e.key === t) {
							let e = x(m.indexOf(t));
							r = !m.includes(t) || y || e;
						}
					});
					let S = e.key >= "0" && e.key <= "9", w = Yv.test(e.key), T = Zv.test(e.key), O = Qv.test(e.key), A = Ry.has(e.key);
					if (e.which === 229 || e.altKey || e.ctrlKey || e.metaKey || r || S || w || O || T || A) return;
					let j = py(m, C, c.current), M = u(e) ?? 1;
					tc(e);
					let N = Mc(Dc, t);
					e.key === "ArrowUp" ? (f(M, {
						direction: 1,
						currentValue: j,
						event: t,
						reason: Dc
					}), E(D.current ?? k.current, N)) : e.key === "ArrowDown" ? (f(M, {
						direction: -1,
						currentValue: j,
						event: t,
						reason: Dc
					}), E(D.current ?? k.current, N)) : e.key === "Home" && g != null ? (b(g, $(Dc, t)), E(D.current ?? k.current, N)) : e.key === "End" && h != null && (b(h, $(Dc, t)), E(D.current ?? k.current, N));
				},
				onPaste(e) {
					if (e.defaultPrevented || v || s) return;
					e.preventDefault();
					let t = (e.clipboardData || window.Clipboard).getData("text/plain"), n = py(t, C, c.current);
					n !== null && (o.current = !1, b(n, $(Cc, e.nativeEvent)), S(t));
				}
			},
			F.getValidationProps(),
			a
		],
		stateAttributesMapping: Ly
	});
});
J(), at();
var By = (e) => {
	let { ariaLabel: t, className: n, decrementLabel: r, disabled: i = !1, incrementLabel: a, max: o, min: s, onChange: c, step: l = 1, value: u } = e;
	return /* @__PURE__ */ Y(by, {
		className: "ha-vacuum-scheduler-number-stepper-root",
		disabled: i,
		max: o,
		min: s,
		step: l,
		value: u,
		onValueChange: q((e) => {
			e !== null && c(e);
		}, [c]),
		children: /* @__PURE__ */ Y(Sy, {
			className: n,
			children: [
				/* @__PURE__ */ Y(ov, {
					content: r,
					children: /* @__PURE__ */ Y(Iy, {
						"aria-label": r,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:minus" })
					})
				}),
				/* @__PURE__ */ Y(zy, { "aria-label": t }),
				/* @__PURE__ */ Y(ov, {
					content: a,
					children: /* @__PURE__ */ Y(Fy, {
						"aria-label": a,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
					})
				})
			]
		})
	});
}, Vy = [{
	content: 1,
	title: "1 mop pass",
	value: "1"
}, {
	content: 2,
	title: "2 mop passes",
	value: "2"
}], Hy = {
	1: 1,
	2: 2
}, Uy = {
	1: "1",
	2: "2"
}, Wy = (e) => {
	let { room: t, loading: n = !1, onUpdateRoom: r, onUpdateRoomValue: i } = e, a = e.kind === "settings" || (e.expanded ?? !1), o = n || e.kind === "cleaning" && !t.enabled;
	return /* @__PURE__ */ Y(Ev.Root, {
		open: a,
		render: /* @__PURE__ */ Y("article", { className: `${e.kind === "settings" ? "ha-vacuum-scheduler-room-settings" : ""} ${a ? "" : "ha-vacuum-scheduler-collapsed"} ${e.kind === "cleaning" && t.due ? "ha-vacuum-scheduler-due" : ""}` }),
		onOpenChange: e.kind === "cleaning" ? (n) => {
			e.kind === "cleaning" && n !== a && e.onToggleRoomExpanded(t.id);
		} : void 0,
		children: [
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-room-head",
				children: [/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-checkbox-row ha-vacuum-scheduler-room-title",
					children: [e.kind === "cleaning" ? /* @__PURE__ */ Y("input", {
						"aria-label": `${t.name} selected`,
						checked: e.selected ?? !1,
						className: "ha-vacuum-scheduler-room-checkbox",
						type: "checkbox",
						onChange: (n) => {
							e.onToggleSelected(t.id, n.currentTarget.checked);
						}
					}) : null, /* @__PURE__ */ Y("span", { children: t.name })]
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-room-head-actions",
					children: [
						e.kind === "cleaning" ? /* @__PURE__ */ Y(D, { children: [/* @__PURE__ */ Y("button", {
							className: "ha-vacuum-scheduler-room-mini-action",
							disabled: n,
							title: "Mark clean",
							type: "button",
							onClick: () => {
								e.onMarkRoomClean(t);
							},
							children: "Mark clean"
						}), /* @__PURE__ */ Y("button", {
							className: `ha-vacuum-scheduler-room-mini-action${e.skippedToday ? " ha-vacuum-scheduler-selected" : ""}`,
							disabled: n,
							title: e.skippedToday ? "Undo skip today" : "Skip today",
							type: "button",
							onClick: () => {
								e.onSkipRoomToday(t);
							},
							children: e.skippedToday ? "Skipped" : "Skip today"
						})] }) : null,
						e.kind === "settings" ? /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-room-settings-meta",
							children: [/* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("small", { children: "Next" }), /* @__PURE__ */ Y("strong", { children: On(t.next_clean) })] }), /* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("small", { children: "Last" }), /* @__PURE__ */ Y("strong", { children: On(t.last_cleaned) })] })]
						}) : null,
						e.kind === "cleaning" ? /* @__PURE__ */ Y(Ig, {
							ariaLabel: `${t.name} automatic schedule`,
							checked: t.enabled,
							className: "ha-vacuum-scheduler-room-enabled-switch",
							onChange: (e) => {
								r(t, { enabled: e });
							}
						}) : null,
						e.kind === "cleaning" ? /* @__PURE__ */ Y(ov, {
							content: a ? "Collapse room" : "Expand room",
							children: /* @__PURE__ */ Y(Ev.Trigger, {
								"aria-label": a ? "Collapse room" : "Expand room",
								className: "ha-vacuum-scheduler-room-expand",
								type: "button",
								children: /* @__PURE__ */ Y("ha-icon", { icon: a ? "mdi:chevron-up" : "mdi:chevron-down" })
							})
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ Y(Ev.Panel, {
				className: `ha-vacuum-scheduler-room-controls${e.kind === "cleaning" && !t.enabled ? " ha-vacuum-scheduler-disabled" : ""}`,
				children: [
					e.kind === "settings" ? /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-room-schedule-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Automation"
						}), /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-room-schedule-control",
							children: [
								/* @__PURE__ */ Y(Ig, {
									ariaLabel: `${t.name} automatic schedule`,
									checked: t.enabled,
									className: "ha-vacuum-scheduler-room-enabled-switch",
									disabled: n,
									onChange: (e) => {
										r(t, { enabled: e });
									}
								}),
								/* @__PURE__ */ Y("span", {
									className: "ha-vacuum-scheduler-control-label",
									children: "Every"
								}),
								/* @__PURE__ */ Y(By, {
									ariaLabel: `${t.name} frequency days`,
									className: "ha-vacuum-scheduler-frequency-stepper",
									decrementLabel: "Decrease days",
									disabled: n,
									incrementLabel: "Increase days",
									min: 1,
									value: t.frequency_days,
									onChange: (e) => {
										r(t, { frequency_days: e });
									}
								}),
								/* @__PURE__ */ Y("span", {
									className: "ha-vacuum-scheduler-control-label",
									children: "days"
								})
							]
						})]
					}) : /* @__PURE__ */ Y(D, { children: [/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-readonly-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Next"
						}), /* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-readonly-value",
							children: On(t.next_clean)
						})]
					}), /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-readonly-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Last"
						}), /* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-readonly-value",
							children: On(t.last_cleaned)
						})]
					})] }),
					e.kind === "cleaning" ? /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-frequency-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Every"
						}), /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-field-control ha-vacuum-scheduler-frequency-control",
							children: [/* @__PURE__ */ Y(By, {
								ariaLabel: `${t.name} frequency days`,
								className: "ha-vacuum-scheduler-frequency-stepper",
								decrementLabel: "Decrease days",
								disabled: o,
								incrementLabel: "Increase days",
								min: 1,
								value: t.frequency_days,
								onChange: (e) => {
									r(t, { frequency_days: e });
								}
							}), /* @__PURE__ */ Y("span", {
								className: "ha-vacuum-scheduler-control-label",
								children: "days"
							})]
						})]
					}) : null,
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-mode-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Mode"
						}), /* @__PURE__ */ Y(F_, {
							className: "ha-vacuum-scheduler-mode-segments",
							ariaLabel: `${t.name} cleaning mode`,
							disabled: o,
							options: vn.map((e) => ({
								content: /* @__PURE__ */ Y("ha-icon", { icon: e.icon }),
								title: e.label,
								value: e.value
							})),
							value: t.cleaning_mode,
							onChange: (e) => {
								Array.isArray(e) || i(t, "cleaning_mode", e);
							}
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Repeat"
						}), /* @__PURE__ */ Y(F_, {
							ariaLabel: `${t.name} repeat count`,
							disabled: o,
							options: yn.map((e) => ({
								content: e,
								title: `${e} repeat${e === 1 ? "" : "s"}`,
								value: String(e)
							})),
							value: String(t.repeats),
							onChange: (e) => {
								i(t, "repeats", Number(e));
							}
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Suction"
						}), /* @__PURE__ */ Y(F_, {
							ariaLabel: `${t.name} suction level`,
							disabled: o,
							options: bn.map((e) => ({
								content: /* @__PURE__ */ Y(D, { children: [/* @__PURE__ */ Y("ha-icon", { icon: e.icon }), /* @__PURE__ */ Y("span", { children: e.value })] }),
								title: e.label,
								value: String(e.value)
							})),
							value: String(t.suction_level),
							onChange: (e) => {
								i(t, "suction_level", Number(e));
							}
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Water"
						}), /* @__PURE__ */ Y(F_, {
							ariaLabel: `${t.name} water level`,
							disabled: o,
							options: xn.map((e) => ({
								content: /* @__PURE__ */ Y(D, { children: [/* @__PURE__ */ Y("ha-icon", { icon: e.icon }), /* @__PURE__ */ Y("span", { children: e.value })] }),
								title: e.label,
								value: String(e.value)
							})),
							value: String(t.water_volume),
							onChange: (e) => {
								i(t, "water_volume", Number(e));
							}
						})]
					}),
					e.kind === "settings" ? /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: "Mop passes"
						}), /* @__PURE__ */ Y(F_, {
							ariaLabel: `${t.name} mop passes`,
							disabled: n || t.cleaning_mode === "vacuum",
							options: Vy,
							value: Uy[t.mop_passes],
							onChange: (e) => {
								Array.isArray(e) || r(t, { mop_passes: Hy[e] });
							}
						})]
					}) : null
				]
			}),
			e.kind === "cleaning" && !a ? /* @__PURE__ */ Y("div", {
				className: `ha-vacuum-scheduler-room-summary${t.enabled ? "" : " ha-vacuum-scheduler-disabled"}`,
				children: [
					/* @__PURE__ */ Y("span", {
						title: "Next clean",
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-clock" }),
							/* @__PURE__ */ Y("strong", { children: "Next" }),
							On(t.next_clean)
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: "Frequency",
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-sync" }),
							/* @__PURE__ */ Y("strong", { children: "Every" }),
							t.frequency_days,
							"d"
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: En(t.cleaning_mode).label,
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: En(t.cleaning_mode).icon }),
							/* @__PURE__ */ Y("strong", { children: "Mode" }),
							Dn(t.cleaning_mode)
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: "Repeats",
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:repeat" }),
							/* @__PURE__ */ Y("strong", { children: "Repeat" }),
							t.repeats
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: "Suction",
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:fan" }),
							/* @__PURE__ */ Y("strong", { children: "Suction" }),
							t.suction_level
						]
					}),
					/* @__PURE__ */ Y("span", {
						title: "Water",
						children: [
							/* @__PURE__ */ Y("ha-icon", { icon: "mdi:water" }),
							/* @__PURE__ */ Y("strong", { children: "Water" }),
							t.water_volume
						]
					})
				]
			}) : null
		]
	});
};
//#endregion
//#region src/sections/ScheduleSection.tsx
at();
var Gy = ({ item: e, busy: t, onToggleDay: n, onToggleEnabled: r, onTimeChange: i, onRemove: a, onFocusSelect: o }) => {
	let { attributes: s, listeners: c, setActivatorNodeRef: l, setNodeRef: u, transform: d, transition: f } = ro({ id: e.id }), p = Cn(e), m = {
		transform: hr.Transform.toString(d),
		transition: f
	}, h = (t) => {
		if (!Array.isArray(t)) return;
		let r = _n.map(([e]) => e).find((e) => p.includes(e) !== t.includes(e)) ?? null;
		r !== null && n(e.id, r);
	};
	return /* @__PURE__ */ Y("li", {
		ref: u,
		style: m,
		...s,
		className: "ha-vacuum-scheduler-schedule-item",
		"aria-label": `Reorder schedule ${e.id}`,
		role: "listitem",
		children: [
			/* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-drag-handle",
				ref: l,
				...c,
				type: "button",
				"aria-label": "Reorder schedule",
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y(Ig, {
				ariaLabel: "Schedule enabled",
				className: "ha-vacuum-scheduler-schedule-enabled",
				disabled: t,
				checked: e.enabled,
				onChange: (t) => r(e.id, t)
			}),
			/* @__PURE__ */ Y(F_, {
				ariaLabel: "Schedule days",
				className: "ha-vacuum-scheduler-schedule-days",
				disabled: t,
				multiple: !0,
				options: _n.map(([e, t]) => ({
					content: t,
					value: e
				})),
				value: p,
				onChange: h
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-schedule-time",
				role: "group",
				"aria-label": "Schedule time",
				children: [
					/* @__PURE__ */ Y("input", {
						"aria-label": "Schedule hour",
						disabled: t,
						inputMode: "numeric",
						maxLength: 2,
						pattern: "[0-9]*",
						type: "text",
						value: Tn(e.time, "hour"),
						onFocus: o,
						onChange: (t) => i(e.id, "hour", t.currentTarget.value)
					}),
					/* @__PURE__ */ Y("span", { children: ":" }),
					/* @__PURE__ */ Y("input", {
						"aria-label": "Schedule minute",
						disabled: t,
						inputMode: "numeric",
						maxLength: 2,
						pattern: "[0-9]*",
						type: "text",
						value: Tn(e.time, "minute"),
						onFocus: o,
						onChange: (t) => i(e.id, "minute", t.currentTarget.value)
					})
				]
			}),
			/* @__PURE__ */ Y(ov, {
				content: "Remove schedule",
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-delete-btn",
					disabled: t,
					"aria-label": "Remove schedule",
					type: "button",
					onClick: () => a(e.id),
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:delete" })
				})
			})
		]
	});
}, Ky = ({ showHeading: e = !0 }) => {
	let { actions: t } = Hn(), n = Un((e) => e.schedulerState?.schedule ?? []), r = Un((e) => e.loading), [i, a] = U(n);
	W(() => {
		a(n.map((e) => ({
			...e,
			days: [...e.days]
		})));
	}, [n]);
	let o = jr(Ar(Ni), Ar(Oi, { coordinateGetter: so })), s = q((e) => {
		let { active: n, over: r } = e;
		r && n.id !== r.id && a((e) => {
			let i = e.findIndex((e) => e.id === n.id), a = e.findIndex((e) => e.id === r.id);
			if (i === -1 || a === -1 || i === a) return e;
			let o = [...e], [s] = o.splice(i, 1);
			return o.splice(a, 0, s), t.schedule.reorderSchedule(n.id, r.id), o;
		});
	}, [t]), c = q((e, n) => {
		t.schedule.toggleScheduleDay(e, n);
	}, [t]), l = q((e, n) => {
		t.schedule.updateScheduleEnabled(e, n);
	}, [t]), u = q((e, n, r) => {
		t.schedule.updateScheduleTimePart(e, n, r);
	}, [t]), d = q((e) => {
		t.schedule.removeSchedule(e);
	}, [t]), f = q((e) => {
		e.currentTarget.select();
	}, []);
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "schedule-section",
		children: [e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-section-head",
			children: [/* @__PURE__ */ Y("h3", { children: "Schedule" }), /* @__PURE__ */ Y(ov, {
				content: "Add schedule",
				children: /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-add-btn",
					disabled: r,
					"aria-label": "Add schedule",
					type: "button",
					onClick: () => void t.schedule.addSchedule(),
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
				})
			})]
		}) : null, /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-schedule-list",
			children: i.length === 0 ? /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-plus" }), /* @__PURE__ */ Y("strong", { children: "No schedule yet" })]
			}) : /* @__PURE__ */ Y(ka, {
				sensors: o,
				collisionDetection: zr,
				onDragEnd: s,
				children: /* @__PURE__ */ Y(Ya, {
					items: i.map((e) => e.id),
					strategy: Ga,
					children: /* @__PURE__ */ Y("ul", {
						className: "ha-vacuum-scheduler-schedule-rows",
						role: "list",
						"aria-label": "Schedule entries",
						children: i.map((e) => /* @__PURE__ */ Y(Gy, {
							item: e,
							busy: r,
							onToggleDay: c,
							onToggleEnabled: l,
							onTimeChange: u,
							onRemove: d,
							onFocusSelect: f
						}, e.id))
					})
				})
			})
		})]
	});
};
//#endregion
//#region src/sections/CleaningPlanSettingsView.tsx
at();
var qy = ({ busy: e, position: t, room: n }) => {
	let { attributes: r, listeners: i, setActivatorNodeRef: a, setNodeRef: o, transform: s, transition: c } = ro({
		disabled: e,
		id: n.id
	});
	return /* @__PURE__ */ Y("div", {
		ref: o,
		"aria-label": `${n.name}, room position ${t}`,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-settings-order-row",
		role: "listitem",
		style: {
			transform: hr.Transform.toString(s),
			transition: c
		},
		children: [/* @__PURE__ */ Y("button", {
			ref: a,
			"aria-label": `Reorder ${n.name}`,
			className: "ha-vacuum-scheduler-drag-handle ha-vacuum-scheduler-sort-handle",
			disabled: e,
			type: "button",
			...r,
			...i,
			children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-timeline-copy",
			children: /* @__PURE__ */ Y("strong", { children: n.name })
		})]
	});
}, Jy = ({ notice: e, onBack: t }) => {
	let { actions: n } = Hn(), r = Un((e) => e.schedulerState), i = Un((e) => e.loading), [a, o] = U("rooms"), [s, c] = U(!1), l = jr(Ar(Ni, { activationConstraint: { distance: 6 } }), Ar(Oi, { coordinateGetter: so })), u = r?.rooms ?? [], d = r?.room_order ?? [], f = K(() => y_(u, d), [d, u]), p = f.map((e) => e.id);
	return s ? /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(v_, {
				onBack: () => c(!1),
				title: "Reorder rooms"
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [e, f.length === 0 ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-search" }), /* @__PURE__ */ Y("strong", { children: "No rooms configured" })]
				}) : /* @__PURE__ */ Y(ka, {
					collisionDetection: zr,
					sensors: l,
					onDragEnd: (e) => {
						if (i || !e.over || e.active.id === e.over.id) return;
						let t = p.findIndex((t) => t === e.active.id), r = p.findIndex((t) => t === e.over?.id);
						t !== -1 && r !== -1 && n.updateRoomOrder(Ra(p, t, r));
					},
					children: /* @__PURE__ */ Y(Ya, {
						items: p,
						strategy: Ga,
						children: /* @__PURE__ */ Y("div", {
							"aria-label": "Room display order",
							className: "ha-vacuum-scheduler-timeline-list",
							role: "list",
							children: f.map((e, t) => /* @__PURE__ */ Y(qy, {
								busy: i,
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
					onClick: () => c(!1),
					children: "Done"
				})
			})
		]
	}) : /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [/* @__PURE__ */ Y(v_, {
			actions: a === "rooms" && f.length > 1 ? /* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-action-button",
				type: "button",
				onClick: () => c(!0),
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:sort" }), "Reorder"]
			}) : a === "schedule" ? /* @__PURE__ */ Y(ov, {
				content: "Add schedule",
				children: /* @__PURE__ */ Y("button", {
					"aria-label": "Add schedule",
					className: "ha-vacuum-scheduler-add-btn",
					disabled: i,
					type: "button",
					onClick: () => void n.schedule.addSchedule(),
					children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
				})
			}) : void 0,
			onBack: t,
			title: "Settings"
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-view-scroll",
			children: [
				e,
				/* @__PURE__ */ Y(F_, {
					ariaLabel: "Scheduler settings",
					className: "ha-vacuum-scheduler-settings-tabs",
					options: [
						{
							content: "Rooms",
							value: "rooms"
						},
						{
							content: "Schedule",
							value: "schedule"
						},
						{
							content: "Preferences",
							value: "preferences"
						}
					],
					value: a,
					onChange: (e) => {
						Array.isArray(e) || o(e);
					}
				}),
				a === "rooms" ? /* @__PURE__ */ Y("section", {
					className: "ha-vacuum-scheduler-settings-rooms",
					"data-layout-id": "rooms-section",
					children: /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-rooms",
						children: f.length === 0 ? /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
							children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-search" }), /* @__PURE__ */ Y("strong", { children: "No rooms configured" })]
						}) : f.map((e) => /* @__PURE__ */ Y(Wy, {
							kind: "settings",
							loading: i,
							room: e,
							onUpdateRoom: (e, t) => void n.updateRoom(e, t),
							onUpdateRoomValue: (e, t, r) => void n.updateRoomValue(e, t, r)
						}, e.id))
					})
				}) : a === "schedule" ? /* @__PURE__ */ Y(Ky, { showHeading: !1 }) : /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-settings-preferences",
					children: [/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-preference-row",
						children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("strong", { children: "Automation" }), /* @__PURE__ */ Y("span", { children: "Run enabled schedules automatically" })] }), /* @__PURE__ */ Y(Ig, {
							ariaLabel: "Automatic cleaning",
							checked: r?.enabled ?? !1,
							disabled: i,
							onChange: (e) => void n.updateGlobal({ enabled: e })
						})]
					}), /* @__PURE__ */ Y(lv, { showHeading: !1 })]
				})
			]
		})]
	});
}, Yy = {
	Battery: "mdi:battery",
	Dock: "mdi:ev-station",
	Fan: "mdi:fan",
	Flag: "mdi:flag",
	Mode: "mdi:robot-vacuum",
	"Mop pad": "mdi:water-check",
	State: "mdi:information-outline",
	Water: "mdi:water",
	Error: "mdi:alert-circle"
}, Xy = ({ showHeading: e = !0 }) => {
	let t = Nn(Un((e) => e.schedulerState));
	return /* @__PURE__ */ Y("section", { children: [e ? /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-section-head",
		children: /* @__PURE__ */ Y("h3", { children: "Vacuum status" })
	}) : null, /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-vacuum-status-grid",
		children: t.map(([e, t]) => /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-status-chip",
			children: [/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-status-chip-label",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: Yy[e] ?? "mdi:circle-small" }), /* @__PURE__ */ Y("strong", { children: e })]
			}), /* @__PURE__ */ Y("span", { children: t })]
		}, e))
	})] });
};
//#endregion
//#region src/sections/VacuumSchedulerCardContent.tsx
at();
var Zy = ({ config: e }) => {
	let { actions: t } = Hn(), n = Un((e) => e.config), r = Un((e) => e.selectedSchedulerId), i = Un((e) => e.schedulerState), a = Un((e) => e.loading), o = Un((e) => e.errorMessage), s = K(() => e === void 0 ? n : b(e), [e, n]), c = G(null), l = G(0), [u, d] = U({ kind: "main" }), [f, p] = U("due"), [m, h] = U([]), [g, _] = U([]), [v, y] = U(null), [x, S] = U(!1), [C, w] = U(!1), [T, E] = U();
	W(() => {
		d({ kind: "main" }), p("due"), h([]), _([]), y(null), S(!1), w(!1), E(void 0);
	}, [i?.scheduler_id ?? r ?? s.selected_scheduler_id ?? "default"]), W(() => {
		!o && !i?.last_error && !i?.vacuum_status?.error && E(void 0);
	}, [
		o,
		i?.last_error,
		i?.vacuum_status?.error
	]), Ne(() => {
		if (u.kind !== "main") return;
		let e = c.current;
		if (!e) return;
		let t = () => y(e.getBoundingClientRect().height);
		t();
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, [u.kind]);
	let O = y_(i?.rooms ?? [], i?.room_order ?? []), k = new Set(i?.due_room_ids ?? []), A = O.filter((e) => e.due || k.has(e.id)), j = i?.active_run ?? null, M = j?.steps.find((e) => e.step_id === j.current_step_id), N = j?.steps.filter((e) => e.status === "pending").length ?? 0, P = i?.vacuum_status?.battery_level ? `${i.vacuum_status.battery_level}% battery` : "battery unknown", ee = o?.trim().toLowerCase(), F = ee && ee !== "unknown" && ee !== "none" && ee !== "no error" ? o : void 0, te = i?.vacuum_status?.error, I = te?.trim().toLowerCase(), L = I && I !== "unknown" && I !== "none" && I !== "no error" ? te : void 0, ne = i?.last_error ?? void 0, R = ne?.trim().toLowerCase(), z = L ?? (R && R !== "unknown" && R !== "none" && R !== "no error" ? ne : void 0), re = F ?? z, B = re !== void 0 && T !== re, V = j?.status === "waiting_for_charge", ie = j?.status === "paused" || j?.status === "paused_at_home", ae = i?.vacuum_status?.state, oe = j?.status === "home_requested" && (ae === "paused" || ae === "error" || ae === "errored"), se = j?.status === "pause_requested" || j?.status === "resume_requested" || j?.status === "home_requested" && !oe || j?.status === "cancel_requested", ce = oe || ie || ae === "paused" || ae === "error" || ae === "errored", le = V ? "Waiting for full charge" : B ? "Needs attention" : j ? ie ? "Paused" : j.status === "pause_requested" ? "Pausing" : j.status === "home_requested" ? "Returning home" : j.status === "resume_requested" ? "Resuming" : j.status === "cancel_requested" ? "Cancelling" : M ? "Cleaning" : N > 0 ? "Preparing next" : "Finishing" : "Ready", ue = j ? `${le}${M ? ` in ${M.room_name}` : ""} · ${P}` : void 0, de = i?.enabled ? i.next_scheduled ? new Intl.DateTimeFormat(void 0, {
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		month: "short"
	}).format(new Date(i.next_scheduled)) : "Not scheduled" : "Automation off", fe = i?.dismissed_today || C;
	W(() => {
		S(!1);
	}, [j?.run_id]);
	let H = B ? /* @__PURE__ */ Y(__, {
		active: j !== null,
		message: j && z === re ? `${re}. The queue remains unchanged.` : re,
		title: j && z === re ? "Vacuum needs attention" : "Scheduler unavailable",
		onDismiss: () => {
			o && t.dismissError(), E(re);
		},
		onResume: j && z === re && !se && !V && ce ? () => void t.resumeActiveRun() : void 0,
		onSendHome: j && !se && j.status !== "paused_at_home" ? () => void t.sendVacuumHome() : void 0
	}) : null, pe = (e) => e.map((e) => (l.current += 1, {
		draftId: `plan-step-${l.current}`,
		step: e
	})), me = (e) => {
		p(e), h([]), _(e === "due" ? A.map((e) => e.id) : []), d({
			intent: e,
			kind: "room-picker"
		});
	}, he = async (e) => {
		let n = await t.previewPlan([...g]);
		if (n.length === 0) return;
		let r = pe(n);
		e === "plan-add" ? h((e) => [...e, ...r]) : (p(e), h(r)), _([]), d({ kind: "plan" });
	}, ge = (e) => {
		h((t) => {
			let n = t.findIndex((t) => t.draftId === e);
			if (n === -1) return t;
			let r = t[n];
			if (t.filter((e) => e.step.kind === "mop" && e.step.room_id === r.step.room_id).length >= 2) return t;
			let i = O.find((e) => e.id === r.step.room_id);
			if (!i) return t;
			l.current += 1;
			let a = [...t];
			return a.splice(n + 1, 0, {
				draftId: `plan-step-${l.current}`,
				step: {
					kind: "mop",
					room_id: r.step.room_id,
					water_volume: r.step.kind === "mop" ? r.step.water_volume : i.water_volume
				}
			}), a;
		});
	}, _e = async () => {
		let e = m.map((e) => e.step);
		(f === "append" ? await t.appendSteps(e) : await t.startPlan(f, e)) && (h([]), _([]), d({ kind: "main" }));
	};
	return /* @__PURE__ */ Y("div", {
		ref: c,
		className: "ha-vacuum-scheduler-card ha-vacuum-scheduler-cleaning-plan-card",
		"data-layout-id": "card-root",
		"data-secondary-view": u.kind === "main" ? void 0 : "true",
		style: u.kind === "main" || v === null ? void 0 : { minHeight: `${v}px` },
		children: [u.kind === "main" ? i ? /* @__PURE__ */ Y(D, { children: [
			/* @__PURE__ */ Y(Kg, {
				onOpenSettings: () => d({ kind: "settings" }),
				onOpenStatus: () => d({ kind: "status" }),
				subtitle: ue,
				title: s.title ?? "Vacuum Scheduler"
			}),
			H,
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-plan-summary",
				children: [/* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("ha-icon", { icon: B ? "mdi:alert-circle-outline" : j ? "mdi:robot-vacuum" : "mdi:check-circle-outline" }), /* @__PURE__ */ Y("strong", { children: le })] }), /* @__PURE__ */ Y("span", { children: j ? `${N} queued` : `${i.vacuum_status?.state ?? "Idle"} · ${P}` })]
			}),
			/* @__PURE__ */ Y(x_, {
				onAddRooms: () => {
					p("append"), h([]), _([]), d({
						intent: "append",
						kind: "room-picker"
					});
				},
				onCancel: () => S(!0),
				onCleanCustom: () => me("custom"),
				onCleanDue: () => me("due")
			}),
			j === null ? /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-next-cleanup",
				children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("span", { children: "Next cleanup" }), /* @__PURE__ */ Y("strong", { children: de })] }), i.enabled && i.next_scheduled && A.length > 0 ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: a || fe,
					type: "button",
					onClick: () => {
						t.dismissToday().then((e) => {
							e && w(!0);
						});
					},
					children: fe ? "Skipped today" : "Skip today"
				}) : null]
			}) : null
		] }) : /* @__PURE__ */ Y(D, { children: [
			/* @__PURE__ */ Y(Kg, {
				onOpenSettings: () => d({ kind: "settings" }),
				onOpenStatus: () => d({ kind: "status" }),
				subtitle: "Scheduler unavailable",
				title: s.title ?? "Vacuum Scheduler"
			}),
			H,
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-empty",
				children: a ? "Loading" : "Vacuum Scheduler is not configured."
			})
		] }) : (() => {
			if (u.kind === "status") return /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-frame",
				children: [/* @__PURE__ */ Y(v_, {
					onBack: () => d({ kind: "main" }),
					title: "Vacuum status"
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-view-scroll",
					children: [H, /* @__PURE__ */ Y(Xy, { showHeading: !1 })]
				})]
			});
			if (u.kind === "settings") return /* @__PURE__ */ Y(Jy, {
				notice: H,
				onBack: () => d({ kind: "main" })
			});
			if (u.kind === "room-picker") {
				let e = m.reduce((e, t) => e.includes(t.step.room_id) ? e : [...e, t.step.room_id], []), t = j?.steps.reduce((e, t) => e.includes(t.room_id) ? e : [...e, t.room_id], []) ?? [];
				return /* @__PURE__ */ Y(L_, {
					busy: a,
					excludedRoomIds: u.intent === "plan-add" ? [...new Set([...e, ...f === "append" ? t : []])] : u.intent === "append" ? t : [],
					notice: H,
					rooms: O,
					selectedRoomIds: g,
					title: u.intent === "append" ? "Add rooms to queue" : u.intent === "plan-add" ? "Add rooms to plan" : u.intent === "due" ? "Clean due rooms" : "Custom clean",
					onBack: () => {
						_([]), d(u.intent === "plan-add" ? { kind: "plan" } : { kind: "main" });
					},
					onReview: () => void he(u.intent),
					onSelectedRoomIdsChange: _
				});
			}
			if (u.kind === "task-settings") {
				let e = O.find((e) => e.id === u.draft.room_id)?.name ?? u.draft.room_id;
				return /* @__PURE__ */ Y(B_, {
					draft: u.draft,
					notice: H,
					roomName: e,
					onApply: () => {
						h((e) => e.map((e) => e.draftId === u.draftId ? {
							...e,
							step: u.draft
						} : e)), d({ kind: "plan" });
					},
					onBack: () => d({ kind: "plan" }),
					onChange: (e) => d({
						...u,
						draft: e
					})
				});
			}
			return u.kind === "plan" ? /* @__PURE__ */ Y(z_, {
				busy: a,
				entries: m,
				notice: H,
				rooms: O,
				submitLabel: f === "append" ? "Add to queue" : "Start cleaning",
				title: f === "append" ? "Add to queue" : f === "due" ? "Due cleaning plan" : "Custom cleaning plan",
				onAddMopPass: ge,
				onAddRooms: () => {
					_([]), d({
						intent: "plan-add",
						kind: "room-picker"
					});
				},
				onBack: () => {
					_(m.reduce((e, t) => e.includes(t.step.room_id) ? e : [...e, t.step.room_id], [])), d({
						intent: f,
						kind: "room-picker"
					});
				},
				onEdit: (e) => d({
					draft: e.step,
					draftId: e.draftId,
					kind: "task-settings"
				}),
				onRemove: (e) => h((t) => t.filter((t) => t.draftId !== e)),
				onReorder: (e) => {
					let t = new Map(m.map((e) => [e.draftId, e]));
					h(e.flatMap((e) => {
						let n = t.get(e);
						return n ? [n] : [];
					}));
				},
				onSubmit: () => void _e()
			}) : null;
		})(), /* @__PURE__ */ Y(g_, {
			busy: a,
			confirmLabel: "Cancel cleaning",
			container: c.current,
			description: "The current run will stop and pending queue steps will not be cleaned.",
			open: x,
			title: "Cancel cleaning?",
			onConfirm: async () => {
				await t.cancelActiveRun() && S(!1);
			},
			onOpenChange: S
		})]
	});
}, Qy = p({
	assertConfig: x,
	styles: ln,
	styleId: "vacuum-scheduler-card",
	connected: (e, t) => {
		let n = b(t.config), r = new mn(t.hass ?? {}, n);
		e.__vacuumSchedulerBackend = r, e.__vacuumSchedulerCardConfig = n, e.__vacuumSchedulerStore = Bn(r);
	},
	hassChanged: (e, t) => {
		e.__vacuumSchedulerBackend.updateHass(t.hass);
	},
	disconnected: (e) => {
		e.__reactRoot?.unmount(), e.__vacuumSchedulerStore?.dispose(), delete e.__reactRoot, delete e.__vacuumSchedulerBackend, delete e.__vacuumSchedulerCardConfig, delete e.__vacuumSchedulerStore;
	},
	render: (e, t) => {
		let n = e.querySelector(":scope > div");
		n || (n = document.createElement("div"), e.appendChild(n)), e.__reactRoot ||= cn(n), e.__reactRoot.render(/* @__PURE__ */ Y("ha-card", {
			"data-layout-id": "card-shell",
			children: /* @__PURE__ */ Y(Vn, {
				store: e.__vacuumSchedulerStore,
				children: /* @__PURE__ */ Y(Zy, { config: e.__vacuumSchedulerCardConfig })
			})
		}));
	}
}), $y = class extends Qy {
	static getConfigElement() {
		return customElements.get("vacuum-scheduler-card-editor") || customElements.define(Wg, Gg), document.createElement(Wg);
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
		return { type: m };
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
}, eb = {
	description: "Vacuum Scheduler room cadence and Dreame run control card.",
	documentationURL: "https://github.com/tarik02/ha-vacuum-scheduler-integration",
	name: "Vacuum Scheduler Card",
	type: h
};
u(h, $y), d(eb);
//#endregion
export { h as CARD_TAG_NAME, m as CARD_TYPE, g as DEFAULT_FEATURE_LAYOUT, $y as VacuumSchedulerCard, x as assertVacuumSchedulerCardConfig, dn as fetchSchedulerList, un as fetchSchedulerState, b as normalizeVacuumSchedulerCardConfig, fn as sendSchedulerCommand };
