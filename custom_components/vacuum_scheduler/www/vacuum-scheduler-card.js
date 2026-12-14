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
		_config;
		_hass;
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
// node_modules/.pnpm/valibot@1.6.0_typescript@7.0.2/node_modules/valibot/dist/index.mjs
var m = {
	lang: void 0,
	message: void 0,
	abortEarly: void 0,
	abortPipeEarly: void 0
};
/* @__NO_SIDE_EFFECTS__ */
function h(e) {
	return e ? {
		lang: e?.lang ?? void 0,
		message: e?.message,
		abortEarly: e?.abortEarly ?? void 0,
		abortPipeEarly: e?.abortPipeEarly ?? void 0
	} : m;
}
/* @__NO_SIDE_EFFECTS__ */
function g(e) {
	let t = typeof e;
	return t === "string" ? `"${e}"` : t === "number" || t === "bigint" || t === "boolean" ? `${e}` : t === "object" || t === "function" ? (e && Object.getPrototypeOf(e)?.constructor?.name) ?? "null" : t;
}
function _(e, t, n, r, i) {
	let a = i && "input" in i ? i.input : n.value, o = i?.expected ?? e.expects ?? null, s = i?.received ?? /* @__PURE__ */ g(a), c = {
		kind: e.kind,
		type: e.type,
		input: a,
		expected: o,
		received: s,
		message: `Invalid ${t}: ${o ? `Expected ${o} but r` : "R"}eceived ${s}`,
		requirement: e.requirement,
		path: i?.path,
		issues: i?.issues,
		lang: r.lang,
		abortEarly: r.abortEarly,
		abortPipeEarly: r.abortPipeEarly
	}, l = e.kind === "schema", u = i?.message ?? e.message ?? (e.reference, c.lang, void 0) ?? (l ? (c.lang, void 0) : null) ?? r.message ?? (c.lang, void 0);
	u !== void 0 && (c.message = typeof u == "function" ? u(c) : u), l && (n.typed = !1), n.issues ? n.issues.push(c) : n.issues = [c];
}
/* @__NO_SIDE_EFFECTS__ */
function v(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
/* @__NO_SIDE_EFFECTS__ */
function y(e, t) {
	let n = [...new Set(e)];
	return n.length > 1 ? `(${n.join(` ${t} `)})` : n[0] ?? "never";
}
function b(e) {
	return e["~standard"] = {
		version: 1,
		vendor: "valibot",
		validate: (t) => e["~run"]({ value: t }, /* @__PURE__ */ h())
	}, e;
}
var x = class extends Error {
	constructor(e) {
		super(e[0].message), this.name = "ValiError", this.issues = e;
	}
};
/* @__NO_SIDE_EFFECTS__ */
function S(e) {
	return e instanceof x;
}
/* @__NO_SIDE_EFFECTS__ */
function C(e, t) {
	return {
		kind: "validation",
		type: "check",
		reference: C,
		async: !1,
		expects: null,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && _(this, "input", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function w(e) {
	return {
		kind: "validation",
		type: "integer",
		reference: w,
		async: !1,
		expects: null,
		requirement: Number.isInteger,
		message: e,
		"~run"(e, t) {
			return e.typed && !this.requirement(e.value) && _(this, "integer", e, t), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function T(e, t) {
	return {
		kind: "validation",
		type: "max_value",
		reference: T,
		async: !1,
		expects: `<=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ g(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value <= this.requirement) && _(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ g(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function E(e, t) {
	return {
		kind: "validation",
		type: "min_value",
		reference: E,
		async: !1,
		expects: `>=${e instanceof Date ? e.toJSON() : /* @__PURE__ */ g(e)}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !(e.value >= this.requirement) && _(this, "value", e, t, { received: e.value instanceof Date ? e.value.toJSON() : /* @__PURE__ */ g(e.value) }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function D(e) {
	return {
		kind: "validation",
		type: "non_empty",
		reference: D,
		async: !1,
		expects: "!0",
		message: e,
		"~run"(e, t) {
			return e.typed && e.value.length === 0 && _(this, "length", e, t, { received: "0" }), e;
		}
	};
}
/* @__NO_SIDE_EFFECTS__ */
function O(e, t) {
	return {
		kind: "validation",
		type: "regex",
		reference: O,
		async: !1,
		expects: `${e}`,
		requirement: e,
		message: t,
		"~run"(e, t) {
			return e.typed && !this.requirement.test(e.value) && _(this, "format", e, t), e;
		}
	};
}
var k = { abortEarly: !0 };
/* @__NO_SIDE_EFFECTS__ */
function A(e, t, n) {
	return typeof e.fallback == "function" ? e.fallback(t, n) : e.fallback;
}
/* @__NO_SIDE_EFFECTS__ */
function j(e, t, n) {
	return typeof e.default == "function" ? e.default(t, n) : e.default;
}
/* @__NO_SIDE_EFFECTS__ */
function M(e, t) {
	return b({
		kind: "schema",
		type: "array",
		reference: M,
		expects: "Array",
		async: !1,
		item: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (Array.isArray(n)) {
				e.typed = !0, e.value = [];
				for (let r = 0; r < n.length; r++) {
					let i = n[r], a = this.item["~run"]({ value: i }, t);
					if (a.issues) {
						let o = {
							type: "array",
							origin: "value",
							input: n,
							key: r,
							value: i
						};
						for (let t of a.issues) t.path ? t.path.unshift(o) : t.path = [o], e.issues?.push(t);
						if (e.issues ||= a.issues, t.abortEarly) {
							e.typed = !1;
							break;
						}
					}
					a.typed || (e.typed = !1), e.value.push(a.value);
				}
			} else _(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function N(e) {
	return b({
		kind: "schema",
		type: "boolean",
		reference: N,
		expects: "boolean",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "boolean" ? e.typed = !0 : _(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function P(e, t) {
	return b({
		kind: "schema",
		type: "literal",
		reference: P,
		expects: /* @__PURE__ */ g(e),
		async: !1,
		literal: e,
		message: t,
		"~run"(e, t) {
			return /* @__PURE__ */ v(e.value, this.literal) ? e.typed = !0 : _(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function F(e, t) {
	return b({
		kind: "schema",
		type: "nullable",
		reference: F,
		expects: `(${e.expects} | null)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === null && (this.default !== void 0 && (e.value = /* @__PURE__ */ j(this, e, t)), e.value === null) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function I(e, t) {
	return b({
		kind: "schema",
		type: "nullish",
		reference: I,
		expects: `(${e.expects} | null | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return (e.value === null || e.value === void 0) && (this.default !== void 0 && (e.value = /* @__PURE__ */ j(this, e, t)), e.value === null || e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ee(e) {
	return b({
		kind: "schema",
		type: "number",
		reference: ee,
		expects: "number",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "number" && !isNaN(e.value) ? e.typed = !0 : _(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function L(e, t) {
	return b({
		kind: "schema",
		type: "object",
		reference: L,
		expects: "Object",
		async: !1,
		entries: e,
		message: t,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				e.typed = !0, e.value = {};
				for (let r in this.entries) {
					let i = this.entries[r], a = r in n;
					if (a || (i.type === "exact_optional" || i.type === "optional" || i.type === "nullish") && i.default !== void 0) {
						let o = a ? n[r] : /* @__PURE__ */ j(i), s = i["~run"]({ value: o }, t);
						if (s.issues) {
							let i = {
								type: "object",
								origin: "value",
								input: n,
								key: r,
								value: o
							};
							for (let t of s.issues) t.path ? t.path.unshift(i) : t.path = [i], e.issues?.push(t);
							if (e.issues ||= s.issues, t.abortEarly) {
								e.typed = !1;
								break;
							}
						}
						s.typed || (e.typed = !1), e.value[r] = s.value;
					} else if (i.fallback !== void 0) e.value[r] = /* @__PURE__ */ A(i);
					else if (i.type !== "exact_optional" && i.type !== "optional" && i.type !== "nullish" && (_(this, "key", e, t, {
						input: void 0,
						expected: `"${r}"`,
						path: [{
							type: "object",
							origin: "key",
							input: n,
							key: r,
							value: n[r]
						}]
					}), t.abortEarly)) break;
				}
			} else _(this, "type", e, t);
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function te(e, t) {
	return b({
		kind: "schema",
		type: "optional",
		reference: te,
		expects: `(${e.expects} | undefined)`,
		async: !1,
		wrapped: e,
		default: t,
		"~run"(e, t) {
			return e.value === void 0 && (this.default !== void 0 && (e.value = /* @__PURE__ */ j(this, e, t)), e.value === void 0) ? (e.typed = !0, e) : this.wrapped["~run"](e, t);
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function R(e, t) {
	return b({
		kind: "schema",
		type: "picklist",
		reference: R,
		expects: /* @__PURE__ */ y(e.map(g), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			return this.options.includes(e.value) ? e.typed = !0 : _(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function z(e) {
	return b({
		kind: "schema",
		type: "string",
		reference: z,
		expects: "string",
		async: !1,
		message: e,
		"~run"(e, t) {
			return typeof e.value == "string" ? e.typed = !0 : _(this, "type", e, t), e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function B(e) {
	let t;
	if (e) for (let n of e) if (t) for (let e of n.issues) t.push(e);
	else t = n.issues;
	return t;
}
/* @__NO_SIDE_EFFECTS__ */
function ne(e, t) {
	return b({
		kind: "schema",
		type: "union",
		reference: ne,
		expects: /* @__PURE__ */ y(e.map((e) => e.expects), "|"),
		async: !1,
		options: e,
		message: t,
		"~run"(e, t) {
			let n, r, i;
			for (let a of this.options) {
				let o = a["~run"]({ value: e.value }, t);
				if (o.typed) {
					if (o.issues) r ? r.push(o) : r = [o];
					else {
						n = o;
						break;
					}
				} else i ? i.push(o) : i = [o];
			}
			if (n) return n;
			if (r) {
				if (r.length === 1) return r[0];
				_(this, "type", e, t, { issues: /* @__PURE__ */ B(r) }), e.typed = !0;
			} else if (i?.length === 1) return i[0];
			else _(this, "type", e, t, { issues: /* @__PURE__ */ B(i) });
			return e;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function re(e, t, n) {
	return b({
		kind: "schema",
		type: "variant",
		reference: re,
		expects: "Object",
		async: !1,
		key: e,
		options: t,
		message: n,
		"~run"(e, t) {
			let n = e.value;
			if (n && typeof n == "object") {
				let r, i = 0, a = this.key, o = [], s = (e, c) => {
					for (let l of e.options) {
						if (l.type === "variant") s(l, new Set(c).add(l.key));
						else {
							let e = !0, s = 0;
							for (let t of c) {
								let r = l.entries[t];
								if (t in n ? r["~run"]({
									typed: !1,
									value: n[t]
								}, k).issues : r.type !== "exact_optional" && r.type !== "optional" && r.type !== "nullish") {
									e = !1, a !== t && (i < s || i === s && t in n && !(a in n)) && (i = s, a = t, o = []), a === t && o.push(l.entries[t].expects);
									break;
								}
								s++;
							}
							if (e) {
								let e = l["~run"]({ value: n }, t);
								(!r || !r.typed && e.typed) && (r = e);
							}
						}
						if (r && !r.issues) break;
					}
				};
				if (s(this, /* @__PURE__ */ new Set([this.key])), r) return r;
				_(this, "type", e, t, {
					input: n[a],
					expected: /* @__PURE__ */ y(o, "|"),
					path: [{
						type: "object",
						origin: "value",
						input: n,
						key: a,
						value: n[a]
					}]
				});
			} else _(this, "type", e, t);
			return e;
		}
	});
}
function V(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ h(n));
	if (r.issues) throw new x(r.issues);
	return r.value;
}
/* @__NO_SIDE_EFFECTS__ */
function ie(...e) {
	return b({
		...e[0],
		pipe: e,
		"~run"(t, n) {
			for (let r of e) if (r.kind !== "metadata") {
				if (t.issues && (r.kind === "schema" || r.kind === "transformation")) {
					t.typed = !1;
					break;
				}
				t.issues && (n.abortEarly || n.abortPipeEarly) || (t = r["~run"](t, n));
			}
			return t;
		}
	});
}
/* @__NO_SIDE_EFFECTS__ */
function ae(e, t, n) {
	let r = e["~run"]({ value: t }, /* @__PURE__ */ h(n));
	return {
		typed: r.typed,
		success: !r.issues,
		output: r.value,
		issues: r.issues
	};
}
// src/card-config.ts
var oe = "custom:vacuum-scheduler-card", se = "vacuum-scheduler-card";
function ce(e) {
	let t = typeof e?.selected_scheduler_id == "string" ? e.selected_scheduler_id.trim() : void 0;
	return {
		type: oe,
		...e ?? {},
		selected_scheduler_id: t && t.length > 0 ? t : void 0
	};
}
var le = (e) => {
	let t = e + " must be a non-empty string.";
	return /* @__PURE__ */ te(/* @__PURE__ */ ie(/* @__PURE__ */ z(t), /* @__PURE__ */ O(/\S/, t)));
}, ue = /* @__PURE__ */ L({
	type: /* @__PURE__ */ P(oe, `Card type must be "${oe}".`),
	title: le("title"),
	selected_scheduler_id: le("selected_scheduler_id")
}, "Configuration should be an object.");
function de(e) {
	V(ue, e);
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/dist/preact.mjs
function fe(e) {
	e && e.parentNode && e.remove();
}
function pe(e, t, n) {
	var r, i, a, o = {}, s = arguments.length;
	for (a in t) a == "key" ? r = t[a] : a == "ref" && typeof e != "function" ? i = t[a] : o[a] = t[a];
	return s > 2 && (o.children = s > 3 ? it.call(arguments, 2) : n), he(e, o, r, i, null);
}
function me(e, t, n) {
	var r, i, a, o = at({}, e.props), s = arguments.length;
	for (a in t) a == "key" ? r = t[a] : a == "ref" && typeof e.type != "function" ? i = t[a] : o[a] = t[a];
	return s > 2 && (o.children = s > 3 ? it.call(arguments, 2) : n), he(e.type, o, r === void 0 ? e.key : r, i === void 0 ? e.ref : i, null);
}
function he(e, t, n, r, i) {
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
		constructor: $e,
		__v: i || ++Ue,
		__i: -1,
		__u: 0
	};
	return !i && H.vnode && H.vnode(a), a;
}
function ge() {
	return { current: null };
}
function _e(e) {
	return e.children;
}
function ve(e, t) {
	this.props = e, this.context = t, this.__g = 0;
}
function ye(e, t) {
	if (t != null) {
		for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) && n.__e) return n.__e;
		if (typeof e.type != "function" || e.props.__P) return null;
	}
	return e.__ && ye(e.__, e.__i + 1);
}
function be(e) {
	(8 & e.__g || (e.__g |= 8, We.push(e), Ke++)) && Ge == H.debounceRendering || ((Ge = H.debounceRendering) || queueMicrotask)(xe);
}
function xe() {
	try {
		for (var e, t, n, r, i, a, o, s = 1; We.length;) if (H.__k && H.__k(), We.length > s && We.sort(qe), e = We.shift(), s = We.length, e && 8 & e.__g && (i = e.__P) && (r = (t = e.__v).__e, a = [], o = [], (n = at({ constructor: $e }, t)).__v = t.__v + 1, H.vnode && H.vnode(n), Ae(i, n, t, e.__n, i.namespaceURI, 32 & t.__u ? [r] : null, a, r || ye(t), 32 & t.__u, o), n.__v = t.__v, n.__.__k[n.__i] = n, Ne(a, n, o), t.__ = t.__e = null, n.__e != r)) for (; (n = n.__) && n.__c && !n.props.__P;) n.__e = null, n.__k.some(function(e) {
			return e && (n.__e = e.__e);
		});
	} finally {
		(Ke = We.length) && (Ge || queueMicrotask)(xe);
	}
}
function Se(e, t, n, r, i, a, o, s, c, l, u) {
	var d, f, p, m, h, g, _, v = r.__k || tt;
	for (rt(t) || (t = [t]), c = Ce(n, t, v, c, g = t.length), d = 0; d < g; d++) (p = n.__k[d]) != null && (f = ~p.__i && v[p.__i] || et, p.__i = d, _ = Ae(e, p, f, i, a, o, s, c, l, u), m = p.__e, (f.ref != p.ref || 8 & f.__u) && (f.ref && Fe(f.ref, null, p, f), p.ref && u.push(p.ref, p.__c || m, p)), h ||= m, !(4 & p.__u) || p.__v && c && c == f.__e && typeof p.type == "function" ? typeof p.type == "function" && _ !== void 0 ? c = _ : m && (c = m.nextSibling) : c = we(p, c, e, !f.__v), f.__ && (f.__ = f.__e = null), p.__u &= -21);
	return n.__e = h, c;
}
function Ce(e, t, n, r, i) {
	var a, o, s, c, l, u, d, f, p, m = n.length, h = m, g = 0, _ = 0, v = e.__k = Array(i);
	for (a = 0; a < i; a++) (o = t[a]) != null && typeof o != "boolean" && typeof o != "function" ? (typeof o != "object" || o.constructor === String ? o = v[a] = he(null, o) : rt(o) ? o = v[a] = he(_e, { children: o }) : o.constructor === $e && o.__b ? o = v[a] = he(o.type, o.props, o.key, o.ref, o.__v) : v[a] = o, c = a + g, o.__ = e, o.__b = e.__b + 1, s = null, ~(l = o.__i = Ee(o, n, c, h)) && (h--, (s = n[l]) && (s.__u |= 2)), s && s.__v ? (o.__u |= 16, l == c - 1 ? g-- : l == c + 1 ? g++ : l != c && (l > c ? g-- : g++, _ = 1)) : (~l || (i > m ? g-- : i < m && g++), typeof o.type != "function" && (o.__u |= 4))) : v[a] = null;
	if (_) {
		for (u = [], d = [], a = 0; a < i; a++) if ((o = v[a]) && 16 & o.__u) {
			for (g = 0, f = u.length; g < f;) u[p = g + f >> 1] < o.__i ? g = p + 1 : f = p;
			u[g] = o.__i, d[a] = g + 1;
		}
		for (g = u.length; a--;) d[a] && (d[a] == g ? g-- : v[a].__u |= 4);
	}
	if (h) for (a = 0; a < m; a++) !(s = n[a]) || 2 & s.__u || (s.__e == r && (r = ye(s)), Ie(s, s));
	return r;
}
function we(e, t, n, r) {
	var i, a, o, s, c;
	if (typeof e.type == "function") {
		if (e.props.__P) return t;
		if (i = e.__k) for (a = 0; a < i.length; a++) (o = i[a]) && (o.__ = e, t = we(o, t, n, !1));
		return t;
	}
	for (t && !t.parentNode && (t = ye(e)) && !t.parentNode && (t = null), s = e.__e, c = t; c && c.nodeType == 8;) c = c.nextSibling;
	for (s != c && (!r && n.moveBefore && s.parentNode ? n.moveBefore(s, t) : n.insertBefore(s, t || null)), t = s; (t &&= t.nextSibling) && t.nodeType == 8 && !t.data.startsWith("$s"););
	return t;
}
function Te(e, t) {
	return t ||= [], e != null && typeof e != "boolean" && (rt(e) ? e.some(function(e) {
		Te(e, t);
	}) : t.push(e)), t;
}
function Ee(e, t, n, r) {
	var i, a = e.key, o = e.type, s = t[n], c = s && !(2 & s.__u);
	if (s === null && a == null || c && a == s.key && o == s.type) return n;
	if (r > +!!c) {
		for (i = n - 1; i >= 0; i--) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
		for (i = n + 1; i < t.length; i++) if ((s = t[i]) && !(2 & s.__u) && a == s.key && o == s.type) return i;
	}
	return -1;
}
function De(e, t, n) {
	n ??= "", t[0] == "-" ? e.setProperty(t, n) : e[t] = n;
}
function Oe(e, t, n, r, i) {
	var a, o;
	if (t == "style") {
		if (typeof n == "string") e.style.cssText = n;
		else {
			if (typeof r == "string" && (e.style.cssText = r = ""), r) for (t in r) n && t in n || De(e.style, t);
			if (n) for (t in n) r && n[t] === r[t] || De(e.style, t, n[t]);
		}
	} else if (t[0] == "o" && t[1] == "n") typeof n != "function" && (n = null), (e.__e ||= {})[t] = n, n && typeof r == "function" || (o = Ze[t] || (Ze[t] = ke(t)), (e.__a ||= {})[t] = Xe, a = t != (t = t.replace(Ye, "$1")), (t = t.slice(2))[0] < "a" && (t = t.toLowerCase()), n ? e.addEventListener(t, o, a) : e.removeEventListener(t, o, a));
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
function ke(e) {
	return function(t) {
		var n = this.__e;
		if (n) {
			if (n = n[e], t[Je] == null) t[Je] = Xe++;
			else if (t[Je] < this.__a[e]) return;
			return n(H.event ? H.event(t) : t);
		}
	};
}
function Ae(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O = t.type;
	if (t.constructor !== $e) return null;
	128 & n.__u && (c = 32 & n.__u, u = n.__c.__z) && (t.__u |= c, d = a = [], u.nodeType == 8 ? s = je(u, a) : a.push(u), s = a[0] || s), (u = H.__b) && u(t);
	e: if (typeof O == "function") {
		f = o.length;
		try {
			if (_ = t.props, v = (u = O.prototype) && u.render, y = (u = O.contextType) && r[u.__c], b = u ? y ? y.props.value : u.__ : r, (p = n.__c) ? (t.__c = p, 2 & p.__g && (p.__g |= 1)) : (v ? t.__c = p = new O(_, b) : (t.__c = p = new ve(_, b), p.constructor = O, p.render = Le), y && y.sub(p), p.state || (p.state = {}), p.__n = r, p.__g |= 8, p.__h = [], p.__k = []), v && (p.__s || (p.__s = p.state), O.getDerivedStateFromProps && (p.__s == p.state && (p.__s = at({}, p.__s)), at(p.__s, O.getDerivedStateFromProps(_, p.__s)))), m = p.props, h = p.state, p.__v = t, n.__c) {
				if (_ !== m && v && !O.getDerivedStateFromProps && p.componentWillReceiveProps && p.componentWillReceiveProps(_, b), t.__v == n.__v && !(8 & p.__g) || !(4 & p.__g) && p.shouldComponentUpdate && !1 === p.shouldComponentUpdate(_, p.__s, b)) {
					t.__v != n.__v && (p.props = _, p.state = p.__s, p.__g &= -9), t.__e = n.__e, t.__k = n.__k, t.__k.some(function(e) {
						e && (e.__ = t);
					}), tt.push.apply(p.__h, p.__k), p.__k = [], p.__h.length && o.push(p), s = ye(n);
					break e;
				}
				p.componentWillUpdate && p.componentWillUpdate(_, p.__s, b), v && p.componentDidUpdate && p.__h.push(function() {
					p.componentDidUpdate(m, h, g);
				});
			} else v && !O.getDerivedStateFromProps && p.componentWillMount && p.componentWillMount(), v && p.componentDidMount && p.__h.push(p.componentDidMount);
			p.context = b, p.props = _, p.__P = e, p.__g &= -5, x = H.__r, S = v ? 1 : 25;
			do
				p.__g &= -9, x && x(t), u = p.render(p.props, p.state = p.__s, p.context);
			while (8 & p.__g && --S);
			v && (tt.push.apply(p.__h, p.__k), p.__k = []), p.state = p.__s, p.getChildContext && (r = at({}, r, p.getChildContext())), v && n.__c && p.getSnapshotBeforeUpdate && (g = p.getSnapshotBeforeUpdate(m, h)), C = u && u.type === _e && u.key == null ? u.props.children : u, _.__P && (u = s, i = (e = _.__P).namespaceURI, c = a = null, n.props && n.props.__P != e && (n.__k.some(function(e) {
				e && Ie(e, e);
			}), n.__k = null), s = n.__k && ye(n, 0)), s = Se(e, C, t, n, r, i, a, o, s, c, l), _.__P && (t.__e = null, s = u), t.__u &= -161, d && d.some(fe), p.__h.length && o.push(p), 1 & p.__g && (p.__g &= -4);
		} catch (e) {
			if (o.length = f, t.__v = null, c || a) {
				if (e && e.then) {
					if (t.__u |= 128 | c, a) {
						for (~(E = a.indexOf(s || void 0)) || (E = a.length); (D = a[E - 1]) && D.nodeType == 8;) E--;
						for (; E < a.length; E++) if (D = a[E]) {
							if (a[E] = null, w) {
								if (D == T) break;
							} else {
								if (D.nodeType != 8) break;
								D.data.startsWith("$s") && (T = je(w = D));
							}
						}
					}
					if (!w) {
						for (; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
						w = s;
					}
					(u = je(w = t.__c.__z || (t.__c.__z = w))) ? (t.__e = w, s = u) : t.__e = s, s &&= s.nextSibling;
				} else a && a.some(fe);
			} else t.__e = n.__e;
			t.__k ||= n.__k || [], t.__k.some(function(e) {
				e && (e.__ = t);
			}), e && e.then || Me(t), (u = n.__c) && u.__v != t && ((t.__c = u).__v = t), H.__e(e, t, n);
		}
	} else s = t.__e = Pe(n.__e, t, n, r, i, a, o, c, l, e);
	return (u = H.diffed) && u(t), s;
}
function je(e, t) {
	if (e && e.nodeType == 8 && e.data.startsWith("$s")) for (var n = 1; e = e.nextSibling;) {
		if (e.nodeType == 8) {
			if (e.data.startsWith("$s")) n++;
			else if (e.data.startsWith("/$s") && !--n) return e;
		}
		t && t.push(e);
	}
}
function Me(e) {
	e && (e.__c && (e.__c.__g |= 4), e.__k && e.__k.some(Me));
}
function Ne(e, t, n) {
	for (var r = 0; r < n.length;) Fe(n[r++], n[r++], n[r++]);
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
function Pe(e, t, n, r, i, a, o, s, c, l) {
	var u, d, f, p, m, h, g, _, v = n.props || et, y = t.props, b = t.type;
	if (b == "svg" ? i = "http://www.w3.org/2000/svg" : b == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i ||= "http://www.w3.org/1999/xhtml", a) {
		for (u = 0; u < a.length; u++) if ((m = a[u]) && (b ? m.localName == b : m.nodeType == 3)) {
			e = m, a[u] = null;
			break;
		}
	}
	if (!e) {
		if (_ = l.ownerDocument || document, !b) return _.createTextNode(y);
		e = _.createElementNS(i, b, y.is ? y : l), s &&= (H.__m && H.__m(t, a), !1), a = null;
	}
	if (b) {
		if (l = b == "template" && e.content || e, a = b == "textarea" && y.defaultValue != null ? null : a && it.call(l.childNodes), !s && a) for (v = {}, u = 0; u < e.attributes.length; u++) v[(m = e.attributes[u]).name] = m.value;
		for (u in v) m = v[u], u == "dangerouslySetInnerHTML" ? f = m : u == "children" || u in y || u == "value" && "defaultValue" in y || u == "checked" && "defaultChecked" in y || Oe(e, u, null, m, i);
		for (u in y) m = y[u], u == "children" ? p = m : u == "dangerouslySetInnerHTML" ? d = m : u == "value" ? h = m : u == "checked" ? g = m : s && typeof m != "function" || v[u] === m || Oe(e, u, m, v[u], i);
		d ? (s || f && (d.__html == f.__html || d.__html == e.innerHTML) || (e.innerHTML = d.__html), t.__k = []) : (f && (e.textContent = ""), (b == "foreignObject" || i == "http://www.w3.org/1998/Math/MathML" && nt.test(b)) && (i = "http://www.w3.org/1999/xhtml"), Se(l, p, t, n, r, i, a, o, a ? a[0] : n.__k && ye(n, 0), s, c), a && a.some(fe)), s && b != "textarea" || (u = "value", b == "progress" && h == null ? e.removeAttribute(u) : h == null || h === e[u] && (b != "progress" || h) || Oe(e, u, h, v[u], i), u = "checked", g != null && g != e[u] && Oe(e, u, g, v[u], i));
	} else v === y || s && e.data == y || (e.data = y);
	return e;
}
function Fe(e, t, n, r) {
	try {
		typeof e == "function" ? t ? t.__x = e(t) || 1 : (r &&= r.__c || r.__e) && (t = r.__x) && (r.__x = null, typeof t == "function" ? t() : e(null)) : e.current = t;
	} catch (e) {
		H.__e(e, n);
	}
}
function Ie(e, t, n) {
	var r, i, a, o;
	if (H.unmount && H.unmount(e), !(r = e.ref) || r.current && r.current != e.__e || Fe(r, null, t, e), r = e.__c) {
		if (r.componentWillUnmount) try {
			r.componentWillUnmount();
		} catch (e) {
			H.__e(e, t);
		}
		r.__P = r.__n = null;
	}
	if (r = e.__k) for (o = 0; o < r.length; o++) r[o] && Ie(r[o], t, typeof e.type != "function" || n && !e.props.__P);
	n || ((r = e.__c) && (r = r.__z) && (i = je(r, a = [])) && (r == e.__e && a.some(fe), fe(i), fe(r)), fe(e.__e)), e.__e = e.__c = e.__ = null;
}
function Le(e, t, n) {
	return this.constructor(e, n);
}
function Re(e, t) {
	var n, r, i, a;
	H.__ && H.__(e, t), t.nodeType == 9 && (t = t.documentElement), r = (n = e && 32 & e.__u) ? null : t.__k, t.__k = he(_e, { children: [e] }), i = [], a = [], Ae(t, t.__k, r || et, et, t.namespaceURI, r ? null : t.firstChild ? it.call(t.childNodes) : null, i, r ? r.__e : t.firstChild, n, a), Ne(i, t.__k, a), t.__k.props.children = null;
}
function ze(e, t) {
	e && typeof e == "object" && (e.__u |= 32), Re(e, t);
}
function Be(e) {
	function t(e) {
		var n, r;
		return this.getChildContext || (n = /* @__PURE__ */ new Set(), (r = {})[t.__c] = this, this.getChildContext = function() {
			return r;
		}, this.shouldComponentUpdate = function(e) {
			this.props.value != e.value && n.forEach(function(e) {
				e.__g |= 4, be(e);
			});
		}, this.sub = function(e) {
			n.add(e);
			var t = e.componentWillUnmount;
			e.componentWillUnmount = function() {
				n.delete(e), t && t.call(e);
			};
		}), e.children;
	}
	return t.__c = "__cC" + Qe++, t.__ = e, t.Provider = (t.Consumer = function(e, t) {
		return e.children(t);
	}).contextType = t, t;
}
function Ve(e) {
	return e.children;
}
function He(e, t) {
	return he(Ve, {
		__P: t,
		children: e
	});
}
var H, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot = i((() => {
	$e = Symbol.for("pv"), et = {}, tt = [], nt = /^m(i|n|o|s|text|space)$/, rt = Array.isArray, it = tt.slice, at = Object.assign, H = { __e: function(e, t, n, r) {
		for (var i, a, o; t = t.__;) if ((i = t.__c) && (t = i.__v) && !(1 & i.__g)) {
			i.__g |= 4;
			try {
				if ((o = (a = i.constructor) && a.getDerivedStateFromError) && i.setState(a.getDerivedStateFromError(e)), i.componentDidCatch && (i.componentDidCatch(e, r || {}), o = 1), o && 8 & i.__g) return void (i.__g |= 2);
			} catch (t) {
				e = t;
			}
		}
		throw Ke = 0, e;
	} }, Ue = 0, ve.prototype.setState = function(e, t) {
		var n = this.__s;
		n && n != this.state || (n = this.__s = at({}, this.state)), typeof e == "function" && (e = e(at({}, n), this.props)), e && (at(n, e), this.__v && (t && this.__k.push(t), be(this)));
	}, ve.prototype.forceUpdate = function(e) {
		this.__v && (this.__g |= 4, e && this.__h.push(e), be(this));
	}, ve.prototype.render = _e, We = [], Ke = 0, qe = function(e, t) {
		return e.__v.__b - t.__v.__b;
	}, Je = Symbol(), Ye = /(PointerCapture)$|Capture$/i, Xe = 0, Ze = {}, Qe = 0;
}));
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/hooks/dist/hooks.mjs
function st(e) {
	var t = Ct++;
	At.__h && At.__h(wt, t, Dt || e), Dt = 0;
	var n = wt.__H || (wt.__H = {
		__: [],
		__h: []
	});
	return n.__[t] || (n.__[t] = {});
}
function U(e) {
	return Dt = 1, ct(St, e);
}
function ct(e, t, n) {
	var r, i = st(2);
	return i.t = e, i.__c || (i.__ = [n ? n(t) : St(void 0, t), function(e) {
		var t = (i.__N || i.__)[0], n = i.t(t, e);
		Et(t, n) || (i.__N = [n, i.__[1]], i.__c.setState({}));
	}], i.__c = wt, wt.__f || (wt.__f = !0, wt.shouldComponentUpdate = (r = wt.shouldComponentUpdate, function(e, t, n) {
		var i = this.__H;
		if (!i) return !0;
		var a = !1, o = this.props != e;
		if (i.__.some(function(e) {
			e.__N && (a = !0, Et(e.__[0], e.__N[0]) || (o = !0));
		}), r) {
			var s = r.call(this, e, t, n);
			return a ? s || o : s;
		}
		return !a || o;
	}))), i.__;
}
function W(e, t) {
	var n = st(3);
	!At.__s && xt(n.__H, t) && (n.__P = !0, n.__ = e, n.u = t, wt.__H.__h.push(n));
}
function lt(e, t) {
	var n = st(4);
	!At.__s && xt(n.__H, t) && (n.__P = !1, n.__ = e, n.u = t, wt.__h.push(n));
}
function G(e) {
	return Dt = 5, K(function() {
		return { current: e };
	}, []);
}
function ut(e, t, n) {
	Dt = 6, lt(function() {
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
	var n = st(7);
	return xt(n.__H, t) && (n.__ = e(), n.__H = t), n.__;
}
function q(e, t) {
	return Dt = 8, K(function() {
		return e;
	}, t);
}
function dt(e) {
	var t = wt.context[e.__c], n = st(9);
	return n.c = e, t ? (n.__ ?? (n.__ = !0, t.sub(wt)), t.props.value) : e.__;
}
function ft(e, t) {
	At.useDebugValue && At.useDebugValue(t ? t(e) : e);
}
function pt(e) {
	var t = st(10), n = U();
	return t.__ = e, wt.componentDidCatch || (wt.componentDidCatch = function(e, r) {
		t.__ && t.__(e, r), n[1](e);
	}), [n[0], function() {
		return n[1]();
	}];
}
function mt() {
	for (var e = st(11), t = wt.__v; !e.__;) {
		var n = t.__c || t, r = n.__m || !t.__ && (n.__m = ["P0", 0]);
		r && (e.__ = r[0] + "-" + r[1]++), t = t.__;
	}
	return e.__;
}
function ht(e) {
	for (var t, n = [], r = function() {
		try {
			yt(t);
		} catch (r) {
			e ? At.__e(r, { __: (t = t.__P) && t.__v }) : (t.__c = function() {
				throw r;
			}, n.push(t));
		}
	}; t = kt.shift();) r();
	kt = n;
}
function gt() {
	var e;
	do
		for (ht(1); e = Ot.shift();) {
			var t = e.__H;
			if (e.__P && t) try {
				t.__h.some(yt), t.__h.some(bt), t.__h = [];
			} catch (n) {
				t.__h = [], At.__e(n, e.__v);
			}
		}
	while (kt.length);
}
function _t(e) {
	var t = function() {
		clearTimeout(n), Ft && cancelAnimationFrame(r), setTimeout(e);
	}, n = setTimeout(t, 35), r = Ft && requestAnimationFrame(t);
}
function vt(e) {
	e != 1 && Tt == At.requestAnimationFrame || ((Tt = At.requestAnimationFrame) || _t)(gt);
}
function yt(e) {
	var t = e.__c;
	typeof t == "function" && (e.__c = void 0, t());
}
function bt(e) {
	e.__c = e.__();
}
function xt(e, t) {
	return !e || e.length != t.length || t.some(function(t, n) {
		return !Et(t, e[n]);
	});
}
function St(e, t) {
	return typeof t == "function" ? t(e) : t;
}
var Ct, wt, Tt, Et, Dt, Ot, kt, At, jt, Mt, Nt, Pt, Ft, It = i((() => {
	ot(), Et = Object.is, Dt = 0, Ot = [], kt = [], At = H, jt = At.__r, Mt = At.diffed, Nt = At.__c, Pt = At.unmount, At.__k = ht, At.__r = function(e) {
		jt && jt(e);
		var t = e.__c, n = t.__H;
		n && (wt == t ? t.__h = [] : (n.__h.some(yt), n.__h.some(bt)), n.__h = [], n.__.some(function(e) {
			e.__N && (e.__ = e.__N), e.u = e.__N = void 0;
		})), wt = t, Ct = 0;
	}, At.diffed = function(e) {
		Mt && Mt(e);
		var t = e.__c;
		t && t.__H && (t.__H.__h.length && vt(Ot.push(t)), t.__H.__.some(function(e) {
			e.u && (e.__H = e.u);
		})), wt = null;
	}, At.__c = function(e, t) {
		t.some(function(e) {
			try {
				e.__h.some(yt), e.__h = e.__h.filter(function(e) {
					return !e.__ || bt(e);
				});
			} catch (t) {
				e.__h = [function() {
					throw t;
				}];
			}
		}), Nt && Nt(e, t);
	}, At.unmount = function(e) {
		Pt && Pt(e);
		var t, n, r = e.__c;
		r && r.__H && (r.__H.__.some(function(r) {
			try {
				if (r.__P && r.__c) {
					if (n === void 0) {
						for (n = e.__; n && (!n.__c || !n.__c.__P);) n = n.__;
						n &&= n.__c;
					}
					r.__P = n, vt(kt.push(r));
				} else yt(r);
			} catch (e) {
				t = e;
			}
		}), r.__H = void 0, t && At.__e(t, r.__v));
	}, Ft = typeof requestAnimationFrame == "function";
})), Lt = /* @__PURE__ */ o({
	Children: () => dn,
	Component: () => ve,
	Fragment: () => _e,
	PureComponent: () => mn,
	StrictMode: () => _e,
	Suspense: () => Mn,
	__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => An,
	cloneElement: () => on,
	createContext: () => Be,
	createElement: () => pe,
	createFactory: () => tn,
	createPortal: () => Kt,
	createRef: () => ge,
	default: () => Fn,
	findDOMNode: () => cn,
	flushSync: () => Pn,
	forwardRef: () => Bt,
	hydrate: () => Yt,
	isElement: () => nn,
	isFragment: () => rn,
	isMemo: () => an,
	isValidElement: () => nn,
	lazy: () => en,
	memo: () => Gt,
	render: () => Jt,
	startTransition: () => Vt,
	unmountComponentAtNode: () => sn,
	unstable_batchedUpdates: () => ln,
	use: () => kn,
	useCallback: () => q,
	useContext: () => dt,
	useDebugValue: () => ft,
	useDeferredValue: () => Ht,
	useEffect: () => W,
	useEffectEvent: () => Wt,
	useErrorBoundary: () => pt,
	useId: () => mt,
	useImperativeHandle: () => ut,
	useInsertionEffect: () => gn,
	useLayoutEffect: () => lt,
	useMemo: () => K,
	useReducer: () => ct,
	useRef: () => G,
	useState: () => U,
	useSyncExternalStore: () => wn,
	useTransition: () => Ut,
	version: () => Nn
});
function Rt(e, t) {
	for (var n in e) if (n != "__source" && e[n] !== t[n]) return !0;
	for (var r in t) if (r != "__source" && !(r in e)) return !0;
	return !1;
}
function zt() {
	function e(e, t) {
		this.props = e, this.context = t;
	}
	return (e.prototype = new ve()).isPureReactComponent = !0, e.prototype.shouldComponentUpdate = function(e, t) {
		return Rt(this.props, e) || Rt(this.state, t);
	}, e;
}
function Bt(e) {
	function t(t) {
		var n = fn({}, t);
		return delete n.ref, e(n, t.ref || null);
	}
	return t.$$typeof = hn, t.render = e, t.prototype.isReactComponent = !0, t.displayName = "ForwardRef(" + (e.displayName || e.name) + ")", t;
}
function Vt(e) {
	e();
}
function Ht(e) {
	return e;
}
function Ut() {
	return [!1, Vt];
}
function Wt(e) {
	var t = G(e);
	return t.current = e, function() {
		return t.current.apply(void 0, arguments);
	};
}
function Gt(e, t) {
	function n(e) {
		var n = this.props.ref;
		return n != e.ref && n && (typeof n == "function" ? n(null) : n.current = null), t ? !t(this.props, e) || n != e.ref : Rt(this.props, e);
	}
	function r(t) {
		return this.shouldComponentUpdate = n, pe(e, t);
	}
	return r.displayName = "Memo(" + (e.displayName || e.name) + ")", r.prototype.isReactComponent = !0, r.type = e, r;
}
function Kt(e, t) {
	var n = He(e, t);
	return n.containerInfo = t, n;
}
function qt(e) {
	try {
		return !Object.is(e.__, e.u());
	} catch {
		return !0;
	}
}
function Jt(e, t, n) {
	return t.__k ?? (t.textContent = ""), Re(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Yt(e, t, n) {
	return ze(e, t), typeof n == "function" && n(), e ? e.__c : null;
}
function Xt(e) {
	if (!yn) {
		yn = !0;
		var t = H.__r;
		H.__r = function(e) {
			t && t(e), 32 & e.__u && (vn = e), _n = e.__c;
		};
		var n = H.diffed;
		H.diffed = function(e) {
			n && n(e), _n = null, vn == e && (vn = null);
		};
	}
	return e;
}
function Zt(e, t, n) {
	if (e) {
		var r = e.__c && e.__c.__H;
		r && (r.__.forEach(function(e) {
			e.__P != null && (typeof e.__c == "function" && e.__c(), e.__c = e.__H = void 0);
		}), r.__h = e.__c.__h = []), typeof e.type == "string" && (e.__u |= 8), (e = fn({ constructor: jn }, e)).__c != null && (e.__c.__P == n && (e.__c.__P = t), e.__c.__g |= 4, e.__c = e.ref = null), e.__k = e.__k && e.__k.map(function(e) {
			return Zt(e, t, n);
		});
	}
	return e;
}
function Qt(e, t, n) {
	return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(e) {
		return Qt(e, t, n);
	}), e.__c && e.__c.__P == t && (e.__e && n.appendChild(e.__e), e.__c.__g |= 4, e.__c.__P = n)), e;
}
function $t() {
	function e() {
		this.__u = 0, this.i = null, this.__b = null;
	}
	return function() {
		var e = H.__e;
		H.__e = function(t, n, r, i) {
			if (t && t.then) {
				for (var a, o = n; o = o.__;) if ((a = o.__c) && a.__c) return r && !r.__c && (n.__c.__H = void 0), a.__c(t, n);
			}
			e(t, n, r, i);
		};
		var t = H.unmount;
		H.unmount = function(e) {
			var n = e.__c;
			n && n.__R && n.__R(), t && t(e);
		};
	}(), (e.prototype = new ve()).__c = function(e, t) {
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
					n.__v.__k[0] = Qt(e, e.__c.__P, e.__c.__O);
				}
				var t;
				for (n.setState({ __a: n.__b = null }); t = n.i.pop();) t.__n && (t.__P = o, t.forceUpdate());
			}
		};
		this.__u++ || 32 & t.__u || this.setState({ __a: this.__b = this.__v.__k[0] }), e.then(a, a);
	}, e.prototype.componentWillUnmount = function() {
		this.i = [], this.state.__a && (this.__v.__k[0] = this.state.__a);
	}, e.prototype.render = function(e, t) {
		if (this.__m ||= [mt(), 0], this.__b) {
			if (this.__v.__k) {
				var n = document.createElement("div"), r = this.__v.__k[0].__c;
				this.__v.__k[0] = Zt(this.__b, n, r.__O = r.__P);
			}
			this.__b = null;
		}
		return [pe(_e, null, t.__a ? null : e.children), t.__a && pe(_e, null, e.fallback)];
	}, e;
}
function en(e) {
	var t, n, r, i = null;
	function a(a) {
		if (t || (t = e()).then(function(e) {
			e && (i = e.default || e), r = !0;
		}, function(e) {
			n = e, r = !0;
		}), n) throw n;
		if (!r) throw t;
		return i ? pe(i, a) : null;
	}
	return a.displayName = "Lazy", a;
}
function tn(e) {
	return pe.bind(null, e);
}
function nn(e) {
	return !!e && e.$$typeof === bn;
}
function rn(e) {
	return nn(e) && e.type == _e;
}
function an(e) {
	return !!e && typeof e.displayName == "string" && e.displayName.indexOf("Memo(") == 0;
}
function on(e) {
	return nn(e) ? me.apply(null, arguments) : e;
}
function sn(e) {
	return !!e.__k && (Re(null, e), !0);
}
function cn(e) {
	return e && (e.__v && e.__v.__e || e.nodeType == 1 && e) || null;
}
function ln(e, t) {
	return e(t);
}
var un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An, jn, Mn, Nn, Pn, Fn, J = i((() => {
	ot(), It(), It(), un = function(e, t, n) {
		return e == null ? null : Te(Te(e).map(t.bind(n)));
	}, dn = {
		map: un,
		forEach: un,
		count: function(e) {
			return e ? Te(e).length : 0;
		},
		only: function(e) {
			var t = Te(e);
			if (t.length != 1) throw "Children.only";
			return t[0];
		},
		toArray: Te
	}, fn = Object.assign, pn = /^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/, mn = /* @__PURE__ */ zt(), hn = Symbol.for("react.forward_ref"), gn = lt, bn = Symbol.for("react.element"), xn = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Sn = /[A-Z0-9]/g, Cn = typeof document < "u", wn = /* @__PURE__ */ Xt(function(e, t, n) {
		var r = H.__s || vn ? (n || t)() : t(), i = U({ t: {
			__: r,
			u: t
		} }), a = i[0].t, o = i[1];
		return lt(function() {
			a.__ = r, a.u = t, qt(a) && o({ t: a });
		}, [
			e,
			r,
			t
		]), W(function() {
			return qt(a) && o({ t: a }), e(function() {
				qt(a) && o({ t: a });
			});
		}, [e]), r;
	}), Tn = function(e) {
		return /fil|che|rad/.test(e);
	}, ve.prototype.isReactComponent = !0, [
		"componentWillMount",
		"componentWillReceiveProps",
		"componentWillUpdate"
	].forEach(function(e) {
		Object.defineProperty(ve.prototype, e, {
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
	}), En = H.event, H.event = function(e) {
		return En && (e = En(e)), e.persist = function() {}, e.isPropagationStopped = function() {
			return this.cancelBubble;
		}, e.isDefaultPrevented = function() {
			return this.defaultPrevented;
		}, e.nativeEvent = e;
	}, Dn = {
		configurable: !0,
		get: function() {
			return this.class;
		}
	}, On = H.vnode, H.vnode = function(e) {
		if (typeof e.type == "string") (function(e) {
			var t = e.props, n = e.type, r = {}, i = n.indexOf("-") == -1;
			for (var a in t) {
				var o = t[a];
				if (!(a == "value" && "defaultValue" in t && o == null || Cn && a == "children" && n == "noscript" || a == "class" || a == "className")) {
					if (a == "style" && o && o.constructor == Object) {
						var s = void 0;
						for (var c in o) typeof o[c] != "number" || pn.test(c) || (s ||= o = fn({}, o), o[c] += "px");
					} else if (a == "defaultValue" && "value" in t && t.value == null) a = "value";
					else if (a == "download" && !0 === o) o = "";
					else if (a == "translate" && o === "no") o = !1;
					else if (a[0] == "o" && a[1] == "n") {
						var l = a.toLowerCase();
						l == "ondoubleclick" ? a = "ondblclick" : l != "onchange" || n != "input" && n != "textarea" || Tn(t.type) ? l == "onfocus" ? a = "onfocusin" : l == "onblur" && (a = "onfocusout") : l = a = "oninput", l == "oninput" && r[a = l] && (a = "oninputCapture");
					} else i && a != "children" && xn.test(a) ? a = a.replace(Sn, "-$&").toLowerCase() : o === null && (o = void 0);
					r[a] = o;
				}
			}
			n == "select" && function(e, t) {
				var n = t.defaultValue == null ? t.multiple && Array.isArray(t.value) ? t.value : null : t.defaultValue;
				n != null && (t.value = Te(e.children).forEach(function(e) {
					e.props.selected = t.multiple ? n.indexOf(e.props.value) != -1 : n == e.props.value;
				}));
			}(t, r), t.class && !t.className ? (r.class = t.class, Object.defineProperty(r, "className", Dn)) : t.className && (r.class = r.className = t.className), e.props = r;
		})(e);
		else if (typeof e.type == "function" && ("ref" in e.props && "prototype" in e.type && e.type.prototype.render && (e.ref = e.props.ref, delete e.props.ref), e.type.defaultProps)) {
			var t = fn({}, e.props);
			for (var n in e.type.defaultProps) t[n] === void 0 && (t[n] = e.type.defaultProps[n]);
			e.props = t;
		}
		e.ref && !("ref" in e.props) && Object.defineProperty(e.props, "ref", {
			value: e.ref,
			configurable: !0,
			writable: !0
		}), e.$$typeof = bn, On && On(e);
	}, kn = /* @__PURE__ */ Xt(function(e) {
		if (e.then) {
			if (e.status == "fulfilled") return e.value;
			throw e.status == "rejected" ? e.reason : (e.status || (e.status = "pending", e.then(function(t) {
				e.status = "fulfilled", e.value = t;
			}, function(t) {
				e.status = "rejected", e.reason = t;
			})), e);
		}
		var t = e.__c, n = _n.__n[t];
		return n ? (_n[t] || (_n[t] = !0, n.sub(_n)), n.props.value) : e.__;
	}), An = { ReactCurrentDispatcher: { current: {
		readContext: kn,
		useCallback: q,
		useContext: dt,
		useDebugValue: ft,
		useDeferredValue: Ht,
		useEffect: W,
		useId: mt,
		useImperativeHandle: ut,
		useInsertionEffect: gn,
		useLayoutEffect: lt,
		useMemo: K,
		useReducer: ct,
		useRef: G,
		useState: U,
		useSyncExternalStore: wn,
		useTransition: Ut
	} } }, jn = Symbol.for("pv"), Mn = /* @__PURE__ */ $t(), Nn = "19.0.0", Pn = function(e, t) {
		var n, r = H.debounceRendering, i = H.__k;
		H.debounceRendering = function(e) {
			n = e;
		};
		try {
			var a = e(t);
			return H.__k = void 0, n && n(), a;
		} finally {
			H.debounceRendering = r, H.__k = i;
		}
	}, Fn = {
		useState: U,
		useId: mt,
		useReducer: ct,
		useEffect: W,
		useLayoutEffect: lt,
		useInsertionEffect: gn,
		useTransition: Ut,
		useDeferredValue: Ht,
		useSyncExternalStore: wn,
		useEffectEvent: Wt,
		startTransition: Vt,
		useRef: G,
		useImperativeHandle: ut,
		useMemo: K,
		useCallback: q,
		useContext: dt,
		use: kn,
		useDebugValue: ft,
		version: "19.0.0",
		Children: dn,
		render: Jt,
		hydrate: Yt,
		unmountComponentAtNode: sn,
		createPortal: Kt,
		createElement: pe,
		createContext: Be,
		createFactory: tn,
		cloneElement: on,
		createRef: ge,
		Fragment: _e,
		isValidElement: nn,
		isElement: nn,
		isFragment: rn,
		isMemo: an,
		findDOMNode: cn,
		Component: ve,
		PureComponent: mn,
		memo: Gt,
		forwardRef: Bt,
		flushSync: Pn,
		unstable_batchedUpdates: ln,
		StrictMode: _e,
		Suspense: Mn,
		lazy: en,
		__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: An
	};
}));
// src/messages.json
J();
var In = {
	unauthorized: "Access to this vacuum is restricted.",
	favorite_changed: "Favorite changed. Reopen it to edit.",
	favorite_exists: "Favorite already exists",
	invalid_plan: "Check the cleaning steps.",
	invalid_schedule: "Choose at least one weekday and a valid time.",
	invalid_config: "Check the settings.",
	invalid_format: "Invalid command.",
	invalid_state: "Unexpected scheduler data. Check the integration version.",
	select_scheduler: "Select a scheduler in the card settings.",
	scheduler_unavailable: "Selected scheduler is unavailable.",
	step_changed: "The cleaning steps have changed.",
	step_limit: "Each room allows one vacuum and two mop steps.",
	run_changed: "The cleaning run has changed.",
	unknown_room: "Room unavailable",
	service_failed: "Home Assistant could not complete the command.",
	connection_failed: "Home Assistant websocket API is unavailable.",
	not_resumable: "Cannot resume this run.",
	pause_unavailable: "Cannot pause this run.",
	home_unavailable: "Already at home or returning.",
	home_failed: "Could not return home. Resume or retry Home.",
	charge_sensors_unavailable: "Check the battery and error sensors before resuming.",
	pause_failed: "The vacuum did not pause.",
	step_interrupted: "Cleaning interrupted. Check the vacuum.",
	start_unconfirmed: "Cleaning did not start. Resume to retry.",
	mqtt_publish_failed: "Could not send the cleaning command.",
	schedule_dismissed: "Skipped today",
	missed_schedule_expired: "The schedule retry window expired.",
	no_due_rooms: "No rooms due",
	vacuum_busy_cleaning: "The vacuum is busy.",
	vacuum_busy_paused: "The vacuum is busy.",
	vacuum_busy_returning: "The vacuum is busy.",
	vacuum_busy_docked: "The vacuum is busy.",
	vacuum_busy_idle: "The vacuum is busy.",
	vacuum_busy_charging: "The vacuum is busy.",
	vacuum_busy: "The vacuum is busy.",
	vacuum_unknown: "Vacuum unavailable.",
	vacuum_unavailable: "Vacuum unavailable.",
	valetudo_unavailable: "Vacuum unavailable.",
	vacuum_error: "Check the vacuum error.",
	vacuum_errored: "Check the vacuum error."
}, Ln = {
	"Access to this vacuum is restricted.": "Немає доступу до цього пилососа.",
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
	"Skipped today": "Сьогодні пропущено",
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
	"Favorite changed. Reopen it to edit.": "Сценарій змінився. Відкрийте його ще раз.",
	"Check the cleaning steps.": "Перевірте етапи прибирання.",
	"Choose at least one weekday and a valid time.": "Виберіть хоча б один день тижня та вкажіть час.",
	"Check the settings.": "Перевірте налаштування.",
	"Invalid command.": "Перевірте параметри команди.",
	"Unexpected scheduler data. Check the integration version.": "Некоректні дані планувальника. Перевірте версію інтеграції.",
	"Select a scheduler in the card settings.": "Виберіть планувальник у налаштуваннях картки.",
	"The cleaning steps have changed.": "Етапи прибирання змінилися.",
	"Each room allows one vacuum and two mop steps.": "Для кімнати можна вибрати одне сухе та два вологі прибирання.",
	"The cleaning run has changed.": "Активне прибирання змінилося.",
	"Home Assistant could not complete the command.": "Home Assistant не вдалося виконати команду.",
	"Cannot resume this run.": "Не вдалося продовжити прибирання.",
	"Cannot pause this run.": "Зараз неможливо призупинити прибирання.",
	"Already at home or returning.": "Пилосос уже на базі або повертається.",
	"Could not return home. Resume or retry Home.": "Не вдалося повернутись на базу. Продовжте прибирання або повторіть повернення.",
	"Check the battery and error sensors before resuming.": "Перевірте сенсори заряду та помилки перед продовженням.",
	"The vacuum did not pause.": "Пилосос не зупинився.",
	"Cleaning interrupted. Check the vacuum.": "Прибирання перервано. Перевірте пилосос.",
	"Cleaning did not start. Resume to retry.": "Прибирання не почалося. Натисніть «Продовжити», щоб повторити.",
	"Could not send the cleaning command.": "Не вдалося надіслати команду прибирання.",
	"The schedule retry window expired.": "Час на повторний запуск минув.",
	"No rooms due": "Немає кімнат для прибирання.",
	"The vacuum is busy.": "Пилосос зайнятий.",
	"Vacuum unavailable.": "Пилосос недоступний.",
	"Check the vacuum error.": "Перевірте помилку пилососа.",
	"Press Space to pick up, arrows to move, Space to drop or Escape to cancel.": "Пробіл — взяти або відпустити, стрілки — перемістити, Escape — скасувати.",
	"Item picked up": "Елемент вибрано",
	"Position {position}": "Позиція {position}",
	"Outside list": "За межами списку",
	"Moved to position {position}": "Переміщено на позицію {position}",
	"Move cancelled": "Переміщення скасовано"
}, Rn = Be("en"), zn = (e) => e?.locale?.language ?? e?.language ?? "en", Bn = new Map(Object.entries(In)), Vn = new Map(Object.entries(Ln));
function Hn(e) {
	return (t, n) => {
		t = Bn.get(t) ?? t;
		let r = e ? Vn.get(t) ?? t : t;
		return n ? r.replace(/\{(\w+)\}/g, (e, t) => String(n[t] ?? e)) : r;
	};
}
var Un = Hn(!1), Wn = Hn(!0);
function Gn() {
	return dt(Rn).split("-")[0] === "uk" ? Wn : Un;
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/compat/client.mjs
J();
function Kn(e) {
	return {
		render: function(t) {
			Jt(t, e);
		},
		unmount: function() {
			sn(e);
		}
	};
}
// src/styles.css?inline
var qn = ".ha-vacuum-scheduler-card{flex-direction:column;gap:16px;min-width:0;padding:16px;display:flex;container-type:inline-size}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) section,:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) header,.ha-vacuum-scheduler-rooms{min-width:0}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) header{justify-content:space-between;align-items:center;gap:12px;display:flex}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) h2,:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) h3,:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) p{margin:0}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) h2{font-size:20px;font-weight:600}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) h3{margin-bottom:10px;font-size:15px;font-weight:600}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) p{color:var(--secondary-text-color);font-size:13px}.ha-vacuum-scheduler-card :where(ul,fieldset){border:0;min-width:0;margin:0;padding:0;list-style:none}.ha-vacuum-scheduler-header-switch{flex:none;align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-header-switch span{color:var(--secondary-text-color);font-size:12px;font-weight:600}.ha-vacuum-scheduler-toggle-switch{appearance:none;cursor:pointer;background:#5b6f7957;border:0;border-radius:999px;width:42px;height:24px;margin:0;transition:background .15s;display:inline-block;position:relative}.ha-vacuum-scheduler-toggle-switch:after{content:\"\";background:#fff;border-radius:50%;width:18px;height:18px;transition:transform .15s;position:absolute;top:3px;left:3px;box-shadow:0 1px 2px #0f172a3d}.ha-vacuum-scheduler-toggle-switch:checked,.ha-vacuum-scheduler-toggle-switch[data-checked]{background:var(--primary-color,#0f766e)}.ha-vacuum-scheduler-toggle-switch:checked:after,.ha-vacuum-scheduler-toggle-switch[data-checked]:after{transform:translate(18px)}.ha-vacuum-scheduler-toggle-switch:disabled,.ha-vacuum-scheduler-toggle-switch[data-disabled]{cursor:default;opacity:.5}.ha-vacuum-scheduler-room-checkbox{accent-color:var(--primary-color,#0f766e);flex:none;width:18px;height:18px;margin:0;display:inline-block}.ha-vacuum-scheduler-room-checkbox:disabled{cursor:default;opacity:.5}.ha-vacuum-scheduler-scheduler-picker{align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-scheduler-picker span{color:var(--secondary-text-color);font-size:12px;font-weight:600}.ha-vacuum-scheduler-scheduler-picker select{background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);font:inherit;border-radius:6px;min-width:240px;padding:8px 10px}.ha-vacuum-scheduler-card-editor{gap:16px;min-width:0;padding:4px 0;display:grid}.ha-vacuum-scheduler-card-editor-field,.ha-vacuum-scheduler-card-editor-features{gap:8px;min-width:0;display:grid}.ha-vacuum-scheduler-card-editor-features h3{color:var(--secondary-text-color);margin:0;font-size:12px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-ui-text-input{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;border-radius:6px;width:100%;min-width:0;min-height:40px;padding:8px 10px}.ha-vacuum-scheduler-ui-text-input:focus{border-color:var(--primary-color);outline:0}.ha-vacuum-scheduler-ui-text-input:disabled{cursor:default;opacity:.6}.ha-vacuum-scheduler-card-editor-feature-list{gap:8px;min-width:0;margin:0;padding:0;list-style:none;display:grid}.ha-vacuum-scheduler-card-editor-feature{background:var(--secondary-background-color);border:1px solid var(--divider-color);border-radius:6px;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;gap:10px;min-width:0;min-height:44px;padding:7px 10px;display:grid}.ha-vacuum-scheduler-card-editor-feature-title{color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:13px;font-weight:600;overflow:hidden}.ha-vacuum-scheduler-card-editor-feature-handle{justify-self:start;align-items:center}.ha-vacuum-scheduler-card-editor-drag-bars{background:linear-gradient(currentColor,currentColor) 50% 3px/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 50% 8px/14px 2px no-repeat,linear-gradient(currentColor,currentColor) 50% 13px/14px 2px no-repeat;width:18px;height:18px;display:block}.ha-vacuum-scheduler-card-editor-feature-switch{justify-self:end}.ha-vacuum-scheduler-notice{background:var(--secondary-background-color);border-radius:8px;gap:3px;padding:9px 10px;display:grid}.ha-vacuum-scheduler-notice.ha-vacuum-scheduler-issue{background:color-mix(in srgb, var(--error-color) 14%, var(--secondary-background-color))}.ha-vacuum-scheduler-rooms{gap:8px;display:grid}.ha-vacuum-scheduler-strategy-field{justify-content:space-between;align-items:center;gap:12px;display:flex}.ha-vacuum-scheduler-ui-text-label,.ha-vacuum-scheduler-ui-select-label{color:var(--secondary-text-color);font-size:12px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-ui-select{min-width:170px;position:relative}.ha-vacuum-scheduler-ui-select-trigger{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);cursor:pointer;font:inherit;border-radius:6px;justify-content:space-between;align-items:center;width:100%;min-height:38px;padding:8px 10px;display:flex}.ha-vacuum-scheduler-ui-select-trigger:disabled,.ha-vacuum-scheduler-ui-select-trigger[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-ui-select-icon{flex:none;align-items:center;display:flex}.ha-vacuum-scheduler-ui-select-chevron{border-bottom:2px solid var(--secondary-text-color);border-right:2px solid var(--secondary-text-color);width:7px;height:7px;display:block;transform:translateY(-2px)rotate(45deg)}.ha-vacuum-scheduler-ui-select-positioner{z-index:30}.ha-vacuum-scheduler-ui-select-menu{background:var(--card-background-color);border:1px solid var(--divider-color);min-width:max(170px, var(--anchor-width));border-radius:6px;overflow:hidden;box-shadow:0 8px 18px #00000029}.ha-vacuum-scheduler-ui-select-list{display:grid}.ha-vacuum-scheduler-ui-select-item{color:var(--primary-text-color);cursor:pointer;font:inherit;text-align:start;-webkit-user-select:none;user-select:none;outline:none;padding:9px 10px}.ha-vacuum-scheduler-ui-select-item[data-highlighted],.ha-vacuum-scheduler-ui-select-item[data-selected]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-ui-select-item[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-section-head{justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;display:flex}.ha-vacuum-scheduler-section-head h3{margin-bottom:0;font-size:15px;font-weight:600}.ha-vacuum-scheduler-section-head-actions{flex:none;justify-content:flex-end;align-items:center;gap:6px;margin-left:auto;display:flex}.ha-vacuum-scheduler-rooms{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}.ha-vacuum-scheduler-action-button{appearance:none;background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--primary-text-color);cursor:pointer;font:inherit;white-space:nowrap;border-radius:6px;min-width:0;height:30px;padding:0 10px;font-size:12px;font-weight:700;line-height:1}.ha-vacuum-scheduler-action-button:hover{border-color:var(--primary-color)}.ha-vacuum-scheduler-action-button:disabled{color:var(--disabled-text-color);cursor:default;opacity:.55}.ha-vacuum-scheduler-error{background:var(--error-color);color:var(--text-primary-color);border-radius:8px;padding:10px}.ha-vacuum-scheduler-empty{color:var(--secondary-text-color);padding:12px 0}.ha-vacuum-scheduler-vacuum-status-grid{grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;display:grid}.ha-vacuum-scheduler-status-chip{background:var(--secondary-background-color);border-radius:6px;justify-content:space-between;align-items:start;gap:4px;min-height:48px;padding:8px 10px 7px;display:grid}.ha-vacuum-scheduler-status-chip-label{align-items:center;gap:6px;min-width:0;display:flex}.ha-vacuum-scheduler-status-chip-label ha-icon{--mdc-icon-size:17px;color:var(--secondary-text-color);flex:none}.ha-vacuum-scheduler-status-chip strong{color:var(--secondary-text-color);text-overflow:ellipsis;white-space:nowrap;font-size:12px;font-weight:500;line-height:1;overflow:hidden}.ha-vacuum-scheduler-status-chip span{color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;max-width:100%;font-size:13px;font-weight:600;line-height:1;overflow:hidden}.ha-vacuum-scheduler-timeline-actions,.ha-vacuum-scheduler-timeline-main,.ha-vacuum-scheduler-timeline-side,.ha-vacuum-scheduler-run-meta{align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-timeline-actions{flex-wrap:wrap;justify-content:flex-end}.ha-vacuum-scheduler-run-meta{color:var(--secondary-text-color);justify-content:space-between;margin-bottom:10px;font-size:12px}.ha-vacuum-scheduler-timeline-list{gap:8px;display:grid}.ha-vacuum-scheduler-timeline-item{background:var(--secondary-background-color);border-radius:8px;justify-content:space-between;align-items:center;gap:10px;padding:10px;display:flex}.ha-vacuum-scheduler-timeline-main{min-width:0}.ha-vacuum-scheduler-timeline-copy{gap:2px;min-width:0;display:grid}.ha-vacuum-scheduler-timeline-copy strong{color:var(--secondary-text-color);font-size:12px;font-weight:500}.ha-vacuum-scheduler-timeline-copy span,.ha-vacuum-scheduler-timeline-badge{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-timeline-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-running{border:1px solid color-mix(in srgb, var(--primary-color) 40%, transparent)}.ha-vacuum-scheduler-timeline-badge{background:color-mix(in srgb, var(--primary-color) 14%, transparent);border-radius:999px;padding:3px 8px}.ha-vacuum-scheduler-timeline-detail{color:var(--secondary-text-color);white-space:nowrap;font-size:12px}.ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-queued{border:1px solid color-mix(in srgb, var(--primary-color) 24%, transparent)}.ha-vacuum-scheduler-clean-state,.ha-vacuum-scheduler-section-empty{background:var(--secondary-background-color);text-align:center;border-radius:8px;place-items:center;gap:4px;padding:12px;display:grid}.ha-vacuum-scheduler-clean-state{box-sizing:border-box;flex:auto;align-content:center}.ha-vacuum-scheduler-rooms-empty{grid-column:1/-1}.ha-vacuum-scheduler-clean-state ha-icon,.ha-vacuum-scheduler-section-empty ha-icon{--mdc-icon-size:28px;color:var(--primary-color)}.ha-vacuum-scheduler-clean-state strong,.ha-vacuum-scheduler-section-empty strong{color:var(--primary-text-color);font-size:13px}.ha-vacuum-scheduler-clean-state span,.ha-vacuum-scheduler-section-empty span{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-room-mini-action,.ha-vacuum-scheduler-action-button{appearance:none;cursor:pointer;font:inherit;white-space:nowrap;border-radius:6px;min-width:0;font-size:11px;font-weight:700;line-height:1}.ha-vacuum-scheduler-room-mini-action{background:var(--secondary-background-color);border:1px solid var(--divider-color);color:var(--secondary-text-color);height:26px;padding:0 7px}.ha-vacuum-scheduler-room-mini-action:hover{color:var(--primary-text-color)}.ha-vacuum-scheduler-room-mini-action:disabled{cursor:default;opacity:.45}:where(.ha-vacuum-scheduler-card,.ha-vacuum-scheduler-card-editor) article{border:1px solid var(--divider-color);border-radius:8px;min-width:0;padding:10px}article.ha-vacuum-scheduler-due{border-color:var(--primary-color)}.ha-vacuum-scheduler-checkbox-row{color:var(--secondary-text-color);align-items:center;gap:6px;font-size:12px;font-weight:500;display:flex}.ha-vacuum-scheduler-room-head{justify-content:space-between;align-items:center;gap:12px;display:flex}.ha-vacuum-scheduler-room-head-actions{flex:none;align-items:center;gap:4px;min-width:0;display:flex}.ha-vacuum-scheduler-room-enabled-switch{margin-inline-start:6px}.ha-vacuum-scheduler-room-mini-action.ha-vacuum-scheduler-selected{background:color-mix(in srgb, var(--primary-color) 16%, transparent);border-color:color-mix(in srgb, var(--primary-color) 42%, var(--divider-color));color:var(--primary-color)}.ha-vacuum-scheduler-room-expand{appearance:none;color:var(--secondary-text-color);cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;width:36px;min-width:0;height:36px;padding:0;display:flex}.ha-vacuum-scheduler-room-expand:hover{background:var(--secondary-background-color)}.ha-vacuum-scheduler-room-expand ha-icon{--mdc-icon-size:20px}.ha-vacuum-scheduler-room-title span{color:var(--primary-text-color);font-size:15px;font-weight:600}.ha-vacuum-scheduler-room-controls{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;min-width:0;display:grid}.ha-vacuum-scheduler-room-controls.ha-vacuum-scheduler-disabled{opacity:.48}.ha-vacuum-scheduler-room-summary{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;min-width:0;margin-top:8px;display:grid}.ha-vacuum-scheduler-room-summary.ha-vacuum-scheduler-disabled{opacity:.52}.ha-vacuum-scheduler-room-summary span{background:var(--secondary-background-color);color:var(--primary-text-color);text-overflow:ellipsis;white-space:nowrap;border-radius:6px;align-items:center;gap:4px;min-width:0;min-height:26px;padding:0 7px;font-size:12px;display:flex;overflow:hidden}.ha-vacuum-scheduler-room-summary ha-icon{--mdc-icon-size:15px;color:var(--secondary-text-color);flex:none}.ha-vacuum-scheduler-room-summary strong{color:var(--secondary-text-color);flex:none;font-size:10px;font-weight:700}.ha-vacuum-scheduler-compact-field{background:var(--secondary-background-color);border-radius:7px;grid-template-columns:52px minmax(0,1fr);align-items:center;column-gap:8px;min-width:0;min-height:32px;padding:3px 6px;display:grid}.ha-vacuum-scheduler-field-control{min-width:0}.ha-vacuum-scheduler-readonly-value{color:var(--primary-text-color);text-align:right;text-overflow:ellipsis;white-space:nowrap;min-width:0;font-size:12px;overflow:hidden}.ha-vacuum-scheduler-frequency-field{min-width:0}.ha-vacuum-scheduler-frequency-control{justify-content:space-between;align-items:center;gap:6px;display:flex}.ha-vacuum-scheduler-frequency-stepper{grid-template-columns:24px 42px 24px;min-width:0;display:grid}.ha-vacuum-scheduler-number-stepper-root{display:contents}.ha-vacuum-scheduler-frequency-field button,.ha-vacuum-scheduler-room-schedule-field button{appearance:none;background:var(--card-background-color);border:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;border-radius:0;justify-content:center;align-items:center;width:24px;min-width:0;height:24px;padding:0;display:flex}.ha-vacuum-scheduler-frequency-stepper button:first-child{border-radius:6px 0 0 6px}.ha-vacuum-scheduler-frequency-stepper button:last-child{border-inline-start:0;border-radius:0 6px 6px 0}.ha-vacuum-scheduler-frequency-field button:disabled,.ha-vacuum-scheduler-frequency-field button[data-disabled],.ha-vacuum-scheduler-room-schedule-field button:disabled,.ha-vacuum-scheduler-room-schedule-field button[data-disabled]{cursor:default;opacity:.45}.ha-vacuum-scheduler-frequency-field button ha-icon,.ha-vacuum-scheduler-room-schedule-field button ha-icon{--mdc-icon-size:16px}.ha-vacuum-scheduler-frequency-field input,.ha-vacuum-scheduler-room-schedule-field input{appearance:textfield;background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;text-align:center;border-inline-start:0;border-radius:0;width:42px;min-width:0;height:24px;padding:0 4px;font-size:13px}.ha-vacuum-scheduler-frequency-field input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-frequency-field input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-room-schedule-field input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-room-schedule-field input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-control-label{color:var(--secondary-text-color);white-space:nowrap;font-size:11px;font-weight:600;line-height:1}.ha-vacuum-scheduler-segment-group{background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:7px;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column;min-width:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-segment-group button{appearance:none;border:0;border-inline-end:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;background:0 0;justify-content:center;align-items:center;gap:3px;min-width:0;min-height:24px;padding:0 5px;font-size:12px;font-weight:600;display:flex}.ha-vacuum-scheduler-segment-group button:last-child{border-inline-end:0}.ha-vacuum-scheduler-segment-group button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-segment-group button[data-pressed]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-segment-group button:disabled,.ha-vacuum-scheduler-segment-group button[data-disabled]{cursor:default;opacity:.6}.ha-vacuum-scheduler-segment-group ha-icon{--mdc-icon-size:16px;flex:none}.ha-vacuum-scheduler-mode-segments ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-add-btn{appearance:none;color:var(--secondary-text-color);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:none;justify-content:center;align-items:center;width:32px;min-width:0;height:32px;padding:0;display:flex}.ha-vacuum-scheduler-add-btn:hover{background:var(--secondary-background-color)}.ha-vacuum-scheduler-add-btn:disabled{cursor:default;opacity:.45}.ha-vacuum-scheduler-add-btn ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-schedule-list{gap:8px;display:grid}.ha-vacuum-scheduler-schedule-rows{gap:8px;width:100%;min-height:48px;margin:0;padding:0;list-style:none;display:grid}.ha-vacuum-scheduler-schedule-item{border:1px solid var(--divider-color);border-radius:8px;grid-template-columns:20px 48px minmax(0,1fr) minmax(88px,108px) 32px;align-items:center;gap:6px;min-width:0;min-height:42px;padding:5px 7px;list-style:none;display:grid}.ha-vacuum-scheduler-schedule-days,.ha-vacuum-scheduler-schedule-time{background:var(--card-background-color);border:1px solid var(--divider-color);box-sizing:border-box;color:var(--primary-text-color);font:inherit;border-radius:6px;width:100%;min-width:0;min-height:30px;font-size:13px}.ha-vacuum-scheduler-schedule-days{grid-template-columns:repeat(7,minmax(0,1fr));padding:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-schedule-days button{appearance:none;border:0;border-right:1px solid var(--divider-color);color:var(--secondary-text-color);cursor:pointer;font:inherit;background:0 0;justify-content:center;align-items:center;min-width:0;min-height:28px;padding:0;font-size:11px;font-weight:700;line-height:1;display:flex}.ha-vacuum-scheduler-schedule-days button:last-child{border-right:0}.ha-vacuum-scheduler-schedule-days button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-schedule-days button[data-pressed]{background:color-mix(in srgb, var(--primary-color) 16%, transparent);color:var(--primary-color)}.ha-vacuum-scheduler-schedule-days button:disabled,.ha-vacuum-scheduler-schedule-days button[data-disabled]{cursor:default}.ha-vacuum-scheduler-ui-tooltip-positioner{z-index:20}.ha-vacuum-scheduler-ui-tooltip{background:var(--primary-text-color,#1c1c1c);color:var(--card-background-color,#fff);font:inherit;pointer-events:none;border-radius:5px;max-width:220px;padding:5px 7px;font-size:11px;font-weight:600;line-height:1.2}.ha-vacuum-scheduler-schedule-time{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:2px;height:30px;padding:0 5px;display:grid}.ha-vacuum-scheduler-schedule-time input{appearance:textfield;color:var(--primary-text-color);font:inherit;text-align:center;background:0 0;border:0;min-width:0;height:100%;padding:0;font-size:13px;font-weight:700}.ha-vacuum-scheduler-schedule-time input::-webkit-inner-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-schedule-time input::-webkit-outer-spin-button{appearance:none;margin:0}.ha-vacuum-scheduler-schedule-time input:focus{outline:0}.ha-vacuum-scheduler-schedule-time:focus-within{border-color:var(--primary-color)}.ha-vacuum-scheduler-schedule-time span{color:var(--secondary-text-color);font-size:13px;font-weight:700;line-height:1}.ha-vacuum-scheduler-drag-handle{color:var(--secondary-text-color);cursor:grab;background:0 0;border:0;justify-content:center;min-width:20px;padding:0;display:inline-flex}.ha-vacuum-scheduler-drag-handle ha-icon{--mdc-icon-size:18px;pointer-events:none}.ha-vacuum-scheduler-drag-handle:hover,.ha-vacuum-scheduler-drag-handle:focus-visible{color:var(--primary-text-color)}.ha-vacuum-scheduler-drag-handle:active{cursor:grabbing}.ha-vacuum-scheduler-schedule-enabled{justify-self:center;min-width:0;max-width:48px}.ha-vacuum-scheduler-delete-btn{appearance:none;color:var(--error-color);cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;justify-self:center;align-items:center;width:32px;min-width:0;height:32px;padding:0;display:flex}.ha-vacuum-scheduler-delete-btn:hover{background:color-mix(in srgb, var(--error-color) 10%, transparent)}.ha-vacuum-scheduler-delete-btn:disabled{cursor:default;opacity:.45}.ha-vacuum-scheduler-delete-btn ha-icon{--mdc-icon-size:18px}.ha-vacuum-scheduler-schedule-error{color:var(--error-color);margin:0;font-size:12px}@media (width<=760px){.ha-vacuum-scheduler-section-head{flex-direction:column;align-items:stretch}[data-layout-id=schedule-section]>.ha-vacuum-scheduler-section-head,[data-layout-id=current-run]>.ha-vacuum-scheduler-section-head,[data-layout-id=rooms-section]>.ha-vacuum-scheduler-section-head{flex-direction:row;align-items:center}[data-layout-id=schedule-section] .ha-vacuum-scheduler-add-btn{margin-left:auto}.ha-vacuum-scheduler-rooms{grid-template-columns:1fr}.ha-vacuum-scheduler-room-controls{grid-template-columns:repeat(2,minmax(0,1fr))}.ha-vacuum-scheduler-schedule-item{grid-template-columns:20px 48px minmax(0,1fr) 32px}.ha-vacuum-scheduler-schedule-days{grid-area:2/1/auto/-1}.ha-vacuum-scheduler-schedule-time{grid-area:1/3}.ha-vacuum-scheduler-delete-btn,.ha-vacuum-scheduler-drag-handle,.ha-vacuum-scheduler-schedule-enabled{grid-row:1}}@media (width<=420px){.ha-vacuum-scheduler-room-controls{grid-template-columns:1fr}.ha-vacuum-scheduler-compact-field{grid-template-columns:58px minmax(0,1fr)}.ha-vacuum-scheduler-frequency-stepper{grid-template-columns:28px 64px 28px}.ha-vacuum-scheduler-frequency-field button{width:28px}.ha-vacuum-scheduler-frequency-field input{width:64px}}.ha-vacuum-scheduler-cleaning-plan-card{color:var(--ha-color-text-primary,var(--primary-text-color));font-family:var(--ha-font-family-body,Roboto, \"Noto Sans\", sans-serif);gap:var(--ha-space-3,12px);padding:var(--ha-space-4,16px);position:relative}.ha-vacuum-scheduler-cleaning-plan-card,.ha-vacuum-scheduler-cleaning-plan-card *{box-sizing:border-box}.ha-vacuum-scheduler-cleaning-plan-card [data-layout-id=current-run],.ha-vacuum-scheduler-cleaning-plan-card>.ha-vacuum-scheduler-view-frame{flex-direction:column;flex:auto;min-height:0;display:flex}.ha-vacuum-scheduler-card-header{align-items:center;gap:var(--ha-space-2,8px);grid-template-columns:minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-card-header-copy{min-width:0}.ha-vacuum-scheduler-card-header-copy h2,.ha-vacuum-scheduler-card-header-copy p{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.ha-vacuum-scheduler-card-header-copy p,.ha-vacuum-scheduler-view-head-copy p{color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-card-header-actions,.ha-vacuum-scheduler-view-head-actions,.ha-vacuum-scheduler-timeline-main,.ha-vacuum-scheduler-timeline-side,.ha-vacuum-scheduler-footer-actions,.ha-vacuum-scheduler-inline-error-actions{align-items:center;gap:var(--ha-space-2,8px);display:flex}.ha-vacuum-scheduler-card-header-actions,.ha-vacuum-scheduler-view-head-actions{flex:none;justify-content:flex-end}.ha-vacuum-scheduler-icon-button{appearance:none;color:var(--ha-color-text-secondary,var(--secondary-text-color));cursor:pointer;background:0 0;border:0;border-radius:50%;justify-content:center;align-items:center;min-width:0;padding:0;display:inline-flex}.ha-vacuum-scheduler-icon-button:hover{background:var(--ha-color-fill-neutral-normal-hover,var(--secondary-background-color));color:var(--ha-color-text-primary,var(--primary-text-color))}.ha-vacuum-scheduler-touch-button{width:40px;height:40px}.ha-vacuum-scheduler-touch-button ha-icon{--mdc-icon-size:21px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-primary,var(--primary-text-color));height:40px;padding:0 var(--ha-space-3,12px);justify-content:center;align-items:center;gap:5px;font-size:12px;display:inline-flex}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button:hover{background:var(--ha-color-fill-neutral-normal-hover,var(--secondary-background-color));border-color:var(--ha-color-border-neutral-normal,var(--divider-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button:disabled{color:var(--ha-color-text-disabled,var(--disabled-text-color));opacity:.55}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-primary-action{background:var(--ha-color-fill-primary-loud-resting,var(--primary-color));border-color:var(--ha-color-border-primary-loud,var(--primary-color));color:var(--ha-color-on-primary-loud,var(--text-primary-color,#fff))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-primary-action:hover{background:var(--ha-color-fill-primary-loud-hover,var(--primary-color));border-color:var(--ha-color-border-primary-loud,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-danger-action{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));border-color:var(--ha-color-border-danger-normal,var(--error-color));color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-view-frame{align-self:stretch;gap:var(--ha-space-3,12px);flex-direction:column;min-width:0;min-height:100%;display:flex}.ha-vacuum-scheduler-view-head{align-items:center;gap:var(--ha-space-2,8px);grid-template-columns:40px minmax(0,1fr) auto;min-height:44px;display:grid}.ha-vacuum-scheduler-view-head-copy{min-width:0}.ha-vacuum-scheduler-view-head-copy h3,.ha-vacuum-scheduler-view-head-copy p{margin:0}.ha-vacuum-scheduler-view-head-copy h3{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px}.ha-vacuum-scheduler-view-head-copy p{font-size:12px}.ha-vacuum-scheduler-view-scroll{align-content:start;gap:var(--ha-space-3,12px);flex:auto;min-width:0;min-height:0;display:grid}.ha-vacuum-scheduler-footer-actions{padding-top:var(--ha-space-2,8px);flex-wrap:wrap;justify-content:flex-end;margin-top:auto}.ha-vacuum-scheduler-flow-actions{grid-template-columns:repeat(auto-fit,minmax(120px,1fr));width:100%;display:grid}.ha-vacuum-scheduler-flow-actions .ha-vacuum-scheduler-action-button{width:100%;height:44px}.ha-vacuum-scheduler-run-actions{grid-template-columns:repeat(3,minmax(0,1fr))}@container (width<=310px){.ha-vacuum-scheduler-flow-actions .ha-vacuum-scheduler-action-button ha-icon{display:none}}@container (width<=360px){.ha-vacuum-scheduler-run-actions .ha-vacuum-scheduler-action-button ha-icon{display:none}.ha-vacuum-scheduler-run-actions .ha-vacuum-scheduler-action-button{font-size:11px}}.ha-vacuum-scheduler-quick{--accent:var(--ha-color-on-primary-normal,var(--primary-color));--line:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:minmax(0,1fr);gap:16px;display:grid}.ha-vacuum-scheduler-quick button:not(.ha-vacuum-scheduler-action-button){font:inherit;color:var(--accent);cursor:pointer;overflow-wrap:anywhere;background:0 0;border:0;justify-content:center;align-items:center;gap:6px;min-width:0;min-height:40px;padding:4px;font-size:13px;font-weight:500;display:flex}.ha-vacuum-scheduler-quick button:disabled{opacity:.6;cursor:default}.ha-vacuum-scheduler-quick small{color:var(--secondary-text-color);margin-top:3px;font-size:12px;font-weight:400;display:block}.ha-vacuum-scheduler-quick ha-icon{--mdc-icon-size:20px;flex:none}.ha-vacuum-scheduler-quick :is(.quick-heading,.quick-tools,.quick-favorites){justify-content:space-between;align-items:center;gap:8px;display:flex}.ha-vacuum-scheduler-quick .quick-heading{min-height:40px;margin:-8px 0 2px}.ha-vacuum-scheduler-quick .quick-heading h3{margin:0}.ha-vacuum-scheduler-quick .quick-favorites{flex-wrap:wrap;justify-content:flex-start}.ha-vacuum-scheduler-quick .quick-favorites button{background:color-mix(in srgb, var(--accent) 10%, transparent);text-align:left;border-radius:22px;max-width:100%;padding:6px 12px}.ha-vacuum-scheduler-quick .quick-rooms,.ha-vacuum-scheduler-quick .quick-modes{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;display:grid}.ha-vacuum-scheduler-quick .quick-modes{grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}.ha-vacuum-scheduler-quick .quick-rooms button,.ha-vacuum-scheduler-quick .quick-modes button{color:inherit;border:1px solid var(--line);border-radius:12px}.ha-vacuum-scheduler-quick .quick-rooms button{text-align:left;justify-content:space-between;min-height:64px;padding:10px;font-size:15px}.ha-vacuum-scheduler-quick .quick-rooms ha-icon{color:var(--secondary-text-color)}.ha-vacuum-scheduler-quick .quick-modes button{-webkit-hyphens:auto;hyphens:auto;flex-direction:column;padding:8px 2px;font-size:12px}.ha-vacuum-scheduler-quick button[aria-pressed=true]{border-color:var(--accent);background:color-mix(in srgb, var(--accent) 10%, transparent)}.ha-vacuum-scheduler-quick button[aria-pressed=true] ha-icon{color:var(--accent)}.ha-vacuum-scheduler-quick .ha-vacuum-scheduler-primary-action{border-radius:12px;width:100%;height:48px;font-size:16px}.ha-vacuum-scheduler-quick .ha-vacuum-scheduler-primary-action:disabled{color:var(--secondary-text-color);background:var(--secondary-background-color);opacity:1;border-color:#0000}.ha-vacuum-scheduler-favorite label{gap:6px;font-size:13px;font-weight:500;display:grid}.ha-vacuum-scheduler-favorite p{margin-top:6px}.ha-vacuum-scheduler-favorite [role=alert]{color:var(--error-color)}.ha-vacuum-scheduler-favorite input{font:inherit;color:inherit;border:1px solid var(--ha-color-border-neutral-normal,var(--divider-color));background:0 0;border-radius:8px;flex:1;min-width:0;padding:10px;font-size:16px}.ha-vacuum-scheduler-queue .ha-vacuum-scheduler-section-head-actions{margin-bottom:8px}.ha-vacuum-scheduler-queue summary{cursor:pointer;color:var(--primary-color);padding:14px 0;font-size:14px}.ha-vacuum-scheduler-progress{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border-radius:12px;gap:12px;padding:16px;display:grid}.ha-vacuum-scheduler-progress div{overflow-wrap:anywhere;gap:4px;display:grid}.ha-vacuum-scheduler-progress span{color:var(--secondary-text-color);font-size:12px}.ha-vacuum-scheduler-progress progress{accent-color:var(--primary-color);width:100%;height:8px}.ha-vacuum-scheduler-run-actions .ha-vacuum-scheduler-action-button{white-space:normal;overflow-wrap:anywhere;min-width:0;padding:0 4px}.ha-vacuum-scheduler-next-cleanup{border-top:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));align-items:center;gap:var(--ha-space-3,12px);min-height:44px;padding-top:var(--ha-space-2,8px);justify-content:space-between;display:flex}.ha-vacuum-scheduler-next-cleanup .ha-vacuum-scheduler-action-button{white-space:normal;flex-shrink:0;max-width:46%}.ha-vacuum-scheduler-next-cleanup>div{align-items:baseline;gap:var(--ha-space-1,4px) var(--ha-space-2,8px);flex-wrap:wrap;min-width:0;display:flex}.ha-vacuum-scheduler-next-cleanup span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-next-cleanup strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px;font-weight:500}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head{margin-bottom:var(--ha-space-2,8px);flex-direction:row;align-items:center}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head>div{min-width:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-section-head-actions-only{justify-content:flex-end}.ha-vacuum-scheduler-active-queue-head p{font-size:12px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-list{gap:6px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border-radius:var(--ha-border-radius-md,8px);gap:var(--ha-space-2,8px);min-height:52px;padding:var(--ha-space-2,8px);border:1px solid #0000}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-running,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-item.ha-vacuum-scheduler-queued{border-color:var(--ha-color-border-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-main{min-width:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-copy strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px;font-weight:600}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-copy span{color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-timeline-badge{background:var(--ha-color-fill-primary-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-status-failed{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-queue-step-editable{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr) 40px;display:grid}.ha-vacuum-scheduler-queue-step:not(.ha-vacuum-scheduler-queue-step-editable){grid-template-columns:minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-active-step-actions{gap:var(--ha-space-1,4px);display:flex}.ha-vacuum-scheduler-active-step-actions .ha-vacuum-scheduler-action-button{height:36px;padding-inline:var(--ha-space-2,8px)}.ha-vacuum-scheduler-queue-step[data-dragging=true],.ha-vacuum-scheduler-plan-step[data-dragging=true]{box-shadow:var(--ha-card-box-shadow,0 4px 12px #0000002e);opacity:.82;z-index:2}.ha-vacuum-scheduler-plan-step{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr) auto;display:grid}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-icon{--mdc-icon-size:25px}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-side{flex-wrap:nowrap;gap:0}.ha-vacuum-scheduler-sort-handle{touch-action:none;border-radius:50%;justify-content:center;align-items:center;width:40px;height:40px}.ha-vacuum-scheduler-sort-handle ha-icon{--mdc-icon-size:22px}.ha-vacuum-scheduler-selected-room-row{border-color:var(--ha-color-border-primary-normal,var(--primary-color));grid-template-columns:40px minmax(0,1fr) 40px;display:grid}.ha-vacuum-scheduler-settings-order-row{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));grid-template-columns:40px minmax(0,1fr);display:grid}.ha-vacuum-scheduler-available-room-row{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color))}.ha-vacuum-scheduler-picker-section{gap:6px;display:grid}.ha-vacuum-scheduler-picker-section .ha-vacuum-scheduler-section-head{margin-bottom:0}.ha-vacuum-scheduler-compact-empty{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px dashed var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);color:var(--ha-color-text-secondary,var(--secondary-text-color));min-height:44px;padding:var(--ha-space-2,8px) 10px;align-items:center;font-size:12px;display:flex}.ha-vacuum-scheduler-plan-editor{gap:var(--ha-space-2,8px);display:grid}.ha-vacuum-scheduler-plan-editor .ha-vacuum-scheduler-compact-field{grid-template-columns:74px minmax(0,1fr);min-height:52px}.ha-vacuum-scheduler-touch-segments button{min-height:40px}.ha-vacuum-scheduler-inline-error{background:var(--ha-color-fill-danger-normal-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-danger-normal,var(--error-color));border-radius:var(--ha-border-radius-md,8px);gap:var(--ha-space-2,8px);padding:10px;display:grid}.ha-vacuum-scheduler-inline-error-copy{align-items:flex-start;gap:var(--ha-space-2,8px);display:flex}.ha-vacuum-scheduler-inline-error-copy>ha-icon{--mdc-icon-size:22px;color:var(--ha-color-on-danger-normal,var(--error-color));flex:none}.ha-vacuum-scheduler-inline-error-copy>div{gap:2px;display:grid}.ha-vacuum-scheduler-inline-error-copy strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:13px}.ha-vacuum-scheduler-inline-error-copy span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-inline-error-actions{flex-wrap:wrap;justify-content:flex-end}.ha-vacuum-scheduler-confirmation-backdrop,.ha-vacuum-scheduler-confirmation-viewport{position:absolute;inset:0}.ha-vacuum-scheduler-confirmation-backdrop{background:var(--ha-color-overlay-backdrop,#00000070);border-radius:var(--ha-card-border-radius,var(--ha-border-radius-lg,12px));z-index:30}.ha-vacuum-scheduler-confirmation-viewport{padding:var(--ha-space-4,16px);z-index:31;justify-content:center;align-items:center;display:flex}.ha-vacuum-scheduler-confirmation-dialog{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border:1px solid var(--ha-color-border-neutral-normal,var(--divider-color));border-radius:var(--ha-border-radius-lg,12px);box-shadow:var(--ha-card-box-shadow,0 8px 24px #0000003d);gap:var(--ha-space-3,12px);max-width:320px;padding:var(--ha-space-4,16px);width:100%;display:grid}.ha-vacuum-scheduler-confirmation-dialog>ha-icon{--mdc-icon-size:28px;color:var(--ha-color-on-danger-normal,var(--error-color))}.ha-vacuum-scheduler-confirmation-copy{gap:var(--ha-space-1,4px);display:grid}.ha-vacuum-scheduler-confirmation-title,.ha-vacuum-scheduler-confirmation-description{margin:0}.ha-vacuum-scheduler-confirmation-title{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px;font-weight:600}.ha-vacuum-scheduler-confirmation-description{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:13px;line-height:1.4}.ha-vacuum-scheduler-confirmation-actions{gap:var(--ha-space-2,8px);grid-template-columns:repeat(2,minmax(0,1fr));display:grid}.ha-vacuum-scheduler-confirmation-actions .ha-vacuum-scheduler-action-button{white-space:normal;width:100%;height:auto;min-height:44px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-confirm-action{background:var(--ha-color-fill-danger-loud-resting,var(--error-color));border-color:var(--ha-color-border-danger-loud,var(--error-color));color:var(--ha-color-on-danger-loud,#fff)}.ha-vacuum-scheduler-settings-tabs{z-index:2;position:sticky;top:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group{background:var(--ha-color-form-background,var(--secondary-background-color));border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button{border-color:var(--ha-color-border-neutral-quiet,var(--divider-color));color:var(--ha-color-text-secondary,var(--secondary-text-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button.ha-vacuum-scheduler-selected,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-segment-group button[data-pressed]{background:var(--ha-color-fill-primary-normal-resting,var(--secondary-background-color));color:var(--ha-color-on-primary-normal,var(--primary-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border:0;border-bottom:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:0;min-height:48px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs button{color:var(--ha-color-text-secondary,var(--secondary-text-color));min-height:48px;padding:0 var(--ha-space-3,12px);background:0 0;border:0;border-bottom:3px solid #0000;border-radius:0;font-size:14px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-settings-tabs button[data-pressed]{border-bottom-color:var(--ha-color-border-primary-normal,var(--primary-color));color:var(--ha-color-on-primary-normal,var(--primary-color));background:0 0}.ha-vacuum-scheduler-settings-rooms,.ha-vacuum-scheduler-settings-rooms .ha-vacuum-scheduler-rooms{gap:var(--ha-space-2,8px);display:grid}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings{background:var(--ha-card-background,var(--card-background-color,var(--ha-color-surface-default,#fff)));border-color:var(--ha-card-border-color,var(--ha-color-border-neutral-quiet,var(--divider-color)));border-radius:var(--ha-card-border-radius,var(--ha-border-radius-lg,12px));gap:0;padding:0;display:grid;overflow:hidden}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-head{min-height:52px;padding:0 var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-title span{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:16px}.ha-vacuum-scheduler-room-settings-meta{gap:var(--ha-space-2,8px);grid-template-columns:repeat(2,auto);display:grid}.ha-vacuum-scheduler-room-settings-meta>span{justify-items:end;line-height:1.2;display:grid}.ha-vacuum-scheduler-room-settings-meta small{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:10px}.ha-vacuum-scheduler-room-settings-meta strong{color:var(--ha-color-text-primary,var(--primary-text-color));font-size:11px;font-weight:500}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-controls{padding-bottom:var(--ha-space-1,4px);grid-template-columns:minmax(0,1fr);gap:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-compact-field{min-height:52px;padding:6px var(--ha-space-3,12px);background:0 0;border-radius:0;grid-template-columns:82px minmax(0,1fr)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-segment-group button{min-height:40px;padding-inline:var(--ha-space-1,4px);font-size:13px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-stepper{grid-template-columns:40px 56px 40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-control{justify-content:flex-end}.ha-vacuum-scheduler-room-schedule-control{align-items:center;gap:var(--ha-space-1,4px);justify-content:flex-end;min-width:0;display:flex}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field{grid-template-columns:74px minmax(0,1fr)}.ha-vacuum-scheduler-room-schedule-control .ha-vacuum-scheduler-room-enabled-switch{margin-inline:0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field .ha-vacuum-scheduler-frequency-stepper{grid-template-columns:30px 40px 30px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field button{width:30px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-schedule-field input,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-field button{width:40px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-frequency-field input{width:56px;height:40px}.ha-vacuum-scheduler-settings-preferences{gap:var(--ha-space-3,12px);display:grid}.ha-vacuum-scheduler-preference-row{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);align-items:center;gap:var(--ha-space-3,12px);min-height:56px;padding:var(--ha-space-2,8px) var(--ha-space-3,12px);justify-content:space-between;display:flex}.ha-vacuum-scheduler-preference-row>div{gap:2px;display:grid}.ha-vacuum-scheduler-preference-row strong{font-size:13px}.ha-vacuum-scheduler-preference-row span{color:var(--ha-color-text-secondary,var(--secondary-text-color));font-size:12px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-strategy-field{background:var(--ha-color-fill-neutral-quiet-resting,var(--secondary-background-color));border:1px solid var(--ha-color-border-neutral-quiet,var(--divider-color));border-radius:var(--ha-border-radius-md,8px);min-height:56px;padding:var(--ha-space-2,8px) var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-rows{gap:var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-item{gap:var(--ha-space-2,8px);grid-template-columns:40px 48px minmax(0,1fr) 40px;padding:10px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-add-btn,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-delete-btn,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-item>.ha-vacuum-scheduler-drag-handle{align-items:center;width:40px;min-width:40px;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-days button,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-time{min-height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-time{grid-area:1/3;height:40px}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-schedule-days{grid-area:2/1/auto/-1}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch{background:var(--ha-color-fill-neutral-loud-resting,var(--switch-unchecked-track-color))}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch:checked,.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-toggle-switch[data-checked]{background:var(--ha-color-fill-primary-loud-resting,var(--switch-checked-track-color))}@media (width<=520px){.ha-vacuum-scheduler-cleaning-plan-card{gap:var(--ha-space-3,12px);padding:var(--ha-space-3,12px)}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-action-button{padding-inline:var(--ha-space-2,8px)}.ha-vacuum-scheduler-card-header-actions{gap:var(--ha-space-1,4px)}.ha-vacuum-scheduler-plan-step{grid-template-columns:40px minmax(0,1fr)}.ha-vacuum-scheduler-plan-step .ha-vacuum-scheduler-timeline-side{grid-column:2;justify-self:end}.ha-vacuum-scheduler-queue-step.ha-vacuum-scheduler-running{grid-template-columns:minmax(0,1fr)}.ha-vacuum-scheduler-queue-step.ha-vacuum-scheduler-running .ha-vacuum-scheduler-timeline-side{justify-self:stretch}.ha-vacuum-scheduler-active-step-actions,.ha-vacuum-scheduler-active-step-actions .ha-vacuum-scheduler-action-button{flex:1 1 0}.ha-vacuum-scheduler-cleaning-plan-card .ha-vacuum-scheduler-room-settings .ha-vacuum-scheduler-room-head{padding-block:var(--ha-space-2,8px);align-items:flex-start}.ha-vacuum-scheduler-room-settings-meta{gap:var(--ha-space-1,4px)}}", Jn = /* @__PURE__ */ ie(/* @__PURE__ */ z(), /* @__PURE__ */ D()), Yn = (e, t) => /* @__PURE__ */ ie(/* @__PURE__ */ ee(), /* @__PURE__ */ w(), /* @__PURE__ */ E(e), /* @__PURE__ */ T(t)), Xn = /* @__PURE__ */ R([
	"vacuum",
	"mop",
	"vacuum_mop",
	"mop_after_vacuum"
]), Zn = /* @__PURE__ */ ne([/* @__PURE__ */ P(1), /* @__PURE__ */ P(2)]), Qn = /* @__PURE__ */ R([
	"scheduled",
	"due",
	"custom"
]), $n = /* @__PURE__ */ R([
	"running",
	"pause_requested",
	"paused",
	"resume_requested",
	"home_requested",
	"paused_at_home",
	"waiting_for_charge"
]), er = /* @__PURE__ */ R([
	"pending",
	"running",
	"done",
	"skipped",
	"cancelled",
	"failed"
]), tr = /* @__PURE__ */ L({
	cleaning_mode: Xn,
	due: /* @__PURE__ */ N(),
	enabled: /* @__PURE__ */ N(),
	frequency_days: /* @__PURE__ */ ee(),
	id: Jn,
	last_cleaned: /* @__PURE__ */ F(/* @__PURE__ */ z()),
	mop_passes: Zn,
	name: /* @__PURE__ */ z(),
	next_clean: /* @__PURE__ */ z(),
	repeats: Yn(1, 4),
	skipped_date: /* @__PURE__ */ I(/* @__PURE__ */ z()),
	segment_id: /* @__PURE__ */ ee(),
	suction_level: Yn(0, 3),
	water_volume: Yn(1, 5)
}), nr = /* @__PURE__ */ L({
	days: /* @__PURE__ */ ie(/* @__PURE__ */ M(/* @__PURE__ */ R([
		"monday",
		"tuesday",
		"wednesday",
		"thursday",
		"friday",
		"saturday",
		"sunday"
	])), /* @__PURE__ */ D()),
	enabled: /* @__PURE__ */ N(),
	id: Jn,
	time: /* @__PURE__ */ ie(/* @__PURE__ */ z(), /* @__PURE__ */ O(/^(?:[01]\d|2[0-3]):[0-5]\d$/))
}), rr = {
	room_id: Jn,
	kind: /* @__PURE__ */ P("vacuum"),
	iterations: Yn(1, 4),
	suction_level: Yn(0, 3)
}, ir = {
	room_id: Jn,
	kind: /* @__PURE__ */ P("mop"),
	water_volume: Yn(1, 5)
}, ar = /* @__PURE__ */ re("kind", [/* @__PURE__ */ L(rr), /* @__PURE__ */ L(ir)]), or = {
	step_id: Jn,
	room_name: /* @__PURE__ */ z(),
	segment_id: /* @__PURE__ */ ee(),
	status: er,
	started_at: /* @__PURE__ */ I(/* @__PURE__ */ z()),
	finished_at: /* @__PURE__ */ I(/* @__PURE__ */ z())
}, sr = /* @__PURE__ */ re("kind", [/* @__PURE__ */ L({
	...rr,
	...or
}), /* @__PURE__ */ L({
	...ir,
	...or
})]), cr = /* @__PURE__ */ L({
	run_id: Jn,
	source: Qn,
	started_at: /* @__PURE__ */ z(),
	status: $n,
	current_step_id: /* @__PURE__ */ F(Jn),
	steps: /* @__PURE__ */ M(sr),
	available_actions: /* @__PURE__ */ M(/* @__PURE__ */ R([
		"pause",
		"resume",
		"home",
		"cancel"
	]))
}), lr = /* @__PURE__ */ te(/* @__PURE__ */ z()), ur = /* @__PURE__ */ L({
	favorites: /* @__PURE__ */ te(/* @__PURE__ */ M(/* @__PURE__ */ L({
		id: Jn,
		revision: /* @__PURE__ */ ee(),
		name: Jn,
		steps: /* @__PURE__ */ M(ar)
	}))),
	active_run: /* @__PURE__ */ F(cr),
	dismissed_today: /* @__PURE__ */ te(/* @__PURE__ */ N()),
	scheduler_id: Jn,
	scheduler_name: lr,
	due_room_ids: /* @__PURE__ */ M(Jn),
	enabled: /* @__PURE__ */ N(),
	last_error: /* @__PURE__ */ I(/* @__PURE__ */ z()),
	last_skip_reason: /* @__PURE__ */ I(/* @__PURE__ */ z()),
	mop_after_vacuum_strategy: /* @__PURE__ */ R(["per_room", "after_all"]),
	next_scheduled: /* @__PURE__ */ I(/* @__PURE__ */ ie(/* @__PURE__ */ z(), /* @__PURE__ */ C((e) => Number.isFinite(Date.parse(e))))),
	room_order: /* @__PURE__ */ M(Jn),
	rooms: /* @__PURE__ */ M(tr),
	schedule: /* @__PURE__ */ M(nr),
	vacuum_entity: Jn,
	vacuum_status: /* @__PURE__ */ te(/* @__PURE__ */ L({
		battery_level: lr,
		dock_status: lr,
		error: lr,
		fan: lr,
		mode: lr,
		mop_attachment: lr,
		state: lr,
		status_flag: lr,
		water: lr
	}))
}), dr = /* @__PURE__ */ L({
	code: /* @__PURE__ */ z(),
	message: /* @__PURE__ */ z()
});
function fr(e) {
	let t = /* @__PURE__ */ ae(dr, e);
	if (t.success) {
		let { code: e } = t.output;
		return Object.hasOwn(In, e) ? e : "service_failed";
	}
	return /* @__PURE__ */ S(e) ? "invalid_state" : "connection_failed";
}
function pr(e, t) {
	let n = !1, r;
	return e.connection ? e.connection.subscribeMessage((e) => {
		if (n) return;
		let r = /* @__PURE__ */ ae(/* @__PURE__ */ M(ur), e);
		r.success ? t(r.output) : t([], "invalid_state");
	}, { type: "vacuum_scheduler/subscribe" }).then((e) => {
		n ? e() : r = e;
	}).catch((e) => {
		n || t([], fr(e));
	}) : t([], "connection_failed"), () => {
		n = !0, r?.();
	};
}
// src/state/backends/home-assistant-scheduler-backend.ts
var mr = class {
	hass;
	state;
	stop;
	listeners = /* @__PURE__ */ new Set();
	constructor(e, t) {
		this.hass = e, this.state = {
			config: t,
			connecting: !0
		};
	}
	getState = () => this.state;
	publish(e) {
		this.state = e;
		for (let t of this.listeners) t(e);
	}
	connect() {
		let { config: e } = this.state;
		this.stop = pr(this.hass, (t, n) => {
			let r = e.selected_scheduler_id, i = r ? t.find((e) => e.scheduler_id === r) : t.length === 1 ? t[0] : void 0, a = n ?? (i ? void 0 : !r && t.length > 1 ? "select_scheduler" : "scheduler_unavailable");
			this.publish({
				config: e,
				schedulerState: i,
				connectionError: a,
				connecting: !1
			});
		});
	}
	updateHass(e) {
		let t = this.hass.connection !== e.connection;
		this.hass = e, t && (this.stop?.(), this.publish({
			config: this.state.config,
			connecting: !0
		}), this.listeners.size && this.connect());
	}
	subscribe(e) {
		return this.listeners.add(e), this.listeners.size === 1 && this.connect(), () => {
			this.listeners.delete(e), this.listeners.size === 0 && this.stop?.();
		};
	}
	async request(e, t, n) {
		let r = this.hass.connection;
		if (!r || e !== this.state.schedulerState?.scheduler_id) throw Error("Scheduler unavailable");
		return await r.sendMessagePromise({
			type: "vacuum_scheduler/" + t,
			scheduler_id: e,
			...n
		});
	}
	async execute(e, t, n) {
		let r = V(ur, await this.request(e, t, n));
		if (r.scheduler_id !== e) throw Error("Unexpected scheduler");
		return r;
	}
	async previewPlan(e, t) {
		return V(/* @__PURE__ */ M(ar), await this.request(e, "preview_plan", { room_ids: t }));
	}
}, hr = /* @__PURE__ */ a(((e) => {
	var t = (J(), l(Lt));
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
})), gr = (/* @__PURE__ */ a(((e, t) => {
	t.exports = hr();
})))();
ot();
var _r = Symbol.for("pv"), vr = 0;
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
		constructor: _r,
		__v: --vr,
		__i: -1,
		__u: 0
	};
	return (i || a) && (l.__source = i, l.__self = a), H.vnode && H.vnode(l), l;
}
// src/state/vacuum-scheduler-store.tsx
J();
var yr = "10:00", br = "monday";
function xr() {
	return `schedule-${crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(2)).join("-")}`;
}
var Sr = Be(void 0);
function Cr(e) {
	return e.map((e) => ({
		...e,
		days: [...e.days]
	}));
}
function wr(e) {
	let t = /* @__PURE__ */ new Set(), n = {
		...e.getState(),
		loading: !1
	}, r = 0, i = () => {
		t.forEach((e) => {
			e();
		});
	}, a = (e) => {
		n = {
			...n,
			...e(n)
		}, i();
	}, o = e.subscribe((e) => {
		n.schedulerState?.scheduler_id === e.schedulerState?.scheduler_id ? n = {
			...n,
			...e
		} : (r++, n = {
			...e,
			loading: !1
		}), i();
	});
	async function s(e) {
		let t = n.schedulerState?.scheduler_id;
		if (!t || n.loading) return;
		let i = r;
		a(() => ({
			loading: !0,
			errorMessage: void 0
		}));
		try {
			let n = await e(t);
			return r === i ? (a(() => ({ loading: !1 })), n) : void 0;
		} catch (e) {
			r === i && a(() => ({
				loading: !1,
				errorMessage: fr(e)
			}));
			return;
		}
	}
	let c = async (t, r = {}) => {
		let i = n.schedulerState, o = await s((n) => e.execute(n, t, r));
		return o && n.schedulerState === i && a(() => ({ schedulerState: o })), o;
	}, l = (e) => c("update_global", { config: e }), u = async (e) => await l({ mop_after_vacuum_strategy: e }), d = (e, t) => c("update_room", {
		room_id: e.id,
		config: t
	}), f = async (e, t, n) => {
		let r = {};
		return r[t] = n, await d(e, r);
	}, p = async (e) => await l({ room_order: e }), m = (e, t = {}) => {
		let r = n.schedulerState?.active_run;
		return r ? c(e, {
			run_id: r.run_id,
			...t
		}) : Promise.resolve(void 0);
	}, h = async (e) => await l({ schedule: Cr(e) });
	return {
		getSnapshot: () => n,
		subscribe: (e) => (t.add(e), () => {
			t.delete(e);
		}),
		dispose: () => {
			r++, o(), t.clear();
		},
		actions: {
			saveFavorite: (e) => c("save_favorite", { favorite: e }),
			deleteFavorite: ({ id: e, revision: t }) => c("delete_favorite", { reference: {
				id: e,
				revision: t
			} }),
			dismissError: () => a(() => ({ errorMessage: void 0 })),
			updateGlobal: l,
			updateMopAfterVacuumStrategy: u,
			updateRoom: d,
			updateRoomValue: f,
			updateRoomOrder: p,
			markRoomClean: (e) => c("mark_room_clean", { room_ids: [e.id] }),
			dismissToday: () => c("dismiss_today"),
			previewPlan: async (t) => await s((n) => e.previewPlan(n, t)) ?? [],
			startPlan: (e, t) => c("start_plan", {
				source: e,
				steps: t
			}),
			appendSteps: (e) => m("append_steps", { steps: e }),
			reorderPendingSteps: (e) => m("reorder_pending_steps", { step_ids: e }),
			removePendingStep: (e) => m("remove_pending_step", { step_id: e }),
			skipCurrentStep: (e) => m("skip_current_step", { step_id: e }),
			markCurrentStepDone: (e) => m("mark_current_step_done", { step_id: e }),
			pauseActiveRun: () => m("pause_run"),
			resumeActiveRun: () => m("resume_run"),
			cancelActiveRun: () => m("cancel_run"),
			sendVacuumHome: () => m("send_home"),
			schedule: {
				addSchedule: async () => await h([...Cr(n.schedulerState?.schedule ?? []), {
					id: xr(),
					enabled: !0,
					days: [br],
					time: yr
				}]),
				removeSchedule: async (e) => await h(Cr(n.schedulerState?.schedule ?? []).filter((t) => t.id !== e)),
				reorderSchedule: async (e, t) => {
					let r = Cr(n.schedulerState?.schedule ?? []), i = r.findIndex((t) => t.id === e), a = r.findIndex((e) => e.id === t);
					if (i === -1 || a === -1 || i === a) return n.schedulerState;
					let o = [...r], s = o.splice(i, 1)[0];
					return s ? (o.splice(a, 0, s), await h(o)) : n.schedulerState;
				},
				toggleScheduleDay: async (e, t) => {
					let r = Cr(n.schedulerState?.schedule ?? []).map((n) => {
						if (n.id !== e) return n;
						let r = new Set(n.days);
						if (r.has(t)) {
							if (r.size === 1) return n;
							r.delete(t);
						} else r.add(t);
						return {
							...n,
							days: [...r]
						};
					});
					return await h(r);
				},
				updateScheduleEnabled: async (e, t) => await h(Cr(n.schedulerState?.schedule ?? []).map((n) => n.id === e ? {
					...n,
					enabled: t
				} : n)),
				updateScheduleTimePart: async (e, t, r) => {
					let i = Cr(n.schedulerState?.schedule ?? []).map((n) => {
						if (n.id !== e || !/^\d{1,2}$/.test(r)) return n;
						let [i, a] = n.time.split(":"), o = String(Math.min(t === "hour" ? 23 : 59, Number(r))).padStart(2, "0");
						return {
							...n,
							time: t === "hour" ? `${o}:${a}` : `${i}:${o}`
						};
					});
					return await h(i);
				}
			}
		}
	};
}
function Tr({ store: e, children: t }) {
	return /* @__PURE__ */ Y(Sr.Provider, {
		value: e,
		children: t
	});
}
function Er() {
	let e = dt(Sr);
	if (!e) throw Error("useVacuumSchedulerCardStore must be used within VacuumSchedulerCardStoreProvider");
	return e;
}
function Dr(e, t) {
	let n = Er();
	return (0, gr.useSyncExternalStoreWithSelector)(n.subscribe, n.getSnapshot, void 0, e, t);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/visuallyHidden.mjs
var Or = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, kr = {
	...Or,
	position: "fixed",
	margin: 0,
	top: 0,
	left: 0
}, Ar = {
	...Or,
	position: "absolute"
};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useRefWithInit.mjs
J();
var jr = {};
function Mr(e, t) {
	let n = G(jr);
	return n.current === jr && (n.current = e(t)), n;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useMergedRefs.mjs
function Nr(e, t, n, r) {
	let i = Mr(Fr).current;
	return Ir(i, e, t, n, r) && Rr(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function Pr(e) {
	let t = Mr(Fr).current;
	return Lr(t, e) && Rr(t, e), t.callback;
}
function Fr() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function Ir(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function Lr(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function Rr(e, t) {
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
function zr(e) {
	let t = G(!0);
	t.current && (t.current = !1, e());
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/usePreviousValue.mjs
J();
function Br(e) {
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
function Vr(e) {
	return e == null || e.hasAttribute("disabled") || e.getAttribute("aria-disabled") === "true";
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useControlled.mjs
J();
function Hr({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = G(e !== void 0), [a, o] = U(() => t);
	return [i && e !== void 0 ? e : a, q((e) => {
		i || o(e);
	}, [])];
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useIsoLayoutEffect.mjs
J();
var X = typeof document < "u" ? lt : () => {};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/safeReact.mjs
J();
var Ur = { ...Lt }, Wr = Ur.useInsertionEffect, Gr = Wr && Wr !== Ur.useLayoutEffect ? Wr : (e) => e();
function Z(e) {
	let t = Mr(Kr).current;
	return t.next = e, Gr(t.effect), t.trampoline;
}
function Kr() {
	let e = {
		next: void 0,
		callback: qr,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function qr() {}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useValueAsRef.mjs
function Jr(e) {
	let t = Mr(Yr, e).current;
	return t.next = e, X(t.effect), t;
}
function Yr(e) {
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
function Xr(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var Zr = Xr("https://base-ui.com/production-error", "Base UI"), Qr = /* @__PURE__ */ a(((e) => {
	var t = (J(), l(Lt));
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
})), $r = /* @__PURE__ */ a(((e, t) => {
	t.exports = Qr();
})), ei = /* @__PURE__ */ a(((e) => {
	var t = (J(), l(Lt)), n = $r();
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
})), ti = /* @__PURE__ */ a(((e, t) => {
	t.exports = ei();
}));
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/reactVersion.mjs
J();
var ni = parseInt(Nn, 10);
function ri(e) {
	return ni >= e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/fastHooks.mjs
J();
var ii = [], ai = void 0;
function oi() {
	return ai;
}
function si(e) {
	ii.push(e);
}
function ci(e) {
	let t = (t, n) => {
		let r = Mr(ui).current, i;
		try {
			ai = r;
			for (let e of ii) e.before(r);
			i = e(t, n);
			for (let e of ii) e.after(r);
			r.didInitialize = !0;
		} finally {
			ai = void 0;
		}
		return i;
	};
	return t.displayName = e.displayName || e.name, t;
}
function li(e) {
	return /*#__PURE__*/ Bt(ci(e));
}
function ui() {
	return { didInitialize: !1 };
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/store/useStore.mjs
J();
var di = $r(), fi = ti(), pi = ri(19) ? gi : _i;
function mi(e, t, n, r, i) {
	return pi(e, t, n, r, i);
}
function hi(e, t, n, r, i) {
	let a = q(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, di.useSyncExternalStore)(e.subscribe, a, a);
}
si({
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
		}), (0, di.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function gi(e, t, n, r, i) {
	let a = oi();
	if (!a) return hi(e, t, n, r, i);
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
function _i(e, t, n, r, i) {
	return (0, fi.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/store/Store.mjs
var vi = class {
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
		return mi(this, e, t, n, r);
	}
};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/empty.mjs
function yi() {}
var bi = Object.freeze([]), xi = Object.freeze({});
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/store/ReactStore.mjs
J();
var Si = class extends vi {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		ft(e);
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
		ft(e);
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
		return ft(e), mi(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		ft(e);
		let n = Z(t ?? yi);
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
function Ci() {
	return typeof window < "u";
}
function wi(e) {
	return Di(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Ti(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Ei(e) {
	return ((Di(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function Di(e) {
	return Ci() ? e instanceof Node || e instanceof Ti(e).Node : !1;
}
function Oi(e) {
	return Ci() ? e instanceof Element || e instanceof Ti(e).Element : !1;
}
function ki(e) {
	return Ci() ? e instanceof HTMLElement || e instanceof Ti(e).HTMLElement : !1;
}
function Ai(e) {
	return !Ci() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ti(e).ShadowRoot;
}
function ji(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Hi(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function Mi(e) {
	return /^(table|td|th)$/.test(wi(e));
}
function Ni(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Pi = /transform|translate|scale|rotate|perspective|filter/, Fi = /paint|layout|strict|content/, Ii = (e) => !!e && e !== "none", Li;
function Ri(e) {
	let t = Oi(e) ? Hi(e) : e;
	return Ii(t.transform) || Ii(t.translate) || Ii(t.scale) || Ii(t.rotate) || Ii(t.perspective) || !Bi() && (Ii(t.backdropFilter) || Ii(t.filter)) || Pi.test(t.willChange || "") || Fi.test(t.contain || "");
}
function zi(e) {
	let t = Wi(e);
	for (; ki(t) && !Vi(t);) {
		if (Ri(t)) return t;
		if (Ni(t)) return null;
		t = Wi(t);
	}
	return null;
}
function Bi() {
	return Li ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
}
function Vi(e) {
	return /^(html|body|#document)$/.test(wi(e));
}
function Hi(e) {
	return Ti(e).getComputedStyle(e);
}
function Ui(e) {
	return Oi(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Wi(e) {
	if (wi(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || Ai(e) && e.host || Ei(e);
	return Ai(t) ? t.host : t;
}
function Gi(e) {
	let t = Wi(e);
	return Vi(t) ? (e.ownerDocument || e).body : ki(t) && ji(t) ? t : Gi(t);
}
function Ki(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Gi(e), i = r === e.ownerDocument?.body, a = Ti(r);
	if (i) {
		let e = qi(a);
		return t.concat(a, a.visualViewport || [], ji(r) ? r : [], e && n ? Ki(e) : []);
	}
	return t.concat(r, Ki(r, [], n));
}
function qi(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/mergeCleanups.mjs
function Ji(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/owner.mjs
function Yi(e) {
	return e?.ownerDocument || document;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/addEventListener.mjs
function Xi(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useForcedRerendering.mjs
J();
function Zi() {
	let [, e] = U({});
	return q(() => {
		e({});
	}, []);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useOnMount.mjs
J();
function Qi(e) {
	W(e, bi);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useAnimationFrame.mjs
var $i = null;
globalThis.requestAnimationFrame;
var ea = new class {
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
}(), ta = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return ea.request(e);
	}
	static cancel(e) {
		return ea.cancel(e);
	}
	currentId = $i;
	request(e) {
		this.cancel(), this.currentId = ea.request(() => {
			this.currentId = $i, e();
		});
	}
	cancel = () => {
		this.currentId !== $i && (ea.cancel(this.currentId), this.currentId = $i);
	};
	disposeEffect = () => this.cancel;
};
function na() {
	let e = Mr(ta.create).current;
	return Qi(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useTimeout.mjs
var ra = 0, ia = class e {
	static create() {
		return new e();
	}
	currentId = ra;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = ra, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== ra;
	}
	clear = () => {
		this.currentId !== ra && (clearTimeout(this.currentId), this.currentId = ra);
	};
	disposeEffect = () => this.clear;
};
function aa() {
	let e = Mr(ia.create).current;
	return Qi(e.disposeEffect), e;
}
// node_modules/.pnpm/preact@11.3.0/node_modules/preact/compat/jsx-runtime.mjs
J();
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/platform/shared.mjs
function oa() {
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
var { userAgent: sa, platform: ca, maxTouchPoints: la } = oa(), ua = sa.toLowerCase(), da = ca.toLowerCase(), fa = /^i(os$|p)/.test(da) || da === "macintel" && la > 1, pa = "android", ma = da === pa || ua.includes(pa), ha = !fa && da.startsWith("mac");
da.startsWith("win"), !ma && /^(linux|chrome os)/.test(da);
var ga = ha || fa, _a = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none");
!_a && ua.includes("firefox"), !_a && ua.includes("chrom");
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/platform/screen-reader.mjs
var va = ga, ya = /jsdom|happydom/.test(ua);
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function ba(e) {
	e.preventDefault(), e.stopPropagation();
}
function xa(e) {
	return "nativeEvent" in e;
}
function Sa(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : ma && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Ca(e) {
	return ya ? !1 : !ma && e.width === 0 && e.height === 0 || e.type === "pointerdown" && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" && (ma || e.buttons === 0) || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function wa(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function Ta(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/shadowDom.mjs
function Ea(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function Q(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && Ai(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function Da(e, t) {
	let n = e;
	for (; n;) {
		if (Oi(n) && n.matches(t)) return n;
		n = n.assignedSlot ?? n.parentNode ?? (Ai(n) ? n.host : null);
	}
	return null;
}
function Oa(e) {
	return "composedPath" in e ? e.composedPath()[0] ?? e.target : e.target;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var ka = "data-base-ui-focusable", Aa = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", ja = "ArrowLeft", Ma = "ArrowRight", Na = "ArrowUp", Pa = "ArrowDown", Fa = "data-starting-style", Ia = "data-ending-style", La = { [Fa]: "" }, Ra = { [Ia]: "" }, za = { transitionStatus(e) {
	return e === "starting" ? La : e === "ending" ? Ra : null;
} }, Ba = "data-open", Va = "data-closed", Ha = "data-anchor-hidden", Ua = "data-popup-open", Wa = "data-pressed", Ga = { [Ua]: "" }, Ka = {
	[Ua]: "",
	[Wa]: ""
}, qa = { [Ba]: "" }, Ja = { [Va]: "" }, Ya = { [Ha]: "" }, Xa = { open(e) {
	return e ? Ga : null;
} }, Za = { open(e) {
	return e ? Ka : null;
} }, Qa = {
	open(e) {
		return e ? qa : Ja;
	},
	anchorHidden(e) {
		return e ? Ya : null;
	}
}, $a = {
	...Qa,
	...za
}, eo = "data-trigger-disabled";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function to(e, t) {
	if (!Oi(e)) return !1;
	let n = e;
	if (t.hasElement(n)) return !n.hasAttribute(eo);
	for (let [, e] of t.entries()) if (Q(e, n)) return !e.hasAttribute(eo);
	return !1;
}
function no(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function ro(e) {
	return e.matches("html,body");
}
function io(e) {
	return ki(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function ao(e) {
	return Da(e, `button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Aa}`) != null;
}
function oo(e) {
	return e ? e.getAttribute("role") === "combobox" && io(e) : !1;
}
function so(e) {
	if (!e || ya) return !0;
	try {
		return e.matches(":focus-visible");
	} catch {
		return !0;
	}
}
function co(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverShared.mjs
function lo(e, t) {
	return t != null && !wa(t) ? 0 : typeof e == "function" ? e() : e;
}
function uo(e, t, n) {
	let r = lo(e, n);
	return typeof r == "number" ? r : r?.[t];
}
function fo(e) {
	return typeof e == "function" ? e() : e;
}
function po(e, t) {
	return t || e === "click" || e === "mousedown";
}
function mo(e) {
	return e?.includes("mouse") && e !== "mousedown";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function $(e, t, n, r) {
	let i = !1, a = !1, o = r ?? xi;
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
function ho(e, t, n) {
	let r = n ?? xi;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/reason-parts.mjs
var go = "none", _o = "trigger-press", vo = "trigger-hover", yo = "trigger-focus", bo = "outside-press", xo = "item-press", So = "close-press", Co = "increment-press", wo = "decrement-press", To = "input-change", Eo = "input-clear", Do = "input-blur", Oo = "input-paste", ko = "focus-out", Ao = "escape-key", jo = "list-navigation", Mo = "keyboard", No = "wheel", Po = "cancel-open", Fo = "disabled", Io = "imperative-action", Lo = "window-resize";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingDelayGroup.mjs
J();
var Ro = /*#__PURE__*/ Be({
	hasProvider: !1,
	timeoutMs: 0,
	delayRef: { current: 0 },
	initialDelayRef: { current: 0 },
	timeout: new ia(),
	currentIdRef: { current: null },
	currentContextRef: { current: null }
});
function zo(e, t) {
	e.current = t.current;
}
function Bo(e, t = { open: !1 }) {
	let { open: n } = t, r = e.useState("floatingId"), { currentIdRef: i, delayRef: a, timeoutMs: o, initialDelayRef: s, currentContextRef: c, hasProvider: l, timeout: u } = dt(Ro), [d, f] = U(!1), p = G(n);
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
			close: uo(s.current, "close")
		}, o !== null && o !== r ? (f(!0), t?.setIsInstantPhase(!0), t?.onOpenChange(!1, $(go))) : (f(!1), t?.setIsInstantPhase(!1));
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
			i.current = null, zo(a, s), u.clear();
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
var Vo = /*#__PURE__*/ Bt(function(e, t) {
	let [n, r] = U();
	X(() => {
		va && _a && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ Y("span", {
		...e,
		ref: t,
		style: kr,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
}), Ho = Math.min, Uo = Math.max, Wo = Math.round, Go = Math.floor, Ko = (e) => ({
	x: e,
	y: e
}), qo = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Jo(e, t, n) {
	return Uo(e, Ho(t, n));
}
function Yo(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Xo(e) {
	return e.split("-")[0];
}
function Zo(e) {
	return e.split("-")[1];
}
function Qo(e) {
	return e === "x" ? "y" : "x";
}
function $o(e) {
	return e === "y" ? "height" : "width";
}
function es(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function ts(e) {
	return Qo(es(e));
}
function ns(e, t, n) {
	n === void 0 && (n = !1);
	let r = Zo(e), i = ts(e), a = $o(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = ds(o)), [o, ds(o)];
}
function rs(e) {
	let t = ds(e);
	return [
		is(e),
		t,
		is(t)
	];
}
function is(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var as = ["left", "right"], os = ["right", "left"], ss = ["top", "bottom"], cs = ["bottom", "top"];
function ls(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? os : as : t ? as : os;
		case "left":
		case "right": return t ? ss : cs;
		default: return [];
	}
}
function us(e, t, n, r) {
	let i = Zo(e), a = ls(Xo(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(is)))), a;
}
function ds(e) {
	let t = Xo(e);
	return qo[t] + e.slice(t.length);
}
function fs(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function ps(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : fs(e);
}
function ms(e) {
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
function hs(e, t) {
	return t < 0 || t >= e.length;
}
function gs(e, t) {
	return ys(e.current, { disabledIndices: t });
}
function _s(e, t) {
	return ys(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function vs(e, t, n) {
	let { decrement: r, loopFocus: i, allowEscape: a, disabledIndices: o, minIndex: s, maxIndex: c } = n, l = () => ys(e, {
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
		index: hs(e, u) ? -1 : u,
		wrapped: d
	};
}
function ys(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && bs(e, a, r));
	return a;
}
function bs(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !Ss(r) || r.matches(":disabled") ? !0 : !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function xs(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function Ss(e, t = e ? Hi(e) : null) {
	return !e || !e.isConnected || !t || xs(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var Cs = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function ws(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return Ai(n) ? n.host : null;
}
function Ts(e) {
	for (let t of Array.from(e.children)) if (wi(t) === "summary") return t;
	return null;
}
function Es(e, t) {
	let n = Ts(t);
	return !!n && (e === n || Q(n, e));
}
function Ds(e) {
	let t = e ? wi(e) : "";
	return e != null && e.matches(Cs) && (t !== "summary" || e.parentElement != null && wi(e.parentElement) === "details" && Ts(e.parentElement) === e) && (t !== "details" || Ts(e) == null) && (t !== "input" || e.type !== "hidden");
}
function Os(e) {
	if (!Ds(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = ws(t)) {
		let n = t !== e, r = wi(t) === "slot";
		if (t.hasAttribute("inert") || n && wi(t) === "details" && !t.open && !Es(e, t) || t.hasAttribute("hidden") || !r && !ks(t, n)) return !1;
	}
	return !0;
}
function ks(e, t) {
	let n = Hi(e);
	return t ? n.display !== "none" : Ss(e, n);
}
function As(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = wi(e);
		if (t === "details" || t === "audio" || t === "video" || ki(e) && e.isContentEditable) return 0;
	}
	return t;
}
function js(e) {
	if (wi(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Ms(e, t) {
	let n = js(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = js(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = js(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function Ns(e) {
	if (ki(e) && wi(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return ki(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Ps(e, t) {
	Ns(e).forEach((e) => {
		Ds(e) && t.push(e), Ps(e, t);
	});
}
function Fs(e, t, n) {
	Ns(e).forEach((e) => {
		ki(e) && e.matches(t) && n.push(e), Fs(e, t, n);
	});
}
function Is(e) {
	return Os(e) && As(e) >= 0;
}
function Ls(e) {
	let t = [];
	return Ps(e, t), t.filter(Os);
}
function Rs(e) {
	let t = Ls(e);
	return t.filter((e) => As(e) >= 0 && Ms(e, t));
}
function zs(e, t) {
	let n = Rs(e), r = n.length;
	if (r === 0) return;
	let i = Ea(Yi(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function Bs(e) {
	return zs(Yi(e).body, 1) || e;
}
function Vs(e) {
	return zs(Yi(e).body, -1) || e;
}
function Hs(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Q(n, r);
}
function Us(e) {
	Rs(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function Ws(e) {
	let t = [];
	Fs(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function Gs(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...Gs(e, t.id, n)]);
}
function Ks(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function qs(e) {
	return `data-base-ui-${e}`;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var Js = 0;
function Ys(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(Js);
	function a() {
		(!i || i()) && e?.focus({ preventScroll: n });
	}
	if (r) return a(), yi;
	let o = requestAnimationFrame(a);
	return Js = o, () => {
		Js === o && (cancelAnimationFrame(o), Js = 0);
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var Xs = "data-base-ui-inert", Zs = /* @__PURE__ */ new WeakMap(), Qs = /* @__PURE__ */ new WeakSet(), $s = /* @__PURE__ */ new WeakMap(), ec = 0;
function tc(e) {
	return e ? Ai(e) ? e.host : tc(e.parentNode) : null;
}
var nc = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = tc(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), rc = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, ic = (e, t, n) => {
	let r = [], i = (e) => {
		e && !n.has(e) && Array.from(e.children).forEach((e) => {
			wi(e) !== "script" && (t.has(e) ? i(e) : r.push(e));
		});
	};
	return i(e), r;
};
function ac(e, t, n, { mark: r = !0 }) {
	let i = nc(t, e), a = r ? ic(t, rc(i), new Set(i)) : [], o = [], s = [];
	if (n) {
		let e = nc(t, Array.from(t.querySelectorAll("[aria-live]"))), n = i.concat(e);
		ic(t, rc(n), new Set(n)).forEach((e) => {
			let t = e.getAttribute("aria-hidden"), n = t !== null && t !== "false", r = (Zs.get(e) || 0) + 1;
			Zs.set(e, r), o.push(e), r === 1 && n && Qs.add(e), n || e.setAttribute("aria-hidden", "true");
		});
	}
	return r && a.forEach((e) => {
		let t = ($s.get(e) || 0) + 1;
		$s.set(e, t), s.push(e), t === 1 && e.setAttribute(Xs, "");
	}), ec += 1, () => {
		o.forEach((e) => {
			let t = (Zs.get(e) || 0) - 1;
			Zs.set(e, t), t || (Qs.has(e) || e.removeAttribute("aria-hidden"), Qs.delete(e));
		}), r && s.forEach((e) => {
			let t = ($s.get(e) || 0) - 1;
			$s.set(e, t), t || e.removeAttribute(Xs);
		}), --ec, ec || (Zs = /* @__PURE__ */ new WeakMap(), Qs = /* @__PURE__ */ new WeakSet(), $s = /* @__PURE__ */ new WeakMap());
	};
}
function oc(e, t = {}) {
	let { ariaHidden: n = !1, mark: r = !0 } = t;
	return ac(e, Yi(e[0]).body, n, { mark: r });
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useId.mjs
J();
var sc = 0;
function cc(e, t = "mui") {
	let n = G(void 0), r = Zi(), i = e ?? n.current;
	return W(() => {
		n.current ?? (sc += 1, n.current = `${t}-${sc}`, e ?? r());
	}, [
		e,
		t,
		r
	]), i;
}
var lc = Ur.useId;
function uc(e, t) {
	if (lc !== void 0) {
		let n = lc();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return cc(e, t);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/getReactElementRef.mjs
J();
function dc(e) {
	if (!/*#__PURE__*/ nn(e)) return null;
	let t = e, n = t.props;
	return (ri(19) ? n?.ref : t.ref) ?? null;
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/mergeObjects.mjs
function fc(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function pc(e, t) {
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
function mc(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveStyle.mjs
function hc(e, t) {
	return typeof e == "function" ? e(t) : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/merge-props/mergeProps.mjs
var gc = {};
function _c(e, t, n, r, i) {
	if (!n && !r && !i && !e) return yc(t);
	let a = yc(e);
	return t && (a = bc(a, t)), n && (a = bc(a, n)), r && (a = bc(a, r)), i && (a = bc(a, i)), a;
}
function vc(e) {
	if (e.length === 0) return gc;
	if (e.length === 1) return yc(e[0]);
	let t = yc(e[0]);
	for (let n = 1; n < e.length; n += 1) t = bc(t, e[n]);
	return t;
}
function yc(e) {
	return wc(e) ? { ...e(gc) } : xc(e);
}
function bc(e, t) {
	return wc(t) ? t(e) : Sc(e, t);
}
function xc(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		Cc(e, n) && (t[e] = Ec(n));
	}
	return t;
}
function Sc(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = fc(e.style, r);
				break;
			case "className":
				e[n] = Oc(e.className, r);
				break;
			default: e[n] = Cc(n, r) ? Tc(e[n], r) : r;
		}
	}
	return e;
}
function Cc(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function wc(e) {
	return typeof e == "function";
}
function Tc(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (kc(r)) {
			let i = r;
			Dc(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : Ec(t) : e;
}
function Ec(e) {
	return e && ((...t) => {
		let n = t[0];
		return kc(n) && Dc(n), e(...t);
	});
}
function Dc(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function Oc(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function kc(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useRenderElement.mjs
J();
function Ac(e, t, n = {}) {
	let r = t.render;
	n.enabled !== !1 && (r = Pc(r));
	let i = jc(t, n, r);
	if (n.enabled === !1) return null;
	let a = n.state ?? xi;
	return Fc(e, r, i, a);
}
function jc(e, t, n) {
	let { className: r, style: i } = e, { state: a = xi, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? mc(r, a) : void 0, d = l ? hc(i, a) : void 0, f = l ? pc(a, c) : xi, p = l && s ? Mc(s) : void 0, m = l ? fc(f, p) ?? {} : xi;
	return typeof document < "u" && (l ? m.ref = Array.isArray(o) ? Pr([
		m.ref,
		dc(n),
		...o
	]) : Nr(m.ref, dc(n), o) : Nr(null, null)), l ? (u !== void 0 && (m.className = Oc(m.className, u)), d !== void 0 && (m.style = fc(m.style, d)), m) : xi;
}
function Mc(e) {
	return Array.isArray(e) ? vc(e) : _c(void 0, e);
}
var Nc = Symbol.for("react.lazy");
function Pc(e) {
	if (e?.$$typeof !== Nc) return e;
	let t = dn.toArray(e)[0];
	return /*#__PURE__*/ nn(t) ? t : e;
}
function Fc(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = _c(n, t.props);
		return e.ref = n.ref, /*#__PURE__*/ on(t, e);
	}
	return Ic(e, n);
}
function Ic(e, t) {
	return e === "button" ? /*#__PURE__*/ pe("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ pe("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ pe(e, t);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/constants.mjs
var Lc = { style: { transition: "none" } }, Rc = { fallbackAxisSide: "none" }, zc = { fallbackAxisSide: "end" }, Bc = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingPortal.mjs
J();
var Vc = /*#__PURE__*/ Be(null), Hc = () => dt(Vc), Uc = qs("portal");
function Wc(e = {}) {
	let { ref: t, container: n, componentProps: r = xi, elementProps: i } = e, a = uc(), o = Hc()?.portalNode, [s, c] = U(null), [l, u] = U(null), d = Z((e) => {
		e !== null && u(e);
	}), f = G(null);
	X(() => {
		if (n === null) {
			f.current && (f.current = null, u(null), c(null));
			return;
		}
		let e = (n && (Di(n) ? n : n.current)) ?? o ?? document.body;
		e == null ? f.current && (f.current = null, u(null), c(null)) : f.current !== e && (f.current = e, u(null), c(e));
	}, [n, o]);
	let p = Ac("div", r, {
		ref: [t, d],
		props: [{
			id: a,
			[Uc]: ""
		}, i]
	}), m = s && p ? /*#__PURE__*/ Kt(p, s) : null;
	return {
		node: l,
		nodeId: /*#__PURE__*/ nn(p) ? p.props.id : void 0,
		subtree: m
	};
}
var Gc = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, portalOwnerRole: s, ...c } = e, { node: l, nodeId: u, subtree: d } = Wc({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), f = G(null), p = G(null), m = G(null), h = G(null), [g, _] = U(null), v = G(!1), y = g?.modal, b = g?.open, x = !!g && !g.modal && g.open && !!l;
	W(() => {
		if (!l || y) return;
		function e(e) {
			l && e.relatedTarget && Hs(e) && (e.type === "focusin" ? v.current &&= (Ws(l), !1) : (Us(l), v.current = !0));
		}
		return Ji(Xi(l, "focusin", e, !0), Xi(l, "focusout", e, !0));
	}, [l, y]), X(() => {
		l && b === !0 && v.current && (Ws(l), v.current = !1);
	}, [b, l]);
	let S = K(() => ({
		beforeOutsideRef: f,
		afterOutsideRef: p,
		beforeInsideRef: m,
		afterInsideRef: h,
		portalNode: l,
		setFocusManagerState: _
	}), [l]);
	return /*#__PURE__*/ Y(_e, { children: [d, /*#__PURE__*/ Y(Vc.Provider, {
		value: S,
		children: [
			x && l && /*#__PURE__*/ Y(Vo, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					Hs(e, l) ? m.current?.focus() : Vs(g ? g.domReference : null)?.focus();
				}
			}),
			x && l && /*#__PURE__*/ Y("span", {
				role: s,
				"aria-owns": u,
				style: Bc
			}),
			l && /*#__PURE__*/ Kt(a, l),
			x && l && /*#__PURE__*/ Y(Vo, {
				"data-type": "outside",
				ref: p,
				onFocus: (e) => {
					Hs(e, l) ? h.current?.focus() : (Bs(g ? g.domReference : null)?.focus(), g?.closeOnFocusOut && g?.onOpenChange(!1, $("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function Kc() {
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
var qc = /*#__PURE__*/ Be(null), Jc = /*#__PURE__*/ Be(null), Yc = () => dt(qc)?.id || null, Xc = (e) => {
	let t = dt(Jc);
	return e ?? t;
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveRef.mjs
function Zc(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
J();
function Qc(e, t) {
	let n = Ti(Oa(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || (Sa(e) ? "keyboard" : t || "mouse") : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var $c = 20, el = [];
function tl() {
	el = el.filter((e) => e.deref()?.isConnected);
}
function nl(e) {
	tl(), e && wi(e) !== "body" && (el.push(new WeakRef(e)), el.length > $c && (el = el.slice(-20)));
}
function rl() {
	return tl(), el[el.length - 1]?.deref();
}
function il(e) {
	return e ? Is(e) ? e : Rs(e)[0] || e : null;
}
function al(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = Ls(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return Is(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function ol(e) {
	let { context: t, children: n, disabled: r = !1, initialFocus: i = !0, returnFocus: a = !0, explicitReturnFocus: o, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, externalTree: m, getInsideElements: h } = e, g = t.useState("open"), _ = t.useState("domReferenceElement"), v = t.useState("floatingElement"), { events: y, dataRef: b } = t.context, x = Z(() => b.current.floatingContext?.nodeId), S = i === !1, C = oo(_) && S, w = Jr(i), T = Jr(a), E = Jr(o), D = Jr(u), O = Jr(g), k = Xc(m), A = Hc(), j = G(!1), M = G(!1), N = G(!1), P = G(null), F = G(""), I = G(""), ee = G(null), L = G(null), te = Nr(ee, p, A?.beforeInsideRef), R = Nr(L, A?.afterInsideRef), z = aa(), B = aa(), ne = na(), re = A != null, V = co(v), ie = Z((e = V) => e ? Rs(e) : []), ae = Z(() => h?.().filter((e) => e != null) ?? []);
	W(() => {
		if (r || !c) return;
		function e(e) {
			e.key === "Tab" && Q(V, Ea(Yi(V))) && ie().length === 0 && !C && ba(e);
		}
		return Xi(Yi(V), "keydown", e);
	}, [
		r,
		V,
		c,
		C,
		ie
	]), W(() => {
		if (r || !g) return;
		let e = Yi(V);
		function t() {
			N.current = !1;
		}
		function n(e) {
			let t = Oa(e), n = ae(), r = Q(v, t) || Q(_, t) || Q(A?.portalNode, t) || n.some((e) => e === t || Q(e, t));
			N.current = !r, I.current = e.pointerType || "keyboard", Da(t, "[data-base-ui-click-trigger]") && (M.current = !0, B.start(0, () => {
				M.current = !1;
			}));
		}
		function i() {
			I.current = "keyboard";
		}
		return Ji(Xi(e, "pointerdown", n, !0), Xi(e, "pointerup", t, !0), Xi(e, "pointercancel", t, !0), Xi(e, "keydown", i, !0), t);
	}, [
		r,
		v,
		_,
		V,
		g,
		A,
		B,
		ae
	]), W(() => {
		if (r || !l) return;
		let e = Yi(V);
		function n() {
			M.current = !0, B.start(0, () => {
				M.current = !1;
			});
		}
		function i(e) {
			let t = Oa(e);
			Is(t) && (P.current = t);
		}
		function a(n) {
			let r = n.relatedTarget, i = n.currentTarget, a = Oa(n);
			c && r == null && a != null && Q(v, a) && nl(a), queueMicrotask(() => {
				let o = x(), l = t.context.triggerElements, u = ae(), p = r?.hasAttribute(qs("focus-guard")) && [
					ee.current,
					L.current,
					A?.beforeInsideRef.current,
					A?.afterInsideRef.current,
					A?.beforeOutsideRef.current,
					A?.afterOutsideRef.current,
					Zc(f),
					Zc(d)
				].includes(r), m = !(Q(_, r) || Q(v, r) || Q(r, v) || Q(A?.portalNode, r) || u.some((e) => e === r || Q(e, r)) || l.hasMatchingElement((e) => Q(e, r)) || p || k && (Gs(k.nodesRef.current, o).find((e) => Q(e.context?.elements.floating, r) || Q(e.context?.elements.domReference, r)) || Ks(k.nodesRef.current, o).find((e) => [e.context?.elements.floating, co(e.context?.elements.floating)].includes(r) || e.context?.elements.domReference === r)));
				if (i === _ && V && al(V), s && i !== _ && !Ss(a) && Ea(e) === e.body) {
					if (ki(V) && (V.focus(), s === "popup")) {
						ne.request(() => {
							V.focus();
						});
						return;
					}
					let e = ie(), t = P.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || V;
					ki(n) && n.focus();
				}
				b.current.insideReactTree ? b.current.insideReactTree = !1 : (C || !c) && r && m && !M.current && (C || r !== rl()) && (j.current = !0, t.setOpen(!1, $(ko, n)));
			});
		}
		function o() {
			N.current || (b.current.insideReactTree = !0, z.start(0, () => {
				b.current.insideReactTree = !1;
			}));
		}
		let u = ki(_) ? _ : null;
		if (v || u) return Ji(u && Xi(u, "focusout", a), u && Xi(u, "pointerdown", n), v && Xi(v, "focusin", i), v && Xi(v, "focusout", a), v && A && Xi(v, "focusout", o, !0));
	}, [
		r,
		_,
		v,
		V,
		c,
		k,
		A,
		t,
		l,
		s,
		ie,
		C,
		x,
		b,
		z,
		B,
		ne,
		d,
		f,
		ae
	]), W(() => {
		if (r || !v || !g) return;
		let e = Array.from(A?.portalNode?.querySelectorAll(`[${qs("portal")}]`) || []), t = (k ? Ks(k.nodesRef.current, x()) : []).find((e) => oo(e.context?.elements.domReference || null))?.context?.elements.domReference, n = oc([
			v,
			...e,
			ee.current,
			L.current,
			A?.beforeOutsideRef.current,
			A?.afterOutsideRef.current,
			...ae(),
			t,
			Zc(f),
			Zc(d),
			C ? _ : null
		].filter((e) => e != null), {
			ariaHidden: c || C,
			mark: !1
		}), i = oc([v, ...e].filter((e) => e != null));
		return () => {
			i(), n();
		};
	}, [
		g,
		r,
		_,
		v,
		c,
		A,
		C,
		k,
		x,
		d,
		f,
		ae
	]), X(() => {
		if (!g || r || !ki(V)) return;
		F.current = "", I.current = "";
		let e = Yi(V), t = Ea(e);
		queueMicrotask(() => {
			let n = w.current, r = typeof n == "function" ? n(D.current || "") : n;
			if (r === void 0 || r === !1 || Q(V, t)) return;
			let i = null, a = () => (i ??= ie(V), i[0] || V), o;
			o = r === !0 || r === null ? a() : Zc(r), o ||= a();
			let s = Q(V, Ea(e)), c = b.current.openEvent, l = c?.type === "mousedown" && Sa(c);
			Ys(o, {
				sync: l,
				preventScroll: o === V,
				shouldFocus() {
					if (!O.current) return !1;
					if (s) return !0;
					let t = Ea(e);
					return !(t !== o && Q(V, t));
				}
			});
		});
	}, [
		r,
		g,
		V,
		ie,
		w,
		D,
		O,
		b
	]);
	let oe = G(null);
	X(() => {
		if (r || !V) {
			oe.current = null;
			return;
		}
		oe.current &&= (oe.current.cancelled = !0, null);
		let e = Yi(V), t = Ea(e), n = D.current == null;
		nl(t);
		function i(e) {
			if (e.open || (F.current = Qc(e.nativeEvent, I.current)), (e.reason === "focus-out" && e.triggerElement?.hasAttribute(qs("focus-guard")) || e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave") && (j.current = !0), e.reason === "outside-press") {
				if (e.nested) j.current = !1;
				else if (Sa(e.nativeEvent) || Ca(e.nativeEvent)) j.current = !1;
				else {
					let e = !1;
					Yi(V).createElement("div").focus({ get preventScroll() {
						return e = !0, !1;
					} }), e ? j.current = !1 : j.current = !0;
				}
			}
		}
		y.on("openchange", i);
		function a(e) {
			let r = T.current, i = typeof r == "function" ? r(e) : r;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = _?.isConnected ? _ : null, o = t?.isConnected && wi(t) !== "body" ? t : null, s = n ? o || a : a || o;
			return s ||= rl() || null, typeof i == "boolean" ? s : Zc(i) || s || null;
		}
		return () => {
			y.off("openchange", i);
			let t = Ea(e), n = ae(), r = Q(v, t) || n.some((e) => e === t || Q(e, t)) || k && Gs(k.nodesRef.current, x(), !1).some((e) => Q(e.context?.elements.floating, t)), o = T.current, s = F.current, c = a(s), l = { cancelled: !1 };
			oe.current = l, queueMicrotask(() => {
				oe.current === l && (oe.current = null);
				let n = il(c), i = E.current ?? typeof o != "boolean";
				if (!l.cancelled && o && !j.current && ki(n) && (i || n === t || t === e.body || r)) {
					let e = { preventScroll: !0 };
					s === "keyboard" && (e.focusVisible = !0), n.focus(e);
				}
				j.current = !1;
			});
		};
	}, [
		r,
		v,
		V,
		T,
		E,
		D,
		y,
		k,
		_,
		x,
		ae
	]), X(() => {
		if (!_a || g || !v) return;
		let e = Ea(Yi(v));
		ki(e) && io(e) && Q(v, e) && e.blur();
	}, [g, v]), X(() => {
		if (!r && A) return A.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: g,
			onOpenChange: t.setOpen,
			domReference: _
		}), () => {
			A.setFocusManagerState(null);
		};
	}, [
		r,
		A,
		c,
		g,
		t,
		l,
		_
	]), X(() => {
		if (!r && V) return al(V), () => {
			queueMicrotask(tl);
		};
	}, [r, V]);
	let se = !r && (!c || !C) && (re || c);
	return /*#__PURE__*/ Y(_e, { children: [
		se && /*#__PURE__*/ Y(Vo, {
			"data-type": "inside",
			ref: te,
			onFocus: (e) => {
				if (c) {
					let e = ie();
					Ys(e[e.length - 1]);
				} else A?.portalNode && (j.current = !1, Hs(e, A.portalNode) ? Bs(_)?.focus() : Zc(f ?? A.beforeOutsideRef)?.focus());
			}
		}),
		n,
		se && /*#__PURE__*/ Y(Vo, {
			"data-type": "inside",
			ref: R,
			onFocus: (e) => {
				c ? Ys(ie()[0]) : A?.portalNode && (l && (j.current = !0), Hs(e, A.portalNode) ? Vs(_)?.focus() : Zc(d ?? A.afterOutsideRef)?.focus());
			}
		})
	] });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
J();
function sl(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = _o } = t, l = e.context.dataRef, u = G(void 0), d = na(), f = aa(), p = K(() => {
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
				u.current = wa(e.pointerType, !0) && Ca(e.nativeEvent) ? "virtual" : e.pointerType;
			},
			onMouseDown(i) {
				let o = u.current, s = i.nativeEvent, c = e.select("open");
				if (i.button !== 0 || r === "click" || wa(o, !0) && a) return;
				let l = n(c, i.currentTarget, (e) => e === "click" || e === "mousedown"), f = Oa(s), p = io(f);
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
				r === "mousedown" && o ? u.current = void 0 : wa(o, !0) && a || t(n(e.select("open"), i.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), i.nativeEvent, i.currentTarget, o);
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
	return K(() => n ? { reference: p } : xi, [n, p]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useClientPoint.mjs
J();
function cl(e, t) {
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
function ll(e) {
	return e != null && e.clientX != null;
}
function ul(e, t = {}) {
	let { enabled: n = !0, axis: r = "both" } = t, i = e.useState("open"), a = e.useState("floatingElement"), o = e.useState("domReferenceElement"), s = e.context.dataRef, c = G(!1), l = G(null), [u, d] = U(), [f, p] = U([]), m = Z((t) => {
		e.set("positionReference", t);
	}), h = Z((t, n, i) => {
		c.current || (!s.current.openEvent || ll(s.current.openEvent)) && e.set("positionReference", cl(i ?? o, {
			x: t,
			y: n,
			axis: r,
			dataRef: s,
			pointerType: u
		}));
	}), g = Z((e) => {
		i ? l.current || (h(e.clientX, e.clientY, e.currentTarget), p([])) : h(e.clientX, e.clientY, e.currentTarget);
	}), _ = wa(u) ? a : i;
	W(() => {
		if (!n) {
			m(o);
			return;
		}
		if (!_) return;
		function e() {
			l.current?.(), l.current = null;
		}
		let t = Ti(a);
		function r(t) {
			let n = Oa(t);
			Q(a, n) ? e() : h(t.clientX, t.clientY);
		}
		return !s.current.openEvent || ll(s.current.openEvent) ? l.current = Xi(t, "mousemove", r) : m(o), e;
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
function dl() {
	return !1;
}
function fl(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function pl(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = dl, bubbles: s, externalTree: c } = t, l = e.useState("open"), u = e.useState("floatingElement"), { dataRef: d, events: f } = e.context, p = Xc(c), m = Z(typeof i == "function" ? i : () => !1), h = typeof i == "function" ? m : i, g = h !== !1, _ = Z(() => a), { escapeKey: v, outsidePress: y } = fl(s), b = G(!1), x = G(!1), S = G(!1), C = G(!1), w = G(!1), T = G(""), E = G(null), D = aa(), O = aa(), k = aa(), A = Z(() => {
		O.clear(), d.current.insideReactTree = !1;
	}), j = Z((e) => {
		let t = d.current.floatingContext?.nodeId;
		return (p ? Gs(p.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), M = Z((t) => no(t, e.select("floatingElement")) || no(t, e.select("domReferenceElement"))), N = Z((t) => {
		o() && e.setOpen(!1, $(_o, t.nativeEvent));
	}), P = Z((t) => {
		if (!l || !n || !r || t.key !== "Escape") return;
		let i = xa(t) ? t.nativeEvent : t;
		if (w.current || i.isComposing || !v && j("__escapeKeyBubbles")) return;
		let a = $(Ao, i);
		e.setOpen(!1, a), a.isCanceled || t.preventDefault(), !v && !a.isPropagationAllowed && t.stopPropagation();
	}), F = Z(() => {
		d.current.insideReactTree = !0, O.start(0, A);
	}), I = Z((t) => {
		if (!l || !n || t.button !== 0) return;
		let r = Oa(t.nativeEvent);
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
		let t = new ia(), i = Yi(u);
		function a() {
			k.clear(), w.current = !0;
		}
		function o() {
			w.current = !0, k.start(_a ? 5 : 0, () => {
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
			let t = d.current.floatingContext?.nodeId, n = p && Gs(p.nodesRef.current, t).some((t) => no(e, t.context?.elements.floating));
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
			let r = Oa(n), i = `[${qs("inert")}]`, a = Oi(r) ? r.getRootNode() : null, o = Array.from((Ai(a) ? a : Yi(e.select("floatingElement"))).querySelectorAll(i)), s = e.context.triggerElements;
			if (r && (s.hasElement(r) || s.hasMatchingElement((e) => Q(e, r)))) return;
			let c = Oi(r) ? r : null;
			for (; c && !Vi(c);) {
				let e = Wi(c);
				if (Vi(e) || !Oi(e)) break;
				c = e;
			}
			if (!(o.length && Oi(r) && !ro(r) && !Q(r, e.select("floatingElement")) && o.every((e) => !Q(c, e)))) {
				if (ki(r) && !("touches" in n)) {
					let e = Vi(r), t = Hi(r), i = /auto|scroll/, a = e || i.test(t.overflowX), o = e || i.test(t.overflowY), s = a && r.clientWidth > 0 && r.scrollWidth > r.clientWidth, c = o && r.clientHeight > 0 && r.scrollHeight > r.clientHeight, l = t.direction === "rtl", u = c && (l ? n.offsetX <= r.offsetWidth - r.clientWidth : n.offsetX > r.clientWidth), d = s && n.offsetY > r.clientHeight;
					if (u || d) return;
				}
				if (!O(n)) {
					if (f() === "intentional") {
						if (n.detail !== 0 && !Sa(n) && !C.current) return;
						if (S.current) {
							t.clear(), S.current = !1;
							return;
						}
					}
					typeof h == "function" && !h(n) || j("__outsidePressBubbles") || (e.setOpen(!1, $(bo, n)), A());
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
			let n = Oa(e);
			if (!n) return;
			let r = Xi(n, e.type, () => {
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
		function z(e) {
			if (f() !== "sloppy" || !E.current || M(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - E.current.startX), r = Math.abs(t.clientY - E.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (E.current.dismissOnTouchEnd = !0), i > 10 && (N(e), D.clear(), E.current = null);
		}
		function B(e) {
			ee(e, z);
		}
		function ne(e) {
			f() === "sloppy" && E.current && !M(e) && (E.current.dismissOnTouchEnd && N(e), D.clear(), E.current = null);
		}
		function re(e) {
			ee(e, ne);
		}
		let V = Ji(r && Ji(Xi(i, "keydown", P), Xi(i, "compositionstart", a), Xi(i, "compositionend", o)), g && Ji(Xi(i, "click", te, !0), Xi(i, "pointerdown", te, !0), Xi(i, "pointerup", R, !0), Xi(i, "pointercancel", R, !0), Xi(i, "mousedown", te, !0), Xi(i, "mouseup", R, !0), Xi(i, "touchstart", L, {
			capture: !0,
			passive: !0
		}), Xi(i, "touchmove", B, {
			capture: !0,
			passive: !0
		}), Xi(i, "touchend", re, {
			capture: !0,
			passive: !0
		})));
		return () => {
			V(), t.clear(), c(), S.current = !1;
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
function ml(e) {
	let { popupStore: t, treatPopupAsFloatingElement: n = !1, floatingRootContext: r, floatingId: i, nested: a, onOpenChange: o } = e, s = t.useState("open"), c = t.useState("activeTriggerElement"), l = t.useState(n ? "popupElement" : "positionerElement"), u = o;
	return t.useSyncedValue("floatingId", i), X(() => {
		let e = {
			open: s,
			floatingId: i,
			referenceElement: c,
			floatingElement: l
		};
		Oi(c) && (e.domReferenceElement = c), r.state.positionReference === r.state.referenceElement && (e.positionReference = c), r.update(e);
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
function hl(e, t = !1, n = !1, r = !1) {
	let [i, a] = U(e && t ? "idle" : void 0), [o, s] = U(e && !r);
	return e && !o && (s(!0), a("starting")), !e && o && i !== "ending" && !n && a("ending"), !e && !o && i === "ending" && a(void 0), X(() => {
		if (!e && o && i !== "ending" && n) {
			let e = ta.request(() => {
				a("ending");
			});
			return () => {
				ta.cancel(e);
			};
		}
	}, [
		e,
		o,
		i,
		n
	]), X(() => {
		if (!e || t || i === void 0) return;
		let n = ta.request(() => {
			a(void 0);
		});
		return () => {
			ta.cancel(n);
		};
	}, [
		t,
		e,
		i
	]), X(() => {
		if (!e || !t) return;
		e && o && i !== "idle" && a("starting");
		let n = ta.request(() => {
			a("idle");
		});
		return () => {
			ta.cancel(n);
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
function gl(e, t) {
	return e.getAnimations(t).filter((e) => {
		let t = e.effect?.getTiming();
		return t?.duration !== 1e400 && t?.iterations !== 1e400;
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
J();
var _l = null;
function vl(e) {
	if (!_l) {
		let e = [];
		_l = e, queueMicrotask(() => {
			_l = null, Pn(() => {
				for (let t of e) t();
			});
		});
	}
	_l.push(e);
}
function yl(e, t = !1, n = !1) {
	let r = na();
	return Z((i, a = null) => {
		r.cancel();
		let o = Zc(e);
		if (o == null) return;
		let s = o, c = () => {
			n ? vl(() => {
				a?.aborted || i();
			}) : Pn(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(gl(s).map((e) => e.finished.then(yi))).then(() => {
				a?.aborted || c();
			}, () => {
				a?.aborted || (gl(s).some((e) => e.pending || e.playState !== "finished") ? l() : c());
			});
		}
		if (t) {
			let e = Fa;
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
function bl(e) {
	let { enabled: t = !0, open: n, ref: r, batch: i = !1, onComplete: a } = e, o = Z(a), s = yl(r, n, i);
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
function xl(e) {
	let { open: t, ref: n, preventUnmountOnClose: r, setPreventUnmountOnClose: i, onUnmount: a, animateInitialOpen: o } = e, s = Z(i), { mounted: c, setMounted: l, transitionStatus: u } = hl(t, !1, !1, o), d = !t && r;
	X(() => {
		t && s(!1);
	}, [t, s]);
	let f = G(c), p = G(!1), m = Zi(), h = () => {
		f.current = !1, l(!1), a();
	};
	X(() => {
		f.current = c, p.current && (p.current = !1, !t && c && h());
	});
	let g = Z(() => {
		f.current && (t ? (p.current = !0, m()) : h());
	});
	return bl({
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
var Sl = {
	tabIndex: -1,
	[ka]: ""
};
function Cl(e) {
	return (t) => t !== "touch" || e.current;
}
function wl(e, t = !1) {
	let n = uc(), r = Yc() != null, i = Mr(() => e(n, r)).current;
	return ml({
		popupStore: i,
		treatPopupAsFloatingElement: t,
		floatingRootContext: i.state.floatingRootContext,
		floatingId: n,
		nested: r,
		onOpenChange: i.setOpen
	}), i;
}
function Tl({ handle: e, store: t }) {
	return X(() => e.attachStore(t), [e, t]), null;
}
function El(e) {
	let t = e.context.triggerElements.size;
	e.select("open") && e.state.triggerCount !== t && e.set("triggerCount", t);
}
function Dl(e, t) {
	let n = G(null);
	return Z((r) => {
		let i = n.current;
		if (i !== null) {
			if (i.element === r && i.store === t && i.id === e) return;
			n.current = null;
			let a = i.store;
			a.context.triggerElements.getById(i.id) === i.element && (a.context.triggerElements.delete(i.id), El(a));
		}
		r !== null && e !== void 0 && (n.current = {
			store: t,
			id: e,
			element: r
		}, t.context.triggerElements.add(e, r), El(t));
	});
}
function Ol(e, t, n, r = !1) {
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
function kl(e) {
	let t = !1;
	return e.preventUnmountOnClose = () => {
		t = !0;
	}, () => t;
}
function Al(e, t, n, r = {}) {
	let i = n.reason, a = i === vo, o = t && i === "trigger-focus", s = !t && (i === "trigger-press" || i === "escape-key"), c = kl(n);
	if (e.context.onOpenChange?.(t, n), n.isCanceled) return;
	r.onBeforeDispatch?.(), e.state.floatingRootContext.dispatchOpenChange(t, n);
	let l = () => {
		let i = Ol(e.state, t, n.trigger, c()), l = {
			...r.extraState,
			...i
		};
		o ? l.instantType = "focus" : s ? l.instantType = "dismiss" : a && (l.instantType = void 0), e.update(l);
	};
	a ? Pn(l) : l();
}
function jl(e, t, n, r) {
	let i = n.useState("isMountedByTrigger", e), a = Dl(e, n), o = Z((t) => {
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
function Ml(e, t = {}) {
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
				let t = $(go);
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
function Nl(e, t, n, r) {
	let { mounted: i, transitionStatus: a, forceUnmount: o } = xl({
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
	return Mr(() => (t.set("mounted", i), null)), t.useSyncedValues({
		mounted: i,
		transitionStatus: a
	}), {
		forceUnmount: o,
		transitionStatus: a
	};
}
function Pl(e, t) {
	e.useSyncedValues(t), X(() => () => {
		e.update({
			activeTriggerProps: xi,
			inactiveTriggerProps: xi,
			popupProps: xi
		});
	}, [e]);
}
function Fl(e, t) {
	X(() => {
		!t && e.state.openMethod !== null && e.set("openMethod", null);
	}, [t, e]), X(() => () => {
		e.state.openMethod !== null && e.set("openMethod", null);
	}, [e]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/popups/popupTriggerMap.mjs
var Il = class {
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
}, Ll = {
	open: (e) => e.open,
	transitionStatus: (e) => e.transitionStatus,
	domReferenceElement: (e) => e.domReferenceElement,
	referenceElement: (e) => e.positionReference ?? e.referenceElement,
	floatingElement: (e) => e.floatingElement,
	floatingId: (e) => e.floatingId
}, Rl = class extends Si {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: Kc(),
			nested: n,
			triggerElements: i
		}, Ll), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && Ta(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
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
function zl(e, t, n = !1) {
	return {
		open: !1,
		openProp: void 0,
		mounted: !1,
		transitionStatus: void 0,
		floatingRootContext: new Rl({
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
		activeTriggerProps: xi,
		inactiveTriggerProps: xi,
		popupProps: xi
	};
}
var Bl = (e) => e.triggerIdProp ?? e.activeTriggerId, Vl = (e) => e.openProp ?? e.open, Hl = (e) => (e.popupElement?.id ?? e.floatingId) || void 0;
function Ul(e, t) {
	return t !== void 0 && Vl(e) && Bl(e) === t;
}
function Wl(e, t) {
	return Ul(e, t) ? !0 : t !== void 0 && Vl(e) && Bl(e) == null && !e.openedWithoutTrigger && e.triggerCount === 1;
}
var Gl = {
	open: Vl,
	mounted: (e) => e.mounted,
	transitionStatus: (e) => Vl(e) && !e.mounted ? "starting" : e.transitionStatus,
	floatingRootContext: (e) => e.floatingRootContext,
	triggerCount: (e) => e.triggerCount,
	preventUnmountingOnClose: (e) => e.preventUnmountingOnClose,
	payload: (e) => e.payload,
	activeTriggerId: Bl,
	activeTriggerElement: (e) => e.mounted ? e.activeTriggerElement : null,
	popupId: Hl,
	isTriggerActive: (e, t) => t !== void 0 && Bl(e) === t,
	isOpenedByTrigger: (e, t) => Ul(e, t),
	isMountedByTrigger: (e, t) => t !== void 0 && Bl(e) === t && e.mounted,
	triggerProps: (e, t) => t ? e.activeTriggerProps : e.inactiveTriggerProps,
	triggerPopupId: (e, t) => Wl(e, t) ? Hl(e) : void 0,
	popupProps: (e) => e.popupProps,
	popupElement: (e) => e.popupElement,
	positionerElement: (e) => e.positionerElement
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/popups/usePopupHandleStore.mjs
J();
function Kl(e) {
	let t = q((t) => e === void 0 ? yi : e.subscribeStore(t), [e]), n = q(() => e === void 0 ? void 0 : e.store, [e]);
	return (0, di.useSyncExternalStore)(t, n, () => e?.serverStore);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function ql(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = uc(), a = Yc() != null, o = Mr(() => new Rl({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new Il(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return X(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = Oi(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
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
var Jl = ha && _a;
function Yl(e, t = {}) {
	let { enabled: n = !0, delay: r } = t, { events: i, dataRef: a } = e.context, o = G(!1), s = G(null), c = G(!0), l = aa();
	W(() => {
		let t = e.select("domReferenceElement");
		if (!n) return;
		let r = Ti(t);
		function i() {
			let t = e.select("domReferenceElement");
			!e.select("open") && ki(t) && t === Ea(Yi(t)) && (o.current = !0, s.current = t);
		}
		function a() {
			c.current = !0;
		}
		function l() {
			c.current = !1;
		}
		return Ji(Xi(r, "blur", i), Jl && Xi(r, "keydown", a, !0), Jl && Xi(r, "pointerdown", l, !0));
	}, [e, n]), W(() => {
		if (!n) return;
		function t(t) {
			if (t.reason === "trigger-press" || t.reason === "escape-key") {
				let t = e.select("domReferenceElement");
				Oi(t) && (s.current = t, o.current = !0);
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
				let a = Oa(n.nativeEvent);
				if (Oi(a)) {
					if (Jl && !n.relatedTarget) {
						if (!c.current && !io(a)) return;
					} else if (!so(a)) return;
				}
				let u = to(n.relatedTarget, e.context.triggerElements), { nativeEvent: d, currentTarget: f } = n;
				e.select("open") && u || !r ? e.setOpen(!0, $(yo, d, f)) : l.start(r, () => {
					o.current || e.setOpen(!0, $(yo, d, f));
				});
			},
			onBlur(n) {
				t();
				let r = n.relatedTarget, i = n.nativeEvent, o = Oi(r) && r.hasAttribute(qs("focus-guard")) && r.getAttribute("data-type") === "outside";
				l.start(0, () => {
					let t = e.select("domReferenceElement"), n = Ea(Yi(t));
					!r && n === t || Q(a.current.floatingContext?.refs.floating.current, n) || Q(t, n) || o || to(r ?? n, e.context.triggerElements) || e.setOpen(!1, $(yo, i));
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
var Xl = class e {
	pointerType = void 0;
	interactedInside = !1;
	handler = void 0;
	blockMouseMove = !0;
	performedPointerEventsMutation = !1;
	pointerEventsScopeElement = null;
	pointerEventsReferenceElement = null;
	pointerEventsFloatingElement = null;
	restTimeoutPending = !1;
	openChangeTimeout = new ia();
	restTimeout = new ia();
	handleCloseOptions = void 0;
	static create() {
		return new e();
	}
	dispose = () => {
		this.openChangeTimeout.clear(), this.restTimeout.clear();
	};
	disposeEffect = () => this.dispose;
}, Zl = /* @__PURE__ */ new WeakMap();
function Ql(e) {
	if (!e.performedPointerEventsMutation) return;
	let t = e.pointerEventsScopeElement;
	t && Zl.get(t) === e && (e.pointerEventsScopeElement?.style.removeProperty("pointer-events"), e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"), e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"), Zl.delete(t)), e.performedPointerEventsMutation = !1, e.pointerEventsScopeElement = null, e.pointerEventsReferenceElement = null, e.pointerEventsFloatingElement = null;
}
function $l(e, t) {
	let { scopeElement: n, referenceElement: r, floatingElement: i } = t, a = Zl.get(n);
	a && a !== e && Ql(a), Ql(e), e.performedPointerEventsMutation = !0, e.pointerEventsScopeElement = n, e.pointerEventsReferenceElement = r, e.pointerEventsFloatingElement = i, Zl.set(n, e), n.style.pointerEvents = "none", r.style.pointerEvents = "auto", i.style.pointerEvents = "auto";
}
function eu(e) {
	let t = e.context.dataRef.current, n = Mr(() => t.hoverInteractionState ?? Xl.create()).current;
	return t.hoverInteractionState ||= n, Qi(t.hoverInteractionState.disposeEffect), t.hoverInteractionState;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useHoverFloatingInteraction.mjs
J();
function tu(e, t = {}) {
	let { enabled: n = !0, closeDelay: r = 0, nodeId: i } = t, a = e.useState("open"), o = e.useState("floatingElement"), s = e.useState("domReferenceElement"), { dataRef: c } = e.context, l = Xc(), u = Yc(), d = eu(e), f = aa(), p = Z(() => po(c.current.openEvent?.type, d.interactedInside)), m = Z(() => mo(c.current.openEvent?.type)), h = Z(() => {
		Ql(d);
	});
	X(() => {
		a || (d.pointerType = void 0, d.restTimeoutPending = !1, d.interactedInside = !1, h());
	}, [
		a,
		d,
		h
	]), W(() => h, [h]), X(() => {
		if (n && a && d.handleCloseOptions?.blockPointerEvents && m() && Oi(s) && o) {
			let e = s, t = o, n = Yi(o), r = l?.nodesRef.current.find((e) => e.id === u)?.context?.elements.floating;
			r && (r.style.pointerEvents = "");
			let i = d.pointerEventsScopeElement === t ? null : d.pointerEventsScopeElement, a = r === t ? null : r, c = d.handleCloseOptions?.getScope?.() ?? i ?? a ?? Da(e, "[data-rootownerid]") ?? n.body;
			return $l(d, {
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
			return !!(l && u && Gs(l.nodesRef.current, u).length > 0);
		}
		function a(t) {
			let n = uo(r, "close", d.pointerType), i = () => {
				e.setOpen(!1, $(vo, t)), l?.events.emit("floating.closed", t);
			};
			n ? d.openChangeTimeout.start(n, i) : (d.openChangeTimeout.clear(), i());
		}
		function s(e) {
			let t = Oa(e);
			ao(t) ? d.interactedInside = Da(t, "[aria-haspopup]") != null : d.interactedInside = !1;
		}
		function g() {
			d.openChangeTimeout.clear(), f.clear(), l?.events.off("floating.closed", v), h();
		}
		function _(n) {
			if (t() && l) {
				l.events.on("floating.closed", v);
				return;
			}
			if (to(n.relatedTarget, e.context.triggerElements)) return;
			let r = c.current.floatingContext?.nodeId ?? i, o = n.relatedTarget;
			l && r && Oi(o) && Gs(l.nodesRef.current, r, !1).some((e) => Q(e.context?.elements.floating, o)) || (d.handler ? d.handler(n) : (h(), m() && !p() && a(n)));
		}
		function v(n) {
			l && u && !t() && f.start(0, () => {
				l.events.off("floating.closed", v), e.setOpen(!1, $(vo, n)), l.events.emit("floating.closed", n);
			});
		}
		let y = o;
		return Ji(y && Xi(y, "mouseenter", g), y && Xi(y, "mouseleave", _), y && Xi(y, "pointerdown", s, !0), () => {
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
var nu = { current: null };
function ru(e, t = {}) {
	let { enabled: n = !0, delay: r = 0, handleClose: i = null, mouseOnly: a = !1, restMs: o = 0, move: s = !0, triggerElementRef: c = nu, externalTree: l, isActiveTrigger: u = !0, getHandleCloseContext: d, isClosing: f, shouldOpen: p, guardStaleOpen: m = !1 } = t, { dataRef: h, events: g } = e.context, _ = Xc(l), v = eu(e), y = G(!1), b = Jr(i), x = Jr(r), S = Jr(o), C = Jr(n), w = Jr(p), T = Jr(f), E = Z(() => po(h.current.openEvent?.type, v.interactedInside)), D = Z(() => w.current?.() !== !1), O = Z((t, n, r) => {
		let i = e.context.triggerElements;
		if (i.hasElement(n)) return !t || !Q(t, n);
		if (!Oi(r)) return !1;
		let a = r;
		return i.hasMatchingElement((e) => Q(e, a)) && (!t || !Q(t, a));
	}), k = Z(() => {
		v.handler &&= (Yi(e.select("domReferenceElement")).removeEventListener("mousemove", v.handler), void 0);
	}), A = Z(() => {
		Ql(v);
	});
	return u && (v.handleCloseOptions = i?.__options), W(() => k, [k]), W(() => {
		if (!n) return;
		function e(e) {
			e.open ? y.current = !1 : (y.current = e.reason === vo, k(), v.openChangeTimeout.clear(), v.restTimeout.clear(), v.blockMouseMove = !0, v.restTimeoutPending = !1);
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
			let r = uo(x.current, "close", v.pointerType);
			r ? v.openChangeTimeout.start(r, () => {
				e.setOpen(!1, $(vo, t)), _?.events.emit("floating.closed", t);
			}) : n && (v.openChangeTimeout.clear(), e.setOpen(!1, $(vo, t)), _?.events.emit("floating.closed", t));
		}
		let r = c.current ?? (u ? e.select("domReferenceElement") : null);
		if (!Oi(r)) return;
		function i(t) {
			if (v.openChangeTimeout.clear(), v.blockMouseMove = !1, a && !wa(v.pointerType)) return;
			let n = fo(S.current), r = uo(x.current, "open", v.pointerType), i = Oa(t), o = t.currentTarget ?? null, s = e.select("domReferenceElement"), c = o;
			if (Oi(i) && !e.context.triggerElements.hasElement(i)) {
				for (let t of e.context.triggerElements.elements()) if (Q(t, i)) {
					c = t;
					break;
				}
			}
			Oi(o) && Oi(s) && !e.context.triggerElements.hasElement(o) && Q(o, s) && (c = s);
			let l = c != null && O(s, c, i), u = e.select("open"), d = T.current?.() ?? e.select("transitionStatus") === "ending", f = !u && d && y.current, p = !l && Oi(c) && Oi(s) && Q(s, c) && f, m = n > 0 && !r, h = l && (u || f) || p, g = !u || l;
			h ? D() && e.setOpen(!0, $(vo, t, c)) : m || (r ? v.openChangeTimeout.start(r, () => {
				g && D() && e.setOpen(!0, $(vo, t, c));
			}) : g && D() && e.setOpen(!0, $(vo, t, c)));
		}
		function o(n) {
			if (E()) {
				A();
				return;
			}
			k();
			let r = Yi(e.select("domReferenceElement"));
			v.restTimeout.clear(), v.restTimeoutPending = !1;
			let i = h.current.floatingContext ?? d?.();
			if (!to(n.relatedTarget, e.context.triggerElements)) {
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
		let f = m ? Xi(r, "mouseout", l) : void 0;
		return s ? Ji(Xi(r, "mousemove", i, { once: !0 }), Xi(r, "mouseenter", i), Xi(r, "mouseleave", o), f) : Ji(Xi(r, "mouseenter", i), Xi(r, "mouseleave", o), f);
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
				if (a && !wa(v.pointerType)) return;
				if (o && s && v.handleCloseOptions?.blockPointerEvents) {
					let t = e.select("floatingElement");
					if (t) {
						let e = v.handleCloseOptions?.getScope?.() ?? r.ownerDocument.body;
						$l(v, {
							scopeElement: e,
							referenceElement: r,
							floatingElement: t
						});
					}
				}
				let c = fo(S.current);
				if (o && !s || c === 0 || !s && v.restTimeoutPending && t.movementX ** 2 + t.movementY ** 2 < 2) return;
				v.restTimeout.clear();
				function l() {
					if (v.restTimeoutPending = !1, E()) return;
					let t = e.select("open");
					!v.blockMouseMove && (!t || s) && D() && e.setOpen(!0, $(vo, n, r));
				}
				v.pointerType === "touch" ? Pn(() => {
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
function iu(e) {
	return _a && e.movementX === 0 && e.movementY === 0;
}
function au(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function ou(e, t) {
	return au(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function su(e, t, n) {
	return au(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function cu(e, t, n) {
	return au(t, n ? e === ja : e === Ma, e === Pa);
}
function lu(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === "Escape" : au(t, n ? e === Ma : e === ja, e === Na);
}
function uu(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: f = "auto", focusItemOnHover: p = !0, openOnArrowKeyDown: m = !0, disabledIndices: h = void 0, orientation: g = "vertical", triggerOrientation: _ = g, parentOrientation: v, id: y, resetOnPointerLeave: b = !0, externalTree: x, nestedReturnFocusRef: S, grid: C } = t, w = C != null, T = e.useState("open"), E = e.useState("floatingElement"), D = e.useState("domReferenceElement"), O = e.context.dataRef, k = co(E), A = oo(D), j = Jr(k), M = Yc(), N = Xc(x), P = G(f), F = G(o ?? -1), I = G(null), ee = G(!0), L = Z((e) => {
		i(F.current === -1 ? null : F.current, e);
	}), te = G(!!E), R = G(T), z = G(!1), B = G(!1), ne = G(null), re = Jr(h), V = Jr(T), ie = Jr(o), ae = Jr(b), oe = na(), se = na(), ce = Z(() => {
		oe.cancel();
		function e(e) {
			d || (ne.current = Ys(e, {
				sync: z.current,
				preventScroll: !0
			}));
		}
		let t = n.current[F.current], r = B.current;
		t && e(t), (z.current ? (e) => e() : (e) => oe.request(e))(() => {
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
		a && (T && E ? (F.current = o ?? -1, P.current && o != null && (B.current = !0, L())) : te.current && (F.current = -1, L()));
	}, [
		a,
		T,
		E,
		o,
		L
	]), X(() => {
		if (a) {
			if (!T) z.current = !1;
			else if (E) {
				if (r == null) {
					if (z.current = !1, ie.current != null) return;
					if (te.current && (F.current = -1, ce()), (!R.current || !te.current) && P.current && (I.current != null || P.current === !0 && I.current == null)) {
						let e = 0, t = () => {
							n.current[0] == null ? (e < 2 && (e ? (e) => se.request(e) : queueMicrotask)(t), e += 1) : (F.current = I.current == null || su(I.current, _, u) || l ? gs(n) : _s(n), I.current = null, L());
						};
						t();
					}
				} else hs(n.current, r) || (F.current = r, ce(), B.current = !1);
			}
		}
	}, [
		a,
		T,
		E,
		r,
		ie,
		l,
		n,
		_,
		u,
		L,
		ce,
		se
	]), X(() => {
		if (!a || E || !N || d || !te.current) return;
		let e = N.nodesRef.current, t = e.find((e) => e.id === M)?.context?.elements.floating, n = Ea(Yi(D ?? t ?? null)), r = e.some((e) => e.context && Q(e.context.elements.floating, n));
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
	let le = r != null, ue = Z((e) => {
		if (!V.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (F.current !== t || r !== t) && (F.current = t, L(e));
	}), de = Z(() => v ?? N?.nodesRef.current.find((e) => e.id === M)?.context?.dataRef?.current.orientation), fe = Z(() => gs(n, re.current)), pe = Z((t) => {
		if (ee.current = !1, z.current = !0, t.which === 229 || !V.current && t.currentTarget === j.current) return;
		if (l && lu(t.key, g, u, w)) {
			ou(t.key, de()) || ba(t), e.setOpen(!1, $(jo, t.nativeEvent));
			let n = S?.current ?? D;
			ki(n) && n.focus();
			return;
		}
		r != null && r !== F.current && !hs(n.current, r) && (F.current = r);
		let i = F.current, a = gs(n, h), o = _s(n, h);
		if (A || (t.key === "Home" && (ba(t), F.current = a, L(t)), t.key === "End" && (ba(t), F.current = o, L(t))), C != null) {
			let e = C(t, F.current, n, g, c, u, h, a, o);
			if (e != null && e !== F.current && (F.current = e, L(t)), g === "both") return;
		}
		if (ou(t.key, g)) {
			ba(t);
			let e = Ea(t.currentTarget.ownerDocument);
			if (T && !d && Q(t.currentTarget, e) && !n.current.some((t) => t != null && Q(t, e))) {
				F.current = su(t.key, g, u) ? a : o, L(t), r === F.current && ce();
				return;
			}
			let { index: l, wrapped: f } = vs(n.current, i, {
				decrement: !su(t.key, g, u),
				loopFocus: c,
				allowEscape: s,
				disabledIndices: h,
				minIndex: a,
				maxIndex: o
			});
			f && (z.current = !1), F.current = l, L(t);
		}
	}), me = K(() => ({
		onFocus(e) {
			z.current = !0, ue(e);
		},
		onClick({ currentTarget: e }) {
			d || e.focus({ preventScroll: !0 });
		},
		onMouseMove(e) {
			iu(e) || (z.current = !0, B.current = !1, p && ue(e));
		},
		onPointerLeave(e) {
			if (!V.current || !ee.current || e.pointerType === "touch") return;
			z.current = !0;
			let t = e.relatedTarget;
			if (p && !n.current.includes(t) && ae.current && (ne.current?.(), ne.current = null, F.current = -1, L(e), !d)) {
				let e = j.current, t = Ea(Yi(e));
				e && Q(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		ue,
		V,
		j,
		p,
		n,
		L,
		ae,
		d
	]), he = K(() => d && T && le && { "aria-activedescendant": `${y}-${r}` }, [
		d,
		T,
		le,
		y,
		r
	]), ge = K(() => ({
		...A ? {} : he,
		onKeyDown(t) {
			if (t.key === "Tab" && t.shiftKey && T && !d) {
				let n = Oa(t.nativeEvent);
				if (n && !Q(j.current, n)) return;
				ba(t);
				let r = $(ko, t.nativeEvent);
				e.setOpen(!1, r);
				let i = S?.current ?? D;
				!r.isCanceled && ki(i) && i.focus();
			} else pe(t);
		},
		onPointerMove(e) {
			iu(e) || (ee.current = !0);
		}
	}), [
		he,
		pe,
		j,
		A,
		e,
		T,
		d,
		D,
		S
	]), _e = K(() => {
		function t(t) {
			e.setOpen(!0, $(jo, t.nativeEvent, t.currentTarget));
		}
		function n(e) {
			f === "auto" && Sa(e.nativeEvent) && (P.current = !d);
		}
		function r(e) {
			P.current = f, f === "auto" && Ca(e.nativeEvent) && (P.current = !0);
		}
		return {
			onKeyDown(n) {
				let r = e.select("open");
				ee.current = !1;
				let i = n.key.startsWith("Arrow"), a = cu(n.key, de(), u), o = ou(n.key, r ? g : _), s = (l ? a : o) || n.key === "Enter" || n.key.trim() === "";
				if (d && r && (!l || io(n.currentTarget))) return pe(n);
				if (r || m || !i) {
					if (s) {
						let e = ou(n.key, de());
						I.current = l && e ? null : n.key;
					}
					l ? a && (ba(n), r ? (F.current = fe(), L(n), d && j.current?.focus()) : t(n)) : o && (ie.current != null && (F.current = ie.current), ba(n), !r && m ? t(n) : pe(n), r && L(n));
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
		fe,
		l,
		L,
		e,
		m,
		g,
		_,
		de,
		u,
		ie,
		d,
		j
	]), ve = K(() => ({
		...he,
		..._e
	}), [he, _e]);
	return K(() => a ? {
		reference: ve,
		floating: ge,
		item: me,
		trigger: _e
	} : {}, [
		a,
		ve,
		ge,
		_e,
		me
	]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useTypeahead.mjs
J();
function du(e, t) {
	let { listRef: n, elementsRef: r, activeIndex: i, onMatch: a, disabledIndices: o, onTyping: s, enabled: c = !0, resetMs: l = 750, selectedIndex: u = null } = t, d = Z(s), f = e.useState("open"), p = aa(), m = G(""), h = G(u ?? i ?? -1), g = G(null), _ = Z((e) => {
		function t(e) {
			return r?.current[e];
		}
		function s(e) {
			let n = t(e);
			return n && !Ss(n) || n?.matches(":disabled") ? !1 : o == null || !bs(bi, e, o);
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
		if (m.current.length > 0 && e.key === " " && (ba(e), d?.(!0)), m.current.length > 0 && m.current[0] !== " " && c(_, m.current) === -1 && e.key !== " " && d?.(!1), _ == null || e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
		f && e.key !== " " && (ba(e), d?.(!0));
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
var fu = .1, pu = fu * fu, mu = .5;
function hu(e, t, n, r, i, a) {
	return r >= t != a >= t && e <= (i - n) * (t - r) / (a - r) + n;
}
function gu(e, t, n, r, i, a, o, s, c, l) {
	let u = !1;
	return hu(e, t, n, r, i, a) && (u = !u), hu(e, t, i, a, o, s) && (u = !u), hu(e, t, o, s, c, l) && (u = !u), hu(e, t, c, l, n, r) && (u = !u), u;
}
function _u(e, t, n) {
	return e >= n.x && e <= n.x + n.width && t >= n.y && t <= n.y + n.height;
}
function vu(e, t, n, r, i, a) {
	return e >= Math.min(n, i) && e <= Math.max(n, i) && t >= Math.min(r, a) && t <= Math.max(r, a);
}
function yu(e = {}) {
	let { blockPointerEvents: t = !1 } = e, n = new ia(), r = ({ x: e, y: t, placement: r, elements: i, onClose: a, nodeId: o, tree: s }) => {
		let c = r?.split("-")[0], l = !1, u = null, d = null, f = typeof performance < "u" ? performance.now() : 0;
		function p(e, t) {
			let n = performance.now(), r = n - f;
			if (u === null || d === null || r === 0) return u = e, d = t, f = n, !1;
			let i = e - u, a = t - d, o = i * i + a * a, s = r * r * pu;
			return u = e, d = t, f = n, o < s;
		}
		function m() {
			n.clear(), a();
		}
		return function(r) {
			n.clear();
			let a = i.domReference, u = i.floating;
			if (!a || !u || c == null || e == null || t == null) return;
			let { clientX: d, clientY: f } = r, h = Oa(r), g = r.type === "mouseleave", _ = Q(u, h), v = Q(a, h);
			if (_ && (l = !0, !g)) return;
			if (v && (l = !1, !g)) {
				l = !0;
				return;
			}
			if (g && Oi(r.relatedTarget) && Q(u, r.relatedTarget)) return;
			function y() {
				return !!(s && Gs(s.nodesRef.current, o).length > 0);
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
					j = vu(d, f, D, x.top + 1, O, S.bottom - 1);
					break;
				case "bottom":
					j = vu(d, f, D, S.top + 1, O, x.bottom - 1);
					break;
				case "left":
					j = vu(d, f, S.right - 1, A, x.left + 1, k);
					break;
				case "right": j = vu(d, f, x.right - 1, A, S.left + 1, k);
			}
			if (j) return;
			if (l && !_u(d, f, x) || !g && p(d, f)) {
				b();
				return;
			}
			let M = !1;
			switch (c) {
				case "top": {
					let n = T ? mu / 2 : mu * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t + mu + 1, o = C || T ? S.bottom - mu : S.top, s = C ? T ? S.bottom - mu : S.top : S.bottom - mu;
					M = gu(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "bottom": {
					let n = T ? mu / 2 : mu * 4, r = T || C ? e + n : e - n, i = T ? e - n : C ? e + n : e - n, a = t - mu, o = C || T ? S.top + mu : S.bottom, s = C ? T ? S.top + mu : S.bottom : S.top + mu;
					M = gu(d, f, r, a, i, a, S.left, o, S.right, s);
					break;
				}
				case "left": {
					let n = E ? mu / 2 : mu * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e + mu + 1, o = w || E ? S.right - mu : S.left, s = w ? E ? S.right - mu : S.left : S.right - mu;
					M = gu(d, f, o, S.top, s, S.bottom, a, r, a, i);
					break;
				}
				case "right": {
					let n = E ? mu / 2 : mu * 4, r = E || w ? t + n : t - n, i = E ? t - n : w ? t + n : t - n, a = e - mu, o = w || E ? S.left + mu : S.right, s = w ? E ? S.left + mu : S.right : S.left + mu;
					M = gu(d, f, a, r, a, i, o, S.top, s, S.bottom);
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
function bu(e, t, n) {
	let { reference: r, floating: i } = e, a = es(t), o = ts(t), s = $o(o), c = Xo(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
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
	let m = Zo(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function xu(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Yo(t, e), p = ps(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = ms(await i.getClippingRect({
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
	}, y = ms(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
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
var Su = 50, Cu = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: xu
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = bu(l, r, c), f = r, p = 0, m = {};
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
		}, x && p < Su && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = bu(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, wu = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Yo(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Xo(r), _ = es(o), v = Xo(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [ds(o)] : rs(o)), x = p !== "none";
			!d && x && b.push(...us(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = ns(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === es(t) || T.every((e) => es(e.placement) !== _ || e.overflows[0] > 0))) return {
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
								let t = es(e.placement);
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
}, Tu = /*#__PURE__*/ new Set(["left", "top"]);
async function Eu(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Xo(n), s = Zo(n), c = es(n) === "y", l = Tu.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Yo(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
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
var Du = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Eu(t, e);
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
}, Ou = function(e) {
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
			} }, ...l } = Yo(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = es(i), p = Qo(f), m = u[p], h = u[f], g = (e, t) => Jo(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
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
}, ku = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Yo(e, t), u = {
				x: n,
				y: r
			}, d = es(i), f = Qo(d), p = u[f], m = u[d], h = Yo(s, t), g = typeof h == "number" ? {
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
				let e = f === "y" ? "width" : "height", t = Tu.has(Xo(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, Au = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = Yo(e, t), c = await i.detectOverflow(t, s), l = Xo(n), u = Zo(n), d = es(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = Ho(p - c[m], g), y = Ho(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * Uo(c.left, c.right) : S = p - 2 * Uo(c.top, c.bottom)), await o({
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
function ju(e) {
	let t = Hi(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = ki(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Wo(n) !== a || Wo(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Mu(e) {
	return Oi(e) ? e : e.contextElement;
}
function Nu(e) {
	let t = Mu(e);
	if (!ki(t)) return Ko(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = ju(t), o = (a ? Wo(n.width) : n.width) / r, s = (a ? Wo(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Pu = /*#__PURE__*/ Ko(0);
function Fu(e) {
	let t = Ti(e);
	return !Bi() || !t.visualViewport ? Pu : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function Iu(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === Ti(e);
}
function Lu(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Mu(e), o = Ko(1);
	t && (r ? Oi(r) && (o = Nu(r)) : o = Nu(e));
	let s = Iu(a, n, r) ? Fu(a) : Ko(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = Ti(a), t = Oi(r) ? Ti(r) : r, n = e, i = qi(n);
		for (; i && t !== n;) {
			let e = Nu(i), t = i.getBoundingClientRect(), r = Hi(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = Ti(i), i = qi(n);
		}
	}
	return ms({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Ru(e, t) {
	let n = Ui(e).scrollLeft;
	return t ? t.left + n : Lu(Ei(e)).left + n;
}
function zu(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Ru(e, n),
		y: n.top + t.scrollTop
	};
}
function Bu(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = Ei(r), s = t ? Ni(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Ko(1), u = Ko(0), d = ki(r);
	if ((d || !a) && ((wi(r) !== "body" || ji(o)) && (c = Ui(r)), d)) {
		let e = Lu(r);
		l = Nu(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? zu(o, c) : Ko(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Vu(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Hu(e) {
	let t = Ui(e), n = e.ownerDocument.body, r = Uo(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = Uo(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Ru(e), o = -t.scrollTop;
	return Hi(n).direction === "rtl" && (a += Uo(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Uu = 25;
function Wu(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = Ti(e), a = Ei(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !Bi() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Ru(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Uu && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Gu(e, t) {
	let n = Lu(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Nu(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Ku(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Wu(e, n, t);
	else if (t === "document") r = Hu(Ei(e));
	else if (Oi(t)) r = Gu(t, n);
	else {
		let n = Fu(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return ms(r);
}
function qu(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Ki(e, [], !1).filter((e) => Oi(e) && wi(e) !== "body"), i = null, a = Hi(e).position === "fixed", o = a ? Wi(e) : e;
	for (; Oi(o) && !Vi(o);) {
		let e = Hi(o), t = Ri(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = Wi(o);
	}
	return t.set(e, r), r;
}
function Ju(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Ni(t) ? [] : qu(t, this._c) : [].concat(n), r], o = Ku(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Ku(t, a[e], i);
		s = Uo(n.top, s), c = Ho(n.right, c), l = Ho(n.bottom, l), u = Uo(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Yu(e) {
	let { width: t, height: n } = ju(e);
	return {
		width: t,
		height: n
	};
}
function Xu(e, t, n) {
	let r = ki(t), i = Ei(t), a = n === "fixed", o = Lu(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Ko(0);
	if ((r || !a) && ((wi(t) !== "body" || ji(i)) && (s = Ui(t)), r)) {
		let e = Lu(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Ru(i));
	let l = i && !r && !a ? zu(i, s) : Ko(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Zu(e) {
	return Hi(e).position === "static";
}
function Qu(e, t) {
	if (!ki(e) || Hi(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return Ei(e) === n && (n = n.ownerDocument.body), n;
}
function $u(e, t) {
	let n = Ti(e);
	if (Ni(e)) return n;
	if (!ki(e)) {
		let t = Wi(e);
		for (; t && !Vi(t);) {
			if (Oi(t) && !Zu(t)) return t;
			t = Wi(t);
		}
		return n;
	}
	let r = Qu(e, t);
	for (; r && Mi(r) && Zu(r);) r = Qu(r, t);
	return r && Vi(r) && Zu(r) && !Ri(r) ? n : r || zi(e) || n;
}
var ed = async function(e) {
	let t = this.getOffsetParent || $u, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: Xu(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function td(e) {
	return Hi(e).direction === "rtl";
}
var nd = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Bu,
	getDocumentElement: Ei,
	getClippingRect: Ju,
	getOffsetParent: $u,
	getElementRects: ed,
	getClientRects: Vu,
	getDimensions: Yu,
	getScale: Nu,
	isElement: Oi,
	isRTL: td
};
function rd(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function id(e, t, n) {
	let r = null, i, a = Ei(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = Go(d), h = Go(a.clientWidth - (u + f)), g = Go(a.clientHeight - (d + p)), _ = Go(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: Uo(0, Ho(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!rd(l, e.getBoundingClientRect())) return s();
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
	let c = Ti(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function ad(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Mu(e), u = i || a ? [...l ? Ki(l) : [], ...t ? Ki(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? id(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Lu(e) : null;
	c && g();
	function g() {
		let t = Lu(e);
		h && !rd(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var od = Du, sd = Ou, cd = wu, ld = Au, ud = ku, dd = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...nd,
		...i.platform,
		_c: r
	};
	return Cu(e, t, {
		...i,
		platform: a
	});
};
// node_modules/.pnpm/@floating-ui+react-dom@2.1.9_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0_/node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
J();
var fd = typeof document < "u" ? lt : function() {};
function pd(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!pd(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !pd(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function md(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function hd(e, t) {
	let n = md(e);
	return Math.round(t * n) / n;
}
function gd(e) {
	let t = G(e);
	return fd(() => {
		t.current = e;
	}), t;
}
function _d(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = U({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = U(r);
	pd(f, r) || p(r);
	let [m, h] = U(null), [g, _] = U(null), v = q((e) => {
		e !== S.current && (S.current = e, h(e));
	}, []), y = q((e) => {
		e !== C.current && (C.current = e, _(e));
	}, []), b = a || m, x = o || g, S = G(null), C = G(null), w = G(u), T = c != null, E = gd(c), D = gd(i), O = gd(l), k = q(() => {
		if (!S.current || !C.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: f
		};
		D.current && (e.platform = D.current), dd(S.current, C.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: O.current !== !1
			};
			A.current && !pd(w.current, t) && (w.current = t, Pn(() => {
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
	fd(() => {
		l === !1 && w.current.isPositioned && (w.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let A = G(!1);
	fd(() => (A.current = !0, () => {
		A.current = !1;
	}), []), fd(() => {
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
		let t = hd(M.floating, u.x), r = hd(M.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...md(M.floating) >= 1.5 && { willChange: "transform" }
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
var vd = (e, t) => {
	let n = od(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, yd = (e, t) => {
	let n = sd(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, bd = (e, t) => ({
	fn: ud(e).fn,
	options: [e, t]
}), xd = (e, t) => {
	let n = cd(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Sd = (e, t) => {
	let n = ld(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/root/SelectRootContext.mjs
J();
var Cd = /*#__PURE__*/ Be(void 0), wd = /*#__PURE__*/ Be(void 0);
function Td() {
	let e = dt(Cd);
	if (e === void 0) throw Error(Zr(60));
	return e;
}
function Ed() {
	let e = dt(wd);
	if (e === void 0) throw Error(Zr(61));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/field/control/FieldControlDataAttributes.mjs
var Dd = "data-valid", Od = "data-invalid", kd = {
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
}, Ad = {
	disabled: !1,
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, jd = { valid(e) {
	return e === null ? null : e ? { [Dd]: "" } : { [Od]: "" };
} };
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/field-root-context/FieldRootContext.mjs
J();
var Md = /*#__PURE__*/ Be({
	invalid: void 0,
	name: void 0,
	validityData: {
		state: kd,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: yi,
	disabled: void 0,
	setTouched: yi,
	setDirty: yi,
	setFilled: yi,
	setFocused: yi,
	focusOwnerRef: { current: void 0 },
	validationMode: "onSubmit",
	shouldValidateOnChange: () => !1,
	state: Ad,
	registerFieldControl: yi,
	validation: {
		getValidationProps: (e, t = xi) => t,
		inputRef: { current: null },
		registeredInputs: /* @__PURE__ */ new Map(),
		registerInput: yi,
		getInputControl: () => null,
		commit: async () => {},
		change: yi
	}
});
function Nd(e = !0) {
	let t = dt(Md);
	if (t.setValidityData === yi && !e) throw Error(Zr(28));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function Pd(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = Nd(), s = Mr(() => Symbol());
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
function Fd(e) {
	return uc(e, "base-ui");
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
J();
var Id = /*#__PURE__*/ Be({
	controlId: void 0,
	registerControlId: yi,
	resetControlId: yi,
	labelId: void 0,
	setLabelId: yi,
	messageIds: [],
	setMessageIds: yi,
	getDescriptionProps: (e) => e
});
function Ld() {
	return dt(Id);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
J();
function Rd(e = {}) {
	let { id: t, enabled: n = !0 } = e, { controlId: r, registerControlId: i, resetControlId: a } = Ld(), o = Fd(), s = Mr(() => Symbol()), c = G(!1), l = G(!1), u = Z(() => {
		c.current && i !== yi && (c.current = !1, i(s.current, void 0));
	});
	return X(() => {
		if (!n || i === yi) {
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
function zd(e, t, n = Object.is) {
	let { length: r } = e;
	if (r !== t.length) return !1;
	for (let i = 0; i < r; i += 1) if (!n(e[i], t[i])) return !1;
	return !0;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/itemEquality.mjs
var Bd = (e, t) => Object.is(e, t);
function Vd(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function Hd(e, t, n) {
	return Array.isArray(e) && Array.isArray(t) ? !zd(e, t, (e, t) => Vd(e, t, n)) : e !== t;
}
function Ud(e, t, n) {
	return e ? e.some((e) => e !== void 0 && Vd(t, e, n)) : !1;
}
function Wd(e, t, n) {
	return e ? e.findIndex((e) => e !== void 0 && Vd(e, t, n)) : -1;
}
function Gd(e, t) {
	if (t !== Bd) return (n) => Ud(e, n, t);
	let n = new Set(e);
	return n.delete(void 0), (t) => n.has(t) && (t !== 0 || e.some((e) => Object.is(t, e)));
}
function Kd(e, t, n, r) {
	let i = r && Array.isArray(t) ? e.findIndex(Gd(t, n)) : Wd(e, t, n);
	return i === -1 ? null : i;
}
function qd(e, t, n, r, i, a) {
	return Ud(r, t, i) ? a != null && e > a && Ud(r, n[a], i) ? a : e : e === a ? Kd(n, r, i, !0) : a;
}
function Jd(e, t, n) {
	return e.filter((e) => !Vd(t, e, n));
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/serializeValue.mjs
function Yd(e) {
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
function Xd(e) {
	return typeof e == "object" && !!e && Array.isArray(e.items);
}
function Zd(e) {
	return Xd(e?.[0]);
}
function Qd(e) {
	return Zd(e) ? e.flatMap((e) => e.items) : e;
}
function $d(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (Zd(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function ef(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return Yd(e);
}
function tf(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Yd(e.value) : Yd(e);
}
function nf(e, t, n) {
	function r() {
		return ef(e, n);
	}
	if (n && e != null) return n(e);
	if (e && typeof e == "object" && "label" in e && e.label != null) return e.label;
	if (t && !Array.isArray(t)) return (Object.hasOwn(t, e) ? t[e] : void 0) ?? r();
	if (Array.isArray(t)) {
		let n = Qd(t);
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
function rf(e, t, n) {
	return e.reduce((e, r, i) => (i > 0 && e.push(", "), e.push(/*#__PURE__*/ Y(_e, { children: nf(r, t, n) }, i)), e), []);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/store.mjs
var af = {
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
		return t == null ? !1 : n && Array.isArray(t) ? t.length > 0 : tf(t, r) !== "";
	},
	hasNullItemLabel: (e, t) => t ? $d(e.items) : !1,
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
		return e.multiple ? Array.isArray(r) && r.some((e) => Vd(t, e, n)) : Vd(t, r, n);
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
var of = /*#__PURE__*/ Be({
	elementRef: { current: null },
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: yi,
	validationMode: "onSubmit",
	submitCountRef: { current: 0 }
});
function sf() {
	return dt(of);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useValueChanged.mjs
J();
function cf(e, t) {
	let n = G(e), r = Z(t);
	X(() => {
		n.current !== e && r(n.current), n.current = e;
	}, [e, r]);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
J();
function lf(e) {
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
function uf(e, t) {
	let { onClick: n, onPointerDown: r } = lf(Z((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (fa ? "touch" : ""));
	}));
	return K(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function df(e) {
	let [t, n] = U(null), r = uf(e, n);
	return cf(e, (t) => {
		t && !e && n(null);
	}), K(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/clamp.mjs
function ff(e, t = -(2 ** 53 - 1), n = 2 ** 53 - 1) {
	return Math.max(t, Math.min(e, n));
}
function pf(e, t) {
	return Math.max(0, e - t);
}
function mf(e, t) {
	if (t <= 0) return 0;
	let n = ff(e, 0, t), r = n, i = t - n, a = r <= 1, o = i <= 1;
	return a && o ? r <= i ? 0 : t : a ? 0 : o ? t : n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/root/SelectRoot.mjs
J();
function hf(e) {
	let { id: t, value: n, defaultValue: r = null, onValueChange: i, open: a, defaultOpen: o = !1, onOpenChange: s, name: c, form: l, autoComplete: u, disabled: d = !1, readOnly: f = !1, required: p = !1, modal: m = !0, actionsRef: h, inputRef: g, onOpenChangeComplete: _, items: v, multiple: y = !1, itemToStringLabel: b, itemToStringValue: x, isItemEqualToValue: S = Bd, highlightItemOnHover: C = !0, children: w } = e, { clearErrors: T } = sf(), { setDirty: E, setTouched: D, setFocused: O, validityData: k, setFilled: A, name: j, disabled: M, validation: N, validationMode: P } = Nd(), F = Rd({ id: t }), I = M || d, ee = j ?? c, [L, te] = Hr({
		controlled: n,
		default: y ? r ?? bi : r,
		name: "Select",
		state: "value"
	}), [R, z] = Hr({
		controlled: a,
		default: o,
		name: "Select",
		state: "open"
	}), B = G([]), ne = G([]), re = G(null), V = G(null), ie = G(0), ae = G(null), oe = G([]), se = G(!1), ce = G(null), le = G(null), ue = G({
		allowSelectedMouseUp: !1,
		allowUnselectedMouseUp: !1,
		dragY: 0
	}), de = G(!1), fe = G(L), { openMethod: pe, triggerProps: me } = df(R), he = Mr(() => new Si({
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
		popupProps: xi,
		triggerProps: xi,
		itemRoot: {
			props: xi,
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
		setValue: yi,
		setOpen: yi,
		handleScrollArrowVisibility: yi,
		onOpenChangeComplete: yi,
		listRef: B,
		popupRef: re,
		scrollHandlerRef: V,
		scrollArrowsMountedCountRef: ie,
		valueRef: ae,
		valuesRef: oe,
		labelsRef: ne,
		typingRef: se,
		selectionRef: ue,
		firstItemTextRef: ce,
		selectedItemTextRef: le,
		alignItemWithTriggerActiveRef: de,
		initialValueRef: fe
	}, af)).current, [ge, _e] = U(!1), { mounted: ve, transitionStatus: ye, forceUnmount: be } = xl({
		open: R,
		ref: re,
		preventUnmountOnClose: ge,
		setPreventUnmountOnClose: _e,
		onUnmount() {
			he.update({
				activeIndex: null,
				openMethod: null,
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			}), _?.(!1);
		}
	}), xe = he.useState("activeIndex"), Se = he.useState("selectedIndex"), Ce = he.useState("triggerElement"), we = he.useState("positionerElement"), Te = Br(pe), Ee = pe ?? Te, De = K(() => y ? "" : tf(L, x), [
		y,
		L,
		x
	]), Oe = K(() => y && Array.isArray(L) ? L.map((e) => tf(e, x)) : tf(L, x), [
		y,
		L,
		x
	]);
	Pd(Jr(Ce), F, L, Z(() => Oe), !I, c);
	let ke = y ? Array.isArray(L) && L.length > 0 : L != null && De !== "";
	X(() => {
		A(ke);
	}, [ke, A]), X(function() {
		let e = Kd(oe.current, L, S, y);
		e === null && (le.current = null), R || he.set("selectedIndex", e);
	}, [
		y,
		R,
		L,
		S,
		he
	]), cf(L, () => {
		T(ee), E(Hd(L, k.initialValue, S)), N.change(L);
	});
	let Ae = Z((e, t) => {
		let n = t, r = kl(n);
		s?.(e, n), t.isCanceled || (e || _e(r()), z(e), e || t.reason !== "focus-out" && t.reason !== "outside-press" || (D(!0), O(!1), P === "onBlur" && N.commit(L)));
	});
	ut(h, () => ({
		unmount: be,
		close: () => {
			he.state.open && Ae(!1, $(Io));
		}
	}), [
		be,
		Ae,
		he
	]);
	let je = Z((e, t) => {
		i?.(e, t), t.isCanceled || te(e);
	}), Me = Z((e) => {
		let t = pf(e.scrollHeight, e.clientHeight), n = mf(e.scrollTop, t), r = n > 0, i = n < t;
		he.set("scrollUpArrowVisible", r), he.set("scrollDownArrowVisible", i);
	}), Ne = ql({
		open: R,
		onOpenChange: Ae,
		elements: {
			reference: Ce,
			floating: we
		}
	}), Pe = sl(Ne, {
		enabled: !I,
		event: "mousedown"
	}), Fe = pl(Ne), Ie = uu(Ne, {
		enabled: !I,
		listRef: B,
		activeIndex: xe,
		selectedIndex: Se,
		disabledIndices: bi,
		onNavigate(e) {
			(e !== null || R) && he.set("activeIndex", e);
		},
		focusItemOnHover: C
	}), Le = du(Ne, {
		enabled: !I && (R || !f && !y),
		listRef: ne,
		activeIndex: xe,
		selectedIndex: Se,
		disabledIndices: (e) => Vr(B.current[e]),
		onMatch(e) {
			R ? he.set("activeIndex", e) : je(oe.current[e], $(go));
		},
		onTyping(e) {
			se.current = e;
		}
	}), Re = K(() => _c(Le.reference, Ie.reference, Fe.reference, Pe.reference, me), [
		Pe.reference,
		Le.reference,
		Ie.reference,
		Fe.reference,
		me
	]), ze = K(() => _c(Sl, Le.floating, Ie.floating, Fe.floating), [
		Le.floating,
		Ie.floating,
		Fe.floating
	]), Be = Ie.item ?? xi, Ve = K(() => ({
		props: Be,
		multiple: y,
		disabled: I,
		readOnly: f,
		isItemEqualToValue: S
	}), [
		Be,
		y,
		I,
		f,
		S
	]);
	he.useContextCallback("setValue", je), he.useContextCallback("setOpen", Ae), he.useContextCallback("handleScrollArrowVisibility", Me), he.useContextCallback("onOpenChangeComplete", _), zr(() => {
		he.update({
			popupProps: ze,
			triggerProps: Re,
			itemRoot: Ve
		});
	}), he.useSyncedValues({
		id: F,
		modal: m,
		multiple: y,
		disabled: I,
		readOnly: f,
		required: p,
		highlightItemOnHover: C,
		value: L,
		open: R,
		mounted: ve,
		transitionStatus: ye,
		popupProps: ze,
		triggerProps: Re,
		itemRoot: Ve,
		items: v,
		itemToStringLabel: b,
		itemToStringValue: x,
		isItemEqualToValue: S,
		openMethod: Ee
	});
	let He = Nr(g, N.inputRef), H = y ? void 0 : ee, Ue = K(() => !y || !Array.isArray(L) || !ee ? null : L.map((e) => {
		let t = tf(e, x);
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
	return /*#__PURE__*/ Y(Cd.Provider, {
		value: he,
		children: [
			/*#__PURE__*/ Y(wd.Provider, {
				value: Ne,
				children: w
			}),
			/*#__PURE__*/ Y("input", {
				...N.getValidationProps(I, {
					onFocus() {
						he.state.triggerElement?.focus({ focusVisible: !0 });
					},
					onChange(e) {
						if (e.nativeEvent.defaultPrevented || I || f) return;
						let t = e.currentTarget.value, n = $(go, e.nativeEvent);
						function r() {
							if (y) return;
							let e = t.toLowerCase(), r = oe.current.findIndex((t) => tf(t, x).toLowerCase() === e || ef(t, b).toLowerCase() === e);
							r === -1 && (r = oe.current.findIndex((t, n) => {
								let r = ne.current[n];
								return r != null && r.toLowerCase() === e;
							}));
							let i = oe.current[r];
							i != null && je(i, n);
						}
						he.set("forceMount", !0), queueMicrotask(r);
					}
				}),
				id: F && H == null ? `${F}-hidden-input` : void 0,
				form: l,
				name: H,
				autoComplete: u,
				value: De,
				disabled: I,
				required: p && !(y && ke),
				readOnly: f,
				ref: He,
				style: ee ? Ar : kr,
				tabIndex: -1,
				"aria-hidden": !0,
				suppressHydrationWarning: !0
			}),
			Ue
		]
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useRegisteredLabelId.mjs
function gf(e, t) {
	let n = Fd(e);
	return X(() => (t(n), () => {
		t((e) => e === n ? void 0 : e);
	}), [n, t]), n;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/useLabel.mjs
function _f(e = {}) {
	let { id: t, fallbackControlId: n, native: r = !1, setLabelId: i, focusControl: a } = e, { controlId: o, setLabelId: s } = Ld(), c = gf(t, Z((e) => {
		s(e), i?.(e);
	})), l = o ?? n;
	function u(e) {
		if (a) {
			a(e, l);
			return;
		}
		if (!l) return;
		let t = vf(e.currentTarget, l);
		ki(t) && yf(t);
	}
	function d(e) {
		Da(Oa(e.nativeEvent), "button,input,select,textarea") || (!e.defaultPrevented && e.detail > 1 && e.preventDefault(), r || u(e));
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
function vf(e, t) {
	let n = e.getRootNode();
	for (; Ai(n);) {
		let e = n.getElementById(t);
		if (e) return e;
		n = n.host.getRootNode();
	}
	return Yi(e).getElementById(t);
}
function yf(e) {
	e.focus({ focusVisible: !0 });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function bf(e) {
	return e == null ? void 0 : `${e}-label`;
}
function xf(e, t) {
	return e ?? t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/label/SelectLabel.mjs
J();
var Sf = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = a;
	delete o.id;
	let s = Nd(), c = Td(), l = c.useState("triggerElement"), u = c.useState("id"), d = _f({
		id: bf(u),
		fallbackControlId: l?.id ?? u,
		setLabelId(e) {
			let t = typeof e == "function" ? e(c.state.labelId) : e;
			c.set("labelId", t);
		}
	});
	return Ac("div", e, {
		ref: t,
		state: s.state,
		props: [d, a],
		stateAttributesMapping: jd
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/field-root-context/useSetFieldFocused.mjs
function Cf(e, t, n) {
	let { setFocused: r, focusOwnerRef: i } = Nd(), a = Z((t) => {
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
var wf = 5;
function Tf(e, t) {
	let n = Ef(t);
	return e.clientX >= n.left - wf && e.clientX <= n.right + wf && e.clientY >= n.top - wf && e.clientY <= n.bottom + wf;
}
function Ef(e) {
	let t = e.getBoundingClientRect(), n = Ti(e);
	if (ya) return t;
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
var Df = /*#__PURE__*/ Be(void 0);
function Of(e = !1) {
	let t = dt(Df);
	if (t === void 0 && !e) throw Error(Zr(16));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
J();
function kf(e) {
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
function Af(e, t, { detail: n = 0, pointerType: r = "" } = {}) {
	e.dispatchEvent(new (Ti(e)).PointerEvent("click", {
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
function jf(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = G(null), s = Of(!0), c = a ?? s !== void 0, { props: l } = kf({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = q(() => {
		let e = o.current;
		Mf(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return X(u, [u]), {
		getButtonProps: q((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return _c({
				onClick(e) {
					t ? e.preventDefault() : n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (Dc(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let n = e.target === e.currentTarget, r = e.currentTarget, a = Mf(r), s = !i && Nf(r), l = n && (i ? a : !s), u = e.key === "Enter", d = e.key === " ", f = r.getAttribute("role"), p = f?.startsWith("menuitem") || f === "option" || f === "gridcell";
					if (n && c && d) {
						if (e.defaultPrevented && p) return;
						e.preventDefault(), (!i || a) && (e.preventBaseUIHandler(), Af(r, e));
					} else !l || i || !d && !u ? n && s && d && e.preventDefault() : e.defaultPrevented || (e.preventDefault(), u && (e.preventBaseUIHandler(), Af(r, e)));
				},
				onKeyUp(e) {
					t || (Dc(e), a?.(e), e.target === e.currentTarget && i && c && Mf(e.currentTarget) && e.key === " " ? e.preventDefault() : e.baseUIHandlerPrevented || e.target !== e.currentTarget || i || c || e.defaultPrevented || e.key !== " " || (e.preventBaseUIHandler(), Af(e.currentTarget, e)));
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
function Mf(e) {
	return ki(e) && e.tagName === "BUTTON";
}
function Nf(e) {
	return ki(e) && e.tagName === "A" && !!e.href;
}
var Pf = "data-popup-side";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/trigger/SelectTrigger.mjs
J();
var Ff = 400, If = {
	...Za,
	...jd,
	popupSide: (e) => e ? { [Pf]: e } : null,
	value: () => null
}, Lf = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, id: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { setTouched: l, validationMode: u, validation: d, state: f, disabled: p } = Nd(), { labelId: m } = Ld(), h = Td(), g = h.useState("readOnly"), _ = h.useState("required"), v = h.useState("disabled"), y = p || v || a, b = h.useState("open"), x = h.useState("mounted"), S = h.useState("value"), C = h.useState("triggerProps"), w = h.useState("positionerElement"), T = h.useState("listElement"), E = h.useState("popupSide"), D = h.useState("id"), O = h.useState("labelId"), k = h.useState("hasSelectedValue"), A = x && w ? E : null, j = i ?? D, M = xf(m, O);
	Rd({ id: i });
	let N = Jr(w), P = G(null), F = Cf(y, P), { getButtonProps: I, buttonRef: ee } = jf({
		disabled: y,
		native: o
	}), L = h.useStateSetter("triggerElement"), te = aa(), R = aa(), z = aa();
	W(() => {
		if (b) return z.start(Ff, () => {
			h.context.selectionRef.current.allowUnselectedMouseUp = !0, h.context.selectionRef.current.allowSelectedMouseUp = !0;
		}), () => {
			z.clear();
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
		z
	]);
	let B = _c(C, {
		id: j,
		role: "combobox",
		"aria-expanded": b,
		"aria-haspopup": "listbox",
		"aria-controls": b ? T?.id ?? co(w)?.id : void 0,
		"aria-labelledby": M,
		"aria-readonly": g || void 0,
		"aria-required": _ || void 0,
		tabIndex: y ? -1 : 0,
		onFocus(e) {
			F(!0), b && h.context.alignItemWithTriggerActiveRef.current && h.context.setOpen(!1, $(go, e.nativeEvent)), te.start(0, () => {
				h.set("forceMount", !0);
			});
		},
		onBlur(e) {
			Q(w, e.relatedTarget) || (l(!0), F(!1), u === "onBlur" && d.commit(S));
		},
		onMouseDown(e) {
			if (b) return;
			let t = Yi(e.currentTarget);
			function n(e) {
				if (!P.current) return;
				let t = e.target;
				Q(P.current, t) || Q(N.current, t) || Tf(e, P.current) || h.context.setOpen(!1, $(Po, e));
			}
			R.start(0, () => {
				t.addEventListener("mouseup", n, { once: !0 });
			});
		}
	}, c, I), ne = d.getValidationProps(y, B);
	ne.role = "combobox";
	let re = {
		...f,
		open: b,
		disabled: y,
		value: S,
		readOnly: g,
		popupSide: A,
		placeholder: !k
	};
	return Ac("button", e, {
		ref: [
			t,
			P,
			ee,
			L
		],
		state: re,
		stateAttributesMapping: If,
		props: ne
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/value/SelectValue.mjs
J();
var Rf = { value: () => null }, zf = /*#__PURE__*/ Bt(function(e, t) {
	let { className: n, render: r, children: i, placeholder: a, style: o, ...s } = e, c = Td(), l = c.useState("value"), u = c.useState("items"), d = c.useState("itemToStringLabel"), f = c.useState("hasSelectedValue"), p = !f && a != null && i == null, m = c.useState("hasNullItemLabel", p), h = {
		value: l,
		placeholder: !f
	}, g = null;
	return g = typeof i == "function" ? i(l) : i ?? (p && !m ? a : Array.isArray(l) ? rf(l, u, d) : nf(l, u, d)), Ac("span", e, {
		state: h,
		ref: [t, c.context.valueRef],
		props: [{ children: g }, s],
		stateAttributesMapping: Rf
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/icon/SelectIcon.mjs
J();
var Bf = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e;
	return Ac("span", e, {
		state: { open: Td().useState("open") },
		ref: t,
		props: [{
			"aria-hidden": !0,
			children: "▼"
		}, a],
		stateAttributesMapping: Xa
	});
});
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/inertValue.mjs
function Vf(e) {
	return ri(19) ? e : e ? "true" : void 0;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
J();
var Hf = /*#__PURE__*/ Be({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	nextIndexRef: { current: 0 }
});
function Uf() {
	return dt(Hf);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
J();
function Wf(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = Z(i), [, o] = U(0), s = Mr(Kf).current, c = Mr(Gf).current, l = G(0), u = G(!0), d = G(null), f = G(null), p = Z(() => {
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
			if (!Yf(n)) return;
			let r = null;
			for (let n of e) if (n.isConnected) {
				if (r && Xf(r, n) > 0) {
					t.disconnect(), p();
					return;
				}
				r = n;
			}
		});
		f.current = t;
		let n = /* @__PURE__ */ new Set();
		for (let t = 1; t < e.length; t += 1) {
			let r = Jf(e[t - 1], e[t]);
			r && n.add(r);
		}
		n.forEach((e) => t.observe(e, { childList: !0 }));
	}
	let v = Z(() => {
		let [e, t] = qf(c), n = g(e), r = d.current, i = !r || r.length !== e.length || e.some((e, t) => {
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
	return /*#__PURE__*/ Y(Hf.Provider, {
		value: b,
		children: t
	});
}
function Gf() {
	return /* @__PURE__ */ new Map();
}
function Kf() {
	return /* @__PURE__ */ new Set();
}
function qf(e) {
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
	return r.sort((e, t) => Xf(e.element, t.element)), r.forEach((e) => {
		for (; t.has(i);) i += 1;
		e.index = i, n.push(e), i += 1;
	}), t.size > 0 && n.sort((e, t) => e.index - t.index), [n, r.map((e) => e.element)];
}
function Jf(e, t) {
	let n = e.parentElement;
	for (; n && !n.contains(t);) n = n.parentElement;
	return n;
}
function Yf(e) {
	for (let t of e) for (let e = 0; e < t.removedNodes.length; e += 1) if (t.removedNodes[e].isConnected) return !0;
	return !1;
}
function Xf(e, t) {
	return e.nextElementSibling === t ? -1 : t.nextElementSibling === e ? 1 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
J();
function Zf(e) {
	let { nodeId: t, externalTree: n, rootContext: r } = e, i = r.useState("referenceElement"), a = r.useState("floatingElement"), o = r.useState("domReferenceElement"), s = r.useState("open"), c = r.useState("floatingId"), [l, u] = U(null), d = G(null), f = Xc(n), p = K(() => ({
		reference: i,
		floating: a,
		domReference: o
	}), [
		i,
		a,
		o
	]), m = _d({
		...e,
		elements: {
			...p,
			...l && { reference: l }
		}
	}), h = q((e) => {
		let t = Oi(e) ? {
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
var Qf = /*#__PURE__*/ Be(void 0);
function $f() {
	return dt(Qf)?.direction ?? "ltr";
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var ep = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Yo(e, t) || {};
		if (l == null) return {};
		let d = ps(u), f = {
			x: n,
			y: r
		}, p = ts(i), m = $o(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = s.floating[y] || a.floating[m], C = b / 2 - x / 2, w = S / 2 - h[m] / 2 - 1, T = Math.min(d[_], w), E = Math.min(d[v], w), D = T, O = S - h[m] - E, k = S / 2 - h[m] / 2 + C, A = Jo(D, k, O), j = !c.arrow && Zo(i) != null && k !== A && a.reference[m] / 2 - (k < D ? T : E) - h[m] / 2 < 0, M = j ? k < D ? k - D : k - O : 0;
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
}), tp = (e, t) => {
	let { name: n, fn: r } = ep(e);
	return {
		name: n,
		fn: r,
		options: [e, t]
	};
}, np = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0, o = await e.platform.detectOverflow(e, { elementContext: "reference" });
		return { data: { referenceHidden: o.top - n >= 0 || o.right - t >= 0 || o.bottom - n >= 0 || o.left - t >= 0 || a } };
	}
}, rp = {
	sideX: "left",
	sideY: "top"
}, ip = "--available-width", ap = "--available-height", op = "--anchor-width", sp = "--anchor-height", cp = "--transform-origin";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/useAnchorPositioning.mjs
J();
var lp = ip, up = ap;
function dp(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function fp(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: dp(t, Xo(i), n),
		align: Zo(i) || "center",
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
function pp(e) {
	return mp(e, Zf);
}
function mp(e, t) {
	let { anchor: n, positionMethod: r = "absolute", side: i = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, collisionBoundary: c, collisionPadding: l = 5, sticky: u = !1, arrowPadding: d = 5, disableAnchorTracking: f = !1, inline: p, keepMounted: m = !1, floatingRootContext: h, mounted: g, collisionAvoidance: _, shift: v, nodeId: y, adaptiveOrigin: b, lazyFlip: x = !1, externalTree: S } = e, C = _.side || "flip", w = _.align || "flip", T = _.fallbackAxisSide || "end", E = v?.crossAxis ?? !1, D = v?.rootBoundary, O = typeof n == "function" ? n : void 0, k = Z(O), A = O ? k : n, j = Jr(n), M = Jr(g), N = $f() === "rtl", [P, F] = U(null);
	!g && P !== null && F(null);
	let I = x === "placement", ee = P ? Xo(P) : null, L = P && I ? Zo(P) || "center" : null, te = ee || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": N ? "left" : "right",
		"inline-start": N ? "right" : "left"
	}[i], R = L || o, z = R === "center" ? te : `${te}-${R}`, B = l;
	typeof B == "number" ? B = {
		top: B,
		right: B,
		bottom: B,
		left: B
	} : B &&= {
		top: B.top || 0,
		right: B.right || 0,
		bottom: B.bottom || 0,
		left: B.left || 0
	};
	let ne = +(i === "bottom"), re = +(i === "top"), V = +(i === "right"), ie = +(i === "left"), ae = {
		boundary: c === "clipping-ancestors" ? "clippingAncestors" : c,
		padding: B
	}, oe = G(null), se = Jr(a), ce = Jr(s), le = typeof a == "function" ? 0 : a, ue = typeof s == "function" ? 0 : s, de = [];
	p && de.push(p), de.push(vd((e) => {
		let t = fp(e, i, N), n = typeof se.current == "function" ? se.current(t) : se.current, r = typeof ce.current == "function" ? ce.current(t) : ce.current;
		return {
			mainAxis: n,
			crossAxis: r,
			alignmentAxis: r
		};
	}, [
		le,
		ue,
		N,
		i
	]));
	let fe = w === "none" && C !== "shift", pe = !fe && (u || E || C === "shift"), me = C === "none" ? null : xd({
		...ae,
		padding: {
			top: B.top + 1 + ne,
			right: B.right + 1 + ie,
			bottom: B.bottom + 1 + re,
			left: B.left + 1 + V
		},
		mainAxis: !E && C === "flip",
		crossAxis: w === "flip" && "alignment",
		fallbackAxisSideDirection: T
	}), he = fe ? null : yd({
		...ae,
		rootBoundary: D,
		mainAxis: w !== "none",
		crossAxis: pe,
		limiter: u || E ? void 0 : bd((e) => {
			if (!oe.current) return {};
			let { width: t, height: n } = oe.current.getBoundingClientRect(), r = es(Xo(e.placement)), i = r === "y" ? t : n, a = r === "y" ? B.left + B.right : B.top + B.bottom;
			return { offset: i / 2 + a / 2 };
		})
	}, [
		ae,
		u,
		E,
		D,
		B,
		w
	]);
	C === "shift" || w === "shift" || R === "center" ? de.push(he, me) : de.push(me, he), de.push(Sd({
		...ae,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!M.current) return;
			let i = e.style;
			i.setProperty(lp, `${t}px`), i.setProperty(up, `${n}px`);
			let a = Ti(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty(op, `${u}px`), i.setProperty(sp, `${d}px`);
		}
	}), tp((e) => ({
		element: oe.current || Yi(e.elements.floating).createElement("div"),
		padding: oe.current ? d : 0
	}), [d]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: { floating: t }, middlewareData: n, placement: r, platform: o, rects: s, y: c } = e, l = Xo(r), u = Zo(r), d = es(l) === "y", f = oe.current, p = typeof a == "function" ? a(fp(e, i, N)) : a, m;
			m = !f && u && Math.abs(d ? n.shift?.x || 0 : n.shift?.y || 0) <= 1 ? u === "start" === (d && o.isRTL?.(t) === !0) ? "100%" : "0%" : `${(d ? n.arrow?.x || 0 : n.arrow?.y || 0) + (d ? f?.clientWidth || 0 : f?.clientHeight || 0) / 2}px`;
			let h = l === "top" || l === "left" ? `calc(100% + ${p}px)` : `${-p}px`;
			return pe && d && Math.abs(n.shift?.y || 0) > p && (h = `${s.reference.y + s.reference.height / 2 - c}px`), t.style.setProperty(cp, d ? `${m} ${h}` : `${h} ${m}`), {};
		}
	}, np, b), X(() => {
		!g && h && h.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [g, h]);
	let ge = K(() => ({
		ancestorScroll: !f,
		elementResize: !f && typeof ResizeObserver < "u",
		layoutShift: !f && typeof IntersectionObserver < "u"
	}), [f]), { refs: _e, elements: ve, x: ye, y: be, middlewareData: xe, update: Se, placement: Ce, context: we, isPositioned: Te, floatingStyles: Ee } = t({
		rootContext: h,
		open: m ? g : void 0,
		placement: z,
		middleware: de,
		strategy: r,
		whileElementsMounted: m ? void 0 : (...e) => ad(...e, ge),
		nodeId: y,
		externalTree: S
	}), { sideX: De, sideY: Oe } = xe.adaptiveOrigin || rp, ke = Te ? r : "fixed", Ae = K(() => {
		let e;
		return e = Te ? b ? {
			position: ke,
			[De]: ye,
			[Oe]: be
		} : {
			...Ee,
			position: ke
		} : {
			position: ke,
			top: 0,
			left: 0
		}, e[lp] = "100vw", e[up] = "100vh", Te || (e.opacity = 0), e;
	}, [
		b,
		ke,
		De,
		ye,
		Oe,
		be,
		Ee,
		Te
	]), je = G(null);
	X(() => {
		if (!g) return;
		let e = j.current, t = typeof e == "function" ? e() : e, n = (hp(t) ? t.current : t) || null;
		n !== je.current && (_e.setPositionReference(n), je.current = n);
	}, [
		g,
		_e,
		A,
		j
	]), W(() => {
		if (!g) return;
		let e = j.current;
		typeof e != "function" && hp(e) && e.current !== je.current && (_e.setPositionReference(e.current), je.current = e.current);
	}, [
		g,
		_e,
		A,
		j
	]), W(() => {
		if (m && g && ve.reference && ve.floating) return ad(ve.reference, ve.floating, Se, ge);
	}, [
		m,
		g,
		ve,
		Se,
		ge
	]);
	let Me = Xo(Ce), Ne = dp(i, Me, N), Pe = Zo(Ce) || "center", Fe = !!xe.hide?.referenceHidden;
	X(() => {
		x && g && Te && (Me !== te || I && Pe !== R) && F(Ce);
	}, [
		x,
		I,
		g,
		Te,
		Ce,
		Me,
		Pe,
		te,
		R
	]);
	let Ie = K(() => ({
		position: "absolute",
		top: xe.arrow?.y,
		left: xe.arrow?.x
	}), [xe.arrow]), Le = xe.arrow?.centerOffset !== 0;
	return K(() => ({
		positionerStyles: Ae,
		arrowStyles: Ie,
		arrowRef: oe,
		arrowUncentered: Le,
		side: Ne,
		align: Pe,
		physicalSide: Me,
		anchorHidden: Fe,
		refs: _e,
		context: we,
		isPositioned: Te,
		update: Se
	}), [
		Ae,
		Ie,
		oe,
		Le,
		Ne,
		Pe,
		Me,
		Fe,
		_e,
		we,
		Te,
		Se
	]);
}
function hp(e) {
	return e != null && "current" in e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/positioner/SelectPositionerContext.mjs
J();
var gp = /*#__PURE__*/ Be(void 0);
function _p() {
	let e = dt(gp);
	if (!e) throw Error(Zr(59));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/InternalBackdrop.mjs
J();
var vp = /*#__PURE__*/ Bt(function(e, t) {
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
function yp(e, t) {
	e && Object.assign(e.style, t);
}
var bp = {
	position: "relative",
	maxHeight: "100%",
	overflowX: "hidden",
	overflowY: "auto"
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/getDisabledMountTransitionStyles.mjs
function xp(e) {
	return e === "starting" ? Lc : xi;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/usePositioner.mjs
function Sp(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Ac("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			xp(r),
			i
		],
		stateAttributesMapping: Qa
	});
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/useScrollLock.mjs
var Cp = {}, wp = {}, Tp = "";
function Ep(e, t) {
	return ji(e) ? e : t;
}
function Dp(e, t, n) {
	return /hidden|clip/.test(e.getComputedStyle(Ep(t, n)).overflowY);
}
function Op(e) {
	if (typeof document > "u") return !1;
	let t = Yi(e);
	return Ti(t).innerWidth - t.documentElement.clientWidth > 0;
}
function kp(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = Yi(e), n = t.documentElement, r = Ep(n, t.body), i = r.style.overflowY, a = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", r.style.overflowY = "scroll";
	let o = r.offsetWidth;
	r.style.overflowY = "hidden";
	let s = r.offsetWidth;
	return r.style.overflowY = i, n.style.scrollbarGutter = a, o === s;
}
function Ap(e) {
	let t = Yi(e), n = Ep(t.documentElement, t.body), r = {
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
function jp(e) {
	let t = Yi(e), n = t.documentElement, r = t.body, i = Ti(n), a = 0, o = 0, s = !1, c = ta.create();
	if (_a && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, Cp = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, Tp = n.style.scrollBehavior, wp = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", p = t.overflowX === "scroll" || c.overflowX === "scroll", m = Math.max(0, i.innerWidth - r.clientWidth), h = Math.max(0, i.innerHeight - r.clientHeight), g = parseFloat(c.marginTop) + parseFloat(c.marginBottom), _ = parseFloat(c.marginLeft) + parseFloat(c.marginRight), v = Ep(n, r);
		(s = kp(e)) ? (n.style.scrollbarGutter = l, v.style.overflowY = "hidden", v.style.overflowX = "hidden") : (Object.assign(n.style, {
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
		Object.assign(n.style, Cp), Object.assign(r.style, wp), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Tp);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = Xi(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var Mp = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = ia.create();
	timeoutUnlock = ia.create();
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
		let t = Yi(e), n = t.documentElement, r = t.body, i = Ti(n);
		if (Dp(i, n, r)) {
			let t = new i.MutationObserver(() => {
				Dp(i, n, r) || (t.disconnect(), this.restore = null, this.lock(e));
			}), a = { attributes: !0 };
			t.observe(n, a), t.observe(r, a), this.restore = () => t.disconnect();
			return;
		}
		let a = fa || !Op(e);
		this.restore = a ? Ap(e) : jp(e);
	}
}();
function Np(e = !0, t = null) {
	X(() => {
		if (e) return Mp.acquire(t);
	}, [e, t]);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
J();
var Pp = 20;
function Fp(e, t, n, r) {
	let [i, a] = U(!1);
	X(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = Yi(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - Pp);
	}, [
		e,
		t,
		n
	]), Np(e && (!t || i), r);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/positioner/SelectPositioner.mjs
J();
var Ip = { position: "fixed" }, Lp = /*#__PURE__*/ Bt(function(e, t) {
	let { anchor: n, className: r, render: i, positionMethod: a, side: o, align: s, sideOffset: c, alignOffset: l, collisionBoundary: u = "clipping-ancestors", collisionPadding: d, arrowPadding: f, sticky: p, disableAnchorTracking: m, alignItemWithTrigger: h = !0, collisionAvoidance: g = Rc, style: _, ...v } = e, y = Td(), b = Ed(), x = y.useState("open"), S = y.useState("mounted"), C = y.useState("modal"), w = y.useState("value"), T = y.useState("openMethod"), E = y.useState("positionerElement"), D = y.useState("triggerElement"), O = y.useState("isItemEqualToValue"), k = y.useState("transitionStatus"), A = G(null), j = G(null), [M, N] = U(h), P = S && M && T !== "touch";
	!S && M !== h && N(h), ut(y.context.alignItemWithTriggerActiveRef, () => P), Fp((P || C) && x, T === "touch", E, D);
	let F = pp({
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
	}), I = P ? "none" : F.side, ee = P ? Ip : F.positionerStyles, L = {
		open: x,
		side: I,
		align: F.align,
		anchorHidden: F.anchorHidden
	};
	X(() => {
		y.set("popupSide", F.side);
	}, [y, F.side]);
	let te = Sp(e, L, {
		styles: ee,
		transitionStatus: k,
		props: v,
		refs: [t, y.useStateSetter("positionerElement")],
		hidden: !S,
		inert: !x
	}), R = G(0), z = Z((e) => {
		if (y.context.valuesRef.current.length === 0) return;
		let t = R.current;
		R.current = e.size;
		let n = $(go);
		if (t !== 0 && !y.state.multiple && w !== null && Wd(y.context.valuesRef.current, w, O) === -1) {
			let e = y.context.initialValueRef.current, t = e != null && Wd(y.context.valuesRef.current, e, O) !== -1 ? e : null;
			y.context.setValue(t, n), t === null && (y.set("selectedIndex", null), y.context.selectedItemTextRef.current = null);
		}
		if (t !== 0 && y.state.multiple && Array.isArray(w)) {
			let e = w.filter((e) => Wd(y.context.valuesRef.current, e, O) !== -1);
			e.length !== w.length && (y.context.setValue(e, n), e.length === 0 && (y.set("selectedIndex", null), y.context.selectedItemTextRef.current = null));
		}
		if (x && P) {
			y.update({
				scrollUpArrowVisible: !1,
				scrollDownArrowVisible: !1
			});
			let e = { height: "" };
			yp(E, e), yp(y.context.popupRef.current, e);
		}
	}), B = K(() => ({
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
	return /*#__PURE__*/ Y(Wf, {
		elementsRef: y.context.listRef,
		labelsRef: y.context.labelsRef,
		onMapChange: z,
		children: /*#__PURE__*/ Y(gp.Provider, {
			value: B,
			children: [S && C && /*#__PURE__*/ Y(vp, {
				inert: Vf(!x),
				cutout: D
			}), te]
		})
	});
}), Rp = "base-ui-disable-scrollbar", zp = {
	className: Rp,
	getElement(e) {
		return /*#__PURE__*/ Y("style", {
			nonce: e,
			href: Rp,
			precedence: "base-ui:low",
			children: `.${Rp}{scrollbar-width:none}.${Rp}::-webkit-scrollbar{display:none}`
		});
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toolbar/root/ToolbarRootContext.mjs
J();
var Bp = /*#__PURE__*/ Be(void 0);
function Vp(e) {
	let t = dt(Bp);
	if (t === void 0 && !e) throw Error(Zr(69));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/composite.mjs
var Hp = "ArrowUp", Up = "ArrowDown", Wp = "ArrowLeft", Gp = "ArrowRight", Kp = /* @__PURE__ */ new Set([
	Hp,
	Up,
	Wp,
	Gp,
	"Home",
	"End"
]), qp = [
	"Shift",
	"Control",
	"Alt",
	"Meta"
];
function Jp(e) {
	return ki(e) && e.tagName === "INPUT";
}
function Yp(e) {
	return !!(Jp(e) && e.selectionStart != null || ki(e) && e.tagName === "TEXTAREA");
}
function Xp(e, t, n, r) {
	if (!e || !t || !t.scrollTo) return;
	let i = e.scrollLeft, a = e.scrollTop, o = e.clientWidth < e.scrollWidth, s = e.clientHeight < e.scrollHeight;
	if (o && r !== "vertical") {
		let r = Zp(e, t, "left"), a = Qp(e), o = Qp(t);
		n === "ltr" && (r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight ? i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight : r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft && (i = r - o.scrollMarginLeft - a.scrollPaddingLeft)), n === "rtl" && (r - o.scrollMarginLeft < e.scrollLeft + a.scrollPaddingLeft ? i = r - o.scrollMarginLeft - a.scrollPaddingLeft : r + t.offsetWidth + o.scrollMarginRight > e.scrollLeft + e.clientWidth - a.scrollPaddingRight && (i = r + t.offsetWidth + o.scrollMarginRight - e.clientWidth + a.scrollPaddingRight));
	}
	if (s && r !== "horizontal") {
		let n = Zp(e, t, "top"), r = Qp(e), i = Qp(t);
		n - i.scrollMarginTop < e.scrollTop + r.scrollPaddingTop ? a = n - i.scrollMarginTop - r.scrollPaddingTop : n + t.offsetHeight + i.scrollMarginBottom > e.scrollTop + e.clientHeight - r.scrollPaddingBottom && (a = n + t.offsetHeight + i.scrollMarginBottom - e.clientHeight + r.scrollPaddingBottom);
	}
	e.scrollTo({
		left: i,
		top: a,
		behavior: "auto"
	});
}
function Zp(e, t, n) {
	let r = n === "left" ? "offsetLeft" : "offsetTop", i = 0;
	for (; t.offsetParent && (i += t[r], t.offsetParent !== e);) t = t.offsetParent;
	return i;
}
function Qp(e) {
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
var $p = /*#__PURE__*/ Be(void 0), em = { disableStyleElements: !1 };
function tm() {
	return dt($p) ?? em;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/positioner/SelectPositionerCssVars.mjs
var nm = "--transform-origin";
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/popup/SelectPopup.mjs
J();
var rm = {
	...Qa,
	...za
}, im = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, ...o } = e, s = Td(), c = s.useState("multiple"), l = s.useState("readOnly"), u = s.useState("highlightItemOnHover"), d = Ed(), { side: f, align: p, alignItemWithTriggerActive: m, isPositioned: h, setControlledAlignItemWithTrigger: g } = _p(), _ = Vp(!0) != null, v = $f(), { nonce: y, disableStyleElements: b } = tm(), x = s.useState("id"), S = s.useState("open"), C = s.useState("openMethod"), w = s.useState("mounted"), T = s.useState("popupProps"), E = s.useState("transitionStatus"), D = s.useState("triggerElement"), O = s.useState("positionerElement"), k = s.useState("listElement"), A = G(!1), j = G(!1), M = G({}), N = na(), P = Z((e) => {
		if (!O || !s.context.popupRef.current || !j.current) return;
		let t = O.style.top === "0px", n = O.style.bottom === "0px";
		if (A.current || !m || !t && !n) {
			s.context.handleScrollArrowVisibility(e);
			return;
		}
		let r = sm(O), i = cm(O.getBoundingClientRect().height, "y", r), a = Yi(O), o = Ti(O), c = o.getComputedStyle(O), l = parseFloat(c.marginTop), u = parseFloat(c.marginBottom), d = am(o.getComputedStyle(s.context.popupRef.current)), f = Math.min(a.documentElement.clientHeight - l - u, d), p = e.scrollTop, h = om(e), g = null, _ = (e) => {
			O.style.height = `${e}px`;
		}, v = t ? h - p : p, y = Math.min(i + v, f);
		if (v <= 1) {
			let n = ff(v, 0, f - i);
			n > 0 && _(i + n), e.scrollTop = t ? h : 0, f - (i + n) <= 1 && (A.current = !0), s.context.handleScrollArrowVisibility(e);
			return;
		}
		f - y > 1 ? g = t ? 1e400 : 0 : n && p < h && (g = p - (v - (i + v - f)));
		let b = Math.ceil(y);
		if (b !== 0 && _(b), g != null) {
			let t = ff(g, 0, om(e));
			Math.abs(e.scrollTop - t) > 1 && (e.scrollTop = t);
		}
		b >= f - 1 && (A.current = !0), s.context.handleScrollArrowVisibility(e);
	});
	ut(s.context.scrollHandlerRef, () => P, [P]), bl({
		open: S,
		ref: s.context.popupRef,
		onComplete() {
			S && s.context.onOpenChangeComplete(!0);
		}
	});
	let F = {
		open: S,
		transitionStatus: E,
		side: f,
		align: p
	};
	X(() => {
		O && s.context.popupRef.current && !Object.keys(M.current).length && (M.current = {
			top: O.style.top || "0",
			left: O.style.left || "0",
			right: O.style.right,
			height: O.style.height,
			bottom: O.style.bottom,
			minHeight: O.style.minHeight,
			maxHeight: O.style.maxHeight,
			marginTop: O.style.marginTop,
			marginBottom: O.style.marginBottom
		});
	}, [s, O]), X(() => {
		S || m || (j.current = !1, A.current = !1, yp(O, M.current));
	}, [
		S,
		m,
		O
	]), X(() => {
		let e = s.context.popupRef.current;
		if (!S || !D || !O || !e || m && !h || s.state.transitionStatus === "ending") return;
		if (j.current = !0, e.style.removeProperty(nm), !m) {
			N.request(() => s.context.handleScrollArrowVisibility(k || e));
			return;
		}
		let t = dm(e);
		try {
			let t = s.context.selectedItemTextRef.current;
			t?.isConnected || (t = !s.select("hasSelectedValue") && s.context.firstItemTextRef.current?.isConnected ? s.context.firstItemTextRef.current : null);
			let n = s.context.valueRef.current, r = Ti(O), i = r.getComputedStyle(O), a = r.getComputedStyle(e), o = Yi(D), c = sm(D), l = lm(D.getBoundingClientRect(), c), d = lm(O.getBoundingClientRect(), c), f = l.height, p = k || e, m = p.scrollHeight, h = parseFloat(a.borderBottomWidth), _ = parseFloat(i.marginTop) || 10, y = parseFloat(i.marginBottom) || 10, b = parseFloat(i.minHeight) || 100, x = am(a), S = o.documentElement.clientHeight - _ - y, C = o.documentElement.clientWidth, w = S - l.bottom + f, T, E = v === "rtl" ? l.right - d.width : l.left, j = 0;
			if (t && n) {
				let e = lm(n.getBoundingClientRect(), c);
				T = lm(t.getBoundingClientRect(), c), E = d.left + (v === "rtl" ? e.right - T.right : e.left - T.left);
				let r = e.top - l.top + e.height / 2;
				j = T.top - d.top + T.height / 2 - r;
			}
			let N = w + j + y + h, P = Math.min(S, N), F = S - _ - y, I = N - P, ee = C - 5;
			O.style.left = `${ff(E, 5, ee - d.width)}px`, O.style.height = `${P}px`, O.style.maxHeight = "none", O.style.marginTop = `${_}px`, O.style.marginBottom = `${y}px`, e.style.height = "100%";
			let L = om(p), te = I >= L - 1;
			te && (P = Math.min(S, d.height) - (I - L));
			let R = l.top < 20 || l.bottom > S - 20 || Math.ceil(P) + 1 < Math.min(m, b), z = (r.visualViewport?.scale ?? 1) !== 1 && _a;
			if (R || z) {
				yp(O, M.current), g(!1);
				return;
			}
			let B = Math.max(b, P);
			if (te) {
				let e = Math.max(0, S - N);
				O.style.top = d.height >= F ? "0" : `${e}px`, O.style.height = `${P}px`, p.scrollTop = om(p);
			} else O.style.bottom = "0", p.scrollTop = I;
			if (T) {
				let t = d.top, n = d.height, r = T.top + T.height / 2, i = ff(n > 0 ? (r - t) / n * 100 : 50, 0, 100);
				e.style.setProperty(nm, `50% ${i}%`);
			}
			(B === S || P >= x) && (A.current = !0), s.context.handleScrollArrowVisibility(p), u && s.state.selectedIndex === null && s.state.activeIndex === null && s.context.listRef.current[0] != null && s.set("activeIndex", 0);
		} finally {
			t();
		}
	}, [
		s,
		S,
		O,
		D,
		m,
		g,
		N,
		k,
		u,
		v,
		h
	]), W(() => {
		if (!m || !O || !S) return;
		let e = Ti(O);
		function t(e) {
			s.context.setOpen(!1, $(Lo, e));
		}
		return Xi(e, "resize", t);
	}, [
		s,
		m,
		O,
		S
	]);
	let I = {
		...k ? { role: "presentation" } : {
			role: "listbox",
			"aria-multiselectable": c || void 0,
			"aria-readonly": l || void 0,
			id: `${x}-list`
		},
		onKeyDown(e) {
			_ && Kp.has(e.key) && e.stopPropagation();
		},
		onScroll(e) {
			k || P(e.currentTarget);
		},
		...m && { style: k ? { height: "100%" } : bp },
		className: !k && m ? zp.className : void 0
	}, ee = Ac("div", e, {
		ref: [t, s.context.popupRef],
		state: F,
		stateAttributesMapping: rm,
		props: [
			T,
			I,
			xp(E),
			o
		]
	});
	return /*#__PURE__*/ Y(_e, { children: [!b && zp.getElement(y), /*#__PURE__*/ Y(ol, {
		context: d,
		modal: !1,
		disabled: !w,
		openInteractionType: C,
		returnFocus: a,
		restoreFocus: !0,
		children: ee
	})] });
});
function am(e) {
	let t = e.maxHeight;
	return t.endsWith("px") && parseFloat(t) || 1e400;
}
function om(e) {
	return pf(e.scrollHeight, e.clientHeight);
}
function sm(e) {
	return nd.getScale(e);
}
function cm(e, t, n) {
	return e / n[t];
}
function lm(e, t) {
	return ms({
		x: cm(e.x, "x", t),
		y: cm(e.y, "y", t),
		width: cm(e.width, "x", t),
		height: cm(e.height, "y", t)
	});
}
var um = [
	["transform", "none"],
	["scale", "1"],
	["translate", "0 0"]
];
function dm(e) {
	let { style: t } = e, n = {};
	for (let [e, r] of um) n[e] = t.getPropertyValue(e), t.setProperty(e, r, "important");
	return () => {
		for (let [e] of um) {
			let r = n[e];
			r ? t.setProperty(e, r) : t.removeProperty(e);
		}
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/list/SelectList.mjs
J();
var fm = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Td(), s = o.useState("multiple"), c = o.useState("readOnly"), { alignItemWithTriggerActive: l } = _p(), u = o.useState("hasScrollArrows"), d = o.useState("openMethod"), f = {
		id: `${o.useState("id")}-list`,
		role: "listbox",
		"aria-multiselectable": s || void 0,
		"aria-readonly": c || void 0,
		onScroll(e) {
			o.context.scrollHandlerRef.current?.(e.currentTarget);
		},
		...l && { style: bp },
		className: u && d !== "touch" ? zp.className : void 0
	};
	return Ac("div", e, {
		ref: [t, o.useStateSetter("listElement")],
		props: [f, a]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/list/useCompositeListItem.mjs
J();
function pm(e = {}) {
	let { guess: t, label: n, metadata: r, textRef: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, nextIndexRef: l } = Uf(), u = G(-1), [d, f] = U(a == null && t ? () => {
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
var mm = /*#__PURE__*/ Be(void 0);
function hm() {
	let e = dt(mm);
	if (!e) throw Error(Zr(57));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/item/SelectItem.mjs
J();
var gm = /*#__PURE__*/ Gt(/*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, value: a = null, label: o, disabled: s = !1, nativeButton: c = !1, ...l } = e, u = G(null), d = pm({
		guess: !0,
		label: o,
		textRef: u
	}), f = Td(), { props: p, multiple: m, disabled: h, readOnly: g, isItemEqualToValue: _ } = f.useState("itemRoot"), v = h || s, y = f.useState("isActive", d.index), b = f.useState("open"), x = f.useState("isSelected", a), S = f.useState("isSelectedByFocus", d.index), C = d.index, w = G(null);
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
		m && Array.isArray(e) ? (n = qd(C, a, f.context.valuesRef.current, e, _, t), r = n === C, C === t && !r && (f.context.selectedItemTextRef.current = null)) : (r = e !== void 0 && Vd(a, e, _), r && (n = C)), f.set("selectedIndex", n), r && u.current && (f.context.selectedItemTextRef.current = u.current);
	}, [
		C,
		m,
		_,
		f,
		a
	]);
	let T = G("mouse"), E = G(!1), { getButtonProps: D, buttonRef: O } = jf({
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
			let n = Array.isArray(t) ? t : [], r = x ? Jd(n, a, _) : [...n, a];
			f.context.setValue(r, $(xo, e));
		} else f.context.setValue(a, $(xo, e)), f.context.setOpen(!1, $(xo, e));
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
			let t = T.current !== "touch", n = e.nativeEvent.pointerType, r = t && Sa(e.nativeEvent) && (n !== void 0 || y), i = t && !r && !E.current;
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
	}, N = Ac("div", e, {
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
	return /*#__PURE__*/ Y(mm.Provider, {
		value: P,
		children: N
	});
}));
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/select/item-text/SelectItemText.mjs
J();
var _m = /*#__PURE__*/ Gt(/*#__PURE__*/ Bt(function(e, t) {
	let { index: n, textRef: r, selectedByFocus: i } = hm(), a = Td(), { render: o, className: s, style: c, ...l } = e;
	return Ac("div", e, {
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
J(), It();
var vm = (e) => {
	let { options: t } = e;
	return /* @__PURE__ */ Y(_e, { children: t.map((e) => /* @__PURE__ */ Y(gm, {
		className: "ha-vacuum-scheduler-ui-select-item",
		label: e.label,
		value: e.value,
		children: /* @__PURE__ */ Y(_m, { children: e.label })
	}, e.value)) });
}, ym = (e) => {
	let { className: t, disabled: n = !1, label: r, onChange: i, options: a, value: o } = e;
	return /* @__PURE__ */ Y(hf, {
		disabled: n,
		items: a,
		value: o,
		onValueChange: q((e) => {
			e !== null && i(e);
		}, [i]),
		children: /* @__PURE__ */ Y("div", {
			className: ["ha-vacuum-scheduler-ui-select-field", t].filter(Boolean).join(" "),
			children: [/* @__PURE__ */ Y(Sf, {
				className: "ha-vacuum-scheduler-ui-select-label",
				children: r
			}), /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-ui-select",
				children: [/* @__PURE__ */ Y(Lf, {
					className: "ha-vacuum-scheduler-ui-select-trigger",
					children: [/* @__PURE__ */ Y(zf, {}), /* @__PURE__ */ Y(Bf, {
						className: "ha-vacuum-scheduler-ui-select-icon",
						children: /* @__PURE__ */ Y("span", {
							"aria-hidden": "true",
							className: "ha-vacuum-scheduler-ui-select-chevron"
						})
					})]
				}), /* @__PURE__ */ Y(Lp, {
					align: "start",
					alignItemWithTrigger: !1,
					className: "ha-vacuum-scheduler-ui-select-positioner",
					sideOffset: 4,
					children: /* @__PURE__ */ Y(im, {
						className: "ha-vacuum-scheduler-ui-select-menu",
						children: /* @__PURE__ */ Y(fm, {
							className: "ha-vacuum-scheduler-ui-select-list",
							children: /* @__PURE__ */ Y(vm, { options: a })
						})
					})
				})]
			})]
		})
	});
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/labelable-provider/useAriaLabelledBy.mjs
J();
function bm(e, t, n, r = !0, i, a) {
	let [o, s] = U(), c = Fd(i ? `${i}-label` : void 0), l = !!a?.trim(), u = e ?? (l ? void 0 : t) ?? o;
	return X(() => {
		let i = e || t || l || !r ? void 0 : xm(n.current, c);
		o !== i && s(i);
	}), u;
}
function xm(e, t) {
	let n = Sm(e);
	if (n) return !n.id && t && (n.id = t), n.id || void 0;
}
function Sm(e) {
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
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/field/control/FieldControl.mjs
J();
var Cm = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, id: i, name: a, value: o, disabled: s = !1, onValueChange: c, defaultValue: l, autoFocus: u = !1, style: d, ...f } = e, { state: p, name: m, disabled: h, setTouched: g, setDirty: _, validityData: v, setFilled: y, validationMode: b, validation: x } = Nd(), { clearErrors: S, elementRef: C, submitCountRef: w } = sf(), T = h || s, E = m ?? a, D = {
		...p,
		disabled: T
	}, { labelId: O } = Ld(), k = Rd({ id: i }), A = o !== void 0, j = o == null ? void 0 : String(o), M = Z(() => x.inputRef.current?.value);
	Pd(x.inputRef, k, j, M, !T, a), X(() => {
		let e = j ?? x.inputRef.current?.value;
		e !== void 0 && y(e !== "");
	}, [
		j,
		l,
		x.inputRef,
		y
	]), cf(j, () => {
		j !== void 0 && (S(E), _(j !== (v.initialValue ?? "")), x.change(j));
	});
	let N = G(null), P = Cf(T, N), F = aa();
	return Ac("input", e, {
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
					let t = e.currentTarget.value, n = $(go, e.nativeEvent);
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
		stateAttributesMapping: jd
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/input/Input.mjs
J();
var wm = /*#__PURE__*/ Bt(function(e, t) {
	return /*#__PURE__*/ Y(Cm, {
		ref: t,
		...e
	});
});
J(), It();
var Tm = (e) => {
	let { className: t, disabled: n = !1, onChange: r, placeholder: i, value: a } = e;
	return /* @__PURE__ */ Y(wm, {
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
It();
var Em = (e) => {
	let t = {
		...e,
		type: oe
	};
	return (t.title === void 0 || typeof t.title == "string" && t.title.trim().length === 0) && delete t.title, (t.selected_scheduler_id === void 0 || typeof t.selected_scheduler_id == "string" && t.selected_scheduler_id.trim().length === 0) && delete t.selected_scheduler_id, t;
}, Dm = ({ config: e, hass: t, onConfigChanged: n }) => {
	let r = Gn(), i = K(() => ce(e), [e]), [a, o] = U([]), s = t?.connection;
	W(() => pr({ connection: s }, o), [s]);
	let c = K(() => {
		let e = [{
			label: r("Auto-select"),
			value: ""
		}];
		return e.push(...a.map((e) => ({
			label: e.vacuum_entity ? `${e.scheduler_name ?? e.scheduler_id} (${e.vacuum_entity})` : e.scheduler_name ?? e.scheduler_id,
			value: e.scheduler_id
		}))), i.selected_scheduler_id && !a.some((e) => e.scheduler_id === i.selected_scheduler_id) && e.push({
			label: i.selected_scheduler_id,
			value: i.selected_scheduler_id
		}), e;
	}, [
		i.selected_scheduler_id,
		a,
		r
	]), l = q((t) => {
		n(Em({
			...e,
			...t,
			type: oe
		}));
	}, [e, n]), u = q((e) => {
		l({ title: e.length > 0 ? e : void 0 });
	}, [l]), d = q((e) => {
		l({ selected_scheduler_id: e.length > 0 ? e : void 0 });
	}, [l]);
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-card-editor",
		children: [/* @__PURE__ */ Y("label", {
			className: "ha-vacuum-scheduler-card-editor-field",
			children: [/* @__PURE__ */ Y("span", {
				className: "ha-vacuum-scheduler-ui-text-label",
				children: r("Title")
			}), /* @__PURE__ */ Y(Tm, {
				onChange: u,
				placeholder: r("Vacuum Scheduler"),
				value: i.title ?? ""
			})]
		}), /* @__PURE__ */ Y(ym, {
			className: "ha-vacuum-scheduler-card-editor-field",
			label: r("Integration"),
			onChange: d,
			options: c,
			value: i.selected_scheduler_id ?? ""
		})]
	});
}, Om = "vacuum-scheduler-card-editor", km = class extends HTMLElement {
	config = { type: oe };
	container;
	root;
	hassValue;
	set hass(e) {
		this.hassValue = e, this.render();
	}
	get hass() {
		return this.hassValue;
	}
	connectedCallback() {
		f(this, qn, "vacuum-scheduler-card"), this.container || (this.container = document.createElement("div"), this.appendChild(this.container), this.root = Kn(this.container)), this.render();
	}
	disconnectedCallback() {
		this.root?.unmount(), this.container?.remove(), this.root = void 0, this.container = void 0;
	}
	setConfig(e) {
		this.config = Em({
			...e,
			type: oe
		}), this.render();
	}
	handleConfigChanged = (e) => {
		this.config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			bubbles: !0,
			composed: !0,
			detail: { config: e }
		})), this.render();
	};
	render() {
		this.root && this.root.render(/* @__PURE__ */ Y(Rn.Provider, {
			value: zn(this.hassValue),
			children: /* @__PURE__ */ Y(Dm, {
				config: this.config,
				hass: this.hassValue,
				onConfigChanged: this.handleConfigChanged
			})
		}));
	}
};
// src/cleaning-plan.ts
function Am(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	return [...t.flatMap((e) => {
		let t = n.get(e);
		return t ? (n.delete(e), [t]) : [];
	}), ...e.filter((e) => n.has(e.id))];
}
function jm(e, t) {
	return t === "mop" ? {
		room_id: e.id,
		kind: t,
		water_volume: e.water_volume
	} : {
		room_id: e.id,
		kind: t,
		iterations: e.repeats,
		suction_level: e.suction_level
	};
}
function Mm(e, t) {
	let n = new Map(e.rooms.map((e) => [e.id, e])), r = [], i = /* @__PURE__ */ new Set();
	for (let e of t) {
		let t = n.get(e);
		if (!t) throw Error(`Unknown room_id: ${e}`);
		i.has(e) || (i.add(e), r.push(t));
	}
	let a = [], o = [];
	for (let t of r) {
		let n = t.cleaning_mode === "vacuum" || t.cleaning_mode === "vacuum_mop" || t.cleaning_mode === "mop_after_vacuum", r = t.cleaning_mode === "mop" || t.cleaning_mode === "vacuum_mop" || t.cleaning_mode === "mop_after_vacuum";
		n && a.push(jm(t, "vacuum"));
		let i = r ? Array.from({ length: t.mop_passes }, () => jm(t, "mop")) : [];
		e.mop_after_vacuum_strategy === "after_all" && (t.cleaning_mode === "vacuum_mop" || t.cleaning_mode === "mop_after_vacuum") ? o.push(...i) : a.push(...i);
	}
	return [...a, ...o];
}
// src/sections/QuickClean.tsx
It();
var Nm = [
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
], Pm = ({ state: e, rooms: t, dueRooms: n, selected: r, mode: i, busy: a, onSelect: o, onMode: s, onFavorite: c, onEdit: l }) => {
	let u = Gn(), { actions: d } = Er(), [f, p] = U(!1), m = e.favorites ?? [], h = t.filter((e) => r.includes(e.id)).map((e) => e.id), g = Mm(i === "default" ? e : {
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
					}, e.id);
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
			/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("h3", { children: u("How to clean?") }), /* @__PURE__ */ Y("fieldset", {
				className: "quick-modes",
				"aria-label": u("Cleaning mode"),
				children: Nm.map(([e, t, n]) => /* @__PURE__ */ Y("button", {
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
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/root/TooltipRootContext.mjs
J();
var Fm = /*#__PURE__*/ Be(void 0);
function Im(e) {
	let t = dt(Fm);
	if (t === void 0 && !e) throw Error(Zr(72));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/store/TooltipStore.mjs
J();
var Lm = {
	...Gl,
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
}, Rm = class extends Si {
	constructor(e, t, n) {
		let r = new Il();
		super(zm(e, r, t, n), Bm(r), Lm);
	}
	setOpen = (e, t) => {
		Al(this, e, t, { extraState: { openChangeReason: t.reason } });
	};
	cancelPendingOpen(e) {
		this.state.floatingRootContext.dispatchOpenChange(!1, $(_o, e));
	}
};
function zm(e, t, n, r = !1) {
	return {
		...zl(t, n, r),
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
function Bm(e) {
	return {
		popupRef: /*#__PURE__*/ ge(),
		onOpenChange: void 0,
		onOpenChangeComplete: void 0,
		triggerElements: e
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/root/TooltipRoot.mjs
J();
var Vm = ci(function(e) {
	let { disabled: t = !1, defaultOpen: n = !1, open: r, disableHoverablePopup: i = !1, trackCursorAxis: a = "none", actionsRef: o, onOpenChange: s, onOpenChangeComplete: c, handle: l, triggerId: u, defaultTriggerId: d = null, children: f } = e, p = wl((e, t) => new Rm({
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
	}), Ml(p, { closeOnActiveTriggerUnmount: !0 });
	let { forceUnmount: y, transitionStatus: b } = Nl(h, p), x = p.useState("isInstantPhase"), S = p.useState("instantType"), C = p.useState("lastOpenChangeReason"), w = G(null);
	X(() => {
		m && t && p.setOpen(!1, $(Fo));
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
	]), ut(o, () => ({
		unmount: y,
		close: () => p.setOpen(!1, $(Io))
	}), [y, p]);
	let T = h || _ || !t && a !== "none";
	return /*#__PURE__*/ Y(Fm.Provider, {
		value: p,
		children: [
			l && /*#__PURE__*/ Y(Tl, {
				handle: l,
				store: p
			}),
			T && /*#__PURE__*/ Y(Hm, {
				store: p,
				disabled: t,
				trackCursorAxis: a
			}),
			typeof f == "function" ? f({ payload: v }) : f
		]
	});
});
function Hm({ store: e, disabled: t, trackCursorAxis: n }) {
	let r = e.useState("floatingRootContext"), i = pl(r, {
		enabled: !t,
		referencePress: () => e.select("closeOnClick")
	}), a = ul(r, {
		enabled: !t && n !== "none",
		axis: n === "none" ? void 0 : n
	}), o = K(() => _c(a.reference, i.reference), [a.reference, i.reference]);
	return Pl(e, {
		activeTriggerProps: o,
		inactiveTriggerProps: o,
		popupProps: i.floating ?? xi
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/provider/TooltipProviderContext.mjs
J();
var Um = /*#__PURE__*/ Be(void 0);
function Wm() {
	return dt(Um);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/trigger/TooltipTrigger.mjs
J();
var Gm = "data-base-ui-tooltip-trigger";
function Km(e) {
	let t = Oa(e);
	return Oi(t) ? t : null;
}
var qm = li(function(e, t) {
	let { render: n, className: r, style: i, handle: a, payload: o, disabled: s, delay: c, closeOnClick: l = !0, closeDelay: u, id: d, ...f } = e, p = Im(!0), m = Kl(a) ?? p;
	if (!m) throw Error(Zr(82));
	let h = Fd(d), g = m.useState("isTriggerActive", h), _ = m.useState("isOpenedByTrigger", h), v = m.useState("floatingRootContext"), y = G(null), b = u ?? 0, { registerTrigger: x, isMountedByThisTrigger: S } = jl(h, y, m, {
		payload: o,
		closeOnClick: l,
		closeDelay: b
	}), C = Wm(), { activeIdRef: w, delayRef: T, isInstantPhase: E, hasProvider: D } = Bo(v, { open: _ }), O = eu(v);
	m.useSyncedValue("isInstantPhase", E);
	let k = m.useState("disabled"), A = s ?? k, j = Jr(A), M = m.useState("trackCursorAxis"), N = m.useState("disableHoverablePopup"), P = G(!1), F = aa(), I = G(void 0);
	function ee() {
		return D && w.current != null ? 0 : c ?? C ?? 600;
	}
	function L(e) {
		let t = y.current;
		if (!t || !e) return !1;
		let n = Da(e, `[${Gm}]`);
		return n !== null && n !== t && Q(t, n);
	}
	function te(e) {
		let t = L(e);
		return P.current = t, t && (O.openChangeTimeout.clear(), O.restTimeout.clear(), O.restTimeoutPending = !1, F.clear()), t;
	}
	let R = ru(v, {
		enabled: !A,
		mouseOnly: !0,
		move: !1,
		handleClose: !N && M !== "both" ? yu() : null,
		restMs: ee,
		delay() {
			return u == null && D ? { close: uo(T.current, "close") } : { close: b };
		},
		triggerElementRef: y,
		isActiveTrigger: g,
		isClosing: () => m.select("transitionStatus") === "ending",
		shouldOpen() {
			return !P.current;
		}
	}), z = Yl(v, { enabled: !A }).reference, B = (e) => {
		let t = P.current, n = Km(e), r = te(n), i = y.current, a = i && n && Q(i, n);
		if (r && m.select("open") && m.select("lastOpenChangeReason") === "trigger-hover") m.setOpen(!1, $(vo, e));
		else if (t && !r && a && !j.current && !m.select("open") && i && wa(I.current)) {
			let t = () => {
				P.current || j.current || m.select("open") || m.setOpen(!0, $(vo, e, i));
			}, n = ee();
			n === 0 ? (F.clear(), t()) : F.start(n, t);
		}
	}, ne = m.useState("appliedTriggerProps", S || M !== "none");
	return Ac("button", e, {
		state: { open: _ },
		ref: [
			t,
			x,
			y
		],
		props: [
			R,
			z,
			ne,
			{
				onMouseOver(e) {
					B(e.nativeEvent);
				},
				onFocus(e) {
					L(Km(e.nativeEvent)) && e.preventBaseUIHandler();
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
				[eo]: A ? "" : void 0,
				[Gm]: A ? void 0 : ""
			},
			f
		],
		stateAttributesMapping: Xa
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/portal/TooltipPortalContext.mjs
J();
var Jm = /*#__PURE__*/ Be(void 0);
function Ym() {
	let e = dt(Jm);
	if (e === void 0) throw Error(Zr(70));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/utils/FloatingPortalLite.mjs
J();
var Xm = /*#__PURE__*/ Bt(function(e, t) {
	let { children: n, container: r, className: i, render: a, style: o, ...s } = e, { node: c, subtree: l } = Wc({
		container: r,
		ref: t,
		componentProps: e,
		elementProps: s
	});
	return !l && !c ? null : /*#__PURE__*/ Y(_e, { children: [l, c && /*#__PURE__*/ Kt(n, c)] });
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/portal/TooltipPortal.mjs
J();
var Zm = /*#__PURE__*/ Bt(function(e, t) {
	let { keepMounted: n = !1, ...r } = e;
	return Im().useState("mounted") || n ? /*#__PURE__*/ Y(Jm.Provider, {
		value: n,
		children: /*#__PURE__*/ Y(Xm, {
			ref: t,
			...r
		})
	}) : null;
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/positioner/TooltipPositionerContext.mjs
J();
var Qm = /*#__PURE__*/ Be(void 0);
function $m() {
	let e = dt(Qm);
	if (e === void 0) throw Error(Zr(71));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/positioner/TooltipPositioner.mjs
J();
var eh = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a = "absolute", side: o = "top", align: s = "center", sideOffset: c = 0, alignOffset: l = 0, collisionBoundary: u = "clipping-ancestors", collisionPadding: d = 5, arrowPadding: f = 5, sticky: p = !1, disableAnchorTracking: m = !1, collisionAvoidance: h = zc, style: g, ..._ } = e, v = Im(), y = Ym(), b = v.useState("open"), x = v.useState("mounted"), S = v.useState("trackCursorAxis"), C = v.useState("disableHoverablePopup"), w = v.useState("floatingRootContext"), T = v.useState("instantType"), E = v.useState("transitionStatus"), D = pp({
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
	}), O = Sp(e, K(() => ({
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
	return /*#__PURE__*/ Y(Qm.Provider, {
		value: D,
		children: O
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/tooltip/popup/TooltipPopup.mjs
J();
var th = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Im(), { side: s, align: c } = $m(), l = o.useState("open"), u = o.useState("instantType"), d = o.useState("transitionStatus"), f = o.useState("popupProps"), p = o.useState("floatingRootContext"), m = o.useState("disabled"), h = o.useState("closeDelay");
	bl({
		open: l,
		ref: o.context.popupRef,
		onComplete() {
			l && o.context.onOpenChangeComplete?.(!0);
		}
	}), tu(p, {
		enabled: !m,
		closeDelay: h
	});
	let g = o.useStateSetter("popupElement");
	return Ac("div", e, {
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
			Sl,
			f,
			xp(d),
			a
		],
		stateAttributesMapping: $a
	});
});
// src/components/Tooltip.tsx
J();
var nh = Be(null), rh = ({ children: e, content: t }) => /* @__PURE__ */ Y(Vm, { children: [/* @__PURE__ */ Y(qm, { render: e }), /* @__PURE__ */ Y(Zm, {
	container: dt(nh),
	children: /* @__PURE__ */ Y(eh, {
		className: "ha-vacuum-scheduler-ui-tooltip-positioner",
		sideOffset: 6,
		children: /* @__PURE__ */ Y(th, {
			className: "ha-vacuum-scheduler-ui-tooltip",
			children: t
		})
	})
})] }), ih = ({ onOpenSettings: e, onOpenStatus: t, subtitle: n, title: r }) => {
	let i = Gn();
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
function ah({ store: e, parentContext: t, isDrawer: n }) {
	let r = e.useState("open"), i = e.useState("mounted"), a = e.useState("disablePointerDismissal"), o = e.useState("modal"), s = e.useState("popupElement"), c = e.useState("floatingRootContext"), [l, u] = U(0), [d, f] = U(0), p = l === 0, m = pl(c, {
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
			let n = Oa(t);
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
	return Np(r && o === !0, s), e.useContextCallback("onNestedDialogOpen", (t, n) => {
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
	]), Pl(e, {
		activeTriggerProps: m.reference,
		inactiveTriggerProps: m.trigger,
		popupProps: m.floating,
		nestedOpenDialogCount: l,
		nestedOpenDrawerCount: d
	}), null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/root/DialogRootContext.mjs
J();
var oh = /*#__PURE__*/ Be(void 0);
function sh(e) {
	let t = dt(oh);
	if (!e && t === void 0) throw Error(Zr(27));
	return t;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/store/DialogStore.mjs
J();
var ch = {
	...Gl,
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
}, lh = class extends Si {
	constructor(e, t, n) {
		let r = new Il(), i = uh(e, r, t, n);
		super(i, dh(r), ch);
	}
	setOpen = (e, t) => {
		t.preventUnmountOnClose = () => {
			this.set("preventUnmountingOnClose", !0);
		}, !e && t.trigger == null && this.state.activeTriggerId != null && (t.trigger = this.state.activeTriggerElement ?? void 0), this.context.onOpenChange?.(e, t), t.isCanceled || (this.state.floatingRootContext.dispatchOpenChange(e, t), this.update(Ol(this.state, e, t.trigger)));
	};
};
function uh(e, t, n, r = !1) {
	return {
		...zl(t, n, r),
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
function dh(e) {
	return {
		popupRef: /*#__PURE__*/ ge(),
		backdropRef: /*#__PURE__*/ ge(),
		internalBackdropRef: /*#__PURE__*/ ge(),
		outsidePressEnabledRef: { current: !0 },
		triggerElements: e,
		onOpenChange: void 0,
		onOpenChangeComplete: void 0
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.mjs
J();
function fh(e, t) {
	let { children: n, open: r, defaultOpen: i = !1, onOpenChange: a, onOpenChangeComplete: o, disablePointerDismissal: s = !1, modal: c = !0, actionsRef: l, handle: u, triggerId: d, defaultTriggerId: f = null } = t, p = e === "drawer", m = e === "alert-dialog", h = m ? !0 : c, g = m || s, _ = m ? "alertdialog" : "dialog", v = sh(!0), y = {
		modal: h,
		disablePointerDismissal: g,
		nested: v != null,
		role: _
	}, b = wl((e, t) => new lh({
		open: i,
		openProp: r,
		activeTriggerId: f,
		triggerIdProp: d,
		...y
	}, e, t), !0);
	b.useControlledProp("openProp", r), b.useControlledProp("triggerIdProp", d), b.useSyncedValues(y), b.useContextCallback("onOpenChange", a), b.useContextCallback("onOpenChangeComplete", o);
	let x = b.useState("open"), S = b.useState("mounted"), C = b.useState("payload");
	Fl(b, x), Ml(b);
	let { forceUnmount: w } = Nl(x, b);
	ut(l, () => ({
		unmount: w,
		close: () => b.setOpen(!1, $(Io))
	}), [w, b]);
	let T = x || S || u != null;
	return /*#__PURE__*/ Y(oh.Provider, {
		value: b,
		children: [
			u && /*#__PURE__*/ Y(Tl, {
				handle: u,
				store: b
			}),
			T && /*#__PURE__*/ Y(ah, {
				store: b,
				parentContext: v?.context,
				isDrawer: p
			}),
			typeof n == "function" ? n({ payload: C }) : n
		]
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/alert-dialog/root/AlertDialogRoot.mjs
function ph(e) {
	return fh("alert-dialog", e);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/backdrop/DialogBackdrop.mjs
J();
var mh = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, forceRender: a = !1, ...o } = e, s = sh(), c = s.useState("open"), l = s.useState("nested"), u = s.useState("mounted");
	return Ac("div", e, {
		state: {
			open: c,
			transitionStatus: s.useState("transitionStatus")
		},
		ref: [s.context.backdropRef, t],
		stateAttributesMapping: $a,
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
var hh = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, disabled: a = !1, nativeButton: o = !0, ...s } = e, c = sh(), l = c.useState("open"), { getButtonProps: u, buttonRef: d } = jf({
		disabled: a,
		native: o
	}), f = { disabled: a };
	function p(e) {
		l && c.setOpen(!1, $(So, e.nativeEvent));
	}
	return Ac("button", e, {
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
var gh = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = sh(), c = Fd(a);
	return s.useSyncedValueWithCleanup("descriptionElementId", c), Ac("p", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/portal/DialogPortalContext.mjs
J();
var _h = /*#__PURE__*/ Be(void 0);
function vh() {
	let e = dt(_h);
	if (e === void 0) throw Error(Zr(26));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/popup/DialogPopupCssVars.mjs
var yh = "--nested-dialogs", bh = "data-nested-dialog-open", xh = {
	...Qa,
	...za,
	nestedDialogOpen(e) {
		return e ? { [bh]: "" } : null;
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/popup/DialogPopup.mjs
J();
var Sh = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, finalFocus: a, initialFocus: o, ...s } = e, c = sh(), l = c.useState("descriptionElementId"), u = c.useState("disablePointerDismissal"), d = c.useState("floatingRootContext"), f = c.useState("popupProps"), p = c.useState("modal"), m = c.useState("mounted"), h = c.useState("nested"), g = c.useState("nestedOpenDialogCount"), _ = c.useState("open"), v = c.useState("openMethod"), y = c.useState("titleElementId"), b = c.useState("transitionStatus"), x = c.useState("role"), S = d.useState("floatingId");
	vh(), bl({
		open: _,
		ref: c.context.popupRef,
		onComplete() {
			_ && c.context.onOpenChangeComplete?.(!0);
		}
	});
	let C = o === void 0 ? Cl(c.context.popupRef) : o, w = g > 0, T = c.useStateSetter("popupElement"), E = Ac("div", e, {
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
				...Sl,
				hidden: !m,
				onKeyDown(e) {
					Kp.has(e.key) && e.stopPropagation();
				},
				style: { [yh]: g }
			},
			s
		],
		ref: [
			t,
			c.context.popupRef,
			T
		],
		stateAttributesMapping: xh
	});
	return /*#__PURE__*/ Y(ol, {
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
var Ch = /*#__PURE__*/ Bt(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = sh(), a = i.useState("mounted"), o = i.useState("modal"), s = i.useState("open");
	return a || n ? /*#__PURE__*/ Y(_h.Provider, {
		value: n,
		children: /*#__PURE__*/ Y(Gc, {
			ref: t,
			...r,
			children: [a && o === !0 && /*#__PURE__*/ Y(vp, {
				ref: i.context.internalBackdropRef,
				inert: Vf(!s)
			}), e.children]
		})
	}) : null;
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/title/DialogTitle.mjs
J();
var wh = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, id: a, ...o } = e, s = sh(), c = Fd(a);
	return s.useSyncedValueWithCleanup("titleElementId", c), Ac("h2", e, {
		ref: t,
		props: [{ id: c }, o]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/dialog/viewport/DialogViewport.mjs
J();
var Th = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, s = vh(), c = sh(), l = c.useState("open"), u = c.useState("nested"), d = c.useState("transitionStatus"), f = c.useState("nestedOpenDialogCount"), p = c.useState("mounted"), m = c.useStateSetter("viewportElement");
	return Ac("div", e, {
		enabled: s || p,
		state: {
			open: l,
			nested: u,
			transitionStatus: d,
			nestedDialogOpen: f > 0
		},
		ref: [t, m],
		stateAttributesMapping: xh,
		props: [{
			role: "presentation",
			hidden: !p,
			style: { pointerEvents: l ? void 0 : "none" },
			children: a
		}, o]
	});
}), Eh = ({ busy: e = !1, cancelLabel: t, confirmLabel: n, container: r, description: i, onConfirm: a, onOpenChange: o, open: s, title: c }) => /* @__PURE__ */ Y(ph, {
	open: s,
	onOpenChange: (t) => {
		e || o(t);
	},
	children: /* @__PURE__ */ Y(Ch, {
		container: r,
		children: [/* @__PURE__ */ Y(mh, { className: "ha-vacuum-scheduler-confirmation-backdrop" }), /* @__PURE__ */ Y(Th, {
			className: "ha-vacuum-scheduler-confirmation-viewport",
			children: /* @__PURE__ */ Y(Sh, {
				className: "ha-vacuum-scheduler-confirmation-dialog",
				children: [
					/* @__PURE__ */ Y("ha-icon", { icon: "mdi:alert-outline" }),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-confirmation-copy",
						children: [/* @__PURE__ */ Y(wh, {
							className: "ha-vacuum-scheduler-confirmation-title",
							children: c
						}), /* @__PURE__ */ Y(gh, {
							className: "ha-vacuum-scheduler-confirmation-description",
							children: i
						})]
					}),
					/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-confirmation-actions",
						children: [/* @__PURE__ */ Y(hh, {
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
}), Dh = ({ active: e, message: t, onDismiss: n, onResume: r, onSendHome: i, title: a }) => {
	let o = Gn();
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
}, Oh = ({ actions: e, onBack: t, subtitle: n, title: r }) => /* @__PURE__ */ Y("div", {
	className: "ha-vacuum-scheduler-view-head",
	children: [
		/* @__PURE__ */ Y("button", {
			"aria-label": Gn()("Back"),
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
// node_modules/.pnpm/@dnd-kit+utilities@3.2.2_@preact+compat@18.3.2_preact@11.3.0_/node_modules/@dnd-kit/utilities/dist/utilities.esm.js
J();
function kh() {
	var e = [...arguments];
	return K(() => (t) => {
		e.forEach((e) => e(t));
	}, e);
}
var Ah = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function jh(e) {
	let t = Object.prototype.toString.call(e);
	return t === "[object Window]" || t === "[object global]";
}
function Mh(e) {
	return "nodeType" in e;
}
function Nh(e) {
	return e ? jh(e) ? e : Mh(e) ? e.ownerDocument?.defaultView ?? window : window : window;
}
function Ph(e) {
	let { Document: t } = Nh(e);
	return e instanceof t;
}
function Fh(e) {
	return !jh(e) && e instanceof Nh(e).HTMLElement;
}
function Ih(e) {
	return e instanceof Nh(e).SVGElement;
}
function Lh(e) {
	return e ? jh(e) ? e.document : Mh(e) ? Ph(e) ? e : Fh(e) || Ih(e) ? e.ownerDocument : document : document : document;
}
var Rh = Ah ? lt : W;
function zh(e) {
	let t = G(e);
	return Rh(() => {
		t.current = e;
	}), q(function() {
		var e = [...arguments];
		return t.current == null ? void 0 : t.current(...e);
	}, []);
}
function Bh() {
	let e = G(null);
	return [q((t, n) => {
		e.current = setInterval(t, n);
	}, []), q(() => {
		e.current !== null && (clearInterval(e.current), e.current = null);
	}, [])];
}
function Vh(e, t) {
	t === void 0 && (t = [e]);
	let n = G(e);
	return Rh(() => {
		n.current !== e && (n.current = e);
	}, t), n;
}
function Hh(e, t) {
	let n = G();
	return K(() => {
		let t = e(n.current);
		return n.current = t, t;
	}, [...t]);
}
function Uh(e) {
	let t = zh(e), n = G(null);
	return [n, q((e) => {
		e !== n.current && t?.(e, n.current), n.current = e;
	}, [])];
}
function Wh(e) {
	let t = G();
	return W(() => {
		t.current = e;
	}, [e]), t.current;
}
var Gh = {};
function Kh(e, t) {
	return K(() => {
		if (t) return t;
		let n = Gh[e] == null ? 0 : Gh[e] + 1;
		return Gh[e] = n, e + "-" + n;
	}, [e, t]);
}
function qh(e) {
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
var Jh = /*#__PURE__*/ qh(1), Yh = /*#__PURE__*/ qh(-1);
function Xh(e) {
	return "clientX" in e && "clientY" in e;
}
function Zh(e) {
	if (!e) return !1;
	let { KeyboardEvent: t } = Nh(e.target);
	return t && e instanceof t;
}
function Qh(e) {
	if (!e) return !1;
	let { TouchEvent: t } = Nh(e.target);
	return t && e instanceof t;
}
function $h(e) {
	if (Qh(e)) {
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
	return Xh(e) ? {
		x: e.clientX,
		y: e.clientY
	} : null;
}
var eg = /*#__PURE__*/ Object.freeze({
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
		if (e) return [eg.Translate.toString(e), eg.Scale.toString(e)].join(" ");
	} },
	Transition: { toString(e) {
		let { property: t, duration: n, easing: r } = e;
		return t + " " + n + "ms " + r;
	} }
}), tg = "a,frame,iframe,input:not([type=hidden]):not(:disabled),select:not(:disabled),textarea:not(:disabled),button:not(:disabled),*[tabindex]";
function ng(e) {
	return e.matches(tg) ? e : e.querySelector(tg);
}
// node_modules/.pnpm/@dnd-kit+accessibility@3.1.1_@preact+compat@18.3.2_preact@11.3.0_/node_modules/@dnd-kit/accessibility/dist/accessibility.esm.js
J();
var rg = { display: "none" };
function ig(e) {
	let { id: t, value: n } = e;
	return Fn.createElement("div", {
		id: t,
		style: rg
	}, n);
}
function ag(e) {
	let { id: t, announcement: n, ariaLiveType: r = "assertive" } = e;
	return Fn.createElement("div", {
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
function og() {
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
var sg = /*#__PURE__*/ Be(null);
function cg(e) {
	let t = dt(sg);
	W(() => {
		if (!t) throw Error("useDndMonitor must be used within a children of <DndContext>");
		return t(e);
	}, [e, t]);
}
function lg() {
	let [e] = U(() => /* @__PURE__ */ new Set()), t = q((t) => (e.add(t), () => e.delete(t)), [e]);
	return [q((t) => {
		let { type: n, event: r } = t;
		e.forEach((e) => e[n]?.call(e, r));
	}, [e]), t];
}
var ug = { draggable: "\n    To pick up a draggable item, press the space bar.\n    While dragging, use the arrow keys to move the item.\n    Press space again to drop the item in its new position, or press escape to cancel.\n  " }, dg = {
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
function fg(e) {
	let { announcements: t = dg, container: n, hiddenTextDescribedById: r, screenReaderInstructions: i = ug } = e, { announce: a, announcement: o } = og(), s = Kh("DndLiveRegion"), [c, l] = U(!1);
	if (W(() => {
		l(!0);
	}, []), cg(K(() => ({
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
	let u = Fn.createElement(Fn.Fragment, null, Fn.createElement(ig, {
		id: r,
		value: i.draggable
	}), Fn.createElement(ag, {
		id: s,
		announcement: o
	}));
	return n ? Kt(u, n) : u;
}
var pg;
(function(e) {
	e.DragStart = "dragStart", e.DragMove = "dragMove", e.DragEnd = "dragEnd", e.DragCancel = "dragCancel", e.DragOver = "dragOver", e.RegisterDroppable = "registerDroppable", e.SetDroppableDisabled = "setDroppableDisabled", e.UnregisterDroppable = "unregisterDroppable";
})(pg ||= {});
function mg() {}
function hg(e, t) {
	return K(() => ({
		sensor: e,
		options: t ?? {}
	}), [e, t]);
}
function gg() {
	var e = [...arguments];
	return K(() => [...e].filter((e) => e != null), [...e]);
}
var _g = /*#__PURE__*/ Object.freeze({
	x: 0,
	y: 0
});
function vg(e, t) {
	return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function yg(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return n - r;
}
function bg(e, t) {
	let { data: { value: n } } = e, { data: { value: r } } = t;
	return r - n;
}
function xg(e) {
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
function Sg(e, t) {
	if (!e || e.length === 0) return null;
	let [n] = e;
	return t ? n[t] : n;
}
function Cg(e, t, n) {
	return t === void 0 && (t = e.left), n === void 0 && (n = e.top), {
		x: t + e.width * .5,
		y: n + e.height * .5
	};
}
var wg = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = Cg(t, t.left, t.top), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = vg(Cg(r), i);
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return a.sort(yg);
}, Tg = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = xg(t), a = [];
	for (let e of r) {
		let { id: t } = e, r = n.get(t);
		if (r) {
			let n = xg(r), o = i.reduce((e, t, r) => e + vg(n[r], t), 0), s = Number((o / 4).toFixed(4));
			a.push({
				id: t,
				data: {
					droppableContainer: e,
					value: s
				}
			});
		}
	}
	return a.sort(yg);
};
function Eg(e, t) {
	let n = Math.max(t.top, e.top), r = Math.max(t.left, e.left), i = Math.min(t.left + t.width, e.left + e.width), a = Math.min(t.top + t.height, e.top + e.height), o = i - r, s = a - n;
	if (r < i && n < a) {
		let n = t.width * t.height, r = e.width * e.height, i = o * s, a = i / (n + r - i);
		return Number(a.toFixed(4));
	}
	return 0;
}
var Dg = (e) => {
	let { collisionRect: t, droppableRects: n, droppableContainers: r } = e, i = [];
	for (let e of r) {
		let { id: r } = e, a = n.get(r);
		if (a) {
			let n = Eg(a, t);
			n > 0 && i.push({
				id: r,
				data: {
					droppableContainer: e,
					value: n
				}
			});
		}
	}
	return i.sort(bg);
};
function Og(e, t, n) {
	return {
		...e,
		scaleX: t && n ? t.width / n.width : 1,
		scaleY: t && n ? t.height / n.height : 1
	};
}
function kg(e, t) {
	return e && t ? {
		x: e.left - t.left,
		y: e.top - t.top
	} : _g;
}
function Ag(e) {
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
var jg = /*#__PURE__*/ Ag(1);
function Mg(e) {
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
function Ng(e, t, n) {
	let r = Mg(t);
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
var Pg = { ignoreTransform: !1 };
function Fg(e, t) {
	t === void 0 && (t = Pg);
	let n = e.getBoundingClientRect();
	if (t.ignoreTransform) {
		let { transform: t, transformOrigin: r } = Nh(e).getComputedStyle(e);
		t && (n = Ng(n, t, r));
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
function Ig(e) {
	return Fg(e, { ignoreTransform: !0 });
}
function Lg(e) {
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
function Rg(e, t) {
	return t === void 0 && (t = Nh(e).getComputedStyle(e)), t.position === "fixed";
}
function zg(e, t) {
	t === void 0 && (t = Nh(e).getComputedStyle(e));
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
function Bg(e, t) {
	let n = [];
	function r(i) {
		if (t != null && n.length >= t || !i) return n;
		if (Ph(i) && i.scrollingElement != null && !n.includes(i.scrollingElement)) return n.push(i.scrollingElement), n;
		if (!Fh(i) || Ih(i) || n.includes(i)) return n;
		let a = Nh(e).getComputedStyle(i);
		return i !== e && zg(i, a) && n.push(i), Rg(i, a) ? n : r(i.parentNode);
	}
	return e ? r(e) : n;
}
function Vg(e) {
	let [t] = Bg(e, 1);
	return t ?? null;
}
function Hg(e) {
	return !Ah || !e ? null : jh(e) ? e : Mh(e) ? Ph(e) || e === Lh(e).scrollingElement ? window : Fh(e) ? e : null : null;
}
function Ug(e) {
	return jh(e) ? e.scrollX : e.scrollLeft;
}
function Wg(e) {
	return jh(e) ? e.scrollY : e.scrollTop;
}
function Gg(e) {
	return {
		x: Ug(e),
		y: Wg(e)
	};
}
var Kg;
(function(e) {
	e[e.Forward = 1] = "Forward", e[e.Backward = -1] = "Backward";
})(Kg ||= {});
function qg(e) {
	return !Ah || !e ? !1 : e === document.scrollingElement;
}
function Jg(e) {
	let t = {
		x: 0,
		y: 0
	}, n = qg(e) ? {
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
var Yg = {
	x: .2,
	y: .2
};
function Xg(e, t, n, r, i) {
	let { top: a, left: o, right: s, bottom: c } = n;
	r === void 0 && (r = 10), i === void 0 && (i = Yg);
	let { isTop: l, isBottom: u, isLeft: d, isRight: f } = Jg(e), p = {
		x: 0,
		y: 0
	}, m = {
		x: 0,
		y: 0
	}, h = {
		height: t.height * i.y,
		width: t.width * i.x
	};
	return !l && a <= t.top + h.height ? (p.y = Kg.Backward, m.y = r * Math.abs((t.top + h.height - a) / h.height)) : !u && c >= t.bottom - h.height && (p.y = Kg.Forward, m.y = r * Math.abs((t.bottom - h.height - c) / h.height)), !f && s >= t.right - h.width ? (p.x = Kg.Forward, m.x = r * Math.abs((t.right - h.width - s) / h.width)) : !d && o <= t.left + h.width && (p.x = Kg.Backward, m.x = r * Math.abs((t.left + h.width - o) / h.width)), {
		direction: p,
		speed: m
	};
}
function Zg(e) {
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
function Qg(e) {
	return e.reduce((e, t) => Jh(e, Gg(t)), _g);
}
function $g(e) {
	return e.reduce((e, t) => e + Ug(t), 0);
}
function e_(e) {
	return e.reduce((e, t) => e + Wg(t), 0);
}
function t_(e, t) {
	if (t === void 0 && (t = Fg), !e) return;
	let { top: n, left: r, bottom: i, right: a } = t(e);
	Vg(e) && (i <= 0 || a <= 0 || n >= window.innerHeight || r >= window.innerWidth) && e.scrollIntoView({
		block: "center",
		inline: "center"
	});
}
var n_ = [[
	"x",
	["left", "right"],
	$g
], [
	"y",
	["top", "bottom"],
	e_
]], r_ = class {
	constructor(e, t) {
		this.rect = void 0, this.width = void 0, this.height = void 0, this.top = void 0, this.bottom = void 0, this.right = void 0, this.left = void 0;
		let n = Bg(t), r = Qg(n);
		this.rect = { ...e }, this.width = e.width, this.height = e.height;
		for (let [e, t, i] of n_) for (let a of t) Object.defineProperty(this, a, {
			get: () => {
				let t = i(n), o = r[e] - t;
				return this.rect[a] + o;
			},
			enumerable: !0
		});
		Object.defineProperty(this, "rect", { enumerable: !1 });
	}
}, i_ = class {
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
function a_(e) {
	let { EventTarget: t } = Nh(e);
	return e instanceof t ? e : Lh(e);
}
function o_(e, t) {
	let n = Math.abs(e.x), r = Math.abs(e.y);
	return typeof t == "number" ? Math.sqrt(n ** 2 + r ** 2) > t : "x" in t && "y" in t ? n > t.x && r > t.y : "x" in t ? n > t.x : "y" in t && r > t.y;
}
var s_;
(function(e) {
	e.Click = "click", e.DragStart = "dragstart", e.Keydown = "keydown", e.ContextMenu = "contextmenu", e.Resize = "resize", e.SelectionChange = "selectionchange", e.VisibilityChange = "visibilitychange";
})(s_ ||= {});
function c_(e) {
	e.preventDefault();
}
function l_(e) {
	e.stopPropagation();
}
var u_;
(function(e) {
	e.Space = "Space", e.Down = "ArrowDown", e.Right = "ArrowRight", e.Left = "ArrowLeft", e.Up = "ArrowUp", e.Esc = "Escape", e.Enter = "Enter", e.Tab = "Tab";
})(u_ ||= {});
var d_ = {
	start: [u_.Space, u_.Enter],
	cancel: [u_.Esc],
	end: [
		u_.Space,
		u_.Enter,
		u_.Tab
	]
}, f_ = (e, t) => {
	let { currentCoordinates: n } = t;
	switch (e.code) {
		case u_.Right: return {
			...n,
			x: n.x + 25
		};
		case u_.Left: return {
			...n,
			x: n.x - 25
		};
		case u_.Down: return {
			...n,
			y: n.y + 25
		};
		case u_.Up: return {
			...n,
			y: n.y - 25
		};
	}
}, p_ = class {
	constructor(e) {
		this.props = void 0, this.autoScrollEnabled = !1, this.referenceCoordinates = void 0, this.listeners = void 0, this.windowListeners = void 0, this.props = e;
		let { event: { target: t } } = e;
		this.props = e, this.listeners = new i_(Lh(t)), this.windowListeners = new i_(Nh(t)), this.handleKeyDown = this.handleKeyDown.bind(this), this.handleCancel = this.handleCancel.bind(this), this.attach();
	}
	attach() {
		this.handleStart(), this.windowListeners.add(s_.Resize, this.handleCancel), this.windowListeners.add(s_.VisibilityChange, this.handleCancel), setTimeout(() => this.listeners.add(s_.Keydown, this.handleKeyDown));
	}
	handleStart() {
		let { activeNode: e, onStart: t } = this.props, n = e.node.current;
		n && t_(n), t(_g);
	}
	handleKeyDown(e) {
		if (Zh(e)) {
			let { active: t, context: n, options: r } = this.props, { keyboardCodes: i = d_, coordinateGetter: a = f_, scrollBehavior: o = "smooth" } = r, { code: s } = e;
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
			} : _g;
			this.referenceCoordinates ||= l;
			let u = a(e, {
				active: t,
				context: n.current,
				currentCoordinates: l
			});
			if (u) {
				let t = Yh(u, l), r = {
					x: 0,
					y: 0
				}, { scrollableAncestors: i } = n.current;
				for (let n of i) {
					let i = e.code, { isTop: a, isRight: s, isLeft: c, isBottom: l, maxScroll: d, minScroll: f } = Jg(n), p = Zg(n), m = {
						x: Math.min(i === u_.Right ? p.right - p.width / 2 : p.right, Math.max(i === u_.Right ? p.left : p.left + p.width / 2, u.x)),
						y: Math.min(i === u_.Down ? p.bottom - p.height / 2 : p.bottom, Math.max(i === u_.Down ? p.top : p.top + p.height / 2, u.y))
					}, h = i === u_.Right && !s || i === u_.Left && !c, g = i === u_.Down && !l || i === u_.Up && !a;
					if (h && m.x !== u.x) {
						let e = n.scrollLeft + t.x, a = i === u_.Right && e <= d.x || i === u_.Left && e >= f.x;
						if (a && !t.y) {
							n.scrollTo({
								left: e,
								behavior: o
							});
							return;
						}
						r.x = a ? n.scrollLeft - e : i === u_.Right ? n.scrollLeft - d.x : n.scrollLeft - f.x, r.x && n.scrollBy({
							left: -r.x,
							behavior: o
						});
						break;
					}
					if (g && m.y !== u.y) {
						let e = n.scrollTop + t.y, a = i === u_.Down && e <= d.y || i === u_.Up && e >= f.y;
						if (a && !t.x) {
							n.scrollTo({
								top: e,
								behavior: o
							});
							return;
						}
						r.y = a ? n.scrollTop - e : i === u_.Down ? n.scrollTop - d.y : n.scrollTop - f.y, r.y && n.scrollBy({
							top: -r.y,
							behavior: o
						});
						break;
					}
				}
				this.handleMove(e, Jh(Yh(u, this.referenceCoordinates), r));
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
p_.activators = [{
	eventName: "onKeyDown",
	handler: (e, t, n) => {
		let { keyboardCodes: r = d_, onActivation: i } = t, { active: a } = n, { code: o } = e.nativeEvent;
		if (r.start.includes(o)) {
			let t = a.activatorNode.current;
			return t && e.target !== t ? !1 : (e.preventDefault(), i?.({ event: e.nativeEvent }), !0);
		}
		return !1;
	}
}];
function m_(e) {
	return !!(e && "distance" in e);
}
function h_(e) {
	return !!(e && "delay" in e);
}
var g_ = class {
	constructor(e, t, n) {
		n === void 0 && (n = a_(e.event.target)), this.props = void 0, this.events = void 0, this.autoScrollEnabled = !0, this.document = void 0, this.activated = !1, this.initialCoordinates = void 0, this.timeoutId = null, this.listeners = void 0, this.documentListeners = void 0, this.windowListeners = void 0, this.props = e, this.events = t;
		let { event: r } = e, { target: i } = r;
		this.props = e, this.events = t, this.document = Lh(i), this.documentListeners = new i_(this.document), this.listeners = new i_(n), this.windowListeners = new i_(Nh(i)), this.initialCoordinates = $h(r) ?? _g, this.handleStart = this.handleStart.bind(this), this.handleMove = this.handleMove.bind(this), this.handleEnd = this.handleEnd.bind(this), this.handleCancel = this.handleCancel.bind(this), this.handleKeydown = this.handleKeydown.bind(this), this.removeTextSelection = this.removeTextSelection.bind(this), this.attach();
	}
	attach() {
		let { events: e, props: { options: { activationConstraint: t, bypassActivationConstraint: n } } } = this;
		if (this.listeners.add(e.move.name, this.handleMove, { passive: !1 }), this.listeners.add(e.end.name, this.handleEnd), e.cancel && this.listeners.add(e.cancel.name, this.handleCancel), this.windowListeners.add(s_.Resize, this.handleCancel), this.windowListeners.add(s_.DragStart, c_), this.windowListeners.add(s_.VisibilityChange, this.handleCancel), this.windowListeners.add(s_.ContextMenu, c_), this.documentListeners.add(s_.Keydown, this.handleKeydown), t) {
			if (n != null && n({
				event: this.props.event,
				activeNode: this.props.activeNode,
				options: this.props.options
			})) return this.handleStart();
			if (h_(t)) {
				this.timeoutId = setTimeout(this.handleStart, t.delay), this.handlePending(t);
				return;
			}
			if (m_(t)) {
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
		e && (this.activated = !0, this.documentListeners.add(s_.Click, l_, { capture: !0 }), this.removeTextSelection(), this.documentListeners.add(s_.SelectionChange, this.removeTextSelection), t(e));
	}
	handleMove(e) {
		let { activated: t, initialCoordinates: n, props: r } = this, { onMove: i, options: { activationConstraint: a } } = r;
		if (!n) return;
		let o = $h(e) ?? _g, s = Yh(n, o);
		if (!t && a) {
			if (m_(a)) {
				if (a.tolerance != null && o_(s, a.tolerance)) return this.handleCancel();
				if (o_(s, a.distance)) return this.handleStart();
			}
			if (h_(a) && o_(s, a.tolerance)) return this.handleCancel();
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
		e.code === u_.Esc && this.handleCancel();
	}
	removeTextSelection() {
		var e;
		(e = this.document.getSelection()) == null || e.removeAllRanges();
	}
}, __ = {
	cancel: { name: "pointercancel" },
	move: { name: "pointermove" },
	end: { name: "pointerup" }
}, v_ = class extends g_ {
	constructor(e) {
		let { event: t } = e, n = Lh(t.target);
		super(e, __, n);
	}
};
v_.activators = [{
	eventName: "onPointerDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return !n.isPrimary || n.button !== 0 ? !1 : (r?.({ event: n }), !0);
	}
}];
var y_ = {
	move: { name: "mousemove" },
	end: { name: "mouseup" }
}, b_;
(function(e) {
	e[e.RightClick = 2] = "RightClick";
})(b_ ||= {});
var x_ = class extends g_ {
	constructor(e) {
		super(e, y_, Lh(e.event.target));
	}
};
x_.activators = [{
	eventName: "onMouseDown",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t;
		return n.button !== b_.RightClick && (r?.({ event: n }), !0);
	}
}];
var S_ = {
	cancel: { name: "touchcancel" },
	move: { name: "touchmove" },
	end: { name: "touchend" }
}, C_ = class extends g_ {
	constructor(e) {
		super(e, S_);
	}
	static setup() {
		return window.addEventListener(S_.move.name, e, {
			capture: !1,
			passive: !1
		}), function() {
			window.removeEventListener(S_.move.name, e);
		};
		function e() {}
	}
};
C_.activators = [{
	eventName: "onTouchStart",
	handler: (e, t) => {
		let { nativeEvent: n } = e, { onActivation: r } = t, { touches: i } = n;
		return i.length > 1 ? !1 : (r?.({ event: n }), !0);
	}
}];
var w_;
(function(e) {
	e[e.Pointer = 0] = "Pointer", e[e.DraggableRect = 1] = "DraggableRect";
})(w_ ||= {});
var T_;
(function(e) {
	e[e.TreeOrder = 0] = "TreeOrder", e[e.ReversedTreeOrder = 1] = "ReversedTreeOrder";
})(T_ ||= {});
function E_(e) {
	let { acceleration: t, activator: n = w_.Pointer, canScroll: r, draggingRect: i, enabled: a, interval: o = 5, order: s = T_.TreeOrder, pointerCoordinates: c, scrollableAncestors: l, scrollableAncestorRects: u, delta: d, threshold: f } = e, p = O_({
		delta: d,
		disabled: !a
	}), [m, h] = Bh(), g = G({
		x: 0,
		y: 0
	}), _ = G({
		x: 0,
		y: 0
	}), v = K(() => {
		switch (n) {
			case w_.Pointer: return c ? {
				top: c.y,
				bottom: c.y,
				left: c.x,
				right: c.x
			} : null;
			case w_.DraggableRect: return i;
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
	}, []), x = K(() => s === T_.TreeOrder ? [...l].reverse() : l, [s, l]);
	W(() => {
		if (!a || !l.length || !v) h();
		else {
			for (let e of x) {
				if (r?.(e) === !1) continue;
				let n = l.indexOf(e), i = u[n];
				if (!i) continue;
				let { direction: a, speed: s } = Xg(e, i, v, t, f);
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
var D_ = {
	x: {
		[Kg.Backward]: !1,
		[Kg.Forward]: !1
	},
	y: {
		[Kg.Backward]: !1,
		[Kg.Forward]: !1
	}
};
function O_(e) {
	let { delta: t, disabled: n } = e, r = Wh(t);
	return Hh((e) => {
		if (n || !r || !e) return D_;
		let i = {
			x: Math.sign(t.x - r.x),
			y: Math.sign(t.y - r.y)
		};
		return {
			x: {
				[Kg.Backward]: e.x[Kg.Backward] || i.x === -1,
				[Kg.Forward]: e.x[Kg.Forward] || i.x === 1
			},
			y: {
				[Kg.Backward]: e.y[Kg.Backward] || i.y === -1,
				[Kg.Forward]: e.y[Kg.Forward] || i.y === 1
			}
		};
	}, [
		n,
		t,
		r
	]);
}
function k_(e, t) {
	let n = t == null ? void 0 : e.get(t), r = n ? n.node.current : null;
	return Hh((e) => t == null ? null : r ?? e ?? null, [r, t]);
}
function A_(e, t) {
	return K(() => e.reduce((e, n) => {
		let { sensor: r } = n, i = r.activators.map((e) => ({
			eventName: e.eventName,
			handler: t(e.handler, n)
		}));
		return [...e, ...i];
	}, []), [e, t]);
}
var j_;
(function(e) {
	e[e.Always = 0] = "Always", e[e.BeforeDragging = 1] = "BeforeDragging", e[e.WhileDragging = 2] = "WhileDragging";
})(j_ ||= {});
var M_;
(function(e) {
	e.Optimized = "optimized";
})(M_ ||= {});
var N_ = /*#__PURE__*/ new Map();
function P_(e, t) {
	let { dragging: n, dependencies: r, config: i } = t, [a, o] = U(null), { frequency: s, measure: c, strategy: l } = i, u = G(e), d = g(), f = Vh(d), p = q(function(e) {
		e === void 0 && (e = []), f.current || o((t) => t === null ? e : t.concat(e.filter((e) => !t.includes(e))));
	}, [f]), m = G(null), h = Hh((t) => {
		if (d && !n) return N_;
		if (!t || t === N_ || u.current !== e || a != null) {
			let t = /* @__PURE__ */ new Map();
			for (let n of e) {
				if (!n) continue;
				if (a && a.length > 0 && !a.includes(n.id) && n.rect.current) {
					t.set(n.id, n.rect.current);
					continue;
				}
				let e = n.node.current, r = e ? new r_(c(e), e) : null;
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
			case j_.Always: return !1;
			case j_.BeforeDragging: return n;
			default: return !n;
		}
	}
}
function F_(e, t) {
	return Hh((n) => e ? n || (typeof t == "function" ? t(e) : e) : null, [t, e]);
}
function I_(e, t) {
	return F_(e, t);
}
function L_(e) {
	let { callback: t, disabled: n } = e, r = zh(t), i = K(() => {
		if (n || typeof window > "u" || window.MutationObserver === void 0) return;
		let { MutationObserver: e } = window;
		return new e(r);
	}, [r, n]);
	return W(() => () => i?.disconnect(), [i]), i;
}
function R_(e) {
	let { callback: t, disabled: n } = e, r = zh(t), i = K(() => {
		if (n || typeof window > "u" || window.ResizeObserver === void 0) return;
		let { ResizeObserver: e } = window;
		return new e(r);
	}, [n]);
	return W(() => () => i?.disconnect(), [i]), i;
}
function z_(e) {
	return new r_(Fg(e), e);
}
function B_(e, t, n) {
	t === void 0 && (t = z_);
	let [r, i] = U(null);
	function a() {
		i((r) => {
			if (!e) return null;
			if (e.isConnected === !1) return r ?? n ?? null;
			let i = t(e);
			return JSON.stringify(r) === JSON.stringify(i) ? r : i;
		});
	}
	let o = L_({ callback(t) {
		if (e) for (let n of t) {
			let { type: t, target: r } = n;
			if (t === "childList" && r instanceof HTMLElement && r.contains(e)) {
				a();
				break;
			}
		}
	} }), s = R_({ callback: a });
	return Rh(() => {
		a(), e ? (s?.observe(e), o?.observe(document.body, {
			childList: !0,
			subtree: !0
		})) : (s?.disconnect(), o?.disconnect());
	}, [e]), r;
}
function V_(e) {
	return kg(e, F_(e));
}
var H_ = [];
function U_(e) {
	let t = G(e), n = Hh((n) => e ? n && n !== H_ && e && t.current && e.parentNode === t.current.parentNode ? n : Bg(e) : H_, [e]);
	return W(() => {
		t.current = e;
	}, [e]), n;
}
function W_(e) {
	let [t, n] = U(null), r = G(e), i = q((e) => {
		let t = Hg(e.target);
		t && n((e) => e ? (e.set(t, Gg(t)), new Map(e)) : null);
	}, []);
	return W(() => {
		let t = r.current;
		if (e !== t) {
			a(t);
			let o = e.map((e) => {
				let t = Hg(e);
				return t ? (t.addEventListener("scroll", i, { passive: !0 }), [t, Gg(t)]) : null;
			}).filter((e) => e != null);
			n(o.length ? new Map(o) : null), r.current = e;
		}
		return () => {
			a(e), a(t);
		};
		function a(e) {
			e.forEach((e) => {
				Hg(e)?.removeEventListener("scroll", i);
			});
		}
	}, [i, e]), K(() => e.length ? t ? Array.from(t.values()).reduce((e, t) => Jh(e, t), _g) : Qg(e) : _g, [e, t]);
}
function G_(e, t) {
	t === void 0 && (t = []);
	let n = G(null);
	return W(() => {
		n.current = null;
	}, t), W(() => {
		let t = e !== _g;
		t && !n.current && (n.current = e), !t && n.current && (n.current = null);
	}, [e]), n.current ? Yh(e, n.current) : _g;
}
function K_(e) {
	W(() => {
		if (!Ah) return;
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
function q_(e, t) {
	return K(() => e.reduce((e, n) => {
		let { eventName: r, handler: i } = n;
		return e[r] = (e) => {
			i(e, t);
		}, e;
	}, {}), [e, t]);
}
function J_(e) {
	return K(() => e ? Lg(e) : null, [e]);
}
var Y_ = [];
function X_(e, t) {
	t === void 0 && (t = Fg);
	let [n] = e, r = J_(n ? Nh(n) : null), [i, a] = U(Y_);
	function o() {
		a(() => e.length ? e.map((e) => qg(e) ? r : new r_(t(e), e)) : Y_);
	}
	let s = R_({ callback: o });
	return Rh(() => {
		s?.disconnect(), o(), e.forEach((e) => s?.observe(e));
	}, [e]), i;
}
function Z_(e) {
	if (!e) return null;
	if (e.children.length > 1) return e;
	let t = e.children[0];
	return Fh(t) ? t : e;
}
function Q_(e) {
	let { measure: t } = e, [n, r] = U(null), i = R_({ callback: q((e) => {
		for (let { target: n } of e) if (Fh(n)) {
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
	}, [t]) }), [a, o] = Uh(q((e) => {
		let n = Z_(e);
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
var $_ = [{
	sensor: v_,
	options: {}
}, {
	sensor: p_,
	options: {}
}], e1 = { current: {} }, t1 = {
	draggable: { measure: Ig },
	droppable: {
		measure: Ig,
		strategy: j_.WhileDragging,
		frequency: M_.Optimized
	},
	dragOverlay: { measure: Fg }
}, n1 = class extends Map {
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
}, r1 = {
	activatorEvent: null,
	active: null,
	activeNode: null,
	activeNodeRect: null,
	collisions: null,
	containerNodeRect: null,
	draggableNodes: /*#__PURE__*/ new Map(),
	droppableRects: /*#__PURE__*/ new Map(),
	droppableContainers: /*#__PURE__*/ new n1(),
	over: null,
	dragOverlay: {
		nodeRef: { current: null },
		rect: null,
		setRef: mg
	},
	scrollableAncestors: [],
	scrollableAncestorRects: [],
	measuringConfiguration: t1,
	measureDroppableContainers: mg,
	windowRect: null,
	measuringScheduled: !1
}, i1 = /*#__PURE__*/ Be({
	activatorEvent: null,
	activators: [],
	active: null,
	activeNodeRect: null,
	ariaDescribedById: { draggable: "" },
	dispatch: mg,
	draggableNodes: /*#__PURE__*/ new Map(),
	over: null,
	measureDroppableContainers: mg
}), a1 = /*#__PURE__*/ Be(r1);
function o1() {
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
		droppable: { containers: new n1() }
	};
}
function s1(e, t) {
	switch (t.type) {
		case pg.DragStart: return {
			...e,
			draggable: {
				...e.draggable,
				initialCoordinates: t.initialCoordinates,
				active: t.active
			}
		};
		case pg.DragMove: return e.draggable.active == null ? e : {
			...e,
			draggable: {
				...e.draggable,
				translate: {
					x: t.coordinates.x - e.draggable.initialCoordinates.x,
					y: t.coordinates.y - e.draggable.initialCoordinates.y
				}
			}
		};
		case pg.DragEnd:
		case pg.DragCancel: return {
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
		case pg.RegisterDroppable: {
			let { element: n } = t, { id: r } = n, i = new n1(e.droppable.containers);
			return i.set(r, n), {
				...e,
				droppable: {
					...e.droppable,
					containers: i
				}
			};
		}
		case pg.SetDroppableDisabled: {
			let { id: n, key: r, disabled: i } = t, a = e.droppable.containers.get(n);
			if (!a || r !== a.key) return e;
			let o = new n1(e.droppable.containers);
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
		case pg.UnregisterDroppable: {
			let { id: n, key: r } = t, i = e.droppable.containers.get(n);
			if (!i || r !== i.key) return e;
			let a = new n1(e.droppable.containers);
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
function c1(e) {
	let { disabled: t } = e, { active: n, activatorEvent: r, draggableNodes: i } = dt(i1), a = Wh(r), o = Wh(n?.id);
	return W(() => {
		if (!t && !r && a && o != null) {
			if (!Zh(a) || document.activeElement === a.target) return;
			let e = i.get(o);
			if (!e) return;
			let { activatorNode: t, node: n } = e;
			if (!t.current && !n.current) return;
			requestAnimationFrame(() => {
				for (let e of [t.current, n.current]) {
					if (!e) continue;
					let t = ng(e);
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
function l1(e, t) {
	let { transform: n, ...r } = t;
	return e != null && e.length ? e.reduce((e, t) => t({
		transform: e,
		...r
	}), n) : n;
}
function u1(e) {
	return K(() => ({
		draggable: {
			...t1.draggable,
			...e?.draggable
		},
		droppable: {
			...t1.droppable,
			...e?.droppable
		},
		dragOverlay: {
			...t1.dragOverlay,
			...e?.dragOverlay
		}
	}), [
		e?.draggable,
		e?.droppable,
		e?.dragOverlay
	]);
}
function d1(e) {
	let { activeNode: t, measure: n, initialRect: r, config: i = !0 } = e, a = G(!1), { x: o, y: s } = typeof i == "boolean" ? {
		x: i,
		y: i
	} : i;
	Rh(() => {
		if (!o && !s || !t) {
			a.current = !1;
			return;
		}
		if (a.current || !r) return;
		let e = t?.node.current;
		if (!e || e.isConnected === !1) return;
		let i = kg(n(e), r);
		if (o || (i.x = 0), s || (i.y = 0), a.current = !0, Math.abs(i.x) > 0 || Math.abs(i.y) > 0) {
			let t = Vg(e);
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
var f1 = /*#__PURE__*/ Be({
	..._g,
	scaleX: 1,
	scaleY: 1
}), p1;
(function(e) {
	e[e.Uninitialized = 0] = "Uninitialized", e[e.Initializing = 1] = "Initializing", e[e.Initialized = 2] = "Initialized";
})(p1 ||= {});
var m1 = /*#__PURE__*/ Gt(function(e) {
	let { id: t, accessibility: n, autoScroll: r = !0, children: i, sensors: a = $_, collisionDetection: o = Dg, measuring: s, modifiers: c, ...l } = e, [u, d] = ct(s1, void 0, o1), [f, p] = lg(), [m, h] = U(p1.Uninitialized), g = m === p1.Initialized, { draggable: { active: _, nodes: v, translate: y }, droppable: { containers: b } } = u, x = _ == null ? null : v.get(_), S = G({
		initial: null,
		translated: null
	}), C = K(() => _ == null ? null : {
		id: _,
		data: x?.data ?? e1,
		rect: S
	}, [_, x]), w = G(null), [T, E] = U(null), [D, O] = U(null), k = Vh(l, Object.values(l)), A = Kh("DndDescribedBy", t), j = K(() => b.getEnabled(), [b]), M = u1(s), { droppableRects: N, measureDroppableContainers: P, measuringScheduled: F } = P_(j, {
		dragging: g,
		dependencies: [y.x, y.y],
		config: M.droppable
	}), I = k_(v, _), ee = K(() => D ? $h(D) : null, [D]), L = De(), te = I_(I, M.draggable.measure);
	d1({
		activeNode: _ == null ? null : v.get(_),
		config: L.layoutShiftCompensation,
		initialRect: te,
		measure: M.draggable.measure
	});
	let R = B_(I, M.draggable.measure, te), z = B_(I ? I.parentElement : null), B = G({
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
	}), ne = b.getNodeFor(B.current.over?.id), re = Q_({ measure: M.dragOverlay.measure }), V = re.nodeRef.current ?? I, ie = g ? re.rect ?? R : null, ae = !!(re.nodeRef.current && re.rect), oe = V_(ae ? null : R), se = J_(V ? Nh(V) : null), ce = U_(g ? ne ?? I : null), le = X_(ce), ue = l1(c, {
		transform: {
			x: y.x - oe.x,
			y: y.y - oe.y,
			scaleX: 1,
			scaleY: 1
		},
		activatorEvent: D,
		active: C,
		activeNodeRect: R,
		containerNodeRect: z,
		draggingNodeRect: ie,
		over: B.current.over,
		overlayNodeRect: re.rect,
		scrollableAncestors: ce,
		scrollableAncestorRects: le,
		windowRect: se
	}), de = ee ? Jh(ee, y) : null, fe = W_(ce), pe = G_(fe), me = G_(fe, [R]), he = Jh(ue, pe), ge = ie ? jg(ie, ue) : null, _e = C && ge ? o({
		active: C,
		collisionRect: ge,
		droppableRects: N,
		droppableContainers: j,
		pointerCoordinates: de
	}) : null, ve = Sg(_e, "id"), [ye, be] = U(null), xe = Og(ae ? ue : Jh(ue, me), ye?.rect ?? null, R), Se = G(null), Ce = q((e, t) => {
		let { sensor: n, options: r } = t;
		if (w.current == null) return;
		let i = v.get(w.current);
		if (!i) return;
		let a = e.nativeEvent, o = new n({
			active: w.current,
			activeNode: i,
			event: a,
			options: r,
			context: B,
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
				ln(() => {
					r?.(i), h(p1.Initializing), d({
						type: pg.DragStart,
						initialCoordinates: e,
						active: t
					}), f({
						type: "onDragStart",
						event: i
					}), E(Se.current), O(a);
				});
			},
			onMove(e) {
				d({
					type: pg.DragMove,
					coordinates: e
				});
			},
			onEnd: s(pg.DragEnd),
			onCancel: s(pg.DragCancel)
		});
		Se.current = o;
		function s(e) {
			return async function() {
				let { active: t, collisions: n, over: r, scrollAdjustedTranslate: i } = B.current, o = null;
				if (t && i) {
					let { cancelDrop: s } = k.current;
					o = {
						activatorEvent: a,
						active: t,
						collisions: n,
						delta: i,
						over: r
					}, e === pg.DragEnd && typeof s == "function" && await Promise.resolve(s(o)) && (e = pg.DragCancel);
				}
				w.current = null, ln(() => {
					d({ type: e }), h(p1.Uninitialized), be(null), E(null), O(null), Se.current = null;
					let t = e === pg.DragEnd ? "onDragEnd" : "onDragCancel";
					o && ((0, k.current[t])?.(o), f({
						type: t,
						event: o
					}));
				});
			};
		}
	}, [v]), we = A_(a, q((e, t) => (n, r) => {
		let i = n.nativeEvent, a = v.get(r);
		if (w.current !== null || !a || i.dndKit || i.defaultPrevented) return;
		let o = { active: a };
		e(n, t.options, o) === !0 && (i.dndKit = { capturedBy: t.sensor }, w.current = r, Ce(n, t));
	}, [v, Ce]));
	K_(a), Rh(() => {
		R && m === p1.Initializing && h(p1.Initialized);
	}, [R, m]), W(() => {
		let { onDragMove: e } = k.current, { active: t, activatorEvent: n, collisions: r, over: i } = B.current;
		if (!t || !n) return;
		let a = {
			active: t,
			activatorEvent: n,
			collisions: r,
			delta: {
				x: he.x,
				y: he.y
			},
			over: i
		};
		ln(() => {
			e?.(a), f({
				type: "onDragMove",
				event: a
			});
		});
	}, [he.x, he.y]), W(() => {
		let { active: e, activatorEvent: t, collisions: n, droppableContainers: r, scrollAdjustedTranslate: i } = B.current;
		if (!e || w.current == null || !t || !i) return;
		let { onDragOver: a } = k.current, o = r.get(ve), s = o && o.rect.current ? {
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
		ln(() => {
			be(s), a?.(c), f({
				type: "onDragOver",
				event: c
			});
		});
	}, [ve]), Rh(() => {
		B.current = {
			activatorEvent: D,
			active: C,
			activeNode: I,
			collisionRect: ge,
			collisions: _e,
			droppableRects: N,
			draggableNodes: v,
			draggingNode: V,
			draggingNodeRect: ie,
			droppableContainers: b,
			over: ye,
			scrollableAncestors: ce,
			scrollAdjustedTranslate: he
		}, S.current = {
			initial: ie,
			translated: ge
		};
	}, [
		C,
		I,
		_e,
		ge,
		v,
		V,
		ie,
		N,
		b,
		ye,
		ce,
		he
	]), E_({
		...L,
		delta: y,
		draggingRect: ge,
		pointerCoordinates: de,
		scrollableAncestors: ce,
		scrollableAncestorRects: le
	});
	let Te = K(() => ({
		active: C,
		activeNode: I,
		activeNodeRect: R,
		activatorEvent: D,
		collisions: _e,
		containerNodeRect: z,
		dragOverlay: re,
		draggableNodes: v,
		droppableContainers: b,
		droppableRects: N,
		over: ye,
		measureDroppableContainers: P,
		scrollableAncestors: ce,
		scrollableAncestorRects: le,
		measuringConfiguration: M,
		measuringScheduled: F,
		windowRect: se
	}), [
		C,
		I,
		R,
		D,
		_e,
		z,
		re,
		v,
		b,
		N,
		ye,
		P,
		ce,
		le,
		M,
		F,
		se
	]), Ee = K(() => ({
		activatorEvent: D,
		activators: we,
		active: C,
		activeNodeRect: R,
		ariaDescribedById: { draggable: A },
		dispatch: d,
		draggableNodes: v,
		over: ye,
		measureDroppableContainers: P
	}), [
		D,
		we,
		C,
		R,
		d,
		A,
		v,
		ye,
		P
	]);
	return Fn.createElement(sg.Provider, { value: p }, Fn.createElement(i1.Provider, { value: Ee }, Fn.createElement(a1.Provider, { value: Te }, Fn.createElement(f1.Provider, { value: xe }, i)), Fn.createElement(c1, { disabled: n?.restoreFocus === !1 })), Fn.createElement(fg, {
		...n,
		hiddenTextDescribedById: A
	}));
	function De() {
		let e = T?.autoScrollEnabled === !1, t = typeof r == "object" ? r.enabled === !1 : r === !1, n = g && !e && !t;
		return typeof r == "object" ? {
			...r,
			enabled: n
		} : { enabled: n };
	}
}), h1 = /*#__PURE__*/ Be(null), g1 = "button", _1 = "Draggable";
function v1(e) {
	let { id: t, data: n, disabled: r = !1, attributes: i } = e, a = Kh(_1), { activators: o, activatorEvent: s, active: c, activeNodeRect: l, ariaDescribedById: u, draggableNodes: d, over: f } = dt(i1), { role: p = g1, roleDescription: m = "draggable", tabIndex: h = 0 } = i ?? {}, g = c?.id === t, _ = dt(g ? f1 : h1), [v, y] = Uh(), [b, x] = Uh(), S = q_(o, t), C = Vh(n);
	return Rh(() => (d.set(t, {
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
			"aria-pressed": g && p === g1 ? !0 : void 0,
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
function y1() {
	return dt(a1);
}
var b1 = "Droppable", x1 = { timeout: 25 };
function S1(e) {
	let { data: t, disabled: n = !1, id: r, resizeObserverConfig: i } = e, a = Kh(b1), { active: o, dispatch: s, over: c, measureDroppableContainers: l } = dt(i1), u = G({ disabled: n }), d = G(!1), f = G(null), p = G(null), { disabled: m, updateMeasurementsFor: h, timeout: g } = {
		...x1,
		...i
	}, _ = Vh(h ?? r), v = R_({
		callback: q(() => {
			d.current ? (p.current != null && clearTimeout(p.current), p.current = setTimeout(() => {
				l(Array.isArray(_.current) ? _.current : [_.current]), p.current = null;
			}, g)) : d.current = !0;
		}, [g]),
		disabled: m || !o
	}), [y, b] = Uh(q((e, t) => {
		v && (t && (v.unobserve(t), d.current = !1), e && v.observe(e));
	}, [v])), x = Vh(t);
	return W(() => {
		v && y.current && (v.disconnect(), d.current = !1, v.observe(y.current));
	}, [y, v]), W(() => (s({
		type: pg.RegisterDroppable,
		element: {
			id: r,
			key: a,
			disabled: n,
			node: y,
			rect: f,
			data: x
		}
	}), () => s({
		type: pg.UnregisterDroppable,
		key: a,
		id: r
	})), [r]), W(() => {
		n !== u.current.disabled && (s({
			type: pg.SetDroppableDisabled,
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
function C1(e, t, n) {
	let r = e.slice();
	return r.splice(n < 0 ? r.length + n : n, 0, r.splice(t, 1)[0]), r;
}
function w1(e, t) {
	return e.reduce((e, n, r) => {
		let i = t.get(n);
		return i && (e[r] = i), e;
	}, Array(e.length));
}
function T1(e) {
	return e !== null && e >= 0;
}
function E1(e, t) {
	if (e === t) return !0;
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
	return !0;
}
function D1(e) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: e
	} : e;
}
var O1 = (e) => {
	let { rects: t, activeIndex: n, overIndex: r, index: i } = e, a = C1(t, r, n), o = t[i], s = a[i];
	return !s || !o ? null : {
		x: s.left - o.left,
		y: s.top - o.top,
		scaleX: s.width / o.width,
		scaleY: s.height / o.height
	};
}, k1 = {
	scaleX: 1,
	scaleY: 1
}, A1 = (e) => {
	let { activeIndex: t, activeNodeRect: n, index: r, rects: i, overIndex: a } = e, o = i[t] ?? n;
	if (!o) return null;
	if (r === t) {
		let e = i[a];
		return e ? {
			x: 0,
			y: t < a ? e.top + e.height - (o.top + o.height) : e.top - o.top,
			...k1
		} : null;
	}
	let s = j1(i, r, t);
	return r > t && r <= a ? {
		x: 0,
		y: -o.height - s,
		...k1
	} : r < t && r >= a ? {
		x: 0,
		y: o.height + s,
		...k1
	} : {
		x: 0,
		y: 0,
		...k1
	};
};
function j1(e, t, n) {
	let r = e[t], i = e[t - 1], a = e[t + 1];
	return r ? n < t ? i ? r.top - (i.top + i.height) : a ? a.top - (r.top + r.height) : 0 : a ? a.top - (r.top + r.height) : i ? r.top - (i.top + i.height) : 0 : 0;
}
var M1 = "Sortable", N1 = /*#__PURE__*/ Fn.createContext({
	activeIndex: -1,
	containerId: M1,
	disableTransforms: !1,
	items: [],
	overIndex: -1,
	useDragOverlay: !1,
	sortedRects: [],
	strategy: O1,
	disabled: {
		draggable: !1,
		droppable: !1
	}
});
function P1(e) {
	let { children: t, id: n, items: r, strategy: i = O1, disabled: a = !1 } = e, { active: o, dragOverlay: s, droppableRects: c, over: l, measureDroppableContainers: u } = y1(), d = Kh(M1, n), f = s.rect !== null, p = K(() => r.map((e) => typeof e == "object" && "id" in e ? e.id : e), [r]), m = o != null, h = o ? p.indexOf(o.id) : -1, g = l ? p.indexOf(l.id) : -1, _ = G(p), v = !E1(p, _.current), y = g !== -1 && h === -1 || v, b = D1(a);
	Rh(() => {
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
		sortedRects: w1(p, c),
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
	return Fn.createElement(N1.Provider, { value: x }, t);
}
var F1 = (e) => {
	let { id: t, items: n, activeIndex: r, overIndex: i } = e;
	return C1(n, r, i).indexOf(t);
}, I1 = (e) => {
	let { containerId: t, isSorting: n, wasDragging: r, index: i, items: a, newIndex: o, previousItems: s, previousContainerId: c, transition: l } = e;
	return !l || !r || s !== a && i === o ? !1 : n ? !0 : o !== i && t === c;
}, L1 = {
	duration: 200,
	easing: "ease"
}, R1 = "transform", z1 = /*#__PURE__*/ eg.Transition.toString({
	property: R1,
	duration: 0,
	easing: "linear"
}), B1 = { roleDescription: "sortable" };
function V1(e) {
	let { disabled: t, index: n, node: r, rect: i } = e, [a, o] = U(null), s = G(n);
	return Rh(() => {
		if (!t && n !== s.current && r.current) {
			let e = i.current;
			if (e) {
				let t = Fg(r.current, { ignoreTransform: !0 }), n = {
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
function H1(e) {
	let { animateLayoutChanges: t = I1, attributes: n, disabled: r, data: i, getNewIndex: a = F1, id: o, strategy: s, resizeObserverConfig: c, transition: l = L1 } = e, { items: u, containerId: d, activeIndex: f, disabled: p, disableTransforms: m, sortedRects: h, overIndex: g, useDragOverlay: _, strategy: v } = dt(N1), y = U1(r, p), b = u.indexOf(o), x = K(() => ({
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
	]), S = K(() => u.slice(u.indexOf(o)), [u, o]), { rect: C, node: w, isOver: T, setNodeRef: E } = S1({
		id: o,
		data: x,
		disabled: y.droppable,
		resizeObserverConfig: {
			updateMeasurementsFor: S,
			...c
		}
	}), { active: D, activatorEvent: O, activeNodeRect: k, attributes: A, setNodeRef: j, listeners: M, isDragging: N, over: P, setActivatorNodeRef: F, transform: I } = v1({
		id: o,
		data: x,
		attributes: {
			...B1,
			...n
		},
		disabled: y.draggable
	}), ee = kh(E, j), L = !!D, te = L && !m && T1(f) && T1(g), R = !_ && N, z = te ? (R && te ? I : null) ?? (s ?? v)({
		rects: h,
		activeNodeRect: k,
		activeIndex: f,
		overIndex: g,
		index: b
	}) : null, B = T1(f) && T1(g) ? a({
		id: o,
		items: u,
		activeIndex: f,
		overIndex: g
	}) : b, ne = D?.id, re = G({
		activeId: ne,
		items: u,
		newIndex: B,
		containerId: d
	}), V = u !== re.current.items, ie = t({
		active: D,
		containerId: d,
		isDragging: N,
		isSorting: L,
		id: o,
		index: b,
		items: u,
		newIndex: re.current.newIndex,
		previousItems: re.current.items,
		previousContainerId: re.current.containerId,
		transition: l,
		wasDragging: re.current.activeId != null
	}), ae = V1({
		disabled: !ie,
		index: b,
		node: w,
		rect: C
	});
	return W(() => {
		L && re.current.newIndex !== B && (re.current.newIndex = B), d !== re.current.containerId && (re.current.containerId = d), u !== re.current.items && (re.current.items = u);
	}, [
		L,
		B,
		d,
		u
	]), W(() => {
		if (ne === re.current.activeId) return;
		if (ne != null && re.current.activeId == null) {
			re.current.activeId = ne;
			return;
		}
		let e = setTimeout(() => {
			re.current.activeId = ne;
		}, 50);
		return () => clearTimeout(e);
	}, [ne]), {
		active: D,
		activeIndex: f,
		attributes: A,
		data: x,
		rect: C,
		index: b,
		newIndex: B,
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
		transform: ae ?? z,
		transition: oe()
	};
	function oe() {
		if (ae || V && re.current.newIndex === b) return z1;
		if (!(R && !Zh(O) || !l) && (L || ie)) return eg.Transition.toString({
			...l,
			property: R1
		});
	}
}
function U1(e, t) {
	return typeof e == "boolean" ? {
		draggable: e,
		droppable: !1
	} : {
		draggable: e?.draggable ?? t.draggable,
		droppable: e?.droppable ?? t.droppable
	};
}
function W1(e) {
	if (!e) return !1;
	let t = e.data.current;
	return !!(t && "sortable" in t && typeof t.sortable == "object" && "containerId" in t.sortable && "items" in t.sortable && "index" in t.sortable);
}
var G1 = [
	u_.Down,
	u_.Right,
	u_.Up,
	u_.Left
], K1 = (e, t) => {
	let { context: { active: n, collisionRect: r, droppableRects: i, droppableContainers: a, over: o, scrollableAncestors: s } } = t;
	if (G1.includes(e.code)) {
		if (e.preventDefault(), !n || !r) return;
		let t = [];
		a.getEnabled().forEach((n) => {
			if (!n || n != null && n.disabled) return;
			let a = i.get(n.id);
			if (a) switch (e.code) {
				case u_.Down:
					r.top < a.top && t.push(n);
					break;
				case u_.Up:
					r.top > a.top && t.push(n);
					break;
				case u_.Left:
					r.left > a.left && t.push(n);
					break;
				case u_.Right: r.left < a.left && t.push(n);
			}
		});
		let c = Tg({
			active: n,
			collisionRect: r,
			droppableRects: i,
			droppableContainers: t,
			pointerCoordinates: null
		}), l = Sg(c, "id");
		if (l === o?.id && c.length > 1 && (l = c[1].id), l != null) {
			let e = a.get(n.id), t = a.get(l), o = t ? i.get(t.id) : null, c = t?.node.current;
			if (c && o && e && t) {
				let n = Bg(c).some((e, t) => s[t] !== e), i = q1(e, t), a = J1(e, t), l = n || !i ? {
					x: 0,
					y: 0
				} : {
					x: a ? r.width - o.width : 0,
					y: a ? r.height - o.height : 0
				}, u = {
					x: o.left,
					y: o.top
				};
				return l.x && l.y ? u : Yh(u, l);
			}
		}
	}
};
function q1(e, t) {
	return !W1(e) || !W1(t) ? !1 : e.data.current.sortable.containerId === t.data.current.sortable.containerId;
}
function J1(e, t) {
	return !W1(e) || !W1(t) || !q1(e, t) ? !1 : e.data.current.sortable.index < t.data.current.sortable.index;
}
// src/components/SortableList.tsx
function Y1({ children: e, onDragEnd: t }) {
	let n = Gn();
	return /* @__PURE__ */ Y(m1, {
		sensors: gg(hg(v_, { activationConstraint: { distance: 6 } }), hg(p_, { coordinateGetter: K1 })),
		collisionDetection: wg,
		onDragEnd: t,
		accessibility: {
			screenReaderInstructions: { draggable: n("Press Space to pick up, arrows to move, Space to drop or Escape to cancel.") },
			announcements: {
				onDragStart: () => n("Item picked up"),
				onDragOver: ({ over: e }) => e && W1(e) ? n("Position {position}", { position: e.data.current.sortable.index + 1 }) : n("Outside list"),
				onDragEnd: ({ over: e }) => e && W1(e) ? n("Moved to position {position}", { position: e.data.current.sortable.index + 1 }) : n("Move cancelled"),
				onDragCancel: () => n("Move cancelled")
			}
		},
		children: e
	});
}
// src/vacuum-scheduler-card-view-helpers.ts
var X1 = [
	["monday", "Mon"],
	["tuesday", "Tue"],
	["wednesday", "Wed"],
	["thursday", "Thu"],
	["friday", "Fri"],
	["saturday", "Sat"],
	["sunday", "Sun"]
], Z1 = [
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
], Q1 = [
	1,
	2,
	3,
	4
], $1 = [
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
], e0 = [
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
], t0 = [{
	label: "Mop each room",
	value: "per_room"
}, {
	label: "Mop after all",
	value: "after_all"
}];
function n0(e, t) {
	return e.split(":")[t === "hour" ? 0 : 1];
}
function r0(e) {
	return e ? e.slice(0, 10) : "Never";
}
function i0(e, t, n) {
	return e.slice(0, t + 1).filter((e) => e.kind === "mop" && e.room_id === n).length;
}
function a0(e, t, n) {
	return e.kind === "vacuum" ? `${n("Vacuum")} ×${e.iterations} · ${n("Suction")} ${e.suction_level}` : `${n("Mop pass")} ${t} · ${n("Water")} ${e.water_volume}`;
}
function o0(e) {
	switch (e) {
		case "pending": return "pending";
		case "running": return "cleaning";
		case "done": return "done";
		case "skipped": return "skipped";
		case "cancelled": return "cancelled";
		case "failed": return "failed";
	}
}
function s0(e) {
	switch (e) {
		case "done": return "mdi:check-circle";
		case "skipped": return "mdi:skip-next-circle";
		case "cancelled": return "mdi:close-circle";
		case "failed": return "mdi:alert-circle";
		case "running": return "mdi:play-circle";
		case "pending": return "mdi:circle-outline";
	}
}
function c0(e) {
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
// src/sections/ActiveRunSection.tsx
var l0 = ({ busy: e, current: t, onMarkDone: n, onRemove: r, onSkip: i, passNumber: a, step: o }) => {
	let s = Gn(), c = o.status === "pending" && !e, { attributes: l, isDragging: u, listeners: d, setActivatorNodeRef: f, setNodeRef: p, transform: m, transition: h } = H1({
		disabled: !c,
		id: o.step_id
	}), g = o.kind === "mop" ? `${o.room_name} ${s("Mop pass")} ${a}` : `${o.room_name} ${s("Vacuum")}`, _ = t ? "running" : o.status;
	return /* @__PURE__ */ Y("li", {
		ref: p,
		"aria-label": `${g}, ${s(o0(_))}`,
		className: `ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-queue-step${c ? " ha-vacuum-scheduler-queue-step-editable" : ""}${t ? " ha-vacuum-scheduler-running" : ""}`,
		"data-dragging": u ? "true" : void 0,
		style: {
			transform: eg.Transform.toString(m),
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
					icon: s0(_)
				}), /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-timeline-copy",
					children: [/* @__PURE__ */ Y("strong", { children: o.room_name }), /* @__PURE__ */ Y("span", { children: a0(o, a, s) })]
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
					children: s(o0(_))
				})
			})
		]
	});
}, u0 = ({ onAddRooms: e, onCancel: t }) => {
	let n = Gn(), { actions: r } = Er(), i = Dr((e) => e.schedulerState), a = Dr((e) => e.loading), o = i?.active_run ?? null, s = o?.steps ?? [], c = s.filter((e) => e.status === "pending").map((e) => e.step_id), l = s.filter((e) => e.status === "done").length, u = i?.vacuum_status?.state, d = o?.available_actions ?? [], f = d.includes("resume"), p = !f && !d.includes("pause"), m = o?.status === "home_requested" && d.includes("home"), h = o?.status === "waiting_for_charge", g = f ? "Resume" : p ? o?.status === "pause_requested" ? "Pausing" : o?.status === "resume_requested" ? "Resuming" : "Returning" : "Pause", _ = f ? "mdi:play" : g === "Returning" ? "mdi:home-clock" : "mdi:pause";
	if (!o) return null;
	let v = s.find((e) => e.step_id === o.current_step_id), y = s.find((e) => e.status === "pending"), b = n(u === "docked" || u === "charging" ? "At the dock. Once fully charged, I’ll restart this step." : "Low battery. I’ll retry this step after docking and fully charging.");
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "current-run",
		children: [
			/* @__PURE__ */ Y("output", {
				className: "ha-vacuum-scheduler-progress",
				children: [
					h && /* @__PURE__ */ Y("p", { children: b }),
					[v, y].map((e) => e && /* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("span", { children: n(e === v ? "Current step" : "Up next") }), /* @__PURE__ */ Y("strong", { children: [
						e.room_name,
						" · ",
						e.kind === "mop" ? n("Mop") : n("Vacuum")
					] })] }, e.step_id)),
					/* @__PURE__ */ Y("progress", {
						value: l,
						max: Math.max(1, s.length)
					}),
					/* @__PURE__ */ Y("p", { children: n("{done}/{total} steps done", {
						done: l,
						total: s.length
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
					/* @__PURE__ */ Y(Y1, {
						onDragEnd: (e) => {
							if (p || !e.over || e.active.id === e.over.id) return;
							let t = c.findIndex((t) => t === e.active.id), n = c.findIndex((t) => t === e.over?.id);
							t !== -1 && n !== -1 && r.reorderPendingSteps(C1(c, t, n));
						},
						children: /* @__PURE__ */ Y(P1, {
							items: c,
							strategy: A1,
							children: /* @__PURE__ */ Y("ul", {
								"aria-label": n("Active cleaning queue"),
								className: "ha-vacuum-scheduler-timeline-list",
								children: s.map((e, t) => /* @__PURE__ */ Y(l0, {
									busy: a || p,
									current: e.step_id === o.current_step_id,
									passNumber: e.kind === "mop" ? i0(s, t, e.room_id) : 0,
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
						disabled: a || !d.includes("cancel"),
						type: "button",
						onClick: t,
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:stop-circle-outline" }), n("Cancel")]
					}),
					/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: a || !d.includes("home"),
						type: "button",
						onClick: () => void r.sendVacuumHome(),
						children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-map-marker" }), n(m ? "Retry home" : "Home")]
					}),
					/* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: a || p,
						type: "button",
						onClick: () => void (f ? r.resumeActiveRun() : r.pauseActiveRun()),
						children: [/* @__PURE__ */ Y("ha-icon", { icon: _ }), n(g)]
					})
				]
			})
		]
	});
}, d0 = ({ canAddMopPass: e, entry: t, onAddMopPass: n, onEdit: r, onRemove: i, passNumber: a, roomName: o }) => {
	let s = Gn(), { attributes: c, isDragging: l, listeners: u, setActivatorNodeRef: d, setNodeRef: f, transform: p, transition: m } = H1({ id: t.draftId }), h = t.step.kind === "mop" ? `${o} ${s("Mop pass")} ${a}` : `${o} ${s("Vacuum")}`;
	return /* @__PURE__ */ Y("li", {
		ref: f,
		"aria-label": h,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-plan-step",
		"data-dragging": l ? "true" : void 0,
		style: {
			transform: eg.Transform.toString(p),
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
					children: [/* @__PURE__ */ Y("strong", { children: o }), /* @__PURE__ */ Y("span", { children: a0(t.step, a, s) })]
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
}, f0 = ({ busy: e, entries: t, favorite: n, notice: r, onAddMopPass: i, onAddRooms: a, onBack: o, onEdit: s, onRemove: c, onReorder: l, onSubmit: u, rooms: d, submitLabel: f, title: p }) => {
	let m = Gn(), h = new Map(d.map((e) => [e.id, e.name])), g = e || t.length === 0 || n && (!n.name.trim() || !!n.error), _ = t.map((e) => e.step);
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(Oh, {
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
						e.key === "Enter" && !e.nativeEvent.isComposing && !g && u();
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
				}) : /* @__PURE__ */ Y(Y1, {
					onDragEnd: (e) => {
						if (!e.over || e.active.id === e.over.id) return;
						let n = t.map((e) => e.draftId), r = n.findIndex((t) => t === e.active.id), i = n.findIndex((t) => t === e.over?.id);
						r !== -1 && i !== -1 && l(C1(n, r, i));
					},
					children: /* @__PURE__ */ Y(P1, {
						items: t.map((e) => e.draftId),
						strategy: A1,
						children: /* @__PURE__ */ Y("ul", {
							"aria-label": m("Cleaning steps"),
							className: "ha-vacuum-scheduler-timeline-list",
							children: t.map((e, n) => {
								let r = t.filter((t) => t.step.kind === "mop" && t.step.room_id === e.step.room_id).length;
								return /* @__PURE__ */ Y(d0, {
									canAddMopPass: r < 2 && (e.step.kind === "mop" || r === 0),
									entry: e,
									passNumber: e.step.kind === "mop" ? i0(_, n, e.step.room_id) : 0,
									roomName: h.get(e.step.room_id) ?? m("Room unavailable"),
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
					disabled: g,
					type: "button",
					onClick: u,
					children: [n && /* @__PURE__ */ Y("ha-icon", { icon: "mdi:star-outline" }), f]
				})]
			})
		]
	});
}, p0 = ({ onRemove: e, position: t, room: n }) => {
	let r = Gn(), { attributes: i, listeners: a, setActivatorNodeRef: o, setNodeRef: s, transform: c, transition: l } = H1({ id: n.id }), u = [n.cleaning_mode !== "mop" && `${r("Vacuum")} ×${n.repeats}`, n.cleaning_mode !== "vacuum" && `${r("Mop")} ×${n.mop_passes}`].filter(Boolean).join(" · ");
	return /* @__PURE__ */ Y("li", {
		ref: s,
		"aria-label": `${n.name} · ${r("Cleaning order")} ${t}`,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-selected-room-row",
		style: {
			transform: eg.Transform.toString(c),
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
}, m0 = ({ busy: e, excludedRoomIds: t = [], notice: n, onBack: r, onReview: i, onSelectedRoomIdsChange: a, rooms: o, selectedRoomIds: s, title: c }) => {
	let l = Gn(), u = new Map(o.map((e) => [e.id, e])), d = s.flatMap((e) => {
		let t = u.get(e);
		return t ? [t] : [];
	}), f = o.filter((e) => !s.includes(e.id) && !t.includes(e.id));
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(Oh, {
				actions: f.length > 0 ? /* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					disabled: e,
					type: "button",
					onClick: () => a([...s, ...f.map((e) => e.id)]),
					children: l("Add all")
				}) : d.length > 0 ? /* @__PURE__ */ Y("button", {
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
					d.length > 0 ? /* @__PURE__ */ Y("section", {
						className: "ha-vacuum-scheduler-picker-section",
						children: [/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-section-head",
							children: /* @__PURE__ */ Y("h3", { children: l("Cleaning order") })
						}), /* @__PURE__ */ Y(Y1, {
							onDragEnd: (e) => {
								if (!e.over || e.active.id === e.over.id) return;
								let t = s.findIndex((t) => t === e.active.id), n = s.findIndex((t) => t === e.over?.id);
								t !== -1 && n !== -1 && a(C1([...s], t, n));
							},
							children: /* @__PURE__ */ Y(P1, {
								items: [...s],
								strategy: A1,
								children: /* @__PURE__ */ Y("ul", {
									"aria-label": l("Selected rooms in cleaning order"),
									className: "ha-vacuum-scheduler-timeline-list",
									children: d.map((e, t) => /* @__PURE__ */ Y(p0, {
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
							children: /* @__PURE__ */ Y("h3", { children: l("Available rooms") })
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
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toggle-group/ToggleGroupContext.mjs
J();
var h0 = /*#__PURE__*/ Be(void 0);
function g0() {
	return dt(h0);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/item/useCompositeItem.mjs
J();
function _0(e = {}) {
	let { highlightItemOnHover: t, highlightedIndex: n, onHighlightedIndexChange: r } = Of(), { ref: i, index: a } = pm(e), o = n === a, s = G(null), c = Nr(i, s);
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
function v0(e) {
	let { render: t, className: n, style: r, state: i = xi, props: a = bi, refs: o = bi, metadata: s, stateAttributesMapping: c, tag: l = "div", ...u } = e, { compositeProps: d, compositeRef: f } = _0({ metadata: s });
	return Ac(l, e, {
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
var y0 = /*#__PURE__*/ Bt(function(e, t) {
	let { className: n, defaultPressed: r = !1, disabled: i = !1, form: a, onPressedChange: o, pressed: s, render: c, type: l, value: u, nativeButton: d = !0, style: f, ...p } = e, m = Fd(u || void 0), h = g0(), g = h?.value ?? [], _ = (i || h?.disabled) ?? !1, [v, y] = Hr({
		controlled: h ? m !== void 0 && g.indexOf(m) > -1 : s,
		default: r,
		name: "Toggle",
		state: "pressed"
	}), { getButtonProps: b, buttonRef: x } = jf({
		disabled: _,
		native: d
	}), S = {
		disabled: _,
		pressed: v
	}, C = [x, t], w = [
		{
			"aria-pressed": v,
			onClick(e) {
				let t = !v, n = $(go, e.nativeEvent);
				o?.(t, n), n.isCanceled || (m && h?.setGroupValue?.(m, t, n), n.isCanceled || y(t));
			}
		},
		p,
		b
	], T = Ac("button", e, {
		enabled: !h,
		state: S,
		ref: C,
		props: w
	}), E = K(() => ({
		disabled: _,
		focusableWhenDisabled: !1
	}), [_]);
	return h ? /*#__PURE__*/ Y(v0, {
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
function b0(e) {
	let { loopFocus: t = !0, orientation: n = "both", grid: r, onLoop: i, direction: a, highlightedIndex: o, onHighlightedIndexChange: s, rootRef: c, enableHomeAndEndKeys: l = !1, stopEventPropagation: u, disabledIndices: d, modifierKeys: f = bi } = e, [p, m] = U(0), h = r != null, g = G(null), _ = Nr(g, c), v = G([]), y = G(!1), b = G(null), x = o ?? p, S = Z((e, t = !1) => {
		if (b.current = v.current[e] ?? null, (s ?? m)(e), t) {
			let t = v.current[e];
			Xp(g.current, t, a, n);
		}
	}), C = Z((e) => {
		if (e.size === 0) return;
		if (y.current) {
			let e = v.current, t = e.indexOf(b.current);
			if (t === -1) {
				let t = e[x];
				!t || bs(e, x, d) ? S(x0(e, d)) : b.current = t;
			} else t !== x && S(t);
			return;
		}
		y.current = !0;
		let t = Array.from(e.keys()), r = t.find((e) => e?.hasAttribute("data-composite-item-active")) ?? null, i = r ? e.get(r)?.index ?? -1 : -1;
		if (i !== -1) S(i);
		else if (bs(t, x, d)) {
			let e = ys(t, { disabledIndices: d });
			hs(t, e) || S(e);
		}
		Xp(g.current, r, a, n);
	});
	X(() => {
		if (d == null || o != null || !y.current) return;
		let e = v.current;
		if (bs(e, x, d)) {
			let t = ys(e, { disabledIndices: d });
			hs(e, t) || S(t);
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
		if (!Kp.has(e.key) || !l && o || S0(e, f) || !g.current) return;
		let s = a === "rtl", c = s ? Wp : Gp, p = s ? Gp : Wp, m = n === "vertical" ? Up : c, _ = n === "vertical" ? Hp : p, y = Oa(e.nativeEvent);
		if (y != null && Yp(y) && !Vr(y)) {
			let t = y.selectionStart, n = y.selectionEnd, r = y.value;
			if (t == null || e.shiftKey || t !== n || e.key !== _ && t < r.length || e.key !== m && t > 0) return;
		}
		let b = x, C = gs(v, d), T = _s(v, d);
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
		l && (e.key === "Home" ? b = C : e.key === "End" && (b = T)), b === x && (E || D) && (t && b === T && E ? (b = C, i && (b = i(e, x, b, v))) : t && b === C && D ? (b = T, i && (b = i(e, x, b, v))) : b = ys(v.current, {
			startingIndex: b,
			decrement: D,
			disabledIndices: d
		})), b !== x && !hs(v.current, b) && (u && e.stopPropagation(), (h || o || E || D) && e.preventDefault(), S(b, !0), queueMicrotask(() => {
			v.current[b]?.focus();
		}));
	});
	return {
		props: {
			ref: _,
			onFocus(e) {
				let t = g.current, n = Oa(e.nativeEvent);
				t && n != null && Yp(n) && n.setSelectionRange(0, n.value.length);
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
function x0(e, t) {
	let n = -1;
	for (let r = 0; r < e.length; r += 1) {
		let i = e[r];
		if (i && !bs(e, r, t)) {
			if (i.hasAttribute("data-composite-item-active")) return r;
			n === -1 && (n = r);
		}
	}
	return Math.max(n, 0);
}
function S0(e, t) {
	for (let n of qp) if (!t.includes(n) && e.getModifierState(n)) return !0;
	return !1;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/composite/root/CompositeRoot.mjs
J();
function C0(e) {
	let { render: t, className: n, style: r, refs: i = bi, props: a = bi, state: o = xi, stateAttributesMapping: s, highlightedIndex: c, onHighlightedIndexChange: l, orientation: u, grid: d, loopFocus: f, onLoop: p, enableHomeAndEndKeys: m, onMapChange: h, stopEventPropagation: g = !0, rootRef: _, disabledIndices: v, modifierKeys: y, highlightItemOnHover: b = !1, tag: x = "div", ...S } = e, { props: C, highlightedIndex: w, onHighlightedIndexChange: T, elementsRef: E, onMapChange: D, relayKeyboardEvent: O } = b0({
		grid: d,
		loopFocus: f,
		onLoop: p,
		orientation: u,
		highlightedIndex: c,
		onHighlightedIndexChange: l,
		rootRef: _,
		stopEventPropagation: g,
		enableHomeAndEndKeys: m,
		direction: $f(),
		disabledIndices: v,
		modifierKeys: y
	}), k = Ac(x, e, {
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
	return /*#__PURE__*/ Y(Df.Provider, {
		value: A,
		children: /*#__PURE__*/ Y(Wf, {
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
var w0 = /*#__PURE__*/ Be(void 0);
function T0() {
	return dt(w0);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/toggle-group/ToggleGroup.mjs
J();
var E0 = /*#__PURE__*/ Bt(function(e, t) {
	let { defaultValue: n, disabled: r = !1, loopFocus: i = !0, onValueChange: a, orientation: o = "horizontal", multiple: s = !1, value: c, className: l, render: u, style: d, ...f } = e, p = Vp(!0), m = T0(), h = n ?? bi, g = c !== void 0 || n !== void 0, _ = (p?.disabled ?? !1) || (m?.disabled ?? !1) || r, [v, y] = Hr({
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
	]), C = { role: "group" }, w = Ac("div", e, {
		enabled: !!p,
		state: x,
		ref: t,
		props: [C, f]
	});
	return /*#__PURE__*/ Y(h0.Provider, {
		value: S,
		children: p ? w : /*#__PURE__*/ Y(C0, {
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
J(), It();
var D0 = (e) => {
	let { ariaLabel: t, className: n, disabled: r = !1, multiple: i = !1, onChange: a, options: o, value: s } = e, c = Array.isArray(s) ? s : [s];
	return /* @__PURE__ */ Y(E0, {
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
		children: o.map((e) => /* @__PURE__ */ Y(y0, {
			title: e.title,
			value: e.value,
			children: e.content
		}, e.value))
	});
}, O0 = ({ alternative: e, draft: t, notice: n, onApply: r, onBack: i, onChange: a, roomName: o }) => {
	let s = Gn();
	return /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(Oh, {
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
						}), /* @__PURE__ */ Y(D0, {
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
					}), t.kind === "vacuum" ? /* @__PURE__ */ Y(_e, { children: [/* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-compact-field",
						children: [/* @__PURE__ */ Y("span", {
							className: "ha-vacuum-scheduler-control-label",
							children: s("Repeat")
						}), /* @__PURE__ */ Y(D0, {
							ariaLabel: s("Vacuum repeat count"),
							className: "ha-vacuum-scheduler-touch-segments",
							options: Q1.map((e) => ({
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
						}), /* @__PURE__ */ Y(D0, {
							ariaLabel: s("Vacuum suction"),
							className: "ha-vacuum-scheduler-touch-segments",
							options: $1.map((e) => ({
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
						}), /* @__PURE__ */ Y(D0, {
							ariaLabel: s("Mop water"),
							className: "ha-vacuum-scheduler-touch-segments",
							options: e0.map((e) => ({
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
// src/sections/PlanEditor.tsx
It();
function k0({ request: e, orderedRooms: t, notice: n, card: r, onClose: i }) {
	let a = Gn(), { actions: o } = Er(), s = Dr((e) => e.schedulerState), c = s?.active_run, l = Dr((e) => e.loading || e.connecting), u = G(0), [d, f] = U(e.kind === "append" ? {
		kind: "room-picker",
		intent: "append"
	} : { kind: "plan" }), [p, m] = U(e.kind === "favorite" ? {
		name: e.original?.name ?? "",
		previous: e.original
	} : e.kind), h = (e) => e.map((e) => (u.current += 1, {
		draftId: `plan-step-${u.current}`,
		step: e
	})), [g, _] = U(() => e.kind === "append" ? [] : h(e.steps)), [v, y] = U([]), [b, x] = U(!1), S = [...new Set(g.map((e) => e.step.room_id))], C = async (e) => {
		let t = await o.previewPlan([...v]);
		if (t.length === 0) return;
		let n = h(t);
		e === "plan-add" ? _((e) => [...e, ...n]) : (m(e), _(n)), y([]), f({ kind: "plan" });
	}, w = (e) => {
		_((n) => {
			let r = n.findIndex((t) => t.draftId === e);
			if (r === -1) return n;
			let i = n[r];
			if (n.filter((e) => e.step.kind === "mop" && e.step.room_id === i.step.room_id).length >= 2) return n;
			let a = t.find((e) => e.id === i.step.room_id);
			if (!a) return n;
			u.current += 1;
			let o = [...n];
			return o.splice(r + 1, 0, {
				draftId: `plan-step-${u.current}`,
				step: {
					kind: "mop",
					room_id: i.step.room_id,
					water_volume: i.step.kind === "mop" ? i.step.water_volume : a.water_volume
				}
			}), o;
		});
	}, T = p === "custom" || p === "append" ? void 0 : p, E = T?.previous, D = T && s?.favorites?.some((e) => e.id !== E?.id && e.name.toLowerCase() === T.name.trim().toLowerCase()) ? a("Favorite already exists") : T && g.some((e) => !t.some((t) => t.id === e.step.room_id)) ? a("Remove unavailable rooms before saving.") : void 0, O = async () => {
		let e = g.map((e) => e.step);
		if (!l && e.length) {
			if (T) {
				let t = T.name.trim();
				if (!t || D) return;
				await o.saveFavorite({
					name: t,
					steps: e,
					...E && { previous: {
						id: E.id,
						revision: E.revision
					} }
				}) && i();
			} else (p === "append" ? await o.appendSteps(e) : await o.startPlan("custom", e)) && i();
		}
	};
	return /* @__PURE__ */ Y(_e, { children: [(() => {
		if (d.kind === "room-picker") {
			let e = c?.steps.map((e) => e.room_id) ?? [], r = d.intent === "plan-add" ? [.../* @__PURE__ */ new Set([...S, ...p === "append" ? e : []])] : e;
			return /* @__PURE__ */ Y(m0, {
				busy: l,
				excludedRoomIds: r,
				notice: n,
				rooms: t,
				selectedRoomIds: v,
				title: d.intent === "append" ? a("Add rooms to queue") : a("Add rooms to plan"),
				onBack: () => {
					y([]), d.intent === "plan-add" ? f({ kind: "plan" }) : i();
				},
				onReview: () => void C(d.intent),
				onSelectedRoomIdsChange: y
			});
		}
		if (d.kind === "task-settings") {
			let e = t.find((e) => e.id === d.draft.room_id), r = e?.name ?? a("Room unavailable"), i = d.draft.kind === "vacuum" ? "mop" : "vacuum", o = g.filter((e) => e.draftId !== d.draftId && e.step.room_id === d.draft.room_id && e.step.kind === i), s;
			return e && o.length < (i === "mop" ? 2 : 1) && (s = d.otherMode ?? jm(e, i)), /* @__PURE__ */ Y(O0, {
				alternative: s,
				draft: d.draft,
				notice: n,
				roomName: r,
				onApply: () => {
					_((e) => e.map((e) => e.draftId === d.draftId ? {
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
		return d.kind === "plan" ? /* @__PURE__ */ Y(f0, {
			busy: l,
			entries: g,
			notice: n,
			rooms: t,
			favorite: T && {
				name: T.name,
				error: D,
				onChange: (e) => m({
					...T,
					name: e
				}),
				onDelete: E ? () => x(!0) : void 0
			},
			submitLabel: a(T ? "Save" : p === "append" ? "Add to queue" : "Start cleaning"),
			title: a(T ? E ? "Edit favorite" : "New favorite" : p === "append" ? "Add to queue" : "Cleaning plan"),
			onAddMopPass: w,
			onAddRooms: () => {
				y([]), f({
					intent: "plan-add",
					kind: "room-picker"
				});
			},
			onBack: () => {
				p === "append" ? (y(S), f({
					intent: p,
					kind: "room-picker"
				})) : i();
			},
			onEdit: (e) => f({
				draft: e.step,
				draftId: e.draftId,
				kind: "task-settings"
			}),
			onRemove: (e) => _((t) => t.filter((t) => t.draftId !== e)),
			onReorder: (e) => {
				let t = new Map(g.map((e) => [e.draftId, e]));
				_(e.flatMap((e) => {
					let n = t.get(e);
					return n ? [n] : [];
				}));
			},
			onSubmit: () => void O()
		}) : null;
	})(), E && /* @__PURE__ */ Y(Eh, {
		busy: l,
		cancelLabel: a("Keep"),
		confirmLabel: a("Remove"),
		title: a("Delete favorite?"),
		description: a("“{name}” will be removed for everyone.", { name: E.name }),
		container: r,
		open: b,
		onOpenChange: x,
		onConfirm: async () => {
			let e = await o.deleteFavorite(E);
			x(!1), e && i();
		}
	})] });
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/switch/root/SwitchRootContext.mjs
J();
var A0 = /*#__PURE__*/ Be(void 0), j0 = "data-checked", M0 = "data-unchecked", N0 = {
	...jd,
	checked(e) {
		return e ? { [j0]: "" } : { [M0]: "" };
	}
};
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/switch/root/SwitchRoot.mjs
J();
var P0 = /*#__PURE__*/ Bt(function(e, t) {
	let { checked: n, className: r, defaultChecked: i, "aria-labelledby": a, form: o, id: s, inputRef: c, name: l, nativeButton: u = !1, onCheckedChange: d, readOnly: f = !1, required: p = !1, disabled: m = !1, render: h, uncheckedValue: g, value: _, style: v, ...y } = e, { clearErrors: b } = sf(), { state: x, setTouched: S, setDirty: C, validityData: w, setFilled: T, validationMode: E, disabled: D, name: O, validation: k } = Nd(), { labelId: A } = Ld(), j = D || m, M = O ?? l, N = G(null), P = Nr(N, c, k.inputRef), F = G(null), I = Cf(j, F), ee = Fd(), L = Rd({ id: s }), te = u ? void 0 : L, [R, z] = Hr({
		controlled: n,
		default: !!i,
		name: "Switch",
		state: "checked"
	});
	Pd(F, ee, R, void 0, !j, l), X(() => {
		T(R);
	}, [R, T]), cf(R, () => {
		b(M), C(R !== w.initialValue), k.change(R);
	});
	let { getButtonProps: B, buttonRef: ne } = jf({
		disabled: j,
		native: u
	}), re = bm(a, A, N, !u, te, y["aria-label"]), V = {
		id: u ? L : ee,
		role: "switch",
		"aria-checked": R,
		"aria-readonly": f || void 0,
		"aria-required": p || void 0,
		"aria-labelledby": re,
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
			t && Af(t, e);
		}
	}, ie = {
		...k.getValidationProps(j),
		checked: R,
		disabled: j,
		form: o,
		id: te,
		name: M,
		required: p,
		style: M ? Ar : kr,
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
			let t = e.currentTarget.checked, n = $(go, e.nativeEvent);
			d?.(t, n), n.isCanceled || z(t);
		},
		onClick(e) {
			e.stopPropagation();
		},
		onFocus() {
			F.current?.focus();
		},
		..._ === void 0 ? xi : { value: _ }
	}, ae = K(() => ({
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
	]), oe = Ac("span", e, {
		state: ae,
		ref: [
			t,
			F,
			ne
		],
		props: [
			V,
			y,
			B,
			(e) => k.getValidationProps(j, e)
		],
		stateAttributesMapping: N0
	});
	return /*#__PURE__*/ Y(A0.Provider, {
		value: ae,
		children: [
			oe,
			!R && M && g !== void 0 && /*#__PURE__*/ Y("input", {
				type: "hidden",
				form: o,
				name: M,
				value: g,
				disabled: j
			}),
			/*#__PURE__*/ Y("input", {
				...ie,
				suppressHydrationWarning: !0
			})
		]
	});
});
// src/components/Switch.tsx
J();
var F0 = (e) => {
	let { ariaLabel: t, checked: n, className: r, disabled: i = !1, onChange: a } = e;
	return /* @__PURE__ */ Y(P0, {
		"aria-label": t,
		checked: n,
		className: ["ha-vacuum-scheduler-toggle-switch", r].filter(Boolean).join(" "),
		disabled: i,
		onCheckedChange: a
	});
};
J(), It();
var I0 = t0, L0 = (e) => {
	let t = Gn(), { disabled: n, onChange: r, value: i } = e;
	return /* @__PURE__ */ Y(ym, {
		className: "ha-vacuum-scheduler-strategy-field",
		disabled: n,
		label: t("Execution"),
		options: I0.map((e) => ({
			...e,
			label: t(e.label)
		})),
		value: i,
		onChange: r
	});
}, R0 = ({ showHeading: e = !0 }) => {
	let t = Gn(), { actions: n } = Er(), r = Dr((e) => e.loading), i = Dr((e) => e.schedulerState?.mop_after_vacuum_strategy ?? "per_room"), a = q((e) => {
		n.updateMopAfterVacuumStrategy(e);
	}, [n]);
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "mop-strategy-section",
		children: [e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-section-head",
			children: /* @__PURE__ */ Y("h3", { children: t("Preferences") })
		}) : null, /* @__PURE__ */ Y(L0, {
			disabled: r,
			value: i,
			onChange: a
		})]
	});
};
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/stringifyLocale.mjs
function z0(e) {
	return Array.isArray(e) ? e.map((e) => z0(e)).join(",") : e == null ? "" : String(e);
}
// node_modules/.pnpm/@base-ui+utils@0.5.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@11.3.0__@types+react@19.3.3/node_modules/@base-ui/utils/formatNumber.mjs
var B0 = /* @__PURE__ */ new Map();
function V0(e, t) {
	let n = JSON.stringify({
		locale: z0(e),
		options: t
	}), r = B0.get(n);
	if (r) return r;
	let i = new Intl.NumberFormat(e, t);
	return B0.set(n, i), i;
}
function H0(e, t, n) {
	return e == null ? "" : V0(t, n).format(e);
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/root/NumberFieldRootContext.mjs
J();
var U0 = /*#__PURE__*/ Be(void 0);
function W0() {
	let e = dt(U0);
	if (e === void 0) throw Error(Zr(43));
	return e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/utils/stateAttributesMapping.mjs
var G0 = {
	inputValue: () => null,
	value: () => null,
	...jd
}, K0 = "零〇一二三四五六七八九", q0 = /[٠-٩۰-۹０-９]/g, J0 = /[零〇一二三四五六七八九]/g, Y0 = [
	"%",
	"٪",
	"％",
	"﹪"
], X0 = ["‰", "؉"], Z0 = /[%٪％﹪]/, Q0 = /[‰؉]/, $0 = /[%٪％﹪]/g, ev = /[‰؉]/g, tv = /[٠-٩۰-۹]/, nv = /[零〇一二三四五六七八九]/, rv = /[0-9٠-٩۰-۹０-９零〇一二三四五六七八九]/;
function iv(e) {
	return rv.test(e);
}
var av = [
	".",
	",",
	"．",
	"，",
	"٫",
	"٬"
], ov = /\p{Zs}/u, sv = /\p{Cf}/u, cv = /\p{Cf}/gu, lv = [
	"+",
	"＋",
	"﹢"
], uv = [
	"-",
	"−",
	"－",
	"‒",
	"–",
	"—",
	"﹣"
], dv = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function fv(e, t) {
	let [n, r = "0"] = String(e).split("e");
	return Number(`${n}e${Number(r) + t}`);
}
var pv = /[-−－‒–—﹣]/gu, mv = /[+＋﹢]/gu, hv = /[-−－‒–—﹣]/, gv = /[+＋﹢]/, _v = 11111.1;
function vv(e, t) {
	return V0(e, t).formatToParts(_v);
}
function yv(e, t) {
	let n = vv(e, t), r = {};
	n.forEach((e) => {
		r[e.type] = e.value;
	});
	let i = ".";
	return V0(e).formatToParts(.1).forEach((e) => {
		e.type === "decimal" && (i = e.value);
	}), {
		...r,
		decimal: i
	};
}
function bv(e, t, n) {
	let r = e.replace(cv, "").trim();
	r = r.replace(pv, "-").replace(mv, "+");
	let i = !1, a = (e, t) => (t === "-" && (i = !0), "");
	r = r.replace(/([+-])\s*$/, a).replace(/^\s*([+-])/, a);
	let o = t;
	o === void 0 && (tv.test(r) ? o = "ar" : nv.test(r) && (o = "zh"));
	let { group: s, decimal: c, currency: l, exponentSeparator: u } = yv(o, n), d = V0(o, n).formatToParts(1).filter((e) => e.type === "unit").map((e) => dv(e.value)), f = d.length ? new RegExp(d.join("|"), "g") : null, p = null;
	s && (p = /\p{Zs}/u.test(s) ? /\p{Zs}/gu : s === "'" || s === "’" ? /['’]/g : new RegExp(dv(s), "g"));
	let m = [
		[p, ""],
		[new RegExp(dv(c), "g"), "."],
		[/[．٫]/g, "."],
		[/[，٬]/g, ""],
		[l ? new RegExp(dv(l), "g") : null, ""],
		[f, ""],
		[$0, ""],
		[ev, ""],
		[u ? new RegExp(dv(u), "g") : null, "e"],
		[q0, (e) => String(e.charCodeAt(0) % 16)],
		[J0, (e) => String(Math.max(K0.indexOf(e) - 1, 0))]
	].reduce((e, [t, n]) => t ? e.replace(t, n) : e, r), h = m.lastIndexOf(".");
	if (h !== -1 && (m = `${m.slice(0, h).replace(/\./g, "")}.${m.slice(h + 1).replace(/\./g, "")}`), /^[-+]?Infinity$/i.test(r) || r.includes("∞")) return null;
	let g = (i ? "-" : "") + m, _ = parseFloat(g), v = n?.style, y = v === "unit" && n?.unit === "percent", b = Z0.test(e) || v === "percent";
	return Q0.test(e) ? _ = fv(_, -3) : !y && b && (_ = fv(_, -2)), Number.isFinite(_) ? _ : null;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/utils/validate.mjs
var xv = 1e-10, Sv = 1e-10;
function Cv(e) {
	return e?.maximumFractionDigits != null || e?.minimumFractionDigits != null || e?.maximumSignificantDigits != null || e?.minimumSignificantDigits != null || e?.roundingIncrement != null || e?.roundingMode != null || e?.roundingPriority != null;
}
function wv(e, t) {
	if (!Number.isFinite(e)) return e;
	if (!Cv(t)) {
		let t = parseFloat(e.toPrecision(15));
		return Math.abs(t - e) <= Math.min(2 ** -52 * Math.max(1, Math.abs(e)), Sv) ? t : e;
	}
	let n = V0("en-US", {
		...t,
		signDisplay: "auto",
		currencySign: "standard",
		notation: t.notation === "compact" ? "standard" : t.notation,
		useGrouping: !1
	}), r = n.format(e), i = bv(r, "en-US", t);
	return i === null ? e : n.format(i) === r ? i : e;
}
function Tv(e, t, n, r) {
	let i = Math.abs(n), a = Math.sign(n), o = i * xv * a, s = e - t + o;
	return r ? t + Math.round(s / n) * n : t + (a > 0 ? Math.floor(s / i) : Math.ceil(s / i)) * i;
}
function Ev(e, t, n, r, i, a, o, s, c) {
	if (e === null) return e;
	let l = e;
	if (t != null && o && t !== 0 && (l = Tv(l, s || n === -(2 ** 53 - 1) ? i : n, t, s)), c && (l = ff(l, n, r)), t == null && !Cv(a)) return l;
	let u = wv(l, a);
	return c ? ff(u, n, r) : u;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/root/NumberFieldRoot.mjs
J();
var Dv = /*#__PURE__*/ Bt(function(e, t) {
	let { id: n, min: r, max: i, smallStep: a = .1, step: o = 1, largeStep: s = 10, required: c = !1, disabled: l = !1, readOnly: u = !1, form: d, name: f, defaultValue: p = null, value: m, onValueChange: h, onValueCommitted: g, allowWheelScrub: _ = !1, snapOnStep: v = !1, allowOutOfRange: y = !1, format: b, locale: x, render: S, className: C, inputRef: w, style: T, ...E } = e, { setDirty: D, validityData: O, disabled: k, setFilled: A, name: j, state: M, validation: N } = Nd(), { clearErrors: P } = sf(), F = k || l, I = j ?? f, ee = o === "any" ? 1 : o, [L, te] = U(!1), R = r ?? -(2 ** 53 - 1), z = i ?? 2 ** 53 - 1, B = r ?? 0, ne = b?.style, re = G(null), V = Nr(w, N.inputRef), ie = Rd({ id: n }), [ae, oe] = Hr({
		controlled: m,
		default: p,
		name: "NumberField",
		state: "value"
	}), se = Jr(ae);
	X(() => {
		A(ae !== null);
	}, [A, ae]);
	let ce = Zi(), le = Jr(b), ue = G(!1), de = Z((e, t) => {
		ue.current = !1, g?.(e, t);
	}), fe = G(!0), pe = G(null), [me, he] = U(() => H0(ae, x, b)), [ge, _e] = U("numeric"), ve = Z(() => {
		let e = vv(x, b), t = new Set(av), n = (e) => e.forEach((e) => t.add(e)), r = e.find((e) => e.type === "decimal")?.value ?? yv(x, b).decimal;
		t.add(r), e.forEach((e) => {
			e.type !== "integer" && e.type !== "fraction" && e.type !== "exponentInteger" && e.type !== "compact" && (n(Array.from(e.value)), ov.test(e.value) && t.add(" "));
		});
		let i = ne === "percent" || ne === "unit" && b?.unit === "percent", a = ne === "percent" || ne === "unit" && b?.unit === "permille";
		return i && n(Y0), a && n(X0), n(lv), (R < 0 || y) && n(uv), t;
	}), ye = Z((e) => e?.altKey ? a : e?.shiftKey ? s : ee), be = Z((e, t) => {
		let n = t.event, r = t.direction, i = t.reason.startsWith("input-") || t.reason === "none", a = !y || !i, o = Ev(e, r ? ye(n) * r : void 0, R, z, B, le.current, v, n?.altKey ?? !1, a), s = o !== ae || i && (e !== ae || fe.current === !1);
		if (s) {
			if (h?.(o, t), t.isCanceled) return !1;
			oe(o), D(o !== O.initialValue), ue.current = !0;
		}
		return pe.current = o, fe.current && he(H0(o, x, b)), ce(), s;
	}), xe = Z((e, { direction: t, currentValue: n, event: r, reason: i }) => {
		let a = n ?? se.current, o = r;
		return typeof a == "number" ? be(a + e * t, $(i, o, void 0, { direction: t })) : be(0, $(i, o));
	});
	X(function() {
		if (!fe.current) return;
		let e = H0(ae, x, b);
		e !== me && he(e);
	}), X(function() {
		if (!fa) return;
		let e = "text";
		R >= 0 && (e = "decimal"), _e(e);
	}, [R]);
	let Se = Z(() => {
		let e = re.current;
		if (!e) return;
		let t = e.value.length;
		e.setSelectionRange(t, t), e.focus();
	});
	W(function() {
		let e = re.current;
		if (F || u || !_ || !e) return;
		function t(e) {
			if (e.ctrlKey || Ea(Yi(re.current)) !== re.current) return;
			let t = Math.abs(e.deltaX) > Math.abs(e.deltaY), n = e.shiftKey && t ? e.deltaX : e.deltaY;
			if (n === 0 || !e.shiftKey && t) return;
			e.preventDefault(), fe.current = !0;
			let r = ye(e);
			xe(r, {
				direction: n > 0 ? -1 : 1,
				event: e,
				reason: "wheel"
			}) && de(pe.current, ho(No, e));
		}
		return Xi(e, "wheel", t);
	}, [
		_,
		xe,
		F,
		u,
		ye,
		de,
		pe,
		se
	]);
	let Ce = K(() => ({
		...M,
		disabled: F,
		readOnly: u,
		required: c,
		value: ae,
		inputValue: me,
		scrubbing: L
	}), [
		M,
		F,
		u,
		c,
		ae,
		me,
		L
	]), we = K(() => ({
		inputRef: re,
		focusInput: Se,
		minWithDefault: R,
		maxWithDefault: z,
		id: ie,
		setValue: be,
		incrementValue: xe,
		getStepAmount: ye,
		allowInputSyncRef: fe,
		formatOptionsRef: le,
		valueRef: se,
		lastChangedValueRef: pe,
		hasPendingCommitRef: ue,
		name: I,
		nameProp: f,
		inputMode: ge,
		getAllowedNonNumericKeys: ve,
		min: r,
		max: i,
		setInputValue: he,
		locale: x,
		setIsScrubbing: te,
		state: Ce,
		onValueCommitted: de
	}), [
		re,
		Se,
		R,
		z,
		ie,
		be,
		xe,
		ye,
		le,
		se,
		I,
		f,
		ge,
		ve,
		r,
		i,
		he,
		x,
		Ce,
		de
	]), Te = Ac("div", e, {
		ref: t,
		state: Ce,
		props: E,
		stateAttributesMapping: G0
	});
	return /*#__PURE__*/ Y(U0.Provider, {
		value: we,
		children: [Te, /*#__PURE__*/ Y("input", {
			...N.getValidationProps(F, {
				onFocus() {
					Se();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || F || u) return;
					let t = e.currentTarget.valueAsNumber, n = Number.isNaN(t) ? null : t, r = $(go, e.nativeEvent);
					be(n, r), P(I), N.change(pe.current ?? n);
				}
			}),
			ref: V,
			type: "number",
			form: d,
			name: I,
			value: ae ?? "",
			min: r,
			max: i,
			step: o,
			disabled: F,
			readOnly: u,
			required: c,
			"aria-hidden": !0,
			tabIndex: -1,
			style: I ? Ar : kr,
			suppressHydrationWarning: !0
		})]
	});
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/group/NumberFieldGroup.mjs
J();
var Ov = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { state: o } = W0();
	return Ac("div", e, {
		ref: t,
		state: o,
		props: [{ role: "group" }, a],
		stateAttributesMapping: G0
	});
}), kv = 0, Av = class e extends ia {
	static create() {
		return new e();
	}
	start(e, t) {
		this.clear(), this.currentId = setInterval(() => {
			t();
		}, e);
	}
	clear = () => {
		this.currentId !== kv && (clearInterval(this.currentId), this.currentId = kv);
	};
};
function jv() {
	let e = Mr(Av.create).current;
	return Qi(e.disposeEffect), e;
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/internals/usePressAndHold.mjs
J();
var Mv = 60, Nv = 400, Pv = 8, Fv = 50, Iv = 3;
function Lv(e) {
	return e === "touch" || e === "pen";
}
function Rv(e) {
	let { disabled: t, tick: n, onStop: r, tickDelay: i = Mv, startDelay: a = Nv, scrollDistance: o = Pv, elementRef: s } = e, c = aa(), l = jv(), u = aa(), d = G(!1), f = G(0), p = G({
		x: 0,
		y: 0
	}), m = G(!1), h = G(!1), g = G(""), _ = G(yi), v = G(yi), y = Z(() => {
		u.clear(), c.clear(), l.clear(), _.current(), f.current = 0;
	});
	function b(e) {
		y();
		let t = s.current;
		if (!t) return;
		let o = Ti(t);
		function u(e) {
			e.preventDefault();
		}
		_.current = Xi(o, "contextmenu", u), v.current(), v.current = Xi(o, "pointerup", (e) => {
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
				}, Lv(e.pointerType) ? u.start(Fv, () => {
					let t = f.current;
					f.current = 0, d.current && t < Iv ? (b(e.nativeEvent), h.current = !0) : (h.current = !1, y());
				}) : (e.preventDefault(), b(e.nativeEvent)));
			},
			onPointerUp(e) {
				Lv(e.pointerType) && (d.current = !1);
			},
			onPointerMove(e) {
				if (t || !Lv(e.pointerType) || !d.current) return;
				f.current += 1;
				let { x: n, y: r } = p.current, i = n - e.clientX, a = r - e.clientY;
				i ** 2 + a ** 2 > o ** 2 && y();
			},
			onMouseEnter(e) {
				e.defaultPrevented || t || !d.current || m.current || Lv(g.current) || b(e.nativeEvent);
			},
			onMouseLeave() {
				m.current || y();
			},
			onMouseUp() {
				m.current || y();
			}
		},
		shouldSkipClick: Z((e) => e.defaultPrevented ? !0 : Lv(g.current) ? h.current : e.detail !== 0)
	};
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/root/useNumberFieldStepperButton.mjs
var zv = {
	WebkitUserSelect: "none",
	userSelect: "none"
};
function Bv(e, t, n) {
	let { render: r, className: i, disabled: a = !1, nativeButton: o = !0, style: s, ...c } = e, { allowInputSyncRef: l, formatOptionsRef: u, getStepAmount: d, id: f, incrementValue: p, inputRef: m, focusInput: h, maxWithDefault: g, minWithDefault: _, setValue: v, state: y, valueRef: b, locale: x, lastChangedValueRef: S, onValueCommitted: C } = W0(), { disabled: w, readOnly: T, value: E, inputValue: D } = y, O = a || w || E != null && (n ? E >= g : E <= _), k = n ? Co : wo;
	function A(e) {
		let t = !l.current;
		if (l.current = !0, !t) {
			S.current = b.current;
			return;
		}
		let n = bv(D, x, u.current);
		if (n !== null) {
			let t = $(k, e);
			v(n, t), t.isCanceled || (b.current = n);
		}
	}
	let { pointerHandlers: j, shouldSkipClick: M } = Rv({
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
			C(t, ho(k, e));
		}
	}), N = {
		disabled: O,
		"aria-label": n ? "Increase" : "Decrease",
		"aria-controls": f,
		tabIndex: -1,
		style: zv,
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
			a !== i && C(a, ho(k, e.nativeEvent));
		},
		onPointerDown(e) {
			e.defaultPrevented || T || e.button || O || (A(e.nativeEvent), S.current = null, Lv(e.pointerType) || h(), j.onPointerDown(e));
		}
	}, { getButtonProps: P, buttonRef: F } = jf({
		disabled: O || T,
		native: o,
		focusableWhenDisabled: !0
	}), I = {
		...y,
		disabled: O
	};
	return Ac("button", e, {
		ref: [t, F],
		state: I,
		props: [
			N,
			c,
			P
		],
		stateAttributesMapping: G0
	});
}
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/increment/NumberFieldIncrement.mjs
J();
var Vv = /*#__PURE__*/ Bt(function(e, t) {
	return Bv(e, t, !0);
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/decrement/NumberFieldDecrement.mjs
J();
var Hv = /*#__PURE__*/ Bt(function(e, t) {
	return Bv(e, t, !1);
});
// node_modules/.pnpm/@base-ui+react@1.9.0_@preact+compat@18.3.2_preact@11.3.0__@preact+compat@18.3.2_preact@_b63ec943279d1e69b9f82e76a3d245eb/node_modules/@base-ui/react/number-field/input/NumberFieldInput.mjs
J();
var Uv = /* @__PURE__ */ new Set([
	"Backspace",
	"Delete",
	"ArrowLeft",
	"ArrowRight",
	"Tab",
	"Enter",
	"Escape"
]), Wv = /*#__PURE__*/ Bt(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, { allowInputSyncRef: o, formatOptionsRef: s, getAllowedNonNumericKeys: c, getStepAmount: l, id: u, incrementValue: d, inputMode: f, max: p, min: m, name: h, nameProp: g, setValue: _, state: v, setInputValue: y, locale: b, inputRef: x, onValueCommitted: S, lastChangedValueRef: C, hasPendingCommitRef: w, valueRef: T } = W0(), { disabled: E, readOnly: D, required: O, value: k, inputValue: A } = v, { clearErrors: j } = sf(), { validationMode: M, setTouched: N, invalid: P, shouldValidateOnChange: F, validation: I } = Nd(), { labelId: ee } = Ld(), L = Cf(E, x), te = G(!1), R = G(null);
	return Pd(x, u, k, void 0, !E, g), X(() => {
		if (R.current != null) {
			let e = R.current;
			R.current = null, x.current?.setSelectionRange(e, e);
		}
	}), cf(k, () => {
		j(h), te.current && !F() ? te.current = !1 : I.change(k);
	}), Ac("input", e, {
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
						let r = $(Eo, e.nativeEvent);
						if (_(null, r), r.isCanceled) return;
						M === "onBlur" && I.commit(null), (t || n || k !== null) && S(null, ho(Eo, e.nativeEvent));
						return;
					}
					let r = s.current, i = bv(A, b, r);
					if (i === null) return;
					let a = Cv(r), c;
					c = !t && !a ? k : a ? wv(i, r) : i;
					let l = ho(Do, e.nativeEvent), u = k !== c, d = t || u || n, f = c;
					if (u) {
						let t = $(Do, e.nativeEvent);
						if (te.current = !0, _(c, t), t.isCanceled) {
							te.current = !1;
							return;
						}
						f = C.current, f === k && (te.current = !1);
					}
					M === "onBlur" && I.commit(f), d && S(f, l);
					let p = H0(f, b, r);
					A !== p && y(p);
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented) return;
					o.current = !1;
					let t = e.currentTarget.value;
					if (t.trim() === "") {
						y(t), _(null, $(Eo, e.nativeEvent));
						return;
					}
					let n = c();
					if (!Array.from(t).every((e) => iv(e) || hv.test(e) || n.has(e) || sv.test(e))) return;
					let r = bv(t, b, s.current);
					y(t), r !== null && _(r, $(To, e.nativeEvent));
				},
				onKeyDown(e) {
					if (e.defaultPrevented || D || E) return;
					let t = e.nativeEvent, n = !o.current, r = c(), i = r.has(e.key), { decimal: a, currency: u, percentSign: f } = yv(b, s.current), h = e.currentTarget.selectionStart, g = e.currentTarget.selectionEnd, v = h === 0 && g === A.length, y = (e) => h != null && g != null && e >= h && e < g;
					[[hv, pv], [gv, mv]].forEach(([t, n]) => {
						if (t.test(e.key) && Array.from(r).some((e) => t.test(e))) {
							let e = A.search(n), t = e !== -1 && y(e);
							i = !(hv.test(A) || gv.test(A)) || v || t;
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
					let x = Uv.has(e.key), w = e.key === "ArrowUp" || e.key === "ArrowDown";
					if (e.which === 229 || e.altKey && !w || e.ctrlKey || e.metaKey || i || iv(e.key) || x) return;
					let O = null;
					if (e.key === "Home" && m != null ? O = m : e.key === "End" && p != null && (O = p), e.key.length > 1 && !w && O === null) return;
					let k = n ? bv(A, b, s.current) : null, j = l(e);
					e.preventDefault(), e.stopPropagation();
					let M = ho(Mo, t), N = !1;
					(w || O !== null) && (o.current = !0), w ? (n || (C.current = T.current), N = d(j, {
						direction: e.key === "ArrowUp" ? 1 : -1,
						currentValue: k,
						event: t,
						reason: Mo
					})) : O !== null && (N = _(O, $(Mo, t))), N && S(C.current, M);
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
					let n = e.currentTarget, r = n.selectionStart, i = n.selectionEnd, a = A.slice(0, r) + t + A.slice(i), c = bv(a, b, s.current);
					c !== null && (o.current = !1, R.current = r + t.length, _(c, $(Oo, e.nativeEvent)), y(a));
				}
			},
			a,
			(e) => I.getValidationProps(E, e)
		],
		stateAttributesMapping: G0
	});
});
J(), It();
var Gv = (e) => {
	let { ariaLabel: t, className: n, decrementLabel: r, disabled: i = !1, incrementLabel: a, max: o, min: s, onChange: c, step: l = 1, value: u } = e, [d, f] = U(), p = q((e) => {
		f(void 0), e !== null && e !== u && c(e);
	}, [c, u]);
	return /* @__PURE__ */ Y(Dv, {
		className: "ha-vacuum-scheduler-number-stepper-root",
		disabled: i,
		max: o,
		min: s,
		step: l,
		value: d === void 0 ? u : d,
		onValueChange: f,
		onValueCommitted: p,
		children: /* @__PURE__ */ Y(Ov, {
			className: n,
			children: [
				/* @__PURE__ */ Y(rh, {
					content: r,
					children: /* @__PURE__ */ Y(Hv, {
						"aria-label": r,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:minus" })
					})
				}),
				/* @__PURE__ */ Y(Wv, { "aria-label": t }),
				/* @__PURE__ */ Y(rh, {
					content: a,
					children: /* @__PURE__ */ Y(Vv, {
						"aria-label": a,
						children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:plus" })
					})
				})
			]
		})
	});
}, Kv = [{
	content: 1,
	title: "1 mop pass",
	value: "1"
}, {
	content: 2,
	title: "2 mop passes",
	value: "2"
}], qv = {
	1: 1,
	2: 2
}, Jv = {
	1: "1",
	2: "2"
}, Yv = (e) => {
	let t = Gn(), { room: n, loading: r = !1, onUpdateRoom: i, onUpdateRoomValue: a } = e;
	return /* @__PURE__ */ Y("article", {
		className: "ha-vacuum-scheduler-room-settings",
		children: [/* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-room-head",
			children: [/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-checkbox-row ha-vacuum-scheduler-room-title",
				children: /* @__PURE__ */ Y("span", { children: n.name })
			}), /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-room-head-actions",
				children: /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-room-settings-meta",
					children: [/* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("small", { children: t("Next") }), /* @__PURE__ */ Y("strong", { children: t(r0(n.next_clean)) })] }), /* @__PURE__ */ Y("span", { children: [/* @__PURE__ */ Y("small", { children: t("Last") }), /* @__PURE__ */ Y("strong", { children: t(r0(n.last_cleaned)) })] })]
				})
			})]
		}), /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-room-controls",
			children: [
				/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-room-schedule-field",
					children: [/* @__PURE__ */ Y("span", {
						className: "ha-vacuum-scheduler-control-label",
						children: t("Automation")
					}), /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-room-schedule-control",
						children: [
							/* @__PURE__ */ Y(F0, {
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
							/* @__PURE__ */ Y(Gv, {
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
				}),
				/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-field ha-vacuum-scheduler-mode-field",
					children: [/* @__PURE__ */ Y("span", {
						className: "ha-vacuum-scheduler-control-label",
						children: t("Mode")
					}), /* @__PURE__ */ Y(D0, {
						className: "ha-vacuum-scheduler-mode-segments",
						ariaLabel: `${n.name} · ${t("cleaning mode")}`,
						disabled: r,
						options: Z1.map((e) => ({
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
					}), /* @__PURE__ */ Y(D0, {
						ariaLabel: `${n.name} · ${t("repeat count")}`,
						disabled: r,
						options: Q1.map((e) => ({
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
					}), /* @__PURE__ */ Y(D0, {
						ariaLabel: `${n.name} · ${t("suction level")}`,
						disabled: r,
						options: $1.map((e) => ({
							content: /* @__PURE__ */ Y(_e, { children: [/* @__PURE__ */ Y("ha-icon", { icon: e.icon }), /* @__PURE__ */ Y("span", { children: e.value })] }),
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
					}), /* @__PURE__ */ Y(D0, {
						ariaLabel: `${n.name} · ${t("water level")}`,
						disabled: r,
						options: e0.map((e) => ({
							content: /* @__PURE__ */ Y(_e, { children: [/* @__PURE__ */ Y("ha-icon", { icon: e.icon }), /* @__PURE__ */ Y("span", { children: e.value })] }),
							title: t(e.label),
							value: String(e.value)
						})),
						value: String(n.water_volume),
						onChange: (e) => {
							a(n, "water_volume", Number(e));
						}
					})]
				}),
				/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-compact-field",
					children: [/* @__PURE__ */ Y("span", {
						className: "ha-vacuum-scheduler-control-label",
						children: t("Mop passes")
					}), /* @__PURE__ */ Y(D0, {
						ariaLabel: `${n.name} · ${t("mop passes")}`,
						disabled: r || n.cleaning_mode === "vacuum",
						options: Kv.map((e) => ({
							...e,
							title: e.title && t(e.title)
						})),
						value: Jv[n.mop_passes],
						onChange: (e) => {
							Array.isArray(e) || i(n, { mop_passes: qv[e] });
						}
					})]
				}),
				/* @__PURE__ */ Y("button", {
					className: "ha-vacuum-scheduler-action-button",
					type: "button",
					disabled: r,
					onClick: e.onMarkRoomClean,
					children: t("Mark as cleaned manually")
				})
			]
		})]
	});
};
// src/sections/ScheduleSection.tsx
It();
var Xv = ({ item: e, busy: t, onToggleDay: n, onToggleEnabled: r, onTimeChange: i, onRemove: a, onFocusSelect: o }) => {
	let s = Gn(), { attributes: c, listeners: l, setActivatorNodeRef: u, setNodeRef: d, transform: f, transition: p } = H1({ id: e.id }), m = e.days, [h, g] = U(), _ = (t) => {
		let n = n0(e.time, t);
		return {
			value: h?.part === t ? h.value : n,
			onChange: (e) => g({
				part: t,
				value: e.currentTarget.value
			}),
			onKeyDown: (e) => {
				e.key === "Enter" && e.currentTarget.blur();
			},
			onBlur: (r) => {
				let a = r.currentTarget.value;
				g(void 0), a !== n && /^\d{1,2}$/.test(a) && i(e.id, t, a);
			}
		};
	}, v = {
		transform: eg.Transform.toString(f),
		transition: p
	}, y = (t) => {
		if (!Array.isArray(t) || !t.length) return;
		let r = X1.map(([e]) => e).find((e) => m.includes(e) !== t.includes(e)) ?? null;
		r !== null && n(e.id, r);
	};
	return /* @__PURE__ */ Y("li", {
		ref: d,
		style: v,
		className: "ha-vacuum-scheduler-schedule-item",
		children: [
			/* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-drag-handle",
				ref: u,
				...c,
				...l,
				type: "button",
				"aria-label": `${s("Reorder schedule")} ${e.time}`,
				children: /* @__PURE__ */ Y("ha-icon", { icon: "mdi:drag" })
			}),
			/* @__PURE__ */ Y(F0, {
				ariaLabel: s("Schedule enabled"),
				className: "ha-vacuum-scheduler-schedule-enabled",
				disabled: t,
				checked: e.enabled,
				onChange: (t) => r(e.id, t)
			}),
			/* @__PURE__ */ Y(D0, {
				ariaLabel: s("Schedule days"),
				className: "ha-vacuum-scheduler-schedule-days",
				disabled: t,
				multiple: !0,
				options: X1.map(([e, t]) => ({
					content: s(t),
					value: e
				})),
				value: m,
				onChange: y
			}),
			/* @__PURE__ */ Y("fieldset", {
				className: "ha-vacuum-scheduler-schedule-time",
				"aria-label": s("Schedule time"),
				children: [
					/* @__PURE__ */ Y("input", {
						"aria-label": s("Schedule hour"),
						disabled: t,
						inputMode: "numeric",
						maxLength: 2,
						pattern: "[0-9]*",
						type: "text",
						onFocus: o,
						..._("hour")
					}),
					/* @__PURE__ */ Y("span", { children: ":" }),
					/* @__PURE__ */ Y("input", {
						"aria-label": s("Schedule minute"),
						disabled: t,
						inputMode: "numeric",
						maxLength: 2,
						pattern: "[0-9]*",
						type: "text",
						onFocus: o,
						..._("minute")
					})
				]
			}),
			/* @__PURE__ */ Y(rh, {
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
}, Zv = ({ showHeading: e = !0 }) => {
	let t = Gn(), { actions: n } = Er(), r = Dr((e) => e.schedulerState?.schedule ?? []), i = Dr((e) => e.loading), a = ({ active: e, over: t }) => {
		!i && t && e.id !== t.id && n.schedule.reorderSchedule(String(e.id), String(t.id));
	}, o = q((e, t) => {
		n.schedule.toggleScheduleDay(e, t);
	}, [n]), s = q((e, t) => {
		n.schedule.updateScheduleEnabled(e, t);
	}, [n]), c = q((e, t, r) => {
		n.schedule.updateScheduleTimePart(e, t, r);
	}, [n]), l = q((e) => {
		n.schedule.removeSchedule(e);
	}, [n]), u = q((e) => {
		e.currentTarget.select();
	}, []);
	return /* @__PURE__ */ Y("section", {
		"data-layout-id": "schedule-section",
		children: [e ? /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-section-head",
			children: [/* @__PURE__ */ Y("h3", { children: t("Schedule") }), /* @__PURE__ */ Y(rh, {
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
			children: r.length === 0 ? /* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:calendar-plus" }), /* @__PURE__ */ Y("strong", { children: t("No schedule yet") })]
			}) : /* @__PURE__ */ Y(Y1, {
				onDragEnd: a,
				children: /* @__PURE__ */ Y(P1, {
					items: r.map((e) => e.id),
					strategy: A1,
					children: /* @__PURE__ */ Y("ul", {
						className: "ha-vacuum-scheduler-schedule-rows",
						"aria-label": t("Schedule entries"),
						children: r.map((e) => /* @__PURE__ */ Y(Xv, {
							item: e,
							busy: i,
							onToggleDay: o,
							onToggleEnabled: s,
							onTimeChange: c,
							onRemove: l,
							onFocusSelect: u
						}, e.id))
					})
				})
			})
		})]
	});
};
// src/sections/CleaningPlanSettingsView.tsx
It();
var Qv = ({ busy: e, position: t, room: n }) => {
	let r = Gn(), { attributes: i, listeners: a, setActivatorNodeRef: o, setNodeRef: s, transform: c, transition: l } = H1({
		disabled: e,
		id: n.id
	});
	return /* @__PURE__ */ Y("li", {
		ref: s,
		"aria-label": `${n.name} · ${r("Room position")} ${t}`,
		className: "ha-vacuum-scheduler-timeline-item ha-vacuum-scheduler-settings-order-row",
		style: {
			transform: eg.Transform.toString(c),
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
}, $v = ({ initialTab: e = "rooms", notice: t, onBack: n, onEditFavorite: r }) => {
	let i = Gn(), { actions: a } = Er(), o = Dr((e) => e.schedulerState), s = Dr((e) => e.loading), [c, l] = U(e), [u, d] = U(!1), f = Am(o?.rooms ?? [], o?.room_order ?? []), p = f.map((e) => e.id);
	return u ? /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-view-frame",
		children: [
			/* @__PURE__ */ Y(Oh, {
				onBack: () => d(!1),
				title: i("Reorder rooms")
			}),
			/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-view-scroll",
				children: [t, f.length === 0 ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
					children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-search" }), /* @__PURE__ */ Y("strong", { children: i("No rooms configured") })]
				}) : /* @__PURE__ */ Y(Y1, {
					onDragEnd: (e) => {
						if (s || !e.over || e.active.id === e.over.id) return;
						let t = p.findIndex((t) => t === e.active.id), n = p.findIndex((t) => t === e.over?.id);
						t !== -1 && n !== -1 && a.updateRoomOrder(C1(p, t, n));
					},
					children: /* @__PURE__ */ Y(P1, {
						items: p,
						strategy: A1,
						children: /* @__PURE__ */ Y("ul", {
							"aria-label": i("Room display order"),
							className: "ha-vacuum-scheduler-timeline-list",
							children: f.map((e, t) => /* @__PURE__ */ Y(Qv, {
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
		children: [/* @__PURE__ */ Y(Oh, {
			actions: c === "rooms" && f.length > 1 ? /* @__PURE__ */ Y("button", {
				className: "ha-vacuum-scheduler-action-button",
				type: "button",
				onClick: () => d(!0),
				children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:sort" }), i("Reorder")]
			}) : c === "schedule" ? /* @__PURE__ */ Y(rh, {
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
				/* @__PURE__ */ Y(D0, {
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
						children: f.length === 0 ? /* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-empty ha-vacuum-scheduler-section-empty",
							children: [/* @__PURE__ */ Y("ha-icon", { icon: "mdi:home-search" }), /* @__PURE__ */ Y("strong", { children: i("No rooms configured") })]
						}) : f.map((e) => /* @__PURE__ */ Y(Yv, {
							onMarkRoomClean: () => void a.markRoomClean(e),
							loading: s,
							room: e,
							onUpdateRoom: (e, t) => void a.updateRoom(e, t),
							onUpdateRoomValue: (e, t, n) => void a.updateRoomValue(e, t, n)
						}, e.id))
					})
				}) : c === "schedule" ? /* @__PURE__ */ Y(Zv, { showHeading: !1 }) : /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-settings-preferences",
					children: [
						/* @__PURE__ */ Y("div", {
							className: "ha-vacuum-scheduler-preference-row",
							children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("strong", { children: i("Automation") }), /* @__PURE__ */ Y("span", { children: i("Run enabled schedules automatically") })] }), /* @__PURE__ */ Y(F0, {
								ariaLabel: i("Automatic cleaning"),
								checked: o?.enabled ?? !1,
								disabled: s,
								onChange: (e) => void a.updateGlobal({ enabled: e })
							})]
						}),
						/* @__PURE__ */ Y(R0, { showHeading: !1 }),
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
						}, e.id))
					]
				})
			]
		})]
	});
}, ey = {
	Battery: "mdi:battery",
	Dock: "mdi:ev-station",
	Fan: "mdi:fan",
	Flag: "mdi:flag",
	Mode: "mdi:robot-vacuum",
	"Mop pad": "mdi:water-check",
	State: "mdi:information-outline",
	Water: "mdi:water",
	Error: "mdi:alert-circle"
}, ty = ({ showHeading: e = !0 }) => {
	let t = Gn(), n = c0(Dr((e) => e.schedulerState));
	return /* @__PURE__ */ Y("section", { children: [e ? /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-section-head",
		children: /* @__PURE__ */ Y("h3", { children: t("Vacuum status") })
	}) : null, /* @__PURE__ */ Y("div", {
		className: "ha-vacuum-scheduler-vacuum-status-grid",
		children: n.map(([e, n]) => /* @__PURE__ */ Y("div", {
			className: "ha-vacuum-scheduler-status-chip",
			children: [/* @__PURE__ */ Y("div", {
				className: "ha-vacuum-scheduler-status-chip-label",
				children: [/* @__PURE__ */ Y("ha-icon", { icon: ey[e] ?? "mdi:circle-small" }), /* @__PURE__ */ Y("strong", { children: t(e) })]
			}), /* @__PURE__ */ Y("span", { children: t(n) })]
		}, e))
	})] });
};
J(), It();
function ny(e) {
	let t = e?.trim();
	return t && ![
		"unknown",
		"none",
		"no error"
	].includes(t.toLowerCase()) ? t : void 0;
}
function ry(e) {
	switch (e.status) {
		case "waiting_for_charge": return "Waiting for full charge";
		case "paused":
		case "paused_at_home": return "Paused";
		case "pause_requested": return "Pausing";
		case "home_requested": return "Returning home";
		case "resume_requested": return "Resuming";
		case "running": return e.current_step_id ? "Cleaning" : e.steps.some((e) => e.status === "pending") ? "Preparing next" : "Finishing";
	}
}
var iy = ({ config: e }) => {
	let t = Gn(), { actions: n } = Er(), r = Dr((e) => e.config), i = Dr((e) => e.schedulerState), a = Dr((e) => e.loading || e.connecting), o = Dr((e) => e.errorMessage ?? e.connectionError), s = K(() => e === void 0 ? r : ce(e), [e, r]), [c, l] = U(null), [u, d] = U({ kind: "main" }), f = dt(Rn), [p, m] = U("default"), [h, g] = U([]), [_, v] = U(!1), [y, b] = U(), x = i?.scheduler_id ?? s.selected_scheduler_id ?? "default";
	lt(() => {
		d({ kind: "main" }), v(!1), b(void 0);
	}, [x]);
	let S = Am(i?.rooms ?? [], i?.room_order ?? []), C = new Set(i?.due_room_ids ?? []), w = S.filter((e) => e.due || C.has(e.id)), T = i?.active_run ?? null, E = T?.status === "waiting_for_charge", D = i?.vacuum_status?.battery_level ? `${i.vacuum_status.battery_level}%` : t("battery unknown"), O = ny(i?.vacuum_status?.error), k = (E && O?.toLowerCase() === "low battery" ? void 0 : O) ?? ny(i?.last_error), A = ny(o) ?? k, j = A !== void 0 && y !== A;
	W(() => {
		A || b(void 0);
	}, [A]);
	let M = i?.vacuum_status?.state, N = [t(j ? "Needs attention" : T ? ry(T) : M ?? "Ready"), D].join(" · "), P = i?.enabled ? i.next_scheduled ? new Intl.DateTimeFormat(f, {
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		month: "short"
	}).format(new Date(i.next_scheduled)) : t("Not scheduled") : t("Automation off"), F = i?.dismissed_today;
	lt(() => {
		v(!1), g([]), m("default");
	}, [T?.run_id, x]);
	let I = j ? /* @__PURE__ */ Y(Dh, {
		active: T !== null,
		message: T && k === A ? `${t(A)}. ${t("The queue remains unchanged.")}` : t(A),
		title: t(k === A ? "Vacuum needs attention" : i ? "Action failed" : "Scheduler unavailable"),
		onDismiss: () => {
			o && n.dismissError(), b(A);
		},
		onResume: T && k === A && !a && T.available_actions.includes("resume") ? () => void n.resumeActiveRun() : void 0,
		onSendHome: !a && T?.available_actions.includes("home") ? () => void n.sendVacuumHome() : void 0
	}) : null, ee = (e, t, n = !1) => d({
		kind: "editor",
		request: {
			kind: "favorite",
			steps: e,
			original: t,
			fromSettings: n
		}
	});
	return /* @__PURE__ */ Y("div", {
		ref: l,
		className: "ha-vacuum-scheduler-card ha-vacuum-scheduler-cleaning-plan-card",
		lang: f,
		"data-layout-id": "card-root",
		"data-secondary-view": u.kind === "main" ? void 0 : "true",
		children: [/* @__PURE__ */ Y(nh.Provider, {
			value: c,
			children: u.kind === "main" ? i ? /* @__PURE__ */ Y(_e, { children: [
				/* @__PURE__ */ Y(ih, {
					onOpenSettings: () => d({ kind: "settings" }),
					onOpenStatus: () => d({ kind: "status" }),
					subtitle: N,
					title: s.title ?? t("Vacuum Scheduler")
				}),
				I,
				T ? /* @__PURE__ */ Y(u0, {
					onAddRooms: () => d({
						kind: "editor",
						request: { kind: "append" }
					}),
					onCancel: () => v(!0)
				}) : /* @__PURE__ */ Y(Pm, {
					state: i,
					rooms: S,
					dueRooms: w,
					selected: h,
					mode: p,
					busy: a,
					onSelect: g,
					onMode: m,
					onFavorite: ee,
					onEdit: (e) => d({
						kind: "editor",
						request: {
							kind: "custom",
							steps: e
						}
					})
				}, x),
				T === null ? /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-next-cleanup",
					children: [/* @__PURE__ */ Y("div", { children: [/* @__PURE__ */ Y("span", { children: t("Next cleanup") }), /* @__PURE__ */ Y("strong", { children: P })] }), i.enabled && i.next_scheduled && w.length > 0 ? /* @__PURE__ */ Y("button", {
						className: "ha-vacuum-scheduler-action-button",
						disabled: a || F,
						type: "button",
						onClick: () => void n.dismissToday(),
						children: t(F ? "Skipped today" : "Skip today")
					}) : null]
				}) : null
			] }) : /* @__PURE__ */ Y(_e, { children: [
				/* @__PURE__ */ Y(ih, {
					onOpenSettings: () => d({ kind: "settings" }),
					onOpenStatus: () => d({ kind: "status" }),
					subtitle: t("Scheduler unavailable"),
					title: s.title ?? t("Vacuum Scheduler")
				}),
				I,
				/* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-empty",
					children: t(a ? "Loading" : "Vacuum Scheduler is not configured.")
				})
			] }) : (() => {
				if (u.kind === "status") return /* @__PURE__ */ Y("div", {
					className: "ha-vacuum-scheduler-view-frame",
					children: [/* @__PURE__ */ Y(Oh, {
						onBack: () => d({ kind: "main" }),
						title: t("Vacuum status")
					}), /* @__PURE__ */ Y("div", {
						className: "ha-vacuum-scheduler-view-scroll",
						children: [I, /* @__PURE__ */ Y(ty, { showHeading: !1 })]
					})]
				});
				if (u.kind === "settings") return /* @__PURE__ */ Y($v, {
					initialTab: u.preferences ? "preferences" : "rooms",
					onEditFavorite: (e) => ee(e.steps, e, !0),
					notice: I,
					onBack: () => d({ kind: "main" })
				});
				if (u.kind === "editor") {
					let { request: e } = u;
					return /* @__PURE__ */ Y(k0, {
						request: e,
						orderedRooms: S,
						notice: I,
						card: c,
						onClose: () => d(e.kind === "favorite" && e.fromSettings ? {
							kind: "settings",
							preferences: !0
						} : { kind: "main" })
					}, x);
				}
				return null;
			})()
		}), /* @__PURE__ */ Y(Eh, {
			busy: a,
			cancelLabel: t("Keep cleaning"),
			confirmLabel: t("Cancel cleaning"),
			container: c,
			description: t("The current run will stop and pending queue steps will not be cleaned."),
			open: _,
			title: t("Cancel cleaning?"),
			onConfirm: async () => {
				await n.cancelActiveRun() && v(!1);
			},
			onOpenChange: v
		})]
	});
}, ay = p({
	assertConfig: de,
	styles: qn,
	styleId: "vacuum-scheduler-card",
	disconnected: (e) => {
		e.__reactRoot?.unmount(), e.__vacuumSchedulerStore?.dispose(), delete e.__reactRoot, delete e.__vacuumSchedulerBackend, delete e.__vacuumSchedulerCardConfig, delete e.__vacuumSchedulerStore;
	},
	render: (e, t) => {
		let n = ce(t.config), r = t.hass ?? {};
		!e.__vacuumSchedulerBackend || n.selected_scheduler_id !== e.__vacuumSchedulerCardConfig?.selected_scheduler_id ? (e.__vacuumSchedulerStore?.dispose(), e.__vacuumSchedulerBackend = new mr(r, n), e.__vacuumSchedulerStore = wr(e.__vacuumSchedulerBackend)) : e.__vacuumSchedulerBackend.updateHass(r), e.__vacuumSchedulerCardConfig = n;
		let i = e.querySelector(":scope > div");
		i || (i = document.createElement("div"), e.appendChild(i)), e.__reactRoot ||= Kn(i), e.__reactRoot.render(/* @__PURE__ */ Y(Rn.Provider, {
			value: zn(t.hass),
			children: /* @__PURE__ */ Y("ha-card", {
				"data-layout-id": "card-shell",
				children: /* @__PURE__ */ Y(Tr, {
					store: e.__vacuumSchedulerStore,
					children: /* @__PURE__ */ Y(iy, { config: n }, n.selected_scheduler_id)
				})
			})
		}));
	}
}), oy = class extends ay {
	static getConfigElement() {
		return customElements.get("vacuum-scheduler-card-editor") || customElements.define(Om, km), document.createElement(Om);
	}
	static getStubConfig() {
		return { type: oe };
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
}, sy = {
	description: "Vacuum Scheduler room cadence and Valetudo run control card.",
	documentationURL: "https://github.com/tarik02/ha-vacuum-scheduler-integration",
	name: "Vacuum Scheduler Card",
	type: se
};
u(se, oy), d(sy);
export { se as CARD_TAG_NAME, oe as CARD_TYPE };
