/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const us = globalThis, tc = us.ShadowRoot && (us.ShadyCSS === void 0 || us.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ec = Symbol(), mv = /* @__PURE__ */ new WeakMap();
let yy = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== ec) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (tc && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = mv.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && mv.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Pb = (r) => new yy(typeof r == "string" ? r : r + "", void 0, ec), _y = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((i, n, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[a + 1], r[0]);
  return new yy(e, r, ec);
}, Rb = (r, t) => {
  if (tc) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = us.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, r.appendChild(i);
  }
}, yv = tc ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Pb(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: kb, defineProperty: Eb, getOwnPropertyDescriptor: Ob, getOwnPropertyNames: Nb, getOwnPropertySymbols: Bb, getPrototypeOf: zb } = Object, Br = globalThis, _v = Br.trustedTypes, Fb = _v ? _v.emptyScript : "", Vl = Br.reactiveElementPolyfillSupport, ba = (r, t) => r, Oh = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Fb : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, by = (r, t) => !kb(r, t), bv = { attribute: !0, type: String, converter: Oh, reflect: !1, useDefault: !1, hasChanged: by };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Br.litPropertyMetadata ?? (Br.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let nn = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = bv) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && Eb(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: a } = Ob(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: n, set(o) {
      const s = n == null ? void 0 : n.call(this);
      a == null || a.call(this, o), this.requestUpdate(t, s, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? bv;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ba("elementProperties"))) return;
    const t = zb(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ba("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ba("properties"))) {
      const e = this.properties, i = [...Nb(e), ...Bb(e)];
      for (const n of i) this.createProperty(n, e[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, n] of e) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const n = this._$Eu(e, i);
      n !== void 0 && this._$Eh.set(n, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const n of i) e.unshift(yv(n));
    } else t !== void 0 && e.push(yv(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Rb(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostConnected) == null ? void 0 : i.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostDisconnected) == null ? void 0 : i.call(e);
    });
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    var a;
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const o = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : Oh).toAttribute(e, i.type);
      this._$Em = t, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, o;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const s = i.getPropertyOptions(n), l = typeof s.converter == "function" ? { fromAttribute: s.converter } : ((a = s.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? s.converter : Oh;
      this._$Em = n;
      const u = l.fromAttribute(e, s.type);
      this[n] = u ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, a) {
    var o;
    if (t !== void 0) {
      const s = this.constructor;
      if (n === !1 && (a = this[t]), i ?? (i = s.getPropertyOptions(t)), !((i.hasChanged ?? by)(a, e) || i.useDefault && i.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(s._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: a }, o) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), a !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, o] of n) {
        const { wrapped: s } = o, l = this[a];
        s !== !0 || this._$AL.has(a) || l === void 0 || this.C(a, void 0, o, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((n) => {
        var a;
        return (a = n.hostUpdate) == null ? void 0 : a.call(n);
      }), this.update(e)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var n;
      return (n = i.hostUpdated) == null ? void 0 : n.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
nn.elementStyles = [], nn.shadowRootOptions = { mode: "open" }, nn[ba("elementProperties")] = /* @__PURE__ */ new Map(), nn[ba("finalized")] = /* @__PURE__ */ new Map(), Vl == null || Vl({ ReactiveElement: nn }), (Br.reactiveElementVersions ?? (Br.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Sa = globalThis, Sv = (r) => r, Ts = Sa.trustedTypes, xv = Ts ? Ts.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, Sy = "$lit$", Rr = `lit$${Math.random().toFixed(9).slice(2)}$`, xy = "?" + Rr, Vb = `<${xy}>`, Di = document, Oa = () => Di.createComment(""), Na = (r) => r === null || typeof r != "object" && typeof r != "function", rc = Array.isArray, Hb = (r) => rc(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", Hl = `[ 	
\f\r]`, Vn = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, wv = /-->/g, Mv = />/g, Gr = RegExp(`>|${Hl}(?:([^\\s"'>=/]+)(${Hl}*=${Hl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Tv = /'/g, Cv = /"/g, wy = /^(?:script|style|textarea|title)$/i, $b = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), nt = $b(1), Tn = Symbol.for("lit-noChange"), at = Symbol.for("lit-nothing"), Av = /* @__PURE__ */ new WeakMap(), gi = Di.createTreeWalker(Di, 129);
function My(r, t) {
  if (!rc(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return xv !== void 0 ? xv.createHTML(t) : t;
}
const Gb = (r, t) => {
  const e = r.length - 1, i = [];
  let n, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = Vn;
  for (let s = 0; s < e; s++) {
    const l = r[s];
    let u, h, f = -1, v = 0;
    for (; v < l.length && (o.lastIndex = v, h = o.exec(l), h !== null); ) v = o.lastIndex, o === Vn ? h[1] === "!--" ? o = wv : h[1] !== void 0 ? o = Mv : h[2] !== void 0 ? (wy.test(h[2]) && (n = RegExp("</" + h[2], "g")), o = Gr) : h[3] !== void 0 && (o = Gr) : o === Gr ? h[0] === ">" ? (o = n ?? Vn, f = -1) : h[1] === void 0 ? f = -2 : (f = o.lastIndex - h[2].length, u = h[1], o = h[3] === void 0 ? Gr : h[3] === '"' ? Cv : Tv) : o === Cv || o === Tv ? o = Gr : o === wv || o === Mv ? o = Vn : (o = Gr, n = void 0);
    const c = o === Gr && r[s + 1].startsWith("/>") ? " " : "";
    a += o === Vn ? l + Vb : f >= 0 ? (i.push(u), l.slice(0, f) + Sy + l.slice(f) + Rr + c) : l + Rr + (f === -2 ? s : c);
  }
  return [My(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class Ba {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const s = t.length - 1, l = this.parts, [u, h] = Gb(t, e);
    if (this.el = Ba.createElement(u, i), gi.currentNode = this.el.content, e === 2 || e === 3) {
      const f = this.el.content.firstChild;
      f.replaceWith(...f.childNodes);
    }
    for (; (n = gi.nextNode()) !== null && l.length < s; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const f of n.getAttributeNames()) if (f.endsWith(Sy)) {
          const v = h[o++], c = n.getAttribute(f).split(Rr), d = /([.?@])?(.*)/.exec(v);
          l.push({ type: 1, index: a, name: d[2], strings: c, ctor: d[1] === "." ? Ub : d[1] === "?" ? Yb : d[1] === "@" ? Xb : ol }), n.removeAttribute(f);
        } else f.startsWith(Rr) && (l.push({ type: 6, index: a }), n.removeAttribute(f));
        if (wy.test(n.tagName)) {
          const f = n.textContent.split(Rr), v = f.length - 1;
          if (v > 0) {
            n.textContent = Ts ? Ts.emptyScript : "";
            for (let c = 0; c < v; c++) n.append(f[c], Oa()), gi.nextNode(), l.push({ type: 2, index: ++a });
            n.append(f[v], Oa());
          }
        }
      } else if (n.nodeType === 8) if (n.data === xy) l.push({ type: 2, index: a });
      else {
        let f = -1;
        for (; (f = n.data.indexOf(Rr, f + 1)) !== -1; ) l.push({ type: 7, index: a }), f += Rr.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = Di.createElement("template");
    return i.innerHTML = t, i;
  }
}
function Cn(r, t, e = r, i) {
  var o, s;
  if (t === Tn) return t;
  let n = i !== void 0 ? (o = e._$Co) == null ? void 0 : o[i] : e._$Cl;
  const a = Na(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((s = n == null ? void 0 : n._$AO) == null || s.call(n, !1), a === void 0 ? n = void 0 : (n = new a(r), n._$AT(r, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = n : e._$Cl = n), n !== void 0 && (t = Cn(r, n._$AS(r, t.values), n, i)), t;
}
class Wb {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? Di).importNode(e, !0);
    gi.currentNode = n;
    let a = gi.nextNode(), o = 0, s = 0, l = i[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let u;
        l.type === 2 ? u = new eo(a, a.nextSibling, this, t) : l.type === 1 ? u = new l.ctor(a, l.name, l.strings, this, t) : l.type === 6 && (u = new Zb(a, this, t)), this._$AV.push(u), l = i[++s];
      }
      o !== (l == null ? void 0 : l.index) && (a = gi.nextNode(), o++);
    }
    return gi.currentNode = Di, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class eo {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = at, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = Cn(this, t, e), Na(t) ? t === at || t == null || t === "" ? (this._$AH !== at && this._$AR(), this._$AH = at) : t !== this._$AH && t !== Tn && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Hb(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== at && Na(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Di.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Ba.createElement(My(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(e);
    else {
      const o = new Wb(n, this), s = o.u(this.options);
      o.p(e), this.T(s), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Av.get(t.strings);
    return e === void 0 && Av.set(t.strings, e = new Ba(t)), e;
  }
  k(t) {
    rc(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const a of t) n === e.length ? e.push(i = new eo(this.O(Oa()), this.O(Oa()), this, this.options)) : i = e[n], i._$AI(a), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const n = Sv(t).nextSibling;
      Sv(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ol {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, a) {
    this.type = 1, this._$AH = at, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = at;
  }
  _$AI(t, e = this, i, n) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = Cn(this, t, e, 0), o = !Na(t) || t !== this._$AH && t !== Tn, o && (this._$AH = t);
    else {
      const s = t;
      let l, u;
      for (t = a[0], l = 0; l < a.length - 1; l++) u = Cn(this, s[i + l], e, l), u === Tn && (u = this._$AH[l]), o || (o = !Na(u) || u !== this._$AH[l]), u === at ? t = at : t !== at && (t += (u ?? "") + a[l + 1]), this._$AH[l] = u;
    }
    o && !n && this.j(t);
  }
  j(t) {
    t === at ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ub extends ol {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === at ? void 0 : t;
  }
}
class Yb extends ol {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== at);
  }
}
class Xb extends ol {
  constructor(t, e, i, n, a) {
    super(t, e, i, n, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = Cn(this, t, e, 0) ?? at) === Tn) return;
    const i = this._$AH, n = t === at && i !== at || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== at && (i === at || n);
    n && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Zb {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Cn(this, t);
  }
}
const $l = Sa.litHtmlPolyfillSupport;
$l == null || $l(Ba, eo), (Sa.litHtmlVersions ?? (Sa.litHtmlVersions = [])).push("3.3.3");
const qb = (r, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = n = new eo(t.insertBefore(Oa(), a), a, void 0, e ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const wi = globalThis;
class dn extends nn {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = qb(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return Tn;
  }
}
var my;
dn._$litElement$ = !0, dn.finalized = !0, (my = wi.litElementHydrateSupport) == null || my.call(wi, { LitElement: dn });
const Gl = wi.litElementPolyfillSupport;
Gl == null || Gl({ LitElement: dn });
(wi.litElementVersions ?? (wi.litElementVersions = [])).push("4.2.2");
const Pe = {
  chart: "area",
  height: 220,
  bar_gap: 30,
  span: { hours: 24 },
  source: "history",
  stat_type: "mean",
  stat_period: "hour",
  legend: "bottom",
  tooltip: !0,
  series: {
    glow: 6,
    width: 2,
    curve: "smooth",
    fill: 0.35,
    y_axis: "left",
    multiply: 1,
    offset: 0,
    show_legend: !0,
    show_tooltip: !0,
    in_chart: !0,
    in_header: !1,
    header_value: "last",
    labels: "none",
    label_direction: "auto",
    header_stats: !1,
    header_stat_times: !0,
    dash: 0,
    average_line: !1
  },
  axis: { decimals: 1 }
};
function Ty(r) {
  const t = Pe.series;
  return {
    ...r,
    entity: String(r.entity ?? ""),
    glow: r.glow ?? t.glow,
    width: r.width ?? t.width,
    curve: r.curve ?? t.curve,
    fill: r.fill ?? t.fill,
    y_axis: r.y_axis ?? t.y_axis,
    multiply: r.multiply ?? t.multiply,
    offset: r.offset ?? t.offset,
    show_legend: r.show_legend ?? t.show_legend,
    show_tooltip: r.show_tooltip ?? t.show_tooltip,
    in_chart: r.in_chart ?? t.in_chart,
    in_header: r.in_header ?? t.in_header,
    header_value: r.header_value ?? t.header_value,
    labels: r.labels === !0 ? "all" : r.labels === "all" || r.labels === "minmax" ? r.labels : t.labels,
    label_direction: r.label_direction === "horizontal" || r.label_direction === "vertical" ? r.label_direction : t.label_direction,
    header_stats: r.header_stats ?? t.header_stats,
    header_stat_times: r.header_stat_times ?? t.header_stat_times,
    header_color: typeof r.header_color == "string" && r.header_color ? r.header_color : void 0,
    dash: r.dash ?? t.dash,
    average_line: r.average_line ?? t.average_line
  };
}
function Dv(r, t) {
  return {
    ...r ?? {},
    decimals: (r == null ? void 0 : r.decimals) ?? Pe.axis.decimals,
    show: (r == null ? void 0 : r.show) ?? t
  };
}
function Kb(r) {
  return Array.isArray(r) ? r.filter((t) => t && typeof t == "object").map((t) => ({ label: String(t.label ?? ""), span: t.span && typeof t.span == "object" ? t.span : { hours: 24 } })) : [];
}
function Qb(r) {
  if (!r || typeof r != "object") return;
  const t = Number(r.hours ?? 3);
  if (t > 0)
    return {
      hours: t,
      series: Number(r.series ?? 0) || 0,
      find: r.find === "highest" ? "highest" : "lowest",
      marker: r.marker ?? !0,
      footer: r.footer ?? !0
    };
}
function Nh(r) {
  var n, a;
  if (r === null || typeof r != "object" || Array.isArray(r))
    throw new Error("CharMeX config must be an object");
  const t = r, e = Array.isArray(t.series) ? t.series.map((o) => Ty(o ?? {})) : [], i = e.some((o) => o.y_axis === "right");
  return {
    ...t,
    type: "custom:charmex-card",
    config_version: 1,
    chart: t.chart ?? Pe.chart,
    height: t.height ?? Pe.height,
    bar_gap: typeof t.bar_gap == "number" ? Math.min(80, Math.max(0, t.bar_gap)) : Pe.bar_gap,
    span: t.span ?? { ...Pe.span },
    source: t.source ?? Pe.source,
    stat_type: t.stat_type ?? Pe.stat_type,
    stat_period: t.stat_period ?? Pe.stat_period,
    series: e,
    y_axes: {
      left: Dv((n = t.y_axes) == null ? void 0 : n.left, !0),
      right: Dv((a = t.y_axes) == null ? void 0 : a.right, i)
    },
    annotations: Array.isArray(t.annotations) ? t.annotations : [],
    markers: { min: !1, max: !1, values: !1, avg: !1, ...t.markers ?? {} },
    legend: t.legend ?? Pe.legend,
    tooltip: t.tooltip ?? Pe.tooltip,
    now_line: t.now_line ?? !1,
    now_badge: t.now_badge ?? !1,
    day_lines: t.day_lines ?? !1,
    tabs: Kb(t.tabs),
    cheapest: Qb(t.cheapest),
    compact: t.compact ?? !1
  };
}
function jb(r) {
  const t = r.find((e) => e.startsWith("sensor."));
  return {
    type: "custom:charmex-card",
    chart: "area",
    span: { hours: 24 },
    series: t ? [{ entity: t }] : []
  };
}
const ic = 36e5, nc = (r, t) => new Date(r.getFullYear(), r.getMonth(), r.getDate() + t, r.getHours(), r.getMinutes(), r.getSeconds(), r.getMilliseconds()), ac = (r, t) => new Date(r.getFullYear(), r.getMonth() + t, r.getDate(), r.getHours(), r.getMinutes(), r.getSeconds(), r.getMilliseconds());
function Jb(r, t) {
  switch (r) {
    case "hour":
      return new Date(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours());
    case "day":
      return new Date(t.getFullYear(), t.getMonth(), t.getDate());
    case "week":
      return new Date(t.getFullYear(), t.getMonth(), t.getDate() - (t.getDay() + 6) % 7);
    case "month":
      return new Date(t.getFullYear(), t.getMonth(), 1);
    case "year":
      return new Date(t.getFullYear(), 0, 1);
  }
}
function tS(r, t) {
  let e;
  return r === "hour" ? e = new Date(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours()) : r === "day" ? e = new Date(t.getFullYear(), t.getMonth(), t.getDate()) : e = new Date(t.getFullYear(), t.getMonth(), 1), e.getTime() === t.getTime() ? e : r === "hour" ? new Date(e.getTime() + ic) : r === "day" ? nc(e, 1) : ac(e, 1);
}
const Lv = (r) => r.hours !== void 0 || r.days !== void 0 || r.months !== void 0;
function Iv(r, t, e) {
  let i = r;
  return t.months && (i = ac(i, e * t.months)), t.days && (i = nc(i, e * t.days)), t.hours && (i = new Date(i.getTime() + e * t.hours * ic)), i;
}
function Pv(r, t) {
  let e = r;
  return t.offset_months && (e = ac(e, t.offset_months)), t.offset_days && (e = nc(e, t.offset_days)), t.offset_hours && (e = new Date(e.getTime() + t.offset_hours * ic)), e;
}
function Wl(r, t) {
  const e = Lv(r) ? r : { hours: 24 };
  let i, n;
  return r.start ? (i = Jb(r.start, t), n = Lv(r) ? Iv(i, r, 1) : t) : (n = r.end ? tS(r.end, t) : t, i = Iv(n, e, -1)), { start: Pv(i, r), end: Pv(n, r) };
}
function eS(r, t) {
  let e = 0;
  for (; e < r.length && r[e][0] < t; ) e++;
  return e > 0 ? r.slice(e - 1) : r;
}
function rS(r, t, e) {
  const i = [];
  let n;
  for (const o of r)
    o[0] < t ? n = o : o[0] <= e && i.push(o);
  n && (i.length === 0 || i[0][0] > t) && i.unshift([t, n[1]]);
  for (let o = i.length - 1; o > 0; o--) {
    const [s, l] = i[o], u = i[o - 1][1];
    l === null && u !== null && i[o - 1][0] < s && i.splice(o, 0, [s, u]);
  }
  const a = i[i.length - 1];
  return a && a[1] !== null && a[0] < e && i.push([e, a[1]]), i;
}
function iS(r) {
  if (typeof r == "number") return Number.isFinite(r) ? r : null;
  if (typeof r != "string" || r.trim() === "") return null;
  const t = Number(r);
  return Number.isFinite(t) ? t : null;
}
function nS(r, t) {
  let e = {};
  return r.map((i) => {
    i.a && (e = i.a);
    const n = t ? e[t] : i.s;
    return [Math.round((i.lc ?? i.lu) * 1e3), iS(n)];
  });
}
async function aS(r, t, e, i, n, a, o = {}) {
  const s = Object.fromEntries(t.map((h) => [h, []])), l = {}, u = {
    type: "history/stream",
    entity_ids: t,
    start_time: e.toISOString(),
    minimal_response: !n,
    no_attributes: !n,
    significant_changes_only: !1
  };
  return i && (u.end_time = i.toISOString()), r.subscribeMessage((h) => {
    if (!(h != null && h.states)) return;
    const f = e.getTime();
    for (const [v, c] of Object.entries(h.states)) {
      const d = c.map((g) => (g.a && (l[v] = g.a), g.a || !l[v] ? g : { ...g, a: l[v] })), p = nS(d, o[v]);
      s[v] = eS([...s[v] ?? [], ...p], f);
    }
    a({ ...s });
  }, u);
}
async function oS(r, t, e, i, n, a) {
  const o = await r.sendMessagePromise({
    type: "recorder/statistics_during_period",
    start_time: e.toISOString(),
    end_time: i.toISOString(),
    statistic_ids: t,
    period: n,
    types: [a]
  }), s = {};
  for (const l of t)
    s[l] = ((o == null ? void 0 : o[l]) ?? []).map((u) => {
      const h = typeof u.start == "number" ? u.start : Date.parse(u.start), f = u[a];
      return [h, typeof f == "number" && Number.isFinite(f) ? f : null];
    });
  return s;
}
const Rv = 1440;
function sS(r, t) {
  const e = new Date(r);
  if (t >= Rv) {
    const a = Math.max(1, Math.round(t / Rv)), o = new Date(e.getFullYear(), e.getMonth(), e.getDate()), l = Math.round(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / 864e5) % a;
    return new Date(o.getFullYear(), o.getMonth(), o.getDate() - l).getTime();
  }
  const i = e.getHours() * 60 + e.getMinutes(), n = Math.floor(i / t) * t;
  return new Date(e.getFullYear(), e.getMonth(), e.getDate(), 0, n).getTime();
}
function lS(r, t) {
  if (r.length === 0) return null;
  switch (t) {
    case "avg":
      return r.reduce((e, i) => e + i, 0) / r.length;
    case "sum":
      return r.reduce((e, i) => e + i, 0);
    case "min":
      return Math.min(...r);
    case "max":
      return Math.max(...r);
    case "first":
      return r[0];
    case "last":
      return r[r.length - 1];
    case "delta":
      return r[r.length - 1] - r[0];
  }
}
function kv(r, t, e) {
  if (!(t > 0)) return r;
  const i = /* @__PURE__ */ new Map();
  for (const [n, a] of r) {
    const o = sS(n, t);
    i.has(o) || i.set(o, []), a !== null && i.get(o).push(a);
  }
  return [...i.entries()].sort((n, a) => n[0] - a[0]).map(([n, a]) => [n, lS(a, e)]);
}
function Ev(r, t, e) {
  return t === 1 && e === 0 ? r : r.map(([i, n]) => [i, n === null ? null : n * t + e]);
}
const uS = ["start", "hour", "time", "datetime", "date", "from", "timestamp"], hS = ["value", "price", "state", "total"];
function Ov(r) {
  const t = typeof r == "number" ? r : typeof r == "string" && r.trim() !== "" ? Number(r) : NaN;
  return Number.isFinite(t) ? t : null;
}
function Nv(r) {
  if (typeof r == "number") return r < 1e11 ? r * 1e3 : r;
  if (typeof r != "string") return null;
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r.trim());
  if (t) return new Date(+t[1], +t[2] - 1, +t[3]).getTime();
  const e = Date.parse(r);
  return Number.isNaN(e) ? null : e;
}
const Bv = (r, t, e) => t ? r[t] : r[e.find((i) => i in r) ?? ""];
function fS(r, t, e, i) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t.split(",").map((o) => o.trim()).filter(Boolean)) {
    const o = r[a];
    if (Array.isArray(o))
      for (const s of o) {
        let l, u;
        if (Array.isArray(s))
          l = Nv(s[0]), u = Ov(s[1]);
        else if (s && typeof s == "object")
          l = Nv(Bv(s, e, uS)), u = Ov(Bv(s, i, hS));
        else continue;
        l !== null && !n.has(l) && n.set(l, u);
      }
  }
  return [...n.entries()].sort((a, o) => a[0] - o[0]);
}
function Cy(r, t) {
  const e = new Date(r), i = (n) => new Date(e.getFullYear(), e.getMonth(), e.getDate() + n, e.getHours(), e.getMinutes()).getTime();
  if ("period" in t)
    switch (t.period) {
      case "5minute":
        return r + 3e5;
      case "hour":
        return r + 36e5;
      case "day":
        return i(1);
      case "week":
        return i(7);
      case "month":
        return new Date(e.getFullYear(), e.getMonth() + 1, e.getDate(), e.getHours(), e.getMinutes()).getTime();
    }
  return t.minutes >= 1440 && t.minutes % 1440 === 0 ? i(t.minutes / 1440) : r + t.minutes * 6e4;
}
function cS(r) {
  const t = [];
  for (let i = 1; i < r.length; i++) t.push(r[i][0] - r[i - 1][0]);
  if (t.length === 0) return;
  t.sort((i, n) => i - n);
  const e = t[Math.floor(t.length / 2)];
  return e >= 27 * 864e5 ? { period: "month" } : Math.abs(e - 864e5) <= 36e5 ? { minutes: 1440 } : { minutes: Math.max(1, Math.round(e / 6e4)) };
}
function vS(r, t) {
  return r.map(([e, i]) => [(e + Cy(e, t)) / 2, i]);
}
const Ay = (r) => r.map((t) => t[1]).filter((t) => t !== null);
function dS(r, t, e) {
  if (t === "state") return null;
  const i = Ay(r);
  if (i.length === 0) return null;
  switch (t) {
    case "last":
      return i[i.length - 1];
    case "sum":
      return i.reduce((n, a) => n + a, 0);
    case "avg":
      return i.reduce((n, a) => n + a, 0) / i.length;
    case "min":
      return Math.min(...i);
    case "max":
      return Math.max(...i);
    case "delta":
      return i[i.length - 1] - i[0];
  }
}
function pS(r, t, e) {
  const i = r.filter(([a, o]) => o !== null && o !== 0 && (!e || Cy(a, e) <= t)), n = Ay(i);
  return n.length ? n.reduce((a, o) => a + o, 0) / n.length : null;
}
function gS(r) {
  const t = r.filter((a) => a[1] !== null);
  if (t.length === 0) return null;
  let e = t[0], i = t[0], n = 0;
  for (const a of t)
    a[1] < e[1] && (e = a), a[1] > i[1] && (i = a), n += a[1];
  return { min: e, max: i, avg: n / t.length };
}
function mS(r, t, e) {
  return r === "bar" || r === "hbar" ? !0 : r !== "mixed" ? !1 : t === "bar" || e;
}
const ca = [
  "#ff9800",
  "#00e5ff",
  "#8ab4f8",
  "#80c884",
  "#ff4f9a",
  "#b388ff",
  "#dfc271",
  "#d06568"
], po = {
  text: "rgb(242,242,242)",
  axisText: "rgb(166,166,166)",
  grid: "rgb(50,52,56)",
  background: "rgb(32,33,36)"
};
function yS(r) {
  const t = getComputedStyle(r), e = (i, n) => t.getPropertyValue(i).trim() || n;
  return {
    text: e("--primary-text-color", po.text),
    axisText: e("--secondary-text-color", po.axisText),
    grid: e("--ha-color-border-neutral-quiet", e("--divider-color", po.grid)),
    background: e("--ha-card-background", e("--card-background-color", po.background)),
    // Themes can set the default series colours: --charmex-color-1 … --charmex-color-8.
    palette: ca.map((i, n) => e(`--charmex-color-${n + 1}`, i))
  };
}
const _S = {
  black: "#000000",
  white: "#ffffff",
  red: "#ff0000",
  green: "#008000",
  blue: "#0000ff",
  yellow: "#ffff00",
  orange: "#ffa500",
  purple: "#800080",
  pink: "#ffc0cb",
  cyan: "#00ffff",
  magenta: "#ff00ff",
  lime: "#00ff00",
  teal: "#008080",
  navy: "#000080",
  gray: "#808080",
  grey: "#808080",
  silver: "#c0c0c0",
  gold: "#ffd700",
  brown: "#a52a2a",
  maroon: "#800000",
  olive: "#808000",
  aqua: "#00ffff",
  fuchsia: "#ff00ff",
  violet: "#ee82ee",
  indigo: "#4b0082",
  coral: "#ff7f50",
  salmon: "#fa8072",
  tomato: "#ff6347",
  crimson: "#dc143c",
  turquoise: "#40e0d0",
  orchid: "#da70d6",
  khaki: "#f0e68c",
  tan: "#d2b48c",
  chocolate: "#d2691e",
  skyblue: "#87ceeb",
  deepskyblue: "#00bfff",
  dodgerblue: "#1e90ff",
  royalblue: "#4169e1",
  steelblue: "#4682b4",
  limegreen: "#32cd32",
  seagreen: "#2e8b57",
  forestgreen: "#228b22",
  darkorange: "#ff8c00",
  orangered: "#ff4500",
  hotpink: "#ff69b4",
  deeppink: "#ff1493",
  darkred: "#8b0000",
  darkgreen: "#006400",
  darkblue: "#00008b",
  lightblue: "#add8e6",
  lightgreen: "#90ee90",
  lightgray: "#d3d3d3",
  lightgrey: "#d3d3d3",
  darkgray: "#a9a9a9",
  darkgrey: "#a9a9a9",
  slategray: "#708090"
}, Ul = /* @__PURE__ */ new Map();
function bS(r) {
  var i, n;
  const t = r.toLowerCase();
  if (!/^[a-z]+$/.test(t) || t === "transparent" || t === "currentcolor") return;
  if (Ul.has(t)) return Ul.get(t);
  let e = _S[t];
  if (!e && typeof document < "u") {
    const a = (n = (i = document.createElement("canvas")).getContext) == null ? void 0 : n.call(i, "2d");
    if (a) {
      a.fillStyle = "#010203", a.fillStyle = t;
      const o = String(a.fillStyle);
      o !== "#010203" && o.startsWith("#") && (e = o);
    }
  }
  return e && Ul.set(t, e), e;
}
function An(r) {
  const t = r.trim(), e = bS(t) ?? t, i = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);
  if (i) {
    const a = i[1].length === 3 ? i[1].split("").map((o) => o + o).join("") : i[1];
    return [0, 2, 4].map((o) => parseInt(a.slice(o, o + 2), 16));
  }
  const n = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(e);
  return n ? [n[1], n[2], n[3]].map(Number) : void 0;
}
function zv(r, t) {
  const e = An(r);
  return e ? `rgba(${e[0]},${e[1]},${e[2]},${t})` : r.trim();
}
function oc(r, t) {
  if (!r || !r.relative) return r;
  const e = t.filter((o) => Number.isFinite(o)), i = e.length ? Math.min(...e) : 0, a = (e.length ? Math.max(...e) : 100) - i || 1;
  return { mode: r.mode, stops: r.stops.map((o) => ({ ...o, value: i + a * o.value / 100 })) };
}
function Dy(r, t, e) {
  const i = r ? [...r.stops].sort((d, p) => d.value - p.value) : [];
  if (i.length === 0) return e;
  if (t <= i[0].value) return i[0].color;
  const n = i[i.length - 1];
  if (t >= n.value) return n.color;
  const a = i.findIndex((d, p) => t >= d.value && t < i[p + 1].value), o = i[a], s = i[a + 1];
  if (r.mode !== "gradient") return o.color;
  const l = An(o.color), u = An(s.color);
  if (!l || !u) return o.color;
  const h = (t - o.value) / (s.value - o.value), [f, v, c] = l.map((d, p) => Math.round(d + (u[p] - d) * h));
  return `rgb(${f},${v},${c})`;
}
function SS(r, t, e, i) {
  return t || (r == null || !Number.isFinite(r) ? i : Dy(e, r, i));
}
function xS(r, t, e, i) {
  const n = r.thresholds ?? e;
  return r.in_chart && n ? oc(n, t) : i;
}
function wS(r) {
  switch (r == null ? void 0 : r.number_format) {
    case "comma_decimal":
      return "en-US";
    case "decimal_comma":
      return "de";
    case "space_comma":
      return "fr";
    case "system":
      return;
    default:
      return (r == null ? void 0 : r.language) || "en";
  }
}
function Ly(r) {
  const t = wS(r), e = (r == null ? void 0 : r.number_format) !== "none", i = /* @__PURE__ */ new Map(), n = (a) => {
    const o = a ?? -1;
    let s = i.get(o);
    if (!s) {
      const l = a === void 0 ? { maximumFractionDigits: 3, useGrouping: e } : { minimumFractionDigits: a, maximumFractionDigits: a, useGrouping: e };
      try {
        s = new Intl.NumberFormat(t, l);
      } catch {
        s = new Intl.NumberFormat("en", l);
      }
      i.set(o, s);
    }
    return s;
  };
  return (a, o) => n(o).format(a);
}
const MS = (r) => Math.abs(r) >= 100 ? 0 : Math.abs(r) >= 10 ? 1 : 2, TS = 6.5, CS = 70;
function AS(r, t, e, i, n) {
  if (r !== "auto") return r === "vertical";
  if (!n || !e || !i || !t.length) return !1;
  const a = (n - CS) * e / i, o = Math.max(...t.map((s) => s.length)) * TS + 6;
  return a < o;
}
function Fv(r) {
  const t = An(r);
  return t && 0.299 * t[0] + 0.587 * t[1] + 0.114 * t[2] > 150 ? "#111" : "#fff";
}
function DS(r, t) {
  let e = -1, i = 1 / 0;
  if (r.forEach(([o, s], l) => {
    if (s === null) return;
    const u = Math.abs(o - t);
    u < i && (e = l, i = u);
  }), e < 0) return -1;
  const n = r.slice(1).map((o, s) => o[0] - r[s][0]).sort((o, s) => o - s), a = n.length ? n[Math.floor(n.length / 2)] : 1 / 0;
  return i <= a ? e : -1;
}
function Vv(r) {
  const t = r.slice(1).map((e, i) => e[0] - r[i][0]).filter((e) => e > 0).sort((e, i) => e - i);
  return t.length ? t[Math.floor(t.length / 2)] : 0;
}
function LS(r, t) {
  const e = [], i = new Date(r);
  let n = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 1);
  for (; n.getTime() < t; )
    e.push(n.getTime()), n = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
  return e;
}
const Yl = (r, t, e) => ({
  type: "linear",
  x: 0,
  y: 0,
  x2: r ? 0 : 1,
  y2: r ? 1 : 0,
  colorStops: [{ offset: 0, color: t }, { offset: 1, color: e }]
}), go = 16;
function IS(r) {
  const t = [{ lt: r[0].value, color: r[0].color }];
  for (let e = 0; e < r.length - 1; e++) {
    const i = r[e], n = r[e + 1], a = An(i.color), o = An(n.color);
    if (!a || !o || n.value <= i.value) {
      t.push({ gte: i.value, lt: n.value, color: i.color });
      continue;
    }
    const s = (n.value - i.value) / go;
    for (let l = 0; l < go; l++) {
      const u = (l + 0.5) / go, [h, f, v] = a.map((d, p) => Math.round(d + (o[p] - d) * u)), c = l === go - 1 ? n.value : i.value + (l + 1) * s;
      t.push({ gte: i.value + l * s, lt: c, color: `rgb(${h},${f},${v})` });
    }
  }
  return t.push({ gte: r[r.length - 1].value, color: r[r.length - 1].color }), t.filter((e) => !(e.gte !== void 0 && e.lt !== void 0 && e.lt <= e.gte));
}
function PS(r, t) {
  const e = [...r.stops].sort((a, o) => a.value - o.value);
  if (e.length === 0) return;
  const i = { seriesIndex: t, dimension: 1, show: !1, type: "piecewise" };
  if (r.mode === "gradient" && e.length > 1) return { ...i, pieces: RS(IS(e)) };
  const n = e.map((a, o) => {
    const s = e[o + 1], l = {};
    return o > 0 && (l.gte = a.value), s && (l.lt = s.value), o === 0 && !s && (l.gt = -1 / 0), l.color = a.color, l;
  });
  return { ...i, pieces: n };
}
function RS(r) {
  const t = [];
  for (const e of r) {
    const i = t[t.length - 1];
    if (i && i.color === e.color) {
      e.lt === void 0 ? delete i.lt : i.lt = e.lt;
      continue;
    }
    t.push({ ...e });
  }
  return t;
}
function Hv(r, t, e, i, n, a = !1) {
  return {
    type: "value",
    position: a ? "bottom" : r,
    show: t.show,
    min: t.min,
    max: t.max,
    minInterval: 10 ** -t.decimals,
    axisLabel: {
      color: i.axisText,
      formatter: (o) => `${n(o, t.decimals)}${e ? ` ${e}` : ""}`
    },
    splitLine: { show: r === "left", lineStyle: { color: i.grid } },
    axisLine: { show: !1 }
  };
}
const Xl = 38;
function kS(r) {
  const t = r * 3 / 5 / 2, e = t * t / (r - t), i = t + e;
  return Math.round((i - r / 2) * 10) / 10;
}
function ES(r, t, e, i, n, a, o = {}) {
  var M;
  const s = o.fmt ?? Ly(), l = [], u = [];
  r.series.forEach((C, I) => {
    var R;
    const P = (((R = t[I]) == null ? void 0 : R.entity) === C.entity ? t[I] : t.find((k) => k.entity === C.entity)) ?? { entity: C.entity, points: [] };
    if (P.missing) {
      l.push(`${C.entity} not found`);
      return;
    }
    C.in_chart && u.push({ s: C, d: P, color: C.color ?? e.palette[I % e.palette.length] });
  });
  const h = r.compact, f = r.chart === "hbar", v = !f && u.some(({ s: C }) => C.y_axis === "right"), c = (C) => {
    const I = r.y_axes[C].unit;
    if (I !== void 0 && I !== "") return I;
    const P = u.find(({ s: R }) => f ? !0 : R.y_axis === C);
    return P ? P.s.unit || i(P.s.entity) : void 0;
  }, d = [Hv("left", r.y_axes.left, c("left"), e, s, f)];
  if (v && d.push(Hv("right", r.y_axes.right, c("right"), e, s)), h) for (const C of d) C.show = !1;
  let p = n;
  if (r.chart === "bar" || r.chart === "hbar" || r.chart === "mixed" && u.some(({ s: C }) => C.type === "bar")) {
    let C = (n == null ? void 0 : n.start) ?? 1 / 0, I = (n == null ? void 0 : n.end) ?? -1 / 0;
    const P = (R) => r.chart === "mixed" ? R.type ?? "line" : r.chart === "bar" || r.chart === "hbar" ? "bar" : "line";
    for (const { s: R, d: k } of u) {
      if (P(R) !== "bar" || R.average_line) continue;
      const F = k.points.filter((E) => E[1] !== null && (!n || E[0] >= n.start && E[0] <= n.end)), N = Vv(k.points) / 2;
      !F.length || !N || (C = Math.min(C, F[0][0] - N), I = Math.max(I, F[F.length - 1][0] + N));
    }
    Number.isFinite(C) && Number.isFinite(I) && (p = { start: C, end: I });
  }
  const m = {
    type: "time",
    show: !h,
    ...p ? { min: p.start, max: p.end } : {},
    axisLabel: { color: e.axisText, hideOverlap: !0 },
    axisLine: { lineStyle: { color: e.grid } },
    splitLine: { show: !1 }
  }, y = /* @__PURE__ */ new Map(), _ = [], b = u.map(({ s: C, d: I, color: P }, R) => {
    var $e;
    const k = v ? C.y_axis : "left";
    y.has(k) || y.set(k, R);
    const F = r.chart === "mixed" ? C.type ?? "line" : r.chart === "bar" || r.chart === "hbar" ? "bar" : "line", N = (G) => f ? [G[1], G[0]] : G;
    F === "bar" && n && (I = { ...I, points: I.points.filter((G) => G[0] >= n.start && G[0] <= n.end) });
    const E = {
      name: C.name ?? C.entity,
      type: F,
      data: I.points.map(N),
      yAxisIndex: f ? 0 : k === "right" ? 1 : 0,
      color: P
    };
    C.stack && (E.stack = C.stack);
    const Y = I.points.map((G) => G[1]).filter((G) => G !== null), V = oc(C.thresholds ?? r.thresholds, Y), J = !!V && V.stops.length > 0, st = J ? [...V.stops].sort((G, It) => G.value - It.value)[0].color : P;
    E.color = st;
    const vt = C.unit || r.y_axes[k].unit || i(C.entity) || c(k), dt = (G) => s(G, C.decimals), Xt = (G) => Dy(V, G, P);
    if (C.show_tooltip ? E.tooltip = { valueFormatter: (G) => typeof G == "number" ? `${dt(G)}${vt ? ` ${vt}` : ""}` : "–" } : E.tooltip = { show: !1 }, C.labels === "all") {
      E.label = {
        show: !0,
        position: f ? "right" : "top",
        color: e.text,
        fontSize: 11,
        formatter: (It) => {
          const br = It.value[f ? 0 : 1];
          return typeof br == "number" ? dt(br) : "";
        }
      };
      const G = p ? p.end - p.start : 0;
      F === "bar" && !f && AS(C.label_direction ?? "auto", Y.map((It) => dt(It)), Vv(I.points), G, o.width) && Object.assign(E.label, { rotate: 90, position: "insideBottom", align: "left", verticalAlign: "middle", distance: 6 }), E.labelLayout = { hideOverlap: !0 };
    }
    if (F === "line" ? (Object.assign(E, { showSymbol: !1, connectNulls: !1, sampling: "lttb" }), C.curve === "smooth" && (E.smooth = 0.4), C.curve === "step" && (E.step = "end"), E.lineStyle = {
      width: C.width,
      color: J ? void 0 : C.gradient ? Yl(!1, P, C.gradient) : P,
      shadowBlur: C.glow,
      shadowColor: st,
      ...C.dash > 0 ? { type: [C.dash, C.dash] } : {}
    }, (r.chart === "area" || r.chart === "mixed" && C.fill > 0) && (E.areaStyle = J ? { opacity: C.fill } : { color: Yl(!0, zv(P, C.fill), zv(P, 0)) })) : (E.barMaxWidth = 24, E.barCategoryGap = `${r.bar_gap ?? 30}%`, E.itemStyle = {
      color: J ? void 0 : C.gradient ? Yl(!f, P, C.gradient) : P,
      borderRadius: f ? [0, 4, 4, 0] : [4, 4, 0, 0],
      shadowBlur: C.glow,
      shadowColor: st
    }), V) {
      const G = PS(V, R);
      G && _.push(G);
    }
    const kt = R === 0 && r.now_badge && a !== void 0 && (!n || a >= n.start && a <= n.end) ? DS(I.points, a) : -1, fe = /* @__PURE__ */ new Map(), Et = (G) => (fe.has(G) || fe.set(G, { value: N(I.points[G]) }), fe.get(G));
    if ((C.labels === "minmax" || C.labels === "none" && r.markers.values) && Y.length) {
      const G = I.points.map((ce, Ge) => [Ge, ce[1]]).filter((ce) => ce[1] !== null), It = G.reduce((ce, Ge) => Ge[1] < ce[1] ? Ge : ce), br = G.reduce((ce, Ge) => Ge[1] > ce[1] ? Ge : ce);
      for (const [ce, Ge] of br[0] === It[0] ? [It] : [It, br])
        ce !== kt && (Et(ce).label = {
          show: !0,
          position: f ? "right" : "top",
          color: Xt(Ge),
          fontSize: 11,
          fontWeight: 600,
          formatter: () => dt(Ge)
        });
    }
    if (kt >= 0) {
      const G = I.points[kt][1], It = Xt(G);
      F === "bar" ? Et(kt).itemStyle = { color: It, borderColor: e.text, borderWidth: 1.5 } : Et(kt).symbol = "circle", E.markPoint ?? (E.markPoint = { data: [] }), E.markPoint.data.push({
        coord: N(I.points[kt]),
        symbol: "circle",
        symbolSize: 1,
        itemStyle: { color: "transparent" },
        label: {
          show: !0,
          position: f ? "right" : "top",
          distance: 6,
          // Near the plot's edges, grow the pill inwards so it neither clips nor covers the axis labels.
          ...!f && kt <= 1 ? { align: "left", offset: [-8, 0] } : {},
          ...!f && kt >= I.points.length - 2 && kt > 1 ? { align: "right", offset: [8, 0] } : {},
          formatter: `${r.now_label || "Now"} ${dt(G)}${vt ? ` ${vt}` : ""}`,
          backgroundColor: It,
          color: Fv(It),
          borderRadius: 10,
          padding: [3, 8],
          fontSize: 12,
          fontWeight: 600
        }
      });
    }
    fe.size && (E.data = I.points.map((G, It) => fe.get(It) ?? N(G)));
    const q = [], et = {
      color: Fv(st),
      fontSize: 10,
      offset: [0, kS(Xl)],
      formatter: (G) => typeof G.value == "number" ? dt(G.value) : ""
    };
    return r.markers.max && q.push({ type: "max", symbolSize: Xl, label: et }), r.markers.min && q.push({ type: "min", symbolSize: Xl, label: et }), q.length && (E.markPoint = { data: [...q, ...(($e = E.markPoint) == null ? void 0 : $e.data) ?? []], label: { color: e.text } }), r.markers.avg && (E.markLine = { symbol: "none", data: [{ type: "average" }] }), E;
  });
  for (const C of r.annotations) {
    const I = y.get(v ? C.axis : "left");
    if (I === void 0) continue;
    const P = b[I];
    P.markLine ?? (P.markLine = { symbol: "none", data: [] }), P.markLine.data.unshift({
      yAxis: C.y,
      name: C.label,
      label: { formatter: C.label ?? `${C.y}`, color: C.color ?? e.axisText },
      lineStyle: { color: C.color ?? e.axisText, type: "dashed" }
    });
  }
  if (r.now_line && a !== void 0 && b.length > 0 && (!n || a >= n.start && a <= n.end)) {
    const C = b[0];
    C.markLine ?? (C.markLine = { symbol: "none", data: [] }), C.markLine.data.push({
      [f ? "yAxis" : "xAxis"]: a,
      // With the badge on, the badge carries the label.
      label: { show: !r.now_badge, formatter: r.now_label ?? "", color: e.axisText, position: "end" },
      lineStyle: { color: e.axisText, type: "dashed", width: 1 }
    });
  }
  const x = o.window;
  if (x && ((M = r.cheapest) != null && M.marker) && !f && b.length > 0) {
    const C = b[Math.min(r.cheapest.series, b.length - 1)], I = C.color;
    C.markPoint ?? (C.markPoint = { data: [] });
    for (let P = x.start; P < x.end; P += x.step)
      n && (P < n.start || P + x.step > n.end) || C.markPoint.data.push({
        coord: [P + x.step / 2, 0],
        symbol: "roundRect",
        symbolSize: [12, 3],
        symbolOffset: [0, 5],
        itemStyle: { color: I },
        label: { show: !1 }
      });
  }
  if (r.day_lines && n && b.length > 0 && !f) {
    const C = b[0];
    C.markLine ?? (C.markLine = { symbol: "none", data: [] });
    for (const I of LS(n.start, n.end))
      C.markLine.data.push({ xAxis: I, label: { show: !1 }, lineStyle: { color: e.axisText, type: "dashed", width: 1, opacity: 0.6 } });
  }
  const S = !f && u.some(({ s: C }) => C.in_chart) && r.markers.max, w = !f && r.now_line && !r.now_badge && !!r.now_label, T = (r.legend === "top" ? 32 : 12) + (r.now_badge ? 18 : 0) + (S ? 30 : w ? 12 : 0), A = u.every(({ d: C }) => !C.points.some(([, I]) => I !== null)), L = {
    backgroundColor: "transparent",
    animationDuration: 300,
    textStyle: { color: e.text },
    grid: h ? { left: 0, right: 0, top: 0, bottom: 0, containLabel: !1 } : { left: 8, right: 8, top: T, bottom: r.legend === "bottom" ? 32 : 8, containLabel: !0 },
    legend: {
      show: !h && r.legend !== "none",
      [r.legend === "top" ? "top" : "bottom"]: 0,
      textStyle: { color: e.axisText },
      icon: "roundRect",
      data: u.filter(({ s: C }) => C.show_legend).map(({ s: C }) => C.name ?? C.entity)
    },
    tooltip: {
      show: r.tooltip,
      trigger: "axis",
      backgroundColor: e.background,
      borderColor: e.grid,
      textStyle: { color: e.text }
    },
    xAxis: [f ? d[0] : m],
    yAxis: f ? [m] : d,
    series: b
  };
  return _.length && (L.visualMap = _), { option: L, empty: A, warnings: l };
}
function Bh(r, t) {
  if (typeof r == "string") return r.includes("var(") ? t(r) : r;
  if (Array.isArray(r)) {
    let e = !1;
    const i = r.map((n) => {
      const a = Bh(n, t);
      return a !== n && (e = !0), a;
    });
    return e ? i : r;
  }
  if (r && typeof r == "object") {
    let e = !1;
    const i = {};
    for (const [n, a] of Object.entries(r)) {
      const o = Bh(a, t);
      o !== a && (e = !0), i[n] = o;
    }
    return e ? i : r;
  }
  return r;
}
const $v = "rgb(1, 2, 3)";
function OS(r) {
  const t = r.ownerDocument ?? document, e = t.createElement("span");
  e.style.cssText = `position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;color:${$v}`;
  const i = t.createElement("span");
  e.appendChild(i), r.appendChild(e);
  const n = /* @__PURE__ */ new Map();
  return Object.assign((o) => {
    const s = n.get(o);
    if (s !== void 0) return s;
    i.style.color = "", i.style.color = o;
    const l = getComputedStyle(i).color, u = !l || l === $v ? o : l;
    return n.set(o, u), u;
  }, { dispose: () => e.remove() });
}
function NS(r) {
  var t, e;
  return JSON.stringify([(t = r.themes) == null ? void 0 : t.theme, (e = r.themes) == null ? void 0 : e.darkMode, r.selectedTheme ?? null]);
}
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var zh = function(r, t) {
  return zh = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, i) {
    e.__proto__ = i;
  } || function(e, i) {
    for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n]);
  }, zh(r, t);
};
function O(r, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  zh(r, t);
  function e() {
    this.constructor = r;
  }
  r.prototype = t === null ? Object.create(t) : (e.prototype = t.prototype, new e());
}
var BS = /* @__PURE__ */ function() {
  function r() {
    this.firefox = !1, this.ie = !1, this.edge = !1, this.newEdge = !1, this.weChat = !1;
  }
  return r;
}(), zS = /* @__PURE__ */ function() {
  function r() {
    this.browser = new BS(), this.node = !1, this.wxa = !1, this.worker = !1, this.svgSupported = !1, this.touchEventsSupported = !1, this.pointerEventsSupported = !1, this.domSupported = !1, this.transformSupported = !1, this.transform3dSupported = !1, this.hasGlobalWindow = typeof window < "u";
  }
  return r;
}(), K = new zS();
typeof wx == "object" && typeof wx.getSystemInfoSync == "function" ? (K.wxa = !0, K.touchEventsSupported = !0) : typeof document > "u" && typeof self < "u" ? K.worker = !0 : !K.hasGlobalWindow || "Deno" in window ? (K.node = !0, K.svgSupported = !0) : FS(navigator.userAgent, K);
function FS(r, t) {
  var e = t.browser, i = r.match(/Firefox\/([\d.]+)/), n = r.match(/MSIE\s([\d.]+)/) || r.match(/Trident\/.+?rv:(([\d.]+))/), a = r.match(/Edge?\/([\d.]+)/), o = /micromessenger/i.test(r);
  i && (e.firefox = !0, e.version = i[1]), n && (e.ie = !0, e.version = n[1]), a && (e.edge = !0, e.version = a[1], e.newEdge = +a[1].split(".")[0] > 18), o && (e.weChat = !0), t.svgSupported = typeof SVGRect < "u", t.touchEventsSupported = "ontouchstart" in window && !e.ie && !e.edge, t.pointerEventsSupported = "onpointerdown" in window && (e.edge || e.ie && +e.version >= 11), t.domSupported = typeof document < "u";
  var s = document.documentElement.style;
  t.transform3dSupported = (e.ie && "transition" in s || e.edge || "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix() || "MozPerspective" in s) && !("OTransition" in s), t.transformSupported = t.transform3dSupported || e.ie && +e.version >= 9;
}
var sc = 12, VS = "sans-serif", Li = sc + "px " + VS, HS = 20, $S = 100, GS = "007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N";
function WS(r) {
  var t = {};
  if (typeof JSON > "u")
    return t;
  for (var e = 0; e < r.length; e++) {
    var i = String.fromCharCode(e + 32), n = (r.charCodeAt(e) - HS) / $S;
    t[i] = n;
  }
  return t;
}
var US = WS(GS), In = {
  createCanvas: function() {
    return typeof document < "u" && document.createElement("canvas");
  },
  measureText: /* @__PURE__ */ function() {
    var r, t;
    return function(e, i) {
      if (!r) {
        var n = In.createCanvas();
        r = n && n.getContext("2d");
      }
      if (r)
        return t !== i && (t = r.font = i || Li), r.measureText(e);
      e = e || "", i = i || Li;
      var a = /((?:\d+)?\.?\d*)px/.exec(i), o = a && +a[1] || sc, s = 0;
      if (i.indexOf("mono") >= 0)
        s = o * e.length;
      else
        for (var l = 0; l < e.length; l++) {
          var u = US[e[l]];
          s += u == null ? o : u * o;
        }
      return { width: s };
    };
  }(),
  loadImage: function(r, t, e) {
    var i = new Image();
    return i.onload = t, i.onerror = e, i.src = r, i;
  }
}, Iy = Pn([
  "Function",
  "RegExp",
  "Date",
  "Error",
  "CanvasGradient",
  "CanvasPattern",
  "Image",
  "Canvas"
], function(r, t) {
  return r["[object " + t + "]"] = !0, r;
}, {}), Py = Pn([
  "Int8",
  "Uint8",
  "Uint8Clamped",
  "Int16",
  "Uint16",
  "Int32",
  "Uint32",
  "Float32",
  "Float64"
], function(r, t) {
  return r["[object " + t + "Array]"] = !0, r;
}, {}), ro = Object.prototype.toString, sl = Array.prototype, YS = sl.forEach, XS = sl.filter, lc = sl.slice, ZS = sl.map, Gv = (function() {
}).constructor, mo = Gv ? Gv.prototype : null, uc = "__proto__", qS = 2311;
function Ry() {
  return qS++;
}
function hc() {
  for (var r = [], t = 0; t < arguments.length; t++)
    r[t] = arguments[t];
  typeof console < "u" && console.error.apply(console, r);
}
function Z(r) {
  if (r == null || typeof r != "object")
    return r;
  var t = r, e = ro.call(r);
  if (e === "[object Array]") {
    if (!xa(r)) {
      t = [];
      for (var i = 0, n = r.length; i < n; i++)
        t[i] = Z(r[i]);
    }
  } else if (Py[e]) {
    if (!xa(r)) {
      var a = r.constructor;
      if (a.from)
        t = a.from(r);
      else {
        t = new a(r.length);
        for (var i = 0, n = r.length; i < n; i++)
          t[i] = r[i];
      }
    }
  } else if (!Iy[e] && !xa(r) && !za(r)) {
    t = {};
    for (var o in r)
      r.hasOwnProperty(o) && o !== uc && (t[o] = Z(r[o]));
  }
  return t;
}
function it(r, t, e) {
  if (!U(t) || !U(r))
    return e ? Z(t) : r;
  for (var i in t)
    if (t.hasOwnProperty(i) && i !== uc) {
      var n = r[i], a = t[i];
      U(a) && U(n) && !z(a) && !z(n) && !za(a) && !za(n) && !Wv(a) && !Wv(n) && !xa(a) && !xa(n) ? it(n, a, e) : (e || !(i in r)) && (r[i] = Z(t[i]));
    }
  return r;
}
function B(r, t) {
  if (Object.assign)
    Object.assign(r, t);
  else
    for (var e in t)
      t.hasOwnProperty(e) && e !== uc && (r[e] = t[e]);
  return r;
}
function ut(r, t, e) {
  for (var i = gt(t), n = 0, a = i.length; n < a; n++) {
    var o = i[n];
    r[o] == null && (r[o] = t[o]);
  }
  return r;
}
function ot(r, t) {
  if (r) {
    if (r.indexOf)
      return r.indexOf(t);
    for (var e = 0, i = r.length; e < i; e++)
      if (r[e] === t)
        return e;
  }
  return -1;
}
function KS(r, t) {
  var e = r.prototype;
  function i() {
  }
  i.prototype = t.prototype, r.prototype = new i();
  for (var n in e)
    e.hasOwnProperty(n) && (r.prototype[n] = e[n]);
  r.prototype.constructor = r, r.superClass = t;
}
function Fe(r, t, e) {
  if (r = "prototype" in r ? r.prototype : r, t = "prototype" in t ? t.prototype : t, Object.getOwnPropertyNames)
    for (var i = Object.getOwnPropertyNames(t), n = 0; n < i.length; n++) {
      var a = i[n];
      a !== "constructor" && r[a] == null && (r[a] = t[a]);
    }
  else
    ut(r, t);
}
function ee(r) {
  return !r || typeof r == "string" ? !1 : typeof r.length == "number";
}
function D(r, t, e) {
  if (r && t)
    if (r.forEach && r.forEach === YS)
      r.forEach(t, e);
    else if (r.length === +r.length)
      for (var i = 0, n = r.length; i < n; i++)
        t.call(e, r[i], i, r);
    else
      for (var a in r)
        r.hasOwnProperty(a) && t.call(e, r[a], a, r);
}
function $(r, t, e) {
  if (!r)
    return [];
  if (!t)
    return fc(r);
  if (r.map && r.map === ZS)
    return r.map(t, e);
  for (var i = [], n = 0, a = r.length; n < a; n++)
    i.push(t.call(e, r[n], n, r));
  return i;
}
function Pn(r, t, e, i) {
  if (r && t) {
    for (var n = 0, a = r.length; n < a; n++)
      e = t.call(i, e, r[n], n, r);
    return e;
  }
}
function wt(r, t, e) {
  if (!r)
    return [];
  if (!t)
    return fc(r);
  if (r.filter && r.filter === XS)
    return r.filter(t, e);
  for (var i = [], n = 0, a = r.length; n < a; n++)
    t.call(e, r[n], n, r) && i.push(r[n]);
  return i;
}
function gt(r) {
  if (!r)
    return [];
  if (Object.keys)
    return Object.keys(r);
  var t = [];
  for (var e in r)
    r.hasOwnProperty(e) && t.push(e);
  return t;
}
function QS(r, t) {
  for (var e = [], i = 2; i < arguments.length; i++)
    e[i - 2] = arguments[i];
  return function() {
    return r.apply(t, e.concat(lc.call(arguments)));
  };
}
var W = mo && X(mo.bind) ? mo.call.bind(mo.bind) : QS;
function pt(r) {
  for (var t = [], e = 1; e < arguments.length; e++)
    t[e - 1] = arguments[e];
  return function() {
    return r.apply(this, t.concat(lc.call(arguments)));
  };
}
function z(r) {
  return Array.isArray ? Array.isArray(r) : ro.call(r) === "[object Array]";
}
function X(r) {
  return typeof r == "function";
}
function H(r) {
  return typeof r == "string";
}
function Fh(r) {
  return ro.call(r) === "[object String]";
}
function mt(r) {
  return typeof r == "number";
}
function U(r) {
  var t = typeof r;
  return t === "function" || !!r && t === "object";
}
function Wv(r) {
  return !!Iy[ro.call(r)];
}
function re(r) {
  return !!Py[ro.call(r)];
}
function za(r) {
  return typeof r == "object" && typeof r.nodeType == "number" && typeof r.ownerDocument == "object";
}
function ll(r) {
  return r.colorStops != null;
}
function jS(r) {
  return r.image != null;
}
function Cs(r) {
  return r !== r;
}
function Ii() {
  for (var r = [], t = 0; t < arguments.length; t++)
    r[t] = arguments[t];
  for (var e = 0, i = r.length; e < i; e++)
    if (r[e] != null)
      return r[e];
}
function j(r, t) {
  return r ?? t;
}
function hs(r, t, e) {
  return r ?? t ?? e;
}
function fc(r) {
  for (var t = [], e = 1; e < arguments.length; e++)
    t[e - 1] = arguments[e];
  return lc.apply(r, t);
}
function ky(r) {
  if (typeof r == "number")
    return [r, r, r, r];
  var t = r.length;
  return t === 2 ? [r[0], r[1], r[0], r[1]] : t === 3 ? [r[0], r[1], r[2], r[1]] : r;
}
function Je(r, t) {
  if (!r)
    throw new Error(t);
}
function Ke(r) {
  return r == null ? null : typeof r.trim == "function" ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
}
var Ey = "__ec_primitive__";
function Vh(r) {
  r[Ey] = !0;
}
function xa(r) {
  return r[Ey];
}
var JS = function() {
  function r() {
    this.data = {};
  }
  return r.prototype.delete = function(t) {
    var e = this.has(t);
    return e && delete this.data[t], e;
  }, r.prototype.has = function(t) {
    return this.data.hasOwnProperty(t);
  }, r.prototype.get = function(t) {
    return this.data[t];
  }, r.prototype.set = function(t, e) {
    return this.data[t] = e, this;
  }, r.prototype.keys = function() {
    return gt(this.data);
  }, r.prototype.forEach = function(t) {
    var e = this.data;
    for (var i in e)
      e.hasOwnProperty(i) && t(e[i], i);
  }, r;
}(), Oy = typeof Map == "function";
function tx() {
  return Oy ? /* @__PURE__ */ new Map() : new JS();
}
var ex = function() {
  function r(t) {
    var e = z(t);
    this.data = tx();
    var i = this;
    t instanceof r ? t.each(n) : t && D(t, n);
    function n(a, o) {
      e ? i.set(a, o) : i.set(o, a);
    }
  }
  return r.prototype.hasKey = function(t) {
    return this.data.has(t);
  }, r.prototype.get = function(t) {
    return this.data.get(t);
  }, r.prototype.set = function(t, e) {
    return this.data.set(t, e), e;
  }, r.prototype.each = function(t, e) {
    this.data.forEach(function(i, n) {
      t.call(e, i, n);
    });
  }, r.prototype.keys = function() {
    var t = this.data.keys();
    return Oy ? Array.from(t) : t;
  }, r.prototype.removeKey = function(t) {
    this.data.delete(t);
  }, r;
}();
function Q(r) {
  return new ex(r);
}
function rx(r, t) {
  for (var e = new r.constructor(r.length + t.length), i = 0; i < r.length; i++)
    e[i] = r[i];
  for (var n = r.length, i = 0; i < t.length; i++)
    e[i + n] = t[i];
  return e;
}
function ul(r, t) {
  var e;
  if (Object.create)
    e = Object.create(r);
  else {
    var i = function() {
    };
    i.prototype = r, e = new i();
  }
  return t && B(e, t), e;
}
function Ny(r) {
  var t = r.style;
  t.webkitUserSelect = "none", t.userSelect = "none", t.webkitTapHighlightColor = "rgba(0,0,0,0)", t["-webkit-touch-callout"] = "none";
}
function Pi(r, t) {
  return r.hasOwnProperty(t);
}
function $t() {
}
var ix = 180 / Math.PI;
function Rn(r, t) {
  return r == null && (r = 0), t == null && (t = 0), [r, t];
}
function nx(r) {
  return [r[0], r[1]];
}
function Uv(r, t, e) {
  return r[0] = t[0] + e[0], r[1] = t[1] + e[1], r;
}
function By(r, t, e) {
  return r[0] = t[0] - e[0], r[1] = t[1] - e[1], r;
}
function ax(r) {
  return Math.sqrt(ox(r));
}
function ox(r) {
  return r[0] * r[0] + r[1] * r[1];
}
function Zl(r, t, e) {
  return r[0] = t[0] * e, r[1] = t[1] * e, r;
}
function cc(r, t) {
  var e = ax(t);
  return e === 0 ? (r[0] = 0, r[1] = 0) : (r[0] = t[0] / e, r[1] = t[1] / e), r;
}
function Hh(r, t) {
  return Math.sqrt((r[0] - t[0]) * (r[0] - t[0]) + (r[1] - t[1]) * (r[1] - t[1]));
}
var $h = Hh;
function sx(r, t) {
  return (r[0] - t[0]) * (r[0] - t[0]) + (r[1] - t[1]) * (r[1] - t[1]);
}
var pn = sx;
function ql(r, t, e, i) {
  return r[0] = t[0] + i * (e[0] - t[0]), r[1] = t[1] + i * (e[1] - t[1]), r;
}
function we(r, t, e) {
  var i = t[0], n = t[1];
  return r[0] = e[0] * i + e[2] * n + e[4], r[1] = e[1] * i + e[3] * n + e[5], r;
}
function ln(r, t, e) {
  return r[0] = Math.min(t[0], e[0]), r[1] = Math.min(t[1], e[1]), r;
}
function un(r, t, e) {
  return r[0] = Math.max(t[0], e[0]), r[1] = Math.max(t[1], e[1]), r;
}
var Vi = /* @__PURE__ */ function() {
  function r(t, e) {
    this.target = t, this.topTarget = e && e.topTarget;
  }
  return r;
}(), lx = function() {
  function r(t) {
    this.handler = t, t.on("mousedown", this._dragStart, this), t.on("mousemove", this._drag, this), t.on("mouseup", this._dragEnd, this);
  }
  return r.prototype._dragStart = function(t) {
    for (var e = t.target; e && !e.draggable; )
      e = e.parent || e.__hostTarget;
    e && (this._draggingTarget = e, e.dragging = !0, this._x = t.offsetX, this._y = t.offsetY, this.handler.dispatchToElement(new Vi(e, t), "dragstart", t.event));
  }, r.prototype._drag = function(t) {
    var e = this._draggingTarget;
    if (e) {
      var i = t.offsetX, n = t.offsetY, a = i - this._x, o = n - this._y;
      this._x = i, this._y = n, e.drift(a, o, t), this.handler.dispatchToElement(new Vi(e, t), "drag", t.event);
      var s = this.handler.findHover(i, n, e).target, l = this._dropTarget;
      this._dropTarget = s, e !== s && (l && s !== l && this.handler.dispatchToElement(new Vi(l, t), "dragleave", t.event), s && s !== l && this.handler.dispatchToElement(new Vi(s, t), "dragenter", t.event));
    }
  }, r.prototype._dragEnd = function(t) {
    var e = this._draggingTarget;
    e && (e.dragging = !1), this.handler.dispatchToElement(new Vi(e, t), "dragend", t.event), this._dropTarget && this.handler.dispatchToElement(new Vi(this._dropTarget, t), "drop", t.event), this._draggingTarget = null, this._dropTarget = null;
  }, r;
}(), Ve = function() {
  function r(t) {
    t && (this._$eventProcessor = t);
  }
  return r.prototype.on = function(t, e, i, n) {
    this._$handlers || (this._$handlers = {});
    var a = this._$handlers;
    if (typeof e == "function" && (n = i, i = e, e = null), !i || !t)
      return this;
    var o = this._$eventProcessor;
    e != null && o && o.normalizeQuery && (e = o.normalizeQuery(e)), a[t] || (a[t] = []);
    for (var s = 0; s < a[t].length; s++)
      if (a[t][s].h === i)
        return this;
    var l = {
      h: i,
      query: e,
      ctx: n || this,
      callAtLast: i.zrEventfulCallAtLast
    }, u = a[t].length - 1, h = a[t][u];
    return h && h.callAtLast ? a[t].splice(u, 0, l) : a[t].push(l), this;
  }, r.prototype.isSilent = function(t) {
    var e = this._$handlers;
    return !e || !e[t] || !e[t].length;
  }, r.prototype.off = function(t, e) {
    var i = this._$handlers;
    if (!i)
      return this;
    if (!t)
      return this._$handlers = {}, this;
    if (e) {
      if (i[t]) {
        for (var n = [], a = 0, o = i[t].length; a < o; a++)
          i[t][a].h !== e && n.push(i[t][a]);
        i[t] = n;
      }
      i[t] && i[t].length === 0 && delete i[t];
    } else
      delete i[t];
    return this;
  }, r.prototype.trigger = function(t) {
    for (var e = [], i = 1; i < arguments.length; i++)
      e[i - 1] = arguments[i];
    if (!this._$handlers)
      return this;
    var n = this._$handlers[t], a = this._$eventProcessor;
    if (n)
      for (var o = e.length, s = n.length, l = 0; l < s; l++) {
        var u = n[l];
        if (!(a && a.filter && u.query != null && !a.filter(t, u.query)))
          switch (o) {
            case 0:
              u.h.call(u.ctx);
              break;
            case 1:
              u.h.call(u.ctx, e[0]);
              break;
            case 2:
              u.h.call(u.ctx, e[0], e[1]);
              break;
            default:
              u.h.apply(u.ctx, e);
              break;
          }
      }
    return a && a.afterTrigger && a.afterTrigger(t), this;
  }, r.prototype.triggerWithContext = function(t) {
    for (var e = [], i = 1; i < arguments.length; i++)
      e[i - 1] = arguments[i];
    if (!this._$handlers)
      return this;
    var n = this._$handlers[t], a = this._$eventProcessor;
    if (n)
      for (var o = e.length, s = e[o - 1], l = n.length, u = 0; u < l; u++) {
        var h = n[u];
        if (!(a && a.filter && h.query != null && !a.filter(t, h.query)))
          switch (o) {
            case 0:
              h.h.call(s);
              break;
            case 1:
              h.h.call(s, e[0]);
              break;
            case 2:
              h.h.call(s, e[0], e[1]);
              break;
            default:
              h.h.apply(s, e.slice(1, o - 1));
              break;
          }
      }
    return a && a.afterTrigger && a.afterTrigger(t), this;
  }, r;
}(), ux = Math.log(2);
function Gh(r, t, e, i, n, a) {
  var o = i + "-" + n, s = r.length;
  if (a.hasOwnProperty(o))
    return a[o];
  if (t === 1) {
    var l = Math.round(Math.log((1 << s) - 1 & ~n) / ux);
    return r[e][l];
  }
  for (var u = i | 1 << e, h = e + 1; i & 1 << h; )
    h++;
  for (var f = 0, v = 0, c = 0; v < s; v++) {
    var d = 1 << v;
    d & n || (f += (c % 2 ? -1 : 1) * r[e][v] * Gh(r, t - 1, h, u, n | d, a), c++);
  }
  return a[o] = f, f;
}
function Yv(r, t) {
  var e = [
    [r[0], r[1], 1, 0, 0, 0, -t[0] * r[0], -t[0] * r[1]],
    [0, 0, 0, r[0], r[1], 1, -t[1] * r[0], -t[1] * r[1]],
    [r[2], r[3], 1, 0, 0, 0, -t[2] * r[2], -t[2] * r[3]],
    [0, 0, 0, r[2], r[3], 1, -t[3] * r[2], -t[3] * r[3]],
    [r[4], r[5], 1, 0, 0, 0, -t[4] * r[4], -t[4] * r[5]],
    [0, 0, 0, r[4], r[5], 1, -t[5] * r[4], -t[5] * r[5]],
    [r[6], r[7], 1, 0, 0, 0, -t[6] * r[6], -t[6] * r[7]],
    [0, 0, 0, r[6], r[7], 1, -t[7] * r[6], -t[7] * r[7]]
  ], i = {}, n = Gh(e, 8, 0, 0, 0, i);
  if (n !== 0) {
    for (var a = [], o = 0; o < 8; o++)
      for (var s = 0; s < 8; s++)
        a[s] == null && (a[s] = 0), a[s] += ((o + s) % 2 ? -1 : 1) * Gh(e, 7, o === 0 ? 1 : 0, 1 << o, 1 << s, i) / n * t[o];
    return function(l, u, h) {
      var f = u * a[6] + h * a[7] + 1;
      l[0] = (u * a[0] + h * a[1] + a[2]) / f, l[1] = (u * a[3] + h * a[4] + a[5]) / f;
    };
  }
}
var Xv = "___zrEVENTSAVED", Kl = [];
function hx(r, t, e, i, n) {
  return Wh(Kl, t, i, n, !0) && Wh(r, e, Kl[0], Kl[1]);
}
function Wh(r, t, e, i, n) {
  if (t.getBoundingClientRect && K.domSupported && !zy(t)) {
    var a = t[Xv] || (t[Xv] = {}), o = fx(t, a), s = cx(o, a, n);
    if (s)
      return s(r, e, i), !0;
  }
  return !1;
}
function fx(r, t) {
  var e = t.markers;
  if (e)
    return e;
  e = t.markers = [];
  for (var i = ["left", "right"], n = ["top", "bottom"], a = 0; a < 4; a++) {
    var o = document.createElement("div"), s = o.style, l = a % 2, u = (a >> 1) % 2;
    s.cssText = [
      "position: absolute",
      "visibility: hidden",
      "padding: 0",
      "margin: 0",
      "border-width: 0",
      "user-select: none",
      "width:0",
      "height:0",
      i[l] + ":0",
      n[u] + ":0",
      i[1 - l] + ":auto",
      n[1 - u] + ":auto",
      ""
    ].join("!important;"), r.appendChild(o), e.push(o);
  }
  return e;
}
function cx(r, t, e) {
  for (var i = e ? "invTrans" : "trans", n = t[i], a = t.srcCoords, o = [], s = [], l = !0, u = 0; u < 4; u++) {
    var h = r[u].getBoundingClientRect(), f = 2 * u, v = h.left, c = h.top;
    o.push(v, c), l = l && a && v === a[f] && c === a[f + 1], s.push(r[u].offsetLeft, r[u].offsetTop);
  }
  return l && n ? n : (t.srcCoords = o, t[i] = e ? Yv(s, o) : Yv(o, s));
}
function zy(r) {
  return r.nodeName.toUpperCase() === "CANVAS";
}
var vx = /([&<>"'])/g, dx = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function Kt(r) {
  return r == null ? "" : (r + "").replace(vx, function(t, e) {
    return dx[e];
  });
}
var px = /^(?:mouse|pointer|contextmenu|drag|drop)|click/, Ql = [], gx = K.browser.firefox && +K.browser.version.split(".")[0] < 39;
function Uh(r, t, e, i) {
  return e = e || {}, i ? Zv(r, t, e) : gx && t.layerX != null && t.layerX !== t.offsetX ? (e.zrX = t.layerX, e.zrY = t.layerY) : t.offsetX != null ? (e.zrX = t.offsetX, e.zrY = t.offsetY) : Zv(r, t, e), e;
}
function Zv(r, t, e) {
  if (K.domSupported && r.getBoundingClientRect) {
    var i = t.clientX, n = t.clientY;
    if (zy(r)) {
      var a = r.getBoundingClientRect();
      e.zrX = i - a.left, e.zrY = n - a.top;
      return;
    } else if (Wh(Ql, r, i, n)) {
      e.zrX = Ql[0], e.zrY = Ql[1];
      return;
    }
  }
  e.zrX = e.zrY = 0;
}
function vc(r) {
  return r || window.event;
}
function ge(r, t, e) {
  if (t = vc(t), t.zrX != null)
    return t;
  var i = t.type, n = i && i.indexOf("touch") >= 0;
  if (n) {
    var o = i !== "touchend" ? t.targetTouches[0] : t.changedTouches[0];
    o && Uh(r, o, t, e);
  } else {
    Uh(r, t, t, e);
    var a = mx(t);
    t.zrDelta = a ? a / 120 : -(t.detail || 0) / 3;
  }
  var s = t.button;
  return t.which == null && s !== void 0 && px.test(t.type) && (t.which = s & 1 ? 1 : s & 2 ? 3 : s & 4 ? 2 : 0), t;
}
function mx(r) {
  var t = r.wheelDelta;
  if (t)
    return t;
  var e = r.deltaX, i = r.deltaY;
  if (e == null || i == null)
    return t;
  var n = Math.abs(i !== 0 ? i : e), a = i > 0 ? -1 : i < 0 ? 1 : e > 0 ? -1 : 1;
  return 3 * n * a;
}
function yx(r, t, e, i) {
  r.addEventListener(t, e, i);
}
function _x(r, t, e, i) {
  r.removeEventListener(t, e, i);
}
var dr = function(r) {
  r.preventDefault(), r.stopPropagation(), r.cancelBubble = !0;
};
function qv(r) {
  return r.which === 2 || r.which === 3;
}
var bx = function() {
  function r() {
    this._track = [];
  }
  return r.prototype.recognize = function(t, e, i) {
    return this._doTrack(t, e, i), this._recognize(t);
  }, r.prototype.clear = function() {
    return this._track.length = 0, this;
  }, r.prototype._doTrack = function(t, e, i) {
    var n = t.touches;
    if (n) {
      for (var a = {
        points: [],
        touches: [],
        target: e,
        event: t
      }, o = 0, s = n.length; o < s; o++) {
        var l = n[o], u = Uh(i, l, {});
        a.points.push([u.zrX, u.zrY]), a.touches.push(l);
      }
      this._track.push(a);
    }
  }, r.prototype._recognize = function(t) {
    for (var e in jl)
      if (jl.hasOwnProperty(e)) {
        var i = jl[e](this._track, t);
        if (i)
          return i;
      }
  }, r;
}();
function Kv(r) {
  var t = r[1][0] - r[0][0], e = r[1][1] - r[0][1];
  return Math.sqrt(t * t + e * e);
}
function Sx(r) {
  return [
    (r[0][0] + r[1][0]) / 2,
    (r[0][1] + r[1][1]) / 2
  ];
}
var jl = {
  pinch: function(r, t) {
    var e = r.length;
    if (e) {
      var i = (r[e - 1] || {}).points, n = (r[e - 2] || {}).points || i;
      if (n && n.length > 1 && i && i.length > 1) {
        var a = Kv(i) / Kv(n);
        !isFinite(a) && (a = 1), t.pinchScale = a;
        var o = Sx(i);
        return t.pinchX = o[0], t.pinchY = o[1], {
          type: "pinch",
          target: r[0].target,
          event: t
        };
      }
    }
  }
};
function gn() {
  return [1, 0, 0, 1, 0, 0];
}
function dc(r) {
  return r[0] = 1, r[1] = 0, r[2] = 0, r[3] = 1, r[4] = 0, r[5] = 0, r;
}
function xx(r, t) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r[4] = t[4], r[5] = t[5], r;
}
function mn(r, t, e) {
  var i = t[0] * e[0] + t[2] * e[1], n = t[1] * e[0] + t[3] * e[1], a = t[0] * e[2] + t[2] * e[3], o = t[1] * e[2] + t[3] * e[3], s = t[0] * e[4] + t[2] * e[5] + t[4], l = t[1] * e[4] + t[3] * e[5] + t[5];
  return r[0] = i, r[1] = n, r[2] = a, r[3] = o, r[4] = s, r[5] = l, r;
}
function Yh(r, t, e) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r[4] = t[4] + e[0], r[5] = t[5] + e[1], r;
}
function pc(r, t, e, i) {
  i === void 0 && (i = [0, 0]);
  var n = t[0], a = t[2], o = t[4], s = t[1], l = t[3], u = t[5], h = Math.sin(e), f = Math.cos(e);
  return r[0] = n * f + s * h, r[1] = -n * h + s * f, r[2] = a * f + l * h, r[3] = -a * h + f * l, r[4] = f * (o - i[0]) + h * (u - i[1]) + i[0], r[5] = f * (u - i[1]) - h * (o - i[0]) + i[1], r;
}
function Mx(r, t, e) {
  var i = e[0], n = e[1];
  return r[0] = t[0] * i, r[1] = t[1] * n, r[2] = t[2] * i, r[3] = t[3] * n, r[4] = t[4] * i, r[5] = t[5] * n, r;
}
function hl(r, t) {
  var e = t[0], i = t[2], n = t[4], a = t[1], o = t[3], s = t[5], l = e * o - a * i;
  return l ? (l = 1 / l, r[0] = o * l, r[1] = -a * l, r[2] = -i * l, r[3] = e * l, r[4] = (i * s - o * n) * l, r[5] = (a * n - e * s) * l, r) : null;
}
var tt = function() {
  function r(t, e) {
    this.x = t || 0, this.y = e || 0;
  }
  return r.prototype.copy = function(t) {
    return this.x = t.x, this.y = t.y, this;
  }, r.prototype.clone = function() {
    return new r(this.x, this.y);
  }, r.prototype.set = function(t, e) {
    return this.x = t, this.y = e, this;
  }, r.prototype.equal = function(t) {
    return t.x === this.x && t.y === this.y;
  }, r.prototype.add = function(t) {
    return this.x += t.x, this.y += t.y, this;
  }, r.prototype.scale = function(t) {
    this.x *= t, this.y *= t;
  }, r.prototype.scaleAndAdd = function(t, e) {
    this.x += t.x * e, this.y += t.y * e;
  }, r.prototype.sub = function(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }, r.prototype.dot = function(t) {
    return this.x * t.x + this.y * t.y;
  }, r.prototype.len = function() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }, r.prototype.lenSquare = function() {
    return this.x * this.x + this.y * this.y;
  }, r.prototype.normalize = function() {
    var t = this.len();
    return this.x /= t, this.y /= t, this;
  }, r.prototype.distance = function(t) {
    var e = this.x - t.x, i = this.y - t.y;
    return Math.sqrt(e * e + i * i);
  }, r.prototype.distanceSquare = function(t) {
    var e = this.x - t.x, i = this.y - t.y;
    return e * e + i * i;
  }, r.prototype.negate = function() {
    return this.x = -this.x, this.y = -this.y, this;
  }, r.prototype.transform = function(t) {
    if (t) {
      var e = this.x, i = this.y;
      return this.x = t[0] * e + t[2] * i + t[4], this.y = t[1] * e + t[3] * i + t[5], this;
    }
  }, r.prototype.toArray = function(t) {
    return t[0] = this.x, t[1] = this.y, t;
  }, r.prototype.fromArray = function(t) {
    this.x = t[0], this.y = t[1];
  }, r.set = function(t, e, i) {
    t.x = e, t.y = i;
  }, r.copy = function(t, e) {
    t.x = e.x, t.y = e.y;
  }, r.len = function(t) {
    return Math.sqrt(t.x * t.x + t.y * t.y);
  }, r.lenSquare = function(t) {
    return t.x * t.x + t.y * t.y;
  }, r.dot = function(t, e) {
    return t.x * e.x + t.y * e.y;
  }, r.add = function(t, e, i) {
    t.x = e.x + i.x, t.y = e.y + i.y;
  }, r.sub = function(t, e, i) {
    t.x = e.x - i.x, t.y = e.y - i.y;
  }, r.scale = function(t, e, i) {
    t.x = e.x * i, t.y = e.y * i;
  }, r.scaleAndAdd = function(t, e, i, n) {
    t.x = e.x + i.x * n, t.y = e.y + i.y * n;
  }, r.lerp = function(t, e, i, n) {
    var a = 1 - n;
    t.x = a * e.x + n * i.x, t.y = a * e.y + n * i.y;
  }, r;
}(), yo = Math.min, _o = Math.max, Wr = new tt(), Ur = new tt(), Yr = new tt(), Xr = new tt(), Hn = new tt(), $n = new tt(), lt = function() {
  function r(t, e, i, n) {
    i < 0 && (t = t + i, i = -i), n < 0 && (e = e + n, n = -n), this.x = t, this.y = e, this.width = i, this.height = n;
  }
  return r.prototype.union = function(t) {
    var e = yo(t.x, this.x), i = yo(t.y, this.y);
    isFinite(this.x) && isFinite(this.width) ? this.width = _o(t.x + t.width, this.x + this.width) - e : this.width = t.width, isFinite(this.y) && isFinite(this.height) ? this.height = _o(t.y + t.height, this.y + this.height) - i : this.height = t.height, this.x = e, this.y = i;
  }, r.prototype.applyTransform = function(t) {
    r.applyTransform(this, this, t);
  }, r.prototype.calculateTransform = function(t) {
    var e = this, i = t.width / e.width, n = t.height / e.height, a = gn();
    return Yh(a, a, [-e.x, -e.y]), Mx(a, a, [i, n]), Yh(a, a, [t.x, t.y]), a;
  }, r.prototype.intersect = function(t, e) {
    if (!t)
      return !1;
    t instanceof r || (t = r.create(t));
    var i = this, n = i.x, a = i.x + i.width, o = i.y, s = i.y + i.height, l = t.x, u = t.x + t.width, h = t.y, f = t.y + t.height, v = !(a < l || u < n || s < h || f < o);
    if (e) {
      var c = 1 / 0, d = 0, p = Math.abs(a - l), g = Math.abs(u - n), m = Math.abs(s - h), y = Math.abs(f - o), _ = Math.min(p, g), b = Math.min(m, y);
      a < l || u < n ? _ > d && (d = _, p < g ? tt.set($n, -p, 0) : tt.set($n, g, 0)) : _ < c && (c = _, p < g ? tt.set(Hn, p, 0) : tt.set(Hn, -g, 0)), s < h || f < o ? b > d && (d = b, m < y ? tt.set($n, 0, -m) : tt.set($n, 0, y)) : _ < c && (c = _, m < y ? tt.set(Hn, 0, m) : tt.set(Hn, 0, -y));
    }
    return e && tt.copy(e, v ? Hn : $n), v;
  }, r.prototype.contain = function(t, e) {
    var i = this;
    return t >= i.x && t <= i.x + i.width && e >= i.y && e <= i.y + i.height;
  }, r.prototype.clone = function() {
    return new r(this.x, this.y, this.width, this.height);
  }, r.prototype.copy = function(t) {
    r.copy(this, t);
  }, r.prototype.plain = function() {
    return {
      x: this.x,
      y: this.y,
      width: this.width,
      height: this.height
    };
  }, r.prototype.isFinite = function() {
    return isFinite(this.x) && isFinite(this.y) && isFinite(this.width) && isFinite(this.height);
  }, r.prototype.isZero = function() {
    return this.width === 0 || this.height === 0;
  }, r.create = function(t) {
    return new r(t.x, t.y, t.width, t.height);
  }, r.copy = function(t, e) {
    t.x = e.x, t.y = e.y, t.width = e.width, t.height = e.height;
  }, r.applyTransform = function(t, e, i) {
    if (!i) {
      t !== e && r.copy(t, e);
      return;
    }
    if (i[1] < 1e-5 && i[1] > -1e-5 && i[2] < 1e-5 && i[2] > -1e-5) {
      var n = i[0], a = i[3], o = i[4], s = i[5];
      t.x = e.x * n + o, t.y = e.y * a + s, t.width = e.width * n, t.height = e.height * a, t.width < 0 && (t.x += t.width, t.width = -t.width), t.height < 0 && (t.y += t.height, t.height = -t.height);
      return;
    }
    Wr.x = Yr.x = e.x, Wr.y = Xr.y = e.y, Ur.x = Xr.x = e.x + e.width, Ur.y = Yr.y = e.y + e.height, Wr.transform(i), Xr.transform(i), Ur.transform(i), Yr.transform(i), t.x = yo(Wr.x, Ur.x, Yr.x, Xr.x), t.y = yo(Wr.y, Ur.y, Yr.y, Xr.y);
    var l = _o(Wr.x, Ur.x, Yr.x, Xr.x), u = _o(Wr.y, Ur.y, Yr.y, Xr.y);
    t.width = l - t.x, t.height = u - t.y;
  }, r;
}(), Fy = "silent";
function Tx(r, t, e) {
  return {
    type: r,
    event: e,
    target: t.target,
    topTarget: t.topTarget,
    cancelBubble: !1,
    offsetX: e.zrX,
    offsetY: e.zrY,
    gestureEvent: e.gestureEvent,
    pinchX: e.pinchX,
    pinchY: e.pinchY,
    pinchScale: e.pinchScale,
    wheelDelta: e.zrDelta,
    zrByTouch: e.zrByTouch,
    which: e.which,
    stop: Cx
  };
}
function Cx() {
  dr(this.event);
}
var Ax = function(r) {
  O(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.handler = null, e;
  }
  return t.prototype.dispose = function() {
  }, t.prototype.setCursor = function() {
  }, t;
}(Ve), Gn = /* @__PURE__ */ function() {
  function r(t, e) {
    this.x = t, this.y = e;
  }
  return r;
}(), Dx = [
  "click",
  "dblclick",
  "mousewheel",
  "mouseout",
  "mouseup",
  "mousedown",
  "mousemove",
  "contextmenu"
], Jl = new lt(0, 0, 0, 0), Vy = function(r) {
  O(t, r);
  function t(e, i, n, a, o) {
    var s = r.call(this) || this;
    return s._hovered = new Gn(0, 0), s.storage = e, s.painter = i, s.painterRoot = a, s._pointerSize = o, n = n || new Ax(), s.proxy = null, s.setHandlerProxy(n), s._draggingMgr = new lx(s), s;
  }
  return t.prototype.setHandlerProxy = function(e) {
    this.proxy && this.proxy.dispose(), e && (D(Dx, function(i) {
      e.on && e.on(i, this[i], this);
    }, this), e.handler = this), this.proxy = e;
  }, t.prototype.mousemove = function(e) {
    var i = e.zrX, n = e.zrY, a = Hy(this, i, n), o = this._hovered, s = o.target;
    s && !s.__zr && (o = this.findHover(o.x, o.y), s = o.target);
    var l = this._hovered = a ? new Gn(i, n) : this.findHover(i, n), u = l.target, h = this.proxy;
    h.setCursor && h.setCursor(u ? u.cursor : "default"), s && u !== s && this.dispatchToElement(o, "mouseout", e), this.dispatchToElement(l, "mousemove", e), u && u !== s && this.dispatchToElement(l, "mouseover", e);
  }, t.prototype.mouseout = function(e) {
    var i = e.zrEventControl;
    i !== "only_globalout" && this.dispatchToElement(this._hovered, "mouseout", e), i !== "no_globalout" && this.trigger("globalout", { type: "globalout", event: e });
  }, t.prototype.resize = function() {
    this._hovered = new Gn(0, 0);
  }, t.prototype.dispatch = function(e, i) {
    var n = this[e];
    n && n.call(this, i);
  }, t.prototype.dispose = function() {
    this.proxy.dispose(), this.storage = null, this.proxy = null, this.painter = null;
  }, t.prototype.setCursorStyle = function(e) {
    var i = this.proxy;
    i.setCursor && i.setCursor(e);
  }, t.prototype.dispatchToElement = function(e, i, n) {
    e = e || {};
    var a = e.target;
    if (!(a && a.silent)) {
      for (var o = "on" + i, s = Tx(i, e, n); a && (a[o] && (s.cancelBubble = !!a[o].call(a, s)), a.trigger(i, s), a = a.__hostTarget ? a.__hostTarget : a.parent, !s.cancelBubble); )
        ;
      s.cancelBubble || (this.trigger(i, s), this.painter && this.painter.eachOtherLayer && this.painter.eachOtherLayer(function(l) {
        typeof l[o] == "function" && l[o].call(l, s), l.trigger && l.trigger(i, s);
      }));
    }
  }, t.prototype.findHover = function(e, i, n) {
    var a = this.storage.getDisplayList(), o = new Gn(e, i);
    if (Qv(a, o, e, i, n), this._pointerSize && !o.target) {
      for (var s = [], l = this._pointerSize, u = l / 2, h = new lt(e - u, i - u, l, l), f = a.length - 1; f >= 0; f--) {
        var v = a[f];
        v !== n && !v.ignore && !v.ignoreCoarsePointer && (!v.parent || !v.parent.ignoreCoarsePointer) && (Jl.copy(v.getBoundingRect()), v.transform && Jl.applyTransform(v.transform), Jl.intersect(h) && s.push(v));
      }
      if (s.length)
        for (var c = 4, d = Math.PI / 12, p = Math.PI * 2, g = 0; g < u; g += c)
          for (var m = 0; m < p; m += d) {
            var y = e + g * Math.cos(m), _ = i + g * Math.sin(m);
            if (Qv(s, o, y, _, n), o.target)
              return o;
          }
    }
    return o;
  }, t.prototype.processGesture = function(e, i) {
    this._gestureMgr || (this._gestureMgr = new bx());
    var n = this._gestureMgr;
    i === "start" && n.clear();
    var a = n.recognize(e, this.findHover(e.zrX, e.zrY, null).target, this.proxy.dom);
    if (i === "end" && n.clear(), a) {
      var o = a.type;
      e.gestureEvent = o;
      var s = new Gn();
      s.target = a.target, this.dispatchToElement(s, o, a.event);
    }
  }, t;
}(Ve);
D(["click", "mousedown", "mouseup", "mousewheel", "dblclick", "contextmenu"], function(r) {
  Vy.prototype[r] = function(t) {
    var e = t.zrX, i = t.zrY, n = Hy(this, e, i), a, o;
    if ((r !== "mouseup" || !n) && (a = this.findHover(e, i), o = a.target), r === "mousedown")
      this._downEl = o, this._downPoint = [t.zrX, t.zrY], this._upEl = o;
    else if (r === "mouseup")
      this._upEl = o;
    else if (r === "click") {
      if (this._downEl !== this._upEl || !this._downPoint || $h(this._downPoint, [t.zrX, t.zrY]) > 4)
        return;
      this._downPoint = null;
    }
    this.dispatchToElement(a, r, t);
  };
});
function Lx(r, t, e) {
  if (r[r.rectHover ? "rectContain" : "contain"](t, e)) {
    for (var i = r, n = void 0, a = !1; i; ) {
      if (i.ignoreClip && (a = !0), !a) {
        var o = i.getClipPath();
        if (o && !o.contain(t, e))
          return !1;
      }
      i.silent && (n = !0);
      var s = i.__hostTarget;
      i = s || i.parent;
    }
    return n ? Fy : !0;
  }
  return !1;
}
function Qv(r, t, e, i, n) {
  for (var a = r.length - 1; a >= 0; a--) {
    var o = r[a], s = void 0;
    if (o !== n && !o.ignore && (s = Lx(o, e, i)) && (!t.topTarget && (t.topTarget = o), s !== Fy)) {
      t.target = o;
      break;
    }
  }
}
function Hy(r, t, e) {
  var i = r.painter;
  return t < 0 || t > i.getWidth() || e < 0 || e > i.getHeight();
}
var $y = 32, Wn = 7;
function Ix(r) {
  for (var t = 0; r >= $y; )
    t |= r & 1, r >>= 1;
  return r + t;
}
function jv(r, t, e, i) {
  var n = t + 1;
  if (n === e)
    return 1;
  if (i(r[n++], r[t]) < 0) {
    for (; n < e && i(r[n], r[n - 1]) < 0; )
      n++;
    Px(r, t, n);
  } else
    for (; n < e && i(r[n], r[n - 1]) >= 0; )
      n++;
  return n - t;
}
function Px(r, t, e) {
  for (e--; t < e; ) {
    var i = r[t];
    r[t++] = r[e], r[e--] = i;
  }
}
function Jv(r, t, e, i, n) {
  for (i === t && i++; i < e; i++) {
    for (var a = r[i], o = t, s = i, l; o < s; )
      l = o + s >>> 1, n(a, r[l]) < 0 ? s = l : o = l + 1;
    var u = i - o;
    switch (u) {
      case 3:
        r[o + 3] = r[o + 2];
      case 2:
        r[o + 2] = r[o + 1];
      case 1:
        r[o + 1] = r[o];
        break;
      default:
        for (; u > 0; )
          r[o + u] = r[o + u - 1], u--;
    }
    r[o] = a;
  }
}
function tu(r, t, e, i, n, a) {
  var o = 0, s = 0, l = 1;
  if (a(r, t[e + n]) > 0) {
    for (s = i - n; l < s && a(r, t[e + n + l]) > 0; )
      o = l, l = (l << 1) + 1, l <= 0 && (l = s);
    l > s && (l = s), o += n, l += n;
  } else {
    for (s = n + 1; l < s && a(r, t[e + n - l]) <= 0; )
      o = l, l = (l << 1) + 1, l <= 0 && (l = s);
    l > s && (l = s);
    var u = o;
    o = n - l, l = n - u;
  }
  for (o++; o < l; ) {
    var h = o + (l - o >>> 1);
    a(r, t[e + h]) > 0 ? o = h + 1 : l = h;
  }
  return l;
}
function eu(r, t, e, i, n, a) {
  var o = 0, s = 0, l = 1;
  if (a(r, t[e + n]) < 0) {
    for (s = n + 1; l < s && a(r, t[e + n - l]) < 0; )
      o = l, l = (l << 1) + 1, l <= 0 && (l = s);
    l > s && (l = s);
    var u = o;
    o = n - l, l = n - u;
  } else {
    for (s = i - n; l < s && a(r, t[e + n + l]) >= 0; )
      o = l, l = (l << 1) + 1, l <= 0 && (l = s);
    l > s && (l = s), o += n, l += n;
  }
  for (o++; o < l; ) {
    var h = o + (l - o >>> 1);
    a(r, t[e + h]) < 0 ? l = h : o = h + 1;
  }
  return l;
}
function Rx(r, t) {
  var e = Wn, i, n, a = 0, o = [];
  i = [], n = [];
  function s(c, d) {
    i[a] = c, n[a] = d, a += 1;
  }
  function l() {
    for (; a > 1; ) {
      var c = a - 2;
      if (c >= 1 && n[c - 1] <= n[c] + n[c + 1] || c >= 2 && n[c - 2] <= n[c] + n[c - 1])
        n[c - 1] < n[c + 1] && c--;
      else if (n[c] > n[c + 1])
        break;
      h(c);
    }
  }
  function u() {
    for (; a > 1; ) {
      var c = a - 2;
      c > 0 && n[c - 1] < n[c + 1] && c--, h(c);
    }
  }
  function h(c) {
    var d = i[c], p = n[c], g = i[c + 1], m = n[c + 1];
    n[c] = p + m, c === a - 3 && (i[c + 1] = i[c + 2], n[c + 1] = n[c + 2]), a--;
    var y = eu(r[g], r, d, p, 0, t);
    d += y, p -= y, p !== 0 && (m = tu(r[d + p - 1], r, g, m, m - 1, t), m !== 0 && (p <= m ? f(d, p, g, m) : v(d, p, g, m)));
  }
  function f(c, d, p, g) {
    var m = 0;
    for (m = 0; m < d; m++)
      o[m] = r[c + m];
    var y = 0, _ = p, b = c;
    if (r[b++] = r[_++], --g === 0) {
      for (m = 0; m < d; m++)
        r[b + m] = o[y + m];
      return;
    }
    if (d === 1) {
      for (m = 0; m < g; m++)
        r[b + m] = r[_ + m];
      r[b + g] = o[y];
      return;
    }
    for (var x = e, S, w, T; ; ) {
      S = 0, w = 0, T = !1;
      do
        if (t(r[_], o[y]) < 0) {
          if (r[b++] = r[_++], w++, S = 0, --g === 0) {
            T = !0;
            break;
          }
        } else if (r[b++] = o[y++], S++, w = 0, --d === 1) {
          T = !0;
          break;
        }
      while ((S | w) < x);
      if (T)
        break;
      do {
        if (S = eu(r[_], o, y, d, 0, t), S !== 0) {
          for (m = 0; m < S; m++)
            r[b + m] = o[y + m];
          if (b += S, y += S, d -= S, d <= 1) {
            T = !0;
            break;
          }
        }
        if (r[b++] = r[_++], --g === 0) {
          T = !0;
          break;
        }
        if (w = tu(o[y], r, _, g, 0, t), w !== 0) {
          for (m = 0; m < w; m++)
            r[b + m] = r[_ + m];
          if (b += w, _ += w, g -= w, g === 0) {
            T = !0;
            break;
          }
        }
        if (r[b++] = o[y++], --d === 1) {
          T = !0;
          break;
        }
        x--;
      } while (S >= Wn || w >= Wn);
      if (T)
        break;
      x < 0 && (x = 0), x += 2;
    }
    if (e = x, e < 1 && (e = 1), d === 1) {
      for (m = 0; m < g; m++)
        r[b + m] = r[_ + m];
      r[b + g] = o[y];
    } else {
      if (d === 0)
        throw new Error();
      for (m = 0; m < d; m++)
        r[b + m] = o[y + m];
    }
  }
  function v(c, d, p, g) {
    var m = 0;
    for (m = 0; m < g; m++)
      o[m] = r[p + m];
    var y = c + d - 1, _ = g - 1, b = p + g - 1, x = 0, S = 0;
    if (r[b--] = r[y--], --d === 0) {
      for (x = b - (g - 1), m = 0; m < g; m++)
        r[x + m] = o[m];
      return;
    }
    if (g === 1) {
      for (b -= d, y -= d, S = b + 1, x = y + 1, m = d - 1; m >= 0; m--)
        r[S + m] = r[x + m];
      r[b] = o[_];
      return;
    }
    for (var w = e; ; ) {
      var T = 0, A = 0, L = !1;
      do
        if (t(o[_], r[y]) < 0) {
          if (r[b--] = r[y--], T++, A = 0, --d === 0) {
            L = !0;
            break;
          }
        } else if (r[b--] = o[_--], A++, T = 0, --g === 1) {
          L = !0;
          break;
        }
      while ((T | A) < w);
      if (L)
        break;
      do {
        if (T = d - eu(o[_], r, c, d, d - 1, t), T !== 0) {
          for (b -= T, y -= T, d -= T, S = b + 1, x = y + 1, m = T - 1; m >= 0; m--)
            r[S + m] = r[x + m];
          if (d === 0) {
            L = !0;
            break;
          }
        }
        if (r[b--] = o[_--], --g === 1) {
          L = !0;
          break;
        }
        if (A = g - tu(r[y], o, 0, g, g - 1, t), A !== 0) {
          for (b -= A, _ -= A, g -= A, S = b + 1, x = _ + 1, m = 0; m < A; m++)
            r[S + m] = o[x + m];
          if (g <= 1) {
            L = !0;
            break;
          }
        }
        if (r[b--] = r[y--], --d === 0) {
          L = !0;
          break;
        }
        w--;
      } while (T >= Wn || A >= Wn);
      if (L)
        break;
      w < 0 && (w = 0), w += 2;
    }
    if (e = w, e < 1 && (e = 1), g === 1) {
      for (b -= d, y -= d, S = b + 1, x = y + 1, m = d - 1; m >= 0; m--)
        r[S + m] = r[x + m];
      r[b] = o[_];
    } else {
      if (g === 0)
        throw new Error();
      for (x = b - (g - 1), m = 0; m < g; m++)
        r[x + m] = o[m];
    }
  }
  return {
    mergeRuns: l,
    forceMergeRuns: u,
    pushRun: s
  };
}
function fs(r, t, e, i) {
  e || (e = 0), i || (i = r.length);
  var n = i - e;
  if (!(n < 2)) {
    var a = 0;
    if (n < $y) {
      a = jv(r, e, i, t), Jv(r, e, i, e + a, t);
      return;
    }
    var o = Rx(r, t), s = Ix(n);
    do {
      if (a = jv(r, e, i, t), a < s) {
        var l = n;
        l > s && (l = s), Jv(r, e, e + l, e + a, t), a = l;
      }
      o.pushRun(e, a), o.mergeRuns(), n -= a, e += a;
    } while (n !== 0);
    o.forceMergeRuns();
  }
}
var se = 1, va = 2, an = 4, td = !1;
function ru() {
  td || (td = !0, console.warn("z / z2 / zlevel of displayable is invalid, which may cause unexpected errors"));
}
function ed(r, t) {
  return r.zlevel === t.zlevel ? r.z === t.z ? r.z2 - t.z2 : r.z - t.z : r.zlevel - t.zlevel;
}
var kx = function() {
  function r() {
    this._roots = [], this._displayList = [], this._displayListLen = 0, this.displayableSortFunc = ed;
  }
  return r.prototype.traverse = function(t, e) {
    for (var i = 0; i < this._roots.length; i++)
      this._roots[i].traverse(t, e);
  }, r.prototype.getDisplayList = function(t, e) {
    e = e || !1;
    var i = this._displayList;
    return (t || !i.length) && this.updateDisplayList(e), i;
  }, r.prototype.updateDisplayList = function(t) {
    this._displayListLen = 0;
    for (var e = this._roots, i = this._displayList, n = 0, a = e.length; n < a; n++)
      this._updateAndAddDisplayable(e[n], null, t);
    i.length = this._displayListLen, fs(i, ed);
  }, r.prototype._updateAndAddDisplayable = function(t, e, i) {
    if (!(t.ignore && !i)) {
      t.beforeUpdate(), t.update(), t.afterUpdate();
      var n = t.getClipPath();
      if (t.ignoreClip)
        e = null;
      else if (n) {
        e ? e = e.slice() : e = [];
        for (var a = n, o = t; a; )
          a.parent = o, a.updateTransform(), e.push(a), o = a, a = a.getClipPath();
      }
      if (t.childrenRef) {
        for (var s = t.childrenRef(), l = 0; l < s.length; l++) {
          var u = s[l];
          t.__dirty && (u.__dirty |= se), this._updateAndAddDisplayable(u, e, i);
        }
        t.__dirty = 0;
      } else {
        var h = t;
        e && e.length ? h.__clipPaths = e : h.__clipPaths && h.__clipPaths.length > 0 && (h.__clipPaths = []), isNaN(h.z) && (ru(), h.z = 0), isNaN(h.z2) && (ru(), h.z2 = 0), isNaN(h.zlevel) && (ru(), h.zlevel = 0), this._displayList[this._displayListLen++] = h;
      }
      var f = t.getDecalElement && t.getDecalElement();
      f && this._updateAndAddDisplayable(f, e, i);
      var v = t.getTextGuideLine();
      v && this._updateAndAddDisplayable(v, e, i);
      var c = t.getTextContent();
      c && this._updateAndAddDisplayable(c, e, i);
    }
  }, r.prototype.addRoot = function(t) {
    t.__zr && t.__zr.storage === this || this._roots.push(t);
  }, r.prototype.delRoot = function(t) {
    if (t instanceof Array) {
      for (var e = 0, i = t.length; e < i; e++)
        this.delRoot(t[e]);
      return;
    }
    var n = ot(this._roots, t);
    n >= 0 && this._roots.splice(n, 1);
  }, r.prototype.delAllRoots = function() {
    this._roots = [], this._displayList = [], this._displayListLen = 0;
  }, r.prototype.getRoots = function() {
    return this._roots;
  }, r.prototype.dispose = function() {
    this._displayList = null, this._roots = null;
  }, r;
}(), As;
As = K.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function(r) {
  return setTimeout(r, 16);
};
var wa = {
  linear: function(r) {
    return r;
  },
  quadraticIn: function(r) {
    return r * r;
  },
  quadraticOut: function(r) {
    return r * (2 - r);
  },
  quadraticInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r : -0.5 * (--r * (r - 2) - 1);
  },
  cubicIn: function(r) {
    return r * r * r;
  },
  cubicOut: function(r) {
    return --r * r * r + 1;
  },
  cubicInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r * r : 0.5 * ((r -= 2) * r * r + 2);
  },
  quarticIn: function(r) {
    return r * r * r * r;
  },
  quarticOut: function(r) {
    return 1 - --r * r * r * r;
  },
  quarticInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r * r * r : -0.5 * ((r -= 2) * r * r * r - 2);
  },
  quinticIn: function(r) {
    return r * r * r * r * r;
  },
  quinticOut: function(r) {
    return --r * r * r * r * r + 1;
  },
  quinticInOut: function(r) {
    return (r *= 2) < 1 ? 0.5 * r * r * r * r * r : 0.5 * ((r -= 2) * r * r * r * r + 2);
  },
  sinusoidalIn: function(r) {
    return 1 - Math.cos(r * Math.PI / 2);
  },
  sinusoidalOut: function(r) {
    return Math.sin(r * Math.PI / 2);
  },
  sinusoidalInOut: function(r) {
    return 0.5 * (1 - Math.cos(Math.PI * r));
  },
  exponentialIn: function(r) {
    return r === 0 ? 0 : Math.pow(1024, r - 1);
  },
  exponentialOut: function(r) {
    return r === 1 ? 1 : 1 - Math.pow(2, -10 * r);
  },
  exponentialInOut: function(r) {
    return r === 0 ? 0 : r === 1 ? 1 : (r *= 2) < 1 ? 0.5 * Math.pow(1024, r - 1) : 0.5 * (-Math.pow(2, -10 * (r - 1)) + 2);
  },
  circularIn: function(r) {
    return 1 - Math.sqrt(1 - r * r);
  },
  circularOut: function(r) {
    return Math.sqrt(1 - --r * r);
  },
  circularInOut: function(r) {
    return (r *= 2) < 1 ? -0.5 * (Math.sqrt(1 - r * r) - 1) : 0.5 * (Math.sqrt(1 - (r -= 2) * r) + 1);
  },
  elasticIn: function(r) {
    var t, e = 0.1, i = 0.4;
    return r === 0 ? 0 : r === 1 ? 1 : (!e || e < 1 ? (e = 1, t = i / 4) : t = i * Math.asin(1 / e) / (2 * Math.PI), -(e * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - t) * (2 * Math.PI) / i)));
  },
  elasticOut: function(r) {
    var t, e = 0.1, i = 0.4;
    return r === 0 ? 0 : r === 1 ? 1 : (!e || e < 1 ? (e = 1, t = i / 4) : t = i * Math.asin(1 / e) / (2 * Math.PI), e * Math.pow(2, -10 * r) * Math.sin((r - t) * (2 * Math.PI) / i) + 1);
  },
  elasticInOut: function(r) {
    var t, e = 0.1, i = 0.4;
    return r === 0 ? 0 : r === 1 ? 1 : (!e || e < 1 ? (e = 1, t = i / 4) : t = i * Math.asin(1 / e) / (2 * Math.PI), (r *= 2) < 1 ? -0.5 * (e * Math.pow(2, 10 * (r -= 1)) * Math.sin((r - t) * (2 * Math.PI) / i)) : e * Math.pow(2, -10 * (r -= 1)) * Math.sin((r - t) * (2 * Math.PI) / i) * 0.5 + 1);
  },
  backIn: function(r) {
    var t = 1.70158;
    return r * r * ((t + 1) * r - t);
  },
  backOut: function(r) {
    var t = 1.70158;
    return --r * r * ((t + 1) * r + t) + 1;
  },
  backInOut: function(r) {
    var t = 2.5949095;
    return (r *= 2) < 1 ? 0.5 * (r * r * ((t + 1) * r - t)) : 0.5 * ((r -= 2) * r * ((t + 1) * r + t) + 2);
  },
  bounceIn: function(r) {
    return 1 - wa.bounceOut(1 - r);
  },
  bounceOut: function(r) {
    return r < 1 / 2.75 ? 7.5625 * r * r : r < 2 / 2.75 ? 7.5625 * (r -= 1.5 / 2.75) * r + 0.75 : r < 2.5 / 2.75 ? 7.5625 * (r -= 2.25 / 2.75) * r + 0.9375 : 7.5625 * (r -= 2.625 / 2.75) * r + 0.984375;
  },
  bounceInOut: function(r) {
    return r < 0.5 ? wa.bounceIn(r * 2) * 0.5 : wa.bounceOut(r * 2 - 1) * 0.5 + 0.5;
  }
}, bo = Math.pow, zr = Math.sqrt, Ds = 1e-8, Gy = 1e-4, rd = zr(3), So = 1 / 3, qe = Rn(), _e = Rn(), yn = Rn();
function kr(r) {
  return r > -Ds && r < Ds;
}
function Wy(r) {
  return r > Ds || r < -Ds;
}
function Dt(r, t, e, i, n) {
  var a = 1 - n;
  return a * a * (a * r + 3 * n * t) + n * n * (n * i + 3 * a * e);
}
function id(r, t, e, i, n) {
  var a = 1 - n;
  return 3 * (((t - r) * a + 2 * (e - t) * n) * a + (i - e) * n * n);
}
function Ls(r, t, e, i, n, a) {
  var o = i + 3 * (t - e) - r, s = 3 * (e - t * 2 + r), l = 3 * (t - r), u = r - n, h = s * s - 3 * o * l, f = s * l - 9 * o * u, v = l * l - 3 * s * u, c = 0;
  if (kr(h) && kr(f))
    if (kr(s))
      a[0] = 0;
    else {
      var d = -l / s;
      d >= 0 && d <= 1 && (a[c++] = d);
    }
  else {
    var p = f * f - 4 * h * v;
    if (kr(p)) {
      var g = f / h, d = -s / o + g, m = -g / 2;
      d >= 0 && d <= 1 && (a[c++] = d), m >= 0 && m <= 1 && (a[c++] = m);
    } else if (p > 0) {
      var y = zr(p), _ = h * s + 1.5 * o * (-f + y), b = h * s + 1.5 * o * (-f - y);
      _ < 0 ? _ = -bo(-_, So) : _ = bo(_, So), b < 0 ? b = -bo(-b, So) : b = bo(b, So);
      var d = (-s - (_ + b)) / (3 * o);
      d >= 0 && d <= 1 && (a[c++] = d);
    } else {
      var x = (2 * h * s - 3 * o * f) / (2 * zr(h * h * h)), S = Math.acos(x) / 3, w = zr(h), T = Math.cos(S), d = (-s - 2 * w * T) / (3 * o), m = (-s + w * (T + rd * Math.sin(S))) / (3 * o), A = (-s + w * (T - rd * Math.sin(S))) / (3 * o);
      d >= 0 && d <= 1 && (a[c++] = d), m >= 0 && m <= 1 && (a[c++] = m), A >= 0 && A <= 1 && (a[c++] = A);
    }
  }
  return c;
}
function Uy(r, t, e, i, n) {
  var a = 6 * e - 12 * t + 6 * r, o = 9 * t + 3 * i - 3 * r - 9 * e, s = 3 * t - 3 * r, l = 0;
  if (kr(o)) {
    if (Wy(a)) {
      var u = -s / a;
      u >= 0 && u <= 1 && (n[l++] = u);
    }
  } else {
    var h = a * a - 4 * o * s;
    if (kr(h))
      n[0] = -a / (2 * o);
    else if (h > 0) {
      var f = zr(h), u = (-a + f) / (2 * o), v = (-a - f) / (2 * o);
      u >= 0 && u <= 1 && (n[l++] = u), v >= 0 && v <= 1 && (n[l++] = v);
    }
  }
  return l;
}
function Is(r, t, e, i, n, a) {
  var o = (t - r) * n + r, s = (e - t) * n + t, l = (i - e) * n + e, u = (s - o) * n + o, h = (l - s) * n + s, f = (h - u) * n + u;
  a[0] = r, a[1] = o, a[2] = u, a[3] = f, a[4] = f, a[5] = h, a[6] = l, a[7] = i;
}
function Yy(r, t, e, i, n, a, o, s, l, u, h) {
  var f, v = 5e-3, c = 1 / 0, d, p, g, m;
  qe[0] = l, qe[1] = u;
  for (var y = 0; y < 1; y += 0.05)
    _e[0] = Dt(r, e, n, o, y), _e[1] = Dt(t, i, a, s, y), g = pn(qe, _e), g < c && (f = y, c = g);
  c = 1 / 0;
  for (var _ = 0; _ < 32 && !(v < Gy); _++)
    d = f - v, p = f + v, _e[0] = Dt(r, e, n, o, d), _e[1] = Dt(t, i, a, s, d), g = pn(_e, qe), d >= 0 && g < c ? (f = d, c = g) : (yn[0] = Dt(r, e, n, o, p), yn[1] = Dt(t, i, a, s, p), m = pn(yn, qe), p <= 1 && m < c ? (f = p, c = m) : v *= 0.5);
  return h && (h[0] = Dt(r, e, n, o, f), h[1] = Dt(t, i, a, s, f)), zr(c);
}
function Ex(r, t, e, i, n, a, o, s, l) {
  for (var u = r, h = t, f = 0, v = 1 / l, c = 1; c <= l; c++) {
    var d = c * v, p = Dt(r, e, n, o, d), g = Dt(t, i, a, s, d), m = p - u, y = g - h;
    f += Math.sqrt(m * m + y * y), u = p, h = g;
  }
  return f;
}
function Vt(r, t, e, i) {
  var n = 1 - i;
  return n * (n * r + 2 * i * t) + i * i * e;
}
function nd(r, t, e, i) {
  return 2 * ((1 - i) * (t - r) + i * (e - t));
}
function Ox(r, t, e, i, n) {
  var a = r - 2 * t + e, o = 2 * (t - r), s = r - i, l = 0;
  if (kr(a)) {
    if (Wy(o)) {
      var u = -s / o;
      u >= 0 && u <= 1 && (n[l++] = u);
    }
  } else {
    var h = o * o - 4 * a * s;
    if (kr(h)) {
      var u = -o / (2 * a);
      u >= 0 && u <= 1 && (n[l++] = u);
    } else if (h > 0) {
      var f = zr(h), u = (-o + f) / (2 * a), v = (-o - f) / (2 * a);
      u >= 0 && u <= 1 && (n[l++] = u), v >= 0 && v <= 1 && (n[l++] = v);
    }
  }
  return l;
}
function Xy(r, t, e) {
  var i = r + e - 2 * t;
  return i === 0 ? 0.5 : (r - t) / i;
}
function Ps(r, t, e, i, n) {
  var a = (t - r) * i + r, o = (e - t) * i + t, s = (o - a) * i + a;
  n[0] = r, n[1] = a, n[2] = s, n[3] = s, n[4] = o, n[5] = e;
}
function Zy(r, t, e, i, n, a, o, s, l) {
  var u, h = 5e-3, f = 1 / 0;
  qe[0] = o, qe[1] = s;
  for (var v = 0; v < 1; v += 0.05) {
    _e[0] = Vt(r, e, n, v), _e[1] = Vt(t, i, a, v);
    var c = pn(qe, _e);
    c < f && (u = v, f = c);
  }
  f = 1 / 0;
  for (var d = 0; d < 32 && !(h < Gy); d++) {
    var p = u - h, g = u + h;
    _e[0] = Vt(r, e, n, p), _e[1] = Vt(t, i, a, p);
    var c = pn(_e, qe);
    if (p >= 0 && c < f)
      u = p, f = c;
    else {
      yn[0] = Vt(r, e, n, g), yn[1] = Vt(t, i, a, g);
      var m = pn(yn, qe);
      g <= 1 && m < f ? (u = g, f = m) : h *= 0.5;
    }
  }
  return l && (l[0] = Vt(r, e, n, u), l[1] = Vt(t, i, a, u)), zr(f);
}
function Nx(r, t, e, i, n, a, o) {
  for (var s = r, l = t, u = 0, h = 1 / o, f = 1; f <= o; f++) {
    var v = f * h, c = Vt(r, e, n, v), d = Vt(t, i, a, v), p = c - s, g = d - l;
    u += Math.sqrt(p * p + g * g), s = c, l = d;
  }
  return u;
}
var Bx = /cubic-bezier\(([0-9,\.e ]+)\)/;
function qy(r) {
  var t = r && Bx.exec(r);
  if (t) {
    var e = t[1].split(","), i = +Ke(e[0]), n = +Ke(e[1]), a = +Ke(e[2]), o = +Ke(e[3]);
    if (isNaN(i + n + a + o))
      return;
    var s = [];
    return function(l) {
      return l <= 0 ? 0 : l >= 1 ? 1 : Ls(0, i, a, 1, l, s) && Dt(0, n, o, 1, s[0]);
    };
  }
}
var zx = function() {
  function r(t) {
    this._inited = !1, this._startTime = 0, this._pausedTime = 0, this._paused = !1, this._life = t.life || 1e3, this._delay = t.delay || 0, this.loop = t.loop || !1, this.onframe = t.onframe || $t, this.ondestroy = t.ondestroy || $t, this.onrestart = t.onrestart || $t, t.easing && this.setEasing(t.easing);
  }
  return r.prototype.step = function(t, e) {
    if (this._inited || (this._startTime = t + this._delay, this._inited = !0), this._paused) {
      this._pausedTime += e;
      return;
    }
    var i = this._life, n = t - this._startTime - this._pausedTime, a = n / i;
    a < 0 && (a = 0), a = Math.min(a, 1);
    var o = this.easingFunc, s = o ? o(a) : a;
    if (this.onframe(s), a === 1)
      if (this.loop) {
        var l = n % i;
        this._startTime = t - l, this._pausedTime = 0, this.onrestart();
      } else
        return !0;
    return !1;
  }, r.prototype.pause = function() {
    this._paused = !0;
  }, r.prototype.resume = function() {
    this._paused = !1;
  }, r.prototype.setEasing = function(t) {
    this.easing = t, this.easingFunc = X(t) ? t : wa[t] || qy(t);
  }, r;
}(), Ky = /* @__PURE__ */ function() {
  function r(t) {
    this.value = t;
  }
  return r;
}(), Fx = function() {
  function r() {
    this._len = 0;
  }
  return r.prototype.insert = function(t) {
    var e = new Ky(t);
    return this.insertEntry(e), e;
  }, r.prototype.insertEntry = function(t) {
    this.head ? (this.tail.next = t, t.prev = this.tail, t.next = null, this.tail = t) : this.head = this.tail = t, this._len++;
  }, r.prototype.remove = function(t) {
    var e = t.prev, i = t.next;
    e ? e.next = i : this.head = i, i ? i.prev = e : this.tail = e, t.next = t.prev = null, this._len--;
  }, r.prototype.len = function() {
    return this._len;
  }, r.prototype.clear = function() {
    this.head = this.tail = null, this._len = 0;
  }, r;
}(), io = function() {
  function r(t) {
    this._list = new Fx(), this._maxSize = 10, this._map = {}, this._maxSize = t;
  }
  return r.prototype.put = function(t, e) {
    var i = this._list, n = this._map, a = null;
    if (n[t] == null) {
      var o = i.len(), s = this._lastRemovedEntry;
      if (o >= this._maxSize && o > 0) {
        var l = i.head;
        i.remove(l), delete n[l.key], a = l.value, this._lastRemovedEntry = l;
      }
      s ? s.value = e : s = new Ky(e), s.key = t, i.insertEntry(s), n[t] = s;
    }
    return a;
  }, r.prototype.get = function(t) {
    var e = this._map[t], i = this._list;
    if (e != null)
      return e !== i.tail && (i.remove(e), i.insertEntry(e)), e.value;
  }, r.prototype.clear = function() {
    this._list.clear(), this._map = {};
  }, r.prototype.len = function() {
    return this._list.len();
  }, r;
}(), ad = {
  transparent: [0, 0, 0, 0],
  aliceblue: [240, 248, 255, 1],
  antiquewhite: [250, 235, 215, 1],
  aqua: [0, 255, 255, 1],
  aquamarine: [127, 255, 212, 1],
  azure: [240, 255, 255, 1],
  beige: [245, 245, 220, 1],
  bisque: [255, 228, 196, 1],
  black: [0, 0, 0, 1],
  blanchedalmond: [255, 235, 205, 1],
  blue: [0, 0, 255, 1],
  blueviolet: [138, 43, 226, 1],
  brown: [165, 42, 42, 1],
  burlywood: [222, 184, 135, 1],
  cadetblue: [95, 158, 160, 1],
  chartreuse: [127, 255, 0, 1],
  chocolate: [210, 105, 30, 1],
  coral: [255, 127, 80, 1],
  cornflowerblue: [100, 149, 237, 1],
  cornsilk: [255, 248, 220, 1],
  crimson: [220, 20, 60, 1],
  cyan: [0, 255, 255, 1],
  darkblue: [0, 0, 139, 1],
  darkcyan: [0, 139, 139, 1],
  darkgoldenrod: [184, 134, 11, 1],
  darkgray: [169, 169, 169, 1],
  darkgreen: [0, 100, 0, 1],
  darkgrey: [169, 169, 169, 1],
  darkkhaki: [189, 183, 107, 1],
  darkmagenta: [139, 0, 139, 1],
  darkolivegreen: [85, 107, 47, 1],
  darkorange: [255, 140, 0, 1],
  darkorchid: [153, 50, 204, 1],
  darkred: [139, 0, 0, 1],
  darksalmon: [233, 150, 122, 1],
  darkseagreen: [143, 188, 143, 1],
  darkslateblue: [72, 61, 139, 1],
  darkslategray: [47, 79, 79, 1],
  darkslategrey: [47, 79, 79, 1],
  darkturquoise: [0, 206, 209, 1],
  darkviolet: [148, 0, 211, 1],
  deeppink: [255, 20, 147, 1],
  deepskyblue: [0, 191, 255, 1],
  dimgray: [105, 105, 105, 1],
  dimgrey: [105, 105, 105, 1],
  dodgerblue: [30, 144, 255, 1],
  firebrick: [178, 34, 34, 1],
  floralwhite: [255, 250, 240, 1],
  forestgreen: [34, 139, 34, 1],
  fuchsia: [255, 0, 255, 1],
  gainsboro: [220, 220, 220, 1],
  ghostwhite: [248, 248, 255, 1],
  gold: [255, 215, 0, 1],
  goldenrod: [218, 165, 32, 1],
  gray: [128, 128, 128, 1],
  green: [0, 128, 0, 1],
  greenyellow: [173, 255, 47, 1],
  grey: [128, 128, 128, 1],
  honeydew: [240, 255, 240, 1],
  hotpink: [255, 105, 180, 1],
  indianred: [205, 92, 92, 1],
  indigo: [75, 0, 130, 1],
  ivory: [255, 255, 240, 1],
  khaki: [240, 230, 140, 1],
  lavender: [230, 230, 250, 1],
  lavenderblush: [255, 240, 245, 1],
  lawngreen: [124, 252, 0, 1],
  lemonchiffon: [255, 250, 205, 1],
  lightblue: [173, 216, 230, 1],
  lightcoral: [240, 128, 128, 1],
  lightcyan: [224, 255, 255, 1],
  lightgoldenrodyellow: [250, 250, 210, 1],
  lightgray: [211, 211, 211, 1],
  lightgreen: [144, 238, 144, 1],
  lightgrey: [211, 211, 211, 1],
  lightpink: [255, 182, 193, 1],
  lightsalmon: [255, 160, 122, 1],
  lightseagreen: [32, 178, 170, 1],
  lightskyblue: [135, 206, 250, 1],
  lightslategray: [119, 136, 153, 1],
  lightslategrey: [119, 136, 153, 1],
  lightsteelblue: [176, 196, 222, 1],
  lightyellow: [255, 255, 224, 1],
  lime: [0, 255, 0, 1],
  limegreen: [50, 205, 50, 1],
  linen: [250, 240, 230, 1],
  magenta: [255, 0, 255, 1],
  maroon: [128, 0, 0, 1],
  mediumaquamarine: [102, 205, 170, 1],
  mediumblue: [0, 0, 205, 1],
  mediumorchid: [186, 85, 211, 1],
  mediumpurple: [147, 112, 219, 1],
  mediumseagreen: [60, 179, 113, 1],
  mediumslateblue: [123, 104, 238, 1],
  mediumspringgreen: [0, 250, 154, 1],
  mediumturquoise: [72, 209, 204, 1],
  mediumvioletred: [199, 21, 133, 1],
  midnightblue: [25, 25, 112, 1],
  mintcream: [245, 255, 250, 1],
  mistyrose: [255, 228, 225, 1],
  moccasin: [255, 228, 181, 1],
  navajowhite: [255, 222, 173, 1],
  navy: [0, 0, 128, 1],
  oldlace: [253, 245, 230, 1],
  olive: [128, 128, 0, 1],
  olivedrab: [107, 142, 35, 1],
  orange: [255, 165, 0, 1],
  orangered: [255, 69, 0, 1],
  orchid: [218, 112, 214, 1],
  palegoldenrod: [238, 232, 170, 1],
  palegreen: [152, 251, 152, 1],
  paleturquoise: [175, 238, 238, 1],
  palevioletred: [219, 112, 147, 1],
  papayawhip: [255, 239, 213, 1],
  peachpuff: [255, 218, 185, 1],
  peru: [205, 133, 63, 1],
  pink: [255, 192, 203, 1],
  plum: [221, 160, 221, 1],
  powderblue: [176, 224, 230, 1],
  purple: [128, 0, 128, 1],
  red: [255, 0, 0, 1],
  rosybrown: [188, 143, 143, 1],
  royalblue: [65, 105, 225, 1],
  saddlebrown: [139, 69, 19, 1],
  salmon: [250, 128, 114, 1],
  sandybrown: [244, 164, 96, 1],
  seagreen: [46, 139, 87, 1],
  seashell: [255, 245, 238, 1],
  sienna: [160, 82, 45, 1],
  silver: [192, 192, 192, 1],
  skyblue: [135, 206, 235, 1],
  slateblue: [106, 90, 205, 1],
  slategray: [112, 128, 144, 1],
  slategrey: [112, 128, 144, 1],
  snow: [255, 250, 250, 1],
  springgreen: [0, 255, 127, 1],
  steelblue: [70, 130, 180, 1],
  tan: [210, 180, 140, 1],
  teal: [0, 128, 128, 1],
  thistle: [216, 191, 216, 1],
  tomato: [255, 99, 71, 1],
  turquoise: [64, 224, 208, 1],
  violet: [238, 130, 238, 1],
  wheat: [245, 222, 179, 1],
  white: [255, 255, 255, 1],
  whitesmoke: [245, 245, 245, 1],
  yellow: [255, 255, 0, 1],
  yellowgreen: [154, 205, 50, 1]
};
function Oe(r) {
  return r = Math.round(r), r < 0 ? 0 : r > 255 ? 255 : r;
}
function Vx(r) {
  return r = Math.round(r), r < 0 ? 0 : r > 360 ? 360 : r;
}
function Fa(r) {
  return r < 0 ? 0 : r > 1 ? 1 : r;
}
function iu(r) {
  var t = r;
  return t.length && t.charAt(t.length - 1) === "%" ? Oe(parseFloat(t) / 100 * 255) : Oe(parseInt(t, 10));
}
function Mi(r) {
  var t = r;
  return t.length && t.charAt(t.length - 1) === "%" ? Fa(parseFloat(t) / 100) : Fa(parseFloat(t));
}
function nu(r, t, e) {
  return e < 0 ? e += 1 : e > 1 && (e -= 1), e * 6 < 1 ? r + (t - r) * e * 6 : e * 2 < 1 ? t : e * 3 < 2 ? r + (t - r) * (2 / 3 - e) * 6 : r;
}
function Er(r, t, e) {
  return r + (t - r) * e;
}
function pe(r, t, e, i, n) {
  return r[0] = t, r[1] = e, r[2] = i, r[3] = n, r;
}
function Xh(r, t) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r;
}
var Qy = new io(20), xo = null;
function Hi(r, t) {
  xo && Xh(xo, t), xo = Qy.put(r, xo || t.slice());
}
function Me(r, t) {
  if (r) {
    t = t || [];
    var e = Qy.get(r);
    if (e)
      return Xh(t, e);
    r = r + "";
    var i = r.replace(/ /g, "").toLowerCase();
    if (i in ad)
      return Xh(t, ad[i]), Hi(r, t), t;
    var n = i.length;
    if (i.charAt(0) === "#") {
      if (n === 4 || n === 5) {
        var a = parseInt(i.slice(1, 4), 16);
        if (!(a >= 0 && a <= 4095)) {
          pe(t, 0, 0, 0, 1);
          return;
        }
        return pe(t, (a & 3840) >> 4 | (a & 3840) >> 8, a & 240 | (a & 240) >> 4, a & 15 | (a & 15) << 4, n === 5 ? parseInt(i.slice(4), 16) / 15 : 1), Hi(r, t), t;
      } else if (n === 7 || n === 9) {
        var a = parseInt(i.slice(1, 7), 16);
        if (!(a >= 0 && a <= 16777215)) {
          pe(t, 0, 0, 0, 1);
          return;
        }
        return pe(t, (a & 16711680) >> 16, (a & 65280) >> 8, a & 255, n === 9 ? parseInt(i.slice(7), 16) / 255 : 1), Hi(r, t), t;
      }
      return;
    }
    var o = i.indexOf("("), s = i.indexOf(")");
    if (o !== -1 && s + 1 === n) {
      var l = i.substr(0, o), u = i.substr(o + 1, s - (o + 1)).split(","), h = 1;
      switch (l) {
        case "rgba":
          if (u.length !== 4)
            return u.length === 3 ? pe(t, +u[0], +u[1], +u[2], 1) : pe(t, 0, 0, 0, 1);
          h = Mi(u.pop());
        case "rgb":
          if (u.length >= 3)
            return pe(t, iu(u[0]), iu(u[1]), iu(u[2]), u.length === 3 ? h : Mi(u[3])), Hi(r, t), t;
          pe(t, 0, 0, 0, 1);
          return;
        case "hsla":
          if (u.length !== 4) {
            pe(t, 0, 0, 0, 1);
            return;
          }
          return u[3] = Mi(u[3]), Zh(u, t), Hi(r, t), t;
        case "hsl":
          if (u.length !== 3) {
            pe(t, 0, 0, 0, 1);
            return;
          }
          return Zh(u, t), Hi(r, t), t;
        default:
          return;
      }
    }
    pe(t, 0, 0, 0, 1);
  }
}
function Zh(r, t) {
  var e = (parseFloat(r[0]) % 360 + 360) % 360 / 360, i = Mi(r[1]), n = Mi(r[2]), a = n <= 0.5 ? n * (i + 1) : n + i - n * i, o = n * 2 - a;
  return t = t || [], pe(t, Oe(nu(o, a, e + 1 / 3) * 255), Oe(nu(o, a, e) * 255), Oe(nu(o, a, e - 1 / 3) * 255), 1), r.length === 4 && (t[3] = r[3]), t;
}
function Hx(r) {
  if (r) {
    var t = r[0] / 255, e = r[1] / 255, i = r[2] / 255, n = Math.min(t, e, i), a = Math.max(t, e, i), o = a - n, s = (a + n) / 2, l, u;
    if (o === 0)
      l = 0, u = 0;
    else {
      s < 0.5 ? u = o / (a + n) : u = o / (2 - a - n);
      var h = ((a - t) / 6 + o / 2) / o, f = ((a - e) / 6 + o / 2) / o, v = ((a - i) / 6 + o / 2) / o;
      t === a ? l = v - f : e === a ? l = 1 / 3 + h - v : i === a && (l = 2 / 3 + f - h), l < 0 && (l += 1), l > 1 && (l -= 1);
    }
    var c = [l * 360, u, s];
    return r[3] != null && c.push(r[3]), c;
  }
}
function od(r, t) {
  var e = Me(r);
  if (e) {
    for (var i = 0; i < 3; i++)
      e[i] = e[i] * (1 - t) | 0, e[i] > 255 ? e[i] = 255 : e[i] < 0 && (e[i] = 0);
    return fr(e, e.length === 4 ? "rgba" : "rgb");
  }
}
function au(r, t, e) {
  if (!(!(t && t.length) || !(r >= 0 && r <= 1))) {
    e = e || [];
    var i = r * (t.length - 1), n = Math.floor(i), a = Math.ceil(i), o = t[n], s = t[a], l = i - n;
    return e[0] = Oe(Er(o[0], s[0], l)), e[1] = Oe(Er(o[1], s[1], l)), e[2] = Oe(Er(o[2], s[2], l)), e[3] = Fa(Er(o[3], s[3], l)), e;
  }
}
function $x(r, t, e) {
  if (!(!(t && t.length) || !(r >= 0 && r <= 1))) {
    var i = r * (t.length - 1), n = Math.floor(i), a = Math.ceil(i), o = Me(t[n]), s = Me(t[a]), l = i - n, u = fr([
      Oe(Er(o[0], s[0], l)),
      Oe(Er(o[1], s[1], l)),
      Oe(Er(o[2], s[2], l)),
      Fa(Er(o[3], s[3], l))
    ], "rgba");
    return e ? {
      color: u,
      leftIndex: n,
      rightIndex: a,
      value: i
    } : u;
  }
}
function ou(r, t, e, i) {
  var n = Me(r);
  if (r)
    return n = Hx(n), t != null && (n[0] = Vx(t)), e != null && (n[1] = Mi(e)), i != null && (n[2] = Mi(i)), fr(Zh(n), "rgba");
}
function Gx(r, t) {
  var e = Me(r);
  if (e && t != null)
    return e[3] = Fa(t), fr(e, "rgba");
}
function fr(r, t) {
  if (!(!r || !r.length)) {
    var e = r[0] + "," + r[1] + "," + r[2];
    return (t === "rgba" || t === "hsva" || t === "hsla") && (e += "," + r[3]), t + "(" + e + ")";
  }
}
function Rs(r, t) {
  var e = Me(r);
  return e ? (0.299 * e[0] + 0.587 * e[1] + 0.114 * e[2]) * e[3] / 255 + (1 - e[3]) * t : 0;
}
var sd = new io(100);
function ld(r) {
  if (H(r)) {
    var t = sd.get(r);
    return t || (t = od(r, -0.1), sd.put(r, t)), t;
  } else if (ll(r)) {
    var e = B({}, r);
    return e.colorStops = $(r.colorStops, function(i) {
      return {
        offset: i.offset,
        color: od(i.color, -0.1)
      };
    }), e;
  }
  return r;
}
function Wx(r) {
  return r.type === "linear";
}
function Ux(r) {
  return r.type === "radial";
}
(function() {
  return K.hasGlobalWindow && X(window.btoa) ? function(r) {
    return window.btoa(unescape(encodeURIComponent(r)));
  } : typeof Buffer < "u" ? function(r) {
    return Buffer.from(r).toString("base64");
  } : function(r) {
    return null;
  };
})();
var qh = Array.prototype.slice;
function sr(r, t, e) {
  return (t - r) * e + r;
}
function su(r, t, e, i) {
  for (var n = t.length, a = 0; a < n; a++)
    r[a] = sr(t[a], e[a], i);
  return r;
}
function Yx(r, t, e, i) {
  for (var n = t.length, a = n && t[0].length, o = 0; o < n; o++) {
    r[o] || (r[o] = []);
    for (var s = 0; s < a; s++)
      r[o][s] = sr(t[o][s], e[o][s], i);
  }
  return r;
}
function wo(r, t, e, i) {
  for (var n = t.length, a = 0; a < n; a++)
    r[a] = t[a] + e[a] * i;
  return r;
}
function ud(r, t, e, i) {
  for (var n = t.length, a = n && t[0].length, o = 0; o < n; o++) {
    r[o] || (r[o] = []);
    for (var s = 0; s < a; s++)
      r[o][s] = t[o][s] + e[o][s] * i;
  }
  return r;
}
function Xx(r, t) {
  for (var e = r.length, i = t.length, n = e > i ? t : r, a = Math.min(e, i), o = n[a - 1] || { color: [0, 0, 0, 0], offset: 0 }, s = a; s < Math.max(e, i); s++)
    n.push({
      offset: o.offset,
      color: o.color.slice()
    });
}
function Zx(r, t, e) {
  var i = r, n = t;
  if (!(!i.push || !n.push)) {
    var a = i.length, o = n.length;
    if (a !== o) {
      var s = a > o;
      if (s)
        i.length = o;
      else
        for (var l = a; l < o; l++)
          i.push(e === 1 ? n[l] : qh.call(n[l]));
    }
    for (var u = i[0] && i[0].length, l = 0; l < i.length; l++)
      if (e === 1)
        isNaN(i[l]) && (i[l] = n[l]);
      else
        for (var h = 0; h < u; h++)
          isNaN(i[l][h]) && (i[l][h] = n[l][h]);
  }
}
function cs(r) {
  if (ee(r)) {
    var t = r.length;
    if (ee(r[0])) {
      for (var e = [], i = 0; i < t; i++)
        e.push(qh.call(r[i]));
      return e;
    }
    return qh.call(r);
  }
  return r;
}
function vs(r) {
  return r[0] = Math.floor(r[0]) || 0, r[1] = Math.floor(r[1]) || 0, r[2] = Math.floor(r[2]) || 0, r[3] = r[3] == null ? 1 : r[3], "rgba(" + r.join(",") + ")";
}
function qx(r) {
  return ee(r && r[0]) ? 2 : 1;
}
var Mo = 0, ds = 1, jy = 2, da = 3, Kh = 4, Qh = 5, hd = 6;
function fd(r) {
  return r === Kh || r === Qh;
}
function To(r) {
  return r === ds || r === jy;
}
var Un = [0, 0, 0, 0], Kx = function() {
  function r(t) {
    this.keyframes = [], this.discrete = !1, this._invalid = !1, this._needsSort = !1, this._lastFr = 0, this._lastFrP = 0, this.propName = t;
  }
  return r.prototype.isFinished = function() {
    return this._finished;
  }, r.prototype.setFinished = function() {
    this._finished = !0, this._additiveTrack && this._additiveTrack.setFinished();
  }, r.prototype.needsAnimate = function() {
    return this.keyframes.length >= 1;
  }, r.prototype.getAdditiveTrack = function() {
    return this._additiveTrack;
  }, r.prototype.addKeyframe = function(t, e, i) {
    this._needsSort = !0;
    var n = this.keyframes, a = n.length, o = !1, s = hd, l = e;
    if (ee(e)) {
      var u = qx(e);
      s = u, (u === 1 && !mt(e[0]) || u === 2 && !mt(e[0][0])) && (o = !0);
    } else if (mt(e) && !Cs(e))
      s = Mo;
    else if (H(e))
      if (!isNaN(+e))
        s = Mo;
      else {
        var h = Me(e);
        h && (l = h, s = da);
      }
    else if (ll(e)) {
      var f = B({}, l);
      f.colorStops = $(e.colorStops, function(c) {
        return {
          offset: c.offset,
          color: Me(c.color)
        };
      }), Wx(e) ? s = Kh : Ux(e) && (s = Qh), l = f;
    }
    a === 0 ? this.valType = s : (s !== this.valType || s === hd) && (o = !0), this.discrete = this.discrete || o;
    var v = {
      time: t,
      value: l,
      rawValue: e,
      percent: 0
    };
    return i && (v.easing = i, v.easingFunc = X(i) ? i : wa[i] || qy(i)), n.push(v), v;
  }, r.prototype.prepare = function(t, e) {
    var i = this.keyframes;
    this._needsSort && i.sort(function(p, g) {
      return p.time - g.time;
    });
    for (var n = this.valType, a = i.length, o = i[a - 1], s = this.discrete, l = To(n), u = fd(n), h = 0; h < a; h++) {
      var f = i[h], v = f.value, c = o.value;
      f.percent = f.time / t, s || (l && h !== a - 1 ? Zx(v, c, n) : u && Xx(v.colorStops, c.colorStops));
    }
    if (!s && n !== Qh && e && this.needsAnimate() && e.needsAnimate() && n === e.valType && !e._finished) {
      this._additiveTrack = e;
      for (var d = i[0].value, h = 0; h < a; h++)
        n === Mo ? i[h].additiveValue = i[h].value - d : n === da ? i[h].additiveValue = wo([], i[h].value, d, -1) : To(n) && (i[h].additiveValue = n === ds ? wo([], i[h].value, d, -1) : ud([], i[h].value, d, -1));
    }
  }, r.prototype.step = function(t, e) {
    if (!this._finished) {
      this._additiveTrack && this._additiveTrack._finished && (this._additiveTrack = null);
      var i = this._additiveTrack != null, n = i ? "additiveValue" : "value", a = this.valType, o = this.keyframes, s = o.length, l = this.propName, u = a === da, h, f = this._lastFr, v = Math.min, c, d;
      if (s === 1)
        c = d = o[0];
      else {
        if (e < 0)
          h = 0;
        else if (e < this._lastFrP) {
          var p = v(f + 1, s - 1);
          for (h = p; h >= 0 && !(o[h].percent <= e); h--)
            ;
          h = v(h, s - 2);
        } else {
          for (h = f; h < s && !(o[h].percent > e); h++)
            ;
          h = v(h - 1, s - 2);
        }
        d = o[h + 1], c = o[h];
      }
      if (c && d) {
        this._lastFr = h, this._lastFrP = e;
        var g = d.percent - c.percent, m = g === 0 ? 1 : v((e - c.percent) / g, 1);
        d.easingFunc && (m = d.easingFunc(m));
        var y = i ? this._additiveValue : u ? Un : t[l];
        if ((To(a) || u) && !y && (y = this._additiveValue = []), this.discrete)
          t[l] = m < 1 ? c.rawValue : d.rawValue;
        else if (To(a))
          a === ds ? su(y, c[n], d[n], m) : Yx(y, c[n], d[n], m);
        else if (fd(a)) {
          var _ = c[n], b = d[n], x = a === Kh;
          t[l] = {
            type: x ? "linear" : "radial",
            x: sr(_.x, b.x, m),
            y: sr(_.y, b.y, m),
            colorStops: $(_.colorStops, function(w, T) {
              var A = b.colorStops[T];
              return {
                offset: sr(w.offset, A.offset, m),
                color: vs(su([], w.color, A.color, m))
              };
            }),
            global: b.global
          }, x ? (t[l].x2 = sr(_.x2, b.x2, m), t[l].y2 = sr(_.y2, b.y2, m)) : t[l].r = sr(_.r, b.r, m);
        } else if (u)
          su(y, c[n], d[n], m), i || (t[l] = vs(y));
        else {
          var S = sr(c[n], d[n], m);
          i ? this._additiveValue = S : t[l] = S;
        }
        i && this._addToTarget(t);
      }
    }
  }, r.prototype._addToTarget = function(t) {
    var e = this.valType, i = this.propName, n = this._additiveValue;
    e === Mo ? t[i] = t[i] + n : e === da ? (Me(t[i], Un), wo(Un, Un, n, 1), t[i] = vs(Un)) : e === ds ? wo(t[i], t[i], n, 1) : e === jy && ud(t[i], t[i], n, 1);
  }, r;
}(), gc = function() {
  function r(t, e, i, n) {
    if (this._tracks = {}, this._trackKeys = [], this._maxTime = 0, this._started = 0, this._clip = null, this._target = t, this._loop = e, e && n) {
      hc("Can' use additive animation on looped animation.");
      return;
    }
    this._additiveAnimators = n, this._allowDiscrete = i;
  }
  return r.prototype.getMaxTime = function() {
    return this._maxTime;
  }, r.prototype.getDelay = function() {
    return this._delay;
  }, r.prototype.getLoop = function() {
    return this._loop;
  }, r.prototype.getTarget = function() {
    return this._target;
  }, r.prototype.changeTarget = function(t) {
    this._target = t;
  }, r.prototype.when = function(t, e, i) {
    return this.whenWithKeys(t, e, gt(e), i);
  }, r.prototype.whenWithKeys = function(t, e, i, n) {
    for (var a = this._tracks, o = 0; o < i.length; o++) {
      var s = i[o], l = a[s];
      if (!l) {
        l = a[s] = new Kx(s);
        var u = void 0, h = this._getAdditiveTrack(s);
        if (h) {
          var f = h.keyframes, v = f[f.length - 1];
          u = v && v.value, h.valType === da && u && (u = vs(u));
        } else
          u = this._target[s];
        if (u == null)
          continue;
        t > 0 && l.addKeyframe(0, cs(u), n), this._trackKeys.push(s);
      }
      l.addKeyframe(t, cs(e[s]), n);
    }
    return this._maxTime = Math.max(this._maxTime, t), this;
  }, r.prototype.pause = function() {
    this._clip.pause(), this._paused = !0;
  }, r.prototype.resume = function() {
    this._clip.resume(), this._paused = !1;
  }, r.prototype.isPaused = function() {
    return !!this._paused;
  }, r.prototype.duration = function(t) {
    return this._maxTime = t, this._force = !0, this;
  }, r.prototype._doneCallback = function() {
    this._setTracksFinished(), this._clip = null;
    var t = this._doneCbs;
    if (t)
      for (var e = t.length, i = 0; i < e; i++)
        t[i].call(this);
  }, r.prototype._abortedCallback = function() {
    this._setTracksFinished();
    var t = this.animation, e = this._abortedCbs;
    if (t && t.removeClip(this._clip), this._clip = null, e)
      for (var i = 0; i < e.length; i++)
        e[i].call(this);
  }, r.prototype._setTracksFinished = function() {
    for (var t = this._tracks, e = this._trackKeys, i = 0; i < e.length; i++)
      t[e[i]].setFinished();
  }, r.prototype._getAdditiveTrack = function(t) {
    var e, i = this._additiveAnimators;
    if (i)
      for (var n = 0; n < i.length; n++) {
        var a = i[n].getTrack(t);
        a && (e = a);
      }
    return e;
  }, r.prototype.start = function(t) {
    if (!(this._started > 0)) {
      this._started = 1;
      for (var e = this, i = [], n = this._maxTime || 0, a = 0; a < this._trackKeys.length; a++) {
        var o = this._trackKeys[a], s = this._tracks[o], l = this._getAdditiveTrack(o), u = s.keyframes, h = u.length;
        if (s.prepare(n, l), s.needsAnimate())
          if (!this._allowDiscrete && s.discrete) {
            var f = u[h - 1];
            f && (e._target[s.propName] = f.rawValue), s.setFinished();
          } else
            i.push(s);
      }
      if (i.length || this._force) {
        var v = new zx({
          life: n,
          loop: this._loop,
          delay: this._delay || 0,
          onframe: function(c) {
            e._started = 2;
            var d = e._additiveAnimators;
            if (d) {
              for (var p = !1, g = 0; g < d.length; g++)
                if (d[g]._clip) {
                  p = !0;
                  break;
                }
              p || (e._additiveAnimators = null);
            }
            for (var g = 0; g < i.length; g++)
              i[g].step(e._target, c);
            var m = e._onframeCbs;
            if (m)
              for (var g = 0; g < m.length; g++)
                m[g](e._target, c);
          },
          ondestroy: function() {
            e._doneCallback();
          }
        });
        this._clip = v, this.animation && this.animation.addClip(v), t && v.setEasing(t);
      } else
        this._doneCallback();
      return this;
    }
  }, r.prototype.stop = function(t) {
    if (this._clip) {
      var e = this._clip;
      t && e.onframe(1), this._abortedCallback();
    }
  }, r.prototype.delay = function(t) {
    return this._delay = t, this;
  }, r.prototype.during = function(t) {
    return t && (this._onframeCbs || (this._onframeCbs = []), this._onframeCbs.push(t)), this;
  }, r.prototype.done = function(t) {
    return t && (this._doneCbs || (this._doneCbs = []), this._doneCbs.push(t)), this;
  }, r.prototype.aborted = function(t) {
    return t && (this._abortedCbs || (this._abortedCbs = []), this._abortedCbs.push(t)), this;
  }, r.prototype.getClip = function() {
    return this._clip;
  }, r.prototype.getTrack = function(t) {
    return this._tracks[t];
  }, r.prototype.getTracks = function() {
    var t = this;
    return $(this._trackKeys, function(e) {
      return t._tracks[e];
    });
  }, r.prototype.stopTracks = function(t, e) {
    if (!t.length || !this._clip)
      return !0;
    for (var i = this._tracks, n = this._trackKeys, a = 0; a < t.length; a++) {
      var o = i[t[a]];
      o && !o.isFinished() && (e ? o.step(this._target, 1) : this._started === 1 && o.step(this._target, 0), o.setFinished());
    }
    for (var s = !0, a = 0; a < n.length; a++)
      if (!i[n[a]].isFinished()) {
        s = !1;
        break;
      }
    return s && this._abortedCallback(), s;
  }, r.prototype.saveTo = function(t, e, i) {
    if (t) {
      e = e || this._trackKeys;
      for (var n = 0; n < e.length; n++) {
        var a = e[n], o = this._tracks[a];
        if (!(!o || o.isFinished())) {
          var s = o.keyframes, l = s[i ? 0 : s.length - 1];
          l && (t[a] = cs(l.rawValue));
        }
      }
    }
  }, r.prototype.__changeFinalValue = function(t, e) {
    e = e || gt(t);
    for (var i = 0; i < e.length; i++) {
      var n = e[i], a = this._tracks[n];
      if (a) {
        var o = a.keyframes;
        if (o.length > 1) {
          var s = o.pop();
          a.addKeyframe(s.time, t[n]), a.prepare(this._maxTime, a.getAdditiveTrack());
        }
      }
    }
  }, r;
}();
function hn() {
  return (/* @__PURE__ */ new Date()).getTime();
}
var Qx = function(r) {
  O(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i._running = !1, i._time = 0, i._pausedTime = 0, i._pauseStart = 0, i._paused = !1, e = e || {}, i.stage = e.stage || {}, i;
  }
  return t.prototype.addClip = function(e) {
    e.animation && this.removeClip(e), this._head ? (this._tail.next = e, e.prev = this._tail, e.next = null, this._tail = e) : this._head = this._tail = e, e.animation = this;
  }, t.prototype.addAnimator = function(e) {
    e.animation = this;
    var i = e.getClip();
    i && this.addClip(i);
  }, t.prototype.removeClip = function(e) {
    if (e.animation) {
      var i = e.prev, n = e.next;
      i ? i.next = n : this._head = n, n ? n.prev = i : this._tail = i, e.next = e.prev = e.animation = null;
    }
  }, t.prototype.removeAnimator = function(e) {
    var i = e.getClip();
    i && this.removeClip(i), e.animation = null;
  }, t.prototype.update = function(e) {
    for (var i = hn() - this._pausedTime, n = i - this._time, a = this._head; a; ) {
      var o = a.next, s = a.step(i, n);
      s && (a.ondestroy(), this.removeClip(a)), a = o;
    }
    this._time = i, e || (this.trigger("frame", n), this.stage.update && this.stage.update());
  }, t.prototype._startLoop = function() {
    var e = this;
    this._running = !0;
    function i() {
      e._running && (As(i), !e._paused && e.update());
    }
    As(i);
  }, t.prototype.start = function() {
    this._running || (this._time = hn(), this._pausedTime = 0, this._startLoop());
  }, t.prototype.stop = function() {
    this._running = !1;
  }, t.prototype.pause = function() {
    this._paused || (this._pauseStart = hn(), this._paused = !0);
  }, t.prototype.resume = function() {
    this._paused && (this._pausedTime += hn() - this._pauseStart, this._paused = !1);
  }, t.prototype.clear = function() {
    for (var e = this._head; e; ) {
      var i = e.next;
      e.prev = e.next = e.animation = null, e = i;
    }
    this._head = this._tail = null;
  }, t.prototype.isFinished = function() {
    return this._head == null;
  }, t.prototype.animate = function(e, i) {
    i = i || {}, this.start();
    var n = new gc(e, i.loop);
    return this.addAnimator(n), n;
  }, t;
}(Ve), jx = 300, lu = K.domSupported, uu = function() {
  var r = [
    "click",
    "dblclick",
    "mousewheel",
    "wheel",
    "mouseout",
    "mouseup",
    "mousedown",
    "mousemove",
    "contextmenu"
  ], t = [
    "touchstart",
    "touchend",
    "touchmove"
  ], e = {
    pointerdown: 1,
    pointerup: 1,
    pointermove: 1,
    pointerout: 1
  }, i = $(r, function(n) {
    var a = n.replace("mouse", "pointer");
    return e.hasOwnProperty(a) ? a : n;
  });
  return {
    mouse: r,
    touch: t,
    pointer: i
  };
}(), cd = {
  mouse: ["mousemove", "mouseup"],
  pointer: ["pointermove", "pointerup"]
}, vd = !1;
function jh(r) {
  var t = r.pointerType;
  return t === "pen" || t === "touch";
}
function Jx(r) {
  r.touching = !0, r.touchTimer != null && (clearTimeout(r.touchTimer), r.touchTimer = null), r.touchTimer = setTimeout(function() {
    r.touching = !1, r.touchTimer = null;
  }, 700);
}
function hu(r) {
  r && (r.zrByTouch = !0);
}
function tw(r, t) {
  return ge(r.dom, new ew(r, t), !0);
}
function Jy(r, t) {
  for (var e = t, i = !1; e && e.nodeType !== 9 && !(i = e.domBelongToZr || e !== t && e === r.painterRoot); )
    e = e.parentNode;
  return i;
}
var ew = /* @__PURE__ */ function() {
  function r(t, e) {
    this.stopPropagation = $t, this.stopImmediatePropagation = $t, this.preventDefault = $t, this.type = e.type, this.target = this.currentTarget = t.dom, this.pointerType = e.pointerType, this.clientX = e.clientX, this.clientY = e.clientY;
  }
  return r;
}(), Re = {
  mousedown: function(r) {
    r = ge(this.dom, r), this.__mayPointerCapture = [r.zrX, r.zrY], this.trigger("mousedown", r);
  },
  mousemove: function(r) {
    r = ge(this.dom, r);
    var t = this.__mayPointerCapture;
    t && (r.zrX !== t[0] || r.zrY !== t[1]) && this.__togglePointerCapture(!0), this.trigger("mousemove", r);
  },
  mouseup: function(r) {
    r = ge(this.dom, r), this.__togglePointerCapture(!1), this.trigger("mouseup", r);
  },
  mouseout: function(r) {
    r = ge(this.dom, r);
    var t = r.toElement || r.relatedTarget;
    Jy(this, t) || (this.__pointerCapturing && (r.zrEventControl = "no_globalout"), this.trigger("mouseout", r));
  },
  wheel: function(r) {
    vd = !0, r = ge(this.dom, r), this.trigger("mousewheel", r);
  },
  mousewheel: function(r) {
    vd || (r = ge(this.dom, r), this.trigger("mousewheel", r));
  },
  touchstart: function(r) {
    r = ge(this.dom, r), hu(r), this.__lastTouchMoment = /* @__PURE__ */ new Date(), this.handler.processGesture(r, "start"), Re.mousemove.call(this, r), Re.mousedown.call(this, r);
  },
  touchmove: function(r) {
    r = ge(this.dom, r), hu(r), this.handler.processGesture(r, "change"), Re.mousemove.call(this, r);
  },
  touchend: function(r) {
    r = ge(this.dom, r), hu(r), this.handler.processGesture(r, "end"), Re.mouseup.call(this, r), +/* @__PURE__ */ new Date() - +this.__lastTouchMoment < jx && Re.click.call(this, r);
  },
  pointerdown: function(r) {
    Re.mousedown.call(this, r);
  },
  pointermove: function(r) {
    jh(r) || Re.mousemove.call(this, r);
  },
  pointerup: function(r) {
    Re.mouseup.call(this, r);
  },
  pointerout: function(r) {
    jh(r) || Re.mouseout.call(this, r);
  }
};
D(["click", "dblclick", "contextmenu"], function(r) {
  Re[r] = function(t) {
    t = ge(this.dom, t), this.trigger(r, t);
  };
});
var Jh = {
  pointermove: function(r) {
    jh(r) || Jh.mousemove.call(this, r);
  },
  pointerup: function(r) {
    Jh.mouseup.call(this, r);
  },
  mousemove: function(r) {
    this.trigger("mousemove", r);
  },
  mouseup: function(r) {
    var t = this.__pointerCapturing;
    this.__togglePointerCapture(!1), this.trigger("mouseup", r), t && (r.zrEventControl = "only_globalout", this.trigger("mouseout", r));
  }
};
function rw(r, t) {
  var e = t.domHandlers;
  K.pointerEventsSupported ? D(uu.pointer, function(i) {
    ps(t, i, function(n) {
      e[i].call(r, n);
    });
  }) : (K.touchEventsSupported && D(uu.touch, function(i) {
    ps(t, i, function(n) {
      e[i].call(r, n), Jx(t);
    });
  }), D(uu.mouse, function(i) {
    ps(t, i, function(n) {
      n = vc(n), t.touching || e[i].call(r, n);
    });
  }));
}
function iw(r, t) {
  K.pointerEventsSupported ? D(cd.pointer, e) : K.touchEventsSupported || D(cd.mouse, e);
  function e(i) {
    function n(a) {
      a = vc(a), Jy(r, a.target) || (a = tw(r, a), t.domHandlers[i].call(r, a));
    }
    ps(t, i, n, { capture: !0 });
  }
}
function ps(r, t, e, i) {
  r.mounted[t] = e, r.listenerOpts[t] = i, yx(r.domTarget, t, e, i);
}
function fu(r) {
  var t = r.mounted;
  for (var e in t)
    t.hasOwnProperty(e) && _x(r.domTarget, e, t[e], r.listenerOpts[e]);
  r.mounted = {};
}
var dd = /* @__PURE__ */ function() {
  function r(t, e) {
    this.mounted = {}, this.listenerOpts = {}, this.touching = !1, this.domTarget = t, this.domHandlers = e;
  }
  return r;
}(), nw = function(r) {
  O(t, r);
  function t(e, i) {
    var n = r.call(this) || this;
    return n.__pointerCapturing = !1, n.dom = e, n.painterRoot = i, n._localHandlerScope = new dd(e, Re), lu && (n._globalHandlerScope = new dd(document, Jh)), rw(n, n._localHandlerScope), n;
  }
  return t.prototype.dispose = function() {
    fu(this._localHandlerScope), lu && fu(this._globalHandlerScope);
  }, t.prototype.setCursor = function(e) {
    this.dom.style && (this.dom.style.cursor = e || "default");
  }, t.prototype.__togglePointerCapture = function(e) {
    if (this.__mayPointerCapture = null, lu && +this.__pointerCapturing ^ +e) {
      this.__pointerCapturing = e;
      var i = this._globalHandlerScope;
      e ? iw(this, i) : fu(i);
    }
  }, t;
}(Ve), t0 = 1;
K.hasGlobalWindow && (t0 = Math.max(window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1, 1));
var ks = t0, tf = 0.4, ef = "#333", rf = "#ccc", aw = "#eee", pd = dc, gd = 5e-5;
function Zr(r) {
  return r > gd || r < -gd;
}
var qr = [], $i = [], cu = gn(), vu = Math.abs, fl = function() {
  function r() {
  }
  return r.prototype.getLocalTransform = function(t) {
    return r.getLocalTransform(this, t);
  }, r.prototype.setPosition = function(t) {
    this.x = t[0], this.y = t[1];
  }, r.prototype.setScale = function(t) {
    this.scaleX = t[0], this.scaleY = t[1];
  }, r.prototype.setSkew = function(t) {
    this.skewX = t[0], this.skewY = t[1];
  }, r.prototype.setOrigin = function(t) {
    this.originX = t[0], this.originY = t[1];
  }, r.prototype.needLocalTransform = function() {
    return Zr(this.rotation) || Zr(this.x) || Zr(this.y) || Zr(this.scaleX - 1) || Zr(this.scaleY - 1) || Zr(this.skewX) || Zr(this.skewY);
  }, r.prototype.updateTransform = function() {
    var t = this.parent && this.parent.transform, e = this.needLocalTransform(), i = this.transform;
    if (!(e || t)) {
      i && (pd(i), this.invTransform = null);
      return;
    }
    i = i || gn(), e ? this.getLocalTransform(i) : pd(i), t && (e ? mn(i, t, i) : xx(i, t)), this.transform = i, this._resolveGlobalScaleRatio(i);
  }, r.prototype._resolveGlobalScaleRatio = function(t) {
    var e = this.globalScaleRatio;
    if (e != null && e !== 1) {
      this.getGlobalScale(qr);
      var i = qr[0] < 0 ? -1 : 1, n = qr[1] < 0 ? -1 : 1, a = ((qr[0] - i) * e + i) / qr[0] || 0, o = ((qr[1] - n) * e + n) / qr[1] || 0;
      t[0] *= a, t[1] *= a, t[2] *= o, t[3] *= o;
    }
    this.invTransform = this.invTransform || gn(), hl(this.invTransform, t);
  }, r.prototype.getComputedTransform = function() {
    for (var t = this, e = []; t; )
      e.push(t), t = t.parent;
    for (; t = e.pop(); )
      t.updateTransform();
    return this.transform;
  }, r.prototype.setLocalTransform = function(t) {
    if (t) {
      var e = t[0] * t[0] + t[1] * t[1], i = t[2] * t[2] + t[3] * t[3], n = Math.atan2(t[1], t[0]), a = Math.PI / 2 + n - Math.atan2(t[3], t[2]);
      i = Math.sqrt(i) * Math.cos(a), e = Math.sqrt(e), this.skewX = a, this.skewY = 0, this.rotation = -n, this.x = +t[4], this.y = +t[5], this.scaleX = e, this.scaleY = i, this.originX = 0, this.originY = 0;
    }
  }, r.prototype.decomposeTransform = function() {
    if (this.transform) {
      var t = this.parent, e = this.transform;
      t && t.transform && (t.invTransform = t.invTransform || gn(), mn($i, t.invTransform, e), e = $i);
      var i = this.originX, n = this.originY;
      (i || n) && (cu[4] = i, cu[5] = n, mn($i, e, cu), $i[4] -= i, $i[5] -= n, e = $i), this.setLocalTransform(e);
    }
  }, r.prototype.getGlobalScale = function(t) {
    var e = this.transform;
    return t = t || [], e ? (t[0] = Math.sqrt(e[0] * e[0] + e[1] * e[1]), t[1] = Math.sqrt(e[2] * e[2] + e[3] * e[3]), e[0] < 0 && (t[0] = -t[0]), e[3] < 0 && (t[1] = -t[1]), t) : (t[0] = 1, t[1] = 1, t);
  }, r.prototype.transformCoordToLocal = function(t, e) {
    var i = [t, e], n = this.invTransform;
    return n && we(i, i, n), i;
  }, r.prototype.transformCoordToGlobal = function(t, e) {
    var i = [t, e], n = this.transform;
    return n && we(i, i, n), i;
  }, r.prototype.getLineScale = function() {
    var t = this.transform;
    return t && vu(t[0] - 1) > 1e-10 && vu(t[3] - 1) > 1e-10 ? Math.sqrt(vu(t[0] * t[3] - t[2] * t[1])) : 1;
  }, r.prototype.copyTransform = function(t) {
    ow(this, t);
  }, r.getLocalTransform = function(t, e) {
    e = e || [];
    var i = t.originX || 0, n = t.originY || 0, a = t.scaleX, o = t.scaleY, s = t.anchorX, l = t.anchorY, u = t.rotation || 0, h = t.x, f = t.y, v = t.skewX ? Math.tan(t.skewX) : 0, c = t.skewY ? Math.tan(-t.skewY) : 0;
    if (i || n || s || l) {
      var d = i + s, p = n + l;
      e[4] = -d * a - v * p * o, e[5] = -p * o - c * d * a;
    } else
      e[4] = e[5] = 0;
    return e[0] = a, e[3] = o, e[1] = c * a, e[2] = v * o, u && pc(e, e, u), e[4] += i + h, e[5] += n + f, e;
  }, r.initDefaultProps = function() {
    var t = r.prototype;
    t.scaleX = t.scaleY = t.globalScaleRatio = 1, t.x = t.y = t.originX = t.originY = t.skewX = t.skewY = t.rotation = t.anchorX = t.anchorY = 0;
  }(), r;
}(), Va = [
  "x",
  "y",
  "originX",
  "originY",
  "anchorX",
  "anchorY",
  "rotation",
  "scaleX",
  "scaleY",
  "skewX",
  "skewY"
];
function ow(r, t) {
  for (var e = 0; e < Va.length; e++) {
    var i = Va[e];
    r[i] = t[i];
  }
}
var md = {};
function le(r, t) {
  t = t || Li;
  var e = md[t];
  e || (e = md[t] = new io(500));
  var i = e.get(r);
  return i == null && (i = In.measureText(r, t).width, e.put(r, i)), i;
}
function yd(r, t, e, i) {
  var n = le(r, t), a = yc(t), o = pa(0, n, e), s = on(0, a, i), l = new lt(o, s, n, a);
  return l;
}
function mc(r, t, e, i) {
  var n = ((r || "") + "").split(`
`), a = n.length;
  if (a === 1)
    return yd(n[0], t, e, i);
  for (var o = new lt(0, 0, 0, 0), s = 0; s < n.length; s++) {
    var l = yd(n[s], t, e, i);
    s === 0 ? o.copy(l) : o.union(l);
  }
  return o;
}
function pa(r, t, e) {
  return e === "right" ? r -= t : e === "center" && (r -= t / 2), r;
}
function on(r, t, e) {
  return e === "middle" ? r -= t / 2 : e === "bottom" && (r -= t), r;
}
function yc(r) {
  return le("国", r);
}
function tr(r, t) {
  return typeof r == "string" ? r.lastIndexOf("%") >= 0 ? parseFloat(r) / 100 * t : parseFloat(r) : r;
}
function Es(r, t, e) {
  var i = t.position || "inside", n = t.distance != null ? t.distance : 5, a = e.height, o = e.width, s = a / 2, l = e.x, u = e.y, h = "left", f = "top";
  if (i instanceof Array)
    l += tr(i[0], e.width), u += tr(i[1], e.height), h = null, f = null;
  else
    switch (i) {
      case "left":
        l -= n, u += s, h = "right", f = "middle";
        break;
      case "right":
        l += n + o, u += s, f = "middle";
        break;
      case "top":
        l += o / 2, u -= n, h = "center", f = "bottom";
        break;
      case "bottom":
        l += o / 2, u += a + n, h = "center";
        break;
      case "inside":
        l += o / 2, u += s, h = "center", f = "middle";
        break;
      case "insideLeft":
        l += n, u += s, f = "middle";
        break;
      case "insideRight":
        l += o - n, u += s, h = "right", f = "middle";
        break;
      case "insideTop":
        l += o / 2, u += n, h = "center";
        break;
      case "insideBottom":
        l += o / 2, u += a - n, h = "center", f = "bottom";
        break;
      case "insideTopLeft":
        l += n, u += n;
        break;
      case "insideTopRight":
        l += o - n, u += n, h = "right";
        break;
      case "insideBottomLeft":
        l += n, u += a - n, f = "bottom";
        break;
      case "insideBottomRight":
        l += o - n, u += a - n, h = "right", f = "bottom";
        break;
    }
  return r = r || {}, r.x = l, r.y = u, r.align = h, r.verticalAlign = f, r;
}
var du = "__zr_normal__", pu = Va.concat(["ignore"]), sw = Pn(Va, function(r, t) {
  return r[t] = !0, r;
}, { ignore: !1 }), Gi = {}, lw = new lt(0, 0, 0, 0), cl = function() {
  function r(t) {
    this.id = Ry(), this.animators = [], this.currentStates = [], this.states = {}, this._init(t);
  }
  return r.prototype._init = function(t) {
    this.attr(t);
  }, r.prototype.drift = function(t, e, i) {
    switch (this.draggable) {
      case "horizontal":
        e = 0;
        break;
      case "vertical":
        t = 0;
        break;
    }
    var n = this.transform;
    n || (n = this.transform = [1, 0, 0, 1, 0, 0]), n[4] += t, n[5] += e, this.decomposeTransform(), this.markRedraw();
  }, r.prototype.beforeUpdate = function() {
  }, r.prototype.afterUpdate = function() {
  }, r.prototype.update = function() {
    this.updateTransform(), this.__dirty && this.updateInnerText();
  }, r.prototype.updateInnerText = function(t) {
    var e = this._textContent;
    if (e && (!e.ignore || t)) {
      this.textConfig || (this.textConfig = {});
      var i = this.textConfig, n = i.local, a = e.innerTransformable, o = void 0, s = void 0, l = !1;
      a.parent = n ? this : null;
      var u = !1;
      if (a.copyTransform(e), i.position != null) {
        var h = lw;
        i.layoutRect ? h.copy(i.layoutRect) : h.copy(this.getBoundingRect()), n || h.applyTransform(this.transform), this.calculateTextPosition ? this.calculateTextPosition(Gi, i, h) : Es(Gi, i, h), a.x = Gi.x, a.y = Gi.y, o = Gi.align, s = Gi.verticalAlign;
        var f = i.origin;
        if (f && i.rotation != null) {
          var v = void 0, c = void 0;
          f === "center" ? (v = h.width * 0.5, c = h.height * 0.5) : (v = tr(f[0], h.width), c = tr(f[1], h.height)), u = !0, a.originX = -a.x + v + (n ? 0 : h.x), a.originY = -a.y + c + (n ? 0 : h.y);
        }
      }
      i.rotation != null && (a.rotation = i.rotation);
      var d = i.offset;
      d && (a.x += d[0], a.y += d[1], u || (a.originX = -d[0], a.originY = -d[1]));
      var p = i.inside == null ? typeof i.position == "string" && i.position.indexOf("inside") >= 0 : i.inside, g = this._innerTextDefaultStyle || (this._innerTextDefaultStyle = {}), m = void 0, y = void 0, _ = void 0;
      p && this.canBeInsideText() ? (m = i.insideFill, y = i.insideStroke, (m == null || m === "auto") && (m = this.getInsideTextFill()), (y == null || y === "auto") && (y = this.getInsideTextStroke(m), _ = !0)) : (m = i.outsideFill, y = i.outsideStroke, (m == null || m === "auto") && (m = this.getOutsideFill()), (y == null || y === "auto") && (y = this.getOutsideStroke(m), _ = !0)), m = m || "#000", (m !== g.fill || y !== g.stroke || _ !== g.autoStroke || o !== g.align || s !== g.verticalAlign) && (l = !0, g.fill = m, g.stroke = y, g.autoStroke = _, g.align = o, g.verticalAlign = s, e.setDefaultTextStyle(g)), e.__dirty |= se, l && e.dirtyStyle(!0);
    }
  }, r.prototype.canBeInsideText = function() {
    return !0;
  }, r.prototype.getInsideTextFill = function() {
    return "#fff";
  }, r.prototype.getInsideTextStroke = function(t) {
    return "#000";
  }, r.prototype.getOutsideFill = function() {
    return this.__zr && this.__zr.isDarkMode() ? rf : ef;
  }, r.prototype.getOutsideStroke = function(t) {
    var e = this.__zr && this.__zr.getBackgroundColor(), i = typeof e == "string" && Me(e);
    i || (i = [255, 255, 255, 1]);
    for (var n = i[3], a = this.__zr.isDarkMode(), o = 0; o < 3; o++)
      i[o] = i[o] * n + (a ? 0 : 255) * (1 - n);
    return i[3] = 1, fr(i, "rgba");
  }, r.prototype.traverse = function(t, e) {
  }, r.prototype.attrKV = function(t, e) {
    t === "textConfig" ? this.setTextConfig(e) : t === "textContent" ? this.setTextContent(e) : t === "clipPath" ? this.setClipPath(e) : t === "extra" ? (this.extra = this.extra || {}, B(this.extra, e)) : this[t] = e;
  }, r.prototype.hide = function() {
    this.ignore = !0, this.markRedraw();
  }, r.prototype.show = function() {
    this.ignore = !1, this.markRedraw();
  }, r.prototype.attr = function(t, e) {
    if (typeof t == "string")
      this.attrKV(t, e);
    else if (U(t))
      for (var i = t, n = gt(i), a = 0; a < n.length; a++) {
        var o = n[a];
        this.attrKV(o, t[o]);
      }
    return this.markRedraw(), this;
  }, r.prototype.saveCurrentToNormalState = function(t) {
    this._innerSaveToNormal(t);
    for (var e = this._normalState, i = 0; i < this.animators.length; i++) {
      var n = this.animators[i], a = n.__fromStateTransition;
      if (!(n.getLoop() || a && a !== du)) {
        var o = n.targetName, s = o ? e[o] : e;
        n.saveTo(s);
      }
    }
  }, r.prototype._innerSaveToNormal = function(t) {
    var e = this._normalState;
    e || (e = this._normalState = {}), t.textConfig && !e.textConfig && (e.textConfig = this.textConfig), this._savePrimaryToNormal(t, e, pu);
  }, r.prototype._savePrimaryToNormal = function(t, e, i) {
    for (var n = 0; n < i.length; n++) {
      var a = i[n];
      t[a] != null && !(a in e) && (e[a] = this[a]);
    }
  }, r.prototype.hasState = function() {
    return this.currentStates.length > 0;
  }, r.prototype.getState = function(t) {
    return this.states[t];
  }, r.prototype.ensureState = function(t) {
    var e = this.states;
    return e[t] || (e[t] = {}), e[t];
  }, r.prototype.clearStates = function(t) {
    this.useState(du, !1, t);
  }, r.prototype.useState = function(t, e, i, n) {
    var a = t === du, o = this.hasState();
    if (!(!o && a)) {
      var s = this.currentStates, l = this.stateTransition;
      if (!(ot(s, t) >= 0 && (e || s.length === 1))) {
        var u;
        if (this.stateProxy && !a && (u = this.stateProxy(t)), u || (u = this.states && this.states[t]), !u && !a) {
          hc("State " + t + " not exists.");
          return;
        }
        a || this.saveCurrentToNormalState(u);
        var h = !!(u && u.hoverLayer || n);
        h && this._toggleHoverLayerFlag(!0), this._applyStateObj(t, u, this._normalState, e, !i && !this.__inHover && l && l.duration > 0, l);
        var f = this._textContent, v = this._textGuide;
        return f && f.useState(t, e, i, h), v && v.useState(t, e, i, h), a ? (this.currentStates = [], this._normalState = {}) : e ? this.currentStates.push(t) : this.currentStates = [t], this._updateAnimationTargets(), this.markRedraw(), !h && this.__inHover && (this._toggleHoverLayerFlag(!1), this.__dirty &= ~se), u;
      }
    }
  }, r.prototype.useStates = function(t, e, i) {
    if (!t.length)
      this.clearStates();
    else {
      var n = [], a = this.currentStates, o = t.length, s = o === a.length;
      if (s) {
        for (var l = 0; l < o; l++)
          if (t[l] !== a[l]) {
            s = !1;
            break;
          }
      }
      if (s)
        return;
      for (var l = 0; l < o; l++) {
        var u = t[l], h = void 0;
        this.stateProxy && (h = this.stateProxy(u, t)), h || (h = this.states[u]), h && n.push(h);
      }
      var f = n[o - 1], v = !!(f && f.hoverLayer || i);
      v && this._toggleHoverLayerFlag(!0);
      var c = this._mergeStates(n), d = this.stateTransition;
      this.saveCurrentToNormalState(c), this._applyStateObj(t.join(","), c, this._normalState, !1, !e && !this.__inHover && d && d.duration > 0, d);
      var p = this._textContent, g = this._textGuide;
      p && p.useStates(t, e, v), g && g.useStates(t, e, v), this._updateAnimationTargets(), this.currentStates = t.slice(), this.markRedraw(), !v && this.__inHover && (this._toggleHoverLayerFlag(!1), this.__dirty &= ~se);
    }
  }, r.prototype.isSilent = function() {
    for (var t = this.silent, e = this.parent; !t && e; ) {
      if (e.silent) {
        t = !0;
        break;
      }
      e = e.parent;
    }
    return t;
  }, r.prototype._updateAnimationTargets = function() {
    for (var t = 0; t < this.animators.length; t++) {
      var e = this.animators[t];
      e.targetName && e.changeTarget(this[e.targetName]);
    }
  }, r.prototype.removeState = function(t) {
    var e = ot(this.currentStates, t);
    if (e >= 0) {
      var i = this.currentStates.slice();
      i.splice(e, 1), this.useStates(i);
    }
  }, r.prototype.replaceState = function(t, e, i) {
    var n = this.currentStates.slice(), a = ot(n, t), o = ot(n, e) >= 0;
    a >= 0 ? o ? n.splice(a, 1) : n[a] = e : i && !o && n.push(e), this.useStates(n);
  }, r.prototype.toggleState = function(t, e) {
    e ? this.useState(t, !0) : this.removeState(t);
  }, r.prototype._mergeStates = function(t) {
    for (var e = {}, i, n = 0; n < t.length; n++) {
      var a = t[n];
      B(e, a), a.textConfig && (i = i || {}, B(i, a.textConfig));
    }
    return i && (e.textConfig = i), e;
  }, r.prototype._applyStateObj = function(t, e, i, n, a, o) {
    var s = !(e && n);
    e && e.textConfig ? (this.textConfig = B({}, n ? this.textConfig : i.textConfig), B(this.textConfig, e.textConfig)) : s && i.textConfig && (this.textConfig = i.textConfig);
    for (var l = {}, u = !1, h = 0; h < pu.length; h++) {
      var f = pu[h], v = a && sw[f];
      e && e[f] != null ? v ? (u = !0, l[f] = e[f]) : this[f] = e[f] : s && i[f] != null && (v ? (u = !0, l[f] = i[f]) : this[f] = i[f]);
    }
    if (!a)
      for (var h = 0; h < this.animators.length; h++) {
        var c = this.animators[h], d = c.targetName;
        c.getLoop() || c.__changeFinalValue(d ? (e || i)[d] : e || i);
      }
    u && this._transitionState(t, l, o);
  }, r.prototype._attachComponent = function(t) {
    if (!(t.__zr && !t.__hostTarget) && t !== this) {
      var e = this.__zr;
      e && t.addSelfToZr(e), t.__zr = e, t.__hostTarget = this;
    }
  }, r.prototype._detachComponent = function(t) {
    t.__zr && t.removeSelfFromZr(t.__zr), t.__zr = null, t.__hostTarget = null;
  }, r.prototype.getClipPath = function() {
    return this._clipPath;
  }, r.prototype.setClipPath = function(t) {
    this._clipPath && this._clipPath !== t && this.removeClipPath(), this._attachComponent(t), this._clipPath = t, this.markRedraw();
  }, r.prototype.removeClipPath = function() {
    var t = this._clipPath;
    t && (this._detachComponent(t), this._clipPath = null, this.markRedraw());
  }, r.prototype.getTextContent = function() {
    return this._textContent;
  }, r.prototype.setTextContent = function(t) {
    var e = this._textContent;
    e !== t && (e && e !== t && this.removeTextContent(), t.innerTransformable = new fl(), this._attachComponent(t), this._textContent = t, this.markRedraw());
  }, r.prototype.setTextConfig = function(t) {
    this.textConfig || (this.textConfig = {}), B(this.textConfig, t), this.markRedraw();
  }, r.prototype.removeTextConfig = function() {
    this.textConfig = null, this.markRedraw();
  }, r.prototype.removeTextContent = function() {
    var t = this._textContent;
    t && (t.innerTransformable = null, this._detachComponent(t), this._textContent = null, this._innerTextDefaultStyle = null, this.markRedraw());
  }, r.prototype.getTextGuideLine = function() {
    return this._textGuide;
  }, r.prototype.setTextGuideLine = function(t) {
    this._textGuide && this._textGuide !== t && this.removeTextGuideLine(), this._attachComponent(t), this._textGuide = t, this.markRedraw();
  }, r.prototype.removeTextGuideLine = function() {
    var t = this._textGuide;
    t && (this._detachComponent(t), this._textGuide = null, this.markRedraw());
  }, r.prototype.markRedraw = function() {
    this.__dirty |= se;
    var t = this.__zr;
    t && (this.__inHover ? t.refreshHover() : t.refresh()), this.__hostTarget && this.__hostTarget.markRedraw();
  }, r.prototype.dirty = function() {
    this.markRedraw();
  }, r.prototype._toggleHoverLayerFlag = function(t) {
    this.__inHover = t;
    var e = this._textContent, i = this._textGuide;
    e && (e.__inHover = t), i && (i.__inHover = t);
  }, r.prototype.addSelfToZr = function(t) {
    if (this.__zr !== t) {
      this.__zr = t;
      var e = this.animators;
      if (e)
        for (var i = 0; i < e.length; i++)
          t.animation.addAnimator(e[i]);
      this._clipPath && this._clipPath.addSelfToZr(t), this._textContent && this._textContent.addSelfToZr(t), this._textGuide && this._textGuide.addSelfToZr(t);
    }
  }, r.prototype.removeSelfFromZr = function(t) {
    if (this.__zr) {
      this.__zr = null;
      var e = this.animators;
      if (e)
        for (var i = 0; i < e.length; i++)
          t.animation.removeAnimator(e[i]);
      this._clipPath && this._clipPath.removeSelfFromZr(t), this._textContent && this._textContent.removeSelfFromZr(t), this._textGuide && this._textGuide.removeSelfFromZr(t);
    }
  }, r.prototype.animate = function(t, e, i) {
    var n = t ? this[t] : this, a = new gc(n, e, i);
    return t && (a.targetName = t), this.addAnimator(a, t), a;
  }, r.prototype.addAnimator = function(t, e) {
    var i = this.__zr, n = this;
    t.during(function() {
      n.updateDuringAnimation(e);
    }).done(function() {
      var a = n.animators, o = ot(a, t);
      o >= 0 && a.splice(o, 1);
    }), this.animators.push(t), i && i.animation.addAnimator(t), i && i.wakeUp();
  }, r.prototype.updateDuringAnimation = function(t) {
    this.markRedraw();
  }, r.prototype.stopAnimation = function(t, e) {
    for (var i = this.animators, n = i.length, a = [], o = 0; o < n; o++) {
      var s = i[o];
      !t || t === s.scope ? s.stop(e) : a.push(s);
    }
    return this.animators = a, this;
  }, r.prototype.animateTo = function(t, e, i) {
    gu(this, t, e, i);
  }, r.prototype.animateFrom = function(t, e, i) {
    gu(this, t, e, i, !0);
  }, r.prototype._transitionState = function(t, e, i, n) {
    for (var a = gu(this, e, i, n), o = 0; o < a.length; o++)
      a[o].__fromStateTransition = t;
  }, r.prototype.getBoundingRect = function() {
    return null;
  }, r.prototype.getPaintRect = function() {
    return null;
  }, r.initDefaultProps = function() {
    var t = r.prototype;
    t.type = "element", t.name = "", t.ignore = t.silent = t.isGroup = t.draggable = t.dragging = t.ignoreClip = t.__inHover = !1, t.__dirty = se;
    function e(i, n, a, o) {
      Object.defineProperty(t, i, {
        get: function() {
          if (!this[n]) {
            var l = this[n] = [];
            s(this, l);
          }
          return this[n];
        },
        set: function(l) {
          this[a] = l[0], this[o] = l[1], this[n] = l, s(this, l);
        }
      });
      function s(l, u) {
        Object.defineProperty(u, 0, {
          get: function() {
            return l[a];
          },
          set: function(h) {
            l[a] = h;
          }
        }), Object.defineProperty(u, 1, {
          get: function() {
            return l[o];
          },
          set: function(h) {
            l[o] = h;
          }
        });
      }
    }
    Object.defineProperty && (e("position", "_legacyPos", "x", "y"), e("scale", "_legacyScale", "scaleX", "scaleY"), e("origin", "_legacyOrigin", "originX", "originY"));
  }(), r;
}();
Fe(cl, Ve);
Fe(cl, fl);
function gu(r, t, e, i, n) {
  e = e || {};
  var a = [];
  e0(r, "", r, t, e, i, a, n);
  var o = a.length, s = !1, l = e.done, u = e.aborted, h = function() {
    s = !0, o--, o <= 0 && (s ? l && l() : u && u());
  }, f = function() {
    o--, o <= 0 && (s ? l && l() : u && u());
  };
  o || l && l(), a.length > 0 && e.during && a[0].during(function(d, p) {
    e.during(p);
  });
  for (var v = 0; v < a.length; v++) {
    var c = a[v];
    h && c.done(h), f && c.aborted(f), e.force && c.duration(e.duration), c.start(e.easing);
  }
  return a;
}
function mu(r, t, e) {
  for (var i = 0; i < e; i++)
    r[i] = t[i];
}
function uw(r) {
  return ee(r[0]);
}
function hw(r, t, e) {
  if (ee(t[e]))
    if (ee(r[e]) || (r[e] = []), re(t[e])) {
      var i = t[e].length;
      r[e].length !== i && (r[e] = new t[e].constructor(i), mu(r[e], t[e], i));
    } else {
      var n = t[e], a = r[e], o = n.length;
      if (uw(n))
        for (var s = n[0].length, l = 0; l < o; l++)
          a[l] ? mu(a[l], n[l], s) : a[l] = Array.prototype.slice.call(n[l]);
      else
        mu(a, n, o);
      a.length = n.length;
    }
  else
    r[e] = t[e];
}
function fw(r, t) {
  return r === t || ee(r) && ee(t) && cw(r, t);
}
function cw(r, t) {
  var e = r.length;
  if (e !== t.length)
    return !1;
  for (var i = 0; i < e; i++)
    if (r[i] !== t[i])
      return !1;
  return !0;
}
function e0(r, t, e, i, n, a, o, s) {
  for (var l = gt(i), u = n.duration, h = n.delay, f = n.additive, v = n.setToFinal, c = !U(a), d = r.animators, p = [], g = 0; g < l.length; g++) {
    var m = l[g], y = i[m];
    if (y != null && e[m] != null && (c || a[m]))
      if (U(y) && !ee(y) && !ll(y)) {
        if (t) {
          s || (e[m] = y, r.updateDuringAnimation(t));
          continue;
        }
        e0(r, m, e[m], y, n, a && a[m], o, s);
      } else
        p.push(m);
    else s || (e[m] = y, r.updateDuringAnimation(t), p.push(m));
  }
  var _ = p.length;
  if (!f && _)
    for (var b = 0; b < d.length; b++) {
      var x = d[b];
      if (x.targetName === t) {
        var S = x.stopTracks(p);
        if (S) {
          var w = ot(d, x);
          d.splice(w, 1);
        }
      }
    }
  if (n.force || (p = wt(p, function(M) {
    return !fw(i[M], e[M]);
  }), _ = p.length), _ > 0 || n.force && !o.length) {
    var T = void 0, A = void 0, L = void 0;
    if (s) {
      A = {}, v && (T = {});
      for (var b = 0; b < _; b++) {
        var m = p[b];
        A[m] = e[m], v ? T[m] = i[m] : e[m] = i[m];
      }
    } else if (v) {
      L = {};
      for (var b = 0; b < _; b++) {
        var m = p[b];
        L[m] = cs(e[m]), hw(e, i, m);
      }
    }
    var x = new gc(e, !1, !1, f ? wt(d, function(C) {
      return C.targetName === t;
    }) : null);
    x.targetName = t, n.scope && (x.scope = n.scope), v && T && x.whenWithKeys(0, T, p), L && x.whenWithKeys(0, L, p), x.whenWithKeys(u ?? 500, s ? A : i, p).delay(h || 0), r.addAnimator(x, t), o.push(x);
  }
}
var bt = function(r) {
  O(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i.isGroup = !0, i._children = [], i.attr(e), i;
  }
  return t.prototype.childrenRef = function() {
    return this._children;
  }, t.prototype.children = function() {
    return this._children.slice();
  }, t.prototype.childAt = function(e) {
    return this._children[e];
  }, t.prototype.childOfName = function(e) {
    for (var i = this._children, n = 0; n < i.length; n++)
      if (i[n].name === e)
        return i[n];
  }, t.prototype.childCount = function() {
    return this._children.length;
  }, t.prototype.add = function(e) {
    return e && e !== this && e.parent !== this && (this._children.push(e), this._doAdd(e)), this;
  }, t.prototype.addBefore = function(e, i) {
    if (e && e !== this && e.parent !== this && i && i.parent === this) {
      var n = this._children, a = n.indexOf(i);
      a >= 0 && (n.splice(a, 0, e), this._doAdd(e));
    }
    return this;
  }, t.prototype.replace = function(e, i) {
    var n = ot(this._children, e);
    return n >= 0 && this.replaceAt(i, n), this;
  }, t.prototype.replaceAt = function(e, i) {
    var n = this._children, a = n[i];
    if (e && e !== this && e.parent !== this && e !== a) {
      n[i] = e, a.parent = null;
      var o = this.__zr;
      o && a.removeSelfFromZr(o), this._doAdd(e);
    }
    return this;
  }, t.prototype._doAdd = function(e) {
    e.parent && e.parent.remove(e), e.parent = this;
    var i = this.__zr;
    i && i !== e.__zr && e.addSelfToZr(i), i && i.refresh();
  }, t.prototype.remove = function(e) {
    var i = this.__zr, n = this._children, a = ot(n, e);
    return a < 0 ? this : (n.splice(a, 1), e.parent = null, i && e.removeSelfFromZr(i), i && i.refresh(), this);
  }, t.prototype.removeAll = function() {
    for (var e = this._children, i = this.__zr, n = 0; n < e.length; n++) {
      var a = e[n];
      i && a.removeSelfFromZr(i), a.parent = null;
    }
    return e.length = 0, this;
  }, t.prototype.eachChild = function(e, i) {
    for (var n = this._children, a = 0; a < n.length; a++) {
      var o = n[a];
      e.call(i, o, a);
    }
    return this;
  }, t.prototype.traverse = function(e, i) {
    for (var n = 0; n < this._children.length; n++) {
      var a = this._children[n], o = e.call(i, a);
      a.isGroup && !o && a.traverse(e, i);
    }
    return this;
  }, t.prototype.addSelfToZr = function(e) {
    r.prototype.addSelfToZr.call(this, e);
    for (var i = 0; i < this._children.length; i++) {
      var n = this._children[i];
      n.addSelfToZr(e);
    }
  }, t.prototype.removeSelfFromZr = function(e) {
    r.prototype.removeSelfFromZr.call(this, e);
    for (var i = 0; i < this._children.length; i++) {
      var n = this._children[i];
      n.removeSelfFromZr(e);
    }
  }, t.prototype.getBoundingRect = function(e) {
    for (var i = new lt(0, 0, 0, 0), n = e || this._children, a = [], o = null, s = 0; s < n.length; s++) {
      var l = n[s];
      if (!(l.ignore || l.invisible)) {
        var u = l.getBoundingRect(), h = l.getLocalTransform(a);
        h ? (lt.applyTransform(i, u, h), o = o || i.clone(), o.union(i)) : (o = o || u.clone(), o.union(u));
      }
    }
    return o || i;
  }, t;
}(cl);
bt.prototype.type = "group";
/*!
* ZRender, a high performance 2d drawing library.
*
* Copyright (c) 2013, Baidu Inc.
* All rights reserved.
*
* LICENSE
* https://github.com/ecomfe/zrender/blob/master/LICENSE.txt
*/
var gs = {}, r0 = {};
function vw(r) {
  delete r0[r];
}
function dw(r) {
  if (!r)
    return !1;
  if (typeof r == "string")
    return Rs(r, 1) < tf;
  if (r.colorStops) {
    for (var t = r.colorStops, e = 0, i = t.length, n = 0; n < i; n++)
      e += Rs(t[n].color, 1);
    return e /= i, e < tf;
  }
  return !1;
}
var pw = function() {
  function r(t, e, i) {
    var n = this;
    this._sleepAfterStill = 10, this._stillFrameAccum = 0, this._needsRefresh = !0, this._needsRefreshHover = !0, this._darkMode = !1, i = i || {}, this.dom = e, this.id = t;
    var a = new kx(), o = i.renderer || "canvas";
    gs[o] || (o = gt(gs)[0]), i.useDirtyRect = i.useDirtyRect == null ? !1 : i.useDirtyRect;
    var s = new gs[o](e, a, i, t), l = i.ssr || s.ssrOnly;
    this.storage = a, this.painter = s;
    var u = !K.node && !K.worker && !l ? new nw(s.getViewportRoot(), s.root) : null, h = i.useCoarsePointer, f = h == null || h === "auto" ? K.touchEventsSupported : !!h, v = 44, c;
    f && (c = j(i.pointerSize, v)), this.handler = new Vy(a, s, u, s.root, c), this.animation = new Qx({
      stage: {
        update: l ? null : function() {
          return n._flush(!0);
        }
      }
    }), l || this.animation.start();
  }
  return r.prototype.add = function(t) {
    this._disposed || !t || (this.storage.addRoot(t), t.addSelfToZr(this), this.refresh());
  }, r.prototype.remove = function(t) {
    this._disposed || !t || (this.storage.delRoot(t), t.removeSelfFromZr(this), this.refresh());
  }, r.prototype.configLayer = function(t, e) {
    this._disposed || (this.painter.configLayer && this.painter.configLayer(t, e), this.refresh());
  }, r.prototype.setBackgroundColor = function(t) {
    this._disposed || (this.painter.setBackgroundColor && this.painter.setBackgroundColor(t), this.refresh(), this._backgroundColor = t, this._darkMode = dw(t));
  }, r.prototype.getBackgroundColor = function() {
    return this._backgroundColor;
  }, r.prototype.setDarkMode = function(t) {
    this._darkMode = t;
  }, r.prototype.isDarkMode = function() {
    return this._darkMode;
  }, r.prototype.refreshImmediately = function(t) {
    this._disposed || (t || this.animation.update(!0), this._needsRefresh = !1, this.painter.refresh(), this._needsRefresh = !1);
  }, r.prototype.refresh = function() {
    this._disposed || (this._needsRefresh = !0, this.animation.start());
  }, r.prototype.flush = function() {
    this._disposed || this._flush(!1);
  }, r.prototype._flush = function(t) {
    var e, i = hn();
    this._needsRefresh && (e = !0, this.refreshImmediately(t)), this._needsRefreshHover && (e = !0, this.refreshHoverImmediately());
    var n = hn();
    e ? (this._stillFrameAccum = 0, this.trigger("rendered", {
      elapsedTime: n - i
    })) : this._sleepAfterStill > 0 && (this._stillFrameAccum++, this._stillFrameAccum > this._sleepAfterStill && this.animation.stop());
  }, r.prototype.setSleepAfterStill = function(t) {
    this._sleepAfterStill = t;
  }, r.prototype.wakeUp = function() {
    this._disposed || (this.animation.start(), this._stillFrameAccum = 0);
  }, r.prototype.refreshHover = function() {
    this._needsRefreshHover = !0;
  }, r.prototype.refreshHoverImmediately = function() {
    this._disposed || (this._needsRefreshHover = !1, this.painter.refreshHover && this.painter.getType() === "canvas" && this.painter.refreshHover());
  }, r.prototype.resize = function(t) {
    this._disposed || (t = t || {}, this.painter.resize(t.width, t.height), this.handler.resize());
  }, r.prototype.clearAnimation = function() {
    this._disposed || this.animation.clear();
  }, r.prototype.getWidth = function() {
    if (!this._disposed)
      return this.painter.getWidth();
  }, r.prototype.getHeight = function() {
    if (!this._disposed)
      return this.painter.getHeight();
  }, r.prototype.setCursorStyle = function(t) {
    this._disposed || this.handler.setCursorStyle(t);
  }, r.prototype.findHover = function(t, e) {
    if (!this._disposed)
      return this.handler.findHover(t, e);
  }, r.prototype.on = function(t, e, i) {
    return this._disposed || this.handler.on(t, e, i), this;
  }, r.prototype.off = function(t, e) {
    this._disposed || this.handler.off(t, e);
  }, r.prototype.trigger = function(t, e) {
    this._disposed || this.handler.trigger(t, e);
  }, r.prototype.clear = function() {
    if (!this._disposed) {
      for (var t = this.storage.getRoots(), e = 0; e < t.length; e++)
        t[e] instanceof bt && t[e].removeSelfFromZr(this);
      this.storage.delAllRoots(), this.painter.clear();
    }
  }, r.prototype.dispose = function() {
    this._disposed || (this.animation.stop(), this.clear(), this.storage.dispose(), this.painter.dispose(), this.handler.dispose(), this.animation = this.storage = this.painter = this.handler = null, this._disposed = !0, vw(this.id));
  }, r;
}();
function _d(r, t) {
  var e = new pw(Ry(), r, t);
  return r0[e.id] = e, e;
}
function gw(r, t) {
  gs[r] = t;
}
var bd = 1e-4, i0 = 20;
function mw(r) {
  return r.replace(/^\s+|\s+$/g, "");
}
function St(r, t, e, i) {
  var n = t[0], a = t[1], o = e[0], s = e[1], l = a - n, u = s - o;
  if (l === 0)
    return u === 0 ? o : (o + s) / 2;
  if (i)
    if (l > 0) {
      if (r <= n)
        return o;
      if (r >= a)
        return s;
    } else {
      if (r >= n)
        return o;
      if (r <= a)
        return s;
    }
  else {
    if (r === n)
      return o;
    if (r === a)
      return s;
  }
  return (r - n) / l * u + o;
}
function xt(r, t) {
  switch (r) {
    case "center":
    case "middle":
      r = "50%";
      break;
    case "left":
    case "top":
      r = "0%";
      break;
    case "right":
    case "bottom":
      r = "100%";
      break;
  }
  return H(r) ? mw(r).match(/%$/) ? parseFloat(r) / 100 * t : parseFloat(r) : r == null ? NaN : +r;
}
function Ct(r, t, e) {
  return t == null && (t = 10), t = Math.min(Math.max(0, t), i0), r = (+r).toFixed(t), e ? r : +r;
}
function mi(r) {
  return r.sort(function(t, e) {
    return t - e;
  }), r;
}
function Qe(r) {
  if (r = +r, isNaN(r))
    return 0;
  if (r > 1e-14) {
    for (var t = 1, e = 0; e < 15; e++, t *= 10)
      if (Math.round(r * t) / t === r)
        return e;
  }
  return yw(r);
}
function yw(r) {
  var t = r.toString().toLowerCase(), e = t.indexOf("e"), i = e > 0 ? +t.slice(e + 1) : 0, n = e > 0 ? e : t.length, a = t.indexOf("."), o = a < 0 ? 0 : n - 1 - a;
  return Math.max(0, o - i);
}
function n0(r, t) {
  var e = Math.log, i = Math.LN10, n = Math.floor(e(r[1] - r[0]) / i), a = Math.round(e(Math.abs(t[1] - t[0])) / i), o = Math.min(Math.max(-n + a, 0), 20);
  return isFinite(o) ? o : 20;
}
function _w(r, t) {
  var e = Math.max(Qe(r), Qe(t)), i = r + t;
  return e > i0 ? i : Ct(i, e);
}
function a0(r) {
  var t = Math.PI * 2;
  return (r % t + t) % t;
}
function Os(r) {
  return r > -bd && r < bd;
}
var bw = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d{1,2})(?::(\d{1,2})(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
function pr(r) {
  if (r instanceof Date)
    return r;
  if (H(r)) {
    var t = bw.exec(r);
    if (!t)
      return /* @__PURE__ */ new Date(NaN);
    if (t[8]) {
      var e = +t[4] || 0;
      return t[8].toUpperCase() !== "Z" && (e -= +t[8].slice(0, 3)), new Date(Date.UTC(+t[1], +(t[2] || 1) - 1, +t[3] || 1, e, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0));
    } else
      return new Date(+t[1], +(t[2] || 1) - 1, +t[3] || 1, +t[4] || 0, +(t[5] || 0), +t[6] || 0, t[7] ? +t[7].substring(0, 3) : 0);
  } else if (r == null)
    return /* @__PURE__ */ new Date(NaN);
  return new Date(Math.round(r));
}
function Sw(r) {
  return Math.pow(10, _c(r));
}
function _c(r) {
  if (r === 0)
    return 0;
  var t = Math.floor(Math.log(r) / Math.LN10);
  return r / Math.pow(10, t) >= 10 && t++, t;
}
function o0(r, t) {
  var e = _c(r), i = Math.pow(10, e), n = r / i, a;
  return n < 1.5 ? a = 1 : n < 2.5 ? a = 2 : n < 4 ? a = 3 : n < 7 ? a = 5 : a = 10, r = a * i, e >= -20 ? +r.toFixed(e < 0 ? -e : 0) : r;
}
function Sd(r) {
  r.sort(function(l, u) {
    return s(l, u, 0) ? -1 : 1;
  });
  for (var t = -1 / 0, e = 1, i = 0; i < r.length; ) {
    for (var n = r[i].interval, a = r[i].close, o = 0; o < 2; o++)
      n[o] <= t && (n[o] = t, a[o] = o ? 1 : 1 - e), t = n[o], e = a[o];
    n[0] === n[1] && a[0] * a[1] !== 1 ? r.splice(i, 1) : i++;
  }
  return r;
  function s(l, u, h) {
    return l.interval[h] < u.interval[h] || l.interval[h] === u.interval[h] && (l.close[h] - u.close[h] === (h ? -1 : 1) || !h && s(l, u, 1));
  }
}
function Ns(r) {
  var t = parseFloat(r);
  return t == r && (t !== 0 || !H(r) || r.indexOf("x") <= 0) ? t : NaN;
}
function xw(r) {
  return !isNaN(Ns(r));
}
function s0() {
  return Math.round(Math.random() * 9);
}
function l0(r, t) {
  return t === 0 ? r : l0(t, r % t);
}
function xd(r, t) {
  return r == null ? t : t == null ? r : r * t / l0(r, t);
}
function Qt(r) {
  throw new Error(r);
}
function wd(r, t, e) {
  return (t - r) * e + r;
}
var u0 = "series\0", ww = "\0_ec_\0";
function Ot(r) {
  return r instanceof Array ? r : r == null ? [] : [r];
}
function nf(r, t, e) {
  if (r) {
    r[t] = r[t] || {}, r.emphasis = r.emphasis || {}, r.emphasis[t] = r.emphasis[t] || {};
    for (var i = 0, n = e.length; i < n; i++) {
      var a = e[i];
      !r.emphasis[t].hasOwnProperty(a) && r[t].hasOwnProperty(a) && (r.emphasis[t][a] = r[t][a]);
    }
  }
}
var Md = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "rich", "tag", "color", "textBorderColor", "textBorderWidth", "width", "height", "lineHeight", "align", "verticalAlign", "baseline", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY", "backgroundColor", "borderColor", "borderWidth", "borderRadius", "padding"];
function no(r) {
  return U(r) && !z(r) && !(r instanceof Date) ? r.value : r;
}
function Mw(r) {
  return U(r) && !(r instanceof Array);
}
function Tw(r, t, e) {
  var i = e === "normalMerge", n = e === "replaceMerge", a = e === "replaceAll";
  r = r || [], t = (t || []).slice();
  var o = Q();
  D(t, function(l, u) {
    if (!U(l)) {
      t[u] = null;
      return;
    }
  });
  var s = Cw(r, o, e);
  return (i || n) && Aw(s, r, o, t), i && Dw(s, t), i || n ? Lw(s, t, n) : a && Iw(s, t), Pw(s), s;
}
function Cw(r, t, e) {
  var i = [];
  if (e === "replaceAll")
    return i;
  for (var n = 0; n < r.length; n++) {
    var a = r[n];
    a && a.id != null && t.set(a.id, n), i.push({
      existing: e === "replaceMerge" || Ha(a) ? null : a,
      newOption: null,
      keyInfo: null,
      brandNew: null
    });
  }
  return i;
}
function Aw(r, t, e, i) {
  D(i, function(n, a) {
    if (!(!n || n.id == null)) {
      var o = Ma(n.id), s = e.get(o);
      if (s != null) {
        var l = r[s];
        Je(!l.newOption, 'Duplicated option on id "' + o + '".'), l.newOption = n, l.existing = t[s], i[a] = null;
      }
    }
  });
}
function Dw(r, t) {
  D(t, function(e, i) {
    if (!(!e || e.name == null))
      for (var n = 0; n < r.length; n++) {
        var a = r[n].existing;
        if (!r[n].newOption && a && (a.id == null || e.id == null) && !Ha(e) && !Ha(a) && h0("name", a, e)) {
          r[n].newOption = e, t[i] = null;
          return;
        }
      }
  });
}
function Lw(r, t, e) {
  D(t, function(i) {
    if (i) {
      for (
        var n, a = 0;
        // Be `!resultItem` only when `nextIdx >= result.length`.
        (n = r[a]) && (n.newOption || Ha(n.existing) || // In mode "replaceMerge", here no not-mapped-non-internal-existing.
        n.existing && i.id != null && !h0("id", i, n.existing));
      )
        a++;
      n ? (n.newOption = i, n.brandNew = e) : r.push({
        newOption: i,
        brandNew: e,
        existing: null,
        keyInfo: null
      }), a++;
    }
  });
}
function Iw(r, t) {
  D(t, function(e) {
    r.push({
      newOption: e,
      brandNew: !0,
      existing: null,
      keyInfo: null
    });
  });
}
function Pw(r) {
  var t = Q();
  D(r, function(e) {
    var i = e.existing;
    i && t.set(i.id, e);
  }), D(r, function(e) {
    var i = e.newOption;
    Je(!i || i.id == null || !t.get(i.id) || t.get(i.id) === e, "id duplicates: " + (i && i.id)), i && i.id != null && t.set(i.id, e), !e.keyInfo && (e.keyInfo = {});
  }), D(r, function(e, i) {
    var n = e.existing, a = e.newOption, o = e.keyInfo;
    if (U(a)) {
      if (o.name = a.name != null ? Ma(a.name) : n ? n.name : u0 + i, n)
        o.id = Ma(n.id);
      else if (a.id != null)
        o.id = Ma(a.id);
      else {
        var s = 0;
        do
          o.id = "\0" + o.name + "\0" + s++;
        while (t.get(o.id));
      }
      t.set(o.id, e);
    }
  });
}
function h0(r, t, e) {
  var i = Ne(t[r], null), n = Ne(e[r], null);
  return i != null && n != null && i === n;
}
function Ma(r) {
  return Ne(r, "");
}
function Ne(r, t) {
  return r == null ? t : H(r) ? r : mt(r) || Fh(r) ? r + "" : t;
}
function bc(r) {
  var t = r.name;
  return !!(t && t.indexOf(u0));
}
function Ha(r) {
  return r && r.id != null && Ma(r.id).indexOf(ww) === 0;
}
function Rw(r, t, e) {
  D(r, function(i) {
    var n = i.newOption;
    U(n) && (i.keyInfo.mainType = t, i.keyInfo.subType = kw(t, n, i.existing, e));
  });
}
function kw(r, t, e, i) {
  var n = t.type ? t.type : e ? e.subType : i.determineSubType(r, t);
  return n;
}
function Ew(r, t) {
  var e = {}, i = {};
  return n(r || [], e), n(t || [], i, e), [a(e), a(i)];
  function n(o, s, l) {
    for (var u = 0, h = o.length; u < h; u++) {
      var f = Ne(o[u].seriesId, null);
      if (f == null)
        return;
      for (var v = Ot(o[u].dataIndex), c = l && l[f], d = 0, p = v.length; d < p; d++) {
        var g = v[d];
        c && c[g] ? c[g] = null : (s[f] || (s[f] = {}))[g] = 1;
      }
    }
  }
  function a(o, s) {
    var l = [];
    for (var u in o)
      if (o.hasOwnProperty(u) && o[u] != null)
        if (s)
          l.push(+u);
        else {
          var h = a(o[u], !0);
          h.length && l.push({
            seriesId: u,
            dataIndex: h
          });
        }
    return l;
  }
}
function Ri(r, t) {
  if (t.dataIndexInside != null)
    return t.dataIndexInside;
  if (t.dataIndex != null)
    return z(t.dataIndex) ? $(t.dataIndex, function(e) {
      return r.indexOfRawIndex(e);
    }) : r.indexOfRawIndex(t.dataIndex);
  if (t.name != null)
    return z(t.name) ? $(t.name, function(e) {
      return r.indexOfName(e);
    }) : r.indexOfName(t.name);
}
function yt() {
  var r = "__ec_inner_" + Ow++;
  return function(t) {
    return t[r] || (t[r] = {});
  };
}
var Ow = s0();
function yu(r, t, e) {
  var i = Sc(t, e), n = i.mainTypeSpecified, a = i.queryOptionMap, o = i.others, s = o, l = e ? e.defaultMainType : null;
  return !n && l && a.set(l, {}), a.each(function(u, h) {
    var f = ao(r, h, u, {
      useDefault: l === h,
      enableAll: e && e.enableAll != null ? e.enableAll : !0,
      enableNone: e && e.enableNone != null ? e.enableNone : !0
    });
    s[h + "Models"] = f.models, s[h + "Model"] = f.models[0];
  }), s;
}
function Sc(r, t) {
  var e;
  if (H(r)) {
    var i = {};
    i[r + "Index"] = 0, e = i;
  } else
    e = r;
  var n = Q(), a = {}, o = !1;
  return D(e, function(s, l) {
    if (l === "dataIndex" || l === "dataIndexInside") {
      a[l] = s;
      return;
    }
    var u = l.match(/^(\w+)(Index|Id|Name)$/) || [], h = u[1], f = (u[2] || "").toLowerCase();
    if (!(!h || !f || t && t.includeMainTypes && ot(t.includeMainTypes, h) < 0)) {
      o = o || !!h;
      var v = n.get(h) || n.set(h, {});
      v[f] = s;
    }
  }), {
    mainTypeSpecified: o,
    queryOptionMap: n,
    others: a
  };
}
var te = {
  useDefault: !0,
  enableAll: !1,
  enableNone: !1
}, Nw = {
  useDefault: !1,
  enableAll: !0,
  enableNone: !0
};
function ao(r, t, e, i) {
  i = i || te;
  var n = e.index, a = e.id, o = e.name, s = {
    models: null,
    specified: n != null || a != null || o != null
  };
  if (!s.specified) {
    var l = void 0;
    return s.models = i.useDefault && (l = r.getComponent(t)) ? [l] : [], s;
  }
  return n === "none" || n === !1 ? (Je(i.enableNone, '`"none"` or `false` is not a valid value on index option.'), s.models = [], s) : (n === "all" && (Je(i.enableAll, '`"all"` is not a valid value on index option.'), n = a = o = null), s.models = r.queryComponents({
    mainType: t,
    index: n,
    id: a,
    name: o
  }), s);
}
function f0(r, t, e) {
  r.setAttribute ? r.setAttribute(t, e) : r[t] = e;
}
function Bw(r, t) {
  return r.getAttribute ? r.getAttribute(t) : r[t];
}
function zw(r) {
  return r === "auto" ? K.domSupported ? "html" : "richText" : r || "html";
}
function c0(r, t, e, i, n) {
  var a = t == null || t === "auto";
  if (i == null)
    return i;
  if (mt(i)) {
    var o = wd(e || 0, i, n);
    return Ct(o, a ? Math.max(Qe(e || 0), Qe(i)) : t);
  } else {
    if (H(i))
      return n < 1 ? e : i;
    for (var s = [], l = e, u = i, h = Math.max(l ? l.length : 0, u.length), f = 0; f < h; ++f) {
      var v = r.getDimensionInfo(f);
      if (v && v.type === "ordinal")
        s[f] = (n < 1 && l ? l : u)[f];
      else {
        var c = l && l[f] ? l[f] : 0, d = u[f], o = wd(c, d, n);
        s[f] = Ct(o, a ? Math.max(Qe(c), Qe(d)) : t);
      }
    }
    return s;
  }
}
var Fw = ".", Kr = "___EC__COMPONENT__CONTAINER___", v0 = "___EC__EXTENDED_CLASS___";
function je(r) {
  var t = {
    main: "",
    sub: ""
  };
  if (r) {
    var e = r.split(Fw);
    t.main = e[0] || "", t.sub = e[1] || "";
  }
  return t;
}
function Vw(r) {
  Je(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(r), 'componentType "' + r + '" illegal');
}
function Hw(r) {
  return !!(r && r[v0]);
}
function xc(r, t) {
  r.$constructor = r, r.extend = function(e) {
    var i = this, n;
    return $w(i) ? n = /** @class */
    function(a) {
      O(o, a);
      function o() {
        return a.apply(this, arguments) || this;
      }
      return o;
    }(i) : (n = function() {
      (e.$constructor || i).apply(this, arguments);
    }, KS(n, this)), B(n.prototype, e), n[v0] = !0, n.extend = this.extend, n.superCall = Uw, n.superApply = Yw, n.superClass = i, n;
  };
}
function $w(r) {
  return X(r) && /^class\s/.test(Function.prototype.toString.call(r));
}
function d0(r, t) {
  r.extend = t.extend;
}
var Gw = Math.round(Math.random() * 10);
function Ww(r) {
  var t = ["__\0is_clz", Gw++].join("_");
  r.prototype[t] = !0, r.isInstance = function(e) {
    return !!(e && e[t]);
  };
}
function Uw(r, t) {
  for (var e = [], i = 2; i < arguments.length; i++)
    e[i - 2] = arguments[i];
  return this.superClass.prototype[t].apply(r, e);
}
function Yw(r, t, e) {
  return this.superClass.prototype[t].apply(r, e);
}
function vl(r) {
  var t = {};
  r.registerClass = function(i) {
    var n = i.type || i.prototype.type;
    if (n) {
      Vw(n), i.prototype.type = n;
      var a = je(n);
      if (!a.sub)
        t[a.main] = i;
      else if (a.sub !== Kr) {
        var o = e(a);
        o[a.sub] = i;
      }
    }
    return i;
  }, r.getClass = function(i, n, a) {
    var o = t[i];
    if (o && o[Kr] && (o = n ? o[n] : null), a && !o)
      throw new Error(n ? "Component " + i + "." + (n || "") + " is used but not imported." : i + ".type should be specified.");
    return o;
  }, r.getClassesByMainType = function(i) {
    var n = je(i), a = [], o = t[n.main];
    return o && o[Kr] ? D(o, function(s, l) {
      l !== Kr && a.push(s);
    }) : a.push(o), a;
  }, r.hasClass = function(i) {
    var n = je(i);
    return !!t[n.main];
  }, r.getAllClassMainTypes = function() {
    var i = [];
    return D(t, function(n, a) {
      i.push(a);
    }), i;
  }, r.hasSubTypes = function(i) {
    var n = je(i), a = t[n.main];
    return a && a[Kr];
  };
  function e(i) {
    var n = t[i.main];
    return (!n || !n[Kr]) && (n = t[i.main] = {}, n[Kr] = !0), n;
  }
}
function $a(r, t) {
  for (var e = 0; e < r.length; e++)
    r[e][1] || (r[e][1] = r[e][0]);
  return t = t || !1, function(i, n, a) {
    for (var o = {}, s = 0; s < r.length; s++) {
      var l = r[s][1];
      if (!(n && ot(n, l) >= 0 || a && ot(a, l) < 0)) {
        var u = i.getShallow(l, t);
        u != null && (o[r[s][0]] = u);
      }
    }
    return o;
  };
}
var Xw = [
  ["fill", "color"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["opacity"],
  ["shadowColor"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], Zw = $a(Xw), qw = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getAreaStyle = function(t, e) {
      return Zw(this, t, e);
    }, r;
  }()
), af = new io(50);
function Kw(r) {
  if (typeof r == "string") {
    var t = af.get(r);
    return t && t.image;
  } else
    return r;
}
function p0(r, t, e, i, n) {
  if (r)
    if (typeof r == "string") {
      if (t && t.__zrImageSrc === r || !e)
        return t;
      var a = af.get(r), o = { hostEl: e, cb: i, cbPayload: n };
      return a ? (t = a.image, !dl(t) && a.pending.push(o)) : (t = In.loadImage(r, Td, Td), t.__zrImageSrc = r, af.put(r, t.__cachedImgObj = {
        image: t,
        pending: [o]
      })), t;
    } else
      return r;
  else return t;
}
function Td() {
  var r = this.__cachedImgObj;
  this.onload = this.onerror = this.__cachedImgObj = null;
  for (var t = 0; t < r.pending.length; t++) {
    var e = r.pending[t], i = e.cb;
    i && i(this, e.cbPayload), e.hostEl.dirty();
  }
  r.pending.length = 0;
}
function dl(r) {
  return r && r.width && r.height;
}
var _u = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
function Qw(r, t, e, i, n, a) {
  if (!e) {
    r.text = "", r.isTruncated = !1;
    return;
  }
  var o = (t + "").split(`
`);
  a = g0(e, i, n, a);
  for (var s = !1, l = {}, u = 0, h = o.length; u < h; u++)
    m0(l, o[u], a), o[u] = l.textLine, s = s || l.isTruncated;
  r.text = o.join(`
`), r.isTruncated = s;
}
function g0(r, t, e, i) {
  i = i || {};
  var n = B({}, i);
  n.font = t, e = j(e, "..."), n.maxIterations = j(i.maxIterations, 2);
  var a = n.minChar = j(i.minChar, 0);
  n.cnCharWidth = le("国", t);
  var o = n.ascCharWidth = le("a", t);
  n.placeholder = j(i.placeholder, "");
  for (var s = r = Math.max(0, r - 1), l = 0; l < a && s >= o; l++)
    s -= o;
  var u = le(e, t);
  return u > s && (e = "", u = 0), s = r - u, n.ellipsis = e, n.ellipsisWidth = u, n.contentWidth = s, n.containerWidth = r, n;
}
function m0(r, t, e) {
  var i = e.containerWidth, n = e.font, a = e.contentWidth;
  if (!i) {
    r.textLine = "", r.isTruncated = !1;
    return;
  }
  var o = le(t, n);
  if (o <= i) {
    r.textLine = t, r.isTruncated = !1;
    return;
  }
  for (var s = 0; ; s++) {
    if (o <= a || s >= e.maxIterations) {
      t += e.ellipsis;
      break;
    }
    var l = s === 0 ? jw(t, a, e.ascCharWidth, e.cnCharWidth) : o > 0 ? Math.floor(t.length * a / o) : 0;
    t = t.substr(0, l), o = le(t, n);
  }
  t === "" && (t = e.placeholder), r.textLine = t, r.isTruncated = !0;
}
function jw(r, t, e, i) {
  for (var n = 0, a = 0, o = r.length; a < o && n < t; a++) {
    var s = r.charCodeAt(a);
    n += 0 <= s && s <= 127 ? e : i;
  }
  return a;
}
function Jw(r, t) {
  r != null && (r += "");
  var e = t.overflow, i = t.padding, n = t.font, a = e === "truncate", o = yc(n), s = j(t.lineHeight, o), l = !!t.backgroundColor, u = t.lineOverflow === "truncate", h = !1, f = t.width, v;
  f != null && (e === "break" || e === "breakAll") ? v = r ? y0(r, t.font, f, e === "breakAll", 0).lines : [] : v = r ? r.split(`
`) : [];
  var c = v.length * s, d = j(t.height, c);
  if (c > d && u) {
    var p = Math.floor(d / s);
    h = h || v.length > p, v = v.slice(0, p);
  }
  if (r && a && f != null)
    for (var g = g0(f, n, t.ellipsis, {
      minChar: t.truncateMinChar,
      placeholder: t.placeholder
    }), m = {}, y = 0; y < v.length; y++)
      m0(m, v[y], g), v[y] = m.textLine, h = h || m.isTruncated;
  for (var _ = d, b = 0, y = 0; y < v.length; y++)
    b = Math.max(le(v[y], n), b);
  f == null && (f = b);
  var x = b;
  return i && (_ += i[0] + i[2], x += i[1] + i[3], f += i[1] + i[3]), l && (x = f), {
    lines: v,
    height: d,
    outerWidth: x,
    outerHeight: _,
    lineHeight: s,
    calculatedLineHeight: o,
    contentWidth: b,
    contentHeight: c,
    width: f,
    isTruncated: h
  };
}
var tM = /* @__PURE__ */ function() {
  function r() {
  }
  return r;
}(), Cd = /* @__PURE__ */ function() {
  function r(t) {
    this.tokens = [], t && (this.tokens = t);
  }
  return r;
}(), eM = /* @__PURE__ */ function() {
  function r() {
    this.width = 0, this.height = 0, this.contentWidth = 0, this.contentHeight = 0, this.outerWidth = 0, this.outerHeight = 0, this.lines = [], this.isTruncated = !1;
  }
  return r;
}();
function rM(r, t) {
  var e = new eM();
  if (r != null && (r += ""), !r)
    return e;
  for (var i = t.width, n = t.height, a = t.overflow, o = (a === "break" || a === "breakAll") && i != null ? { width: i, accumWidth: 0, breakAll: a === "breakAll" } : null, s = _u.lastIndex = 0, l; (l = _u.exec(r)) != null; ) {
    var u = l.index;
    u > s && bu(e, r.substring(s, u), t, o), bu(e, l[2], t, o, l[1]), s = _u.lastIndex;
  }
  s < r.length && bu(e, r.substring(s, r.length), t, o);
  var h = [], f = 0, v = 0, c = t.padding, d = a === "truncate", p = t.lineOverflow === "truncate", g = {};
  function m(Y, V, J) {
    Y.width = V, Y.lineHeight = J, f += J, v = Math.max(v, V);
  }
  t: for (var y = 0; y < e.lines.length; y++) {
    for (var _ = e.lines[y], b = 0, x = 0, S = 0; S < _.tokens.length; S++) {
      var w = _.tokens[S], T = w.styleName && t.rich[w.styleName] || {}, A = w.textPadding = T.padding, L = A ? A[1] + A[3] : 0, M = w.font = T.font || t.font;
      w.contentHeight = yc(M);
      var C = j(T.height, w.contentHeight);
      if (w.innerHeight = C, A && (C += A[0] + A[2]), w.height = C, w.lineHeight = hs(T.lineHeight, t.lineHeight, C), w.align = T && T.align || t.align, w.verticalAlign = T && T.verticalAlign || "middle", p && n != null && f + w.lineHeight > n) {
        var I = e.lines.length;
        S > 0 ? (_.tokens = _.tokens.slice(0, S), m(_, x, b), e.lines = e.lines.slice(0, y + 1)) : e.lines = e.lines.slice(0, y), e.isTruncated = e.isTruncated || e.lines.length < I;
        break t;
      }
      var P = T.width, R = P == null || P === "auto";
      if (typeof P == "string" && P.charAt(P.length - 1) === "%")
        w.percentWidth = P, h.push(w), w.contentWidth = le(w.text, M);
      else {
        if (R) {
          var k = T.backgroundColor, F = k && k.image;
          F && (F = Kw(F), dl(F) && (w.width = Math.max(w.width, F.width * C / F.height)));
        }
        var N = d && i != null ? i - x : null;
        N != null && N < w.width ? !R || N < L ? (w.text = "", w.width = w.contentWidth = 0) : (Qw(g, w.text, N - L, M, t.ellipsis, { minChar: t.truncateMinChar }), w.text = g.text, e.isTruncated = e.isTruncated || g.isTruncated, w.width = w.contentWidth = le(w.text, M)) : w.contentWidth = le(w.text, M);
      }
      w.width += L, x += w.width, T && (b = Math.max(b, w.lineHeight));
    }
    m(_, x, b);
  }
  e.outerWidth = e.width = j(i, v), e.outerHeight = e.height = j(n, f), e.contentHeight = f, e.contentWidth = v, c && (e.outerWidth += c[1] + c[3], e.outerHeight += c[0] + c[2]);
  for (var y = 0; y < h.length; y++) {
    var w = h[y], E = w.percentWidth;
    w.width = parseInt(E, 10) / 100 * e.width;
  }
  return e;
}
function bu(r, t, e, i, n) {
  var a = t === "", o = n && e.rich[n] || {}, s = r.lines, l = o.font || e.font, u = !1, h, f;
  if (i) {
    var v = o.padding, c = v ? v[1] + v[3] : 0;
    if (o.width != null && o.width !== "auto") {
      var d = tr(o.width, i.width) + c;
      s.length > 0 && d + i.accumWidth > i.width && (h = t.split(`
`), u = !0), i.accumWidth = d;
    } else {
      var p = y0(t, l, i.width, i.breakAll, i.accumWidth);
      i.accumWidth = p.accumWidth + c, f = p.linesWidths, h = p.lines;
    }
  } else
    h = t.split(`
`);
  for (var g = 0; g < h.length; g++) {
    var m = h[g], y = new tM();
    if (y.styleName = n, y.text = m, y.isLineHolder = !m && !a, typeof o.width == "number" ? y.width = o.width : y.width = f ? f[g] : le(m, l), !g && !u) {
      var _ = (s[s.length - 1] || (s[0] = new Cd())).tokens, b = _.length;
      b === 1 && _[0].isLineHolder ? _[0] = y : (m || !b || a) && _.push(y);
    } else
      s.push(new Cd([y]));
  }
}
function iM(r) {
  var t = r.charCodeAt(0);
  return t >= 32 && t <= 591 || t >= 880 && t <= 4351 || t >= 4608 && t <= 5119 || t >= 7680 && t <= 8303;
}
var nM = Pn(",&?/;] ".split(""), function(r, t) {
  return r[t] = !0, r;
}, {});
function aM(r) {
  return iM(r) ? !!nM[r] : !0;
}
function y0(r, t, e, i, n) {
  for (var a = [], o = [], s = "", l = "", u = 0, h = 0, f = 0; f < r.length; f++) {
    var v = r.charAt(f);
    if (v === `
`) {
      l && (s += l, h += u), a.push(s), o.push(h), s = "", l = "", u = 0, h = 0;
      continue;
    }
    var c = le(v, t), d = i ? !1 : !aM(v);
    if (a.length ? h + c > e : n + h + c > e) {
      h ? (s || l) && (d ? (s || (s = l, l = "", u = 0, h = u), a.push(s), o.push(h - u), l += v, u += c, s = "", h = u) : (l && (s += l, l = "", u = 0), a.push(s), o.push(h), s = v, h = c)) : d ? (a.push(l), o.push(u), l = v, u = c) : (a.push(v), o.push(c));
      continue;
    }
    h += c, d ? (l += v, u += c) : (l && (s += l, l = "", u = 0), s += v);
  }
  return !a.length && !s && (s = r, l = "", u = 0), l && (s += l), s && (a.push(s), o.push(h)), a.length === 1 && (h += n), {
    accumWidth: h,
    lines: a,
    linesWidths: o
  };
}
var of = "__zr_style_" + Math.round(Math.random() * 10), Ti = {
  shadowBlur: 0,
  shadowOffsetX: 0,
  shadowOffsetY: 0,
  shadowColor: "#000",
  opacity: 1,
  blend: "source-over"
}, pl = {
  style: {
    shadowBlur: !0,
    shadowOffsetX: !0,
    shadowOffsetY: !0,
    shadowColor: !0,
    opacity: !0
  }
};
Ti[of] = !0;
var Ad = ["z", "z2", "invisible"], oM = ["invisible"], oo = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype._init = function(e) {
    for (var i = gt(e), n = 0; n < i.length; n++) {
      var a = i[n];
      a === "style" ? this.useStyle(e[a]) : r.prototype.attrKV.call(this, a, e[a]);
    }
    this.style || this.useStyle({});
  }, t.prototype.beforeBrush = function() {
  }, t.prototype.afterBrush = function() {
  }, t.prototype.innerBeforeBrush = function() {
  }, t.prototype.innerAfterBrush = function() {
  }, t.prototype.shouldBePainted = function(e, i, n, a) {
    var o = this.transform;
    if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && sM(this, e, i) || o && !o[0] && !o[3])
      return !1;
    if (n && this.__clipPaths) {
      for (var s = 0; s < this.__clipPaths.length; ++s)
        if (this.__clipPaths[s].isZeroArea())
          return !1;
    }
    if (a && this.parent)
      for (var l = this.parent; l; ) {
        if (l.ignore)
          return !1;
        l = l.parent;
      }
    return !0;
  }, t.prototype.contain = function(e, i) {
    return this.rectContain(e, i);
  }, t.prototype.traverse = function(e, i) {
    e.call(i, this);
  }, t.prototype.rectContain = function(e, i) {
    var n = this.transformCoordToLocal(e, i), a = this.getBoundingRect();
    return a.contain(n[0], n[1]);
  }, t.prototype.getPaintRect = function() {
    var e = this._paintRect;
    if (!this._paintRect || this.__dirty) {
      var i = this.transform, n = this.getBoundingRect(), a = this.style, o = a.shadowBlur || 0, s = a.shadowOffsetX || 0, l = a.shadowOffsetY || 0;
      e = this._paintRect || (this._paintRect = new lt(0, 0, 0, 0)), i ? lt.applyTransform(e, n, i) : e.copy(n), (o || s || l) && (e.width += o * 2 + Math.abs(s), e.height += o * 2 + Math.abs(l), e.x = Math.min(e.x, e.x + s - o), e.y = Math.min(e.y, e.y + l - o));
      var u = this.dirtyRectTolerance;
      e.isZero() || (e.x = Math.floor(e.x - u), e.y = Math.floor(e.y - u), e.width = Math.ceil(e.width + 1 + u * 2), e.height = Math.ceil(e.height + 1 + u * 2));
    }
    return e;
  }, t.prototype.setPrevPaintRect = function(e) {
    e ? (this._prevPaintRect = this._prevPaintRect || new lt(0, 0, 0, 0), this._prevPaintRect.copy(e)) : this._prevPaintRect = null;
  }, t.prototype.getPrevPaintRect = function() {
    return this._prevPaintRect;
  }, t.prototype.animateStyle = function(e) {
    return this.animate("style", e);
  }, t.prototype.updateDuringAnimation = function(e) {
    e === "style" ? this.dirtyStyle() : this.markRedraw();
  }, t.prototype.attrKV = function(e, i) {
    e !== "style" ? r.prototype.attrKV.call(this, e, i) : this.style ? this.setStyle(i) : this.useStyle(i);
  }, t.prototype.setStyle = function(e, i) {
    return typeof e == "string" ? this.style[e] = i : B(this.style, e), this.dirtyStyle(), this;
  }, t.prototype.dirtyStyle = function(e) {
    e || this.markRedraw(), this.__dirty |= va, this._rect && (this._rect = null);
  }, t.prototype.dirty = function() {
    this.dirtyStyle();
  }, t.prototype.styleChanged = function() {
    return !!(this.__dirty & va);
  }, t.prototype.styleUpdated = function() {
    this.__dirty &= ~va;
  }, t.prototype.createStyle = function(e) {
    return ul(Ti, e);
  }, t.prototype.useStyle = function(e) {
    e[of] || (e = this.createStyle(e)), this.__inHover ? this.__hoverStyle = e : this.style = e, this.dirtyStyle();
  }, t.prototype.isStyleObject = function(e) {
    return e[of];
  }, t.prototype._innerSaveToNormal = function(e) {
    r.prototype._innerSaveToNormal.call(this, e);
    var i = this._normalState;
    e.style && !i.style && (i.style = this._mergeStyle(this.createStyle(), this.style)), this._savePrimaryToNormal(e, i, Ad);
  }, t.prototype._applyStateObj = function(e, i, n, a, o, s) {
    r.prototype._applyStateObj.call(this, e, i, n, a, o, s);
    var l = !(i && a), u;
    if (i && i.style ? o ? a ? u = i.style : (u = this._mergeStyle(this.createStyle(), n.style), this._mergeStyle(u, i.style)) : (u = this._mergeStyle(this.createStyle(), a ? this.style : n.style), this._mergeStyle(u, i.style)) : l && (u = n.style), u)
      if (o) {
        var h = this.style;
        if (this.style = this.createStyle(l ? {} : h), l)
          for (var f = gt(h), v = 0; v < f.length; v++) {
            var c = f[v];
            c in u && (u[c] = u[c], this.style[c] = h[c]);
          }
        for (var d = gt(u), v = 0; v < d.length; v++) {
          var c = d[v];
          this.style[c] = this.style[c];
        }
        this._transitionState(e, {
          style: u
        }, s, this.getAnimationStyleProps());
      } else
        this.useStyle(u);
    for (var p = this.__inHover ? oM : Ad, v = 0; v < p.length; v++) {
      var c = p[v];
      i && i[c] != null ? this[c] = i[c] : l && n[c] != null && (this[c] = n[c]);
    }
  }, t.prototype._mergeStates = function(e) {
    for (var i = r.prototype._mergeStates.call(this, e), n, a = 0; a < e.length; a++) {
      var o = e[a];
      o.style && (n = n || {}, this._mergeStyle(n, o.style));
    }
    return n && (i.style = n), i;
  }, t.prototype._mergeStyle = function(e, i) {
    return B(e, i), e;
  }, t.prototype.getAnimationStyleProps = function() {
    return pl;
  }, t.initDefaultProps = function() {
    var e = t.prototype;
    e.type = "displayable", e.invisible = !1, e.z = 0, e.z2 = 0, e.zlevel = 0, e.culling = !1, e.cursor = "pointer", e.rectHover = !1, e.incremental = !1, e._rect = null, e.dirtyRectTolerance = 0, e.__dirty = se | va;
  }(), t;
}(cl), Su = new lt(0, 0, 0, 0), xu = new lt(0, 0, 0, 0);
function sM(r, t, e) {
  return Su.copy(r.getBoundingRect()), r.transform && Su.applyTransform(r.transform), xu.width = t, xu.height = e, !Su.intersect(xu);
}
var be = Math.min, Se = Math.max, wu = Math.sin, Mu = Math.cos, Qr = Math.PI * 2, Co = Rn(), Ao = Rn(), Do = Rn();
function Dd(r, t, e, i, n, a) {
  n[0] = be(r, e), n[1] = be(t, i), a[0] = Se(r, e), a[1] = Se(t, i);
}
var Ld = [], Id = [];
function lM(r, t, e, i, n, a, o, s, l, u) {
  var h = Uy, f = Dt, v = h(r, e, n, o, Ld);
  l[0] = 1 / 0, l[1] = 1 / 0, u[0] = -1 / 0, u[1] = -1 / 0;
  for (var c = 0; c < v; c++) {
    var d = f(r, e, n, o, Ld[c]);
    l[0] = be(d, l[0]), u[0] = Se(d, u[0]);
  }
  v = h(t, i, a, s, Id);
  for (var c = 0; c < v; c++) {
    var p = f(t, i, a, s, Id[c]);
    l[1] = be(p, l[1]), u[1] = Se(p, u[1]);
  }
  l[0] = be(r, l[0]), u[0] = Se(r, u[0]), l[0] = be(o, l[0]), u[0] = Se(o, u[0]), l[1] = be(t, l[1]), u[1] = Se(t, u[1]), l[1] = be(s, l[1]), u[1] = Se(s, u[1]);
}
function uM(r, t, e, i, n, a, o, s) {
  var l = Xy, u = Vt, h = Se(be(l(r, e, n), 1), 0), f = Se(be(l(t, i, a), 1), 0), v = u(r, e, n, h), c = u(t, i, a, f);
  o[0] = be(r, n, v), o[1] = be(t, a, c), s[0] = Se(r, n, v), s[1] = Se(t, a, c);
}
function hM(r, t, e, i, n, a, o, s, l) {
  var u = ln, h = un, f = Math.abs(n - a);
  if (f % Qr < 1e-4 && f > 1e-4) {
    s[0] = r - e, s[1] = t - i, l[0] = r + e, l[1] = t + i;
    return;
  }
  if (Co[0] = Mu(n) * e + r, Co[1] = wu(n) * i + t, Ao[0] = Mu(a) * e + r, Ao[1] = wu(a) * i + t, u(s, Co, Ao), h(l, Co, Ao), n = n % Qr, n < 0 && (n = n + Qr), a = a % Qr, a < 0 && (a = a + Qr), n > a && !o ? a += Qr : n < a && o && (n += Qr), o) {
    var v = a;
    a = n, n = v;
  }
  for (var c = 0; c < a; c += Math.PI / 2)
    c > n && (Do[0] = Mu(c) * e + r, Do[1] = wu(c) * i + t, u(s, Do, s), h(l, Do, l));
}
var ct = {
  M: 1,
  L: 2,
  C: 3,
  Q: 4,
  A: 5,
  Z: 6,
  R: 7
}, jr = [], Jr = [], We = [], Sr = [], Ue = [], Ye = [], Tu = Math.min, Cu = Math.max, ti = Math.cos, ei = Math.sin, nr = Math.abs, sf = Math.PI, Ir = sf * 2, Au = typeof Float32Array < "u", Yn = [];
function Du(r) {
  var t = Math.round(r / sf * 1e8) / 1e8;
  return t % 2 * sf;
}
function fM(r, t) {
  var e = Du(r[0]);
  e < 0 && (e += Ir);
  var i = e - r[0], n = r[1];
  n += i, !t && n - e >= Ir ? n = e + Ir : t && e - n >= Ir ? n = e - Ir : !t && e > n ? n = e + (Ir - Du(e - n)) : t && e < n && (n = e - (Ir - Du(n - e))), r[0] = e, r[1] = n;
}
var $r = function() {
  function r(t) {
    this.dpr = 1, this._xi = 0, this._yi = 0, this._x0 = 0, this._y0 = 0, this._len = 0, t && (this._saveData = !1), this._saveData && (this.data = []);
  }
  return r.prototype.increaseVersion = function() {
    this._version++;
  }, r.prototype.getVersion = function() {
    return this._version;
  }, r.prototype.setScale = function(t, e, i) {
    i = i || 0, i > 0 && (this._ux = nr(i / ks / t) || 0, this._uy = nr(i / ks / e) || 0);
  }, r.prototype.setDPR = function(t) {
    this.dpr = t;
  }, r.prototype.setContext = function(t) {
    this._ctx = t;
  }, r.prototype.getContext = function() {
    return this._ctx;
  }, r.prototype.beginPath = function() {
    return this._ctx && this._ctx.beginPath(), this.reset(), this;
  }, r.prototype.reset = function() {
    this._saveData && (this._len = 0), this._pathSegLen && (this._pathSegLen = null, this._pathLen = 0), this._version++;
  }, r.prototype.moveTo = function(t, e) {
    return this._drawPendingPt(), this.addData(ct.M, t, e), this._ctx && this._ctx.moveTo(t, e), this._x0 = t, this._y0 = e, this._xi = t, this._yi = e, this;
  }, r.prototype.lineTo = function(t, e) {
    var i = nr(t - this._xi), n = nr(e - this._yi), a = i > this._ux || n > this._uy;
    if (this.addData(ct.L, t, e), this._ctx && a && this._ctx.lineTo(t, e), a)
      this._xi = t, this._yi = e, this._pendingPtDist = 0;
    else {
      var o = i * i + n * n;
      o > this._pendingPtDist && (this._pendingPtX = t, this._pendingPtY = e, this._pendingPtDist = o);
    }
    return this;
  }, r.prototype.bezierCurveTo = function(t, e, i, n, a, o) {
    return this._drawPendingPt(), this.addData(ct.C, t, e, i, n, a, o), this._ctx && this._ctx.bezierCurveTo(t, e, i, n, a, o), this._xi = a, this._yi = o, this;
  }, r.prototype.quadraticCurveTo = function(t, e, i, n) {
    return this._drawPendingPt(), this.addData(ct.Q, t, e, i, n), this._ctx && this._ctx.quadraticCurveTo(t, e, i, n), this._xi = i, this._yi = n, this;
  }, r.prototype.arc = function(t, e, i, n, a, o) {
    this._drawPendingPt(), Yn[0] = n, Yn[1] = a, fM(Yn, o), n = Yn[0], a = Yn[1];
    var s = a - n;
    return this.addData(ct.A, t, e, i, i, n, s, 0, o ? 0 : 1), this._ctx && this._ctx.arc(t, e, i, n, a, o), this._xi = ti(a) * i + t, this._yi = ei(a) * i + e, this;
  }, r.prototype.arcTo = function(t, e, i, n, a) {
    return this._drawPendingPt(), this._ctx && this._ctx.arcTo(t, e, i, n, a), this;
  }, r.prototype.rect = function(t, e, i, n) {
    return this._drawPendingPt(), this._ctx && this._ctx.rect(t, e, i, n), this.addData(ct.R, t, e, i, n), this;
  }, r.prototype.closePath = function() {
    this._drawPendingPt(), this.addData(ct.Z);
    var t = this._ctx, e = this._x0, i = this._y0;
    return t && t.closePath(), this._xi = e, this._yi = i, this;
  }, r.prototype.fill = function(t) {
    t && t.fill(), this.toStatic();
  }, r.prototype.stroke = function(t) {
    t && t.stroke(), this.toStatic();
  }, r.prototype.len = function() {
    return this._len;
  }, r.prototype.setData = function(t) {
    var e = t.length;
    !(this.data && this.data.length === e) && Au && (this.data = new Float32Array(e));
    for (var i = 0; i < e; i++)
      this.data[i] = t[i];
    this._len = e;
  }, r.prototype.appendPath = function(t) {
    t instanceof Array || (t = [t]);
    for (var e = t.length, i = 0, n = this._len, a = 0; a < e; a++)
      i += t[a].len();
    Au && this.data instanceof Float32Array && (this.data = new Float32Array(n + i));
    for (var a = 0; a < e; a++)
      for (var o = t[a].data, s = 0; s < o.length; s++)
        this.data[n++] = o[s];
    this._len = n;
  }, r.prototype.addData = function(t, e, i, n, a, o, s, l, u) {
    if (this._saveData) {
      var h = this.data;
      this._len + arguments.length > h.length && (this._expandData(), h = this.data);
      for (var f = 0; f < arguments.length; f++)
        h[this._len++] = arguments[f];
    }
  }, r.prototype._drawPendingPt = function() {
    this._pendingPtDist > 0 && (this._ctx && this._ctx.lineTo(this._pendingPtX, this._pendingPtY), this._pendingPtDist = 0);
  }, r.prototype._expandData = function() {
    if (!(this.data instanceof Array)) {
      for (var t = [], e = 0; e < this._len; e++)
        t[e] = this.data[e];
      this.data = t;
    }
  }, r.prototype.toStatic = function() {
    if (this._saveData) {
      this._drawPendingPt();
      var t = this.data;
      t instanceof Array && (t.length = this._len, Au && this._len > 11 && (this.data = new Float32Array(t)));
    }
  }, r.prototype.getBoundingRect = function() {
    We[0] = We[1] = Ue[0] = Ue[1] = Number.MAX_VALUE, Sr[0] = Sr[1] = Ye[0] = Ye[1] = -Number.MAX_VALUE;
    var t = this.data, e = 0, i = 0, n = 0, a = 0, o;
    for (o = 0; o < this._len; ) {
      var s = t[o++], l = o === 1;
      switch (l && (e = t[o], i = t[o + 1], n = e, a = i), s) {
        case ct.M:
          e = n = t[o++], i = a = t[o++], Ue[0] = n, Ue[1] = a, Ye[0] = n, Ye[1] = a;
          break;
        case ct.L:
          Dd(e, i, t[o], t[o + 1], Ue, Ye), e = t[o++], i = t[o++];
          break;
        case ct.C:
          lM(e, i, t[o++], t[o++], t[o++], t[o++], t[o], t[o + 1], Ue, Ye), e = t[o++], i = t[o++];
          break;
        case ct.Q:
          uM(e, i, t[o++], t[o++], t[o], t[o + 1], Ue, Ye), e = t[o++], i = t[o++];
          break;
        case ct.A:
          var u = t[o++], h = t[o++], f = t[o++], v = t[o++], c = t[o++], d = t[o++] + c;
          o += 1;
          var p = !t[o++];
          l && (n = ti(c) * f + u, a = ei(c) * v + h), hM(u, h, f, v, c, d, p, Ue, Ye), e = ti(d) * f + u, i = ei(d) * v + h;
          break;
        case ct.R:
          n = e = t[o++], a = i = t[o++];
          var g = t[o++], m = t[o++];
          Dd(n, a, n + g, a + m, Ue, Ye);
          break;
        case ct.Z:
          e = n, i = a;
          break;
      }
      ln(We, We, Ue), un(Sr, Sr, Ye);
    }
    return o === 0 && (We[0] = We[1] = Sr[0] = Sr[1] = 0), new lt(We[0], We[1], Sr[0] - We[0], Sr[1] - We[1]);
  }, r.prototype._calculateLength = function() {
    var t = this.data, e = this._len, i = this._ux, n = this._uy, a = 0, o = 0, s = 0, l = 0;
    this._pathSegLen || (this._pathSegLen = []);
    for (var u = this._pathSegLen, h = 0, f = 0, v = 0; v < e; ) {
      var c = t[v++], d = v === 1;
      d && (a = t[v], o = t[v + 1], s = a, l = o);
      var p = -1;
      switch (c) {
        case ct.M:
          a = s = t[v++], o = l = t[v++];
          break;
        case ct.L: {
          var g = t[v++], m = t[v++], y = g - a, _ = m - o;
          (nr(y) > i || nr(_) > n || v === e - 1) && (p = Math.sqrt(y * y + _ * _), a = g, o = m);
          break;
        }
        case ct.C: {
          var b = t[v++], x = t[v++], g = t[v++], m = t[v++], S = t[v++], w = t[v++];
          p = Ex(a, o, b, x, g, m, S, w, 10), a = S, o = w;
          break;
        }
        case ct.Q: {
          var b = t[v++], x = t[v++], g = t[v++], m = t[v++];
          p = Nx(a, o, b, x, g, m, 10), a = g, o = m;
          break;
        }
        case ct.A:
          var T = t[v++], A = t[v++], L = t[v++], M = t[v++], C = t[v++], I = t[v++], P = I + C;
          v += 1, d && (s = ti(C) * L + T, l = ei(C) * M + A), p = Cu(L, M) * Tu(Ir, Math.abs(I)), a = ti(P) * L + T, o = ei(P) * M + A;
          break;
        case ct.R: {
          s = a = t[v++], l = o = t[v++];
          var R = t[v++], k = t[v++];
          p = R * 2 + k * 2;
          break;
        }
        case ct.Z: {
          var y = s - a, _ = l - o;
          p = Math.sqrt(y * y + _ * _), a = s, o = l;
          break;
        }
      }
      p >= 0 && (u[f++] = p, h += p);
    }
    return this._pathLen = h, h;
  }, r.prototype.rebuildPath = function(t, e) {
    var i = this.data, n = this._ux, a = this._uy, o = this._len, s, l, u, h, f, v, c = e < 1, d, p, g = 0, m = 0, y, _ = 0, b, x;
    if (!(c && (this._pathSegLen || this._calculateLength(), d = this._pathSegLen, p = this._pathLen, y = e * p, !y)))
      t: for (var S = 0; S < o; ) {
        var w = i[S++], T = S === 1;
        switch (T && (u = i[S], h = i[S + 1], s = u, l = h), w !== ct.L && _ > 0 && (t.lineTo(b, x), _ = 0), w) {
          case ct.M:
            s = u = i[S++], l = h = i[S++], t.moveTo(u, h);
            break;
          case ct.L: {
            f = i[S++], v = i[S++];
            var A = nr(f - u), L = nr(v - h);
            if (A > n || L > a) {
              if (c) {
                var M = d[m++];
                if (g + M > y) {
                  var C = (y - g) / M;
                  t.lineTo(u * (1 - C) + f * C, h * (1 - C) + v * C);
                  break t;
                }
                g += M;
              }
              t.lineTo(f, v), u = f, h = v, _ = 0;
            } else {
              var I = A * A + L * L;
              I > _ && (b = f, x = v, _ = I);
            }
            break;
          }
          case ct.C: {
            var P = i[S++], R = i[S++], k = i[S++], F = i[S++], N = i[S++], E = i[S++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var C = (y - g) / M;
                Is(u, P, k, N, C, jr), Is(h, R, F, E, C, Jr), t.bezierCurveTo(jr[1], Jr[1], jr[2], Jr[2], jr[3], Jr[3]);
                break t;
              }
              g += M;
            }
            t.bezierCurveTo(P, R, k, F, N, E), u = N, h = E;
            break;
          }
          case ct.Q: {
            var P = i[S++], R = i[S++], k = i[S++], F = i[S++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var C = (y - g) / M;
                Ps(u, P, k, C, jr), Ps(h, R, F, C, Jr), t.quadraticCurveTo(jr[1], Jr[1], jr[2], Jr[2]);
                break t;
              }
              g += M;
            }
            t.quadraticCurveTo(P, R, k, F), u = k, h = F;
            break;
          }
          case ct.A:
            var Y = i[S++], V = i[S++], J = i[S++], st = i[S++], vt = i[S++], dt = i[S++], Xt = i[S++], kt = !i[S++], fe = J > st ? J : st, Et = nr(J - st) > 1e-3, Lt = vt + dt, q = !1;
            if (c) {
              var M = d[m++];
              g + M > y && (Lt = vt + dt * (y - g) / M, q = !0), g += M;
            }
            if (Et && t.ellipse ? t.ellipse(Y, V, J, st, Xt, vt, Lt, kt) : t.arc(Y, V, fe, vt, Lt, kt), q)
              break t;
            T && (s = ti(vt) * J + Y, l = ei(vt) * st + V), u = ti(Lt) * J + Y, h = ei(Lt) * st + V;
            break;
          case ct.R:
            s = u = i[S], l = h = i[S + 1], f = i[S++], v = i[S++];
            var et = i[S++], $e = i[S++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var G = y - g;
                t.moveTo(f, v), t.lineTo(f + Tu(G, et), v), G -= et, G > 0 && t.lineTo(f + et, v + Tu(G, $e)), G -= $e, G > 0 && t.lineTo(f + Cu(et - G, 0), v + $e), G -= et, G > 0 && t.lineTo(f, v + Cu($e - G, 0));
                break t;
              }
              g += M;
            }
            t.rect(f, v, et, $e);
            break;
          case ct.Z:
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var C = (y - g) / M;
                t.lineTo(u * (1 - C) + s * C, h * (1 - C) + l * C);
                break t;
              }
              g += M;
            }
            t.closePath(), u = s, h = l;
        }
      }
  }, r.prototype.clone = function() {
    var t = new r(), e = this.data;
    return t.data = e.slice ? e.slice() : Array.prototype.slice.call(e), t._len = this._len, t;
  }, r.CMD = ct, r.initDefaultProps = function() {
    var t = r.prototype;
    t._saveData = !0, t._ux = 0, t._uy = 0, t._pendingPtDist = 0, t._version = 0;
  }(), r;
}();
function Wi(r, t, e, i, n, a, o) {
  if (n === 0)
    return !1;
  var s = n, l = 0, u = r;
  if (o > t + s && o > i + s || o < t - s && o < i - s || a > r + s && a > e + s || a < r - s && a < e - s)
    return !1;
  if (r !== e)
    l = (t - i) / (r - e), u = (r * i - e * t) / (r - e);
  else
    return Math.abs(a - r) <= s / 2;
  var h = l * a - o + u, f = h * h / (l * l + 1);
  return f <= s / 2 * s / 2;
}
function cM(r, t, e, i, n, a, o, s, l, u, h) {
  if (l === 0)
    return !1;
  var f = l;
  if (h > t + f && h > i + f && h > a + f && h > s + f || h < t - f && h < i - f && h < a - f && h < s - f || u > r + f && u > e + f && u > n + f && u > o + f || u < r - f && u < e - f && u < n - f && u < o - f)
    return !1;
  var v = Yy(r, t, e, i, n, a, o, s, u, h, null);
  return v <= f / 2;
}
function vM(r, t, e, i, n, a, o, s, l) {
  if (o === 0)
    return !1;
  var u = o;
  if (l > t + u && l > i + u && l > a + u || l < t - u && l < i - u && l < a - u || s > r + u && s > e + u && s > n + u || s < r - u && s < e - u && s < n - u)
    return !1;
  var h = Zy(r, t, e, i, n, a, s, l, null);
  return h <= u / 2;
}
var Pd = Math.PI * 2;
function lr(r) {
  return r %= Pd, r < 0 && (r += Pd), r;
}
var Xn = Math.PI * 2;
function dM(r, t, e, i, n, a, o, s, l) {
  if (o === 0)
    return !1;
  var u = o;
  s -= r, l -= t;
  var h = Math.sqrt(s * s + l * l);
  if (h - u > e || h + u < e)
    return !1;
  if (Math.abs(i - n) % Xn < 1e-4)
    return !0;
  if (a) {
    var f = i;
    i = lr(n), n = lr(f);
  } else
    i = lr(i), n = lr(n);
  i > n && (n += Xn);
  var v = Math.atan2(l, s);
  return v < 0 && (v += Xn), v >= i && v <= n || v + Xn >= i && v + Xn <= n;
}
function ri(r, t, e, i, n, a) {
  if (a > t && a > i || a < t && a < i || i === t)
    return 0;
  var o = (a - t) / (i - t), s = i < t ? 1 : -1;
  (o === 1 || o === 0) && (s = i < t ? 0.5 : -0.5);
  var l = o * (e - r) + r;
  return l === n ? 1 / 0 : l > n ? s : 0;
}
var xr = $r.CMD, ii = Math.PI * 2, pM = 1e-4;
function gM(r, t) {
  return Math.abs(r - t) < pM;
}
var Ut = [-1, -1, -1], ye = [-1, -1];
function mM() {
  var r = ye[0];
  ye[0] = ye[1], ye[1] = r;
}
function yM(r, t, e, i, n, a, o, s, l, u) {
  if (u > t && u > i && u > a && u > s || u < t && u < i && u < a && u < s)
    return 0;
  var h = Ls(t, i, a, s, u, Ut);
  if (h === 0)
    return 0;
  for (var f = 0, v = -1, c = void 0, d = void 0, p = 0; p < h; p++) {
    var g = Ut[p], m = g === 0 || g === 1 ? 0.5 : 1, y = Dt(r, e, n, o, g);
    y < l || (v < 0 && (v = Uy(t, i, a, s, ye), ye[1] < ye[0] && v > 1 && mM(), c = Dt(t, i, a, s, ye[0]), v > 1 && (d = Dt(t, i, a, s, ye[1]))), v === 2 ? g < ye[0] ? f += c < t ? m : -m : g < ye[1] ? f += d < c ? m : -m : f += s < d ? m : -m : g < ye[0] ? f += c < t ? m : -m : f += s < c ? m : -m);
  }
  return f;
}
function _M(r, t, e, i, n, a, o, s) {
  if (s > t && s > i && s > a || s < t && s < i && s < a)
    return 0;
  var l = Ox(t, i, a, s, Ut);
  if (l === 0)
    return 0;
  var u = Xy(t, i, a);
  if (u >= 0 && u <= 1) {
    for (var h = 0, f = Vt(t, i, a, u), v = 0; v < l; v++) {
      var c = Ut[v] === 0 || Ut[v] === 1 ? 0.5 : 1, d = Vt(r, e, n, Ut[v]);
      d < o || (Ut[v] < u ? h += f < t ? c : -c : h += a < f ? c : -c);
    }
    return h;
  } else {
    var c = Ut[0] === 0 || Ut[0] === 1 ? 0.5 : 1, d = Vt(r, e, n, Ut[0]);
    return d < o ? 0 : a < t ? c : -c;
  }
}
function bM(r, t, e, i, n, a, o, s) {
  if (s -= t, s > e || s < -e)
    return 0;
  var l = Math.sqrt(e * e - s * s);
  Ut[0] = -l, Ut[1] = l;
  var u = Math.abs(i - n);
  if (u < 1e-4)
    return 0;
  if (u >= ii - 1e-4) {
    i = 0, n = ii;
    var h = a ? 1 : -1;
    return o >= Ut[0] + r && o <= Ut[1] + r ? h : 0;
  }
  if (i > n) {
    var f = i;
    i = n, n = f;
  }
  i < 0 && (i += ii, n += ii);
  for (var v = 0, c = 0; c < 2; c++) {
    var d = Ut[c];
    if (d + r > o) {
      var p = Math.atan2(s, d), h = a ? 1 : -1;
      p < 0 && (p = ii + p), (p >= i && p <= n || p + ii >= i && p + ii <= n) && (p > Math.PI / 2 && p < Math.PI * 1.5 && (h = -h), v += h);
    }
  }
  return v;
}
function _0(r, t, e, i, n) {
  for (var a = r.data, o = r.len(), s = 0, l = 0, u = 0, h = 0, f = 0, v, c, d = 0; d < o; ) {
    var p = a[d++], g = d === 1;
    switch (p === xr.M && d > 1 && (e || (s += ri(l, u, h, f, i, n))), g && (l = a[d], u = a[d + 1], h = l, f = u), p) {
      case xr.M:
        h = a[d++], f = a[d++], l = h, u = f;
        break;
      case xr.L:
        if (e) {
          if (Wi(l, u, a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += ri(l, u, a[d], a[d + 1], i, n) || 0;
        l = a[d++], u = a[d++];
        break;
      case xr.C:
        if (e) {
          if (cM(l, u, a[d++], a[d++], a[d++], a[d++], a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += yM(l, u, a[d++], a[d++], a[d++], a[d++], a[d], a[d + 1], i, n) || 0;
        l = a[d++], u = a[d++];
        break;
      case xr.Q:
        if (e) {
          if (vM(l, u, a[d++], a[d++], a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += _M(l, u, a[d++], a[d++], a[d], a[d + 1], i, n) || 0;
        l = a[d++], u = a[d++];
        break;
      case xr.A:
        var m = a[d++], y = a[d++], _ = a[d++], b = a[d++], x = a[d++], S = a[d++];
        d += 1;
        var w = !!(1 - a[d++]);
        v = Math.cos(x) * _ + m, c = Math.sin(x) * b + y, g ? (h = v, f = c) : s += ri(l, u, v, c, i, n);
        var T = (i - m) * b / _ + m;
        if (e) {
          if (dM(m, y, b, x, x + S, w, t, T, n))
            return !0;
        } else
          s += bM(m, y, b, x, x + S, w, T, n);
        l = Math.cos(x + S) * _ + m, u = Math.sin(x + S) * b + y;
        break;
      case xr.R:
        h = l = a[d++], f = u = a[d++];
        var A = a[d++], L = a[d++];
        if (v = h + A, c = f + L, e) {
          if (Wi(h, f, v, f, t, i, n) || Wi(v, f, v, c, t, i, n) || Wi(v, c, h, c, t, i, n) || Wi(h, c, h, f, t, i, n))
            return !0;
        } else
          s += ri(v, f, v, c, i, n), s += ri(h, c, h, f, i, n);
        break;
      case xr.Z:
        if (e) {
          if (Wi(l, u, h, f, t, i, n))
            return !0;
        } else
          s += ri(l, u, h, f, i, n);
        l = h, u = f;
        break;
    }
  }
  return !e && !gM(u, f) && (s += ri(l, u, h, f, i, n) || 0), s !== 0;
}
function SM(r, t, e) {
  return _0(r, 0, !1, t, e);
}
function xM(r, t, e, i) {
  return _0(r, t, !0, e, i);
}
var b0 = ut({
  fill: "#000",
  stroke: null,
  strokePercent: 1,
  fillOpacity: 1,
  strokeOpacity: 1,
  lineDashOffset: 0,
  lineWidth: 1,
  lineCap: "butt",
  miterLimit: 10,
  strokeNoScale: !1,
  strokeFirst: !1
}, Ti), wM = {
  style: ut({
    fill: !0,
    stroke: !0,
    strokePercent: !0,
    fillOpacity: !0,
    strokeOpacity: !0,
    lineDashOffset: !0,
    lineWidth: !0,
    miterLimit: !0
  }, pl.style)
}, Lu = Va.concat([
  "invisible",
  "culling",
  "z",
  "z2",
  "zlevel",
  "parent"
]), ft = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.update = function() {
    var e = this;
    r.prototype.update.call(this);
    var i = this.style;
    if (i.decal) {
      var n = this._decalEl = this._decalEl || new t();
      n.buildPath === t.prototype.buildPath && (n.buildPath = function(l) {
        e.buildPath(l, e.shape);
      }), n.silent = !0;
      var a = n.style;
      for (var o in i)
        a[o] !== i[o] && (a[o] = i[o]);
      a.fill = i.fill ? i.decal : null, a.decal = null, a.shadowColor = null, i.strokeFirst && (a.stroke = null);
      for (var s = 0; s < Lu.length; ++s)
        n[Lu[s]] = this[Lu[s]];
      n.__dirty |= se;
    } else this._decalEl && (this._decalEl = null);
  }, t.prototype.getDecalElement = function() {
    return this._decalEl;
  }, t.prototype._init = function(e) {
    var i = gt(e);
    this.shape = this.getDefaultShape();
    var n = this.getDefaultStyle();
    n && this.useStyle(n);
    for (var a = 0; a < i.length; a++) {
      var o = i[a], s = e[o];
      o === "style" ? this.style ? B(this.style, s) : this.useStyle(s) : o === "shape" ? B(this.shape, s) : r.prototype.attrKV.call(this, o, s);
    }
    this.style || this.useStyle({});
  }, t.prototype.getDefaultStyle = function() {
    return null;
  }, t.prototype.getDefaultShape = function() {
    return {};
  }, t.prototype.canBeInsideText = function() {
    return this.hasFill();
  }, t.prototype.getInsideTextFill = function() {
    var e = this.style.fill;
    if (e !== "none") {
      if (H(e)) {
        var i = Rs(e, 0);
        return i > 0.5 ? ef : i > 0.2 ? aw : rf;
      } else if (e)
        return rf;
    }
    return ef;
  }, t.prototype.getInsideTextStroke = function(e) {
    var i = this.style.fill;
    if (H(i)) {
      var n = this.__zr, a = !!(n && n.isDarkMode()), o = Rs(e, 0) < tf;
      if (a === o)
        return i;
    }
  }, t.prototype.buildPath = function(e, i, n) {
  }, t.prototype.pathUpdated = function() {
    this.__dirty &= ~an;
  }, t.prototype.getUpdatedPathProxy = function(e) {
    return !this.path && this.createPathProxy(), this.path.beginPath(), this.buildPath(this.path, this.shape, e), this.path;
  }, t.prototype.createPathProxy = function() {
    this.path = new $r(!1);
  }, t.prototype.hasStroke = function() {
    var e = this.style, i = e.stroke;
    return !(i == null || i === "none" || !(e.lineWidth > 0));
  }, t.prototype.hasFill = function() {
    var e = this.style, i = e.fill;
    return i != null && i !== "none";
  }, t.prototype.getBoundingRect = function() {
    var e = this._rect, i = this.style, n = !e;
    if (n) {
      var a = !1;
      this.path || (a = !0, this.createPathProxy());
      var o = this.path;
      (a || this.__dirty & an) && (o.beginPath(), this.buildPath(o, this.shape, !1), this.pathUpdated()), e = o.getBoundingRect();
    }
    if (this._rect = e, this.hasStroke() && this.path && this.path.len() > 0) {
      var s = this._rectStroke || (this._rectStroke = e.clone());
      if (this.__dirty || n) {
        s.copy(e);
        var l = i.strokeNoScale ? this.getLineScale() : 1, u = i.lineWidth;
        if (!this.hasFill()) {
          var h = this.strokeContainThreshold;
          u = Math.max(u, h ?? 4);
        }
        l > 1e-10 && (s.width += u / l, s.height += u / l, s.x -= u / l / 2, s.y -= u / l / 2);
      }
      return s;
    }
    return e;
  }, t.prototype.contain = function(e, i) {
    var n = this.transformCoordToLocal(e, i), a = this.getBoundingRect(), o = this.style;
    if (e = n[0], i = n[1], a.contain(e, i)) {
      var s = this.path;
      if (this.hasStroke()) {
        var l = o.lineWidth, u = o.strokeNoScale ? this.getLineScale() : 1;
        if (u > 1e-10 && (this.hasFill() || (l = Math.max(l, this.strokeContainThreshold)), xM(s, l / u, e, i)))
          return !0;
      }
      if (this.hasFill())
        return SM(s, e, i);
    }
    return !1;
  }, t.prototype.dirtyShape = function() {
    this.__dirty |= an, this._rect && (this._rect = null), this._decalEl && this._decalEl.dirtyShape(), this.markRedraw();
  }, t.prototype.dirty = function() {
    this.dirtyStyle(), this.dirtyShape();
  }, t.prototype.animateShape = function(e) {
    return this.animate("shape", e);
  }, t.prototype.updateDuringAnimation = function(e) {
    e === "style" ? this.dirtyStyle() : e === "shape" ? this.dirtyShape() : this.markRedraw();
  }, t.prototype.attrKV = function(e, i) {
    e === "shape" ? this.setShape(i) : r.prototype.attrKV.call(this, e, i);
  }, t.prototype.setShape = function(e, i) {
    var n = this.shape;
    return n || (n = this.shape = {}), typeof e == "string" ? n[e] = i : B(n, e), this.dirtyShape(), this;
  }, t.prototype.shapeChanged = function() {
    return !!(this.__dirty & an);
  }, t.prototype.createStyle = function(e) {
    return ul(b0, e);
  }, t.prototype._innerSaveToNormal = function(e) {
    r.prototype._innerSaveToNormal.call(this, e);
    var i = this._normalState;
    e.shape && !i.shape && (i.shape = B({}, this.shape));
  }, t.prototype._applyStateObj = function(e, i, n, a, o, s) {
    r.prototype._applyStateObj.call(this, e, i, n, a, o, s);
    var l = !(i && a), u;
    if (i && i.shape ? o ? a ? u = i.shape : (u = B({}, n.shape), B(u, i.shape)) : (u = B({}, a ? this.shape : n.shape), B(u, i.shape)) : l && (u = n.shape), u)
      if (o) {
        this.shape = B({}, this.shape);
        for (var h = {}, f = gt(u), v = 0; v < f.length; v++) {
          var c = f[v];
          typeof u[c] == "object" ? this.shape[c] = u[c] : h[c] = u[c];
        }
        this._transitionState(e, {
          shape: h
        }, s);
      } else
        this.shape = u, this.dirtyShape();
  }, t.prototype._mergeStates = function(e) {
    for (var i = r.prototype._mergeStates.call(this, e), n, a = 0; a < e.length; a++) {
      var o = e[a];
      o.shape && (n = n || {}, this._mergeStyle(n, o.shape));
    }
    return n && (i.shape = n), i;
  }, t.prototype.getAnimationStyleProps = function() {
    return wM;
  }, t.prototype.isZeroArea = function() {
    return !1;
  }, t.extend = function(e) {
    var i = function(a) {
      O(o, a);
      function o(s) {
        var l = a.call(this, s) || this;
        return e.init && e.init.call(l, s), l;
      }
      return o.prototype.getDefaultStyle = function() {
        return Z(e.style);
      }, o.prototype.getDefaultShape = function() {
        return Z(e.shape);
      }, o;
    }(t);
    for (var n in e)
      typeof e[n] == "function" && (i.prototype[n] = e[n]);
    return i;
  }, t.initDefaultProps = function() {
    var e = t.prototype;
    e.type = "path", e.strokeContainThreshold = 5, e.segmentIgnoreThreshold = 0, e.subPixelOptimize = !1, e.autoBatch = !1, e.__dirty = se | va | an;
  }(), t;
}(oo), MM = ut({
  strokeFirst: !0,
  font: Li,
  x: 0,
  y: 0,
  textAlign: "left",
  textBaseline: "top",
  miterLimit: 2
}, b0), Bs = function(r) {
  O(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.hasStroke = function() {
    var e = this.style, i = e.stroke;
    return i != null && i !== "none" && e.lineWidth > 0;
  }, t.prototype.hasFill = function() {
    var e = this.style, i = e.fill;
    return i != null && i !== "none";
  }, t.prototype.createStyle = function(e) {
    return ul(MM, e);
  }, t.prototype.setBoundingRect = function(e) {
    this._rect = e;
  }, t.prototype.getBoundingRect = function() {
    var e = this.style;
    if (!this._rect) {
      var i = e.text;
      i != null ? i += "" : i = "";
      var n = mc(i, e.font, e.textAlign, e.textBaseline);
      if (n.x += e.x || 0, n.y += e.y || 0, this.hasStroke()) {
        var a = e.lineWidth;
        n.x -= a / 2, n.y -= a / 2, n.width += a, n.height += a;
      }
      this._rect = n;
    }
    return this._rect;
  }, t.initDefaultProps = function() {
    var e = t.prototype;
    e.dirtyRectTolerance = 10;
  }(), t;
}(oo);
Bs.prototype.type = "tspan";
var TM = ut({
  x: 0,
  y: 0
}, Ti), CM = {
  style: ut({
    x: !0,
    y: !0,
    width: !0,
    height: !0,
    sx: !0,
    sy: !0,
    sWidth: !0,
    sHeight: !0
  }, pl.style)
};
function AM(r) {
  return !!(r && typeof r != "string" && r.width && r.height);
}
var mr = function(r) {
  O(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.createStyle = function(e) {
    return ul(TM, e);
  }, t.prototype._getSize = function(e) {
    var i = this.style, n = i[e];
    if (n != null)
      return n;
    var a = AM(i.image) ? i.image : this.__image;
    if (!a)
      return 0;
    var o = e === "width" ? "height" : "width", s = i[o];
    return s == null ? a[e] : a[e] / a[o] * s;
  }, t.prototype.getWidth = function() {
    return this._getSize("width");
  }, t.prototype.getHeight = function() {
    return this._getSize("height");
  }, t.prototype.getAnimationStyleProps = function() {
    return CM;
  }, t.prototype.getBoundingRect = function() {
    var e = this.style;
    return this._rect || (this._rect = new lt(e.x || 0, e.y || 0, this.getWidth(), this.getHeight())), this._rect;
  }, t;
}(oo);
mr.prototype.type = "image";
function DM(r, t) {
  var e = t.x, i = t.y, n = t.width, a = t.height, o = t.r, s, l, u, h;
  n < 0 && (e = e + n, n = -n), a < 0 && (i = i + a, a = -a), typeof o == "number" ? s = l = u = h = o : o instanceof Array ? o.length === 1 ? s = l = u = h = o[0] : o.length === 2 ? (s = u = o[0], l = h = o[1]) : o.length === 3 ? (s = o[0], l = h = o[1], u = o[2]) : (s = o[0], l = o[1], u = o[2], h = o[3]) : s = l = u = h = 0;
  var f;
  s + l > n && (f = s + l, s *= n / f, l *= n / f), u + h > n && (f = u + h, u *= n / f, h *= n / f), l + u > a && (f = l + u, l *= a / f, u *= a / f), s + h > a && (f = s + h, s *= a / f, h *= a / f), r.moveTo(e + s, i), r.lineTo(e + n - l, i), l !== 0 && r.arc(e + n - l, i + l, l, -Math.PI / 2, 0), r.lineTo(e + n, i + a - u), u !== 0 && r.arc(e + n - u, i + a - u, u, 0, Math.PI / 2), r.lineTo(e + h, i + a), h !== 0 && r.arc(e + h, i + a - h, h, Math.PI / 2, Math.PI), r.lineTo(e, i + s), s !== 0 && r.arc(e + s, i + s, s, Math.PI, Math.PI * 1.5);
}
var fn = Math.round;
function S0(r, t, e) {
  if (t) {
    var i = t.x1, n = t.x2, a = t.y1, o = t.y2;
    r.x1 = i, r.x2 = n, r.y1 = a, r.y2 = o;
    var s = e && e.lineWidth;
    return s && (fn(i * 2) === fn(n * 2) && (r.x1 = r.x2 = yi(i, s, !0)), fn(a * 2) === fn(o * 2) && (r.y1 = r.y2 = yi(a, s, !0))), r;
  }
}
function x0(r, t, e) {
  if (t) {
    var i = t.x, n = t.y, a = t.width, o = t.height;
    r.x = i, r.y = n, r.width = a, r.height = o;
    var s = e && e.lineWidth;
    return s && (r.x = yi(i, s, !0), r.y = yi(n, s, !0), r.width = Math.max(yi(i + a, s, !1) - r.x, a === 0 ? 0 : 1), r.height = Math.max(yi(n + o, s, !1) - r.y, o === 0 ? 0 : 1)), r;
  }
}
function yi(r, t, e) {
  if (!t)
    return r;
  var i = fn(r * 2);
  return (i + fn(t)) % 2 === 0 ? i / 2 : (i + (e ? 1 : -1)) / 2;
}
var LM = /* @__PURE__ */ function() {
  function r() {
    this.x = 0, this.y = 0, this.width = 0, this.height = 0;
  }
  return r;
}(), IM = {}, _t = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new LM();
  }, t.prototype.buildPath = function(e, i) {
    var n, a, o, s;
    if (this.subPixelOptimize) {
      var l = x0(IM, i, this.style);
      n = l.x, a = l.y, o = l.width, s = l.height, l.r = i.r, i = l;
    } else
      n = i.x, a = i.y, o = i.width, s = i.height;
    i.r ? DM(e, i) : e.rect(n, a, o, s);
  }, t.prototype.isZeroArea = function() {
    return !this.shape.width || !this.shape.height;
  }, t;
}(ft);
_t.prototype.type = "rect";
var Rd = {
  fill: "#000"
}, kd = 2, PM = {
  style: ut({
    fill: !0,
    stroke: !0,
    fillOpacity: !0,
    strokeOpacity: !0,
    lineWidth: !0,
    fontSize: !0,
    lineHeight: !0,
    width: !0,
    height: !0,
    textShadowColor: !0,
    textShadowBlur: !0,
    textShadowOffsetX: !0,
    textShadowOffsetY: !0,
    backgroundColor: !0,
    padding: !0,
    borderColor: !0,
    borderWidth: !0,
    borderRadius: !0
  }, pl.style)
}, At = function(r) {
  O(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i.type = "text", i._children = [], i._defaultStyle = Rd, i.attr(e), i;
  }
  return t.prototype.childrenRef = function() {
    return this._children;
  }, t.prototype.update = function() {
    r.prototype.update.call(this), this.styleChanged() && this._updateSubTexts();
    for (var e = 0; e < this._children.length; e++) {
      var i = this._children[e];
      i.zlevel = this.zlevel, i.z = this.z, i.z2 = this.z2, i.culling = this.culling, i.cursor = this.cursor, i.invisible = this.invisible;
    }
  }, t.prototype.updateTransform = function() {
    var e = this.innerTransformable;
    e ? (e.updateTransform(), e.transform && (this.transform = e.transform)) : r.prototype.updateTransform.call(this);
  }, t.prototype.getLocalTransform = function(e) {
    var i = this.innerTransformable;
    return i ? i.getLocalTransform(e) : r.prototype.getLocalTransform.call(this, e);
  }, t.prototype.getComputedTransform = function() {
    return this.__hostTarget && (this.__hostTarget.getComputedTransform(), this.__hostTarget.updateInnerText(!0)), r.prototype.getComputedTransform.call(this);
  }, t.prototype._updateSubTexts = function() {
    this._childCursor = 0, NM(this.style), this.style.rich ? this._updateRichTexts() : this._updatePlainTexts(), this._children.length = this._childCursor, this.styleUpdated();
  }, t.prototype.addSelfToZr = function(e) {
    r.prototype.addSelfToZr.call(this, e);
    for (var i = 0; i < this._children.length; i++)
      this._children[i].__zr = e;
  }, t.prototype.removeSelfFromZr = function(e) {
    r.prototype.removeSelfFromZr.call(this, e);
    for (var i = 0; i < this._children.length; i++)
      this._children[i].__zr = null;
  }, t.prototype.getBoundingRect = function() {
    if (this.styleChanged() && this._updateSubTexts(), !this._rect) {
      for (var e = new lt(0, 0, 0, 0), i = this._children, n = [], a = null, o = 0; o < i.length; o++) {
        var s = i[o], l = s.getBoundingRect(), u = s.getLocalTransform(n);
        u ? (e.copy(l), e.applyTransform(u), a = a || e.clone(), a.union(e)) : (a = a || l.clone(), a.union(l));
      }
      this._rect = a || e;
    }
    return this._rect;
  }, t.prototype.setDefaultTextStyle = function(e) {
    this._defaultStyle = e || Rd;
  }, t.prototype.setTextContent = function(e) {
  }, t.prototype._mergeStyle = function(e, i) {
    if (!i)
      return e;
    var n = i.rich, a = e.rich || n && {};
    return B(e, i), n && a ? (this._mergeRich(a, n), e.rich = a) : a && (e.rich = a), e;
  }, t.prototype._mergeRich = function(e, i) {
    for (var n = gt(i), a = 0; a < n.length; a++) {
      var o = n[a];
      e[o] = e[o] || {}, B(e[o], i[o]);
    }
  }, t.prototype.getAnimationStyleProps = function() {
    return PM;
  }, t.prototype._getOrCreateChild = function(e) {
    var i = this._children[this._childCursor];
    return (!i || !(i instanceof e)) && (i = new e()), this._children[this._childCursor++] = i, i.__zr = this.__zr, i.parent = this, i;
  }, t.prototype._updatePlainTexts = function() {
    var e = this.style, i = e.font || Li, n = e.padding, a = Vd(e), o = Jw(a, e), s = Iu(e), l = !!e.backgroundColor, u = o.outerHeight, h = o.outerWidth, f = o.contentWidth, v = o.lines, c = o.lineHeight, d = this._defaultStyle;
    this.isTruncated = !!o.isTruncated;
    var p = e.x || 0, g = e.y || 0, m = e.align || d.align || "left", y = e.verticalAlign || d.verticalAlign || "top", _ = p, b = on(g, o.contentHeight, y);
    if (s || n) {
      var x = pa(p, h, m), S = on(g, u, y);
      s && this._renderBackground(e, e, x, S, h, u);
    }
    b += c / 2, n && (_ = Fd(p, m, n), y === "top" ? b += n[0] : y === "bottom" && (b -= n[2]));
    for (var w = 0, T = !1, A = zd("fill" in e ? e.fill : (T = !0, d.fill)), L = Bd("stroke" in e ? e.stroke : !l && (!d.autoStroke || T) ? (w = kd, d.stroke) : null), M = e.textShadowBlur > 0, C = e.width != null && (e.overflow === "truncate" || e.overflow === "break" || e.overflow === "breakAll"), I = o.calculatedLineHeight, P = 0; P < v.length; P++) {
      var R = this._getOrCreateChild(Bs), k = R.createStyle();
      R.useStyle(k), k.text = v[P], k.x = _, k.y = b, k.textAlign = m, k.textBaseline = "middle", k.opacity = e.opacity, k.strokeFirst = !0, M && (k.shadowBlur = e.textShadowBlur || 0, k.shadowColor = e.textShadowColor || "transparent", k.shadowOffsetX = e.textShadowOffsetX || 0, k.shadowOffsetY = e.textShadowOffsetY || 0), k.stroke = L, k.fill = A, L && (k.lineWidth = e.lineWidth || w, k.lineDash = e.lineDash, k.lineDashOffset = e.lineDashOffset || 0), k.font = i, Od(k, e), b += c, C && R.setBoundingRect(new lt(pa(k.x, f, k.textAlign), on(k.y, I, k.textBaseline), f, I));
    }
  }, t.prototype._updateRichTexts = function() {
    var e = this.style, i = Vd(e), n = rM(i, e), a = n.width, o = n.outerWidth, s = n.outerHeight, l = e.padding, u = e.x || 0, h = e.y || 0, f = this._defaultStyle, v = e.align || f.align, c = e.verticalAlign || f.verticalAlign;
    this.isTruncated = !!n.isTruncated;
    var d = pa(u, o, v), p = on(h, s, c), g = d, m = p;
    l && (g += l[3], m += l[0]);
    var y = g + a;
    Iu(e) && this._renderBackground(e, e, d, p, o, s);
    for (var _ = !!e.backgroundColor, b = 0; b < n.lines.length; b++) {
      for (var x = n.lines[b], S = x.tokens, w = S.length, T = x.lineHeight, A = x.width, L = 0, M = g, C = y, I = w - 1, P = void 0; L < w && (P = S[L], !P.align || P.align === "left"); )
        this._placeToken(P, e, T, m, M, "left", _), A -= P.width, M += P.width, L++;
      for (; I >= 0 && (P = S[I], P.align === "right"); )
        this._placeToken(P, e, T, m, C, "right", _), A -= P.width, C -= P.width, I--;
      for (M += (a - (M - g) - (y - C) - A) / 2; L <= I; )
        P = S[L], this._placeToken(P, e, T, m, M + P.width / 2, "center", _), M += P.width, L++;
      m += T;
    }
  }, t.prototype._placeToken = function(e, i, n, a, o, s, l) {
    var u = i.rich[e.styleName] || {};
    u.text = e.text;
    var h = e.verticalAlign, f = a + n / 2;
    h === "top" ? f = a + e.height / 2 : h === "bottom" && (f = a + n - e.height / 2);
    var v = !e.isLineHolder && Iu(u);
    v && this._renderBackground(u, i, s === "right" ? o - e.width : s === "center" ? o - e.width / 2 : o, f - e.height / 2, e.width, e.height);
    var c = !!u.backgroundColor, d = e.textPadding;
    d && (o = Fd(o, s, d), f -= e.height / 2 - d[0] - e.innerHeight / 2);
    var p = this._getOrCreateChild(Bs), g = p.createStyle();
    p.useStyle(g);
    var m = this._defaultStyle, y = !1, _ = 0, b = zd("fill" in u ? u.fill : "fill" in i ? i.fill : (y = !0, m.fill)), x = Bd("stroke" in u ? u.stroke : "stroke" in i ? i.stroke : !c && !l && (!m.autoStroke || y) ? (_ = kd, m.stroke) : null), S = u.textShadowBlur > 0 || i.textShadowBlur > 0;
    g.text = e.text, g.x = o, g.y = f, S && (g.shadowBlur = u.textShadowBlur || i.textShadowBlur || 0, g.shadowColor = u.textShadowColor || i.textShadowColor || "transparent", g.shadowOffsetX = u.textShadowOffsetX || i.textShadowOffsetX || 0, g.shadowOffsetY = u.textShadowOffsetY || i.textShadowOffsetY || 0), g.textAlign = s, g.textBaseline = "middle", g.font = e.font || Li, g.opacity = hs(u.opacity, i.opacity, 1), Od(g, u), x && (g.lineWidth = hs(u.lineWidth, i.lineWidth, _), g.lineDash = j(u.lineDash, i.lineDash), g.lineDashOffset = i.lineDashOffset || 0, g.stroke = x), b && (g.fill = b);
    var w = e.contentWidth, T = e.contentHeight;
    p.setBoundingRect(new lt(pa(g.x, w, g.textAlign), on(g.y, T, g.textBaseline), w, T));
  }, t.prototype._renderBackground = function(e, i, n, a, o, s) {
    var l = e.backgroundColor, u = e.borderWidth, h = e.borderColor, f = l && l.image, v = l && !f, c = e.borderRadius, d = this, p, g;
    if (v || e.lineHeight || u && h) {
      p = this._getOrCreateChild(_t), p.useStyle(p.createStyle()), p.style.fill = null;
      var m = p.shape;
      m.x = n, m.y = a, m.width = o, m.height = s, m.r = c, p.dirtyShape();
    }
    if (v) {
      var y = p.style;
      y.fill = l || null, y.fillOpacity = j(e.fillOpacity, 1);
    } else if (f) {
      g = this._getOrCreateChild(mr), g.onload = function() {
        d.dirtyStyle();
      };
      var _ = g.style;
      _.image = l.image, _.x = n, _.y = a, _.width = o, _.height = s;
    }
    if (u && h) {
      var y = p.style;
      y.lineWidth = u, y.stroke = h, y.strokeOpacity = j(e.strokeOpacity, 1), y.lineDash = e.borderDash, y.lineDashOffset = e.borderDashOffset || 0, p.strokeContainThreshold = 0, p.hasFill() && p.hasStroke() && (y.strokeFirst = !0, y.lineWidth *= 2);
    }
    var b = (p || g).style;
    b.shadowBlur = e.shadowBlur || 0, b.shadowColor = e.shadowColor || "transparent", b.shadowOffsetX = e.shadowOffsetX || 0, b.shadowOffsetY = e.shadowOffsetY || 0, b.opacity = hs(e.opacity, i.opacity, 1);
  }, t.makeFont = function(e) {
    var i = "";
    return OM(e) && (i = [
      e.fontStyle,
      e.fontWeight,
      EM(e.fontSize),
      e.fontFamily || "sans-serif"
    ].join(" ")), i && Ke(i) || e.textFont || e.font;
  }, t;
}(oo), RM = { left: !0, right: 1, center: 1 }, kM = { top: 1, bottom: 1, middle: 1 }, Ed = ["fontStyle", "fontWeight", "fontSize", "fontFamily"];
function EM(r) {
  return typeof r == "string" && (r.indexOf("px") !== -1 || r.indexOf("rem") !== -1 || r.indexOf("em") !== -1) ? r : isNaN(+r) ? sc + "px" : r + "px";
}
function Od(r, t) {
  for (var e = 0; e < Ed.length; e++) {
    var i = Ed[e], n = t[i];
    n != null && (r[i] = n);
  }
}
function OM(r) {
  return r.fontSize != null || r.fontFamily || r.fontWeight;
}
function NM(r) {
  return Nd(r), D(r.rich, Nd), r;
}
function Nd(r) {
  if (r) {
    r.font = At.makeFont(r);
    var t = r.align;
    t === "middle" && (t = "center"), r.align = t == null || RM[t] ? t : "left";
    var e = r.verticalAlign;
    e === "center" && (e = "middle"), r.verticalAlign = e == null || kM[e] ? e : "top";
    var i = r.padding;
    i && (r.padding = ky(r.padding));
  }
}
function Bd(r, t) {
  return r == null || t <= 0 || r === "transparent" || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
}
function zd(r) {
  return r == null || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
}
function Fd(r, t, e) {
  return t === "right" ? r - e[1] : t === "center" ? r + e[3] / 2 - e[1] / 2 : r + e[3];
}
function Vd(r) {
  var t = r.text;
  return t != null && (t += ""), t;
}
function Iu(r) {
  return !!(r.backgroundColor || r.lineHeight || r.borderWidth && r.borderColor);
}
var rt = yt(), BM = function(r, t, e, i) {
  if (i) {
    var n = rt(i);
    n.dataIndex = e, n.dataType = t, n.seriesIndex = r, n.ssrType = "chart", i.type === "group" && i.traverse(function(a) {
      var o = rt(a);
      o.seriesIndex = r, o.dataIndex = e, o.dataType = t, o.ssrType = "chart";
    });
  }
}, Hd = 1, $d = {}, w0 = yt(), wc = yt(), Mc = 0, gl = 1, ml = 2, ie = ["emphasis", "blur", "select"], zs = ["normal", "emphasis", "blur", "select"], zM = 10, FM = 9, Ci = "highlight", ms = "downplay", Ta = "select", ys = "unselect", Ca = "toggleSelect";
function Ui(r) {
  return r != null && r !== "none";
}
function yl(r, t, e) {
  r.onHoverStateChange && (r.hoverState || 0) !== e && r.onHoverStateChange(t), r.hoverState = e;
}
function M0(r) {
  yl(r, "emphasis", ml);
}
function T0(r) {
  r.hoverState === ml && yl(r, "normal", Mc);
}
function Tc(r) {
  yl(r, "blur", gl);
}
function C0(r) {
  r.hoverState === gl && yl(r, "normal", Mc);
}
function VM(r) {
  r.selected = !0;
}
function HM(r) {
  r.selected = !1;
}
function Gd(r, t, e) {
  t(r, e);
}
function yr(r, t, e) {
  Gd(r, t, e), r.isGroup && r.traverse(function(i) {
    Gd(i, t, e);
  });
}
function Wd(r, t) {
  switch (t) {
    case "emphasis":
      r.hoverState = ml;
      break;
    case "normal":
      r.hoverState = Mc;
      break;
    case "blur":
      r.hoverState = gl;
      break;
    case "select":
      r.selected = !0;
  }
}
function $M(r, t, e, i) {
  for (var n = r.style, a = {}, o = 0; o < t.length; o++) {
    var s = t[o], l = n[s];
    a[s] = l ?? (i && i[s]);
  }
  for (var o = 0; o < r.animators.length; o++) {
    var u = r.animators[o];
    u.__fromStateTransition && u.__fromStateTransition.indexOf(e) < 0 && u.targetName === "style" && u.saveTo(a, t);
  }
  return a;
}
function GM(r, t, e, i) {
  var n = e && ot(e, "select") >= 0, a = !1;
  if (r instanceof ft) {
    var o = w0(r), s = n && o.selectFill || o.normalFill, l = n && o.selectStroke || o.normalStroke;
    if (Ui(s) || Ui(l)) {
      i = i || {};
      var u = i.style || {};
      u.fill === "inherit" ? (a = !0, i = B({}, i), u = B({}, u), u.fill = s) : !Ui(u.fill) && Ui(s) ? (a = !0, i = B({}, i), u = B({}, u), u.fill = ld(s)) : !Ui(u.stroke) && Ui(l) && (a || (i = B({}, i), u = B({}, u)), u.stroke = ld(l)), i.style = u;
    }
  }
  if (i && i.z2 == null) {
    a || (i = B({}, i));
    var h = r.z2EmphasisLift;
    i.z2 = r.z2 + (h ?? zM);
  }
  return i;
}
function WM(r, t, e) {
  if (e && e.z2 == null) {
    e = B({}, e);
    var i = r.z2SelectLift;
    e.z2 = r.z2 + (i ?? FM);
  }
  return e;
}
function UM(r, t, e) {
  var i = ot(r.currentStates, t) >= 0, n = r.style.opacity, a = i ? null : $M(r, ["opacity"], t, {
    opacity: 1
  });
  e = e || {};
  var o = e.style || {};
  return o.opacity == null && (e = B({}, e), o = B({
    // Already being applied 'emphasis'. DON'T mul opacity multiple times.
    opacity: i ? n : a.opacity * 0.1
  }, o), e.style = o), e;
}
function Pu(r, t) {
  var e = this.states[r];
  if (this.style) {
    if (r === "emphasis")
      return GM(this, r, t, e);
    if (r === "blur")
      return UM(this, r, e);
    if (r === "select")
      return WM(this, r, e);
  }
  return e;
}
function YM(r) {
  r.stateProxy = Pu;
  var t = r.getTextContent(), e = r.getTextGuideLine();
  t && (t.stateProxy = Pu), e && (e.stateProxy = Pu);
}
function Ud(r, t) {
  !I0(r, t) && !r.__highByOuter && yr(r, M0);
}
function Yd(r, t) {
  !I0(r, t) && !r.__highByOuter && yr(r, T0);
}
function Ga(r, t) {
  r.__highByOuter |= 1 << (t || 0), yr(r, M0);
}
function Wa(r, t) {
  !(r.__highByOuter &= ~(1 << (t || 0))) && yr(r, T0);
}
function A0(r) {
  yr(r, Tc);
}
function Cc(r) {
  yr(r, C0);
}
function D0(r) {
  yr(r, VM);
}
function L0(r) {
  yr(r, HM);
}
function I0(r, t) {
  return r.__highDownSilentOnTouch && t.zrByTouch;
}
function P0(r) {
  var t = r.getModel(), e = [], i = [];
  t.eachComponent(function(n, a) {
    var o = wc(a), s = n === "series", l = s ? r.getViewOfSeriesModel(a) : r.getViewOfComponentModel(a);
    !s && i.push(l), o.isBlured && (l.group.traverse(function(u) {
      C0(u);
    }), s && e.push(a)), o.isBlured = !1;
  }), D(i, function(n) {
    n && n.toggleBlurSeries && n.toggleBlurSeries(e, !1, t);
  });
}
function lf(r, t, e, i) {
  var n = i.getModel();
  e = e || "coordinateSystem";
  function a(u, h) {
    for (var f = 0; f < h.length; f++) {
      var v = u.getItemGraphicEl(h[f]);
      v && Cc(v);
    }
  }
  if (r != null && !(!t || t === "none")) {
    var o = n.getSeriesByIndex(r), s = o.coordinateSystem;
    s && s.master && (s = s.master);
    var l = [];
    n.eachSeries(function(u) {
      var h = o === u, f = u.coordinateSystem;
      f && f.master && (f = f.master);
      var v = f && s ? f === s : h;
      if (!// Not blur other series if blurScope series
      (e === "series" && !h || e === "coordinateSystem" && !v || t === "series" && h)) {
        var c = i.getViewOfSeriesModel(u);
        if (c.group.traverse(function(g) {
          g.__highByOuter && h && t === "self" || Tc(g);
        }), ee(t))
          a(u.getData(), t);
        else if (U(t))
          for (var d = gt(t), p = 0; p < d.length; p++)
            a(u.getData(d[p]), t[d[p]]);
        l.push(u), wc(u).isBlured = !0;
      }
    }), n.eachComponent(function(u, h) {
      if (u !== "series") {
        var f = i.getViewOfComponentModel(h);
        f && f.toggleBlurSeries && f.toggleBlurSeries(l, !0, n);
      }
    });
  }
}
function uf(r, t, e) {
  if (!(r == null || t == null)) {
    var i = e.getModel().getComponent(r, t);
    if (i) {
      wc(i).isBlured = !0;
      var n = e.getViewOfComponentModel(i);
      !n || !n.focusBlurEnabled || n.group.traverse(function(a) {
        Tc(a);
      });
    }
  }
}
function XM(r, t, e) {
  var i = r.seriesIndex, n = r.getData(t.dataType);
  if (n) {
    var a = Ri(n, t);
    a = (z(a) ? a[0] : a) || 0;
    var o = n.getItemGraphicEl(a);
    if (!o)
      for (var s = n.count(), l = 0; !o && l < s; )
        o = n.getItemGraphicEl(l++);
    if (o) {
      var u = rt(o);
      lf(i, u.focus, u.blurScope, e);
    } else {
      var h = r.get(["emphasis", "focus"]), f = r.get(["emphasis", "blurScope"]);
      h != null && lf(i, h, f, e);
    }
  }
}
function Ac(r, t, e, i) {
  var n = {
    focusSelf: !1,
    dispatchers: null
  };
  if (r == null || r === "series" || t == null || e == null)
    return n;
  var a = i.getModel().getComponent(r, t);
  if (!a)
    return n;
  var o = i.getViewOfComponentModel(a);
  if (!o || !o.findHighDownDispatchers)
    return n;
  for (var s = o.findHighDownDispatchers(e), l, u = 0; u < s.length; u++)
    if (rt(s[u]).focus === "self") {
      l = !0;
      break;
    }
  return {
    focusSelf: l,
    dispatchers: s
  };
}
function ZM(r, t, e) {
  var i = rt(r), n = Ac(i.componentMainType, i.componentIndex, i.componentHighDownName, e), a = n.dispatchers, o = n.focusSelf;
  a ? (o && uf(i.componentMainType, i.componentIndex, e), D(a, function(s) {
    return Ud(s, t);
  })) : (lf(i.seriesIndex, i.focus, i.blurScope, e), i.focus === "self" && uf(i.componentMainType, i.componentIndex, e), Ud(r, t));
}
function qM(r, t, e) {
  P0(e);
  var i = rt(r), n = Ac(i.componentMainType, i.componentIndex, i.componentHighDownName, e).dispatchers;
  n ? D(n, function(a) {
    return Yd(a, t);
  }) : Yd(r, t);
}
function KM(r, t, e) {
  if (cf(t)) {
    var i = t.dataType, n = r.getData(i), a = Ri(n, t);
    z(a) || (a = [a]), r[t.type === Ca ? "toggleSelect" : t.type === Ta ? "select" : "unselect"](a, i);
  }
}
function Xd(r) {
  var t = r.getAllData();
  D(t, function(e) {
    var i = e.data, n = e.type;
    i.eachItemGraphicEl(function(a, o) {
      r.isSelected(o, n) ? D0(a) : L0(a);
    });
  });
}
function QM(r) {
  var t = [];
  return r.eachSeries(function(e) {
    var i = e.getAllData();
    D(i, function(n) {
      n.data;
      var a = n.type, o = e.getSelectedDataIndices();
      if (o.length > 0) {
        var s = {
          dataIndex: o,
          seriesIndex: e.seriesIndex
        };
        a != null && (s.dataType = a), t.push(s);
      }
    });
  }), t;
}
function Fs(r, t, e) {
  Dc(r, !0), yr(r, YM), JM(r, t, e);
}
function jM(r) {
  Dc(r, !1);
}
function Ua(r, t, e, i) {
  i ? jM(r) : Fs(r, t, e);
}
function JM(r, t, e) {
  var i = rt(r);
  t != null ? (i.focus = t, i.blurScope = e) : i.focus && (i.focus = null);
}
var Zd = ["emphasis", "blur", "select"], tT = {
  itemStyle: "getItemStyle",
  lineStyle: "getLineStyle",
  areaStyle: "getAreaStyle"
};
function hf(r, t, e, i) {
  e = e || "itemStyle";
  for (var n = 0; n < Zd.length; n++) {
    var a = Zd[n], o = t.getModel([a, e]), s = r.ensureState(a);
    s.style = o[tT[e]]();
  }
}
function Dc(r, t) {
  var e = t === !1, i = r;
  r.highDownSilentOnTouch && (i.__highDownSilentOnTouch = r.highDownSilentOnTouch), (!e || i.__highDownDispatcher) && (i.__highByOuter = i.__highByOuter || 0, i.__highDownDispatcher = !e);
}
function ff(r) {
  return !!(r && r.__highDownDispatcher);
}
function eT(r) {
  var t = $d[r];
  return t == null && Hd <= 32 && (t = $d[r] = Hd++), t;
}
function cf(r) {
  var t = r.type;
  return t === Ta || t === ys || t === Ca;
}
function qd(r) {
  var t = r.type;
  return t === Ci || t === ms;
}
function rT(r) {
  var t = w0(r);
  t.normalFill = r.style.fill, t.normalStroke = r.style.stroke;
  var e = r.states.select || {};
  t.selectFill = e.style && e.style.fill || null, t.selectStroke = e.style && e.style.stroke || null;
}
var Yi = $r.CMD, iT = [[], [], []], Kd = Math.sqrt, nT = Math.atan2;
function aT(r, t) {
  if (t) {
    var e = r.data, i = r.len(), n, a, o, s, l, u, h = Yi.M, f = Yi.C, v = Yi.L, c = Yi.R, d = Yi.A, p = Yi.Q;
    for (o = 0, s = 0; o < i; ) {
      switch (n = e[o++], s = o, a = 0, n) {
        case h:
          a = 1;
          break;
        case v:
          a = 1;
          break;
        case f:
          a = 3;
          break;
        case p:
          a = 2;
          break;
        case d:
          var g = t[4], m = t[5], y = Kd(t[0] * t[0] + t[1] * t[1]), _ = Kd(t[2] * t[2] + t[3] * t[3]), b = nT(-t[1] / _, t[0] / y);
          e[o] *= y, e[o++] += g, e[o] *= _, e[o++] += m, e[o++] *= y, e[o++] *= _, e[o++] += b, e[o++] += b, o += 2, s = o;
          break;
        case c:
          u[0] = e[o++], u[1] = e[o++], we(u, u, t), e[s++] = u[0], e[s++] = u[1], u[0] += e[o++], u[1] += e[o++], we(u, u, t), e[s++] = u[0], e[s++] = u[1];
      }
      for (l = 0; l < a; l++) {
        var x = iT[l];
        x[0] = e[o++], x[1] = e[o++], we(x, x, t), e[s++] = x[0], e[s++] = x[1];
      }
    }
    r.increaseVersion();
  }
}
var Ru = Math.sqrt, Lo = Math.sin, Io = Math.cos, Zn = Math.PI;
function Qd(r) {
  return Math.sqrt(r[0] * r[0] + r[1] * r[1]);
}
function vf(r, t) {
  return (r[0] * t[0] + r[1] * t[1]) / (Qd(r) * Qd(t));
}
function jd(r, t) {
  return (r[0] * t[1] < r[1] * t[0] ? -1 : 1) * Math.acos(vf(r, t));
}
function Jd(r, t, e, i, n, a, o, s, l, u, h) {
  var f = l * (Zn / 180), v = Io(f) * (r - e) / 2 + Lo(f) * (t - i) / 2, c = -1 * Lo(f) * (r - e) / 2 + Io(f) * (t - i) / 2, d = v * v / (o * o) + c * c / (s * s);
  d > 1 && (o *= Ru(d), s *= Ru(d));
  var p = (n === a ? -1 : 1) * Ru((o * o * (s * s) - o * o * (c * c) - s * s * (v * v)) / (o * o * (c * c) + s * s * (v * v))) || 0, g = p * o * c / s, m = p * -s * v / o, y = (r + e) / 2 + Io(f) * g - Lo(f) * m, _ = (t + i) / 2 + Lo(f) * g + Io(f) * m, b = jd([1, 0], [(v - g) / o, (c - m) / s]), x = [(v - g) / o, (c - m) / s], S = [(-1 * v - g) / o, (-1 * c - m) / s], w = jd(x, S);
  if (vf(x, S) <= -1 && (w = Zn), vf(x, S) >= 1 && (w = 0), w < 0) {
    var T = Math.round(w / Zn * 1e6) / 1e6;
    w = Zn * 2 + T % 2 * Zn;
  }
  h.addData(u, y, _, o, s, b, w, f, a);
}
var oT = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/ig, sT = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
function lT(r) {
  var t = new $r();
  if (!r)
    return t;
  var e = 0, i = 0, n = e, a = i, o, s = $r.CMD, l = r.match(oT);
  if (!l)
    return t;
  for (var u = 0; u < l.length; u++) {
    for (var h = l[u], f = h.charAt(0), v = void 0, c = h.match(sT) || [], d = c.length, p = 0; p < d; p++)
      c[p] = parseFloat(c[p]);
    for (var g = 0; g < d; ) {
      var m = void 0, y = void 0, _ = void 0, b = void 0, x = void 0, S = void 0, w = void 0, T = e, A = i, L = void 0, M = void 0;
      switch (f) {
        case "l":
          e += c[g++], i += c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "L":
          e = c[g++], i = c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "m":
          e += c[g++], i += c[g++], v = s.M, t.addData(v, e, i), n = e, a = i, f = "l";
          break;
        case "M":
          e = c[g++], i = c[g++], v = s.M, t.addData(v, e, i), n = e, a = i, f = "L";
          break;
        case "h":
          e += c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "H":
          e = c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "v":
          i += c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "V":
          i = c[g++], v = s.L, t.addData(v, e, i);
          break;
        case "C":
          v = s.C, t.addData(v, c[g++], c[g++], c[g++], c[g++], c[g++], c[g++]), e = c[g - 2], i = c[g - 1];
          break;
        case "c":
          v = s.C, t.addData(v, c[g++] + e, c[g++] + i, c[g++] + e, c[g++] + i, c[g++] + e, c[g++] + i), e += c[g - 2], i += c[g - 1];
          break;
        case "S":
          m = e, y = i, L = t.len(), M = t.data, o === s.C && (m += e - M[L - 4], y += i - M[L - 3]), v = s.C, T = c[g++], A = c[g++], e = c[g++], i = c[g++], t.addData(v, m, y, T, A, e, i);
          break;
        case "s":
          m = e, y = i, L = t.len(), M = t.data, o === s.C && (m += e - M[L - 4], y += i - M[L - 3]), v = s.C, T = e + c[g++], A = i + c[g++], e += c[g++], i += c[g++], t.addData(v, m, y, T, A, e, i);
          break;
        case "Q":
          T = c[g++], A = c[g++], e = c[g++], i = c[g++], v = s.Q, t.addData(v, T, A, e, i);
          break;
        case "q":
          T = c[g++] + e, A = c[g++] + i, e += c[g++], i += c[g++], v = s.Q, t.addData(v, T, A, e, i);
          break;
        case "T":
          m = e, y = i, L = t.len(), M = t.data, o === s.Q && (m += e - M[L - 4], y += i - M[L - 3]), e = c[g++], i = c[g++], v = s.Q, t.addData(v, m, y, e, i);
          break;
        case "t":
          m = e, y = i, L = t.len(), M = t.data, o === s.Q && (m += e - M[L - 4], y += i - M[L - 3]), e += c[g++], i += c[g++], v = s.Q, t.addData(v, m, y, e, i);
          break;
        case "A":
          _ = c[g++], b = c[g++], x = c[g++], S = c[g++], w = c[g++], T = e, A = i, e = c[g++], i = c[g++], v = s.A, Jd(T, A, e, i, S, w, _, b, x, v, t);
          break;
        case "a":
          _ = c[g++], b = c[g++], x = c[g++], S = c[g++], w = c[g++], T = e, A = i, e += c[g++], i += c[g++], v = s.A, Jd(T, A, e, i, S, w, _, b, x, v, t);
          break;
      }
    }
    (f === "z" || f === "Z") && (v = s.Z, t.addData(v), e = n, i = a), o = v;
  }
  return t.toStatic(), t;
}
var R0 = function(r) {
  O(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.applyTransform = function(e) {
  }, t;
}(ft);
function k0(r) {
  return r.setData != null;
}
function E0(r, t) {
  var e = lT(r), i = B({}, t);
  return i.buildPath = function(n) {
    if (k0(n)) {
      n.setData(e.data);
      var a = n.getContext();
      a && n.rebuildPath(a, 1);
    } else {
      var a = n;
      e.rebuildPath(a, 1);
    }
  }, i.applyTransform = function(n) {
    aT(e, n), this.dirtyShape();
  }, i;
}
function uT(r, t) {
  return new R0(E0(r, t));
}
function hT(r, t) {
  var e = E0(r, t), i = function(n) {
    O(a, n);
    function a(o) {
      var s = n.call(this, o) || this;
      return s.applyTransform = e.applyTransform, s.buildPath = e.buildPath, s;
    }
    return a;
  }(R0);
  return i;
}
function fT(r, t) {
  for (var e = [], i = r.length, n = 0; n < i; n++) {
    var a = r[n];
    e.push(a.getUpdatedPathProxy(!0));
  }
  var o = new ft(t);
  return o.createPathProxy(), o.buildPath = function(s) {
    if (k0(s)) {
      s.appendPath(e);
      var l = s.getContext();
      l && s.rebuildPath(l, 1);
    }
  }, o;
}
var cT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0;
  }
  return r;
}(), _l = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new cT();
  }, t.prototype.buildPath = function(e, i) {
    e.moveTo(i.cx + i.r, i.cy), e.arc(i.cx, i.cy, i.r, 0, Math.PI * 2);
  }, t;
}(ft);
_l.prototype.type = "circle";
var vT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.rx = 0, this.ry = 0;
  }
  return r;
}(), Lc = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new vT();
  }, t.prototype.buildPath = function(e, i) {
    var n = 0.5522848, a = i.cx, o = i.cy, s = i.rx, l = i.ry, u = s * n, h = l * n;
    e.moveTo(a - s, o), e.bezierCurveTo(a - s, o - h, a - u, o - l, a, o - l), e.bezierCurveTo(a + u, o - l, a + s, o - h, a + s, o), e.bezierCurveTo(a + s, o + h, a + u, o + l, a, o + l), e.bezierCurveTo(a - u, o + l, a - s, o + h, a - s, o), e.closePath();
  }, t;
}(ft);
Lc.prototype.type = "ellipse";
var O0 = Math.PI, ku = O0 * 2, ni = Math.sin, Xi = Math.cos, dT = Math.acos, Bt = Math.atan2, tp = Math.abs, Aa = Math.sqrt, ga = Math.max, Xe = Math.min, Ie = 1e-4;
function pT(r, t, e, i, n, a, o, s) {
  var l = e - r, u = i - t, h = o - n, f = s - a, v = f * l - h * u;
  if (!(v * v < Ie))
    return v = (h * (t - a) - f * (r - n)) / v, [r + v * l, t + v * u];
}
function Po(r, t, e, i, n, a, o) {
  var s = r - e, l = t - i, u = (o ? a : -a) / Aa(s * s + l * l), h = u * l, f = -u * s, v = r + h, c = t + f, d = e + h, p = i + f, g = (v + d) / 2, m = (c + p) / 2, y = d - v, _ = p - c, b = y * y + _ * _, x = n - a, S = v * p - d * c, w = (_ < 0 ? -1 : 1) * Aa(ga(0, x * x * b - S * S)), T = (S * _ - y * w) / b, A = (-S * y - _ * w) / b, L = (S * _ + y * w) / b, M = (-S * y + _ * w) / b, C = T - g, I = A - m, P = L - g, R = M - m;
  return C * C + I * I > P * P + R * R && (T = L, A = M), {
    cx: T,
    cy: A,
    x0: -h,
    y0: -f,
    x1: T * (n / x - 1),
    y1: A * (n / x - 1)
  };
}
function gT(r) {
  var t;
  if (z(r)) {
    var e = r.length;
    if (!e)
      return r;
    e === 1 ? t = [r[0], r[0], 0, 0] : e === 2 ? t = [r[0], r[0], r[1], r[1]] : e === 3 ? t = r.concat(r[2]) : t = r;
  } else
    t = [r, r, r, r];
  return t;
}
function mT(r, t) {
  var e, i = ga(t.r, 0), n = ga(t.r0 || 0, 0), a = i > 0, o = n > 0;
  if (!(!a && !o)) {
    if (a || (i = n, n = 0), n > i) {
      var s = i;
      i = n, n = s;
    }
    var l = t.startAngle, u = t.endAngle;
    if (!(isNaN(l) || isNaN(u))) {
      var h = t.cx, f = t.cy, v = !!t.clockwise, c = tp(u - l), d = c > ku && c % ku;
      if (d > Ie && (c = d), !(i > Ie))
        r.moveTo(h, f);
      else if (c > ku - Ie)
        r.moveTo(h + i * Xi(l), f + i * ni(l)), r.arc(h, f, i, l, u, !v), n > Ie && (r.moveTo(h + n * Xi(u), f + n * ni(u)), r.arc(h, f, n, u, l, v));
      else {
        var p = void 0, g = void 0, m = void 0, y = void 0, _ = void 0, b = void 0, x = void 0, S = void 0, w = void 0, T = void 0, A = void 0, L = void 0, M = void 0, C = void 0, I = void 0, P = void 0, R = i * Xi(l), k = i * ni(l), F = n * Xi(u), N = n * ni(u), E = c > Ie;
        if (E) {
          var Y = t.cornerRadius;
          Y && (e = gT(Y), p = e[0], g = e[1], m = e[2], y = e[3]);
          var V = tp(i - n) / 2;
          if (_ = Xe(V, m), b = Xe(V, y), x = Xe(V, p), S = Xe(V, g), A = w = ga(_, b), L = T = ga(x, S), (w > Ie || T > Ie) && (M = i * Xi(u), C = i * ni(u), I = n * Xi(l), P = n * ni(l), c < O0)) {
            var J = pT(R, k, I, P, M, C, F, N);
            if (J) {
              var st = R - J[0], vt = k - J[1], dt = M - J[0], Xt = C - J[1], kt = 1 / ni(dT((st * dt + vt * Xt) / (Aa(st * st + vt * vt) * Aa(dt * dt + Xt * Xt))) / 2), fe = Aa(J[0] * J[0] + J[1] * J[1]);
              A = Xe(w, (i - fe) / (kt + 1)), L = Xe(T, (n - fe) / (kt - 1));
            }
          }
        }
        if (!E)
          r.moveTo(h + R, f + k);
        else if (A > Ie) {
          var Et = Xe(m, A), Lt = Xe(y, A), q = Po(I, P, R, k, i, Et, v), et = Po(M, C, F, N, i, Lt, v);
          r.moveTo(h + q.cx + q.x0, f + q.cy + q.y0), A < w && Et === Lt ? r.arc(h + q.cx, f + q.cy, A, Bt(q.y0, q.x0), Bt(et.y0, et.x0), !v) : (Et > 0 && r.arc(h + q.cx, f + q.cy, Et, Bt(q.y0, q.x0), Bt(q.y1, q.x1), !v), r.arc(h, f, i, Bt(q.cy + q.y1, q.cx + q.x1), Bt(et.cy + et.y1, et.cx + et.x1), !v), Lt > 0 && r.arc(h + et.cx, f + et.cy, Lt, Bt(et.y1, et.x1), Bt(et.y0, et.x0), !v));
        } else
          r.moveTo(h + R, f + k), r.arc(h, f, i, l, u, !v);
        if (!(n > Ie) || !E)
          r.lineTo(h + F, f + N);
        else if (L > Ie) {
          var Et = Xe(p, L), Lt = Xe(g, L), q = Po(F, N, M, C, n, -Lt, v), et = Po(R, k, I, P, n, -Et, v);
          r.lineTo(h + q.cx + q.x0, f + q.cy + q.y0), L < T && Et === Lt ? r.arc(h + q.cx, f + q.cy, L, Bt(q.y0, q.x0), Bt(et.y0, et.x0), !v) : (Lt > 0 && r.arc(h + q.cx, f + q.cy, Lt, Bt(q.y0, q.x0), Bt(q.y1, q.x1), !v), r.arc(h, f, n, Bt(q.cy + q.y1, q.cx + q.x1), Bt(et.cy + et.y1, et.cx + et.x1), v), Et > 0 && r.arc(h + et.cx, f + et.cy, Et, Bt(et.y1, et.x1), Bt(et.y0, et.x0), !v));
        } else
          r.lineTo(h + F, f + N), r.arc(h, f, n, u, l, v);
      }
      r.closePath();
    }
  }
}
var yT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0, this.cornerRadius = 0;
  }
  return r;
}(), kn = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new yT();
  }, t.prototype.buildPath = function(e, i) {
    mT(e, i);
  }, t.prototype.isZeroArea = function() {
    return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
  }, t;
}(ft);
kn.prototype.type = "sector";
var _T = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0, this.r0 = 0;
  }
  return r;
}(), Ic = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new _T();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.cx, a = i.cy, o = Math.PI * 2;
    e.moveTo(n + i.r, a), e.arc(n, a, i.r, 0, o, !1), e.moveTo(n + i.r0, a), e.arc(n, a, i.r0, 0, o, !0);
  }, t;
}(ft);
Ic.prototype.type = "ring";
function bT(r, t, e, i) {
  var n = [], a = [], o = [], s = [], l, u, h, f;
  if (i) {
    h = [1 / 0, 1 / 0], f = [-1 / 0, -1 / 0];
    for (var v = 0, c = r.length; v < c; v++)
      ln(h, h, r[v]), un(f, f, r[v]);
    ln(h, h, i[0]), un(f, f, i[1]);
  }
  for (var v = 0, c = r.length; v < c; v++) {
    var d = r[v];
    if (e)
      l = r[v ? v - 1 : c - 1], u = r[(v + 1) % c];
    else if (v === 0 || v === c - 1) {
      n.push(nx(r[v]));
      continue;
    } else
      l = r[v - 1], u = r[v + 1];
    By(a, u, l), Zl(a, a, t);
    var p = Hh(d, l), g = Hh(d, u), m = p + g;
    m !== 0 && (p /= m, g /= m), Zl(o, a, -p), Zl(s, a, g);
    var y = Uv([], d, o), _ = Uv([], d, s);
    i && (un(y, y, h), ln(y, y, f), un(_, _, h), ln(_, _, f)), n.push(y), n.push(_);
  }
  return e && n.push(n.shift()), n;
}
function N0(r, t, e) {
  var i = t.smooth, n = t.points;
  if (n && n.length >= 2) {
    if (i) {
      var a = bT(n, i, e, t.smoothConstraint);
      r.moveTo(n[0][0], n[0][1]);
      for (var o = n.length, s = 0; s < (e ? o : o - 1); s++) {
        var l = a[s * 2], u = a[s * 2 + 1], h = n[(s + 1) % o];
        r.bezierCurveTo(l[0], l[1], u[0], u[1], h[0], h[1]);
      }
    } else {
      r.moveTo(n[0][0], n[0][1]);
      for (var s = 1, f = n.length; s < f; s++)
        r.lineTo(n[s][0], n[s][1]);
    }
    e && r.closePath();
  }
}
var ST = /* @__PURE__ */ function() {
  function r() {
    this.points = null, this.smooth = 0, this.smoothConstraint = null;
  }
  return r;
}(), so = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new ST();
  }, t.prototype.buildPath = function(e, i) {
    N0(e, i, !0);
  }, t;
}(ft);
so.prototype.type = "polygon";
var xT = /* @__PURE__ */ function() {
  function r() {
    this.points = null, this.percent = 1, this.smooth = 0, this.smoothConstraint = null;
  }
  return r;
}(), lo = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new xT();
  }, t.prototype.buildPath = function(e, i) {
    N0(e, i, !1);
  }, t;
}(ft);
lo.prototype.type = "polyline";
var wT = {}, MT = /* @__PURE__ */ function() {
  function r() {
    this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.percent = 1;
  }
  return r;
}(), gr = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new MT();
  }, t.prototype.buildPath = function(e, i) {
    var n, a, o, s;
    if (this.subPixelOptimize) {
      var l = S0(wT, i, this.style);
      n = l.x1, a = l.y1, o = l.x2, s = l.y2;
    } else
      n = i.x1, a = i.y1, o = i.x2, s = i.y2;
    var u = i.percent;
    u !== 0 && (e.moveTo(n, a), u < 1 && (o = n * (1 - u) + o * u, s = a * (1 - u) + s * u), e.lineTo(o, s));
  }, t.prototype.pointAt = function(e) {
    var i = this.shape;
    return [
      i.x1 * (1 - e) + i.x2 * e,
      i.y1 * (1 - e) + i.y2 * e
    ];
  }, t;
}(ft);
gr.prototype.type = "line";
var Zt = [], TT = /* @__PURE__ */ function() {
  function r() {
    this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.cpx1 = 0, this.cpy1 = 0, this.percent = 1;
  }
  return r;
}();
function ep(r, t, e) {
  var i = r.cpx2, n = r.cpy2;
  return i != null || n != null ? [
    (e ? id : Dt)(r.x1, r.cpx1, r.cpx2, r.x2, t),
    (e ? id : Dt)(r.y1, r.cpy1, r.cpy2, r.y2, t)
  ] : [
    (e ? nd : Vt)(r.x1, r.cpx1, r.x2, t),
    (e ? nd : Vt)(r.y1, r.cpy1, r.y2, t)
  ];
}
var bl = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new TT();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.x1, a = i.y1, o = i.x2, s = i.y2, l = i.cpx1, u = i.cpy1, h = i.cpx2, f = i.cpy2, v = i.percent;
    v !== 0 && (e.moveTo(n, a), h == null || f == null ? (v < 1 && (Ps(n, l, o, v, Zt), l = Zt[1], o = Zt[2], Ps(a, u, s, v, Zt), u = Zt[1], s = Zt[2]), e.quadraticCurveTo(l, u, o, s)) : (v < 1 && (Is(n, l, h, o, v, Zt), l = Zt[1], h = Zt[2], o = Zt[3], Is(a, u, f, s, v, Zt), u = Zt[1], f = Zt[2], s = Zt[3]), e.bezierCurveTo(l, u, h, f, o, s)));
  }, t.prototype.pointAt = function(e) {
    return ep(this.shape, e, !1);
  }, t.prototype.tangentAt = function(e) {
    var i = ep(this.shape, e, !0);
    return cc(i, i);
  }, t;
}(ft);
bl.prototype.type = "bezier-curve";
var CT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
  }
  return r;
}(), Sl = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultStyle = function() {
    return {
      stroke: "#000",
      fill: null
    };
  }, t.prototype.getDefaultShape = function() {
    return new CT();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.cx, a = i.cy, o = Math.max(i.r, 0), s = i.startAngle, l = i.endAngle, u = i.clockwise, h = Math.cos(s), f = Math.sin(s);
    e.moveTo(h * o + n, f * o + a), e.arc(n, a, o, s, l, !u);
  }, t;
}(ft);
Sl.prototype.type = "arc";
var AT = function(r) {
  O(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.type = "compound", e;
  }
  return t.prototype._updatePathDirty = function() {
    for (var e = this.shape.paths, i = this.shapeChanged(), n = 0; n < e.length; n++)
      i = i || e[n].shapeChanged();
    i && this.dirtyShape();
  }, t.prototype.beforeBrush = function() {
    this._updatePathDirty();
    for (var e = this.shape.paths || [], i = this.getGlobalScale(), n = 0; n < e.length; n++)
      e[n].path || e[n].createPathProxy(), e[n].path.setScale(i[0], i[1], e[n].segmentIgnoreThreshold);
  }, t.prototype.buildPath = function(e, i) {
    for (var n = i.paths || [], a = 0; a < n.length; a++)
      n[a].buildPath(e, n[a].shape, !0);
  }, t.prototype.afterBrush = function() {
    for (var e = this.shape.paths || [], i = 0; i < e.length; i++)
      e[i].pathUpdated();
  }, t.prototype.getBoundingRect = function() {
    return this._updatePathDirty.call(this), ft.prototype.getBoundingRect.call(this);
  }, t;
}(ft), B0 = function() {
  function r(t) {
    this.colorStops = t || [];
  }
  return r.prototype.addColorStop = function(t, e) {
    this.colorStops.push({
      offset: t,
      color: e
    });
  }, r;
}(), Pc = function(r) {
  O(t, r);
  function t(e, i, n, a, o, s) {
    var l = r.call(this, o) || this;
    return l.x = e ?? 0, l.y = i ?? 0, l.x2 = n ?? 1, l.y2 = a ?? 0, l.type = "linear", l.global = s || !1, l;
  }
  return t;
}(B0), DT = function(r) {
  O(t, r);
  function t(e, i, n, a, o) {
    var s = r.call(this, a) || this;
    return s.x = e ?? 0.5, s.y = i ?? 0.5, s.r = n ?? 0.5, s.type = "radial", s.global = o || !1, s;
  }
  return t;
}(B0), ai = [0, 0], oi = [0, 0], Ro = new tt(), ko = new tt(), Vs = function() {
  function r(t, e) {
    this._corners = [], this._axes = [], this._origin = [0, 0];
    for (var i = 0; i < 4; i++)
      this._corners[i] = new tt();
    for (var i = 0; i < 2; i++)
      this._axes[i] = new tt();
    t && this.fromBoundingRect(t, e);
  }
  return r.prototype.fromBoundingRect = function(t, e) {
    var i = this._corners, n = this._axes, a = t.x, o = t.y, s = a + t.width, l = o + t.height;
    if (i[0].set(a, o), i[1].set(s, o), i[2].set(s, l), i[3].set(a, l), e)
      for (var u = 0; u < 4; u++)
        i[u].transform(e);
    tt.sub(n[0], i[1], i[0]), tt.sub(n[1], i[3], i[0]), n[0].normalize(), n[1].normalize();
    for (var u = 0; u < 2; u++)
      this._origin[u] = n[u].dot(i[0]);
  }, r.prototype.intersect = function(t, e) {
    var i = !0, n = !e;
    return Ro.set(1 / 0, 1 / 0), ko.set(0, 0), !this._intersectCheckOneSide(this, t, Ro, ko, n, 1) && (i = !1, n) || !this._intersectCheckOneSide(t, this, Ro, ko, n, -1) && (i = !1, n) || n || tt.copy(e, i ? Ro : ko), i;
  }, r.prototype._intersectCheckOneSide = function(t, e, i, n, a, o) {
    for (var s = !0, l = 0; l < 2; l++) {
      var u = this._axes[l];
      if (this._getProjMinMaxOnAxis(l, t._corners, ai), this._getProjMinMaxOnAxis(l, e._corners, oi), ai[1] < oi[0] || ai[0] > oi[1]) {
        if (s = !1, a)
          return s;
        var h = Math.abs(oi[0] - ai[1]), f = Math.abs(ai[0] - oi[1]);
        Math.min(h, f) > n.len() && (h < f ? tt.scale(n, u, -h * o) : tt.scale(n, u, f * o));
      } else if (i) {
        var h = Math.abs(oi[0] - ai[1]), f = Math.abs(ai[0] - oi[1]);
        Math.min(h, f) < i.len() && (h < f ? tt.scale(i, u, h * o) : tt.scale(i, u, -f * o));
      }
    }
    return s;
  }, r.prototype._getProjMinMaxOnAxis = function(t, e, i) {
    for (var n = this._axes[t], a = this._origin, o = e[0].dot(n) + a[t], s = o, l = o, u = 1; u < e.length; u++) {
      var h = e[u].dot(n) + a[t];
      s = Math.min(h, s), l = Math.max(h, l);
    }
    i[0] = s, i[1] = l;
  }, r;
}(), LT = [], IT = function(r) {
  O(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.notClear = !0, e.incremental = !0, e._displayables = [], e._temporaryDisplayables = [], e._cursor = 0, e;
  }
  return t.prototype.traverse = function(e, i) {
    e.call(i, this);
  }, t.prototype.useStyle = function() {
    this.style = {};
  }, t.prototype.getCursor = function() {
    return this._cursor;
  }, t.prototype.innerAfterBrush = function() {
    this._cursor = this._displayables.length;
  }, t.prototype.clearDisplaybles = function() {
    this._displayables = [], this._temporaryDisplayables = [], this._cursor = 0, this.markRedraw(), this.notClear = !1;
  }, t.prototype.clearTemporalDisplayables = function() {
    this._temporaryDisplayables = [];
  }, t.prototype.addDisplayable = function(e, i) {
    i ? this._temporaryDisplayables.push(e) : this._displayables.push(e), this.markRedraw();
  }, t.prototype.addDisplayables = function(e, i) {
    i = i || !1;
    for (var n = 0; n < e.length; n++)
      this.addDisplayable(e[n], i);
  }, t.prototype.getDisplayables = function() {
    return this._displayables;
  }, t.prototype.getTemporalDisplayables = function() {
    return this._temporaryDisplayables;
  }, t.prototype.eachPendingDisplayable = function(e) {
    for (var i = this._cursor; i < this._displayables.length; i++)
      e && e(this._displayables[i]);
    for (var i = 0; i < this._temporaryDisplayables.length; i++)
      e && e(this._temporaryDisplayables[i]);
  }, t.prototype.update = function() {
    this.updateTransform();
    for (var e = this._cursor; e < this._displayables.length; e++) {
      var i = this._displayables[e];
      i.parent = this, i.update(), i.parent = null;
    }
    for (var e = 0; e < this._temporaryDisplayables.length; e++) {
      var i = this._temporaryDisplayables[e];
      i.parent = this, i.update(), i.parent = null;
    }
  }, t.prototype.getBoundingRect = function() {
    if (!this._rect) {
      for (var e = new lt(1 / 0, 1 / 0, -1 / 0, -1 / 0), i = 0; i < this._displayables.length; i++) {
        var n = this._displayables[i], a = n.getBoundingRect().clone();
        n.needLocalTransform() && a.applyTransform(n.getLocalTransform(LT)), e.union(a);
      }
      this._rect = e;
    }
    return this._rect;
  }, t.prototype.contain = function(e, i) {
    var n = this.transformCoordToLocal(e, i), a = this.getBoundingRect();
    if (a.contain(n[0], n[1]))
      for (var o = 0; o < this._displayables.length; o++) {
        var s = this._displayables[o];
        if (s.contain(e, i))
          return !0;
      }
    return !1;
  }, t;
}(oo), PT = yt();
function RT(r, t, e, i, n) {
  var a;
  if (t && t.ecModel) {
    var o = t.ecModel.getUpdatePayload();
    a = o && o.animation;
  }
  var s = t && t.isAnimationEnabled(), l = r === "update";
  if (s) {
    var u = void 0, h = void 0, f = void 0;
    i ? (u = j(i.duration, 200), h = j(i.easing, "cubicOut"), f = 0) : (u = t.getShallow(l ? "animationDurationUpdate" : "animationDuration"), h = t.getShallow(l ? "animationEasingUpdate" : "animationEasing"), f = t.getShallow(l ? "animationDelayUpdate" : "animationDelay")), a && (a.duration != null && (u = a.duration), a.easing != null && (h = a.easing), a.delay != null && (f = a.delay)), X(f) && (f = f(e, n)), X(u) && (u = u(e));
    var v = {
      duration: u || 0,
      delay: f,
      easing: h
    };
    return v;
  } else
    return null;
}
function Rc(r, t, e, i, n, a, o) {
  var s = !1, l;
  X(n) ? (o = a, a = n, n = null) : U(n) && (a = n.cb, o = n.during, s = n.isFrom, l = n.removeOpt, n = n.dataIndex);
  var u = r === "leave";
  u || t.stopAnimation("leave");
  var h = RT(r, i, n, u ? l || {} : null, i && i.getAnimationDelayParams ? i.getAnimationDelayParams(t, n) : null);
  if (h && h.duration > 0) {
    var f = h.duration, v = h.delay, c = h.easing, d = {
      duration: f,
      delay: v || 0,
      easing: c,
      done: a,
      force: !!a || !!o,
      // Set to final state in update/init animation.
      // So the post processing based on the path shape can be done correctly.
      setToFinal: !u,
      scope: r,
      during: o
    };
    s ? t.animateFrom(e, d) : t.animateTo(e, d);
  } else
    t.stopAnimation(), !s && t.attr(e), o && o(1), a && a();
}
function Nt(r, t, e, i, n, a) {
  Rc("update", r, t, e, i, n, a);
}
function ue(r, t, e, i, n, a) {
  Rc("enter", r, t, e, i, n, a);
}
function _n(r) {
  if (!r.__zr)
    return !0;
  for (var t = 0; t < r.animators.length; t++) {
    var e = r.animators[t];
    if (e.scope === "leave")
      return !0;
  }
  return !1;
}
function Hs(r, t, e, i, n, a) {
  _n(r) || Rc("leave", r, t, e, i, n, a);
}
function rp(r, t, e, i) {
  r.removeTextContent(), r.removeTextGuideLine(), Hs(r, {
    style: {
      opacity: 0
    }
  }, t, e, i);
}
function df(r, t, e) {
  function i() {
    r.parent && r.parent.remove(r);
  }
  r.isGroup ? r.traverse(function(n) {
    n.isGroup || rp(n, t, e, i);
  }) : rp(r, t, e, i);
}
function z0(r) {
  PT(r).oldStyle = r.style;
}
var $s = Math.max, Gs = Math.min, pf = {};
function kT(r) {
  return ft.extend(r);
}
var ET = hT;
function OT(r, t) {
  return ET(r, t);
}
function He(r, t) {
  pf[r] = t;
}
function NT(r) {
  if (pf.hasOwnProperty(r))
    return pf[r];
}
function kc(r, t, e, i) {
  var n = uT(r, t);
  return e && (i === "center" && (e = V0(e, n.getBoundingRect())), H0(n, e)), n;
}
function F0(r, t, e) {
  var i = new mr({
    style: {
      image: r,
      x: t.x,
      y: t.y,
      width: t.width,
      height: t.height
    },
    onload: function(n) {
      if (e === "center") {
        var a = {
          width: n.width,
          height: n.height
        };
        i.setStyle(V0(t, a));
      }
    }
  });
  return i;
}
function V0(r, t) {
  var e = t.width / t.height, i = r.height * e, n;
  i <= r.width ? n = r.height : (i = r.width, n = i / e);
  var a = r.x + r.width / 2, o = r.y + r.height / 2;
  return {
    x: a - i / 2,
    y: o - n / 2,
    width: i,
    height: n
  };
}
var BT = fT;
function H0(r, t) {
  if (r.applyTransform) {
    var e = r.getBoundingRect(), i = e.calculateTransform(t);
    r.applyTransform(i);
  }
}
function Ya(r, t) {
  return S0(r, r, {
    lineWidth: t
  }), r;
}
function zT(r) {
  return x0(r.shape, r.shape, r.style), r;
}
var FT = yi;
function Da(r, t) {
  for (var e = dc([]); r && r !== t; )
    mn(e, r.getLocalTransform(), e), r = r.parent;
  return e;
}
function Fr(r, t, e) {
  return t && !ee(t) && (t = fl.getLocalTransform(t)), e && (t = hl([], t)), we([], r, t);
}
function Ec(r, t, e) {
  var i = t[4] === 0 || t[5] === 0 || t[0] === 0 ? 1 : Math.abs(2 * t[4] / t[0]), n = t[4] === 0 || t[5] === 0 || t[2] === 0 ? 1 : Math.abs(2 * t[4] / t[2]), a = [r === "left" ? -i : r === "right" ? i : 0, r === "top" ? -n : r === "bottom" ? n : 0];
  return a = Fr(a, t, e), Math.abs(a[0]) > Math.abs(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
}
function ip(r) {
  return !r.isGroup;
}
function VT(r) {
  return r.shape != null;
}
function $0(r, t, e) {
  if (!r || !t)
    return;
  function i(o) {
    var s = {};
    return o.traverse(function(l) {
      ip(l) && l.anid && (s[l.anid] = l);
    }), s;
  }
  function n(o) {
    var s = {
      x: o.x,
      y: o.y,
      rotation: o.rotation
    };
    return VT(o) && (s.shape = B({}, o.shape)), s;
  }
  var a = i(r);
  t.traverse(function(o) {
    if (ip(o) && o.anid) {
      var s = a[o.anid];
      if (s) {
        var l = n(o);
        o.attr(n(s)), Nt(o, l, e, rt(o).dataIndex);
      }
    }
  });
}
function HT(r, t) {
  return $(r, function(e) {
    var i = e[0];
    i = $s(i, t.x), i = Gs(i, t.x + t.width);
    var n = e[1];
    return n = $s(n, t.y), n = Gs(n, t.y + t.height), [i, n];
  });
}
function $T(r, t) {
  var e = $s(r.x, t.x), i = Gs(r.x + r.width, t.x + t.width), n = $s(r.y, t.y), a = Gs(r.y + r.height, t.y + t.height);
  if (i >= e && a >= n)
    return {
      x: e,
      y: n,
      width: i - e,
      height: a - n
    };
}
function Oc(r, t, e) {
  var i = B({
    rectHover: !0
  }, t), n = i.style = {
    strokeNoScale: !0
  };
  if (e = e || {
    x: -1,
    y: -1,
    width: 2,
    height: 2
  }, r)
    return r.indexOf("image://") === 0 ? (n.image = r.slice(8), ut(n, e), new mr(i)) : kc(r.replace("path://", ""), i, e, "center");
}
function GT(r, t, e, i, n) {
  for (var a = 0, o = n[n.length - 1]; a < n.length; a++) {
    var s = n[a];
    if (G0(r, t, e, i, s[0], s[1], o[0], o[1]))
      return !0;
    o = s;
  }
}
function G0(r, t, e, i, n, a, o, s) {
  var l = e - r, u = i - t, h = o - n, f = s - a, v = Eu(h, f, l, u);
  if (WT(v))
    return !1;
  var c = r - n, d = t - a, p = Eu(c, d, l, u) / v;
  if (p < 0 || p > 1)
    return !1;
  var g = Eu(c, d, h, f) / v;
  return !(g < 0 || g > 1);
}
function Eu(r, t, e, i) {
  return r * i - e * t;
}
function WT(r) {
  return r <= 1e-6 && r >= -1e-6;
}
function xl(r) {
  var t = r.itemTooltipOption, e = r.componentModel, i = r.itemName, n = H(t) ? {
    formatter: t
  } : t, a = e.mainType, o = e.componentIndex, s = {
    componentType: a,
    name: i,
    $vars: ["name"]
  };
  s[a + "Index"] = o;
  var l = r.formatterParamsExtra;
  l && D(gt(l), function(h) {
    Pi(s, h) || (s[h] = l[h], s.$vars.push(h));
  });
  var u = rt(r.el);
  u.componentMainType = a, u.componentIndex = o, u.tooltipConfig = {
    name: i,
    option: ut({
      content: i,
      encodeHTMLContent: !0,
      formatterParams: s
    }, n)
  };
}
function np(r, t) {
  var e;
  r.isGroup && (e = t(r)), e || r.traverse(t);
}
function uo(r, t) {
  if (r)
    if (z(r))
      for (var e = 0; e < r.length; e++)
        np(r[e], t);
    else
      np(r, t);
}
He("circle", _l);
He("ellipse", Lc);
He("sector", kn);
He("ring", Ic);
He("polygon", so);
He("polyline", lo);
He("rect", _t);
He("line", gr);
He("bezierCurve", bl);
He("arc", Sl);
const UT = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Arc: Sl,
  BezierCurve: bl,
  BoundingRect: lt,
  Circle: _l,
  CompoundPath: AT,
  Ellipse: Lc,
  Group: bt,
  Image: mr,
  IncrementalDisplayable: IT,
  Line: gr,
  LinearGradient: Pc,
  OrientedBoundingRect: Vs,
  Path: ft,
  Point: tt,
  Polygon: so,
  Polyline: lo,
  RadialGradient: DT,
  Rect: _t,
  Ring: Ic,
  Sector: kn,
  Text: At,
  applyTransform: Fr,
  clipPointsByRect: HT,
  clipRectByRect: $T,
  createIcon: Oc,
  extendPath: OT,
  extendShape: kT,
  getShapeClass: NT,
  getTransform: Da,
  groupTransition: $0,
  initProps: ue,
  isElementRemoved: _n,
  lineLineIntersect: G0,
  linePolygonIntersect: GT,
  makeImage: F0,
  makePath: kc,
  mergePath: BT,
  registerShape: He,
  removeElement: Hs,
  removeElementWithFadeOut: df,
  resizePath: H0,
  setTooltipConfig: xl,
  subPixelOptimize: FT,
  subPixelOptimizeLine: Ya,
  subPixelOptimizeRect: zT,
  transformDirection: Ec,
  traverseElements: uo,
  updateProps: Nt
}, Symbol.toStringTag, { value: "Module" }));
var wl = {};
function W0(r, t) {
  for (var e = 0; e < ie.length; e++) {
    var i = ie[e], n = t[i], a = r.ensureState(i);
    a.style = a.style || {}, a.style.text = n;
  }
  var o = r.currentStates.slice();
  r.clearStates(!0), r.setStyle({
    text: t.normal
  }), r.useStates(o, !0);
}
function gf(r, t, e) {
  var i = r.labelFetcher, n = r.labelDataIndex, a = r.labelDimIndex, o = t.normal, s;
  i && (s = i.getFormattedLabel(n, "normal", null, a, o && o.get("formatter"), e != null ? {
    interpolatedValue: e
  } : null)), s == null && (s = X(r.defaultText) ? r.defaultText(n, r, e) : r.defaultText);
  for (var l = {
    normal: s
  }, u = 0; u < ie.length; u++) {
    var h = ie[u], f = t[h];
    l[h] = j(i ? i.getFormattedLabel(n, h, null, a, f && f.get("formatter")) : null, s);
  }
  return l;
}
function ho(r, t, e, i) {
  e = e || wl;
  for (var n = r instanceof At, a = !1, o = 0; o < zs.length; o++) {
    var s = t[zs[o]];
    if (s && s.getShallow("show")) {
      a = !0;
      break;
    }
  }
  var l = n ? r : r.getTextContent();
  if (a) {
    n || (l || (l = new At(), r.setTextContent(l)), r.stateProxy && (l.stateProxy = r.stateProxy));
    var u = gf(e, t), h = t.normal, f = !!h.getShallow("show"), v = Be(h, i && i.normal, e, !1, !n);
    v.text = u.normal, n || r.setTextConfig(ap(h, e, !1));
    for (var o = 0; o < ie.length; o++) {
      var c = ie[o], s = t[c];
      if (s) {
        var d = l.ensureState(c), p = !!j(s.getShallow("show"), f);
        if (p !== f && (d.ignore = !p), d.style = Be(s, i && i[c], e, !0, !n), d.style.text = u[c], !n) {
          var g = r.ensureState(c);
          g.textConfig = ap(s, e, !0);
        }
      }
    }
    l.silent = !!h.getShallow("silent"), l.style.x != null && (v.x = l.style.x), l.style.y != null && (v.y = l.style.y), l.ignore = !f, l.useStyle(v), l.dirty(), e.enableTextSetter && (On(l).setLabelText = function(m) {
      var y = gf(e, t, m);
      W0(l, y);
    });
  } else l && (l.ignore = !0);
  r.dirty();
}
function En(r, t) {
  t = t || "label";
  for (var e = {
    normal: r.getModel(t)
  }, i = 0; i < ie.length; i++) {
    var n = ie[i];
    e[n] = r.getModel([n, t]);
  }
  return e;
}
function Be(r, t, e, i, n) {
  var a = {};
  return YT(a, r, e, i, n), t && B(a, t), a;
}
function ap(r, t, e) {
  t = t || {};
  var i = {}, n, a = r.getShallow("rotate"), o = j(r.getShallow("distance"), e ? null : 5), s = r.getShallow("offset");
  return n = r.getShallow("position") || (e ? null : "inside"), n === "outside" && (n = t.defaultOutsidePosition || "top"), n != null && (i.position = n), s != null && (i.offset = s), a != null && (a *= Math.PI / 180, i.rotation = a), o != null && (i.distance = o), i.outsideFill = r.get("color") === "inherit" ? t.inheritColor || null : "auto", i;
}
function YT(r, t, e, i, n) {
  e = e || wl;
  var a = t.ecModel, o = a && a.option.textStyle, s = XT(t), l;
  if (s) {
    l = {};
    for (var u in s)
      if (s.hasOwnProperty(u)) {
        var h = t.getModel(["rich", u]);
        up(l[u] = {}, h, o, e, i, n, !1, !0);
      }
  }
  l && (r.rich = l);
  var f = t.get("overflow");
  f && (r.overflow = f);
  var v = t.get("minMargin");
  v != null && (r.margin = v), up(r, t, o, e, i, n, !0, !1);
}
function XT(r) {
  for (var t; r && r !== r.ecModel; ) {
    var e = (r.option || wl).rich;
    if (e) {
      t = t || {};
      for (var i = gt(e), n = 0; n < i.length; n++) {
        var a = i[n];
        t[a] = 1;
      }
    }
    r = r.parentModel;
  }
  return t;
}
var op = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], sp = ["align", "lineHeight", "width", "height", "tag", "verticalAlign", "ellipsis"], lp = ["padding", "borderWidth", "borderRadius", "borderDashOffset", "backgroundColor", "borderColor", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"];
function up(r, t, e, i, n, a, o, s) {
  e = !n && e || wl;
  var l = i && i.inheritColor, u = t.getShallow("color"), h = t.getShallow("textBorderColor"), f = j(t.getShallow("opacity"), e.opacity);
  (u === "inherit" || u === "auto") && (l ? u = l : u = null), (h === "inherit" || h === "auto") && (l ? h = l : h = null), a || (u = u || e.color, h = h || e.textBorderColor), u != null && (r.fill = u), h != null && (r.stroke = h);
  var v = j(t.getShallow("textBorderWidth"), e.textBorderWidth);
  v != null && (r.lineWidth = v);
  var c = j(t.getShallow("textBorderType"), e.textBorderType);
  c != null && (r.lineDash = c);
  var d = j(t.getShallow("textBorderDashOffset"), e.textBorderDashOffset);
  d != null && (r.lineDashOffset = d), !n && f == null && !s && (f = i && i.defaultOpacity), f != null && (r.opacity = f), !n && !a && r.fill == null && i.inheritColor && (r.fill = i.inheritColor);
  for (var p = 0; p < op.length; p++) {
    var g = op[p], m = j(t.getShallow(g), e[g]);
    m != null && (r[g] = m);
  }
  for (var p = 0; p < sp.length; p++) {
    var g = sp[p], m = t.getShallow(g);
    m != null && (r[g] = m);
  }
  if (r.verticalAlign == null) {
    var y = t.getShallow("baseline");
    y != null && (r.verticalAlign = y);
  }
  if (!o || !i.disableBox) {
    for (var p = 0; p < lp.length; p++) {
      var g = lp[p], m = t.getShallow(g);
      m != null && (r[g] = m);
    }
    var _ = t.getShallow("borderType");
    _ != null && (r.borderDash = _), (r.backgroundColor === "auto" || r.backgroundColor === "inherit") && l && (r.backgroundColor = l), (r.borderColor === "auto" || r.borderColor === "inherit") && l && (r.borderColor = l);
  }
}
function ZT(r, t) {
  var e = t && t.getModel("textStyle");
  return Ke([
    // FIXME in node-canvas fontWeight is before fontStyle
    r.fontStyle || e && e.getShallow("fontStyle") || "",
    r.fontWeight || e && e.getShallow("fontWeight") || "",
    (r.fontSize || e && e.getShallow("fontSize") || 12) + "px",
    r.fontFamily || e && e.getShallow("fontFamily") || "sans-serif"
  ].join(" "));
}
var On = yt();
function qT(r, t, e, i) {
  if (r) {
    var n = On(r);
    n.prevValue = n.value, n.value = e;
    var a = t.normal;
    n.valueAnimation = a.get("valueAnimation"), n.valueAnimation && (n.precision = a.get("precision"), n.defaultInterpolatedText = i, n.statesModels = t);
  }
}
function KT(r, t, e, i, n) {
  var a = On(r);
  if (!a.valueAnimation || a.prevValue === a.value)
    return;
  var o = a.defaultInterpolatedText, s = j(a.interpolatedValue, a.prevValue), l = a.value;
  function u(h) {
    var f = c0(e, a.precision, s, l, h);
    a.interpolatedValue = h === 1 ? null : f;
    var v = gf({
      labelDataIndex: t,
      labelFetcher: n,
      defaultText: o ? o(f) : f + ""
    }, a.statesModels, f);
    W0(r, v);
  }
  r.percent = 0, (a.prevValue == null ? ue : Nt)(r, {
    // percent is used to prevent animation from being aborted #15916
    percent: 1
  }, i, t, null, u);
}
var QT = ["textStyle", "color"], Ou = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "padding", "lineHeight", "rich", "width", "height", "overflow"], Nu = new At(), jT = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getTextColor = function(t) {
      var e = this.ecModel;
      return this.getShallow("color") || (!t && e ? e.get(QT) : null);
    }, r.prototype.getFont = function() {
      return ZT({
        fontStyle: this.getShallow("fontStyle"),
        fontWeight: this.getShallow("fontWeight"),
        fontSize: this.getShallow("fontSize"),
        fontFamily: this.getShallow("fontFamily")
      }, this.ecModel);
    }, r.prototype.getTextRect = function(t) {
      for (var e = {
        text: t,
        verticalAlign: this.getShallow("verticalAlign") || this.getShallow("baseline")
      }, i = 0; i < Ou.length; i++)
        e[Ou[i]] = this.getShallow(Ou[i]);
      return Nu.useStyle(e), Nu.update(), Nu.getBoundingRect();
    }, r;
  }()
), U0 = [
  ["lineWidth", "width"],
  ["stroke", "color"],
  ["opacity"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["shadowColor"],
  ["lineDash", "type"],
  ["lineDashOffset", "dashOffset"],
  ["lineCap", "cap"],
  ["lineJoin", "join"],
  ["miterLimit"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], JT = $a(U0), tC = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getLineStyle = function(t) {
      return JT(this, t);
    }, r;
  }()
), Y0 = [
  ["fill", "color"],
  ["stroke", "borderColor"],
  ["lineWidth", "borderWidth"],
  ["opacity"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["shadowColor"],
  ["lineDash", "borderType"],
  ["lineDashOffset", "borderDashOffset"],
  ["lineCap", "borderCap"],
  ["lineJoin", "borderJoin"],
  ["miterLimit", "borderMiterLimit"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], eC = $a(Y0), rC = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getItemStyle = function(t, e) {
      return eC(this, t, e);
    }, r;
  }()
), Mt = (
  /** @class */
  function() {
    function r(t, e, i) {
      this.parentModel = e, this.ecModel = i, this.option = t;
    }
    return r.prototype.init = function(t, e, i) {
    }, r.prototype.mergeOption = function(t, e) {
      it(this.option, t, !0);
    }, r.prototype.get = function(t, e) {
      return t == null ? this.option : this._doGet(this.parsePath(t), !e && this.parentModel);
    }, r.prototype.getShallow = function(t, e) {
      var i = this.option, n = i == null ? i : i[t];
      if (n == null && !e) {
        var a = this.parentModel;
        a && (n = a.getShallow(t));
      }
      return n;
    }, r.prototype.getModel = function(t, e) {
      var i = t != null, n = i ? this.parsePath(t) : null, a = i ? this._doGet(n) : this.option;
      return e = e || this.parentModel && this.parentModel.getModel(this.resolveParentPath(n)), new r(a, e, this.ecModel);
    }, r.prototype.isEmpty = function() {
      return this.option == null;
    }, r.prototype.restoreData = function() {
    }, r.prototype.clone = function() {
      var t = this.constructor;
      return new t(Z(this.option));
    }, r.prototype.parsePath = function(t) {
      return typeof t == "string" ? t.split(".") : t;
    }, r.prototype.resolveParentPath = function(t) {
      return t;
    }, r.prototype.isAnimationEnabled = function() {
      if (!K.node && this.option) {
        if (this.option.animation != null)
          return !!this.option.animation;
        if (this.parentModel)
          return this.parentModel.isAnimationEnabled();
      }
    }, r.prototype._doGet = function(t, e) {
      var i = this.option;
      if (!t)
        return i;
      for (var n = 0; n < t.length && !(t[n] && (i = i && typeof i == "object" ? i[t[n]] : null, i == null)); n++)
        ;
      return i == null && e && (i = e._doGet(this.resolveParentPath(t), e.parentModel)), i;
    }, r;
  }()
);
xc(Mt);
Ww(Mt);
Fe(Mt, tC);
Fe(Mt, rC);
Fe(Mt, qw);
Fe(Mt, jT);
var iC = Math.round(Math.random() * 10);
function Ml(r) {
  return [r || "", iC++].join("_");
}
function nC(r) {
  var t = {};
  r.registerSubTypeDefaulter = function(e, i) {
    var n = je(e);
    t[n.main] = i;
  }, r.determineSubType = function(e, i) {
    var n = i.type;
    if (!n) {
      var a = je(e).main;
      r.hasSubTypes(e) && t[a] && (n = t[a](i));
    }
    return n;
  };
}
function aC(r, t) {
  r.topologicalTravel = function(a, o, s, l) {
    if (!a.length)
      return;
    var u = e(o), h = u.graph, f = u.noEntryList, v = {};
    for (D(a, function(y) {
      v[y] = !0;
    }); f.length; ) {
      var c = f.pop(), d = h[c], p = !!v[c];
      p && (s.call(l, c, d.originalDeps.slice()), delete v[c]), D(d.successor, p ? m : g);
    }
    D(v, function() {
      var y = "";
      throw new Error(y);
    });
    function g(y) {
      h[y].entryCount--, h[y].entryCount === 0 && f.push(y);
    }
    function m(y) {
      v[y] = !0, g(y);
    }
  };
  function e(a) {
    var o = {}, s = [];
    return D(a, function(l) {
      var u = i(o, l), h = u.originalDeps = t(l), f = n(h, a);
      u.entryCount = f.length, u.entryCount === 0 && s.push(l), D(f, function(v) {
        ot(u.predecessor, v) < 0 && u.predecessor.push(v);
        var c = i(o, v);
        ot(c.successor, v) < 0 && c.successor.push(l);
      });
    }), {
      graph: o,
      noEntryList: s
    };
  }
  function i(a, o) {
    return a[o] || (a[o] = {
      predecessor: [],
      successor: []
    }), a[o];
  }
  function n(a, o) {
    var s = [];
    return D(a, function(l) {
      ot(o, l) >= 0 && s.push(l);
    }), s;
  }
}
function Nn(r, t) {
  return it(it({}, r, !0), t, !0);
}
const oC = {
  time: {
    month: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    monthAbbr: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    dayOfWeekAbbr: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  },
  legend: {
    selector: {
      all: "All",
      inverse: "Inv"
    }
  },
  toolbox: {
    brush: {
      title: {
        rect: "Box Select",
        polygon: "Lasso Select",
        lineX: "Horizontally Select",
        lineY: "Vertically Select",
        keep: "Keep Selections",
        clear: "Clear Selections"
      }
    },
    dataView: {
      title: "Data View",
      lang: ["Data View", "Close", "Refresh"]
    },
    dataZoom: {
      title: {
        zoom: "Zoom",
        back: "Zoom Reset"
      }
    },
    magicType: {
      title: {
        line: "Switch to Line Chart",
        bar: "Switch to Bar Chart",
        stack: "Stack",
        tiled: "Tile"
      }
    },
    restore: {
      title: "Restore"
    },
    saveAsImage: {
      title: "Save as Image",
      lang: ["Right Click to Save Image"]
    }
  },
  series: {
    typeNames: {
      pie: "Pie chart",
      bar: "Bar chart",
      line: "Line chart",
      scatter: "Scatter plot",
      effectScatter: "Ripple scatter plot",
      radar: "Radar chart",
      tree: "Tree",
      treemap: "Treemap",
      boxplot: "Boxplot",
      candlestick: "Candlestick",
      k: "K line chart",
      heatmap: "Heat map",
      map: "Map",
      parallel: "Parallel coordinate map",
      lines: "Line graph",
      graph: "Relationship graph",
      sankey: "Sankey diagram",
      funnel: "Funnel chart",
      gauge: "Gauge",
      pictorialBar: "Pictorial bar",
      themeRiver: "Theme River Map",
      sunburst: "Sunburst",
      custom: "Custom chart",
      chart: "Chart"
    }
  },
  aria: {
    general: {
      withTitle: 'This is a chart about "{title}"',
      withoutTitle: "This is a chart"
    },
    series: {
      single: {
        prefix: "",
        withName: " with type {seriesType} named {seriesName}.",
        withoutName: " with type {seriesType}."
      },
      multiple: {
        prefix: ". It consists of {seriesCount} series count.",
        withName: " The {seriesId} series is a {seriesType} representing {seriesName}.",
        withoutName: " The {seriesId} series is a {seriesType}.",
        separator: {
          middle: "",
          end: ""
        }
      }
    },
    data: {
      allData: "The data is as follows: ",
      partialData: "The first {displayCnt} items are: ",
      withName: "the data for {name} is {value}",
      withoutName: "{value}",
      separator: {
        middle: ", ",
        end: ". "
      }
    }
  }
}, sC = {
  time: {
    month: ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"],
    monthAbbr: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
    dayOfWeek: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    dayOfWeekAbbr: ["日", "一", "二", "三", "四", "五", "六"]
  },
  legend: {
    selector: {
      all: "全选",
      inverse: "反选"
    }
  },
  toolbox: {
    brush: {
      title: {
        rect: "矩形选择",
        polygon: "圈选",
        lineX: "横向选择",
        lineY: "纵向选择",
        keep: "保持选择",
        clear: "清除选择"
      }
    },
    dataView: {
      title: "数据视图",
      lang: ["数据视图", "关闭", "刷新"]
    },
    dataZoom: {
      title: {
        zoom: "区域缩放",
        back: "区域缩放还原"
      }
    },
    magicType: {
      title: {
        line: "切换为折线图",
        bar: "切换为柱状图",
        stack: "切换为堆叠",
        tiled: "切换为平铺"
      }
    },
    restore: {
      title: "还原"
    },
    saveAsImage: {
      title: "保存为图片",
      lang: ["右键另存为图片"]
    }
  },
  series: {
    typeNames: {
      pie: "饼图",
      bar: "柱状图",
      line: "折线图",
      scatter: "散点图",
      effectScatter: "涟漪散点图",
      radar: "雷达图",
      tree: "树图",
      treemap: "矩形树图",
      boxplot: "箱型图",
      candlestick: "K线图",
      k: "K线图",
      heatmap: "热力图",
      map: "地图",
      parallel: "平行坐标图",
      lines: "线图",
      graph: "关系图",
      sankey: "桑基图",
      funnel: "漏斗图",
      gauge: "仪表盘图",
      pictorialBar: "象形柱图",
      themeRiver: "主题河流图",
      sunburst: "旭日图",
      custom: "自定义图表",
      chart: "图表"
    }
  },
  aria: {
    general: {
      withTitle: "这是一个关于“{title}”的图表。",
      withoutTitle: "这是一个图表，"
    },
    series: {
      single: {
        prefix: "",
        withName: "图表类型是{seriesType}，表示{seriesName}。",
        withoutName: "图表类型是{seriesType}。"
      },
      multiple: {
        prefix: "它由{seriesCount}个图表系列组成。",
        withName: "第{seriesId}个系列是一个表示{seriesName}的{seriesType}，",
        withoutName: "第{seriesId}个系列是一个{seriesType}，",
        separator: {
          middle: "；",
          end: "。"
        }
      }
    },
    data: {
      allData: "其数据是——",
      partialData: "其中，前{displayCnt}项是——",
      withName: "{name}的数据是{value}",
      withoutName: "{value}",
      separator: {
        middle: "，",
        end: ""
      }
    }
  }
};
var Ws = "ZH", Nc = "EN", bn = Nc, _s = {}, Bc = {}, X0 = K.domSupported ? function() {
  var r = (
    /* eslint-disable-next-line */
    (document.documentElement.lang || navigator.language || navigator.browserLanguage || bn).toUpperCase()
  );
  return r.indexOf(Ws) > -1 ? Ws : bn;
}() : bn;
function Z0(r, t) {
  r = r.toUpperCase(), Bc[r] = new Mt(t), _s[r] = t;
}
function lC(r) {
  if (H(r)) {
    var t = _s[r.toUpperCase()] || {};
    return r === Ws || r === Nc ? Z(t) : it(Z(t), Z(_s[bn]), !1);
  } else
    return it(Z(r), Z(_s[bn]), !1);
}
function uC(r) {
  return Bc[r];
}
function hC() {
  return Bc[bn];
}
Z0(Nc, oC);
Z0(Ws, sC);
var zc = 1e3, Fc = zc * 60, La = Fc * 60, xe = La * 24, hp = xe * 365, ma = {
  year: "{yyyy}",
  month: "{MMM}",
  day: "{d}",
  hour: "{HH}:{mm}",
  minute: "{HH}:{mm}",
  second: "{HH}:{mm}:{ss}",
  millisecond: "{HH}:{mm}:{ss} {SSS}",
  none: "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss} {SSS}"
}, Eo = "{yyyy}-{MM}-{dd}", fp = {
  year: "{yyyy}",
  month: "{yyyy}-{MM}",
  day: Eo,
  hour: Eo + " " + ma.hour,
  minute: Eo + " " + ma.minute,
  second: Eo + " " + ma.second,
  millisecond: ma.none
}, Bu = ["year", "month", "day", "hour", "minute", "second", "millisecond"], q0 = ["year", "half-year", "quarter", "month", "week", "half-week", "day", "half-day", "quarter-day", "hour", "minute", "second", "millisecond"];
function wr(r, t) {
  return r += "", "0000".substr(0, t - r.length) + r;
}
function Sn(r) {
  switch (r) {
    case "half-year":
    case "quarter":
      return "month";
    case "week":
    case "half-week":
      return "day";
    case "half-day":
    case "quarter-day":
      return "hour";
    default:
      return r;
  }
}
function fC(r) {
  return r === Sn(r);
}
function cC(r) {
  switch (r) {
    case "year":
    case "month":
      return "day";
    case "millisecond":
      return "millisecond";
    default:
      return "second";
  }
}
function Tl(r, t, e, i) {
  var n = pr(r), a = n[Vc(e)](), o = n[xn(e)]() + 1, s = Math.floor((o - 1) / 3) + 1, l = n[Cl(e)](), u = n["get" + (e ? "UTC" : "") + "Day"](), h = n[Xa(e)](), f = (h - 1) % 12 + 1, v = n[Al(e)](), c = n[Dl(e)](), d = n[Ll(e)](), p = h >= 12 ? "pm" : "am", g = p.toUpperCase(), m = i instanceof Mt ? i : uC(i || X0) || hC(), y = m.getModel("time"), _ = y.get("month"), b = y.get("monthAbbr"), x = y.get("dayOfWeek"), S = y.get("dayOfWeekAbbr");
  return (t || "").replace(/{a}/g, p + "").replace(/{A}/g, g + "").replace(/{yyyy}/g, a + "").replace(/{yy}/g, wr(a % 100 + "", 2)).replace(/{Q}/g, s + "").replace(/{MMMM}/g, _[o - 1]).replace(/{MMM}/g, b[o - 1]).replace(/{MM}/g, wr(o, 2)).replace(/{M}/g, o + "").replace(/{dd}/g, wr(l, 2)).replace(/{d}/g, l + "").replace(/{eeee}/g, x[u]).replace(/{ee}/g, S[u]).replace(/{e}/g, u + "").replace(/{HH}/g, wr(h, 2)).replace(/{H}/g, h + "").replace(/{hh}/g, wr(f + "", 2)).replace(/{h}/g, f + "").replace(/{mm}/g, wr(v, 2)).replace(/{m}/g, v + "").replace(/{ss}/g, wr(c, 2)).replace(/{s}/g, c + "").replace(/{SSS}/g, wr(d, 3)).replace(/{S}/g, d + "");
}
function vC(r, t, e, i, n) {
  var a = null;
  if (H(e))
    a = e;
  else if (X(e))
    a = e(r.value, t, {
      level: r.level
    });
  else {
    var o = B({}, ma);
    if (r.level > 0)
      for (var s = 0; s < Bu.length; ++s)
        o[Bu[s]] = "{primary|" + o[Bu[s]] + "}";
    var l = e ? e.inherit === !1 ? e : ut(e, o) : o, u = K0(r.value, n);
    if (l[u])
      a = l[u];
    else if (l.inherit) {
      for (var h = q0.indexOf(u), s = h - 1; s >= 0; --s)
        if (l[u]) {
          a = l[u];
          break;
        }
      a = a || o.none;
    }
    if (z(a)) {
      var f = r.level == null ? 0 : r.level >= 0 ? r.level : a.length + r.level;
      f = Math.min(f, a.length - 1), a = a[f];
    }
  }
  return Tl(new Date(r.value), a, n, i);
}
function K0(r, t) {
  var e = pr(r), i = e[xn(t)]() + 1, n = e[Cl(t)](), a = e[Xa(t)](), o = e[Al(t)](), s = e[Dl(t)](), l = e[Ll(t)](), u = l === 0, h = u && s === 0, f = h && o === 0, v = f && a === 0, c = v && n === 1, d = c && i === 1;
  return d ? "year" : c ? "month" : v ? "day" : f ? "hour" : h ? "minute" : u ? "second" : "millisecond";
}
function cp(r, t, e) {
  var i = mt(r) ? pr(r) : r;
  switch (t = t || K0(r, e), t) {
    case "year":
      return i[Vc(e)]();
    case "half-year":
      return i[xn(e)]() >= 6 ? 1 : 0;
    case "quarter":
      return Math.floor((i[xn(e)]() + 1) / 4);
    case "month":
      return i[xn(e)]();
    case "day":
      return i[Cl(e)]();
    case "half-day":
      return i[Xa(e)]() / 24;
    case "hour":
      return i[Xa(e)]();
    case "minute":
      return i[Al(e)]();
    case "second":
      return i[Dl(e)]();
    case "millisecond":
      return i[Ll(e)]();
  }
}
function Vc(r) {
  return r ? "getUTCFullYear" : "getFullYear";
}
function xn(r) {
  return r ? "getUTCMonth" : "getMonth";
}
function Cl(r) {
  return r ? "getUTCDate" : "getDate";
}
function Xa(r) {
  return r ? "getUTCHours" : "getHours";
}
function Al(r) {
  return r ? "getUTCMinutes" : "getMinutes";
}
function Dl(r) {
  return r ? "getUTCSeconds" : "getSeconds";
}
function Ll(r) {
  return r ? "getUTCMilliseconds" : "getMilliseconds";
}
function dC(r) {
  return r ? "setUTCFullYear" : "setFullYear";
}
function Q0(r) {
  return r ? "setUTCMonth" : "setMonth";
}
function j0(r) {
  return r ? "setUTCDate" : "setDate";
}
function J0(r) {
  return r ? "setUTCHours" : "setHours";
}
function t_(r) {
  return r ? "setUTCMinutes" : "setMinutes";
}
function e_(r) {
  return r ? "setUTCSeconds" : "setSeconds";
}
function r_(r) {
  return r ? "setUTCMilliseconds" : "setMilliseconds";
}
function i_(r) {
  if (!xw(r))
    return H(r) ? r : "-";
  var t = (r + "").split(".");
  return t[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (t.length > 1 ? "." + t[1] : "");
}
function n_(r, t) {
  return r = (r || "").toLowerCase().replace(/-(.)/g, function(e, i) {
    return i.toUpperCase();
  }), t && r && (r = r.charAt(0).toUpperCase() + r.slice(1)), r;
}
var fo = ky;
function mf(r, t, e) {
  var i = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}";
  function n(h) {
    return h && Ke(h) ? h : "-";
  }
  function a(h) {
    return !!(h != null && !isNaN(h) && isFinite(h));
  }
  var o = t === "time", s = r instanceof Date;
  if (o || s) {
    var l = o ? pr(r) : r;
    if (isNaN(+l)) {
      if (s)
        return "-";
    } else return Tl(l, i, e);
  }
  if (t === "ordinal")
    return Fh(r) ? n(r) : mt(r) && a(r) ? r + "" : "-";
  var u = Ns(r);
  return a(u) ? i_(u) : Fh(r) ? n(r) : typeof r == "boolean" ? r + "" : "-";
}
var vp = ["a", "b", "c", "d", "e", "f", "g"], zu = function(r, t) {
  return "{" + r + (t ?? "") + "}";
};
function a_(r, t, e) {
  z(t) || (t = [t]);
  var i = t.length;
  if (!i)
    return "";
  for (var n = t[0].$vars || [], a = 0; a < n.length; a++) {
    var o = vp[a];
    r = r.replace(zu(o), zu(o, 0));
  }
  for (var s = 0; s < i; s++)
    for (var l = 0; l < n.length; l++) {
      var u = t[s][n[l]];
      r = r.replace(zu(vp[l], s), e ? Kt(u) : u);
    }
  return r;
}
function pC(r, t) {
  var e = H(r) ? {
    color: r,
    extraCssText: t
  } : r || {}, i = e.color, n = e.type;
  t = e.extraCssText;
  var a = e.renderMode || "html";
  if (!i)
    return "";
  if (a === "html")
    return n === "subItem" ? '<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:' + Kt(i) + ";" + (t || "") + '"></span>' : '<span style="display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:' + Kt(i) + ";" + (t || "") + '"></span>';
  var o = e.markerId || "markerX";
  return {
    renderMode: a,
    content: "{" + o + "|}  ",
    style: n === "subItem" ? {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: i
    } : {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: i
    }
  };
}
function ki(r, t) {
  return t = t || "transparent", H(r) ? r : U(r) && r.colorStops && (r.colorStops[0] || {}).color || t;
}
var bs = D, gC = ["left", "right", "top", "bottom", "width", "height"], Oo = [["width", "left", "right"], ["height", "top", "bottom"]];
function Hc(r, t, e, i, n) {
  var a = 0, o = 0;
  i == null && (i = 1 / 0), n == null && (n = 1 / 0);
  var s = 0;
  t.eachChild(function(l, u) {
    var h = l.getBoundingRect(), f = t.childAt(u + 1), v = f && f.getBoundingRect(), c, d;
    if (r === "horizontal") {
      var p = h.width + (v ? -v.x + h.x : 0);
      c = a + p, c > i || l.newline ? (a = 0, c = p, o += s + e, s = h.height) : s = Math.max(s, h.height);
    } else {
      var g = h.height + (v ? -v.y + h.y : 0);
      d = o + g, d > n || l.newline ? (a += s + e, o = 0, d = g, s = h.width) : s = Math.max(s, h.width);
    }
    l.newline || (l.x = a, l.y = o, l.markRedraw(), r === "horizontal" ? a = c + e : o = d + e);
  });
}
var wn = Hc;
pt(Hc, "vertical");
pt(Hc, "horizontal");
function Ei(r, t, e) {
  e = fo(e || 0);
  var i = t.width, n = t.height, a = xt(r.left, i), o = xt(r.top, n), s = xt(r.right, i), l = xt(r.bottom, n), u = xt(r.width, i), h = xt(r.height, n), f = e[2] + e[0], v = e[1] + e[3], c = r.aspect;
  switch (isNaN(u) && (u = i - s - v - a), isNaN(h) && (h = n - l - f - o), c != null && (isNaN(u) && isNaN(h) && (c > i / n ? u = i * 0.8 : h = n * 0.8), isNaN(u) && (u = c * h), isNaN(h) && (h = u / c)), isNaN(a) && (a = i - s - u - v), isNaN(o) && (o = n - l - h - f), r.left || r.right) {
    case "center":
      a = i / 2 - u / 2 - e[3];
      break;
    case "right":
      a = i - u - v;
      break;
  }
  switch (r.top || r.bottom) {
    case "middle":
    case "center":
      o = n / 2 - h / 2 - e[0];
      break;
    case "bottom":
      o = n - h - f;
      break;
  }
  a = a || 0, o = o || 0, isNaN(u) && (u = i - v - a - (s || 0)), isNaN(h) && (h = n - f - o - (l || 0));
  var d = new lt(a + e[3], o + e[0], u, h);
  return d.margin = e, d;
}
function mC(r, t, e, i, n, a) {
  a = a || r, a.x = r.x, a.y = r.y;
  var o;
  if (o = r.getBoundingRect(), r.needLocalTransform()) {
    var s = r.getLocalTransform();
    o = o.clone(), o.applyTransform(s);
  }
  var l = Ei(ut({
    width: o.width,
    height: o.height
  }, t), e, i), u = l.x - o.x, h = l.y - o.y;
  return a.x += u, a.y += h, a === r && r.markRedraw(), !0;
}
function Za(r) {
  var t = r.layoutMode || r.constructor.layoutMode;
  return U(t) ? t : t ? {
    type: t
  } : null;
}
function Dn(r, t, e) {
  var i = e && e.ignoreSize;
  !z(i) && (i = [i, i]);
  var n = o(Oo[0], 0), a = o(Oo[1], 1);
  u(Oo[0], r, n), u(Oo[1], r, a);
  function o(h, f) {
    var v = {}, c = 0, d = {}, p = 0, g = 2;
    if (bs(h, function(_) {
      d[_] = r[_];
    }), bs(h, function(_) {
      s(t, _) && (v[_] = d[_] = t[_]), l(v, _) && c++, l(d, _) && p++;
    }), i[f])
      return l(t, h[1]) ? d[h[2]] = null : l(t, h[2]) && (d[h[1]] = null), d;
    if (p === g || !c)
      return d;
    if (c >= g)
      return v;
    for (var m = 0; m < h.length; m++) {
      var y = h[m];
      if (!s(v, y) && s(r, y)) {
        v[y] = r[y];
        break;
      }
    }
    return v;
  }
  function s(h, f) {
    return h.hasOwnProperty(f);
  }
  function l(h, f) {
    return h[f] != null && h[f] !== "auto";
  }
  function u(h, f, v) {
    bs(h, function(c) {
      f[c] = v[c];
    });
  }
}
function co(r) {
  return yC({}, r);
}
function yC(r, t) {
  return t && r && bs(gC, function(e) {
    t.hasOwnProperty(e) && (r[e] = t[e]);
  }), r;
}
var _C = yt(), ht = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n) {
      var a = r.call(this, e, i, n) || this;
      return a.uid = Ml("ec_cpt_model"), a;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n);
    }, t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = Za(this), a = n ? co(e) : {}, o = i.getTheme();
      it(e, o.get(this.mainType)), it(e, this.getDefaultOption()), n && Dn(e, a, n);
    }, t.prototype.mergeOption = function(e, i) {
      it(this.option, e, !0);
      var n = Za(this);
      n && Dn(this.option, e, n);
    }, t.prototype.optionUpdated = function(e, i) {
    }, t.prototype.getDefaultOption = function() {
      var e = this.constructor;
      if (!Hw(e))
        return e.defaultOption;
      var i = _C(this);
      if (!i.defaultOption) {
        for (var n = [], a = e; a; ) {
          var o = a.prototype.defaultOption;
          o && n.push(o), a = a.superClass;
        }
        for (var s = {}, l = n.length - 1; l >= 0; l--)
          s = it(s, n[l], !0);
        i.defaultOption = s;
      }
      return i.defaultOption;
    }, t.prototype.getReferringComponents = function(e, i) {
      var n = e + "Index", a = e + "Id";
      return ao(this.ecModel, e, {
        index: this.get(n, !0),
        id: this.get(a, !0)
      }, i);
    }, t.prototype.getBoxLayoutParams = function() {
      var e = this;
      return {
        left: e.get("left"),
        top: e.get("top"),
        right: e.get("right"),
        bottom: e.get("bottom"),
        width: e.get("width"),
        height: e.get("height")
      };
    }, t.prototype.getZLevelKey = function() {
      return "";
    }, t.prototype.setZLevel = function(e) {
      this.option.zlevel = e;
    }, t.protoInitialize = function() {
      var e = t.prototype;
      e.type = "component", e.id = "", e.name = "", e.mainType = "", e.subType = "", e.componentIndex = 0;
    }(), t;
  }(Mt)
);
d0(ht, Mt);
vl(ht);
nC(ht);
aC(ht, bC);
function bC(r) {
  var t = [];
  return D(ht.getClassesByMainType(r), function(e) {
    t = t.concat(e.dependencies || e.prototype.dependencies || []);
  }), t = $(t, function(e) {
    return je(e).main;
  }), r !== "dataset" && ot(t, "dataset") <= 0 && t.unshift("dataset"), t;
}
var o_ = "";
typeof navigator < "u" && (o_ = navigator.platform || "");
var Zi = "rgba(0, 0, 0, 0.2)";
const SC = {
  darkMode: "auto",
  // backgroundColor: 'rgba(0,0,0,0)',
  colorBy: "series",
  color: ["#5470c6", "#91cc75", "#fac858", "#ee6666", "#73c0de", "#3ba272", "#fc8452", "#9a60b4", "#ea7ccc"],
  gradientColor: ["#f6efa6", "#d88273", "#bf444c"],
  aria: {
    decal: {
      decals: [{
        color: Zi,
        dashArrayX: [1, 0],
        dashArrayY: [2, 5],
        symbolSize: 1,
        rotation: Math.PI / 6
      }, {
        color: Zi,
        symbol: "circle",
        dashArrayX: [[8, 8], [0, 8, 8, 0]],
        dashArrayY: [6, 0],
        symbolSize: 0.8
      }, {
        color: Zi,
        dashArrayX: [1, 0],
        dashArrayY: [4, 3],
        rotation: -Math.PI / 4
      }, {
        color: Zi,
        dashArrayX: [[6, 6], [0, 6, 6, 0]],
        dashArrayY: [6, 0]
      }, {
        color: Zi,
        dashArrayX: [[1, 0], [1, 6]],
        dashArrayY: [1, 0, 6, 0],
        rotation: Math.PI / 4
      }, {
        color: Zi,
        symbol: "triangle",
        dashArrayX: [[9, 9], [0, 9, 9, 0]],
        dashArrayY: [7, 2],
        symbolSize: 0.75
      }]
    }
  },
  // If xAxis and yAxis declared, grid is created by default.
  // grid: {},
  textStyle: {
    // color: '#000',
    // decoration: 'none',
    // PENDING
    fontFamily: o_.match(/^Win/) ? "Microsoft YaHei" : "sans-serif",
    // fontFamily: 'Arial, Verdana, sans-serif',
    fontSize: 12,
    fontStyle: "normal",
    fontWeight: "normal"
  },
  // http://blogs.adobe.com/webplatform/2014/02/24/using-blend-modes-in-html-canvas/
  // https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation
  // Default is source-over
  blendMode: null,
  stateAnimation: {
    duration: 300,
    easing: "cubicOut"
  },
  animation: "auto",
  animationDuration: 1e3,
  animationDurationUpdate: 500,
  animationEasing: "cubicInOut",
  animationEasingUpdate: "cubicInOut",
  animationThreshold: 2e3,
  // Configuration for progressive/incremental rendering
  progressiveThreshold: 3e3,
  progressive: 400,
  // Threshold of if use single hover layer to optimize.
  // It is recommended that `hoverLayerThreshold` is equivalent to or less than
  // `progressiveThreshold`, otherwise hover will cause restart of progressive,
  // which is unexpected.
  // see example <echarts/test/heatmap-large.html>.
  hoverLayerThreshold: 3e3,
  // See: module:echarts/scale/Time
  useUTC: !1
};
var s_ = Q(["tooltip", "label", "itemName", "itemId", "itemGroupId", "itemChildGroupId", "seriesName"]), Ae = "original", ne = "arrayRows", rr = "objectRows", _r = "keyedColumns", Vr = "typedArray", l_ = "unknown", cr = "column", Bn = "row", ae = {
  Must: 1,
  Might: 2,
  Not: 3
  // Other cases
}, u_ = yt();
function xC(r) {
  u_(r).datasetMap = Q();
}
function wC(r, t, e) {
  var i = {}, n = h_(t);
  if (!n || !r)
    return i;
  var a = [], o = [], s = t.ecModel, l = u_(s).datasetMap, u = n.uid + "_" + e.seriesLayoutBy, h, f;
  r = r.slice(), D(r, function(p, g) {
    var m = U(p) ? p : r[g] = {
      name: p
    };
    m.type === "ordinal" && h == null && (h = g, f = d(m)), i[m.name] = [];
  });
  var v = l.get(u) || l.set(u, {
    categoryWayDim: f,
    valueWayDim: 0
  });
  D(r, function(p, g) {
    var m = p.name, y = d(p);
    if (h == null) {
      var _ = v.valueWayDim;
      c(i[m], _, y), c(o, _, y), v.valueWayDim += y;
    } else if (h === g)
      c(i[m], 0, y), c(a, 0, y);
    else {
      var _ = v.categoryWayDim;
      c(i[m], _, y), c(o, _, y), v.categoryWayDim += y;
    }
  });
  function c(p, g, m) {
    for (var y = 0; y < m; y++)
      p.push(g + y);
  }
  function d(p) {
    var g = p.dimsDef;
    return g ? g.length : 1;
  }
  return a.length && (i.itemName = a), o.length && (i.seriesName = o), i;
}
function h_(r) {
  var t = r.get("data", !0);
  if (!t)
    return ao(r.ecModel, "dataset", {
      index: r.get("datasetIndex", !0),
      id: r.get("datasetId", !0)
    }, te).models[0];
}
function MC(r) {
  return !r.get("transform", !0) && !r.get("fromTransformResult", !0) ? [] : ao(r.ecModel, "dataset", {
    index: r.get("fromDatasetIndex", !0),
    id: r.get("fromDatasetId", !0)
  }, te).models;
}
function f_(r, t) {
  return TC(r.data, r.sourceFormat, r.seriesLayoutBy, r.dimensionsDefine, r.startIndex, t);
}
function TC(r, t, e, i, n, a) {
  var o, s = 5;
  if (re(r))
    return ae.Not;
  var l, u;
  if (i) {
    var h = i[a];
    U(h) ? (l = h.name, u = h.type) : H(h) && (l = h);
  }
  if (u != null)
    return u === "ordinal" ? ae.Must : ae.Not;
  if (t === ne) {
    var f = r;
    if (e === Bn) {
      for (var v = f[a], c = 0; c < (v || []).length && c < s; c++)
        if ((o = b(v[n + c])) != null)
          return o;
    } else
      for (var c = 0; c < f.length && c < s; c++) {
        var d = f[n + c];
        if (d && (o = b(d[a])) != null)
          return o;
      }
  } else if (t === rr) {
    var p = r;
    if (!l)
      return ae.Not;
    for (var c = 0; c < p.length && c < s; c++) {
      var g = p[c];
      if (g && (o = b(g[l])) != null)
        return o;
    }
  } else if (t === _r) {
    var m = r;
    if (!l)
      return ae.Not;
    var v = m[l];
    if (!v || re(v))
      return ae.Not;
    for (var c = 0; c < v.length && c < s; c++)
      if ((o = b(v[c])) != null)
        return o;
  } else if (t === Ae)
    for (var y = r, c = 0; c < y.length && c < s; c++) {
      var g = y[c], _ = no(g);
      if (!z(_))
        return ae.Not;
      if ((o = b(_[a])) != null)
        return o;
    }
  function b(x) {
    var S = H(x);
    if (x != null && Number.isFinite(Number(x)) && x !== "")
      return S ? ae.Might : ae.Not;
    if (S && x !== "-")
      return ae.Must;
  }
  return ae.Not;
}
var CC = Q();
function AC(r, t, e) {
  var i = CC.get(t);
  if (!i)
    return e;
  var n = i(r);
  return n ? e.concat(n) : e;
}
var dp = yt();
yt();
var $c = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getColorFromPalette = function(t, e, i) {
      var n = Ot(this.get("color", !0)), a = this.get("colorLayer", !0);
      return LC(this, dp, n, a, t, e, i);
    }, r.prototype.clearColorPalette = function() {
      IC(this, dp);
    }, r;
  }()
);
function DC(r, t) {
  for (var e = r.length, i = 0; i < e; i++)
    if (r[i].length > t)
      return r[i];
  return r[e - 1];
}
function LC(r, t, e, i, n, a, o) {
  a = a || r;
  var s = t(a), l = s.paletteIdx || 0, u = s.paletteNameMap = s.paletteNameMap || {};
  if (u.hasOwnProperty(n))
    return u[n];
  var h = o == null || !i ? e : DC(i, o);
  if (h = h || e, !(!h || !h.length)) {
    var f = h[l];
    return n && (u[n] = f), s.paletteIdx = (l + 1) % h.length, f;
  }
}
function IC(r, t) {
  t(r).paletteIdx = 0, t(r).paletteNameMap = {};
}
var No, qn, pp, gp = "\0_ec_inner", PC = 1, Gc = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.init = function(e, i, n, a, o, s) {
      a = a || {}, this.option = null, this._theme = new Mt(a), this._locale = new Mt(o), this._optionManager = s;
    }, t.prototype.setOption = function(e, i, n) {
      var a = _p(i);
      this._optionManager.setOption(e, n, a), this._resetOption(null, a);
    }, t.prototype.resetOption = function(e, i) {
      return this._resetOption(e, _p(i));
    }, t.prototype._resetOption = function(e, i) {
      var n = !1, a = this._optionManager;
      if (!e || e === "recreate") {
        var o = a.mountOption(e === "recreate");
        !this.option || e === "recreate" ? pp(this, o) : (this.restoreData(), this._mergeOption(o, i)), n = !0;
      }
      if ((e === "timeline" || e === "media") && this.restoreData(), !e || e === "recreate" || e === "timeline") {
        var s = a.getTimelineOption(this);
        s && (n = !0, this._mergeOption(s, i));
      }
      if (!e || e === "recreate" || e === "media") {
        var l = a.getMediaOption(this);
        l.length && D(l, function(u) {
          n = !0, this._mergeOption(u, i);
        }, this);
      }
      return n;
    }, t.prototype.mergeOption = function(e) {
      this._mergeOption(e, null);
    }, t.prototype._mergeOption = function(e, i) {
      var n = this.option, a = this._componentsMap, o = this._componentsCount, s = [], l = Q(), u = i && i.replaceMergeMainTypeMap;
      xC(this), D(e, function(f, v) {
        f != null && (ht.hasClass(v) ? v && (s.push(v), l.set(v, !0)) : n[v] = n[v] == null ? Z(f) : it(n[v], f, !0));
      }), u && u.each(function(f, v) {
        ht.hasClass(v) && !l.get(v) && (s.push(v), l.set(v, !0));
      }), ht.topologicalTravel(s, ht.getAllClassMainTypes(), h, this);
      function h(f) {
        var v = AC(this, f, Ot(e[f])), c = a.get(f), d = (
          // `!oldCmptList` means init. See the comment in `mappingToExists`
          c ? u && u.get(f) ? "replaceMerge" : "normalMerge" : "replaceAll"
        ), p = Tw(c, v, d);
        Rw(p, f, ht), n[f] = null, a.set(f, null), o.set(f, 0);
        var g = [], m = [], y = 0, _;
        D(p, function(b, x) {
          var S = b.existing, w = b.newOption;
          if (!w)
            S && (S.mergeOption({}, this), S.optionUpdated({}, !1));
          else {
            var T = f === "series", A = ht.getClass(
              f,
              b.keyInfo.subType,
              !T
              // Give a more detailed warn later if series don't exists
            );
            if (!A)
              return;
            if (f === "tooltip") {
              if (_)
                return;
              _ = !0;
            }
            if (S && S.constructor === A)
              S.name = b.keyInfo.name, S.mergeOption(w, this), S.optionUpdated(w, !1);
            else {
              var L = B({
                componentIndex: x
              }, b.keyInfo);
              S = new A(w, this, this, L), B(S, L), b.brandNew && (S.__requireNewView = !0), S.init(w, this, this), S.optionUpdated(null, !0);
            }
          }
          S ? (g.push(S.option), m.push(S), y++) : (g.push(void 0), m.push(void 0));
        }, this), n[f] = g, a.set(f, m), o.set(f, y), f === "series" && No(this);
      }
      this._seriesIndices || No(this);
    }, t.prototype.getOption = function() {
      var e = Z(this.option);
      return D(e, function(i, n) {
        if (ht.hasClass(n)) {
          for (var a = Ot(i), o = a.length, s = !1, l = o - 1; l >= 0; l--)
            a[l] && !Ha(a[l]) ? s = !0 : (a[l] = null, !s && o--);
          a.length = o, e[n] = a;
        }
      }), delete e[gp], e;
    }, t.prototype.getTheme = function() {
      return this._theme;
    }, t.prototype.getLocaleModel = function() {
      return this._locale;
    }, t.prototype.setUpdatePayload = function(e) {
      this._payload = e;
    }, t.prototype.getUpdatePayload = function() {
      return this._payload;
    }, t.prototype.getComponent = function(e, i) {
      var n = this._componentsMap.get(e);
      if (n) {
        var a = n[i || 0];
        if (a)
          return a;
        if (i == null) {
          for (var o = 0; o < n.length; o++)
            if (n[o])
              return n[o];
        }
      }
    }, t.prototype.queryComponents = function(e) {
      var i = e.mainType;
      if (!i)
        return [];
      var n = e.index, a = e.id, o = e.name, s = this._componentsMap.get(i);
      if (!s || !s.length)
        return [];
      var l;
      return n != null ? (l = [], D(Ot(n), function(u) {
        s[u] && l.push(s[u]);
      })) : a != null ? l = mp("id", a, s) : o != null ? l = mp("name", o, s) : l = wt(s, function(u) {
        return !!u;
      }), yp(l, e);
    }, t.prototype.findComponents = function(e) {
      var i = e.query, n = e.mainType, a = s(i), o = a ? this.queryComponents(a) : wt(this._componentsMap.get(n), function(u) {
        return !!u;
      });
      return l(yp(o, e));
      function s(u) {
        var h = n + "Index", f = n + "Id", v = n + "Name";
        return u && (u[h] != null || u[f] != null || u[v] != null) ? {
          mainType: n,
          // subType will be filtered finally.
          index: u[h],
          id: u[f],
          name: u[v]
        } : null;
      }
      function l(u) {
        return e.filter ? wt(u, e.filter) : u;
      }
    }, t.prototype.eachComponent = function(e, i, n) {
      var a = this._componentsMap;
      if (X(e)) {
        var o = i, s = e;
        a.each(function(f, v) {
          for (var c = 0; f && c < f.length; c++) {
            var d = f[c];
            d && s.call(o, v, d, d.componentIndex);
          }
        });
      } else
        for (var l = H(e) ? a.get(e) : U(e) ? this.findComponents(e) : null, u = 0; l && u < l.length; u++) {
          var h = l[u];
          h && i.call(n, h, h.componentIndex);
        }
    }, t.prototype.getSeriesByName = function(e) {
      var i = Ne(e, null);
      return wt(this._componentsMap.get("series"), function(n) {
        return !!n && i != null && n.name === i;
      });
    }, t.prototype.getSeriesByIndex = function(e) {
      return this._componentsMap.get("series")[e];
    }, t.prototype.getSeriesByType = function(e) {
      return wt(this._componentsMap.get("series"), function(i) {
        return !!i && i.subType === e;
      });
    }, t.prototype.getSeries = function() {
      return wt(this._componentsMap.get("series"), function(e) {
        return !!e;
      });
    }, t.prototype.getSeriesCount = function() {
      return this._componentsCount.get("series");
    }, t.prototype.eachSeries = function(e, i) {
      qn(this), D(this._seriesIndices, function(n) {
        var a = this._componentsMap.get("series")[n];
        e.call(i, a, n);
      }, this);
    }, t.prototype.eachRawSeries = function(e, i) {
      D(this._componentsMap.get("series"), function(n) {
        n && e.call(i, n, n.componentIndex);
      });
    }, t.prototype.eachSeriesByType = function(e, i, n) {
      qn(this), D(this._seriesIndices, function(a) {
        var o = this._componentsMap.get("series")[a];
        o.subType === e && i.call(n, o, a);
      }, this);
    }, t.prototype.eachRawSeriesByType = function(e, i, n) {
      return D(this.getSeriesByType(e), i, n);
    }, t.prototype.isSeriesFiltered = function(e) {
      return qn(this), this._seriesIndicesMap.get(e.componentIndex) == null;
    }, t.prototype.getCurrentSeriesIndices = function() {
      return (this._seriesIndices || []).slice();
    }, t.prototype.filterSeries = function(e, i) {
      qn(this);
      var n = [];
      D(this._seriesIndices, function(a) {
        var o = this._componentsMap.get("series")[a];
        e.call(i, o, a) && n.push(a);
      }, this), this._seriesIndices = n, this._seriesIndicesMap = Q(n);
    }, t.prototype.restoreData = function(e) {
      No(this);
      var i = this._componentsMap, n = [];
      i.each(function(a, o) {
        ht.hasClass(o) && n.push(o);
      }), ht.topologicalTravel(n, ht.getAllClassMainTypes(), function(a) {
        D(i.get(a), function(o) {
          o && (a !== "series" || !RC(o, e)) && o.restoreData();
        });
      });
    }, t.internalField = function() {
      No = function(e) {
        var i = e._seriesIndices = [];
        D(e._componentsMap.get("series"), function(n) {
          n && i.push(n.componentIndex);
        }), e._seriesIndicesMap = Q(i);
      }, qn = function(e) {
      }, pp = function(e, i) {
        e.option = {}, e.option[gp] = PC, e._componentsMap = Q({
          series: []
        }), e._componentsCount = Q();
        var n = i.aria;
        U(n) && n.enabled == null && (n.enabled = !0), kC(i, e._theme.option), it(i, SC, !1), e._mergeOption(i, null);
      };
    }(), t;
  }(Mt)
);
function RC(r, t) {
  if (t) {
    var e = t.seriesIndex, i = t.seriesId, n = t.seriesName;
    return e != null && r.componentIndex !== e || i != null && r.id !== i || n != null && r.name !== n;
  }
}
function kC(r, t) {
  var e = r.color && !r.colorLayer;
  D(t, function(i, n) {
    n === "colorLayer" && e || ht.hasClass(n) || (typeof i == "object" ? r[n] = r[n] ? it(r[n], i, !1) : Z(i) : r[n] == null && (r[n] = i));
  });
}
function mp(r, t, e) {
  if (z(t)) {
    var i = Q();
    return D(t, function(a) {
      if (a != null) {
        var o = Ne(a, null);
        o != null && i.set(a, !0);
      }
    }), wt(e, function(a) {
      return a && i.get(a[r]);
    });
  } else {
    var n = Ne(t, null);
    return wt(e, function(a) {
      return a && n != null && a[r] === n;
    });
  }
}
function yp(r, t) {
  return t.hasOwnProperty("subType") ? wt(r, function(e) {
    return e && e.subType === t.subType;
  }) : r;
}
function _p(r) {
  var t = Q();
  return r && D(Ot(r.replaceMerge), function(e) {
    t.set(e, !0);
  }), {
    replaceMergeMainTypeMap: t
  };
}
Fe(Gc, $c);
var EC = [
  "getDom",
  "getZr",
  "getWidth",
  "getHeight",
  "getDevicePixelRatio",
  "dispatchAction",
  "isSSR",
  "isDisposed",
  "on",
  "off",
  "getDataURL",
  "getConnectedDataURL",
  // 'getModel',
  "getOption",
  // 'getViewOfComponentModel',
  // 'getViewOfSeriesModel',
  "getId",
  "updateLabelLayout"
], c_ = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      D(EC, function(e) {
        this[e] = W(t[e], t);
      }, this);
    }
    return r;
  }()
), Fu = {}, Wc = (
  /** @class */
  function() {
    function r() {
      this._coordinateSystems = [];
    }
    return r.prototype.create = function(t, e) {
      var i = [];
      D(Fu, function(n, a) {
        var o = n.create(t, e);
        i = i.concat(o || []);
      }), this._coordinateSystems = i;
    }, r.prototype.update = function(t, e) {
      D(this._coordinateSystems, function(i) {
        i.update && i.update(t, e);
      });
    }, r.prototype.getCoordinateSystems = function() {
      return this._coordinateSystems.slice();
    }, r.register = function(t, e) {
      Fu[t] = e;
    }, r.get = function(t) {
      return Fu[t];
    }, r;
  }()
), OC = /^(min|max)?(.+)$/, NC = (
  /** @class */
  function() {
    function r(t) {
      this._timelineOptions = [], this._mediaList = [], this._currentMediaIndices = [], this._api = t;
    }
    return r.prototype.setOption = function(t, e, i) {
      t && (D(Ot(t.series), function(o) {
        o && o.data && re(o.data) && Vh(o.data);
      }), D(Ot(t.dataset), function(o) {
        o && o.source && re(o.source) && Vh(o.source);
      })), t = Z(t);
      var n = this._optionBackup, a = BC(t, e, !n);
      this._newBaseOption = a.baseOption, n ? (a.timelineOptions.length && (n.timelineOptions = a.timelineOptions), a.mediaList.length && (n.mediaList = a.mediaList), a.mediaDefault && (n.mediaDefault = a.mediaDefault)) : this._optionBackup = a;
    }, r.prototype.mountOption = function(t) {
      var e = this._optionBackup;
      return this._timelineOptions = e.timelineOptions, this._mediaList = e.mediaList, this._mediaDefault = e.mediaDefault, this._currentMediaIndices = [], Z(t ? e.baseOption : this._newBaseOption);
    }, r.prototype.getTimelineOption = function(t) {
      var e, i = this._timelineOptions;
      if (i.length) {
        var n = t.getComponent("timeline");
        n && (e = Z(
          // FIXME:TS as TimelineModel or quivlant interface
          i[n.getCurrentIndex()]
        ));
      }
      return e;
    }, r.prototype.getMediaOption = function(t) {
      var e = this._api.getWidth(), i = this._api.getHeight(), n = this._mediaList, a = this._mediaDefault, o = [], s = [];
      if (!n.length && !a)
        return s;
      for (var l = 0, u = n.length; l < u; l++)
        zC(n[l].query, e, i) && o.push(l);
      return !o.length && a && (o = [-1]), o.length && !VC(o, this._currentMediaIndices) && (s = $(o, function(h) {
        return Z(h === -1 ? a.option : n[h].option);
      })), this._currentMediaIndices = o, s;
    }, r;
  }()
);
function BC(r, t, e) {
  var i = [], n, a, o = r.baseOption, s = r.timeline, l = r.options, u = r.media, h = !!r.media, f = !!(l || s || o && o.timeline);
  o ? (a = o, a.timeline || (a.timeline = s)) : ((f || h) && (r.options = r.media = null), a = r), h && z(u) && D(u, function(c) {
    c && c.option && (c.query ? i.push(c) : n || (n = c));
  }), v(a), D(l, function(c) {
    return v(c);
  }), D(i, function(c) {
    return v(c.option);
  });
  function v(c) {
    D(t, function(d) {
      d(c, e);
    });
  }
  return {
    baseOption: a,
    timelineOptions: l || [],
    mediaDefault: n,
    mediaList: i
  };
}
function zC(r, t, e) {
  var i = {
    width: t,
    height: e,
    aspectratio: t / e
    // lower case for convenience.
  }, n = !0;
  return D(r, function(a, o) {
    var s = o.match(OC);
    if (!(!s || !s[1] || !s[2])) {
      var l = s[1], u = s[2].toLowerCase();
      FC(i[u], a, l) || (n = !1);
    }
  }), n;
}
function FC(r, t, e) {
  return e === "min" ? r >= t : e === "max" ? r <= t : r === t;
}
function VC(r, t) {
  return r.join(",") === t.join(",");
}
var De = D, qa = U, bp = ["areaStyle", "lineStyle", "nodeStyle", "linkStyle", "chordStyle", "label", "labelLine"];
function Vu(r) {
  var t = r && r.itemStyle;
  if (t)
    for (var e = 0, i = bp.length; e < i; e++) {
      var n = bp[e], a = t.normal, o = t.emphasis;
      a && a[n] && (r[n] = r[n] || {}, r[n].normal ? it(r[n].normal, a[n]) : r[n].normal = a[n], a[n] = null), o && o[n] && (r[n] = r[n] || {}, r[n].emphasis ? it(r[n].emphasis, o[n]) : r[n].emphasis = o[n], o[n] = null);
    }
}
function Ht(r, t, e) {
  if (r && r[t] && (r[t].normal || r[t].emphasis)) {
    var i = r[t].normal, n = r[t].emphasis;
    i && (e ? (r[t].normal = r[t].emphasis = null, ut(r[t], i)) : r[t] = i), n && (r.emphasis = r.emphasis || {}, r.emphasis[t] = n, n.focus && (r.emphasis.focus = n.focus), n.blurScope && (r.emphasis.blurScope = n.blurScope));
  }
}
function ya(r) {
  Ht(r, "itemStyle"), Ht(r, "lineStyle"), Ht(r, "areaStyle"), Ht(r, "label"), Ht(r, "labelLine"), Ht(r, "upperLabel"), Ht(r, "edgeLabel");
}
function Tt(r, t) {
  var e = qa(r) && r[t], i = qa(e) && e.textStyle;
  if (i)
    for (var n = 0, a = Md.length; n < a; n++) {
      var o = Md[n];
      i.hasOwnProperty(o) && (e[o] = i[o]);
    }
}
function me(r) {
  r && (ya(r), Tt(r, "label"), r.emphasis && Tt(r.emphasis, "label"));
}
function HC(r) {
  if (qa(r)) {
    Vu(r), ya(r), Tt(r, "label"), Tt(r, "upperLabel"), Tt(r, "edgeLabel"), r.emphasis && (Tt(r.emphasis, "label"), Tt(r.emphasis, "upperLabel"), Tt(r.emphasis, "edgeLabel"));
    var t = r.markPoint;
    t && (Vu(t), me(t));
    var e = r.markLine;
    e && (Vu(e), me(e));
    var i = r.markArea;
    i && me(i);
    var n = r.data;
    if (r.type === "graph") {
      n = n || r.nodes;
      var a = r.links || r.edges;
      if (a && !re(a))
        for (var o = 0; o < a.length; o++)
          me(a[o]);
      D(r.categories, function(u) {
        ya(u);
      });
    }
    if (n && !re(n))
      for (var o = 0; o < n.length; o++)
        me(n[o]);
    if (t = r.markPoint, t && t.data)
      for (var s = t.data, o = 0; o < s.length; o++)
        me(s[o]);
    if (e = r.markLine, e && e.data)
      for (var l = e.data, o = 0; o < l.length; o++)
        z(l[o]) ? (me(l[o][0]), me(l[o][1])) : me(l[o]);
    r.type === "gauge" ? (Tt(r, "axisLabel"), Tt(r, "title"), Tt(r, "detail")) : r.type === "treemap" ? (Ht(r.breadcrumb, "itemStyle"), D(r.levels, function(u) {
      ya(u);
    })) : r.type === "tree" && ya(r.leaves);
  }
}
function ar(r) {
  return z(r) ? r : r ? [r] : [];
}
function Sp(r) {
  return (z(r) ? r[0] : r) || {};
}
function $C(r, t) {
  De(ar(r.series), function(i) {
    qa(i) && HC(i);
  });
  var e = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "parallelAxis", "radar"];
  t && e.push("valueAxis", "categoryAxis", "logAxis", "timeAxis"), De(e, function(i) {
    De(ar(r[i]), function(n) {
      n && (Tt(n, "axisLabel"), Tt(n.axisPointer, "label"));
    });
  }), De(ar(r.parallel), function(i) {
    var n = i && i.parallelAxisDefault;
    Tt(n, "axisLabel"), Tt(n && n.axisPointer, "label");
  }), De(ar(r.calendar), function(i) {
    Ht(i, "itemStyle"), Tt(i, "dayLabel"), Tt(i, "monthLabel"), Tt(i, "yearLabel");
  }), De(ar(r.radar), function(i) {
    Tt(i, "name"), i.name && i.axisName == null && (i.axisName = i.name, delete i.name), i.nameGap != null && i.axisNameGap == null && (i.axisNameGap = i.nameGap, delete i.nameGap);
  }), De(ar(r.geo), function(i) {
    qa(i) && (me(i), De(ar(i.regions), function(n) {
      me(n);
    }));
  }), De(ar(r.timeline), function(i) {
    me(i), Ht(i, "label"), Ht(i, "itemStyle"), Ht(i, "controlStyle", !0);
    var n = i.data;
    z(n) && D(n, function(a) {
      U(a) && (Ht(a, "label"), Ht(a, "itemStyle"));
    });
  }), De(ar(r.toolbox), function(i) {
    Ht(i, "iconStyle"), De(i.feature, function(n) {
      Ht(n, "iconStyle");
    });
  }), Tt(Sp(r.axisPointer), "label"), Tt(Sp(r.tooltip).axisPointer, "label");
}
function GC(r, t) {
  for (var e = t.split(","), i = r, n = 0; n < e.length && (i = i && i[e[n]], i != null); n++)
    ;
  return i;
}
function WC(r, t, e, i) {
  for (var n = t.split(","), a = r, o, s = 0; s < n.length - 1; s++)
    o = n[s], a[o] == null && (a[o] = {}), a = a[o];
  a[n[s]] == null && (a[n[s]] = e);
}
function xp(r) {
  r && D(UC, function(t) {
    t[0] in r && !(t[1] in r) && (r[t[1]] = r[t[0]]);
  });
}
var UC = [["x", "left"], ["y", "top"], ["x2", "right"], ["y2", "bottom"]], YC = ["grid", "geo", "parallel", "legend", "toolbox", "title", "visualMap", "dataZoom", "timeline"], Hu = [["borderRadius", "barBorderRadius"], ["borderColor", "barBorderColor"], ["borderWidth", "barBorderWidth"]];
function Kn(r) {
  var t = r && r.itemStyle;
  if (t)
    for (var e = 0; e < Hu.length; e++) {
      var i = Hu[e][1], n = Hu[e][0];
      t[i] != null && (t[n] = t[i]);
    }
}
function wp(r) {
  r && r.alignTo === "edge" && r.margin != null && r.edgeDistance == null && (r.edgeDistance = r.margin);
}
function Mp(r) {
  r && r.downplay && !r.blur && (r.blur = r.downplay);
}
function XC(r) {
  r && r.focusNodeAdjacency != null && (r.emphasis = r.emphasis || {}, r.emphasis.focus == null && (r.emphasis.focus = "adjacency"));
}
function v_(r, t) {
  if (r)
    for (var e = 0; e < r.length; e++)
      t(r[e]), r[e] && v_(r[e].children, t);
}
function d_(r, t) {
  $C(r, t), r.series = Ot(r.series), D(r.series, function(e) {
    if (U(e)) {
      var i = e.type;
      if (i === "line")
        e.clipOverflow != null && (e.clip = e.clipOverflow);
      else if (i === "pie" || i === "gauge") {
        e.clockWise != null && (e.clockwise = e.clockWise), wp(e.label);
        var n = e.data;
        if (n && !re(n))
          for (var a = 0; a < n.length; a++)
            wp(n[a]);
        e.hoverOffset != null && (e.emphasis = e.emphasis || {}, (e.emphasis.scaleSize = null) && (e.emphasis.scaleSize = e.hoverOffset));
      } else if (i === "gauge") {
        var o = GC(e, "pointer.color");
        o != null && WC(e, "itemStyle.color", o);
      } else if (i === "bar") {
        Kn(e), Kn(e.backgroundStyle), Kn(e.emphasis);
        var n = e.data;
        if (n && !re(n))
          for (var a = 0; a < n.length; a++)
            typeof n[a] == "object" && (Kn(n[a]), Kn(n[a] && n[a].emphasis));
      } else if (i === "sunburst") {
        var s = e.highlightPolicy;
        s && (e.emphasis = e.emphasis || {}, e.emphasis.focus || (e.emphasis.focus = s)), Mp(e), v_(e.data, Mp);
      } else i === "graph" || i === "sankey" ? XC(e) : i === "map" && (e.mapType && !e.map && (e.map = e.mapType), e.mapLocation && ut(e, e.mapLocation));
      e.hoverAnimation != null && (e.emphasis = e.emphasis || {}, e.emphasis && e.emphasis.scale == null && (e.emphasis.scale = e.hoverAnimation)), xp(e);
    }
  }), r.dataRange && (r.visualMap = r.dataRange), D(YC, function(e) {
    var i = r[e];
    i && (z(i) || (i = [i]), D(i, function(n) {
      xp(n);
    }));
  });
}
function ZC(r) {
  var t = Q();
  r.eachSeries(function(e) {
    var i = e.get("stack");
    if (i) {
      var n = t.get(i) || t.set(i, []), a = e.getData(), o = {
        // Used for calculate axis extent automatically.
        // TODO: Type getCalculationInfo return more specific type?
        stackResultDimension: a.getCalculationInfo("stackResultDimension"),
        stackedOverDimension: a.getCalculationInfo("stackedOverDimension"),
        stackedDimension: a.getCalculationInfo("stackedDimension"),
        stackedByDimension: a.getCalculationInfo("stackedByDimension"),
        isStackedByIndex: a.getCalculationInfo("isStackedByIndex"),
        data: a,
        seriesModel: e
      };
      if (!o.stackedDimension || !(o.isStackedByIndex || o.stackedByDimension))
        return;
      n.length && a.setCalculationInfo("stackedOnSeries", n[n.length - 1].seriesModel), n.push(o);
    }
  }), t.each(qC);
}
function qC(r) {
  D(r, function(t, e) {
    var i = [], n = [NaN, NaN], a = [t.stackResultDimension, t.stackedOverDimension], o = t.data, s = t.isStackedByIndex, l = t.seriesModel.get("stackStrategy") || "samesign";
    o.modify(a, function(u, h, f) {
      var v = o.get(t.stackedDimension, f);
      if (isNaN(v))
        return n;
      var c, d;
      s ? d = o.getRawIndex(f) : c = o.get(t.stackedByDimension, f);
      for (var p = NaN, g = e - 1; g >= 0; g--) {
        var m = r[g];
        if (s || (d = m.data.rawIndexOf(m.stackedByDimension, c)), d >= 0) {
          var y = m.data.getByRawIndex(m.stackResultDimension, d);
          if (l === "all" || l === "positive" && y > 0 || l === "negative" && y < 0 || l === "samesign" && v >= 0 && y > 0 || l === "samesign" && v <= 0 && y < 0) {
            v = _w(v, y), p = y;
            break;
          }
        }
      }
      return i[0] = v, i[1] = p, i;
    });
  });
}
var Il = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      this.data = t.data || (t.sourceFormat === _r ? {} : []), this.sourceFormat = t.sourceFormat || l_, this.seriesLayoutBy = t.seriesLayoutBy || cr, this.startIndex = t.startIndex || 0, this.dimensionsDetectedCount = t.dimensionsDetectedCount, this.metaRawOption = t.metaRawOption;
      var e = this.dimensionsDefine = t.dimensionsDefine;
      if (e)
        for (var i = 0; i < e.length; i++) {
          var n = e[i];
          n.type == null && f_(this, i) === ae.Must && (n.type = "ordinal");
        }
    }
    return r;
  }()
);
function Uc(r) {
  return r instanceof Il;
}
function yf(r, t, e) {
  e = e || g_(r);
  var i = t.seriesLayoutBy, n = QC(r, e, i, t.sourceHeader, t.dimensions), a = new Il({
    data: r,
    sourceFormat: e,
    seriesLayoutBy: i,
    dimensionsDefine: n.dimensionsDefine,
    startIndex: n.startIndex,
    dimensionsDetectedCount: n.dimensionsDetectedCount,
    metaRawOption: Z(t)
  });
  return a;
}
function p_(r) {
  return new Il({
    data: r,
    sourceFormat: re(r) ? Vr : Ae
  });
}
function KC(r) {
  return new Il({
    data: r.data,
    sourceFormat: r.sourceFormat,
    seriesLayoutBy: r.seriesLayoutBy,
    dimensionsDefine: Z(r.dimensionsDefine),
    startIndex: r.startIndex,
    dimensionsDetectedCount: r.dimensionsDetectedCount
  });
}
function g_(r) {
  var t = l_;
  if (re(r))
    t = Vr;
  else if (z(r)) {
    r.length === 0 && (t = ne);
    for (var e = 0, i = r.length; e < i; e++) {
      var n = r[e];
      if (n != null) {
        if (z(n) || re(n)) {
          t = ne;
          break;
        } else if (U(n)) {
          t = rr;
          break;
        }
      }
    }
  } else if (U(r)) {
    for (var a in r)
      if (Pi(r, a) && ee(r[a])) {
        t = _r;
        break;
      }
  }
  return t;
}
function QC(r, t, e, i, n) {
  var a, o;
  if (!r)
    return {
      dimensionsDefine: Tp(n),
      startIndex: o,
      dimensionsDetectedCount: a
    };
  if (t === ne) {
    var s = r;
    i === "auto" || i == null ? Cp(function(u) {
      u != null && u !== "-" && (H(u) ? o == null && (o = 1) : o = 0);
    }, e, s, 10) : o = mt(i) ? i : i ? 1 : 0, !n && o === 1 && (n = [], Cp(function(u, h) {
      n[h] = u != null ? u + "" : "";
    }, e, s, 1 / 0)), a = n ? n.length : e === Bn ? s.length : s[0] ? s[0].length : null;
  } else if (t === rr)
    n || (n = jC(r));
  else if (t === _r)
    n || (n = [], D(r, function(u, h) {
      n.push(h);
    }));
  else if (t === Ae) {
    var l = no(r[0]);
    a = z(l) && l.length || 1;
  }
  return {
    startIndex: o,
    dimensionsDefine: Tp(n),
    dimensionsDetectedCount: a
  };
}
function jC(r) {
  for (var t = 0, e; t < r.length && !(e = r[t++]); )
    ;
  if (e)
    return gt(e);
}
function Tp(r) {
  if (r) {
    var t = Q();
    return $(r, function(e, i) {
      e = U(e) ? e : {
        name: e
      };
      var n = {
        name: e.name,
        displayName: e.displayName,
        type: e.type
      };
      if (n.name == null)
        return n;
      n.name += "", n.displayName == null && (n.displayName = n.name);
      var a = t.get(n.name);
      return a ? n.name += "-" + a.count++ : t.set(n.name, {
        count: 1
      }), n;
    });
  }
}
function Cp(r, t, e, i) {
  if (t === Bn)
    for (var n = 0; n < e.length && n < i; n++)
      r(e[n] ? e[n][0] : null, n);
  else
    for (var a = e[0] || [], n = 0; n < a.length && n < i; n++)
      r(a[n], n);
}
function m_(r) {
  var t = r.sourceFormat;
  return t === rr || t === _r;
}
var si, li, ui, Ap, Dp, y_ = (
  /** @class */
  function() {
    function r(t, e) {
      var i = Uc(t) ? t : p_(t);
      this._source = i;
      var n = this._data = i.data;
      i.sourceFormat === Vr && (this._offset = 0, this._dimSize = e, this._data = n), Dp(this, n, i);
    }
    return r.prototype.getSource = function() {
      return this._source;
    }, r.prototype.count = function() {
      return 0;
    }, r.prototype.getItem = function(t, e) {
    }, r.prototype.appendData = function(t) {
    }, r.prototype.clean = function() {
    }, r.protoInitialize = function() {
      var t = r.prototype;
      t.pure = !1, t.persistent = !0;
    }(), r.internalField = function() {
      var t;
      Dp = function(o, s, l) {
        var u = l.sourceFormat, h = l.seriesLayoutBy, f = l.startIndex, v = l.dimensionsDefine, c = Ap[Yc(u, h)];
        if (B(o, c), u === Vr)
          o.getItem = e, o.count = n, o.fillStorage = i;
        else {
          var d = __(u, h);
          o.getItem = W(d, null, s, f, v);
          var p = b_(u, h);
          o.count = W(p, null, s, f, v);
        }
      };
      var e = function(o, s) {
        o = o - this._offset, s = s || [];
        for (var l = this._data, u = this._dimSize, h = u * o, f = 0; f < u; f++)
          s[f] = l[h + f];
        return s;
      }, i = function(o, s, l, u) {
        for (var h = this._data, f = this._dimSize, v = 0; v < f; v++) {
          for (var c = u[v], d = c[0] == null ? 1 / 0 : c[0], p = c[1] == null ? -1 / 0 : c[1], g = s - o, m = l[v], y = 0; y < g; y++) {
            var _ = h[y * f + v];
            m[o + y] = _, _ < d && (d = _), _ > p && (p = _);
          }
          c[0] = d, c[1] = p;
        }
      }, n = function() {
        return this._data ? this._data.length / this._dimSize : 0;
      };
      Ap = (t = {}, t[ne + "_" + cr] = {
        pure: !0,
        appendData: a
      }, t[ne + "_" + Bn] = {
        pure: !0,
        appendData: function() {
          throw new Error('Do not support appendData when set seriesLayoutBy: "row".');
        }
      }, t[rr] = {
        pure: !0,
        appendData: a
      }, t[_r] = {
        pure: !0,
        appendData: function(o) {
          var s = this._data;
          D(o, function(l, u) {
            for (var h = s[u] || (s[u] = []), f = 0; f < (l || []).length; f++)
              h.push(l[f]);
          });
        }
      }, t[Ae] = {
        appendData: a
      }, t[Vr] = {
        persistent: !1,
        pure: !0,
        appendData: function(o) {
          this._data = o;
        },
        // Clean self if data is already used.
        clean: function() {
          this._offset += this.count(), this._data = null;
        }
      }, t);
      function a(o) {
        for (var s = 0; s < o.length; s++)
          this._data.push(o[s]);
      }
    }(), r;
  }()
), Lp = function(r, t, e, i) {
  return r[i];
}, JC = (si = {}, si[ne + "_" + cr] = function(r, t, e, i) {
  return r[i + t];
}, si[ne + "_" + Bn] = function(r, t, e, i, n) {
  i += t;
  for (var a = n || [], o = r, s = 0; s < o.length; s++) {
    var l = o[s];
    a[s] = l ? l[i] : null;
  }
  return a;
}, si[rr] = Lp, si[_r] = function(r, t, e, i, n) {
  for (var a = n || [], o = 0; o < e.length; o++) {
    var s = e[o].name, l = r[s];
    a[o] = l ? l[i] : null;
  }
  return a;
}, si[Ae] = Lp, si);
function __(r, t) {
  var e = JC[Yc(r, t)];
  return e;
}
var Ip = function(r, t, e) {
  return r.length;
}, tA = (li = {}, li[ne + "_" + cr] = function(r, t, e) {
  return Math.max(0, r.length - t);
}, li[ne + "_" + Bn] = function(r, t, e) {
  var i = r[0];
  return i ? Math.max(0, i.length - t) : 0;
}, li[rr] = Ip, li[_r] = function(r, t, e) {
  var i = e[0].name, n = r[i];
  return n ? n.length : 0;
}, li[Ae] = Ip, li);
function b_(r, t) {
  var e = tA[Yc(r, t)];
  return e;
}
var $u = function(r, t, e) {
  return r[t];
}, eA = (ui = {}, ui[ne] = $u, ui[rr] = function(r, t, e) {
  return r[e];
}, ui[_r] = $u, ui[Ae] = function(r, t, e) {
  var i = no(r);
  return i instanceof Array ? i[t] : i;
}, ui[Vr] = $u, ui);
function S_(r) {
  var t = eA[r];
  return t;
}
function Yc(r, t) {
  return r === ne ? r + "_" + t : r;
}
function Ln(r, t, e) {
  if (r) {
    var i = r.getRawDataItem(t);
    if (i != null) {
      var n = r.getStore(), a = n.getSource().sourceFormat;
      if (e != null) {
        var o = r.getDimensionIndex(e), s = n.getDimensionProperty(o);
        return S_(a)(i, o, s);
      } else {
        var l = i;
        return a === Ae && (l = no(i)), l;
      }
    }
  }
}
var rA = /\{@(.+?)\}/g, Xc = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getDataParams = function(t, e) {
      var i = this.getData(e), n = this.getRawValue(t, e), a = i.getRawIndex(t), o = i.getName(t), s = i.getRawDataItem(t), l = i.getItemVisual(t, "style"), u = l && l[i.getItemVisual(t, "drawType") || "fill"], h = l && l.stroke, f = this.mainType, v = f === "series", c = i.userOutput && i.userOutput.get();
      return {
        componentType: f,
        componentSubType: this.subType,
        componentIndex: this.componentIndex,
        seriesType: v ? this.subType : null,
        seriesIndex: this.seriesIndex,
        seriesId: v ? this.id : null,
        seriesName: v ? this.name : null,
        name: o,
        dataIndex: a,
        data: s,
        dataType: e,
        value: n,
        color: u,
        borderColor: h,
        dimensionNames: c ? c.fullDimensions : null,
        encode: c ? c.encode : null,
        // Param name list for mapping `a`, `b`, `c`, `d`, `e`
        $vars: ["seriesName", "name", "value"]
      };
    }, r.prototype.getFormattedLabel = function(t, e, i, n, a, o) {
      e = e || "normal";
      var s = this.getData(i), l = this.getDataParams(t, i);
      if (o && (l.value = o.interpolatedValue), n != null && z(l.value) && (l.value = l.value[n]), !a) {
        var u = s.getItemModel(t);
        a = u.get(e === "normal" ? ["label", "formatter"] : [e, "label", "formatter"]);
      }
      if (X(a))
        return l.status = e, l.dimensionIndex = n, a(l);
      if (H(a)) {
        var h = a_(a, l);
        return h.replace(rA, function(f, v) {
          var c = v.length, d = v;
          d.charAt(0) === "[" && d.charAt(c - 1) === "]" && (d = +d.slice(1, c - 1));
          var p = Ln(s, t, d);
          if (o && z(o.interpolatedValue)) {
            var g = s.getDimensionIndex(d);
            g >= 0 && (p = o.interpolatedValue[g]);
          }
          return p != null ? p + "" : "";
        });
      }
    }, r.prototype.getRawValue = function(t, e) {
      return Ln(this.getData(e), t);
    }, r.prototype.formatTooltip = function(t, e, i) {
    }, r;
  }()
);
function Pp(r) {
  var t, e;
  return U(r) ? r.type && (e = r) : t = r, {
    text: t,
    // markers: markers || markersExisting,
    frag: e
  };
}
function Ia(r) {
  return new iA(r);
}
var iA = (
  /** @class */
  function() {
    function r(t) {
      t = t || {}, this._reset = t.reset, this._plan = t.plan, this._count = t.count, this._onDirty = t.onDirty, this._dirty = !0;
    }
    return r.prototype.perform = function(t) {
      var e = this._upstream, i = t && t.skip;
      if (this._dirty && e) {
        var n = this.context;
        n.data = n.outputData = e.context.outputData;
      }
      this.__pipeline && (this.__pipeline.currentTask = this);
      var a;
      this._plan && !i && (a = this._plan(this.context));
      var o = h(this._modBy), s = this._modDataCount || 0, l = h(t && t.modBy), u = t && t.modDataCount || 0;
      (o !== l || s !== u) && (a = "reset");
      function h(y) {
        return !(y >= 1) && (y = 1), y;
      }
      var f;
      (this._dirty || a === "reset") && (this._dirty = !1, f = this._doReset(i)), this._modBy = l, this._modDataCount = u;
      var v = t && t.step;
      if (e ? this._dueEnd = e._outputDueEnd : this._dueEnd = this._count ? this._count(this.context) : 1 / 0, this._progress) {
        var c = this._dueIndex, d = Math.min(v != null ? this._dueIndex + v : 1 / 0, this._dueEnd);
        if (!i && (f || c < d)) {
          var p = this._progress;
          if (z(p))
            for (var g = 0; g < p.length; g++)
              this._doProgress(p[g], c, d, l, u);
          else
            this._doProgress(p, c, d, l, u);
        }
        this._dueIndex = d;
        var m = this._settedOutputEnd != null ? this._settedOutputEnd : d;
        this._outputDueEnd = m;
      } else
        this._dueIndex = this._outputDueEnd = this._settedOutputEnd != null ? this._settedOutputEnd : this._dueEnd;
      return this.unfinished();
    }, r.prototype.dirty = function() {
      this._dirty = !0, this._onDirty && this._onDirty(this.context);
    }, r.prototype._doProgress = function(t, e, i, n, a) {
      Rp.reset(e, i, n, a), this._callingProgress = t, this._callingProgress({
        start: e,
        end: i,
        count: i - e,
        next: Rp.next
      }, this.context);
    }, r.prototype._doReset = function(t) {
      this._dueIndex = this._outputDueEnd = this._dueEnd = 0, this._settedOutputEnd = null;
      var e, i;
      !t && this._reset && (e = this._reset(this.context), e && e.progress && (i = e.forceFirstProgress, e = e.progress), z(e) && !e.length && (e = null)), this._progress = e, this._modBy = this._modDataCount = null;
      var n = this._downstream;
      return n && n.dirty(), i;
    }, r.prototype.unfinished = function() {
      return this._progress && this._dueIndex < this._dueEnd;
    }, r.prototype.pipe = function(t) {
      (this._downstream !== t || this._dirty) && (this._downstream = t, t._upstream = this, t.dirty());
    }, r.prototype.dispose = function() {
      this._disposed || (this._upstream && (this._upstream._downstream = null), this._downstream && (this._downstream._upstream = null), this._dirty = !1, this._disposed = !0);
    }, r.prototype.getUpstream = function() {
      return this._upstream;
    }, r.prototype.getDownstream = function() {
      return this._downstream;
    }, r.prototype.setOutputEnd = function(t) {
      this._outputDueEnd = this._settedOutputEnd = t;
    }, r;
  }()
), Rp = /* @__PURE__ */ function() {
  var r, t, e, i, n, a = {
    reset: function(l, u, h, f) {
      t = l, r = u, e = h, i = f, n = Math.ceil(i / e), a.next = e > 1 && i > 0 ? s : o;
    }
  };
  return a;
  function o() {
    return t < r ? t++ : null;
  }
  function s() {
    var l = t % n * e + Math.ceil(t / n), u = t >= r ? null : l < i ? l : t;
    return t++, u;
  }
}();
function Mn(r, t) {
  var e = t && t.type;
  return e === "ordinal" ? r : (e === "time" && !mt(r) && r != null && r !== "-" && (r = +pr(r)), r == null || r === "" ? NaN : Number(r));
}
Q({
  number: function(r) {
    return parseFloat(r);
  },
  time: function(r) {
    return +pr(r);
  },
  trim: function(r) {
    return H(r) ? Ke(r) : r;
  }
});
var nA = (
  /** @class */
  function() {
    function r(t, e) {
      var i = t === "desc";
      this._resultLT = i ? 1 : -1, e == null && (e = i ? "min" : "max"), this._incomparable = e === "min" ? -1 / 0 : 1 / 0;
    }
    return r.prototype.evaluate = function(t, e) {
      var i = mt(t) ? t : Ns(t), n = mt(e) ? e : Ns(e), a = isNaN(i), o = isNaN(n);
      if (a && (i = this._incomparable), o && (n = this._incomparable), a && o) {
        var s = H(t), l = H(e);
        s && (i = l ? t : 0), l && (n = s ? e : 0);
      }
      return i < n ? this._resultLT : i > n ? -this._resultLT : 0;
    }, r;
  }()
), aA = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getRawData = function() {
      throw new Error("not supported");
    }, r.prototype.getRawDataItem = function(t) {
      throw new Error("not supported");
    }, r.prototype.cloneRawData = function() {
    }, r.prototype.getDimensionInfo = function(t) {
    }, r.prototype.cloneAllDimensionInfo = function() {
    }, r.prototype.count = function() {
    }, r.prototype.retrieveValue = function(t, e) {
    }, r.prototype.retrieveValueFromItem = function(t, e) {
    }, r.prototype.convertValue = function(t, e) {
      return Mn(t, e);
    }, r;
  }()
);
function oA(r, t) {
  var e = new aA(), i = r.data, n = e.sourceFormat = r.sourceFormat, a = r.startIndex, o = "";
  r.seriesLayoutBy !== cr && Qt(o);
  var s = [], l = {}, u = r.dimensionsDefine;
  if (u)
    D(u, function(p, g) {
      var m = p.name, y = {
        index: g,
        name: m,
        displayName: p.displayName
      };
      if (s.push(y), m != null) {
        var _ = "";
        Pi(l, m) && Qt(_), l[m] = y;
      }
    });
  else
    for (var h = 0; h < r.dimensionsDetectedCount; h++)
      s.push({
        index: h
      });
  var f = __(n, cr);
  t.__isBuiltIn && (e.getRawDataItem = function(p) {
    return f(i, a, s, p);
  }, e.getRawData = W(sA, null, r)), e.cloneRawData = W(lA, null, r);
  var v = b_(n, cr);
  e.count = W(v, null, i, a, s);
  var c = S_(n);
  e.retrieveValue = function(p, g) {
    var m = f(i, a, s, p);
    return d(m, g);
  };
  var d = e.retrieveValueFromItem = function(p, g) {
    if (p != null) {
      var m = s[g];
      if (m)
        return c(p, g, m.name);
    }
  };
  return e.getDimensionInfo = W(uA, null, s, l), e.cloneAllDimensionInfo = W(hA, null, s), e;
}
function sA(r) {
  var t = r.sourceFormat;
  if (!Zc(t)) {
    var e = "";
    Qt(e);
  }
  return r.data;
}
function lA(r) {
  var t = r.sourceFormat, e = r.data;
  if (!Zc(t)) {
    var i = "";
    Qt(i);
  }
  if (t === ne) {
    for (var n = [], a = 0, o = e.length; a < o; a++)
      n.push(e[a].slice());
    return n;
  } else if (t === rr) {
    for (var n = [], a = 0, o = e.length; a < o; a++)
      n.push(B({}, e[a]));
    return n;
  }
}
function uA(r, t, e) {
  if (e != null) {
    if (mt(e) || !isNaN(e) && !Pi(t, e))
      return r[e];
    if (Pi(t, e))
      return t[e];
  }
}
function hA(r) {
  return Z(r);
}
var x_ = Q();
function fA(r) {
  r = Z(r);
  var t = r.type, e = "";
  t || Qt(e);
  var i = t.split(":");
  i.length !== 2 && Qt(e);
  var n = !1;
  i[0] === "echarts" && (t = i[1], n = !0), r.__isBuiltIn = n, x_.set(t, r);
}
function cA(r, t, e) {
  var i = Ot(r), n = i.length, a = "";
  n || Qt(a);
  for (var o = 0, s = n; o < s; o++) {
    var l = i[o];
    t = vA(l, t), o !== s - 1 && (t.length = Math.max(t.length, 1));
  }
  return t;
}
function vA(r, t, e, i) {
  var n = "";
  t.length || Qt(n), U(r) || Qt(n);
  var a = r.type, o = x_.get(a);
  o || Qt(n);
  var s = $(t, function(u) {
    return oA(u, o);
  }), l = Ot(o.transform({
    upstream: s[0],
    upstreamList: s,
    config: Z(r.config)
  }));
  return $(l, function(u, h) {
    var f = "";
    U(u) || Qt(f), u.data || Qt(f);
    var v = g_(u.data);
    Zc(v) || Qt(f);
    var c, d = t[0];
    if (d && h === 0 && !u.dimensions) {
      var p = d.startIndex;
      p && (u.data = d.data.slice(0, p).concat(u.data)), c = {
        seriesLayoutBy: cr,
        sourceHeader: p,
        dimensions: d.metaRawOption.dimensions
      };
    } else
      c = {
        seriesLayoutBy: cr,
        sourceHeader: 0,
        dimensions: u.dimensions
      };
    return yf(u.data, c, null);
  });
}
function Zc(r) {
  return r === ne || r === rr;
}
var Pl = "undefined", dA = typeof Uint32Array === Pl ? Array : Uint32Array, pA = typeof Uint16Array === Pl ? Array : Uint16Array, w_ = typeof Int32Array === Pl ? Array : Int32Array, kp = typeof Float64Array === Pl ? Array : Float64Array, M_ = {
  float: kp,
  int: w_,
  // Ordinal data type can be string or int
  ordinal: Array,
  number: Array,
  time: kp
}, Gu;
function qi(r) {
  return r > 65535 ? dA : pA;
}
function Ki() {
  return [1 / 0, -1 / 0];
}
function gA(r) {
  var t = r.constructor;
  return t === Array ? r.slice() : new t(r);
}
function Ep(r, t, e, i, n) {
  var a = M_[e || "float"];
  if (n) {
    var o = r[t], s = o && o.length;
    if (s !== i) {
      for (var l = new a(i), u = 0; u < s; u++)
        l[u] = o[u];
      r[t] = l;
    }
  } else
    r[t] = new a(i);
}
var _f = (
  /** @class */
  function() {
    function r() {
      this._chunks = [], this._rawExtent = [], this._extent = [], this._count = 0, this._rawCount = 0, this._calcDimNameToIdx = Q();
    }
    return r.prototype.initData = function(t, e, i) {
      this._provider = t, this._chunks = [], this._indices = null, this.getRawIndex = this._getRawIdxIdentity;
      var n = t.getSource(), a = this.defaultDimValueGetter = Gu[n.sourceFormat];
      this._dimValueGetter = i || a, this._rawExtent = [], m_(n), this._dimensions = $(e, function(o) {
        return {
          // Only pick these two props. Not leak other properties like orderMeta.
          type: o.type,
          property: o.property
        };
      }), this._initDataFromProvider(0, t.count());
    }, r.prototype.getProvider = function() {
      return this._provider;
    }, r.prototype.getSource = function() {
      return this._provider.getSource();
    }, r.prototype.ensureCalculationDimension = function(t, e) {
      var i = this._calcDimNameToIdx, n = this._dimensions, a = i.get(t);
      if (a != null) {
        if (n[a].type === e)
          return a;
      } else
        a = n.length;
      return n[a] = {
        type: e
      }, i.set(t, a), this._chunks[a] = new M_[e || "float"](this._rawCount), this._rawExtent[a] = Ki(), a;
    }, r.prototype.collectOrdinalMeta = function(t, e) {
      var i = this._chunks[t], n = this._dimensions[t], a = this._rawExtent, o = n.ordinalOffset || 0, s = i.length;
      o === 0 && (a[t] = Ki());
      for (var l = a[t], u = o; u < s; u++) {
        var h = i[u] = e.parseAndCollect(i[u]);
        isNaN(h) || (l[0] = Math.min(h, l[0]), l[1] = Math.max(h, l[1]));
      }
      n.ordinalMeta = e, n.ordinalOffset = s, n.type = "ordinal";
    }, r.prototype.getOrdinalMeta = function(t) {
      var e = this._dimensions[t], i = e.ordinalMeta;
      return i;
    }, r.prototype.getDimensionProperty = function(t) {
      var e = this._dimensions[t];
      return e && e.property;
    }, r.prototype.appendData = function(t) {
      var e = this._provider, i = this.count();
      e.appendData(t);
      var n = e.count();
      return e.persistent || (n += i), i < n && this._initDataFromProvider(i, n, !0), [i, n];
    }, r.prototype.appendValues = function(t, e) {
      for (var i = this._chunks, n = this._dimensions, a = n.length, o = this._rawExtent, s = this.count(), l = s + Math.max(t.length, e || 0), u = 0; u < a; u++) {
        var h = n[u];
        Ep(i, u, h.type, l, !0);
      }
      for (var f = [], v = s; v < l; v++)
        for (var c = v - s, d = 0; d < a; d++) {
          var h = n[d], p = Gu.arrayRows.call(this, t[c] || f, h.property, c, d);
          i[d][v] = p;
          var g = o[d];
          p < g[0] && (g[0] = p), p > g[1] && (g[1] = p);
        }
      return this._rawCount = this._count = l, {
        start: s,
        end: l
      };
    }, r.prototype._initDataFromProvider = function(t, e, i) {
      for (var n = this._provider, a = this._chunks, o = this._dimensions, s = o.length, l = this._rawExtent, u = $(o, function(y) {
        return y.property;
      }), h = 0; h < s; h++) {
        var f = o[h];
        l[h] || (l[h] = Ki()), Ep(a, h, f.type, e, i);
      }
      if (n.fillStorage)
        n.fillStorage(t, e, a, l);
      else
        for (var v = [], c = t; c < e; c++) {
          v = n.getItem(c, v);
          for (var d = 0; d < s; d++) {
            var p = a[d], g = this._dimValueGetter(v, u[d], c, d);
            p[c] = g;
            var m = l[d];
            g < m[0] && (m[0] = g), g > m[1] && (m[1] = g);
          }
        }
      !n.persistent && n.clean && n.clean(), this._rawCount = this._count = e, this._extent = [];
    }, r.prototype.count = function() {
      return this._count;
    }, r.prototype.get = function(t, e) {
      if (!(e >= 0 && e < this._count))
        return NaN;
      var i = this._chunks[t];
      return i ? i[this.getRawIndex(e)] : NaN;
    }, r.prototype.getValues = function(t, e) {
      var i = [], n = [];
      if (e == null) {
        e = t, t = [];
        for (var a = 0; a < this._dimensions.length; a++)
          n.push(a);
      } else
        n = t;
      for (var a = 0, o = n.length; a < o; a++)
        i.push(this.get(n[a], e));
      return i;
    }, r.prototype.getByRawIndex = function(t, e) {
      if (!(e >= 0 && e < this._rawCount))
        return NaN;
      var i = this._chunks[t];
      return i ? i[e] : NaN;
    }, r.prototype.getSum = function(t) {
      var e = this._chunks[t], i = 0;
      if (e)
        for (var n = 0, a = this.count(); n < a; n++) {
          var o = this.get(t, n);
          isNaN(o) || (i += o);
        }
      return i;
    }, r.prototype.getMedian = function(t) {
      var e = [];
      this.each([t], function(a) {
        isNaN(a) || e.push(a);
      });
      var i = e.sort(function(a, o) {
        return a - o;
      }), n = this.count();
      return n === 0 ? 0 : n % 2 === 1 ? i[(n - 1) / 2] : (i[n / 2] + i[n / 2 - 1]) / 2;
    }, r.prototype.indexOfRawIndex = function(t) {
      if (t >= this._rawCount || t < 0)
        return -1;
      if (!this._indices)
        return t;
      var e = this._indices, i = e[t];
      if (i != null && i < this._count && i === t)
        return t;
      for (var n = 0, a = this._count - 1; n <= a; ) {
        var o = (n + a) / 2 | 0;
        if (e[o] < t)
          n = o + 1;
        else if (e[o] > t)
          a = o - 1;
        else
          return o;
      }
      return -1;
    }, r.prototype.indicesOfNearest = function(t, e, i) {
      var n = this._chunks, a = n[t], o = [];
      if (!a)
        return o;
      i == null && (i = 1 / 0);
      for (var s = 1 / 0, l = -1, u = 0, h = 0, f = this.count(); h < f; h++) {
        var v = this.getRawIndex(h), c = e - a[v], d = Math.abs(c);
        d <= i && ((d < s || d === s && c >= 0 && l < 0) && (s = d, l = c, u = 0), c === l && (o[u++] = h));
      }
      return o.length = u, o;
    }, r.prototype.getIndices = function() {
      var t, e = this._indices;
      if (e) {
        var i = e.constructor, n = this._count;
        if (i === Array) {
          t = new i(n);
          for (var a = 0; a < n; a++)
            t[a] = e[a];
        } else
          t = new i(e.buffer, 0, n);
      } else {
        var i = qi(this._rawCount);
        t = new i(this.count());
        for (var a = 0; a < t.length; a++)
          t[a] = a;
      }
      return t;
    }, r.prototype.filter = function(t, e) {
      if (!this._count)
        return this;
      for (var i = this.clone(), n = i.count(), a = qi(i._rawCount), o = new a(n), s = [], l = t.length, u = 0, h = t[0], f = i._chunks, v = 0; v < n; v++) {
        var c = void 0, d = i.getRawIndex(v);
        if (l === 0)
          c = e(v);
        else if (l === 1) {
          var p = f[h][d];
          c = e(p, v);
        } else {
          for (var g = 0; g < l; g++)
            s[g] = f[t[g]][d];
          s[g] = v, c = e.apply(null, s);
        }
        c && (o[u++] = d);
      }
      return u < n && (i._indices = o), i._count = u, i._extent = [], i._updateGetRawIdx(), i;
    }, r.prototype.selectRange = function(t) {
      var e = this.clone(), i = e._count;
      if (!i)
        return this;
      var n = gt(t), a = n.length;
      if (!a)
        return this;
      var o = e.count(), s = qi(e._rawCount), l = new s(o), u = 0, h = n[0], f = t[h][0], v = t[h][1], c = e._chunks, d = !1;
      if (!e._indices) {
        var p = 0;
        if (a === 1) {
          for (var g = c[n[0]], m = 0; m < i; m++) {
            var y = g[m];
            (y >= f && y <= v || isNaN(y)) && (l[u++] = p), p++;
          }
          d = !0;
        } else if (a === 2) {
          for (var g = c[n[0]], _ = c[n[1]], b = t[n[1]][0], x = t[n[1]][1], m = 0; m < i; m++) {
            var y = g[m], S = _[m];
            (y >= f && y <= v || isNaN(y)) && (S >= b && S <= x || isNaN(S)) && (l[u++] = p), p++;
          }
          d = !0;
        }
      }
      if (!d)
        if (a === 1)
          for (var m = 0; m < o; m++) {
            var w = e.getRawIndex(m), y = c[n[0]][w];
            (y >= f && y <= v || isNaN(y)) && (l[u++] = w);
          }
        else
          for (var m = 0; m < o; m++) {
            for (var T = !0, w = e.getRawIndex(m), A = 0; A < a; A++) {
              var L = n[A], y = c[L][w];
              (y < t[L][0] || y > t[L][1]) && (T = !1);
            }
            T && (l[u++] = e.getRawIndex(m));
          }
      return u < o && (e._indices = l), e._count = u, e._extent = [], e._updateGetRawIdx(), e;
    }, r.prototype.map = function(t, e) {
      var i = this.clone(t);
      return this._updateDims(i, t, e), i;
    }, r.prototype.modify = function(t, e) {
      this._updateDims(this, t, e);
    }, r.prototype._updateDims = function(t, e, i) {
      for (var n = t._chunks, a = [], o = e.length, s = t.count(), l = [], u = t._rawExtent, h = 0; h < e.length; h++)
        u[e[h]] = Ki();
      for (var f = 0; f < s; f++) {
        for (var v = t.getRawIndex(f), c = 0; c < o; c++)
          l[c] = n[e[c]][v];
        l[o] = f;
        var d = i && i.apply(null, l);
        if (d != null) {
          typeof d != "object" && (a[0] = d, d = a);
          for (var h = 0; h < d.length; h++) {
            var p = e[h], g = d[h], m = u[p], y = n[p];
            y && (y[v] = g), g < m[0] && (m[0] = g), g > m[1] && (m[1] = g);
          }
        }
      }
    }, r.prototype.lttbDownSample = function(t, e) {
      var i = this.clone([t], !0), n = i._chunks, a = n[t], o = this.count(), s = 0, l = Math.floor(1 / e), u = this.getRawIndex(0), h, f, v, c = new (qi(this._rawCount))(Math.min((Math.ceil(o / l) + 2) * 2, o));
      c[s++] = u;
      for (var d = 1; d < o - 1; d += l) {
        for (var p = Math.min(d + l, o - 1), g = Math.min(d + l * 2, o), m = (g + p) / 2, y = 0, _ = p; _ < g; _++) {
          var b = this.getRawIndex(_), x = a[b];
          isNaN(x) || (y += x);
        }
        y /= g - p;
        var S = d, w = Math.min(d + l, o), T = d - 1, A = a[u];
        h = -1, v = S;
        for (var L = -1, M = 0, _ = S; _ < w; _++) {
          var b = this.getRawIndex(_), x = a[b];
          if (isNaN(x)) {
            M++, L < 0 && (L = b);
            continue;
          }
          f = Math.abs((T - m) * (x - A) - (T - _) * (y - A)), f > h && (h = f, v = b);
        }
        M > 0 && M < w - S && (c[s++] = Math.min(L, v), v = Math.max(L, v)), c[s++] = v, u = v;
      }
      return c[s++] = this.getRawIndex(o - 1), i._count = s, i._indices = c, i.getRawIndex = this._getRawIdx, i;
    }, r.prototype.minmaxDownSample = function(t, e) {
      for (var i = this.clone([t], !0), n = i._chunks, a = Math.floor(1 / e), o = n[t], s = this.count(), l = new (qi(this._rawCount))(Math.ceil(s / a) * 2), u = 0, h = 0; h < s; h += a) {
        var f = h, v = o[this.getRawIndex(f)], c = h, d = o[this.getRawIndex(c)], p = a;
        h + a > s && (p = s - h);
        for (var g = 0; g < p; g++) {
          var m = this.getRawIndex(h + g), y = o[m];
          y < v && (v = y, f = h + g), y > d && (d = y, c = h + g);
        }
        var _ = this.getRawIndex(f), b = this.getRawIndex(c);
        f < c ? (l[u++] = _, l[u++] = b) : (l[u++] = b, l[u++] = _);
      }
      return i._count = u, i._indices = l, i._updateGetRawIdx(), i;
    }, r.prototype.downSample = function(t, e, i, n) {
      for (var a = this.clone([t], !0), o = a._chunks, s = [], l = Math.floor(1 / e), u = o[t], h = this.count(), f = a._rawExtent[t] = Ki(), v = new (qi(this._rawCount))(Math.ceil(h / l)), c = 0, d = 0; d < h; d += l) {
        l > h - d && (l = h - d, s.length = l);
        for (var p = 0; p < l; p++) {
          var g = this.getRawIndex(d + p);
          s[p] = u[g];
        }
        var m = i(s), y = this.getRawIndex(Math.min(d + n(s, m) || 0, h - 1));
        u[y] = m, m < f[0] && (f[0] = m), m > f[1] && (f[1] = m), v[c++] = y;
      }
      return a._count = c, a._indices = v, a._updateGetRawIdx(), a;
    }, r.prototype.each = function(t, e) {
      if (this._count)
        for (var i = t.length, n = this._chunks, a = 0, o = this.count(); a < o; a++) {
          var s = this.getRawIndex(a);
          switch (i) {
            case 0:
              e(a);
              break;
            case 1:
              e(n[t[0]][s], a);
              break;
            case 2:
              e(n[t[0]][s], n[t[1]][s], a);
              break;
            default:
              for (var l = 0, u = []; l < i; l++)
                u[l] = n[t[l]][s];
              u[l] = a, e.apply(null, u);
          }
        }
    }, r.prototype.getDataExtent = function(t) {
      var e = this._chunks[t], i = Ki();
      if (!e)
        return i;
      var n = this.count(), a = !this._indices, o;
      if (a)
        return this._rawExtent[t].slice();
      if (o = this._extent[t], o)
        return o.slice();
      o = i;
      for (var s = o[0], l = o[1], u = 0; u < n; u++) {
        var h = this.getRawIndex(u), f = e[h];
        f < s && (s = f), f > l && (l = f);
      }
      return o = [s, l], this._extent[t] = o, o;
    }, r.prototype.getRawDataItem = function(t) {
      var e = this.getRawIndex(t);
      if (this._provider.persistent)
        return this._provider.getItem(e);
      for (var i = [], n = this._chunks, a = 0; a < n.length; a++)
        i.push(n[a][e]);
      return i;
    }, r.prototype.clone = function(t, e) {
      var i = new r(), n = this._chunks, a = t && Pn(t, function(s, l) {
        return s[l] = !0, s;
      }, {});
      if (a)
        for (var o = 0; o < n.length; o++)
          i._chunks[o] = a[o] ? gA(n[o]) : n[o];
      else
        i._chunks = n;
      return this._copyCommonProps(i), e || (i._indices = this._cloneIndices()), i._updateGetRawIdx(), i;
    }, r.prototype._copyCommonProps = function(t) {
      t._count = this._count, t._rawCount = this._rawCount, t._provider = this._provider, t._dimensions = this._dimensions, t._extent = Z(this._extent), t._rawExtent = Z(this._rawExtent);
    }, r.prototype._cloneIndices = function() {
      if (this._indices) {
        var t = this._indices.constructor, e = void 0;
        if (t === Array) {
          var i = this._indices.length;
          e = new t(i);
          for (var n = 0; n < i; n++)
            e[n] = this._indices[n];
        } else
          e = new t(this._indices);
        return e;
      }
      return null;
    }, r.prototype._getRawIdxIdentity = function(t) {
      return t;
    }, r.prototype._getRawIdx = function(t) {
      return t < this._count && t >= 0 ? this._indices[t] : -1;
    }, r.prototype._updateGetRawIdx = function() {
      this.getRawIndex = this._indices ? this._getRawIdx : this._getRawIdxIdentity;
    }, r.internalField = function() {
      function t(e, i, n, a) {
        return Mn(e[a], this._dimensions[a]);
      }
      Gu = {
        arrayRows: t,
        objectRows: function(e, i, n, a) {
          return Mn(e[i], this._dimensions[a]);
        },
        keyedColumns: t,
        original: function(e, i, n, a) {
          var o = e && (e.value == null ? e : e.value);
          return Mn(o instanceof Array ? o[a] : o, this._dimensions[a]);
        },
        typedArray: function(e, i, n, a) {
          return e[a];
        }
      };
    }(), r;
  }()
), mA = (
  /** @class */
  function() {
    function r(t) {
      this._sourceList = [], this._storeList = [], this._upstreamSignList = [], this._versionSignBase = 0, this._dirty = !0, this._sourceHost = t;
    }
    return r.prototype.dirty = function() {
      this._setLocalSource([], []), this._storeList = [], this._dirty = !0;
    }, r.prototype._setLocalSource = function(t, e) {
      this._sourceList = t, this._upstreamSignList = e, this._versionSignBase++, this._versionSignBase > 9e10 && (this._versionSignBase = 0);
    }, r.prototype._getVersionSign = function() {
      return this._sourceHost.uid + "_" + this._versionSignBase;
    }, r.prototype.prepareSource = function() {
      this._isDirty() && (this._createSource(), this._dirty = !1);
    }, r.prototype._createSource = function() {
      this._setLocalSource([], []);
      var t = this._sourceHost, e = this._getUpstreamSourceManagers(), i = !!e.length, n, a;
      if (Bo(t)) {
        var o = t, s = void 0, l = void 0, u = void 0;
        if (i) {
          var h = e[0];
          h.prepareSource(), u = h.getSource(), s = u.data, l = u.sourceFormat, a = [h._getVersionSign()];
        } else
          s = o.get("data", !0), l = re(s) ? Vr : Ae, a = [];
        var f = this._getSourceMetaRawOption() || {}, v = u && u.metaRawOption || {}, c = j(f.seriesLayoutBy, v.seriesLayoutBy) || null, d = j(f.sourceHeader, v.sourceHeader), p = j(f.dimensions, v.dimensions), g = c !== v.seriesLayoutBy || !!d != !!v.sourceHeader || p;
        n = g ? [yf(s, {
          seriesLayoutBy: c,
          sourceHeader: d,
          dimensions: p
        }, l)] : [];
      } else {
        var m = t;
        if (i) {
          var y = this._applyTransform(e);
          n = y.sourceList, a = y.upstreamSignList;
        } else {
          var _ = m.get("source", !0);
          n = [yf(_, this._getSourceMetaRawOption(), null)], a = [];
        }
      }
      this._setLocalSource(n, a);
    }, r.prototype._applyTransform = function(t) {
      var e = this._sourceHost, i = e.get("transform", !0), n = e.get("fromTransformResult", !0);
      if (n != null) {
        var a = "";
        t.length !== 1 && Op(a);
      }
      var o, s = [], l = [];
      return D(t, function(u) {
        u.prepareSource();
        var h = u.getSource(n || 0), f = "";
        n != null && !h && Op(f), s.push(h), l.push(u._getVersionSign());
      }), i ? o = cA(i, s, {
        datasetIndex: e.componentIndex
      }) : n != null && (o = [KC(s[0])]), {
        sourceList: o,
        upstreamSignList: l
      };
    }, r.prototype._isDirty = function() {
      if (this._dirty)
        return !0;
      for (var t = this._getUpstreamSourceManagers(), e = 0; e < t.length; e++) {
        var i = t[e];
        if (
          // Consider the case that there is ancestor diry, call it recursively.
          // The performance is probably not an issue because usually the chain is not long.
          i._isDirty() || this._upstreamSignList[e] !== i._getVersionSign()
        )
          return !0;
      }
    }, r.prototype.getSource = function(t) {
      t = t || 0;
      var e = this._sourceList[t];
      if (!e) {
        var i = this._getUpstreamSourceManagers();
        return i[0] && i[0].getSource(t);
      }
      return e;
    }, r.prototype.getSharedDataStore = function(t) {
      var e = t.makeStoreSchema();
      return this._innerGetDataStore(e.dimensions, t.source, e.hash);
    }, r.prototype._innerGetDataStore = function(t, e, i) {
      var n = 0, a = this._storeList, o = a[n];
      o || (o = a[n] = {});
      var s = o[i];
      if (!s) {
        var l = this._getUpstreamSourceManagers()[0];
        Bo(this._sourceHost) && l ? s = l._innerGetDataStore(t, e, i) : (s = new _f(), s.initData(new y_(e, t.length), t)), o[i] = s;
      }
      return s;
    }, r.prototype._getUpstreamSourceManagers = function() {
      var t = this._sourceHost;
      if (Bo(t)) {
        var e = h_(t);
        return e ? [e.getSourceManager()] : [];
      } else
        return $(MC(t), function(i) {
          return i.getSourceManager();
        });
    }, r.prototype._getSourceMetaRawOption = function() {
      var t = this._sourceHost, e, i, n;
      if (Bo(t))
        e = t.get("seriesLayoutBy", !0), i = t.get("sourceHeader", !0), n = t.get("dimensions", !0);
      else if (!this._getUpstreamSourceManagers().length) {
        var a = t;
        e = a.get("seriesLayoutBy", !0), i = a.get("sourceHeader", !0), n = a.get("dimensions", !0);
      }
      return {
        seriesLayoutBy: e,
        sourceHeader: i,
        dimensions: n
      };
    }, r;
  }()
);
function Bo(r) {
  return r.mainType === "series";
}
function Op(r) {
  throw new Error(r);
}
var yA = "line-height:1";
function T_(r) {
  var t = r.lineHeight;
  return t == null ? yA : "line-height:" + Kt(t + "") + "px";
}
function C_(r, t) {
  var e = r.color || "#6e7079", i = r.fontSize || 12, n = r.fontWeight || "400", a = r.color || "#464646", o = r.fontSize || 14, s = r.fontWeight || "900";
  return t === "html" ? {
    // eslint-disable-next-line max-len
    nameStyle: "font-size:" + Kt(i + "") + "px;color:" + Kt(e) + ";font-weight:" + Kt(n + ""),
    // eslint-disable-next-line max-len
    valueStyle: "font-size:" + Kt(o + "") + "px;color:" + Kt(a) + ";font-weight:" + Kt(s + "")
  } : {
    nameStyle: {
      fontSize: i,
      fill: e,
      fontWeight: n
    },
    valueStyle: {
      fontSize: o,
      fill: a,
      fontWeight: s
    }
  };
}
var _A = [0, 10, 20, 30], bA = ["", `
`, `

`, `


`];
function Oi(r, t) {
  return t.type = r, t;
}
function bf(r) {
  return r.type === "section";
}
function A_(r) {
  return bf(r) ? SA : xA;
}
function D_(r) {
  if (bf(r)) {
    var t = 0, e = r.blocks.length, i = e > 1 || e > 0 && !r.noHeader;
    return D(r.blocks, function(n) {
      var a = D_(n);
      a >= t && (t = a + +(i && // 0 always can not be readable gap level.
      (!a || bf(n) && !n.noHeader)));
    }), t;
  }
  return 0;
}
function SA(r, t, e, i) {
  var n = t.noHeader, a = wA(D_(t)), o = [], s = t.blocks || [];
  Je(!s || z(s)), s = s || [];
  var l = r.orderMode;
  if (t.sortBlocks && l) {
    s = s.slice();
    var u = {
      valueAsc: "asc",
      valueDesc: "desc"
    };
    if (Pi(u, l)) {
      var h = new nA(u[l], null);
      s.sort(function(p, g) {
        return h.evaluate(p.sortParam, g.sortParam);
      });
    } else l === "seriesDesc" && s.reverse();
  }
  D(s, function(p, g) {
    var m = t.valueFormatter, y = A_(p)(
      // Inherit valueFormatter
      m ? B(B({}, r), {
        valueFormatter: m
      }) : r,
      p,
      g > 0 ? a.html : 0,
      i
    );
    y != null && o.push(y);
  });
  var f = r.renderMode === "richText" ? o.join(a.richText) : Sf(i, o.join(""), n ? e : a.html);
  if (n)
    return f;
  var v = mf(t.header, "ordinal", r.useUTC), c = C_(i, r.renderMode).nameStyle, d = T_(i);
  return r.renderMode === "richText" ? L_(r, v, c) + a.richText + f : Sf(i, '<div style="' + c + ";" + d + ';">' + Kt(v) + "</div>" + f, e);
}
function xA(r, t, e, i) {
  var n = r.renderMode, a = t.noName, o = t.noValue, s = !t.markerType, l = t.name, u = r.useUTC, h = t.valueFormatter || r.valueFormatter || function(b) {
    return b = z(b) ? b : [b], $(b, function(x, S) {
      return mf(x, z(c) ? c[S] : c, u);
    });
  };
  if (!(a && o)) {
    var f = s ? "" : r.markupStyleCreator.makeTooltipMarker(t.markerType, t.markerColor || "#333", n), v = a ? "" : mf(l, "ordinal", u), c = t.valueType, d = o ? [] : h(t.value, t.dataIndex), p = !s || !a, g = !s && a, m = C_(i, n), y = m.nameStyle, _ = m.valueStyle;
    return n === "richText" ? (s ? "" : f) + (a ? "" : L_(r, v, y)) + (o ? "" : CA(r, d, p, g, _)) : Sf(i, (s ? "" : f) + (a ? "" : MA(v, !s, y)) + (o ? "" : TA(d, p, g, _)), e);
  }
}
function Np(r, t, e, i, n, a) {
  if (r) {
    var o = A_(r), s = {
      useUTC: n,
      renderMode: e,
      orderMode: i,
      markupStyleCreator: t,
      valueFormatter: r.valueFormatter
    };
    return o(s, r, 0, a);
  }
}
function wA(r) {
  return {
    html: _A[r],
    richText: bA[r]
  };
}
function Sf(r, t, e) {
  var i = '<div style="clear:both"></div>', n = "margin: " + e + "px 0 0", a = T_(r);
  return '<div style="' + n + ";" + a + ';">' + t + i + "</div>";
}
function MA(r, t, e) {
  var i = t ? "margin-left:2px" : "";
  return '<span style="' + e + ";" + i + '">' + Kt(r) + "</span>";
}
function TA(r, t, e, i) {
  var n = e ? "10px" : "20px", a = t ? "float:right;margin-left:" + n : "";
  return r = z(r) ? r : [r], '<span style="' + a + ";" + i + '">' + $(r, function(o) {
    return Kt(o);
  }).join("&nbsp;&nbsp;") + "</span>";
}
function L_(r, t, e) {
  return r.markupStyleCreator.wrapRichTextStyle(t, e);
}
function CA(r, t, e, i, n) {
  var a = [n], o = i ? 10 : 20;
  return e && a.push({
    padding: [0, 0, 0, o],
    align: "right"
  }), r.markupStyleCreator.wrapRichTextStyle(z(t) ? t.join("  ") : t, a);
}
function AA(r, t) {
  var e = r.getData().getItemVisual(t, "style"), i = e[r.visualDrawType];
  return ki(i);
}
function I_(r, t) {
  var e = r.get("padding");
  return e ?? (t === "richText" ? [8, 10] : 10);
}
var Wu = (
  /** @class */
  function() {
    function r() {
      this.richTextStyles = {}, this._nextStyleNameId = s0();
    }
    return r.prototype._generateStyleName = function() {
      return "__EC_aUTo_" + this._nextStyleNameId++;
    }, r.prototype.makeTooltipMarker = function(t, e, i) {
      var n = i === "richText" ? this._generateStyleName() : null, a = pC({
        color: e,
        type: t,
        renderMode: i,
        markerId: n
      });
      return H(a) ? a : (this.richTextStyles[n] = a.style, a.content);
    }, r.prototype.wrapRichTextStyle = function(t, e) {
      var i = {};
      z(e) ? D(e, function(a) {
        return B(i, a);
      }) : B(i, e);
      var n = this._generateStyleName();
      return this.richTextStyles[n] = i, "{" + n + "|" + t + "}";
    }, r;
  }()
);
function DA(r) {
  var t = r.series, e = r.dataIndex, i = r.multipleSeries, n = t.getData(), a = n.mapDimensionsAll("defaultedTooltip"), o = a.length, s = t.getRawValue(e), l = z(s), u = AA(t, e), h, f, v, c;
  if (o > 1 || l && !o) {
    var d = LA(s, t, e, a, u);
    h = d.inlineValues, f = d.inlineValueTypes, v = d.blocks, c = d.inlineValues[0];
  } else if (o) {
    var p = n.getDimensionInfo(a[0]);
    c = h = Ln(n, e, a[0]), f = p.type;
  } else
    c = h = l ? s[0] : s;
  var g = bc(t), m = g && t.name || "", y = n.getName(e), _ = i ? m : y;
  return Oi("section", {
    header: m,
    // When series name is not specified, do not show a header line with only '-'.
    // This case always happens in tooltip.trigger: 'item'.
    noHeader: i || !g,
    sortParam: c,
    blocks: [Oi("nameValue", {
      markerType: "item",
      markerColor: u,
      // Do not mix display seriesName and itemName in one tooltip,
      // which might confuses users.
      name: _,
      // name dimension might be auto assigned, where the name might
      // be not readable. So we check trim here.
      noName: !Ke(_),
      value: h,
      valueType: f,
      dataIndex: e
    })].concat(v || [])
  });
}
function LA(r, t, e, i, n) {
  var a = t.getData(), o = Pn(r, function(f, v, c) {
    var d = a.getDimensionInfo(c);
    return f = f || d && d.tooltip !== !1 && d.displayName != null;
  }, !1), s = [], l = [], u = [];
  i.length ? D(i, function(f) {
    h(Ln(a, e, f), f);
  }) : D(r, h);
  function h(f, v) {
    var c = a.getDimensionInfo(v);
    !c || c.otherDims.tooltip === !1 || (o ? u.push(Oi("nameValue", {
      markerType: "subItem",
      markerColor: n,
      name: c.displayName,
      value: f,
      valueType: c.type
    })) : (s.push(f), l.push(c.type)));
  }
  return {
    inlineValues: s,
    inlineValueTypes: l,
    blocks: u
  };
}
var Mr = yt();
function zo(r, t) {
  return r.getName(t) || r.getId(t);
}
var IA = "__universalTransitionEnabled", er = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e._selectedDataIndicesMap = {}, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.seriesIndex = this.componentIndex, this.dataTask = Ia({
        count: RA,
        reset: kA
      }), this.dataTask.context = {
        model: this
      }, this.mergeDefaultAndTheme(e, n);
      var a = Mr(this).sourceManager = new mA(this);
      a.prepareSource();
      var o = this.getInitialData(e, n);
      zp(o, this), this.dataTask.context.data = o, Mr(this).dataBeforeProcessed = o, Bp(this), this._initSelectedMapFromData(o);
    }, t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = Za(this), a = n ? co(e) : {}, o = this.subType;
      ht.hasClass(o) && (o += "Series"), it(e, i.getTheme().get(this.subType)), it(e, this.getDefaultOption()), nf(e, "label", ["show"]), this.fillDataTextStyle(e.data), n && Dn(e, a, n);
    }, t.prototype.mergeOption = function(e, i) {
      e = it(this.option, e, !0), this.fillDataTextStyle(e.data);
      var n = Za(this);
      n && Dn(this.option, e, n);
      var a = Mr(this).sourceManager;
      a.dirty(), a.prepareSource();
      var o = this.getInitialData(e, i);
      zp(o, this), this.dataTask.dirty(), this.dataTask.context.data = o, Mr(this).dataBeforeProcessed = o, Bp(this), this._initSelectedMapFromData(o);
    }, t.prototype.fillDataTextStyle = function(e) {
      if (e && !re(e))
        for (var i = ["show"], n = 0; n < e.length; n++)
          e[n] && e[n].label && nf(e[n], "label", i);
    }, t.prototype.getInitialData = function(e, i) {
    }, t.prototype.appendData = function(e) {
      var i = this.getRawData();
      i.appendData(e.data);
    }, t.prototype.getData = function(e) {
      var i = xf(this);
      if (i) {
        var n = i.context.data;
        return e == null || !n.getLinkedData ? n : n.getLinkedData(e);
      } else
        return Mr(this).data;
    }, t.prototype.getAllData = function() {
      var e = this.getData();
      return e && e.getLinkedDataAll ? e.getLinkedDataAll() : [{
        data: e
      }];
    }, t.prototype.setData = function(e) {
      var i = xf(this);
      if (i) {
        var n = i.context;
        n.outputData = e, i !== this.dataTask && (n.data = e);
      }
      Mr(this).data = e;
    }, t.prototype.getEncode = function() {
      var e = this.get("encode", !0);
      if (e)
        return Q(e);
    }, t.prototype.getSourceManager = function() {
      return Mr(this).sourceManager;
    }, t.prototype.getSource = function() {
      return this.getSourceManager().getSource();
    }, t.prototype.getRawData = function() {
      return Mr(this).dataBeforeProcessed;
    }, t.prototype.getColorBy = function() {
      var e = this.get("colorBy");
      return e || "series";
    }, t.prototype.isColorBySeries = function() {
      return this.getColorBy() === "series";
    }, t.prototype.getBaseAxis = function() {
      var e = this.coordinateSystem;
      return e && e.getBaseAxis && e.getBaseAxis();
    }, t.prototype.formatTooltip = function(e, i, n) {
      return DA({
        series: this,
        dataIndex: e,
        multipleSeries: i
      });
    }, t.prototype.isAnimationEnabled = function() {
      var e = this.ecModel;
      if (K.node && !(e && e.ssr))
        return !1;
      var i = this.getShallow("animation");
      return i && this.getData().count() > this.getShallow("animationThreshold") && (i = !1), !!i;
    }, t.prototype.restoreData = function() {
      this.dataTask.dirty();
    }, t.prototype.getColorFromPalette = function(e, i, n) {
      var a = this.ecModel, o = $c.prototype.getColorFromPalette.call(this, e, i, n);
      return o || (o = a.getColorFromPalette(e, i, n)), o;
    }, t.prototype.coordDimToDataDim = function(e) {
      return this.getRawData().mapDimensionsAll(e);
    }, t.prototype.getProgressive = function() {
      return this.get("progressive");
    }, t.prototype.getProgressiveThreshold = function() {
      return this.get("progressiveThreshold");
    }, t.prototype.select = function(e, i) {
      this._innerSelect(this.getData(i), e);
    }, t.prototype.unselect = function(e, i) {
      var n = this.option.selectedMap;
      if (n) {
        var a = this.option.selectedMode, o = this.getData(i);
        if (a === "series" || n === "all") {
          this.option.selectedMap = {}, this._selectedDataIndicesMap = {};
          return;
        }
        for (var s = 0; s < e.length; s++) {
          var l = e[s], u = zo(o, l);
          n[u] = !1, this._selectedDataIndicesMap[u] = -1;
        }
      }
    }, t.prototype.toggleSelect = function(e, i) {
      for (var n = [], a = 0; a < e.length; a++)
        n[0] = e[a], this.isSelected(e[a], i) ? this.unselect(n, i) : this.select(n, i);
    }, t.prototype.getSelectedDataIndices = function() {
      if (this.option.selectedMap === "all")
        return [].slice.call(this.getData().getIndices());
      for (var e = this._selectedDataIndicesMap, i = gt(e), n = [], a = 0; a < i.length; a++) {
        var o = e[i[a]];
        o >= 0 && n.push(o);
      }
      return n;
    }, t.prototype.isSelected = function(e, i) {
      var n = this.option.selectedMap;
      if (!n)
        return !1;
      var a = this.getData(i);
      return (n === "all" || n[zo(a, e)]) && !a.getItemModel(e).get(["select", "disabled"]);
    }, t.prototype.isUniversalTransitionEnabled = function() {
      if (this[IA])
        return !0;
      var e = this.option.universalTransition;
      return e ? e === !0 ? !0 : e && e.enabled : !1;
    }, t.prototype._innerSelect = function(e, i) {
      var n, a, o = this.option, s = o.selectedMode, l = i.length;
      if (!(!s || !l)) {
        if (s === "series")
          o.selectedMap = "all";
        else if (s === "multiple") {
          U(o.selectedMap) || (o.selectedMap = {});
          for (var u = o.selectedMap, h = 0; h < l; h++) {
            var f = i[h], v = zo(e, f);
            u[v] = !0, this._selectedDataIndicesMap[v] = e.getRawIndex(f);
          }
        } else if (s === "single" || s === !0) {
          var c = i[l - 1], v = zo(e, c);
          o.selectedMap = (n = {}, n[v] = !0, n), this._selectedDataIndicesMap = (a = {}, a[v] = e.getRawIndex(c), a);
        }
      }
    }, t.prototype._initSelectedMapFromData = function(e) {
      if (!this.option.selectedMap) {
        var i = [];
        e.hasItemOption && e.each(function(n) {
          var a = e.getRawDataItem(n);
          a && a.selected && i.push(n);
        }), i.length > 0 && this._innerSelect(e, i);
      }
    }, t.registerClass = function(e) {
      return ht.registerClass(e);
    }, t.protoInitialize = function() {
      var e = t.prototype;
      e.type = "series.__base__", e.seriesIndex = 0, e.ignoreStyleOnData = !1, e.hasSymbolVisual = !1, e.defaultSymbol = "circle", e.visualStyleAccessPath = "itemStyle", e.visualDrawType = "fill";
    }(), t;
  }(ht)
);
Fe(er, Xc);
Fe(er, $c);
d0(er, ht);
function Bp(r) {
  var t = r.name;
  bc(r) || (r.name = PA(r) || t);
}
function PA(r) {
  var t = r.getRawData(), e = t.mapDimensionsAll("seriesName"), i = [];
  return D(e, function(n) {
    var a = t.getDimensionInfo(n);
    a.displayName && i.push(a.displayName);
  }), i.join(" ");
}
function RA(r) {
  return r.model.getRawData().count();
}
function kA(r) {
  var t = r.model;
  return t.setData(t.getRawData().cloneShallow()), EA;
}
function EA(r, t) {
  t.outputData && r.end > t.outputData.count() && t.model.getRawData().cloneShallow(t.outputData);
}
function zp(r, t) {
  D(rx(r.CHANGABLE_METHODS, r.DOWNSAMPLE_METHODS), function(e) {
    r.wrapMethod(e, pt(OA, t));
  });
}
function OA(r, t) {
  var e = xf(r);
  return e && e.setOutputEnd((t || this).count()), t;
}
function xf(r) {
  var t = (r.ecModel || {}).scheduler, e = t && t.getPipeline(r.uid);
  if (e) {
    var i = e.currentTask;
    if (i) {
      var n = i.agentStubMap;
      n && (i = n.get(r.uid));
    }
    return i;
  }
}
var he = (
  /** @class */
  function() {
    function r() {
      this.group = new bt(), this.uid = Ml("viewComponent");
    }
    return r.prototype.init = function(t, e) {
    }, r.prototype.render = function(t, e, i, n) {
    }, r.prototype.dispose = function(t, e) {
    }, r.prototype.updateView = function(t, e, i, n) {
    }, r.prototype.updateLayout = function(t, e, i, n) {
    }, r.prototype.updateVisual = function(t, e, i, n) {
    }, r.prototype.toggleBlurSeries = function(t, e, i) {
    }, r.prototype.eachRendered = function(t) {
      var e = this.group;
      e && e.traverse(t);
    }, r;
  }()
);
xc(he);
vl(he);
function qc() {
  var r = yt();
  return function(t) {
    var e = r(t), i = t.pipelineContext, n = !!e.large, a = !!e.progressiveRender, o = e.large = !!(i && i.large), s = e.progressiveRender = !!(i && i.progressiveRender);
    return (n !== o || a !== s) && "reset";
  };
}
var P_ = yt(), NA = qc(), ze = (
  /** @class */
  function() {
    function r() {
      this.group = new bt(), this.uid = Ml("viewChart"), this.renderTask = Ia({
        plan: BA,
        reset: zA
      }), this.renderTask.context = {
        view: this
      };
    }
    return r.prototype.init = function(t, e) {
    }, r.prototype.render = function(t, e, i, n) {
    }, r.prototype.highlight = function(t, e, i, n) {
      var a = t.getData(n && n.dataType);
      a && Vp(a, n, "emphasis");
    }, r.prototype.downplay = function(t, e, i, n) {
      var a = t.getData(n && n.dataType);
      a && Vp(a, n, "normal");
    }, r.prototype.remove = function(t, e) {
      this.group.removeAll();
    }, r.prototype.dispose = function(t, e) {
    }, r.prototype.updateView = function(t, e, i, n) {
      this.render(t, e, i, n);
    }, r.prototype.updateLayout = function(t, e, i, n) {
      this.render(t, e, i, n);
    }, r.prototype.updateVisual = function(t, e, i, n) {
      this.render(t, e, i, n);
    }, r.prototype.eachRendered = function(t) {
      uo(this.group, t);
    }, r.markUpdateMethod = function(t, e) {
      P_(t).updateMethod = e;
    }, r.protoInitialize = function() {
      var t = r.prototype;
      t.type = "chart";
    }(), r;
  }()
);
function Fp(r, t, e) {
  r && ff(r) && (t === "emphasis" ? Ga : Wa)(r, e);
}
function Vp(r, t, e) {
  var i = Ri(r, t), n = t && t.highlightKey != null ? eT(t.highlightKey) : null;
  i != null ? D(Ot(i), function(a) {
    Fp(r.getItemGraphicEl(a), e, n);
  }) : r.eachItemGraphicEl(function(a) {
    Fp(a, e, n);
  });
}
xc(ze);
vl(ze);
function BA(r) {
  return NA(r.model);
}
function zA(r) {
  var t = r.model, e = r.ecModel, i = r.api, n = r.payload, a = t.pipelineContext.progressiveRender, o = r.view, s = n && P_(n).updateMethod, l = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
  return l !== "render" && o[l](t, e, i, n), FA[l];
}
var FA = {
  incrementalPrepareRender: {
    progress: function(r, t) {
      t.view.incrementalRender(r, t.model, t.ecModel, t.api, t.payload);
    }
  },
  render: {
    // Put view.render in `progress` to support appendData. But in this case
    // view.render should not be called in reset, otherwise it will be called
    // twise. Use `forceFirstProgress` to make sure that view.render is called
    // in any cases.
    forceFirstProgress: !0,
    progress: function(r, t) {
      t.view.render(t.model, t.ecModel, t.api, t.payload);
    }
  }
}, Us = "\0__throttleOriginMethod", Hp = "\0__throttleRate", $p = "\0__throttleType";
function Kc(r, t, e) {
  var i, n = 0, a = 0, o = null, s, l, u, h;
  t = t || 0;
  function f() {
    a = (/* @__PURE__ */ new Date()).getTime(), o = null, r.apply(l, u || []);
  }
  var v = function() {
    for (var c = [], d = 0; d < arguments.length; d++)
      c[d] = arguments[d];
    i = (/* @__PURE__ */ new Date()).getTime(), l = this, u = c;
    var p = h || t, g = h || e;
    h = null, s = i - (g ? n : a) - p, clearTimeout(o), g ? o = setTimeout(f, p) : s >= 0 ? f() : o = setTimeout(f, -s), n = i;
  };
  return v.clear = function() {
    o && (clearTimeout(o), o = null);
  }, v.debounceNextCall = function(c) {
    h = c;
  }, v;
}
function Rl(r, t, e, i) {
  var n = r[t];
  if (n) {
    var a = n[Us] || n, o = n[$p], s = n[Hp];
    if (s !== e || o !== i) {
      if (e == null || !i)
        return r[t] = a;
      n = r[t] = Kc(a, e, i === "debounce"), n[Us] = a, n[$p] = i, n[Hp] = e;
    }
    return n;
  }
}
function Ys(r, t) {
  var e = r[t];
  e && e[Us] && (e.clear && e.clear(), r[t] = e[Us]);
}
var Gp = yt(), Wp = {
  itemStyle: $a(Y0, !0),
  lineStyle: $a(U0, !0)
}, VA = {
  lineStyle: "stroke",
  itemStyle: "fill"
};
function R_(r, t) {
  var e = r.visualStyleMapper || Wp[t];
  return e || (console.warn("Unknown style type '" + t + "'."), Wp.itemStyle);
}
function k_(r, t) {
  var e = r.visualDrawType || VA[t];
  return e || (console.warn("Unknown style type '" + t + "'."), "fill");
}
var HA = {
  createOnAllSeries: !0,
  performRawSeries: !0,
  reset: function(r, t) {
    var e = r.getData(), i = r.visualStyleAccessPath || "itemStyle", n = r.getModel(i), a = R_(r, i), o = a(n), s = n.getShallow("decal");
    s && (e.setVisual("decal", s), s.dirty = !0);
    var l = k_(r, i), u = o[l], h = X(u) ? u : null, f = o.fill === "auto" || o.stroke === "auto";
    if (!o[l] || h || f) {
      var v = r.getColorFromPalette(
        // TODO series count changed.
        r.name,
        null,
        t.getSeriesCount()
      );
      o[l] || (o[l] = v, e.setVisual("colorFromPalette", !0)), o.fill = o.fill === "auto" || X(o.fill) ? v : o.fill, o.stroke = o.stroke === "auto" || X(o.stroke) ? v : o.stroke;
    }
    if (e.setVisual("style", o), e.setVisual("drawType", l), !t.isSeriesFiltered(r) && h)
      return e.setVisual("colorFromPalette", !1), {
        dataEach: function(c, d) {
          var p = r.getDataParams(d), g = B({}, o);
          g[l] = h(p), c.setItemVisual(d, "style", g);
        }
      };
  }
}, Qn = new Mt(), $A = {
  createOnAllSeries: !0,
  performRawSeries: !0,
  reset: function(r, t) {
    if (!(r.ignoreStyleOnData || t.isSeriesFiltered(r))) {
      var e = r.getData(), i = r.visualStyleAccessPath || "itemStyle", n = R_(r, i), a = e.getVisual("drawType");
      return {
        dataEach: e.hasItemOption ? function(o, s) {
          var l = o.getRawDataItem(s);
          if (l && l[i]) {
            Qn.option = l[i];
            var u = n(Qn), h = o.ensureUniqueItemVisual(s, "style");
            B(h, u), Qn.option.decal && (o.setItemVisual(s, "decal", Qn.option.decal), Qn.option.decal.dirty = !0), a in u && o.setItemVisual(s, "colorFromPalette", !1);
          }
        } : null
      };
    }
  }
}, GA = {
  performRawSeries: !0,
  overallReset: function(r) {
    var t = Q();
    r.eachSeries(function(e) {
      var i = e.getColorBy();
      if (!e.isColorBySeries()) {
        var n = e.type + "-" + i, a = t.get(n);
        a || (a = {}, t.set(n, a)), Gp(e).scope = a;
      }
    }), r.eachSeries(function(e) {
      if (!(e.isColorBySeries() || r.isSeriesFiltered(e))) {
        var i = e.getRawData(), n = {}, a = e.getData(), o = Gp(e).scope, s = e.visualStyleAccessPath || "itemStyle", l = k_(e, s);
        a.each(function(u) {
          var h = a.getRawIndex(u);
          n[h] = u;
        }), i.each(function(u) {
          var h = n[u], f = a.getItemVisual(h, "colorFromPalette");
          if (f) {
            var v = a.ensureUniqueItemVisual(h, "style"), c = i.getName(u) || u + "", d = i.count();
            v[l] = e.getColorFromPalette(c, o, d);
          }
        });
      }
    });
  }
}, Fo = Math.PI;
function WA(r, t) {
  t = t || {}, ut(t, {
    text: "loading",
    textColor: "#000",
    fontSize: 12,
    fontWeight: "normal",
    fontStyle: "normal",
    fontFamily: "sans-serif",
    maskColor: "rgba(255, 255, 255, 0.8)",
    showSpinner: !0,
    color: "#5470c6",
    spinnerRadius: 10,
    lineWidth: 5,
    zlevel: 0
  });
  var e = new bt(), i = new _t({
    style: {
      fill: t.maskColor
    },
    zlevel: t.zlevel,
    z: 1e4
  });
  e.add(i);
  var n = new At({
    style: {
      text: t.text,
      fill: t.textColor,
      fontSize: t.fontSize,
      fontWeight: t.fontWeight,
      fontStyle: t.fontStyle,
      fontFamily: t.fontFamily
    },
    zlevel: t.zlevel,
    z: 10001
  }), a = new _t({
    style: {
      fill: "none"
    },
    textContent: n,
    textConfig: {
      position: "right",
      distance: 10
    },
    zlevel: t.zlevel,
    z: 10001
  });
  e.add(a);
  var o;
  return t.showSpinner && (o = new Sl({
    shape: {
      startAngle: -Fo / 2,
      endAngle: -Fo / 2 + 0.1,
      r: t.spinnerRadius
    },
    style: {
      stroke: t.color,
      lineCap: "round",
      lineWidth: t.lineWidth
    },
    zlevel: t.zlevel,
    z: 10001
  }), o.animateShape(!0).when(1e3, {
    endAngle: Fo * 3 / 2
  }).start("circularInOut"), o.animateShape(!0).when(1e3, {
    startAngle: Fo * 3 / 2
  }).delay(300).start("circularInOut"), e.add(o)), e.resize = function() {
    var s = n.getBoundingRect().width, l = t.showSpinner ? t.spinnerRadius : 0, u = (r.getWidth() - l * 2 - (t.showSpinner && s ? 10 : 0) - s) / 2 - (t.showSpinner && s ? 0 : 5 + s / 2) + (t.showSpinner ? 0 : s / 2) + (s ? 0 : l), h = r.getHeight() / 2;
    t.showSpinner && o.setShape({
      cx: u,
      cy: h
    }), a.setShape({
      x: u - l,
      y: h - l,
      width: l * 2,
      height: l * 2
    }), i.setShape({
      x: 0,
      y: 0,
      width: r.getWidth(),
      height: r.getHeight()
    });
  }, e.resize(), e;
}
var E_ = (
  /** @class */
  function() {
    function r(t, e, i, n) {
      this._stageTaskMap = Q(), this.ecInstance = t, this.api = e, i = this._dataProcessorHandlers = i.slice(), n = this._visualHandlers = n.slice(), this._allHandlers = i.concat(n);
    }
    return r.prototype.restoreData = function(t, e) {
      t.restoreData(e), this._stageTaskMap.each(function(i) {
        var n = i.overallTask;
        n && n.dirty();
      });
    }, r.prototype.getPerformArgs = function(t, e) {
      if (t.__pipeline) {
        var i = this._pipelineMap.get(t.__pipeline.id), n = i.context, a = !e && i.progressiveEnabled && (!n || n.progressiveRender) && t.__idxInPipeline > i.blockIndex, o = a ? i.step : null, s = n && n.modDataCount, l = s != null ? Math.ceil(s / o) : null;
        return {
          step: o,
          modBy: l,
          modDataCount: s
        };
      }
    }, r.prototype.getPipeline = function(t) {
      return this._pipelineMap.get(t);
    }, r.prototype.updateStreamModes = function(t, e) {
      var i = this._pipelineMap.get(t.uid), n = t.getData(), a = n.count(), o = i.progressiveEnabled && e.incrementalPrepareRender && a >= i.threshold, s = t.get("large") && a >= t.get("largeThreshold"), l = t.get("progressiveChunkMode") === "mod" ? a : null;
      t.pipelineContext = i.context = {
        progressiveRender: o,
        modDataCount: l,
        large: s
      };
    }, r.prototype.restorePipelines = function(t) {
      var e = this, i = e._pipelineMap = Q();
      t.eachSeries(function(n) {
        var a = n.getProgressive(), o = n.uid;
        i.set(o, {
          id: o,
          head: null,
          tail: null,
          threshold: n.getProgressiveThreshold(),
          progressiveEnabled: a && !(n.preventIncremental && n.preventIncremental()),
          blockIndex: -1,
          step: Math.round(a || 700),
          count: 0
        }), e._pipe(n, n.dataTask);
      });
    }, r.prototype.prepareStageTasks = function() {
      var t = this._stageTaskMap, e = this.api.getModel(), i = this.api;
      D(this._allHandlers, function(n) {
        var a = t.get(n.uid) || t.set(n.uid, {}), o = "";
        Je(!(n.reset && n.overallReset), o), n.reset && this._createSeriesStageTask(n, a, e, i), n.overallReset && this._createOverallStageTask(n, a, e, i);
      }, this);
    }, r.prototype.prepareView = function(t, e, i, n) {
      var a = t.renderTask, o = a.context;
      o.model = e, o.ecModel = i, o.api = n, a.__block = !t.incrementalPrepareRender, this._pipe(e, a);
    }, r.prototype.performDataProcessorTasks = function(t, e) {
      this._performStageTasks(this._dataProcessorHandlers, t, e, {
        block: !0
      });
    }, r.prototype.performVisualTasks = function(t, e, i) {
      this._performStageTasks(this._visualHandlers, t, e, i);
    }, r.prototype._performStageTasks = function(t, e, i, n) {
      n = n || {};
      var a = !1, o = this;
      D(t, function(l, u) {
        if (!(n.visualType && n.visualType !== l.visualType)) {
          var h = o._stageTaskMap.get(l.uid), f = h.seriesTaskMap, v = h.overallTask;
          if (v) {
            var c, d = v.agentStubMap;
            d.each(function(g) {
              s(n, g) && (g.dirty(), c = !0);
            }), c && v.dirty(), o.updatePayload(v, i);
            var p = o.getPerformArgs(v, n.block);
            d.each(function(g) {
              g.perform(p);
            }), v.perform(p) && (a = !0);
          } else f && f.each(function(g, m) {
            s(n, g) && g.dirty();
            var y = o.getPerformArgs(g, n.block);
            y.skip = !l.performRawSeries && e.isSeriesFiltered(g.context.model), o.updatePayload(g, i), g.perform(y) && (a = !0);
          });
        }
      });
      function s(l, u) {
        return l.setDirty && (!l.dirtyMap || l.dirtyMap.get(u.__pipeline.id));
      }
      this.unfinished = a || this.unfinished;
    }, r.prototype.performSeriesTasks = function(t) {
      var e;
      t.eachSeries(function(i) {
        e = i.dataTask.perform() || e;
      }), this.unfinished = e || this.unfinished;
    }, r.prototype.plan = function() {
      this._pipelineMap.each(function(t) {
        var e = t.tail;
        do {
          if (e.__block) {
            t.blockIndex = e.__idxInPipeline;
            break;
          }
          e = e.getUpstream();
        } while (e);
      });
    }, r.prototype.updatePayload = function(t, e) {
      e !== "remain" && (t.context.payload = e);
    }, r.prototype._createSeriesStageTask = function(t, e, i, n) {
      var a = this, o = e.seriesTaskMap, s = e.seriesTaskMap = Q(), l = t.seriesType, u = t.getTargetSeries;
      t.createOnAllSeries ? i.eachRawSeries(h) : l ? i.eachRawSeriesByType(l, h) : u && u(i, n).each(h);
      function h(f) {
        var v = f.uid, c = s.set(v, o && o.get(v) || Ia({
          plan: qA,
          reset: KA,
          count: jA
        }));
        c.context = {
          model: f,
          ecModel: i,
          api: n,
          // PENDING: `useClearVisual` not used?
          useClearVisual: t.isVisual && !t.isLayout,
          plan: t.plan,
          reset: t.reset,
          scheduler: a
        }, a._pipe(f, c);
      }
    }, r.prototype._createOverallStageTask = function(t, e, i, n) {
      var a = this, o = e.overallTask = e.overallTask || Ia({
        reset: UA
      });
      o.context = {
        ecModel: i,
        api: n,
        overallReset: t.overallReset,
        scheduler: a
      };
      var s = o.agentStubMap, l = o.agentStubMap = Q(), u = t.seriesType, h = t.getTargetSeries, f = !0, v = !1, c = "";
      Je(!t.createOnAllSeries, c), u ? i.eachRawSeriesByType(u, d) : h ? h(i, n).each(d) : (f = !1, D(i.getSeries(), d));
      function d(p) {
        var g = p.uid, m = l.set(g, s && s.get(g) || // When the result of `getTargetSeries` changed, the overallTask
        // should be set as dirty and re-performed.
        (v = !0, Ia({
          reset: YA,
          onDirty: ZA
        })));
        m.context = {
          model: p,
          overallProgress: f
          // FIXME:TS never used, so comment it
          // modifyOutputEnd: modifyOutputEnd
        }, m.agent = o, m.__block = f, a._pipe(p, m);
      }
      v && o.dirty();
    }, r.prototype._pipe = function(t, e) {
      var i = t.uid, n = this._pipelineMap.get(i);
      !n.head && (n.head = e), n.tail && n.tail.pipe(e), n.tail = e, e.__idxInPipeline = n.count++, e.__pipeline = n;
    }, r.wrapStageHandler = function(t, e) {
      return X(t) && (t = {
        overallReset: t,
        seriesType: JA(t)
      }), t.uid = Ml("stageHandler"), e && (t.visualType = e), t;
    }, r;
  }()
);
function UA(r) {
  r.overallReset(r.ecModel, r.api, r.payload);
}
function YA(r) {
  return r.overallProgress && XA;
}
function XA() {
  this.agent.dirty(), this.getDownstream().dirty();
}
function ZA() {
  this.agent && this.agent.dirty();
}
function qA(r) {
  return r.plan ? r.plan(r.model, r.ecModel, r.api, r.payload) : null;
}
function KA(r) {
  r.useClearVisual && r.data.clearAllVisual();
  var t = r.resetDefines = Ot(r.reset(r.model, r.ecModel, r.api, r.payload));
  return t.length > 1 ? $(t, function(e, i) {
    return O_(i);
  }) : QA;
}
var QA = O_(0);
function O_(r) {
  return function(t, e) {
    var i = e.data, n = e.resetDefines[r];
    if (n && n.dataEach)
      for (var a = t.start; a < t.end; a++)
        n.dataEach(i, a);
    else n && n.progress && n.progress(t, i);
  };
}
function jA(r) {
  return r.data.count();
}
function JA(r) {
  Xs = null;
  try {
    r(Ka, N_);
  } catch {
  }
  return Xs;
}
var Ka = {}, N_ = {}, Xs;
B_(Ka, Gc);
B_(N_, c_);
Ka.eachSeriesByType = Ka.eachRawSeriesByType = function(r) {
  Xs = r;
};
Ka.eachComponent = function(r) {
  r.mainType === "series" && r.subType && (Xs = r.subType);
};
function B_(r, t) {
  for (var e in t.prototype)
    r[e] = $t;
}
var Up = ["#37A2DA", "#32C5E9", "#67E0E3", "#9FE6B8", "#FFDB5C", "#ff9f7f", "#fb7293", "#E062AE", "#E690D1", "#e7bcf3", "#9d96f5", "#8378EA", "#96BFFF"];
const tD = {
  color: Up,
  colorLayer: [["#37A2DA", "#ffd85c", "#fd7b5f"], ["#37A2DA", "#67E0E3", "#FFDB5C", "#ff9f7f", "#E062AE", "#9d96f5"], ["#37A2DA", "#32C5E9", "#9FE6B8", "#FFDB5C", "#ff9f7f", "#fb7293", "#e7bcf3", "#8378EA", "#96BFFF"], Up]
};
var Ft = "#B9B8CE", Yp = "#100C2A", Vo = function() {
  return {
    axisLine: {
      lineStyle: {
        color: Ft
      }
    },
    splitLine: {
      lineStyle: {
        color: "#484753"
      }
    },
    splitArea: {
      areaStyle: {
        color: ["rgba(255,255,255,0.02)", "rgba(255,255,255,0.05)"]
      }
    },
    minorSplitLine: {
      lineStyle: {
        color: "#20203B"
      }
    }
  };
}, Xp = ["#4992ff", "#7cffb2", "#fddd60", "#ff6e76", "#58d9f9", "#05c091", "#ff8a45", "#8d48e3", "#dd79ff"], z_ = {
  darkMode: !0,
  color: Xp,
  backgroundColor: Yp,
  axisPointer: {
    lineStyle: {
      color: "#817f91"
    },
    crossStyle: {
      color: "#817f91"
    },
    label: {
      // TODO Contrast of label backgorundColor
      color: "#fff"
    }
  },
  legend: {
    textStyle: {
      color: Ft
    },
    pageTextStyle: {
      color: Ft
    }
  },
  textStyle: {
    color: Ft
  },
  title: {
    textStyle: {
      color: "#EEF1FA"
    },
    subtextStyle: {
      color: "#B9B8CE"
    }
  },
  toolbox: {
    iconStyle: {
      borderColor: Ft
    }
  },
  dataZoom: {
    borderColor: "#71708A",
    textStyle: {
      color: Ft
    },
    brushStyle: {
      color: "rgba(135,163,206,0.3)"
    },
    handleStyle: {
      color: "#353450",
      borderColor: "#C5CBE3"
    },
    moveHandleStyle: {
      color: "#B0B6C3",
      opacity: 0.3
    },
    fillerColor: "rgba(135,163,206,0.2)",
    emphasis: {
      handleStyle: {
        borderColor: "#91B7F2",
        color: "#4D587D"
      },
      moveHandleStyle: {
        color: "#636D9A",
        opacity: 0.7
      }
    },
    dataBackground: {
      lineStyle: {
        color: "#71708A",
        width: 1
      },
      areaStyle: {
        color: "#71708A"
      }
    },
    selectedDataBackground: {
      lineStyle: {
        color: "#87A3CE"
      },
      areaStyle: {
        color: "#87A3CE"
      }
    }
  },
  visualMap: {
    textStyle: {
      color: Ft
    }
  },
  timeline: {
    lineStyle: {
      color: Ft
    },
    label: {
      color: Ft
    },
    controlStyle: {
      color: Ft,
      borderColor: Ft
    }
  },
  calendar: {
    itemStyle: {
      color: Yp
    },
    dayLabel: {
      color: Ft
    },
    monthLabel: {
      color: Ft
    },
    yearLabel: {
      color: Ft
    }
  },
  timeAxis: Vo(),
  logAxis: Vo(),
  valueAxis: Vo(),
  categoryAxis: Vo(),
  line: {
    symbol: "circle"
  },
  graph: {
    color: Xp
  },
  gauge: {
    title: {
      color: Ft
    },
    axisLine: {
      lineStyle: {
        color: [[1, "rgba(207,212,219,0.2)"]]
      }
    },
    axisLabel: {
      color: Ft
    },
    detail: {
      color: "#EEF1FA"
    }
  },
  candlestick: {
    itemStyle: {
      color: "#f64e56",
      color0: "#54ea92",
      borderColor: "#f64e56",
      borderColor0: "#54ea92"
      // borderColor: '#ca2824',
      // borderColor0: '#09a443'
    }
  }
};
z_.categoryAxis.splitLine.show = !1;
var eD = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.normalizeQuery = function(t) {
      var e = {}, i = {}, n = {};
      if (H(t)) {
        var a = je(t);
        e.mainType = a.main || null, e.subType = a.sub || null;
      } else {
        var o = ["Index", "Name", "Id"], s = {
          name: 1,
          dataIndex: 1,
          dataType: 1
        };
        D(t, function(l, u) {
          for (var h = !1, f = 0; f < o.length; f++) {
            var v = o[f], c = u.lastIndexOf(v);
            if (c > 0 && c === u.length - v.length) {
              var d = u.slice(0, c);
              d !== "data" && (e.mainType = d, e[v.toLowerCase()] = l, h = !0);
            }
          }
          s.hasOwnProperty(u) && (i[u] = l, h = !0), h || (n[u] = l);
        });
      }
      return {
        cptQuery: e,
        dataQuery: i,
        otherQuery: n
      };
    }, r.prototype.filter = function(t, e) {
      var i = this.eventInfo;
      if (!i)
        return !0;
      var n = i.targetEl, a = i.packedEvent, o = i.model, s = i.view;
      if (!o || !s)
        return !0;
      var l = e.cptQuery, u = e.dataQuery;
      return h(l, o, "mainType") && h(l, o, "subType") && h(l, o, "index", "componentIndex") && h(l, o, "name") && h(l, o, "id") && h(u, a, "name") && h(u, a, "dataIndex") && h(u, a, "dataType") && (!s.filterForExposedEvent || s.filterForExposedEvent(t, e.otherQuery, n, a));
      function h(f, v, c, d) {
        return f[c] == null || v[d || c] === f[c];
      }
    }, r.prototype.afterTrigger = function() {
      this.eventInfo = null;
    }, r;
  }()
), wf = ["symbol", "symbolSize", "symbolRotate", "symbolOffset"], Zp = wf.concat(["symbolKeepAspect"]), rD = {
  createOnAllSeries: !0,
  // For legend.
  performRawSeries: !0,
  reset: function(r, t) {
    var e = r.getData();
    if (r.legendIcon && e.setVisual("legendIcon", r.legendIcon), !r.hasSymbolVisual)
      return;
    for (var i = {}, n = {}, a = !1, o = 0; o < wf.length; o++) {
      var s = wf[o], l = r.get(s);
      X(l) ? (a = !0, n[s] = l) : i[s] = l;
    }
    if (i.symbol = i.symbol || r.defaultSymbol, e.setVisual(B({
      legendIcon: r.legendIcon || i.symbol,
      symbolKeepAspect: r.get("symbolKeepAspect")
    }, i)), t.isSeriesFiltered(r))
      return;
    var u = gt(n);
    function h(f, v) {
      for (var c = r.getRawValue(v), d = r.getDataParams(v), p = 0; p < u.length; p++) {
        var g = u[p];
        f.setItemVisual(v, g, n[g](c, d));
      }
    }
    return {
      dataEach: a ? h : null
    };
  }
}, iD = {
  createOnAllSeries: !0,
  // For legend.
  performRawSeries: !0,
  reset: function(r, t) {
    if (!r.hasSymbolVisual || t.isSeriesFiltered(r))
      return;
    var e = r.getData();
    function i(n, a) {
      for (var o = n.getItemModel(a), s = 0; s < Zp.length; s++) {
        var l = Zp[s], u = o.getShallow(l, !0);
        u != null && n.setItemVisual(a, l, u);
      }
    }
    return {
      dataEach: e.hasItemOption ? i : null
    };
  }
};
function F_(r, t, e) {
  switch (e) {
    case "color":
      var i = r.getItemVisual(t, "style");
      return i[r.getVisual("drawType")];
    case "opacity":
      return r.getItemVisual(t, "style").opacity;
    case "symbol":
    case "symbolSize":
    case "liftZ":
      return r.getItemVisual(t, e);
  }
}
function kl(r, t) {
  switch (t) {
    case "color":
      var e = r.getVisual("style");
      return e[r.getVisual("drawType")];
    case "opacity":
      return r.getVisual("style").opacity;
    case "symbol":
    case "symbolSize":
    case "liftZ":
      return r.getVisual(t);
  }
}
function nD(r, t, e, i) {
  switch (e) {
    case "color":
      var n = r.ensureUniqueItemVisual(t, "style");
      n[r.getVisual("drawType")] = i, r.setItemVisual(t, "colorFromPalette", !1);
      break;
    case "opacity":
      r.ensureUniqueItemVisual(t, "style").opacity = i;
      break;
    case "symbol":
    case "symbolSize":
    case "liftZ":
      r.setItemVisual(t, e, i);
      break;
  }
}
function Qi(r, t, e, i, n) {
  var a = r + t;
  e.isSilent(a) || i.eachComponent({
    mainType: "series",
    subType: "pie"
  }, function(o) {
    for (var s = o.seriesIndex, l = o.option.selectedMap, u = n.selected, h = 0; h < u.length; h++)
      if (u[h].seriesIndex === s) {
        var f = o.getData(), v = Ri(f, n.fromActionPayload);
        e.trigger(a, {
          type: a,
          seriesId: o.id,
          name: z(v) ? f.getName(v[0]) : f.getName(v),
          selected: H(l) ? l : B({}, l)
        });
      }
  });
}
function aD(r, t, e) {
  r.on("selectchanged", function(i) {
    var n = e.getModel();
    i.isFromClick ? (Qi("map", "selectchanged", t, n, i), Qi("pie", "selectchanged", t, n, i)) : i.fromAction === "select" ? (Qi("map", "selected", t, n, i), Qi("pie", "selected", t, n, i)) : i.fromAction === "unselect" && (Qi("map", "unselected", t, n, i), Qi("pie", "unselected", t, n, i));
  });
}
function cn(r, t, e) {
  for (var i; r && !(t(r) && (i = r, e)); )
    r = r.__hostTarget || r.parent;
  return i;
}
var oD = Math.round(Math.random() * 9), sD = typeof Object.defineProperty == "function", lD = function() {
  function r() {
    this._id = "__ec_inner_" + oD++;
  }
  return r.prototype.get = function(t) {
    return this._guard(t)[this._id];
  }, r.prototype.set = function(t, e) {
    var i = this._guard(t);
    return sD ? Object.defineProperty(i, this._id, {
      value: e,
      enumerable: !1,
      configurable: !0
    }) : i[this._id] = e, this;
  }, r.prototype.delete = function(t) {
    return this.has(t) ? (delete this._guard(t)[this._id], !0) : !1;
  }, r.prototype.has = function(t) {
    return !!this._guard(t)[this._id];
  }, r.prototype._guard = function(t) {
    if (t !== Object(t))
      throw TypeError("Value of WeakMap is not a non-null object.");
    return t;
  }, r;
}(), uD = ft.extend({
  type: "triangle",
  shape: {
    cx: 0,
    cy: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.cx, i = t.cy, n = t.width / 2, a = t.height / 2;
    r.moveTo(e, i - a), r.lineTo(e + n, i + a), r.lineTo(e - n, i + a), r.closePath();
  }
}), hD = ft.extend({
  type: "diamond",
  shape: {
    cx: 0,
    cy: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.cx, i = t.cy, n = t.width / 2, a = t.height / 2;
    r.moveTo(e, i - a), r.lineTo(e + n, i), r.lineTo(e, i + a), r.lineTo(e - n, i), r.closePath();
  }
}), fD = ft.extend({
  type: "pin",
  shape: {
    // x, y on the cusp
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.x, i = t.y, n = t.width / 5 * 3, a = Math.max(n, t.height), o = n / 2, s = o * o / (a - o), l = i - a + o + s, u = Math.asin(s / o), h = Math.cos(u) * o, f = Math.sin(u), v = Math.cos(u), c = o * 0.6, d = o * 0.7;
    r.moveTo(e - h, l + s), r.arc(e, l, o, Math.PI - u, Math.PI * 2 + u), r.bezierCurveTo(e + h - f * c, l + s + v * c, e, i - d, e, i), r.bezierCurveTo(e, i - d, e - h + f * c, l + s + v * c, e - h, l + s), r.closePath();
  }
}), cD = ft.extend({
  type: "arrow",
  shape: {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  buildPath: function(r, t) {
    var e = t.height, i = t.width, n = t.x, a = t.y, o = i / 3 * 2;
    r.moveTo(n, a), r.lineTo(n + o, a + e), r.lineTo(n, a + e / 4 * 3), r.lineTo(n - o, a + e), r.lineTo(n, a), r.closePath();
  }
}), vD = {
  line: gr,
  rect: _t,
  roundRect: _t,
  square: _t,
  circle: _l,
  diamond: hD,
  pin: fD,
  arrow: cD,
  triangle: uD
}, dD = {
  line: function(r, t, e, i, n) {
    n.x1 = r, n.y1 = t + i / 2, n.x2 = r + e, n.y2 = t + i / 2;
  },
  rect: function(r, t, e, i, n) {
    n.x = r, n.y = t, n.width = e, n.height = i;
  },
  roundRect: function(r, t, e, i, n) {
    n.x = r, n.y = t, n.width = e, n.height = i, n.r = Math.min(e, i) / 4;
  },
  square: function(r, t, e, i, n) {
    var a = Math.min(e, i);
    n.x = r, n.y = t, n.width = a, n.height = a;
  },
  circle: function(r, t, e, i, n) {
    n.cx = r + e / 2, n.cy = t + i / 2, n.r = Math.min(e, i) / 2;
  },
  diamond: function(r, t, e, i, n) {
    n.cx = r + e / 2, n.cy = t + i / 2, n.width = e, n.height = i;
  },
  pin: function(r, t, e, i, n) {
    n.x = r + e / 2, n.y = t + i / 2, n.width = e, n.height = i;
  },
  arrow: function(r, t, e, i, n) {
    n.x = r + e / 2, n.y = t + i / 2, n.width = e, n.height = i;
  },
  triangle: function(r, t, e, i, n) {
    n.cx = r + e / 2, n.cy = t + i / 2, n.width = e, n.height = i;
  }
}, Zs = {};
D(vD, function(r, t) {
  Zs[t] = new r();
});
var pD = ft.extend({
  type: "symbol",
  shape: {
    symbolType: "",
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  calculateTextPosition: function(r, t, e) {
    var i = Es(r, t, e), n = this.shape;
    return n && n.symbolType === "pin" && t.position === "inside" && (i.y = e.y + e.height * 0.4), i;
  },
  buildPath: function(r, t, e) {
    var i = t.symbolType;
    if (i !== "none") {
      var n = Zs[i];
      n || (i = "rect", n = Zs[i]), dD[i](t.x, t.y, t.width, t.height, n.shape), n.buildPath(r, n.shape, e);
    }
  }
});
function gD(r, t) {
  if (this.type !== "image") {
    var e = this.style;
    this.__isEmptyBrush ? (e.stroke = r, e.fill = t || "#fff", e.lineWidth = 2) : this.shape.symbolType === "line" ? e.stroke = r : e.fill = r, this.markRedraw();
  }
}
function Te(r, t, e, i, n, a, o) {
  var s = r.indexOf("empty") === 0;
  s && (r = r.substr(5, 1).toLowerCase() + r.substr(6));
  var l;
  return r.indexOf("image://") === 0 ? l = F0(r.slice(8), new lt(t, e, i, n), o ? "center" : "cover") : r.indexOf("path://") === 0 ? l = kc(r.slice(7), {}, new lt(t, e, i, n), o ? "center" : "cover") : l = new pD({
    shape: {
      symbolType: r,
      x: t,
      y: e,
      width: i,
      height: n
    }
  }), l.__isEmptyBrush = s, l.setColor = gD, a && l.setColor(a), l;
}
function Qc(r) {
  return z(r) || (r = [+r, +r]), [r[0] || 0, r[1] || 0];
}
function El(r, t) {
  if (r != null)
    return z(r) || (r = [r, r]), [xt(r[0], t[0]) || 0, xt(j(r[1], r[0]), t[1]) || 0];
}
function _i(r) {
  return isFinite(r);
}
function mD(r, t, e) {
  var i = t.x == null ? 0 : t.x, n = t.x2 == null ? 1 : t.x2, a = t.y == null ? 0 : t.y, o = t.y2 == null ? 0 : t.y2;
  t.global || (i = i * e.width + e.x, n = n * e.width + e.x, a = a * e.height + e.y, o = o * e.height + e.y), i = _i(i) ? i : 0, n = _i(n) ? n : 1, a = _i(a) ? a : 0, o = _i(o) ? o : 0;
  var s = r.createLinearGradient(i, a, n, o);
  return s;
}
function yD(r, t, e) {
  var i = e.width, n = e.height, a = Math.min(i, n), o = t.x == null ? 0.5 : t.x, s = t.y == null ? 0.5 : t.y, l = t.r == null ? 0.5 : t.r;
  t.global || (o = o * i + e.x, s = s * n + e.y, l = l * a), o = _i(o) ? o : 0.5, s = _i(s) ? s : 0.5, l = l >= 0 && _i(l) ? l : 0.5;
  var u = r.createRadialGradient(o, s, 0, o, s, l);
  return u;
}
function Mf(r, t, e) {
  for (var i = t.type === "radial" ? yD(r, t, e) : mD(r, t, e), n = t.colorStops, a = 0; a < n.length; a++)
    i.addColorStop(n[a].offset, n[a].color);
  return i;
}
function _D(r, t) {
  if (r === t || !r && !t)
    return !1;
  if (!r || !t || r.length !== t.length)
    return !0;
  for (var e = 0; e < r.length; e++)
    if (r[e] !== t[e])
      return !0;
  return !1;
}
function Ho(r) {
  return parseInt(r, 10);
}
function $o(r, t, e) {
  var i = ["width", "height"][t], n = ["clientWidth", "clientHeight"][t], a = ["paddingLeft", "paddingTop"][t], o = ["paddingRight", "paddingBottom"][t];
  if (e[i] != null && e[i] !== "auto")
    return parseFloat(e[i]);
  var s = document.defaultView.getComputedStyle(r);
  return (r[n] || Ho(s[i]) || Ho(r.style[i])) - (Ho(s[a]) || 0) - (Ho(s[o]) || 0) | 0;
}
function bD(r, t) {
  return !r || r === "solid" || !(t > 0) ? null : r === "dashed" ? [4 * t, 2 * t] : r === "dotted" ? [t] : mt(r) ? [r] : z(r) ? r : null;
}
function V_(r) {
  var t = r.style, e = t.lineDash && t.lineWidth > 0 && bD(t.lineDash, t.lineWidth), i = t.lineDashOffset;
  if (e) {
    var n = t.strokeNoScale && r.getLineScale ? r.getLineScale() : 1;
    n && n !== 1 && (e = $(e, function(a) {
      return a / n;
    }), i /= n);
  }
  return [e, i];
}
var SD = new $r(!0);
function qs(r) {
  var t = r.stroke;
  return !(t == null || t === "none" || !(r.lineWidth > 0));
}
function qp(r) {
  return typeof r == "string" && r !== "none";
}
function Ks(r) {
  var t = r.fill;
  return t != null && t !== "none";
}
function Kp(r, t) {
  if (t.fillOpacity != null && t.fillOpacity !== 1) {
    var e = r.globalAlpha;
    r.globalAlpha = t.fillOpacity * t.opacity, r.fill(), r.globalAlpha = e;
  } else
    r.fill();
}
function Qp(r, t) {
  if (t.strokeOpacity != null && t.strokeOpacity !== 1) {
    var e = r.globalAlpha;
    r.globalAlpha = t.strokeOpacity * t.opacity, r.stroke(), r.globalAlpha = e;
  } else
    r.stroke();
}
function Tf(r, t, e) {
  var i = p0(t.image, t.__image, e);
  if (dl(i)) {
    var n = r.createPattern(i, t.repeat || "repeat");
    if (typeof DOMMatrix == "function" && n && n.setTransform) {
      var a = new DOMMatrix();
      a.translateSelf(t.x || 0, t.y || 0), a.rotateSelf(0, 0, (t.rotation || 0) * ix), a.scaleSelf(t.scaleX || 1, t.scaleY || 1), n.setTransform(a);
    }
    return n;
  }
}
function xD(r, t, e, i) {
  var n, a = qs(e), o = Ks(e), s = e.strokePercent, l = s < 1, u = !t.path;
  (!t.silent || l) && u && t.createPathProxy();
  var h = t.path || SD, f = t.__dirty;
  if (!i) {
    var v = e.fill, c = e.stroke, d = o && !!v.colorStops, p = a && !!c.colorStops, g = o && !!v.image, m = a && !!c.image, y = void 0, _ = void 0, b = void 0, x = void 0, S = void 0;
    (d || p) && (S = t.getBoundingRect()), d && (y = f ? Mf(r, v, S) : t.__canvasFillGradient, t.__canvasFillGradient = y), p && (_ = f ? Mf(r, c, S) : t.__canvasStrokeGradient, t.__canvasStrokeGradient = _), g && (b = f || !t.__canvasFillPattern ? Tf(r, v, t) : t.__canvasFillPattern, t.__canvasFillPattern = b), m && (x = f || !t.__canvasStrokePattern ? Tf(r, c, t) : t.__canvasStrokePattern, t.__canvasStrokePattern = b), d ? r.fillStyle = y : g && (b ? r.fillStyle = b : o = !1), p ? r.strokeStyle = _ : m && (x ? r.strokeStyle = x : a = !1);
  }
  var w = t.getGlobalScale();
  h.setScale(w[0], w[1], t.segmentIgnoreThreshold);
  var T, A;
  r.setLineDash && e.lineDash && (n = V_(t), T = n[0], A = n[1]);
  var L = !0;
  (u || f & an) && (h.setDPR(r.dpr), l ? h.setContext(null) : (h.setContext(r), L = !1), h.reset(), t.buildPath(h, t.shape, i), h.toStatic(), t.pathUpdated()), L && h.rebuildPath(r, l ? s : 1), T && (r.setLineDash(T), r.lineDashOffset = A), i || (e.strokeFirst ? (a && Qp(r, e), o && Kp(r, e)) : (o && Kp(r, e), a && Qp(r, e))), T && r.setLineDash([]);
}
function wD(r, t, e) {
  var i = t.__image = p0(e.image, t.__image, t, t.onload);
  if (!(!i || !dl(i))) {
    var n = e.x || 0, a = e.y || 0, o = t.getWidth(), s = t.getHeight(), l = i.width / i.height;
    if (o == null && s != null ? o = s * l : s == null && o != null ? s = o / l : o == null && s == null && (o = i.width, s = i.height), e.sWidth && e.sHeight) {
      var u = e.sx || 0, h = e.sy || 0;
      r.drawImage(i, u, h, e.sWidth, e.sHeight, n, a, o, s);
    } else if (e.sx && e.sy) {
      var u = e.sx, h = e.sy, f = o - u, v = s - h;
      r.drawImage(i, u, h, f, v, n, a, o, s);
    } else
      r.drawImage(i, n, a, o, s);
  }
}
function MD(r, t, e) {
  var i, n = e.text;
  if (n != null && (n += ""), n) {
    r.font = e.font || Li, r.textAlign = e.textAlign, r.textBaseline = e.textBaseline;
    var a = void 0, o = void 0;
    r.setLineDash && e.lineDash && (i = V_(t), a = i[0], o = i[1]), a && (r.setLineDash(a), r.lineDashOffset = o), e.strokeFirst ? (qs(e) && r.strokeText(n, e.x, e.y), Ks(e) && r.fillText(n, e.x, e.y)) : (Ks(e) && r.fillText(n, e.x, e.y), qs(e) && r.strokeText(n, e.x, e.y)), a && r.setLineDash([]);
  }
}
var jp = ["shadowBlur", "shadowOffsetX", "shadowOffsetY"], Jp = [
  ["lineCap", "butt"],
  ["lineJoin", "miter"],
  ["miterLimit", 10]
];
function H_(r, t, e, i, n) {
  var a = !1;
  if (!i && (e = e || {}, t === e))
    return !1;
  if (i || t.opacity !== e.opacity) {
    Jt(r, n), a = !0;
    var o = Math.max(Math.min(t.opacity, 1), 0);
    r.globalAlpha = isNaN(o) ? Ti.opacity : o;
  }
  (i || t.blend !== e.blend) && (a || (Jt(r, n), a = !0), r.globalCompositeOperation = t.blend || Ti.blend);
  for (var s = 0; s < jp.length; s++) {
    var l = jp[s];
    (i || t[l] !== e[l]) && (a || (Jt(r, n), a = !0), r[l] = r.dpr * (t[l] || 0));
  }
  return (i || t.shadowColor !== e.shadowColor) && (a || (Jt(r, n), a = !0), r.shadowColor = t.shadowColor || Ti.shadowColor), a;
}
function tg(r, t, e, i, n) {
  var a = Qa(t, n.inHover), o = i ? null : e && Qa(e, n.inHover) || {};
  if (a === o)
    return !1;
  var s = H_(r, a, o, i, n);
  if ((i || a.fill !== o.fill) && (s || (Jt(r, n), s = !0), qp(a.fill) && (r.fillStyle = a.fill)), (i || a.stroke !== o.stroke) && (s || (Jt(r, n), s = !0), qp(a.stroke) && (r.strokeStyle = a.stroke)), (i || a.opacity !== o.opacity) && (s || (Jt(r, n), s = !0), r.globalAlpha = a.opacity == null ? 1 : a.opacity), t.hasStroke()) {
    var l = a.lineWidth, u = l / (a.strokeNoScale && t.getLineScale ? t.getLineScale() : 1);
    r.lineWidth !== u && (s || (Jt(r, n), s = !0), r.lineWidth = u);
  }
  for (var h = 0; h < Jp.length; h++) {
    var f = Jp[h], v = f[0];
    (i || a[v] !== o[v]) && (s || (Jt(r, n), s = !0), r[v] = a[v] || f[1]);
  }
  return s;
}
function TD(r, t, e, i, n) {
  return H_(r, Qa(t, n.inHover), e && Qa(e, n.inHover), i, n);
}
function $_(r, t) {
  var e = t.transform, i = r.dpr || 1;
  e ? r.setTransform(i * e[0], i * e[1], i * e[2], i * e[3], i * e[4], i * e[5]) : r.setTransform(i, 0, 0, i, 0, 0);
}
function CD(r, t, e) {
  for (var i = !1, n = 0; n < r.length; n++) {
    var a = r[n];
    i = i || a.isZeroArea(), $_(t, a), t.beginPath(), a.buildPath(t, a.shape), t.clip();
  }
  e.allClipped = i;
}
function AD(r, t) {
  return r && t ? r[0] !== t[0] || r[1] !== t[1] || r[2] !== t[2] || r[3] !== t[3] || r[4] !== t[4] || r[5] !== t[5] : !(!r && !t);
}
var eg = 1, rg = 2, ig = 3, ng = 4;
function DD(r) {
  var t = Ks(r), e = qs(r);
  return !(r.lineDash || !(+t ^ +e) || t && typeof r.fill != "string" || e && typeof r.stroke != "string" || r.strokePercent < 1 || r.strokeOpacity < 1 || r.fillOpacity < 1);
}
function Jt(r, t) {
  t.batchFill && r.fill(), t.batchStroke && r.stroke(), t.batchFill = "", t.batchStroke = "";
}
function Qa(r, t) {
  return t && r.__hoverStyle || r.style;
}
function G_(r, t) {
  bi(r, t, { inHover: !1, viewWidth: 0, viewHeight: 0 }, !0);
}
function bi(r, t, e, i) {
  var n = t.transform;
  if (!t.shouldBePainted(e.viewWidth, e.viewHeight, !1, !1)) {
    t.__dirty &= ~se, t.__isRendered = !1;
    return;
  }
  var a = t.__clipPaths, o = e.prevElClipPaths, s = !1, l = !1;
  if ((!o || _D(a, o)) && (o && o.length && (Jt(r, e), r.restore(), l = s = !0, e.prevElClipPaths = null, e.allClipped = !1, e.prevEl = null), a && a.length && (Jt(r, e), r.save(), CD(a, r, e), s = !0), e.prevElClipPaths = a), e.allClipped) {
    t.__isRendered = !1;
    return;
  }
  t.beforeBrush && t.beforeBrush(), t.innerBeforeBrush();
  var u = e.prevEl;
  u || (l = s = !0);
  var h = t instanceof ft && t.autoBatch && DD(t.style);
  s || AD(n, u.transform) ? (Jt(r, e), $_(r, t)) : h || Jt(r, e);
  var f = Qa(t, e.inHover);
  t instanceof ft ? (e.lastDrawType !== eg && (l = !0, e.lastDrawType = eg), tg(r, t, u, l, e), (!h || !e.batchFill && !e.batchStroke) && r.beginPath(), xD(r, t, f, h), h && (e.batchFill = f.fill || "", e.batchStroke = f.stroke || "")) : t instanceof Bs ? (e.lastDrawType !== ig && (l = !0, e.lastDrawType = ig), tg(r, t, u, l, e), MD(r, t, f)) : t instanceof mr ? (e.lastDrawType !== rg && (l = !0, e.lastDrawType = rg), TD(r, t, u, l, e), wD(r, t, f)) : t.getTemporalDisplayables && (e.lastDrawType !== ng && (l = !0, e.lastDrawType = ng), LD(r, t, e)), h && i && Jt(r, e), t.innerAfterBrush(), t.afterBrush && t.afterBrush(), e.prevEl = t, t.__dirty = 0, t.__isRendered = !0;
}
function LD(r, t, e) {
  var i = t.getDisplayables(), n = t.getTemporalDisplayables();
  r.save();
  var a = {
    prevElClipPaths: null,
    prevEl: null,
    allClipped: !1,
    viewWidth: e.viewWidth,
    viewHeight: e.viewHeight,
    inHover: e.inHover
  }, o, s;
  for (o = t.getCursor(), s = i.length; o < s; o++) {
    var l = i[o];
    l.beforeBrush && l.beforeBrush(), l.innerBeforeBrush(), bi(r, l, a, o === s - 1), l.innerAfterBrush(), l.afterBrush && l.afterBrush(), a.prevEl = l;
  }
  for (var u = 0, h = n.length; u < h; u++) {
    var l = n[u];
    l.beforeBrush && l.beforeBrush(), l.innerBeforeBrush(), bi(r, l, a, u === h - 1), l.innerAfterBrush(), l.afterBrush && l.afterBrush(), a.prevEl = l;
  }
  t.clearTemporalDisplayables(), t.notClear = !0, r.restore();
}
var Uu = new lD(), ag = new io(100), og = ["symbol", "symbolSize", "symbolKeepAspect", "color", "backgroundColor", "dashArrayX", "dashArrayY", "maxTileWidth", "maxTileHeight"];
function Cf(r, t) {
  if (r === "none")
    return null;
  var e = t.getDevicePixelRatio(), i = t.getZr(), n = i.painter.type === "svg";
  r.dirty && Uu.delete(r);
  var a = Uu.get(r);
  if (a)
    return a;
  var o = ut(r, {
    symbol: "rect",
    symbolSize: 1,
    symbolKeepAspect: !0,
    color: "rgba(0, 0, 0, 0.2)",
    backgroundColor: null,
    dashArrayX: 5,
    dashArrayY: 5,
    rotation: 0,
    maxTileWidth: 512,
    maxTileHeight: 512
  });
  o.backgroundColor === "none" && (o.backgroundColor = null);
  var s = {
    repeat: "repeat"
  };
  return l(s), s.rotation = o.rotation, s.scaleX = s.scaleY = n ? 1 : 1 / e, Uu.set(r, s), r.dirty = !1, s;
  function l(u) {
    for (var h = [e], f = !0, v = 0; v < og.length; ++v) {
      var c = o[og[v]];
      if (c != null && !z(c) && !H(c) && !mt(c) && typeof c != "boolean") {
        f = !1;
        break;
      }
      h.push(c);
    }
    var d;
    if (f) {
      d = h.join(",") + (n ? "-svg" : "");
      var p = ag.get(d);
      p && (n ? u.svgElement = p : u.image = p);
    }
    var g = U_(o.dashArrayX), m = ID(o.dashArrayY), y = W_(o.symbol), _ = PD(g), b = Y_(m), x = !n && In.createCanvas(), S = n && {
      tag: "g",
      attrs: {},
      key: "dcl",
      children: []
    }, w = A(), T;
    x && (x.width = w.width * e, x.height = w.height * e, T = x.getContext("2d")), L(), f && ag.put(d, x || S), u.image = x, u.svgElement = S, u.svgWidth = w.width, u.svgHeight = w.height;
    function A() {
      for (var M = 1, C = 0, I = _.length; C < I; ++C)
        M = xd(M, _[C]);
      for (var P = 1, C = 0, I = y.length; C < I; ++C)
        P = xd(P, y[C].length);
      M *= P;
      var R = b * _.length * y.length;
      return {
        width: Math.max(1, Math.min(M, o.maxTileWidth)),
        height: Math.max(1, Math.min(R, o.maxTileHeight))
      };
    }
    function L() {
      T && (T.clearRect(0, 0, x.width, x.height), o.backgroundColor && (T.fillStyle = o.backgroundColor, T.fillRect(0, 0, x.width, x.height)));
      for (var M = 0, C = 0; C < m.length; ++C)
        M += m[C];
      if (M <= 0)
        return;
      for (var I = -b, P = 0, R = 0, k = 0; I < w.height; ) {
        if (P % 2 === 0) {
          for (var F = R / 2 % y.length, N = 0, E = 0, Y = 0; N < w.width * 2; ) {
            for (var V = 0, C = 0; C < g[k].length; ++C)
              V += g[k][C];
            if (V <= 0)
              break;
            if (E % 2 === 0) {
              var J = (1 - o.symbolSize) * 0.5, st = N + g[k][E] * J, vt = I + m[P] * J, dt = g[k][E] * o.symbolSize, Xt = m[P] * o.symbolSize, kt = Y / 2 % y[F].length;
              fe(st, vt, dt, Xt, y[F][kt]);
            }
            N += g[k][E], ++Y, ++E, E === g[k].length && (E = 0);
          }
          ++k, k === g.length && (k = 0);
        }
        I += m[P], ++R, ++P, P === m.length && (P = 0);
      }
      function fe(Et, Lt, q, et, $e) {
        var G = n ? 1 : e, It = Te($e, Et * G, Lt * G, q * G, et * G, o.color, o.symbolKeepAspect);
        if (n) {
          var br = i.painter.renderOneToVNode(It);
          br && S.children.push(br);
        } else
          G_(T, It);
      }
    }
  }
}
function W_(r) {
  if (!r || r.length === 0)
    return [["rect"]];
  if (H(r))
    return [[r]];
  for (var t = !0, e = 0; e < r.length; ++e)
    if (!H(r[e])) {
      t = !1;
      break;
    }
  if (t)
    return W_([r]);
  for (var i = [], e = 0; e < r.length; ++e)
    H(r[e]) ? i.push([r[e]]) : i.push(r[e]);
  return i;
}
function U_(r) {
  if (!r || r.length === 0)
    return [[0, 0]];
  if (mt(r)) {
    var t = Math.ceil(r);
    return [[t, t]];
  }
  for (var e = !0, i = 0; i < r.length; ++i)
    if (!mt(r[i])) {
      e = !1;
      break;
    }
  if (e)
    return U_([r]);
  for (var n = [], i = 0; i < r.length; ++i)
    if (mt(r[i])) {
      var t = Math.ceil(r[i]);
      n.push([t, t]);
    } else {
      var t = $(r[i], function(s) {
        return Math.ceil(s);
      });
      t.length % 2 === 1 ? n.push(t.concat(t)) : n.push(t);
    }
  return n;
}
function ID(r) {
  if (!r || typeof r == "object" && r.length === 0)
    return [0, 0];
  if (mt(r)) {
    var t = Math.ceil(r);
    return [t, t];
  }
  var e = $(r, function(i) {
    return Math.ceil(i);
  });
  return r.length % 2 ? e.concat(e) : e;
}
function PD(r) {
  return $(r, function(t) {
    return Y_(t);
  });
}
function Y_(r) {
  for (var t = 0, e = 0; e < r.length; ++e)
    t += r[e];
  return r.length % 2 === 1 ? t * 2 : t;
}
function RD(r, t) {
  r.eachRawSeries(function(e) {
    if (!r.isSeriesFiltered(e)) {
      var i = e.getData();
      i.hasItemVisual() && i.each(function(o) {
        var s = i.getItemVisual(o, "decal");
        if (s) {
          var l = i.ensureUniqueItemVisual(o, "style");
          l.decal = Cf(s, t);
        }
      });
      var n = i.getVisual("decal");
      if (n) {
        var a = i.getVisual("style");
        a.decal = Cf(n, t);
      }
    }
  });
}
var ke = new Ve(), X_ = {};
function kD(r, t) {
  X_[r] = t;
}
function ED(r) {
  return X_[r];
}
var OD = 1, ND = 800, BD = 900, zD = 1e3, FD = 2e3, VD = 5e3, Z_ = 1e3, HD = 1100, jc = 2e3, q_ = 3e3, $D = 4e3, Ol = 4500, GD = 4600, WD = 5e3, UD = 6e3, K_ = 7e3, YD = {
  PROCESSOR: {
    FILTER: zD,
    SERIES_FILTER: ND,
    STATISTIC: VD
  },
  VISUAL: {
    LAYOUT: Z_,
    PROGRESSIVE_LAYOUT: HD,
    GLOBAL: jc,
    CHART: q_,
    POST_CHART_LAYOUT: GD,
    COMPONENT: $D,
    BRUSH: WD,
    CHART_ITEM: Ol,
    ARIA: UD,
    DECAL: K_
  }
}, zt = "__flagInMainProcess", qt = "__pendingUpdate", Yu = "__needsUpdateStatus", sg = /^[a-zA-Z0-9_]+$/, Xu = "__connectUpdateStatus", lg = 0, XD = 1, ZD = 2;
function Q_(r) {
  return function() {
    for (var t = [], e = 0; e < arguments.length; e++)
      t[e] = arguments[e];
    if (this.isDisposed()) {
      this.id;
      return;
    }
    return J_(this, r, t);
  };
}
function j_(r) {
  return function() {
    for (var t = [], e = 0; e < arguments.length; e++)
      t[e] = arguments[e];
    return J_(this, r, t);
  };
}
function J_(r, t, e) {
  return e[0] = e[0] && e[0].toLowerCase(), Ve.prototype[t].apply(r, e);
}
var t1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  }(Ve)
), e1 = t1.prototype;
e1.on = j_("on");
e1.off = j_("off");
var ji, Zu, Go, Tr, qu, Ku, Qu, jn, Jn, ug, hg, ju, fg, Wo, cg, r1, ve, vg, i1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n) {
      var a = r.call(this, new eD()) || this;
      a._chartsViews = [], a._chartsMap = {}, a._componentsViews = [], a._componentsMap = {}, a._pendingActions = [], n = n || {}, H(i) && (i = n1[i]), a._dom = e;
      var o = "canvas", s = "auto", l = !1;
      n.ssr;
      var u = a._zr = _d(e, {
        renderer: n.renderer || o,
        devicePixelRatio: n.devicePixelRatio,
        width: n.width,
        height: n.height,
        ssr: n.ssr,
        useDirtyRect: j(n.useDirtyRect, l),
        useCoarsePointer: j(n.useCoarsePointer, s),
        pointerSize: n.pointerSize
      });
      a._ssr = n.ssr, a._throttledZrFlush = Kc(W(u.flush, u), 17), i = Z(i), i && d_(i, !0), a._theme = i, a._locale = lC(n.locale || X0), a._coordSysMgr = new Wc();
      var h = a._api = cg(a);
      function f(v, c) {
        return v.__prio - c.__prio;
      }
      return fs(js, f), fs(Af, f), a._scheduler = new E_(a, h, Af, js), a._messageCenter = new t1(), a._initEvents(), a.resize = W(a.resize, a), u.animation.on("frame", a._onframe, a), ug(u, a), hg(u, a), Vh(a), a;
    }
    return t.prototype._onframe = function() {
      if (!this._disposed) {
        vg(this);
        var e = this._scheduler;
        if (this[qt]) {
          var i = this[qt].silent;
          this[zt] = !0;
          try {
            ji(this), Tr.update.call(this, null, this[qt].updateParams);
          } catch (l) {
            throw this[zt] = !1, this[qt] = null, l;
          }
          this._zr.flush(), this[zt] = !1, this[qt] = null, jn.call(this, i), Jn.call(this, i);
        } else if (e.unfinished) {
          var n = OD, a = this._model, o = this._api;
          e.unfinished = !1;
          do {
            var s = +/* @__PURE__ */ new Date();
            e.performSeriesTasks(a), e.performDataProcessorTasks(a), Ku(this, a), e.performVisualTasks(a), Wo(this, this._model, o, "remain", {}), n -= +/* @__PURE__ */ new Date() - s;
          } while (n > 0 && e.unfinished);
          e.unfinished || this._zr.flush();
        }
      }
    }, t.prototype.getDom = function() {
      return this._dom;
    }, t.prototype.getId = function() {
      return this.id;
    }, t.prototype.getZr = function() {
      return this._zr;
    }, t.prototype.isSSR = function() {
      return this._ssr;
    }, t.prototype.setOption = function(e, i, n) {
      if (!this[zt]) {
        if (this._disposed) {
          this.id;
          return;
        }
        var a, o, s;
        if (U(i) && (n = i.lazyUpdate, a = i.silent, o = i.replaceMerge, s = i.transition, i = i.notMerge), this[zt] = !0, !this._model || i) {
          var l = new NC(this._api), u = this._theme, h = this._model = new Gc();
          h.scheduler = this._scheduler, h.ssr = this._ssr, h.init(null, null, null, u, this._locale, l);
        }
        this._model.setOption(e, {
          replaceMerge: o
        }, Df);
        var f = {
          seriesTransition: s,
          optionChanged: !0
        };
        if (n)
          this[qt] = {
            silent: a,
            updateParams: f
          }, this[zt] = !1, this.getZr().wakeUp();
        else {
          try {
            ji(this), Tr.update.call(this, null, f);
          } catch (v) {
            throw this[qt] = null, this[zt] = !1, v;
          }
          this._ssr || this._zr.flush(), this[qt] = null, this[zt] = !1, jn.call(this, a), Jn.call(this, a);
        }
      }
    }, t.prototype.setTheme = function() {
    }, t.prototype.getModel = function() {
      return this._model;
    }, t.prototype.getOption = function() {
      return this._model && this._model.getOption();
    }, t.prototype.getWidth = function() {
      return this._zr.getWidth();
    }, t.prototype.getHeight = function() {
      return this._zr.getHeight();
    }, t.prototype.getDevicePixelRatio = function() {
      return this._zr.painter.dpr || K.hasGlobalWindow && window.devicePixelRatio || 1;
    }, t.prototype.getRenderedCanvas = function(e) {
      return this.renderToCanvas(e);
    }, t.prototype.renderToCanvas = function(e) {
      e = e || {};
      var i = this._zr.painter;
      return i.getRenderedCanvas({
        backgroundColor: e.backgroundColor || this._model.get("backgroundColor"),
        pixelRatio: e.pixelRatio || this.getDevicePixelRatio()
      });
    }, t.prototype.renderToSVGString = function(e) {
      e = e || {};
      var i = this._zr.painter;
      return i.renderToString({
        useViewBox: e.useViewBox
      });
    }, t.prototype.getSvgDataURL = function() {
      if (K.svgSupported) {
        var e = this._zr, i = e.storage.getDisplayList();
        return D(i, function(n) {
          n.stopAnimation(null, !0);
        }), e.painter.toDataURL();
      }
    }, t.prototype.getDataURL = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      e = e || {};
      var i = e.excludeComponents, n = this._model, a = [], o = this;
      D(i, function(l) {
        n.eachComponent({
          mainType: l
        }, function(u) {
          var h = o._componentsMap[u.__viewId];
          h.group.ignore || (a.push(h), h.group.ignore = !0);
        });
      });
      var s = this._zr.painter.getType() === "svg" ? this.getSvgDataURL() : this.renderToCanvas(e).toDataURL("image/" + (e && e.type || "png"));
      return D(a, function(l) {
        l.group.ignore = !1;
      }), s;
    }, t.prototype.getConnectedDataURL = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var i = e.type === "svg", n = this.group, a = Math.min, o = Math.max, s = 1 / 0;
      if (dg[n]) {
        var l = s, u = s, h = -s, f = -s, v = [], c = e && e.pixelRatio || this.getDevicePixelRatio();
        D(Ra, function(_, b) {
          if (_.group === n) {
            var x = i ? _.getZr().painter.getSvgDom().innerHTML : _.renderToCanvas(Z(e)), S = _.getDom().getBoundingClientRect();
            l = a(S.left, l), u = a(S.top, u), h = o(S.right, h), f = o(S.bottom, f), v.push({
              dom: x,
              left: S.left,
              top: S.top
            });
          }
        }), l *= c, u *= c, h *= c, f *= c;
        var d = h - l, p = f - u, g = In.createCanvas(), m = _d(g, {
          renderer: i ? "svg" : "canvas"
        });
        if (m.resize({
          width: d,
          height: p
        }), i) {
          var y = "";
          return D(v, function(_) {
            var b = _.left - l, x = _.top - u;
            y += '<g transform="translate(' + b + "," + x + ')">' + _.dom + "</g>";
          }), m.painter.getSvgRoot().innerHTML = y, e.connectedBackgroundColor && m.painter.setBackgroundColor(e.connectedBackgroundColor), m.refreshImmediately(), m.painter.toDataURL();
        } else
          return e.connectedBackgroundColor && m.add(new _t({
            shape: {
              x: 0,
              y: 0,
              width: d,
              height: p
            },
            style: {
              fill: e.connectedBackgroundColor
            }
          })), D(v, function(_) {
            var b = new mr({
              style: {
                x: _.left * c - l,
                y: _.top * c - u,
                image: _.dom
              }
            });
            m.add(b);
          }), m.refreshImmediately(), g.toDataURL("image/" + (e && e.type || "png"));
      } else
        return this.getDataURL(e);
    }, t.prototype.convertToPixel = function(e, i) {
      return qu(this, "convertToPixel", e, i);
    }, t.prototype.convertFromPixel = function(e, i) {
      return qu(this, "convertFromPixel", e, i);
    }, t.prototype.containPixel = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      var n = this._model, a, o = yu(n, e);
      return D(o, function(s, l) {
        l.indexOf("Models") >= 0 && D(s, function(u) {
          var h = u.coordinateSystem;
          if (h && h.containPoint)
            a = a || !!h.containPoint(i);
          else if (l === "seriesModels") {
            var f = this._chartsMap[u.__viewId];
            f && f.containPoint && (a = a || f.containPoint(i, u));
          }
        }, this);
      }, this), !!a;
    }, t.prototype.getVisual = function(e, i) {
      var n = this._model, a = yu(n, e, {
        defaultMainType: "series"
      }), o = a.seriesModel, s = o.getData(), l = a.hasOwnProperty("dataIndexInside") ? a.dataIndexInside : a.hasOwnProperty("dataIndex") ? s.indexOfRawIndex(a.dataIndex) : null;
      return l != null ? F_(s, l, i) : kl(s, i);
    }, t.prototype.getViewOfComponentModel = function(e) {
      return this._componentsMap[e.__viewId];
    }, t.prototype.getViewOfSeriesModel = function(e) {
      return this._chartsMap[e.__viewId];
    }, t.prototype._initEvents = function() {
      var e = this;
      D(qD, function(i) {
        var n = function(a) {
          var o = e.getModel(), s = a.target, l, u = i === "globalout";
          if (u ? l = {} : s && cn(s, function(d) {
            var p = rt(d);
            if (p && p.dataIndex != null) {
              var g = p.dataModel || o.getSeriesByIndex(p.seriesIndex);
              return l = g && g.getDataParams(p.dataIndex, p.dataType, s) || {}, !0;
            } else if (p.eventData)
              return l = B({}, p.eventData), !0;
          }, !0), l) {
            var h = l.componentType, f = l.componentIndex;
            (h === "markLine" || h === "markPoint" || h === "markArea") && (h = "series", f = l.seriesIndex);
            var v = h && f != null && o.getComponent(h, f), c = v && e[v.mainType === "series" ? "_chartsMap" : "_componentsMap"][v.__viewId];
            l.event = a, l.type = i, e._$eventProcessor.eventInfo = {
              targetEl: s,
              packedEvent: l,
              model: v,
              view: c
            }, e.trigger(i, l);
          }
        };
        n.zrEventfulCallAtLast = !0, e._zr.on(i, n, e);
      }), D(Pa, function(i, n) {
        e._messageCenter.on(n, function(a) {
          this.trigger(n, a);
        }, e);
      }), D(["selectchanged"], function(i) {
        e._messageCenter.on(i, function(n) {
          this.trigger(i, n);
        }, e);
      }), aD(this._messageCenter, this, this._api);
    }, t.prototype.isDisposed = function() {
      return this._disposed;
    }, t.prototype.clear = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this.setOption({
        series: []
      }, !0);
    }, t.prototype.dispose = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this._disposed = !0;
      var e = this.getDom();
      e && f0(this.getDom(), tv, "");
      var i = this, n = i._api, a = i._model;
      D(i._componentsViews, function(o) {
        o.dispose(a, n);
      }), D(i._chartsViews, function(o) {
        o.dispose(a, n);
      }), i._zr.dispose(), i._dom = i._model = i._chartsMap = i._componentsMap = i._chartsViews = i._componentsViews = i._scheduler = i._api = i._zr = i._throttledZrFlush = i._theme = i._coordSysMgr = i._messageCenter = null, delete Ra[i.id];
    }, t.prototype.resize = function(e) {
      if (!this[zt]) {
        if (this._disposed) {
          this.id;
          return;
        }
        this._zr.resize(e);
        var i = this._model;
        if (this._loadingFX && this._loadingFX.resize(), !!i) {
          var n = i.resetOption("media"), a = e && e.silent;
          this[qt] && (a == null && (a = this[qt].silent), n = !0, this[qt] = null), this[zt] = !0;
          try {
            n && ji(this), Tr.update.call(this, {
              type: "resize",
              animation: B({
                // Disable animation
                duration: 0
              }, e && e.animation)
            });
          } catch (o) {
            throw this[zt] = !1, o;
          }
          this[zt] = !1, jn.call(this, a), Jn.call(this, a);
        }
      }
    }, t.prototype.showLoading = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      if (U(e) && (i = e, e = ""), e = e || "default", this.hideLoading(), !!Lf[e]) {
        var n = Lf[e](this._api, i), a = this._zr;
        this._loadingFX = n, a.add(n);
      }
    }, t.prototype.hideLoading = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null;
    }, t.prototype.makeActionFromEvent = function(e) {
      var i = B({}, e);
      return i.type = Pa[e.type], i;
    }, t.prototype.dispatchAction = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      if (U(i) || (i = {
        silent: !!i
      }), !!Qs[e.type] && this._model) {
        if (this[zt]) {
          this._pendingActions.push(e);
          return;
        }
        var n = i.silent;
        Qu.call(this, e, n);
        var a = i.flush;
        a ? this._zr.flush() : a !== !1 && K.browser.weChat && this._throttledZrFlush(), jn.call(this, n), Jn.call(this, n);
      }
    }, t.prototype.updateLabelLayout = function() {
      ke.trigger("series:layoutlabels", this._model, this._api, {
        // Not adding series labels.
        // TODO
        updatedSeries: []
      });
    }, t.prototype.appendData = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var i = e.seriesIndex, n = this.getModel(), a = n.getSeriesByIndex(i);
      a.appendData(e), this._scheduler.unfinished = !0, this.getZr().wakeUp();
    }, t.internalField = function() {
      ji = function(f) {
        var v = f._scheduler;
        v.restorePipelines(f._model), v.prepareStageTasks(), Zu(f, !0), Zu(f, !1), v.plan();
      }, Zu = function(f, v) {
        for (var c = f._model, d = f._scheduler, p = v ? f._componentsViews : f._chartsViews, g = v ? f._componentsMap : f._chartsMap, m = f._zr, y = f._api, _ = 0; _ < p.length; _++)
          p[_].__alive = !1;
        v ? c.eachComponent(function(S, w) {
          S !== "series" && b(w);
        }) : c.eachSeries(b);
        function b(S) {
          var w = S.__requireNewView;
          S.__requireNewView = !1;
          var T = "_ec_" + S.id + "_" + S.type, A = !w && g[T];
          if (!A) {
            var L = je(S.type), M = v ? he.getClass(L.main, L.sub) : (
              // FIXME:TS
              // (ChartView as ChartViewConstructor).getClass('series', classType.sub)
              // For backward compat, still support a chart type declared as only subType
              // like "liquidfill", but recommend "series.liquidfill"
              // But need a base class to make a type series.
              ze.getClass(L.sub)
            );
            A = new M(), A.init(c, y), g[T] = A, p.push(A), m.add(A.group);
          }
          S.__viewId = A.__id = T, A.__alive = !0, A.__model = S, A.group.__ecComponentInfo = {
            mainType: S.mainType,
            index: S.componentIndex
          }, !v && d.prepareView(A, S, c, y);
        }
        for (var _ = 0; _ < p.length; ) {
          var x = p[_];
          x.__alive ? _++ : (!v && x.renderTask.dispose(), m.remove(x.group), x.dispose(c, y), p.splice(_, 1), g[x.__id] === x && delete g[x.__id], x.__id = x.group.__ecComponentInfo = null);
        }
      }, Go = function(f, v, c, d, p) {
        var g = f._model;
        if (g.setUpdatePayload(c), !d) {
          D([].concat(f._componentsViews).concat(f._chartsViews), x);
          return;
        }
        var m = {};
        m[d + "Id"] = c[d + "Id"], m[d + "Index"] = c[d + "Index"], m[d + "Name"] = c[d + "Name"];
        var y = {
          mainType: d,
          query: m
        };
        p && (y.subType = p);
        var _ = c.excludeSeriesId, b;
        _ != null && (b = Q(), D(Ot(_), function(S) {
          var w = Ne(S, null);
          w != null && b.set(w, !0);
        })), g && g.eachComponent(y, function(S) {
          var w = b && b.get(S.id) != null;
          if (!w)
            if (qd(c))
              if (S instanceof er)
                c.type === Ci && !c.notBlur && !S.get(["emphasis", "disabled"]) && XM(S, c, f._api);
              else {
                var T = Ac(S.mainType, S.componentIndex, c.name, f._api), A = T.focusSelf, L = T.dispatchers;
                c.type === Ci && A && !c.notBlur && uf(S.mainType, S.componentIndex, f._api), L && D(L, function(M) {
                  c.type === Ci ? Ga(M) : Wa(M);
                });
              }
            else cf(c) && S instanceof er && (KM(S, c, f._api), Xd(S), ve(f));
        }, f), g && g.eachComponent(y, function(S) {
          var w = b && b.get(S.id) != null;
          w || x(f[d === "series" ? "_chartsMap" : "_componentsMap"][S.__viewId]);
        }, f);
        function x(S) {
          S && S.__alive && S[v] && S[v](S.__model, g, f._api, c);
        }
      }, Tr = {
        prepareAndUpdate: function(f) {
          ji(this), Tr.update.call(this, f, {
            // Needs to mark option changed if newOption is given.
            // It's from MagicType.
            // TODO If use a separate flag optionChanged in payload?
            optionChanged: f.newOption != null
          });
        },
        update: function(f, v) {
          var c = this._model, d = this._api, p = this._zr, g = this._coordSysMgr, m = this._scheduler;
          if (c) {
            c.setUpdatePayload(f), m.restoreData(c, f), m.performSeriesTasks(c), g.create(c, d), m.performDataProcessorTasks(c, f), Ku(this, c), g.update(c, d), e(c), m.performVisualTasks(c, f), ju(this, c, d, f, v);
            var y = c.get("backgroundColor") || "transparent", _ = c.get("darkMode");
            p.setBackgroundColor(y), _ != null && _ !== "auto" && p.setDarkMode(_), ke.trigger("afterupdate", c, d);
          }
        },
        updateTransform: function(f) {
          var v = this, c = this._model, d = this._api;
          if (c) {
            c.setUpdatePayload(f);
            var p = [];
            c.eachComponent(function(m, y) {
              if (m !== "series") {
                var _ = v.getViewOfComponentModel(y);
                if (_ && _.__alive)
                  if (_.updateTransform) {
                    var b = _.updateTransform(y, c, d, f);
                    b && b.update && p.push(_);
                  } else
                    p.push(_);
              }
            });
            var g = Q();
            c.eachSeries(function(m) {
              var y = v._chartsMap[m.__viewId];
              if (y.updateTransform) {
                var _ = y.updateTransform(m, c, d, f);
                _ && _.update && g.set(m.uid, 1);
              } else
                g.set(m.uid, 1);
            }), e(c), this._scheduler.performVisualTasks(c, f, {
              setDirty: !0,
              dirtyMap: g
            }), Wo(this, c, d, f, {}, g), ke.trigger("afterupdate", c, d);
          }
        },
        updateView: function(f) {
          var v = this._model;
          v && (v.setUpdatePayload(f), ze.markUpdateMethod(f, "updateView"), e(v), this._scheduler.performVisualTasks(v, f, {
            setDirty: !0
          }), ju(this, v, this._api, f, {}), ke.trigger("afterupdate", v, this._api));
        },
        updateVisual: function(f) {
          var v = this, c = this._model;
          c && (c.setUpdatePayload(f), c.eachSeries(function(d) {
            d.getData().clearAllVisual();
          }), ze.markUpdateMethod(f, "updateVisual"), e(c), this._scheduler.performVisualTasks(c, f, {
            visualType: "visual",
            setDirty: !0
          }), c.eachComponent(function(d, p) {
            if (d !== "series") {
              var g = v.getViewOfComponentModel(p);
              g && g.__alive && g.updateVisual(p, c, v._api, f);
            }
          }), c.eachSeries(function(d) {
            var p = v._chartsMap[d.__viewId];
            p.updateVisual(d, c, v._api, f);
          }), ke.trigger("afterupdate", c, this._api));
        },
        updateLayout: function(f) {
          Tr.update.call(this, f);
        }
      }, qu = function(f, v, c, d) {
        if (f._disposed) {
          f.id;
          return;
        }
        for (var p = f._model, g = f._coordSysMgr.getCoordinateSystems(), m, y = yu(p, c), _ = 0; _ < g.length; _++) {
          var b = g[_];
          if (b[v] && (m = b[v](p, y, d)) != null)
            return m;
        }
      }, Ku = function(f, v) {
        var c = f._chartsMap, d = f._scheduler;
        v.eachSeries(function(p) {
          d.updateStreamModes(p, c[p.__viewId]);
        });
      }, Qu = function(f, v) {
        var c = this, d = this.getModel(), p = f.type, g = f.escapeConnect, m = Qs[p], y = m.actionInfo, _ = (y.update || "update").split(":"), b = _.pop(), x = _[0] != null && je(_[0]);
        this[zt] = !0;
        var S = [f], w = !1;
        f.batch && (w = !0, S = $(f.batch, function(P) {
          return P = ut(B({}, P), f), P.batch = null, P;
        }));
        var T = [], A, L = cf(f), M = qd(f);
        if (M && P0(this._api), D(S, function(P) {
          if (A = m.action(P, c._model, c._api), A = A || B({}, P), A.type = y.event || A.type, T.push(A), M) {
            var R = Sc(f), k = R.queryOptionMap, F = R.mainTypeSpecified, N = F ? k.keys()[0] : "series";
            Go(c, b, P, N), ve(c);
          } else L ? (Go(c, b, P, "series"), ve(c)) : x && Go(c, b, P, x.main, x.sub);
        }), b !== "none" && !M && !L && !x)
          try {
            this[qt] ? (ji(this), Tr.update.call(this, f), this[qt] = null) : Tr[b].call(this, f);
          } catch (P) {
            throw this[zt] = !1, P;
          }
        if (w ? A = {
          type: y.event || p,
          escapeConnect: g,
          batch: T
        } : A = T[0], this[zt] = !1, !v) {
          var C = this._messageCenter;
          if (C.trigger(A.type, A), L) {
            var I = {
              type: "selectchanged",
              escapeConnect: g,
              selected: QM(d),
              isFromClick: f.isFromClick || !1,
              fromAction: f.type,
              fromActionPayload: f
            };
            C.trigger(I.type, I);
          }
        }
      }, jn = function(f) {
        for (var v = this._pendingActions; v.length; ) {
          var c = v.shift();
          Qu.call(this, c, f);
        }
      }, Jn = function(f) {
        !f && this.trigger("updated");
      }, ug = function(f, v) {
        f.on("rendered", function(c) {
          v.trigger("rendered", c), // Although zr is dirty if initial animation is not finished
          // and this checking is called on frame, we also check
          // animation finished for robustness.
          f.animation.isFinished() && !v[qt] && !v._scheduler.unfinished && !v._pendingActions.length && v.trigger("finished");
        });
      }, hg = function(f, v) {
        f.on("mouseover", function(c) {
          var d = c.target, p = cn(d, ff);
          p && (ZM(p, c, v._api), ve(v));
        }).on("mouseout", function(c) {
          var d = c.target, p = cn(d, ff);
          p && (qM(p, c, v._api), ve(v));
        }).on("click", function(c) {
          var d = c.target, p = cn(d, function(y) {
            return rt(y).dataIndex != null;
          }, !0);
          if (p) {
            var g = p.selected ? "unselect" : "select", m = rt(p);
            v._api.dispatchAction({
              type: g,
              dataType: m.dataType,
              dataIndexInside: m.dataIndex,
              seriesIndex: m.seriesIndex,
              isFromClick: !0
            });
          }
        });
      };
      function e(f) {
        f.clearColorPalette(), f.eachSeries(function(v) {
          v.clearColorPalette();
        });
      }
      function i(f) {
        var v = [], c = [], d = !1;
        if (f.eachComponent(function(y, _) {
          var b = _.get("zlevel") || 0, x = _.get("z") || 0, S = _.getZLevelKey();
          d = d || !!S, (y === "series" ? c : v).push({
            zlevel: b,
            z: x,
            idx: _.componentIndex,
            type: y,
            key: S
          });
        }), d) {
          var p = v.concat(c), g, m;
          fs(p, function(y, _) {
            return y.zlevel === _.zlevel ? y.z - _.z : y.zlevel - _.zlevel;
          }), D(p, function(y) {
            var _ = f.getComponent(y.type, y.idx), b = y.zlevel, x = y.key;
            g != null && (b = Math.max(g, b)), x ? (b === g && x !== m && b++, m = x) : m && (b === g && b++, m = ""), g = b, _.setZLevel(b);
          });
        }
      }
      ju = function(f, v, c, d, p) {
        i(v), fg(f, v, c, d, p), D(f._chartsViews, function(g) {
          g.__alive = !1;
        }), Wo(f, v, c, d, p), D(f._chartsViews, function(g) {
          g.__alive || g.remove(v, c);
        });
      }, fg = function(f, v, c, d, p, g) {
        D(g || f._componentsViews, function(m) {
          var y = m.__model;
          u(y, m), m.render(y, v, c, d), s(y, m), h(y, m);
        });
      }, Wo = function(f, v, c, d, p, g) {
        var m = f._scheduler;
        p = B(p || {}, {
          updatedSeries: v.getSeries()
        }), ke.trigger("series:beforeupdate", v, c, p);
        var y = !1;
        v.eachSeries(function(_) {
          var b = f._chartsMap[_.__viewId];
          b.__alive = !0;
          var x = b.renderTask;
          m.updatePayload(x, d), u(_, b), g && g.get(_.uid) && x.dirty(), x.perform(m.getPerformArgs(x)) && (y = !0), b.group.silent = !!_.get("silent"), o(_, b), Xd(_);
        }), m.unfinished = y || m.unfinished, ke.trigger("series:layoutlabels", v, c, p), ke.trigger("series:transition", v, c, p), v.eachSeries(function(_) {
          var b = f._chartsMap[_.__viewId];
          s(_, b), h(_, b);
        }), a(f, v), ke.trigger("series:afterupdate", v, c, p);
      }, ve = function(f) {
        f[Yu] = !0, f.getZr().wakeUp();
      }, vg = function(f) {
        f[Yu] && (f.getZr().storage.traverse(function(v) {
          _n(v) || n(v);
        }), f[Yu] = !1);
      };
      function n(f) {
        for (var v = [], c = f.currentStates, d = 0; d < c.length; d++) {
          var p = c[d];
          p === "emphasis" || p === "blur" || p === "select" || v.push(p);
        }
        f.selected && f.states.select && v.push("select"), f.hoverState === ml && f.states.emphasis ? v.push("emphasis") : f.hoverState === gl && f.states.blur && v.push("blur"), f.useStates(v);
      }
      function a(f, v) {
        var c = f._zr, d = c.storage, p = 0;
        d.traverse(function(g) {
          g.isGroup || p++;
        }), p > v.get("hoverLayerThreshold") && !K.node && !K.worker && v.eachSeries(function(g) {
          if (!g.preventUsingHoverLayer) {
            var m = f._chartsMap[g.__viewId];
            m.__alive && m.eachRendered(function(y) {
              y.states.emphasis && (y.states.emphasis.hoverLayer = !0);
            });
          }
        });
      }
      function o(f, v) {
        var c = f.get("blendMode") || null;
        v.eachRendered(function(d) {
          d.isGroup || (d.style.blend = c);
        });
      }
      function s(f, v) {
        if (!f.preventAutoZ) {
          var c = f.get("z") || 0, d = f.get("zlevel") || 0;
          v.eachRendered(function(p) {
            return l(p, c, d, -1 / 0), !0;
          });
        }
      }
      function l(f, v, c, d) {
        var p = f.getTextContent(), g = f.getTextGuideLine(), m = f.isGroup;
        if (m)
          for (var y = f.childrenRef(), _ = 0; _ < y.length; _++)
            d = Math.max(l(y[_], v, c, d), d);
        else
          f.z = v, f.zlevel = c, d = Math.max(f.z2, d);
        if (p && (p.z = v, p.zlevel = c, isFinite(d) && (p.z2 = d + 2)), g) {
          var b = f.textGuideLineConfig;
          g.z = v, g.zlevel = c, isFinite(d) && (g.z2 = d + (b && b.showAbove ? 1 : -1));
        }
        return d;
      }
      function u(f, v) {
        v.eachRendered(function(c) {
          if (!_n(c)) {
            var d = c.getTextContent(), p = c.getTextGuideLine();
            c.stateTransition && (c.stateTransition = null), d && d.stateTransition && (d.stateTransition = null), p && p.stateTransition && (p.stateTransition = null), c.hasState() ? (c.prevStates = c.currentStates, c.clearStates()) : c.prevStates && (c.prevStates = null);
          }
        });
      }
      function h(f, v) {
        var c = f.getModel("stateAnimation"), d = f.isAnimationEnabled(), p = c.get("duration"), g = p > 0 ? {
          duration: p,
          delay: c.get("delay"),
          easing: c.get("easing")
          // additive: stateAnimationModel.get('additive')
        } : null;
        v.eachRendered(function(m) {
          if (m.states && m.states.emphasis) {
            if (_n(m))
              return;
            if (m instanceof ft && rT(m), m.__dirty) {
              var y = m.prevStates;
              y && m.useStates(y);
            }
            if (d) {
              m.stateTransition = g;
              var _ = m.getTextContent(), b = m.getTextGuideLine();
              _ && (_.stateTransition = g), b && (b.stateTransition = g);
            }
            m.__dirty && n(m);
          }
        });
      }
      cg = function(f) {
        return new /** @class */
        (function(v) {
          O(c, v);
          function c() {
            return v !== null && v.apply(this, arguments) || this;
          }
          return c.prototype.getCoordinateSystems = function() {
            return f._coordSysMgr.getCoordinateSystems();
          }, c.prototype.getComponentByElement = function(d) {
            for (; d; ) {
              var p = d.__ecComponentInfo;
              if (p != null)
                return f._model.getComponent(p.mainType, p.index);
              d = d.parent;
            }
          }, c.prototype.enterEmphasis = function(d, p) {
            Ga(d, p), ve(f);
          }, c.prototype.leaveEmphasis = function(d, p) {
            Wa(d, p), ve(f);
          }, c.prototype.enterBlur = function(d) {
            A0(d), ve(f);
          }, c.prototype.leaveBlur = function(d) {
            Cc(d), ve(f);
          }, c.prototype.enterSelect = function(d) {
            D0(d), ve(f);
          }, c.prototype.leaveSelect = function(d) {
            L0(d), ve(f);
          }, c.prototype.getModel = function() {
            return f.getModel();
          }, c.prototype.getViewOfComponentModel = function(d) {
            return f.getViewOfComponentModel(d);
          }, c.prototype.getViewOfSeriesModel = function(d) {
            return f.getViewOfSeriesModel(d);
          }, c;
        }(c_))(f);
      }, r1 = function(f) {
        function v(c, d) {
          for (var p = 0; p < c.length; p++) {
            var g = c[p];
            g[Xu] = d;
          }
        }
        D(Pa, function(c, d) {
          f._messageCenter.on(d, function(p) {
            if (dg[f.group] && f[Xu] !== lg) {
              if (p && p.escapeConnect)
                return;
              var g = f.makeActionFromEvent(p), m = [];
              D(Ra, function(y) {
                y !== f && y.group === f.group && m.push(y);
              }), v(m, lg), D(m, function(y) {
                y[Xu] !== XD && y.dispatchAction(g);
              }), v(m, ZD);
            }
          });
        });
      };
    }(), t;
  }(Ve)
), Jc = i1.prototype;
Jc.on = Q_("on");
Jc.off = Q_("off");
Jc.one = function(r, t, e) {
  var i = this;
  function n() {
    for (var a = [], o = 0; o < arguments.length; o++)
      a[o] = arguments[o];
    t && t.apply && t.apply(this, a), i.off(r, n);
  }
  this.on.call(this, r, n, e);
};
var qD = ["click", "dblclick", "mouseover", "mouseout", "mousemove", "mousedown", "mouseup", "globalout", "contextmenu"];
var Qs = {}, Pa = {}, Af = [], Df = [], js = [], n1 = {}, Lf = {}, Ra = {}, dg = {}, KD = +/* @__PURE__ */ new Date() - 0, tv = "_echarts_instance_";
function QD(r, t, e) {
  var i = !(e && e.ssr);
  if (i) {
    var n = jD(r);
    if (n)
      return n;
  }
  var a = new i1(r, t, e);
  return a.id = "ec_" + KD++, Ra[a.id] = a, i && f0(r, tv, a.id), r1(a), ke.trigger("afterinit", a), a;
}
function jD(r) {
  return Ra[Bw(r, tv)];
}
function a1(r, t) {
  n1[r] = t;
}
function o1(r) {
  ot(Df, r) < 0 && Df.push(r);
}
function s1(r, t) {
  rv(Af, r, t, FD);
}
function JD(r) {
  ev("afterinit", r);
}
function tL(r) {
  ev("afterupdate", r);
}
function ev(r, t) {
  ke.on(r, t);
}
function zi(r, t, e) {
  X(t) && (e = t, t = "");
  var i = U(r) ? r.type : [r, r = {
    event: t
  }][0];
  r.event = (r.event || i).toLowerCase(), t = r.event, !Pa[t] && (Je(sg.test(i) && sg.test(t)), Qs[i] || (Qs[i] = {
    action: e,
    actionInfo: r
  }), Pa[t] = i);
}
function eL(r, t) {
  Wc.register(r, t);
}
function rL(r, t) {
  rv(js, r, t, Z_, "layout");
}
function Fi(r, t) {
  rv(js, r, t, q_, "visual");
}
var pg = [];
function rv(r, t, e, i, n) {
  if ((X(t) || U(t)) && (e = t, t = i), !(ot(pg, e) >= 0)) {
    pg.push(e);
    var a = E_.wrapStageHandler(e, n);
    a.__prio = t, a.__raw = e, r.push(a);
  }
}
function l1(r, t) {
  Lf[r] = t;
}
function iL(r, t, e) {
  var i = ED("registerMap");
  i && i(r, t, e);
}
var nL = fA;
Fi(jc, HA);
Fi(Ol, $A);
Fi(Ol, GA);
Fi(jc, rD);
Fi(Ol, iD);
Fi(K_, RD);
o1(d_);
s1(BD, ZC);
l1("default", WA);
zi({
  type: Ci,
  event: Ci,
  update: Ci
}, $t);
zi({
  type: ms,
  event: ms,
  update: ms
}, $t);
zi({
  type: Ta,
  event: Ta,
  update: Ta
}, $t);
zi({
  type: ys,
  event: ys,
  update: ys
}, $t);
zi({
  type: Ca,
  event: Ca,
  update: Ca
}, $t);
a1("light", tD);
a1("dark", z_);
function ta(r) {
  return r == null ? 0 : r.length || 1;
}
function gg(r) {
  return r;
}
var aL = (
  /** @class */
  function() {
    function r(t, e, i, n, a, o) {
      this._old = t, this._new = e, this._oldKeyGetter = i || gg, this._newKeyGetter = n || gg, this.context = a, this._diffModeMultiple = o === "multiple";
    }
    return r.prototype.add = function(t) {
      return this._add = t, this;
    }, r.prototype.update = function(t) {
      return this._update = t, this;
    }, r.prototype.updateManyToOne = function(t) {
      return this._updateManyToOne = t, this;
    }, r.prototype.updateOneToMany = function(t) {
      return this._updateOneToMany = t, this;
    }, r.prototype.updateManyToMany = function(t) {
      return this._updateManyToMany = t, this;
    }, r.prototype.remove = function(t) {
      return this._remove = t, this;
    }, r.prototype.execute = function() {
      this[this._diffModeMultiple ? "_executeMultiple" : "_executeOneToOne"]();
    }, r.prototype._executeOneToOne = function() {
      var t = this._old, e = this._new, i = {}, n = new Array(t.length), a = new Array(e.length);
      this._initIndexMap(t, null, n, "_oldKeyGetter"), this._initIndexMap(e, i, a, "_newKeyGetter");
      for (var o = 0; o < t.length; o++) {
        var s = n[o], l = i[s], u = ta(l);
        if (u > 1) {
          var h = l.shift();
          l.length === 1 && (i[s] = l[0]), this._update && this._update(h, o);
        } else u === 1 ? (i[s] = null, this._update && this._update(l, o)) : this._remove && this._remove(o);
      }
      this._performRestAdd(a, i);
    }, r.prototype._executeMultiple = function() {
      var t = this._old, e = this._new, i = {}, n = {}, a = [], o = [];
      this._initIndexMap(t, i, a, "_oldKeyGetter"), this._initIndexMap(e, n, o, "_newKeyGetter");
      for (var s = 0; s < a.length; s++) {
        var l = a[s], u = i[l], h = n[l], f = ta(u), v = ta(h);
        if (f > 1 && v === 1)
          this._updateManyToOne && this._updateManyToOne(h, u), n[l] = null;
        else if (f === 1 && v > 1)
          this._updateOneToMany && this._updateOneToMany(h, u), n[l] = null;
        else if (f === 1 && v === 1)
          this._update && this._update(h, u), n[l] = null;
        else if (f > 1 && v > 1)
          this._updateManyToMany && this._updateManyToMany(h, u), n[l] = null;
        else if (f > 1)
          for (var c = 0; c < f; c++)
            this._remove && this._remove(u[c]);
        else
          this._remove && this._remove(u);
      }
      this._performRestAdd(o, n);
    }, r.prototype._performRestAdd = function(t, e) {
      for (var i = 0; i < t.length; i++) {
        var n = t[i], a = e[n], o = ta(a);
        if (o > 1)
          for (var s = 0; s < o; s++)
            this._add && this._add(a[s]);
        else o === 1 && this._add && this._add(a);
        e[n] = null;
      }
    }, r.prototype._initIndexMap = function(t, e, i, n) {
      for (var a = this._diffModeMultiple, o = 0; o < t.length; o++) {
        var s = "_ec_" + this[n](t[o], o);
        if (a || (i[o] = s), !!e) {
          var l = e[s], u = ta(l);
          u === 0 ? (e[s] = o, a && i.push(s)) : u === 1 ? e[s] = [l, o] : l.push(o);
        }
      }
    }, r;
  }()
), oL = (
  /** @class */
  function() {
    function r(t, e) {
      this._encode = t, this._schema = e;
    }
    return r.prototype.get = function() {
      return {
        // Do not generate full dimension name until fist used.
        fullDimensions: this._getFullDimensionNames(),
        encode: this._encode
      };
    }, r.prototype._getFullDimensionNames = function() {
      return this._cachedDimNames || (this._cachedDimNames = this._schema ? this._schema.makeOutputDimensionNames() : []), this._cachedDimNames;
    }, r;
  }()
);
function sL(r, t) {
  var e = {}, i = e.encode = {}, n = Q(), a = [], o = [], s = {};
  D(r.dimensions, function(v) {
    var c = r.getDimensionInfo(v), d = c.coordDim;
    if (d) {
      var p = c.coordDimIndex;
      Ju(i, d)[p] = v, c.isExtraCoord || (n.set(d, 1), uL(c.type) && (a[0] = v), Ju(s, d)[p] = r.getDimensionIndex(c.name)), c.defaultTooltip && o.push(v);
    }
    s_.each(function(g, m) {
      var y = Ju(i, m), _ = c.otherDims[m];
      _ != null && _ !== !1 && (y[_] = c.name);
    });
  });
  var l = [], u = {};
  n.each(function(v, c) {
    var d = i[c];
    u[c] = d[0], l = l.concat(d);
  }), e.dataDimsOnCoord = l, e.dataDimIndicesOnCoord = $(l, function(v) {
    return r.getDimensionInfo(v).storeDimIndex;
  }), e.encodeFirstDimNotExtra = u;
  var h = i.label;
  h && h.length && (a = h.slice());
  var f = i.tooltip;
  return f && f.length ? o = f.slice() : o.length || (o = a.slice()), i.defaultedLabel = a, i.defaultedTooltip = o, e.userOutput = new oL(s, t), e;
}
function Ju(r, t) {
  return r.hasOwnProperty(t) || (r[t] = []), r[t];
}
function lL(r) {
  return r === "category" ? "ordinal" : r === "time" ? "time" : "float";
}
function uL(r) {
  return !(r === "ordinal" || r === "time");
}
var Ss = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      this.otherDims = {}, t != null && B(this, t);
    }
    return r;
  }()
), hL = yt(), fL = {
  float: "f",
  int: "i",
  ordinal: "o",
  number: "n",
  time: "t"
}, u1 = (
  /** @class */
  function() {
    function r(t) {
      this.dimensions = t.dimensions, this._dimOmitted = t.dimensionOmitted, this.source = t.source, this._fullDimCount = t.fullDimensionCount, this._updateDimOmitted(t.dimensionOmitted);
    }
    return r.prototype.isDimensionOmitted = function() {
      return this._dimOmitted;
    }, r.prototype._updateDimOmitted = function(t) {
      this._dimOmitted = t, t && (this._dimNameMap || (this._dimNameMap = c1(this.source)));
    }, r.prototype.getSourceDimensionIndex = function(t) {
      return j(this._dimNameMap.get(t), -1);
    }, r.prototype.getSourceDimension = function(t) {
      var e = this.source.dimensionsDefine;
      if (e)
        return e[t];
    }, r.prototype.makeStoreSchema = function() {
      for (var t = this._fullDimCount, e = m_(this.source), i = !v1(t), n = "", a = [], o = 0, s = 0; o < t; o++) {
        var l = void 0, u = void 0, h = void 0, f = this.dimensions[s];
        if (f && f.storeDimIndex === o)
          l = e ? f.name : null, u = f.type, h = f.ordinalMeta, s++;
        else {
          var v = this.getSourceDimension(o);
          v && (l = e ? v.name : null, u = v.type);
        }
        a.push({
          property: l,
          type: u,
          ordinalMeta: h
        }), e && l != null && (!f || !f.isCalculationCoord) && (n += i ? l.replace(/\`/g, "`1").replace(/\$/g, "`2") : l), n += "$", n += fL[u] || "f", h && (n += h.uid), n += "$";
      }
      var c = this.source, d = [c.seriesLayoutBy, c.startIndex, n].join("$$");
      return {
        dimensions: a,
        hash: d
      };
    }, r.prototype.makeOutputDimensionNames = function() {
      for (var t = [], e = 0, i = 0; e < this._fullDimCount; e++) {
        var n = void 0, a = this.dimensions[i];
        if (a && a.storeDimIndex === e)
          a.isCalculationCoord || (n = a.name), i++;
        else {
          var o = this.getSourceDimension(e);
          o && (n = o.name);
        }
        t.push(n);
      }
      return t;
    }, r.prototype.appendCalculationDimension = function(t) {
      this.dimensions.push(t), t.isCalculationCoord = !0, this._fullDimCount++, this._updateDimOmitted(!0);
    }, r;
  }()
);
function h1(r) {
  return r instanceof u1;
}
function f1(r) {
  for (var t = Q(), e = 0; e < (r || []).length; e++) {
    var i = r[e], n = U(i) ? i.name : i;
    n != null && t.get(n) == null && t.set(n, e);
  }
  return t;
}
function c1(r) {
  var t = hL(r);
  return t.dimNameMap || (t.dimNameMap = f1(r.dimensionsDefine));
}
function v1(r) {
  return r > 30;
}
var ea = U, Cr = $, cL = typeof Int32Array > "u" ? Array : Int32Array, vL = "e\0\0", mg = -1, dL = ["hasItemOption", "_nameList", "_idList", "_invertedIndicesMap", "_dimSummary", "userOutput", "_rawData", "_dimValueGetter", "_nameDimIdx", "_idDimIdx", "_nameRepeatCount"], pL = ["_approximateExtent"], yg, Uo, ra, ia, th, na, eh, ka = (
  /** @class */
  function() {
    function r(t, e) {
      this.type = "list", this._dimOmitted = !1, this._nameList = [], this._idList = [], this._visual = {}, this._layout = {}, this._itemVisuals = [], this._itemLayouts = [], this._graphicEls = [], this._approximateExtent = {}, this._calculationInfo = {}, this.hasItemOption = !1, this.TRANSFERABLE_METHODS = ["cloneShallow", "downSample", "minmaxDownSample", "lttbDownSample", "map"], this.CHANGABLE_METHODS = ["filterSelf", "selectRange"], this.DOWNSAMPLE_METHODS = ["downSample", "minmaxDownSample", "lttbDownSample"];
      var i, n = !1;
      h1(t) ? (i = t.dimensions, this._dimOmitted = t.isDimensionOmitted(), this._schema = t) : (n = !0, i = t), i = i || ["x", "y"];
      for (var a = {}, o = [], s = {}, l = !1, u = {}, h = 0; h < i.length; h++) {
        var f = i[h], v = H(f) ? new Ss({
          name: f
        }) : f instanceof Ss ? f : new Ss(f), c = v.name;
        v.type = v.type || "float", v.coordDim || (v.coordDim = c, v.coordDimIndex = 0);
        var d = v.otherDims = v.otherDims || {};
        o.push(c), a[c] = v, u[c] != null && (l = !0), v.createInvertedIndices && (s[c] = []), d.itemName === 0 && (this._nameDimIdx = h), d.itemId === 0 && (this._idDimIdx = h), n && (v.storeDimIndex = h);
      }
      if (this.dimensions = o, this._dimInfos = a, this._initGetDimensionInfo(l), this.hostModel = e, this._invertedIndicesMap = s, this._dimOmitted) {
        var p = this._dimIdxToName = Q();
        D(o, function(g) {
          p.set(a[g].storeDimIndex, g);
        });
      }
    }
    return r.prototype.getDimension = function(t) {
      var e = this._recognizeDimIndex(t);
      if (e == null)
        return t;
      if (e = t, !this._dimOmitted)
        return this.dimensions[e];
      var i = this._dimIdxToName.get(e);
      if (i != null)
        return i;
      var n = this._schema.getSourceDimension(e);
      if (n)
        return n.name;
    }, r.prototype.getDimensionIndex = function(t) {
      var e = this._recognizeDimIndex(t);
      if (e != null)
        return e;
      if (t == null)
        return -1;
      var i = this._getDimInfo(t);
      return i ? i.storeDimIndex : this._dimOmitted ? this._schema.getSourceDimensionIndex(t) : -1;
    }, r.prototype._recognizeDimIndex = function(t) {
      if (mt(t) || t != null && !isNaN(t) && !this._getDimInfo(t) && (!this._dimOmitted || this._schema.getSourceDimensionIndex(t) < 0))
        return +t;
    }, r.prototype._getStoreDimIndex = function(t) {
      var e = this.getDimensionIndex(t);
      return e;
    }, r.prototype.getDimensionInfo = function(t) {
      return this._getDimInfo(this.getDimension(t));
    }, r.prototype._initGetDimensionInfo = function(t) {
      var e = this._dimInfos;
      this._getDimInfo = t ? function(i) {
        return e.hasOwnProperty(i) ? e[i] : void 0;
      } : function(i) {
        return e[i];
      };
    }, r.prototype.getDimensionsOnCoord = function() {
      return this._dimSummary.dataDimsOnCoord.slice();
    }, r.prototype.mapDimension = function(t, e) {
      var i = this._dimSummary;
      if (e == null)
        return i.encodeFirstDimNotExtra[t];
      var n = i.encode[t];
      return n ? n[e] : null;
    }, r.prototype.mapDimensionsAll = function(t) {
      var e = this._dimSummary, i = e.encode[t];
      return (i || []).slice();
    }, r.prototype.getStore = function() {
      return this._store;
    }, r.prototype.initData = function(t, e, i) {
      var n = this, a;
      if (t instanceof _f && (a = t), !a) {
        var o = this.dimensions, s = Uc(t) || ee(t) ? new y_(t, o.length) : t;
        a = new _f();
        var l = Cr(o, function(u) {
          return {
            type: n._dimInfos[u].type,
            property: u
          };
        });
        a.initData(s, l, i);
      }
      this._store = a, this._nameList = (e || []).slice(), this._idList = [], this._nameRepeatCount = {}, this._doInit(0, a.count()), this._dimSummary = sL(this, this._schema), this.userOutput = this._dimSummary.userOutput;
    }, r.prototype.appendData = function(t) {
      var e = this._store.appendData(t);
      this._doInit(e[0], e[1]);
    }, r.prototype.appendValues = function(t, e) {
      var i = this._store.appendValues(t, e && e.length), n = i.start, a = i.end, o = this._shouldMakeIdFromName();
      if (this._updateOrdinalMeta(), e)
        for (var s = n; s < a; s++) {
          var l = s - n;
          this._nameList[s] = e[l], o && eh(this, s);
        }
    }, r.prototype._updateOrdinalMeta = function() {
      for (var t = this._store, e = this.dimensions, i = 0; i < e.length; i++) {
        var n = this._dimInfos[e[i]];
        n.ordinalMeta && t.collectOrdinalMeta(n.storeDimIndex, n.ordinalMeta);
      }
    }, r.prototype._shouldMakeIdFromName = function() {
      var t = this._store.getProvider();
      return this._idDimIdx == null && t.getSource().sourceFormat !== Vr && !t.fillStorage;
    }, r.prototype._doInit = function(t, e) {
      if (!(t >= e)) {
        var i = this._store, n = i.getProvider();
        this._updateOrdinalMeta();
        var a = this._nameList, o = this._idList, s = n.getSource().sourceFormat, l = s === Ae;
        if (l && !n.pure)
          for (var u = [], h = t; h < e; h++) {
            var f = n.getItem(h, u);
            if (!this.hasItemOption && Mw(f) && (this.hasItemOption = !0), f) {
              var v = f.name;
              a[h] == null && v != null && (a[h] = Ne(v, null));
              var c = f.id;
              o[h] == null && c != null && (o[h] = Ne(c, null));
            }
          }
        if (this._shouldMakeIdFromName())
          for (var h = t; h < e; h++)
            eh(this, h);
        yg(this);
      }
    }, r.prototype.getApproximateExtent = function(t) {
      return this._approximateExtent[t] || this._store.getDataExtent(this._getStoreDimIndex(t));
    }, r.prototype.setApproximateExtent = function(t, e) {
      e = this.getDimension(e), this._approximateExtent[e] = t.slice();
    }, r.prototype.getCalculationInfo = function(t) {
      return this._calculationInfo[t];
    }, r.prototype.setCalculationInfo = function(t, e) {
      ea(t) ? B(this._calculationInfo, t) : this._calculationInfo[t] = e;
    }, r.prototype.getName = function(t) {
      var e = this.getRawIndex(t), i = this._nameList[e];
      return i == null && this._nameDimIdx != null && (i = ra(this, this._nameDimIdx, e)), i == null && (i = ""), i;
    }, r.prototype._getCategory = function(t, e) {
      var i = this._store.get(t, e), n = this._store.getOrdinalMeta(t);
      return n ? n.categories[i] : i;
    }, r.prototype.getId = function(t) {
      return Uo(this, this.getRawIndex(t));
    }, r.prototype.count = function() {
      return this._store.count();
    }, r.prototype.get = function(t, e) {
      var i = this._store, n = this._dimInfos[t];
      if (n)
        return i.get(n.storeDimIndex, e);
    }, r.prototype.getByRawIndex = function(t, e) {
      var i = this._store, n = this._dimInfos[t];
      if (n)
        return i.getByRawIndex(n.storeDimIndex, e);
    }, r.prototype.getIndices = function() {
      return this._store.getIndices();
    }, r.prototype.getDataExtent = function(t) {
      return this._store.getDataExtent(this._getStoreDimIndex(t));
    }, r.prototype.getSum = function(t) {
      return this._store.getSum(this._getStoreDimIndex(t));
    }, r.prototype.getMedian = function(t) {
      return this._store.getMedian(this._getStoreDimIndex(t));
    }, r.prototype.getValues = function(t, e) {
      var i = this, n = this._store;
      return z(t) ? n.getValues(Cr(t, function(a) {
        return i._getStoreDimIndex(a);
      }), e) : n.getValues(t);
    }, r.prototype.hasValue = function(t) {
      for (var e = this._dimSummary.dataDimIndicesOnCoord, i = 0, n = e.length; i < n; i++)
        if (isNaN(this._store.get(e[i], t)))
          return !1;
      return !0;
    }, r.prototype.indexOfName = function(t) {
      for (var e = 0, i = this._store.count(); e < i; e++)
        if (this.getName(e) === t)
          return e;
      return -1;
    }, r.prototype.getRawIndex = function(t) {
      return this._store.getRawIndex(t);
    }, r.prototype.indexOfRawIndex = function(t) {
      return this._store.indexOfRawIndex(t);
    }, r.prototype.rawIndexOf = function(t, e) {
      var i = t && this._invertedIndicesMap[t], n = i && i[e];
      return n == null || isNaN(n) ? mg : n;
    }, r.prototype.indicesOfNearest = function(t, e, i) {
      return this._store.indicesOfNearest(this._getStoreDimIndex(t), e, i);
    }, r.prototype.each = function(t, e, i) {
      X(t) && (i = e, e = t, t = []);
      var n = i || this, a = Cr(ia(t), this._getStoreDimIndex, this);
      this._store.each(a, n ? W(e, n) : e);
    }, r.prototype.filterSelf = function(t, e, i) {
      X(t) && (i = e, e = t, t = []);
      var n = i || this, a = Cr(ia(t), this._getStoreDimIndex, this);
      return this._store = this._store.filter(a, n ? W(e, n) : e), this;
    }, r.prototype.selectRange = function(t) {
      var e = this, i = {}, n = gt(t);
      return D(n, function(a) {
        var o = e._getStoreDimIndex(a);
        i[o] = t[a];
      }), this._store = this._store.selectRange(i), this;
    }, r.prototype.mapArray = function(t, e, i) {
      X(t) && (i = e, e = t, t = []), i = i || this;
      var n = [];
      return this.each(t, function() {
        n.push(e && e.apply(this, arguments));
      }, i), n;
    }, r.prototype.map = function(t, e, i, n) {
      var a = i || n || this, o = Cr(ia(t), this._getStoreDimIndex, this), s = na(this);
      return s._store = this._store.map(o, a ? W(e, a) : e), s;
    }, r.prototype.modify = function(t, e, i, n) {
      var a = i || n || this, o = Cr(ia(t), this._getStoreDimIndex, this);
      this._store.modify(o, a ? W(e, a) : e);
    }, r.prototype.downSample = function(t, e, i, n) {
      var a = na(this);
      return a._store = this._store.downSample(this._getStoreDimIndex(t), e, i, n), a;
    }, r.prototype.minmaxDownSample = function(t, e) {
      var i = na(this);
      return i._store = this._store.minmaxDownSample(this._getStoreDimIndex(t), e), i;
    }, r.prototype.lttbDownSample = function(t, e) {
      var i = na(this);
      return i._store = this._store.lttbDownSample(this._getStoreDimIndex(t), e), i;
    }, r.prototype.getRawDataItem = function(t) {
      return this._store.getRawDataItem(t);
    }, r.prototype.getItemModel = function(t) {
      var e = this.hostModel, i = this.getRawDataItem(t);
      return new Mt(i, e, e && e.ecModel);
    }, r.prototype.diff = function(t) {
      var e = this;
      return new aL(t ? t.getStore().getIndices() : [], this.getStore().getIndices(), function(i) {
        return Uo(t, i);
      }, function(i) {
        return Uo(e, i);
      });
    }, r.prototype.getVisual = function(t) {
      var e = this._visual;
      return e && e[t];
    }, r.prototype.setVisual = function(t, e) {
      this._visual = this._visual || {}, ea(t) ? B(this._visual, t) : this._visual[t] = e;
    }, r.prototype.getItemVisual = function(t, e) {
      var i = this._itemVisuals[t], n = i && i[e];
      return n ?? this.getVisual(e);
    }, r.prototype.hasItemVisual = function() {
      return this._itemVisuals.length > 0;
    }, r.prototype.ensureUniqueItemVisual = function(t, e) {
      var i = this._itemVisuals, n = i[t];
      n || (n = i[t] = {});
      var a = n[e];
      return a == null && (a = this.getVisual(e), z(a) ? a = a.slice() : ea(a) && (a = B({}, a)), n[e] = a), a;
    }, r.prototype.setItemVisual = function(t, e, i) {
      var n = this._itemVisuals[t] || {};
      this._itemVisuals[t] = n, ea(e) ? B(n, e) : n[e] = i;
    }, r.prototype.clearAllVisual = function() {
      this._visual = {}, this._itemVisuals = [];
    }, r.prototype.setLayout = function(t, e) {
      ea(t) ? B(this._layout, t) : this._layout[t] = e;
    }, r.prototype.getLayout = function(t) {
      return this._layout[t];
    }, r.prototype.getItemLayout = function(t) {
      return this._itemLayouts[t];
    }, r.prototype.setItemLayout = function(t, e, i) {
      this._itemLayouts[t] = i ? B(this._itemLayouts[t] || {}, e) : e;
    }, r.prototype.clearItemLayouts = function() {
      this._itemLayouts.length = 0;
    }, r.prototype.setItemGraphicEl = function(t, e) {
      var i = this.hostModel && this.hostModel.seriesIndex;
      BM(i, this.dataType, t, e), this._graphicEls[t] = e;
    }, r.prototype.getItemGraphicEl = function(t) {
      return this._graphicEls[t];
    }, r.prototype.eachItemGraphicEl = function(t, e) {
      D(this._graphicEls, function(i, n) {
        i && t && t.call(e, i, n);
      });
    }, r.prototype.cloneShallow = function(t) {
      return t || (t = new r(this._schema ? this._schema : Cr(this.dimensions, this._getDimInfo, this), this.hostModel)), th(t, this), t._store = this._store, t;
    }, r.prototype.wrapMethod = function(t, e) {
      var i = this[t];
      X(i) && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(t), this[t] = function() {
        var n = i.apply(this, arguments);
        return e.apply(this, [n].concat(fc(arguments)));
      });
    }, r.internalField = function() {
      yg = function(t) {
        var e = t._invertedIndicesMap;
        D(e, function(i, n) {
          var a = t._dimInfos[n], o = a.ordinalMeta, s = t._store;
          if (o) {
            i = e[n] = new cL(o.categories.length);
            for (var l = 0; l < i.length; l++)
              i[l] = mg;
            for (var l = 0; l < s.count(); l++)
              i[s.get(a.storeDimIndex, l)] = l;
          }
        });
      }, ra = function(t, e, i) {
        return Ne(t._getCategory(e, i), null);
      }, Uo = function(t, e) {
        var i = t._idList[e];
        return i == null && t._idDimIdx != null && (i = ra(t, t._idDimIdx, e)), i == null && (i = vL + e), i;
      }, ia = function(t) {
        return z(t) || (t = t != null ? [t] : []), t;
      }, na = function(t) {
        var e = new r(t._schema ? t._schema : Cr(t.dimensions, t._getDimInfo, t), t.hostModel);
        return th(e, t), e;
      }, th = function(t, e) {
        D(dL.concat(e.__wrappedMethods || []), function(i) {
          e.hasOwnProperty(i) && (t[i] = e[i]);
        }), t.__wrappedMethods = e.__wrappedMethods, D(pL, function(i) {
          t[i] = Z(e[i]);
        }), t._calculationInfo = B({}, e._calculationInfo);
      }, eh = function(t, e) {
        var i = t._nameList, n = t._idList, a = t._nameDimIdx, o = t._idDimIdx, s = i[e], l = n[e];
        if (s == null && a != null && (i[e] = s = ra(t, a, e)), l == null && o != null && (n[e] = l = ra(t, o, e)), l == null && s != null) {
          var u = t._nameRepeatCount, h = u[s] = (u[s] || 0) + 1;
          l = s, h > 1 && (l += "__ec__" + h), n[e] = l;
        }
      };
    }(), r;
  }()
);
function gL(r, t) {
  Uc(r) || (r = p_(r)), t = t || {};
  var e = t.coordDimensions || [], i = t.dimensionsDefine || r.dimensionsDefine || [], n = Q(), a = [], o = yL(r, e, i, t.dimensionsCount), s = t.canOmitUnusedDimensions && v1(o), l = i === r.dimensionsDefine, u = l ? c1(r) : f1(i), h = t.encodeDefine;
  !h && t.encodeDefaulter && (h = t.encodeDefaulter(r, o));
  for (var f = Q(h), v = new w_(o), c = 0; c < v.length; c++)
    v[c] = -1;
  function d(A) {
    var L = v[A];
    if (L < 0) {
      var M = i[A], C = U(M) ? M : {
        name: M
      }, I = new Ss(), P = C.name;
      P != null && u.get(P) != null && (I.name = I.displayName = P), C.type != null && (I.type = C.type), C.displayName != null && (I.displayName = C.displayName);
      var R = a.length;
      return v[A] = R, I.storeDimIndex = A, a.push(I), I;
    }
    return a[L];
  }
  if (!s)
    for (var c = 0; c < o; c++)
      d(c);
  f.each(function(A, L) {
    var M = Ot(A).slice();
    if (M.length === 1 && !H(M[0]) && M[0] < 0) {
      f.set(L, !1);
      return;
    }
    var C = f.set(L, []);
    D(M, function(I, P) {
      var R = H(I) ? u.get(I) : I;
      R != null && R < o && (C[P] = R, g(d(R), L, P));
    });
  });
  var p = 0;
  D(e, function(A) {
    var L, M, C, I;
    if (H(A))
      L = A, I = {};
    else {
      I = A, L = I.name;
      var P = I.ordinalMeta;
      I.ordinalMeta = null, I = B({}, I), I.ordinalMeta = P, M = I.dimsDef, C = I.otherDims, I.name = I.coordDim = I.coordDimIndex = I.dimsDef = I.otherDims = null;
    }
    var R = f.get(L);
    if (R !== !1) {
      if (R = Ot(R), !R.length)
        for (var k = 0; k < (M && M.length || 1); k++) {
          for (; p < o && d(p).coordDim != null; )
            p++;
          p < o && R.push(p++);
        }
      D(R, function(F, N) {
        var E = d(F);
        if (l && I.type != null && (E.type = I.type), g(ut(E, I), L, N), E.name == null && M) {
          var Y = M[N];
          !U(Y) && (Y = {
            name: Y
          }), E.name = E.displayName = Y.name, E.defaultTooltip = Y.defaultTooltip;
        }
        C && ut(E.otherDims, C);
      });
    }
  });
  function g(A, L, M) {
    s_.get(L) != null ? A.otherDims[L] = M : (A.coordDim = L, A.coordDimIndex = M, n.set(L, !0));
  }
  var m = t.generateCoord, y = t.generateCoordCount, _ = y != null;
  y = m ? y || 1 : 0;
  var b = m || "value";
  function x(A) {
    A.name == null && (A.name = A.coordDim);
  }
  if (s)
    D(a, function(A) {
      x(A);
    }), a.sort(function(A, L) {
      return A.storeDimIndex - L.storeDimIndex;
    });
  else
    for (var S = 0; S < o; S++) {
      var w = d(S), T = w.coordDim;
      T == null && (w.coordDim = _L(b, n, _), w.coordDimIndex = 0, (!m || y <= 0) && (w.isExtraCoord = !0), y--), x(w), w.type == null && (f_(r, S) === ae.Must || w.isExtraCoord && (w.otherDims.itemName != null || w.otherDims.seriesName != null)) && (w.type = "ordinal");
    }
  return mL(a), new u1({
    source: r,
    dimensions: a,
    fullDimensionCount: o,
    dimensionOmitted: s
  });
}
function mL(r) {
  for (var t = Q(), e = 0; e < r.length; e++) {
    var i = r[e], n = i.name, a = t.get(n) || 0;
    a > 0 && (i.name = n + (a - 1)), a++, t.set(n, a);
  }
}
function yL(r, t, e, i) {
  var n = Math.max(r.dimensionsDetectedCount || 1, t.length, e.length, i || 0);
  return D(t, function(a) {
    var o;
    U(a) && (o = a.dimsDef) && (n = Math.max(n, o.length));
  }), n;
}
function _L(r, t, e) {
  if (e || t.hasKey(r)) {
    for (var i = 0; t.hasKey(r + i); )
      i++;
    r += i;
  }
  return t.set(r, !0), r;
}
var bL = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      this.coordSysDims = [], this.axisMap = Q(), this.categoryAxisMap = Q(), this.coordSysName = t;
    }
    return r;
  }()
);
function SL(r) {
  var t = r.get("coordinateSystem"), e = new bL(t), i = xL[t];
  if (i)
    return i(r, e, e.axisMap, e.categoryAxisMap), e;
}
var xL = {
  cartesian2d: function(r, t, e, i) {
    var n = r.getReferringComponents("xAxis", te).models[0], a = r.getReferringComponents("yAxis", te).models[0];
    t.coordSysDims = ["x", "y"], e.set("x", n), e.set("y", a), Ji(n) && (i.set("x", n), t.firstCategoryDimIndex = 0), Ji(a) && (i.set("y", a), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = 1));
  },
  singleAxis: function(r, t, e, i) {
    var n = r.getReferringComponents("singleAxis", te).models[0];
    t.coordSysDims = ["single"], e.set("single", n), Ji(n) && (i.set("single", n), t.firstCategoryDimIndex = 0);
  },
  polar: function(r, t, e, i) {
    var n = r.getReferringComponents("polar", te).models[0], a = n.findAxisModel("radiusAxis"), o = n.findAxisModel("angleAxis");
    t.coordSysDims = ["radius", "angle"], e.set("radius", a), e.set("angle", o), Ji(a) && (i.set("radius", a), t.firstCategoryDimIndex = 0), Ji(o) && (i.set("angle", o), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = 1));
  },
  geo: function(r, t, e, i) {
    t.coordSysDims = ["lng", "lat"];
  },
  parallel: function(r, t, e, i) {
    var n = r.ecModel, a = n.getComponent("parallel", r.get("parallelIndex")), o = t.coordSysDims = a.dimensions.slice();
    D(a.parallelAxisIndex, function(s, l) {
      var u = n.getComponent("parallelAxis", s), h = o[l];
      e.set(h, u), Ji(u) && (i.set(h, u), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = l));
    });
  }
};
function Ji(r) {
  return r.get("type") === "category";
}
function wL(r, t, e) {
  e = e || {};
  var i = e.byIndex, n = e.stackedCoordDimension, a, o, s;
  ML(t) ? a = t : (o = t.schema, a = o.dimensions, s = t.store);
  var l = !!(r && r.get("stack")), u, h, f, v;
  if (D(a, function(y, _) {
    H(y) && (a[_] = y = {
      name: y
    }), l && !y.isExtraCoord && (!i && !u && y.ordinalMeta && (u = y), !h && y.type !== "ordinal" && y.type !== "time" && (!n || n === y.coordDim) && (h = y));
  }), h && !i && !u && (i = !0), h) {
    f = "__\0ecstackresult_" + r.id, v = "__\0ecstackedover_" + r.id, u && (u.createInvertedIndices = !0);
    var c = h.coordDim, d = h.type, p = 0;
    D(a, function(y) {
      y.coordDim === c && p++;
    });
    var g = {
      name: f,
      coordDim: c,
      coordDimIndex: p,
      type: d,
      isExtraCoord: !0,
      isCalculationCoord: !0,
      storeDimIndex: a.length
    }, m = {
      name: v,
      // This dimension contains stack base (generally, 0), so do not set it as
      // `stackedDimCoordDim` to avoid extent calculation, consider log scale.
      coordDim: v,
      coordDimIndex: p + 1,
      type: d,
      isExtraCoord: !0,
      isCalculationCoord: !0,
      storeDimIndex: a.length + 1
    };
    o ? (s && (g.storeDimIndex = s.ensureCalculationDimension(v, d), m.storeDimIndex = s.ensureCalculationDimension(f, d)), o.appendCalculationDimension(g), o.appendCalculationDimension(m)) : (a.push(g), a.push(m));
  }
  return {
    stackedDimension: h && h.name,
    stackedByDimension: u && u.name,
    isStackedByIndex: i,
    stackedOverDimension: v,
    stackResultDimension: f
  };
}
function ML(r) {
  return !h1(r.schema);
}
function Ni(r, t) {
  return !!t && t === r.getCalculationInfo("stackedDimension");
}
function d1(r, t) {
  return Ni(r, t) ? r.getCalculationInfo("stackResultDimension") : t;
}
function TL(r, t) {
  var e = r.get("coordinateSystem"), i = Wc.get(e), n;
  return t && t.coordSysDims && (n = $(t.coordSysDims, function(a) {
    var o = {
      name: a
    }, s = t.axisMap.get(a);
    if (s) {
      var l = s.get("type");
      o.type = lL(l);
    }
    return o;
  })), n || (n = i && (i.getDimensionsInfo ? i.getDimensionsInfo() : i.dimensions.slice()) || ["x", "y"]), n;
}
function CL(r, t, e) {
  var i, n;
  return e && D(r, function(a, o) {
    var s = a.coordDim, l = e.categoryAxisMap.get(s);
    l && (i == null && (i = o), a.ordinalMeta = l.getOrdinalMeta(), t && (a.createInvertedIndices = !0)), a.otherDims.itemName != null && (n = !0);
  }), !n && i != null && (r[i].otherDims.itemName = 0), i;
}
function iv(r, t, e) {
  e = e || {};
  var i = t.getSourceManager(), n, a = !1;
  n = i.getSource(), a = n.sourceFormat === Ae;
  var o = SL(t), s = TL(t, o), l = e.useEncodeDefaulter, u = X(l) ? l : l ? pt(wC, s, t) : null, h = {
    coordDimensions: s,
    generateCoord: e.generateCoord,
    encodeDefine: t.getEncode(),
    encodeDefaulter: u,
    canOmitUnusedDimensions: !a
  }, f = gL(n, h), v = CL(f.dimensions, e.createInvertedIndices, o), c = a ? null : i.getSharedDataStore(f), d = wL(t, {
    schema: f,
    store: c
  }), p = new ka(f, t);
  p.setCalculationInfo(d);
  var g = v != null && AL(n) ? function(m, y, _, b) {
    return b === v ? _ : this.defaultDimValueGetter(m, y, _, b);
  } : null;
  return p.hasItemOption = !1, p.initData(
    // Try to reuse the data store in sourceManager if using dataset.
    a ? n : c,
    null,
    g
  ), p;
}
function AL(r) {
  if (r.sourceFormat === Ae) {
    var t = DL(r.data || []);
    return !z(no(t));
  }
}
function DL(r) {
  for (var t = 0; t < r.length && r[t] == null; )
    t++;
  return r[t];
}
var ir = (
  /** @class */
  function() {
    function r(t) {
      this._setting = t || {}, this._extent = [1 / 0, -1 / 0];
    }
    return r.prototype.getSetting = function(t) {
      return this._setting[t];
    }, r.prototype.unionExtent = function(t) {
      var e = this._extent;
      t[0] < e[0] && (e[0] = t[0]), t[1] > e[1] && (e[1] = t[1]);
    }, r.prototype.unionExtentFromData = function(t, e) {
      this.unionExtent(t.getApproximateExtent(e));
    }, r.prototype.getExtent = function() {
      return this._extent.slice();
    }, r.prototype.setExtent = function(t, e) {
      var i = this._extent;
      isNaN(t) || (i[0] = t), isNaN(e) || (i[1] = e);
    }, r.prototype.isInExtentRange = function(t) {
      return this._extent[0] <= t && this._extent[1] >= t;
    }, r.prototype.isBlank = function() {
      return this._isBlank;
    }, r.prototype.setBlank = function(t) {
      this._isBlank = t;
    }, r;
  }()
);
vl(ir);
var LL = 0, If = (
  /** @class */
  function() {
    function r(t) {
      this.categories = t.categories || [], this._needCollect = t.needCollect, this._deduplication = t.deduplication, this.uid = ++LL;
    }
    return r.createByAxisModel = function(t) {
      var e = t.option, i = e.data, n = i && $(i, IL);
      return new r({
        categories: n,
        needCollect: !n,
        // deduplication is default in axis.
        deduplication: e.dedplication !== !1
      });
    }, r.prototype.getOrdinal = function(t) {
      return this._getOrCreateMap().get(t);
    }, r.prototype.parseAndCollect = function(t) {
      var e, i = this._needCollect;
      if (!H(t) && !i)
        return t;
      if (i && !this._deduplication)
        return e = this.categories.length, this.categories[e] = t, e;
      var n = this._getOrCreateMap();
      return e = n.get(t), e == null && (i ? (e = this.categories.length, this.categories[e] = t, n.set(t, e)) : e = NaN), e;
    }, r.prototype._getOrCreateMap = function() {
      return this._map || (this._map = Q(this.categories));
    }, r;
  }()
);
function IL(r) {
  return U(r) && r.value != null ? r.value : r + "";
}
function Pf(r) {
  return r.type === "interval" || r.type === "log";
}
function PL(r, t, e, i) {
  var n = {}, a = r[1] - r[0], o = n.interval = o0(a / t);
  e != null && o < e && (o = n.interval = e), i != null && o > i && (o = n.interval = i);
  var s = n.intervalPrecision = p1(o), l = n.niceTickExtent = [Ct(Math.ceil(r[0] / o) * o, s), Ct(Math.floor(r[1] / o) * o, s)];
  return RL(l, r), n;
}
function rh(r) {
  var t = Math.pow(10, _c(r)), e = r / t;
  return e ? e === 2 ? e = 3 : e === 3 ? e = 5 : e *= 2 : e = 1, Ct(e * t);
}
function p1(r) {
  return Qe(r) + 2;
}
function _g(r, t, e) {
  r[t] = Math.max(Math.min(r[t], e[1]), e[0]);
}
function RL(r, t) {
  !isFinite(r[0]) && (r[0] = t[0]), !isFinite(r[1]) && (r[1] = t[1]), _g(r, 0, t), _g(r, 1, t), r[0] > r[1] && (r[0] = r[1]);
}
function Nl(r, t) {
  return r >= t[0] && r <= t[1];
}
function Bl(r, t) {
  return t[1] === t[0] ? 0.5 : (r - t[0]) / (t[1] - t[0]);
}
function zl(r, t) {
  return r * (t[1] - t[0]) + t[0];
}
var nv = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      i.type = "ordinal";
      var n = i.getSetting("ordinalMeta");
      return n || (n = new If({})), z(n) && (n = new If({
        categories: $(n, function(a) {
          return U(a) ? a.value : a;
        })
      })), i._ordinalMeta = n, i._extent = i.getSetting("extent") || [0, n.categories.length - 1], i;
    }
    return t.prototype.parse = function(e) {
      return e == null ? NaN : H(e) ? this._ordinalMeta.getOrdinal(e) : Math.round(e);
    }, t.prototype.contain = function(e) {
      return e = this.parse(e), Nl(e, this._extent) && this._ordinalMeta.categories[e] != null;
    }, t.prototype.normalize = function(e) {
      return e = this._getTickNumber(this.parse(e)), Bl(e, this._extent);
    }, t.prototype.scale = function(e) {
      return e = Math.round(zl(e, this._extent)), this.getRawOrdinalNumber(e);
    }, t.prototype.getTicks = function() {
      for (var e = [], i = this._extent, n = i[0]; n <= i[1]; )
        e.push({
          value: n
        }), n++;
      return e;
    }, t.prototype.getMinorTicks = function(e) {
    }, t.prototype.setSortInfo = function(e) {
      if (e == null) {
        this._ordinalNumbersByTick = this._ticksByOrdinalNumber = null;
        return;
      }
      for (var i = e.ordinalNumbers, n = this._ordinalNumbersByTick = [], a = this._ticksByOrdinalNumber = [], o = 0, s = this._ordinalMeta.categories.length, l = Math.min(s, i.length); o < l; ++o) {
        var u = i[o];
        n[o] = u, a[u] = o;
      }
      for (var h = 0; o < s; ++o) {
        for (; a[h] != null; )
          h++;
        n.push(h), a[h] = o;
      }
    }, t.prototype._getTickNumber = function(e) {
      var i = this._ticksByOrdinalNumber;
      return i && e >= 0 && e < i.length ? i[e] : e;
    }, t.prototype.getRawOrdinalNumber = function(e) {
      var i = this._ordinalNumbersByTick;
      return i && e >= 0 && e < i.length ? i[e] : e;
    }, t.prototype.getLabel = function(e) {
      if (!this.isBlank()) {
        var i = this.getRawOrdinalNumber(e.value), n = this._ordinalMeta.categories[i];
        return n == null ? "" : n + "";
      }
    }, t.prototype.count = function() {
      return this._extent[1] - this._extent[0] + 1;
    }, t.prototype.unionExtentFromData = function(e, i) {
      this.unionExtent(e.getApproximateExtent(i));
    }, t.prototype.isInExtentRange = function(e) {
      return e = this._getTickNumber(e), this._extent[0] <= e && this._extent[1] >= e;
    }, t.prototype.getOrdinalMeta = function() {
      return this._ordinalMeta;
    }, t.prototype.calcNiceTicks = function() {
    }, t.prototype.calcNiceExtent = function() {
    }, t.type = "ordinal", t;
  }(ir)
);
ir.registerClass(nv);
var hi = Ct, zn = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "interval", e._interval = 0, e._intervalPrecision = 2, e;
    }
    return t.prototype.parse = function(e) {
      return e;
    }, t.prototype.contain = function(e) {
      return Nl(e, this._extent);
    }, t.prototype.normalize = function(e) {
      return Bl(e, this._extent);
    }, t.prototype.scale = function(e) {
      return zl(e, this._extent);
    }, t.prototype.setExtent = function(e, i) {
      var n = this._extent;
      isNaN(e) || (n[0] = parseFloat(e)), isNaN(i) || (n[1] = parseFloat(i));
    }, t.prototype.unionExtent = function(e) {
      var i = this._extent;
      e[0] < i[0] && (i[0] = e[0]), e[1] > i[1] && (i[1] = e[1]), this.setExtent(i[0], i[1]);
    }, t.prototype.getInterval = function() {
      return this._interval;
    }, t.prototype.setInterval = function(e) {
      this._interval = e, this._niceExtent = this._extent.slice(), this._intervalPrecision = p1(e);
    }, t.prototype.getTicks = function(e) {
      var i = this._interval, n = this._extent, a = this._niceExtent, o = this._intervalPrecision, s = [];
      if (!i)
        return s;
      var l = 1e4;
      n[0] < a[0] && (e ? s.push({
        value: hi(a[0] - i, o)
      }) : s.push({
        value: n[0]
      }));
      for (var u = a[0]; u <= a[1] && (s.push({
        value: u
      }), u = hi(u + i, o), u !== s[s.length - 1].value); )
        if (s.length > l)
          return [];
      var h = s.length ? s[s.length - 1].value : a[1];
      return n[1] > h && (e ? s.push({
        value: hi(h + i, o)
      }) : s.push({
        value: n[1]
      })), s;
    }, t.prototype.getMinorTicks = function(e) {
      for (var i = this.getTicks(!0), n = [], a = this.getExtent(), o = 1; o < i.length; o++) {
        for (var s = i[o], l = i[o - 1], u = 0, h = [], f = s.value - l.value, v = f / e; u < e - 1; ) {
          var c = hi(l.value + (u + 1) * v);
          c > a[0] && c < a[1] && h.push(c), u++;
        }
        n.push(h);
      }
      return n;
    }, t.prototype.getLabel = function(e, i) {
      if (e == null)
        return "";
      var n = i && i.precision;
      n == null ? n = Qe(e.value) || 0 : n === "auto" && (n = this._intervalPrecision);
      var a = hi(e.value, n, !0);
      return i_(a);
    }, t.prototype.calcNiceTicks = function(e, i, n) {
      e = e || 5;
      var a = this._extent, o = a[1] - a[0];
      if (isFinite(o)) {
        o < 0 && (o = -o, a.reverse());
        var s = PL(a, e, i, n);
        this._intervalPrecision = s.intervalPrecision, this._interval = s.interval, this._niceExtent = s.niceTickExtent;
      }
    }, t.prototype.calcNiceExtent = function(e) {
      var i = this._extent;
      if (i[0] === i[1])
        if (i[0] !== 0) {
          var n = Math.abs(i[0]);
          e.fixMax || (i[1] += n / 2), i[0] -= n / 2;
        } else
          i[1] = 1;
      var a = i[1] - i[0];
      isFinite(a) || (i[0] = 0, i[1] = 1), this.calcNiceTicks(e.splitNumber, e.minInterval, e.maxInterval);
      var o = this._interval;
      e.fixMin || (i[0] = hi(Math.floor(i[0] / o) * o)), e.fixMax || (i[1] = hi(Math.ceil(i[1] / o) * o));
    }, t.prototype.setNiceExtent = function(e, i) {
      this._niceExtent = [e, i];
    }, t.type = "interval", t;
  }(ir)
);
ir.registerClass(zn);
var g1 = typeof Float32Array < "u", kL = g1 ? Float32Array : Array;
function ur(r) {
  return z(r) ? g1 ? new Float32Array(r) : r : new kL(r);
}
var EL = "__ec_stack_";
function m1(r) {
  return r.get("stack") || EL + r.seriesIndex;
}
function av(r) {
  return r.dim + r.index;
}
function y1(r, t) {
  var e = [];
  return t.eachSeriesByType(r, function(i) {
    b1(i) && e.push(i);
  }), e;
}
function OL(r) {
  var t = {};
  D(r, function(l) {
    var u = l.coordinateSystem, h = u.getBaseAxis();
    if (!(h.type !== "time" && h.type !== "value"))
      for (var f = l.getData(), v = h.dim + "_" + h.index, c = f.getDimensionIndex(f.mapDimension(h.dim)), d = f.getStore(), p = 0, g = d.count(); p < g; ++p) {
        var m = d.get(c, p);
        t[v] ? t[v].push(m) : t[v] = [m];
      }
  });
  var e = {};
  for (var i in t)
    if (t.hasOwnProperty(i)) {
      var n = t[i];
      if (n) {
        n.sort(function(l, u) {
          return l - u;
        });
        for (var a = null, o = 1; o < n.length; ++o) {
          var s = n[o] - n[o - 1];
          s > 0 && (a = a === null ? s : Math.min(a, s));
        }
        e[i] = a;
      }
    }
  return e;
}
function _1(r) {
  var t = OL(r), e = [];
  return D(r, function(i) {
    var n = i.coordinateSystem, a = n.getBaseAxis(), o = a.getExtent(), s;
    if (a.type === "category")
      s = a.getBandWidth();
    else if (a.type === "value" || a.type === "time") {
      var l = a.dim + "_" + a.index, u = t[l], h = Math.abs(o[1] - o[0]), f = a.scale.getExtent(), v = Math.abs(f[1] - f[0]);
      s = u ? h / v * u : h;
    } else {
      var c = i.getData();
      s = Math.abs(o[1] - o[0]) / c.count();
    }
    var d = xt(i.get("barWidth"), s), p = xt(i.get("barMaxWidth"), s), g = xt(
      // barMinWidth by default is 0.5 / 1 in cartesian. Because in value axis,
      // the auto-calculated bar width might be less than 0.5 / 1.
      i.get("barMinWidth") || (S1(i) ? 0.5 : 1),
      s
    ), m = i.get("barGap"), y = i.get("barCategoryGap");
    e.push({
      bandWidth: s,
      barWidth: d,
      barMaxWidth: p,
      barMinWidth: g,
      barGap: m,
      barCategoryGap: y,
      axisKey: av(a),
      stackId: m1(i)
    });
  }), NL(e);
}
function NL(r) {
  var t = {};
  D(r, function(i, n) {
    var a = i.axisKey, o = i.bandWidth, s = t[a] || {
      bandWidth: o,
      remainedWidth: o,
      autoWidthCount: 0,
      categoryGap: null,
      gap: "20%",
      stacks: {}
    }, l = s.stacks;
    t[a] = s;
    var u = i.stackId;
    l[u] || s.autoWidthCount++, l[u] = l[u] || {
      width: 0,
      maxWidth: 0
    };
    var h = i.barWidth;
    h && !l[u].width && (l[u].width = h, h = Math.min(s.remainedWidth, h), s.remainedWidth -= h);
    var f = i.barMaxWidth;
    f && (l[u].maxWidth = f);
    var v = i.barMinWidth;
    v && (l[u].minWidth = v);
    var c = i.barGap;
    c != null && (s.gap = c);
    var d = i.barCategoryGap;
    d != null && (s.categoryGap = d);
  });
  var e = {};
  return D(t, function(i, n) {
    e[n] = {};
    var a = i.stacks, o = i.bandWidth, s = i.categoryGap;
    if (s == null) {
      var l = gt(a).length;
      s = Math.max(35 - l * 4, 15) + "%";
    }
    var u = xt(s, o), h = xt(i.gap, 1), f = i.remainedWidth, v = i.autoWidthCount, c = (f - u) / (v + (v - 1) * h);
    c = Math.max(c, 0), D(a, function(m) {
      var y = m.maxWidth, _ = m.minWidth;
      if (m.width) {
        var b = m.width;
        y && (b = Math.min(b, y)), _ && (b = Math.max(b, _)), m.width = b, f -= b + h * b, v--;
      } else {
        var b = c;
        y && y < b && (b = Math.min(y, f)), _ && _ > b && (b = _), b !== c && (m.width = b, f -= b + h * b, v--);
      }
    }), c = (f - u) / (v + (v - 1) * h), c = Math.max(c, 0);
    var d = 0, p;
    D(a, function(m, y) {
      m.width || (m.width = c), p = m, d += m.width * (1 + h);
    }), p && (d -= p.width * h);
    var g = -d / 2;
    D(a, function(m, y) {
      e[n][y] = e[n][y] || {
        bandWidth: o,
        offset: g,
        width: m.width
      }, g += m.width * (1 + h);
    });
  }), e;
}
function BL(r, t, e) {
  if (r && t) {
    var i = r[av(t)];
    return i;
  }
}
function zL(r, t) {
  var e = y1(r, t), i = _1(e);
  D(e, function(n) {
    var a = n.getData(), o = n.coordinateSystem, s = o.getBaseAxis(), l = m1(n), u = i[av(s)][l], h = u.offset, f = u.width;
    a.setLayout({
      bandWidth: u.bandWidth,
      offset: h,
      size: f
    });
  });
}
function FL(r) {
  return {
    seriesType: r,
    plan: qc(),
    reset: function(t) {
      if (b1(t)) {
        var e = t.getData(), i = t.coordinateSystem, n = i.getBaseAxis(), a = i.getOtherAxis(n), o = e.getDimensionIndex(e.mapDimension(a.dim)), s = e.getDimensionIndex(e.mapDimension(n.dim)), l = t.get("showBackground", !0), u = e.mapDimension(a.dim), h = e.getCalculationInfo("stackResultDimension"), f = Ni(e, u) && !!e.getCalculationInfo("stackedOnSeries"), v = a.isHorizontal(), c = VL(n, a), d = S1(t), p = t.get("barMinHeight") || 0, g = h && e.getDimensionIndex(h), m = e.getLayout("size"), y = e.getLayout("offset");
        return {
          progress: function(_, b) {
            for (var x = _.count, S = d && ur(x * 3), w = d && l && ur(x * 3), T = d && ur(x), A = i.master.getRect(), L = v ? A.width : A.height, M, C = b.getStore(), I = 0; (M = _.next()) != null; ) {
              var P = C.get(f ? g : o, M), R = C.get(s, M), k = c, F = void 0;
              f && (F = +P - C.get(o, M));
              var N = void 0, E = void 0, Y = void 0, V = void 0;
              if (v) {
                var J = i.dataToPoint([P, R]);
                if (f) {
                  var st = i.dataToPoint([F, R]);
                  k = st[0];
                }
                N = k, E = J[1] + y, Y = J[0] - k, V = m, Math.abs(Y) < p && (Y = (Y < 0 ? -1 : 1) * p);
              } else {
                var J = i.dataToPoint([R, P]);
                if (f) {
                  var st = i.dataToPoint([R, F]);
                  k = st[1];
                }
                N = J[0] + y, E = k, Y = m, V = J[1] - k, Math.abs(V) < p && (V = (V <= 0 ? -1 : 1) * p);
              }
              d ? (S[I] = N, S[I + 1] = E, S[I + 2] = v ? Y : V, w && (w[I] = v ? A.x : N, w[I + 1] = v ? E : A.y, w[I + 2] = L), T[M] = M) : b.setItemLayout(M, {
                x: N,
                y: E,
                width: Y,
                height: V
              }), I += 3;
            }
            d && b.setLayout({
              largePoints: S,
              largeDataIndices: T,
              largeBackgroundPoints: w,
              valueAxisHorizontal: v
            });
          }
        };
      }
    }
  };
}
function b1(r) {
  return r.coordinateSystem && r.coordinateSystem.type === "cartesian2d";
}
function S1(r) {
  return r.pipelineContext && r.pipelineContext.large;
}
function VL(r, t) {
  var e = t.model.get("startValue");
  return e || (e = 0), t.toGlobalCoord(t.dataToCoord(t.type === "log" ? e > 0 ? e : 1 : e));
}
var HL = function(r, t, e, i) {
  for (; e < i; ) {
    var n = e + i >>> 1;
    r[n][1] < t ? e = n + 1 : i = n;
  }
  return e;
}, x1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "time", i;
    }
    return t.prototype.getLabel = function(e) {
      var i = this.getSetting("useUTC");
      return Tl(e.value, fp[cC(Sn(this._minLevelUnit))] || fp.second, i, this.getSetting("locale"));
    }, t.prototype.getFormattedLabel = function(e, i, n) {
      var a = this.getSetting("useUTC"), o = this.getSetting("locale");
      return vC(e, i, n, o, a);
    }, t.prototype.getTicks = function() {
      var e = this._interval, i = this._extent, n = [];
      if (!e)
        return n;
      n.push({
        value: i[0],
        level: 0
      });
      var a = this.getSetting("useUTC"), o = ZL(this._minLevelUnit, this._approxInterval, a, i);
      return n = n.concat(o), n.push({
        value: i[1],
        level: 0
      }), n;
    }, t.prototype.calcNiceExtent = function(e) {
      var i = this._extent;
      if (i[0] === i[1] && (i[0] -= xe, i[1] += xe), i[1] === -1 / 0 && i[0] === 1 / 0) {
        var n = /* @__PURE__ */ new Date();
        i[1] = +new Date(n.getFullYear(), n.getMonth(), n.getDate()), i[0] = i[1] - xe;
      }
      this.calcNiceTicks(e.splitNumber, e.minInterval, e.maxInterval);
    }, t.prototype.calcNiceTicks = function(e, i, n) {
      e = e || 10;
      var a = this._extent, o = a[1] - a[0];
      this._approxInterval = o / e, i != null && this._approxInterval < i && (this._approxInterval = i), n != null && this._approxInterval > n && (this._approxInterval = n);
      var s = Yo.length, l = Math.min(HL(Yo, this._approxInterval, 0, s), s - 1);
      this._interval = Yo[l][1], this._minLevelUnit = Yo[Math.max(l - 1, 0)][0];
    }, t.prototype.parse = function(e) {
      return mt(e) ? e : +pr(e);
    }, t.prototype.contain = function(e) {
      return Nl(this.parse(e), this._extent);
    }, t.prototype.normalize = function(e) {
      return Bl(this.parse(e), this._extent);
    }, t.prototype.scale = function(e) {
      return zl(e, this._extent);
    }, t.type = "time", t;
  }(zn)
), Yo = [
  // Format                           interval
  ["second", zc],
  ["minute", Fc],
  ["hour", La],
  ["quarter-day", La * 6],
  ["half-day", La * 12],
  ["day", xe * 1.2],
  ["half-week", xe * 3.5],
  ["week", xe * 7],
  ["month", xe * 31],
  ["quarter", xe * 95],
  ["half-year", hp / 2],
  ["year", hp]
  // 1Y
];
function $L(r, t, e, i) {
  var n = pr(t), a = pr(e), o = function(d) {
    return cp(n, d, i) === cp(a, d, i);
  }, s = function() {
    return o("year");
  }, l = function() {
    return s() && o("month");
  }, u = function() {
    return l() && o("day");
  }, h = function() {
    return u() && o("hour");
  }, f = function() {
    return h() && o("minute");
  }, v = function() {
    return f() && o("second");
  }, c = function() {
    return v() && o("millisecond");
  };
  switch (r) {
    case "year":
      return s();
    case "month":
      return l();
    case "day":
      return u();
    case "hour":
      return h();
    case "minute":
      return f();
    case "second":
      return v();
    case "millisecond":
      return c();
  }
}
function GL(r, t) {
  return r /= xe, r > 16 ? 16 : r > 7.5 ? 7 : r > 3.5 ? 4 : r > 1.5 ? 2 : 1;
}
function WL(r) {
  var t = 30 * xe;
  return r /= t, r > 6 ? 6 : r > 3 ? 3 : r > 2 ? 2 : 1;
}
function UL(r) {
  return r /= La, r > 12 ? 12 : r > 6 ? 6 : r > 3.5 ? 4 : r > 2 ? 2 : 1;
}
function bg(r, t) {
  return r /= t ? Fc : zc, r > 30 ? 30 : r > 20 ? 20 : r > 15 ? 15 : r > 10 ? 10 : r > 5 ? 5 : r > 2 ? 2 : 1;
}
function YL(r) {
  return o0(r);
}
function XL(r, t, e) {
  var i = new Date(r);
  switch (Sn(t)) {
    case "year":
    case "month":
      i[Q0(e)](0);
    case "day":
      i[j0(e)](1);
    case "hour":
      i[J0(e)](0);
    case "minute":
      i[t_(e)](0);
    case "second":
      i[e_(e)](0), i[r_(e)](0);
  }
  return i.getTime();
}
function ZL(r, t, e, i) {
  var n = 1e4, a = q0, o = 0;
  function s(L, M, C, I, P, R, k) {
    for (var F = new Date(M), N = M, E = F[I](); N < C && N <= i[1]; )
      k.push({
        value: N
      }), E += L, F[P](E), N = F.getTime();
    k.push({
      value: N,
      notAdd: !0
    });
  }
  function l(L, M, C) {
    var I = [], P = !M.length;
    if (!$L(Sn(L), i[0], i[1], e)) {
      P && (M = [{
        // TODO Optimize. Not include so may ticks.
        value: XL(new Date(i[0]), L, e)
      }, {
        value: i[1]
      }]);
      for (var R = 0; R < M.length - 1; R++) {
        var k = M[R].value, F = M[R + 1].value;
        if (k !== F) {
          var N = void 0, E = void 0, Y = void 0, V = !1;
          switch (L) {
            case "year":
              N = Math.max(1, Math.round(t / xe / 365)), E = Vc(e), Y = dC(e);
              break;
            case "half-year":
            case "quarter":
            case "month":
              N = WL(t), E = xn(e), Y = Q0(e);
              break;
            case "week":
            // PENDING If week is added. Ignore day.
            case "half-week":
            case "day":
              N = GL(t), E = Cl(e), Y = j0(e), V = !0;
              break;
            case "half-day":
            case "quarter-day":
            case "hour":
              N = UL(t), E = Xa(e), Y = J0(e);
              break;
            case "minute":
              N = bg(t, !0), E = Al(e), Y = t_(e);
              break;
            case "second":
              N = bg(t, !1), E = Dl(e), Y = e_(e);
              break;
            case "millisecond":
              N = YL(t), E = Ll(e), Y = r_(e);
              break;
          }
          s(N, k, F, E, Y, V, I), L === "year" && C.length > 1 && R === 0 && C.unshift({
            value: C[0].value - N
          });
        }
      }
      for (var R = 0; R < I.length; R++)
        C.push(I[R]);
      return I;
    }
  }
  for (var u = [], h = [], f = 0, v = 0, c = 0; c < a.length && o++ < n; ++c) {
    var d = Sn(a[c]);
    if (fC(a[c])) {
      l(a[c], u[u.length - 1] || [], h);
      var p = a[c + 1] ? Sn(a[c + 1]) : null;
      if (d !== p) {
        if (h.length) {
          v = f, h.sort(function(L, M) {
            return L.value - M.value;
          });
          for (var g = [], m = 0; m < h.length; ++m) {
            var y = h[m].value;
            (m === 0 || h[m - 1].value !== y) && (g.push(h[m]), y >= i[0] && y <= i[1] && f++);
          }
          var _ = (i[1] - i[0]) / t;
          if (f > _ * 1.5 && v > _ / 1.5 || (u.push(g), f > _ || r === a[c]))
            break;
        }
        h = [];
      }
    }
  }
  for (var b = wt($(u, function(L) {
    return wt(L, function(M) {
      return M.value >= i[0] && M.value <= i[1] && !M.notAdd;
    });
  }), function(L) {
    return L.length > 0;
  }), x = [], S = b.length - 1, c = 0; c < b.length; ++c)
    for (var w = b[c], T = 0; T < w.length; ++T)
      x.push({
        value: w[T].value,
        level: S - c
      });
  x.sort(function(L, M) {
    return L.value - M.value;
  });
  for (var A = [], c = 0; c < x.length; ++c)
    (c === 0 || x[c].value !== x[c - 1].value) && A.push(x[c]);
  return A;
}
ir.registerClass(x1);
var Sg = ir.prototype, Ea = zn.prototype, qL = Ct, KL = Math.floor, QL = Math.ceil, Xo = Math.pow, Le = Math.log, ov = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "log", e.base = 10, e._originalScale = new zn(), e._interval = 0, e;
    }
    return t.prototype.getTicks = function(e) {
      var i = this._originalScale, n = this._extent, a = i.getExtent(), o = Ea.getTicks.call(this, e);
      return $(o, function(s) {
        var l = s.value, u = Ct(Xo(this.base, l));
        return u = l === n[0] && this._fixMin ? Zo(u, a[0]) : u, u = l === n[1] && this._fixMax ? Zo(u, a[1]) : u, {
          value: u
        };
      }, this);
    }, t.prototype.setExtent = function(e, i) {
      var n = Le(this.base);
      e = Le(Math.max(0, e)) / n, i = Le(Math.max(0, i)) / n, Ea.setExtent.call(this, e, i);
    }, t.prototype.getExtent = function() {
      var e = this.base, i = Sg.getExtent.call(this);
      i[0] = Xo(e, i[0]), i[1] = Xo(e, i[1]);
      var n = this._originalScale, a = n.getExtent();
      return this._fixMin && (i[0] = Zo(i[0], a[0])), this._fixMax && (i[1] = Zo(i[1], a[1])), i;
    }, t.prototype.unionExtent = function(e) {
      this._originalScale.unionExtent(e);
      var i = this.base;
      e[0] = Le(e[0]) / Le(i), e[1] = Le(e[1]) / Le(i), Sg.unionExtent.call(this, e);
    }, t.prototype.unionExtentFromData = function(e, i) {
      this.unionExtent(e.getApproximateExtent(i));
    }, t.prototype.calcNiceTicks = function(e) {
      e = e || 10;
      var i = this._extent, n = i[1] - i[0];
      if (!(n === 1 / 0 || n <= 0)) {
        var a = Sw(n), o = e / n * a;
        for (o <= 0.5 && (a *= 10); !isNaN(a) && Math.abs(a) < 1 && Math.abs(a) > 0; )
          a *= 10;
        var s = [Ct(QL(i[0] / a) * a), Ct(KL(i[1] / a) * a)];
        this._interval = a, this._niceExtent = s;
      }
    }, t.prototype.calcNiceExtent = function(e) {
      Ea.calcNiceExtent.call(this, e), this._fixMin = e.fixMin, this._fixMax = e.fixMax;
    }, t.prototype.parse = function(e) {
      return e;
    }, t.prototype.contain = function(e) {
      return e = Le(e) / Le(this.base), Nl(e, this._extent);
    }, t.prototype.normalize = function(e) {
      return e = Le(e) / Le(this.base), Bl(e, this._extent);
    }, t.prototype.scale = function(e) {
      return e = zl(e, this._extent), Xo(this.base, e);
    }, t.type = "log", t;
  }(ir)
), w1 = ov.prototype;
w1.getMinorTicks = Ea.getMinorTicks;
w1.getLabel = Ea.getLabel;
function Zo(r, t) {
  return qL(r, Qe(t));
}
ir.registerClass(ov);
var jL = (
  /** @class */
  function() {
    function r(t, e, i) {
      this._prepareParams(t, e, i);
    }
    return r.prototype._prepareParams = function(t, e, i) {
      i[1] < i[0] && (i = [NaN, NaN]), this._dataMin = i[0], this._dataMax = i[1];
      var n = this._isOrdinal = t.type === "ordinal";
      this._needCrossZero = t.type === "interval" && e.getNeedCrossZero && e.getNeedCrossZero();
      var a = e.get("min", !0);
      a == null && (a = e.get("startValue", !0));
      var o = this._modelMinRaw = a;
      X(o) ? this._modelMinNum = qo(t, o({
        min: i[0],
        max: i[1]
      })) : o !== "dataMin" && (this._modelMinNum = qo(t, o));
      var s = this._modelMaxRaw = e.get("max", !0);
      if (X(s) ? this._modelMaxNum = qo(t, s({
        min: i[0],
        max: i[1]
      })) : s !== "dataMax" && (this._modelMaxNum = qo(t, s)), n)
        this._axisDataLen = e.getCategories().length;
      else {
        var l = e.get("boundaryGap"), u = z(l) ? l : [l || 0, l || 0];
        typeof u[0] == "boolean" || typeof u[1] == "boolean" ? this._boundaryGapInner = [0, 0] : this._boundaryGapInner = [tr(u[0], 1), tr(u[1], 1)];
      }
    }, r.prototype.calculate = function() {
      var t = this._isOrdinal, e = this._dataMin, i = this._dataMax, n = this._axisDataLen, a = this._boundaryGapInner, o = t ? null : i - e || Math.abs(e), s = this._modelMinRaw === "dataMin" ? e : this._modelMinNum, l = this._modelMaxRaw === "dataMax" ? i : this._modelMaxNum, u = s != null, h = l != null;
      s == null && (s = t ? n ? 0 : NaN : e - a[0] * o), l == null && (l = t ? n ? n - 1 : NaN : i + a[1] * o), (s == null || !isFinite(s)) && (s = NaN), (l == null || !isFinite(l)) && (l = NaN);
      var f = Cs(s) || Cs(l) || t && !n;
      this._needCrossZero && (s > 0 && l > 0 && !u && (s = 0), s < 0 && l < 0 && !h && (l = 0));
      var v = this._determinedMin, c = this._determinedMax;
      return v != null && (s = v, u = !0), c != null && (l = c, h = !0), {
        min: s,
        max: l,
        minFixed: u,
        maxFixed: h,
        isBlank: f
      };
    }, r.prototype.modifyDataMinMax = function(t, e) {
      this[t2[t]] = e;
    }, r.prototype.setDeterminedMinMax = function(t, e) {
      var i = JL[t];
      this[i] = e;
    }, r.prototype.freeze = function() {
      this.frozen = !0;
    }, r;
  }()
), JL = {
  min: "_determinedMin",
  max: "_determinedMax"
}, t2 = {
  min: "_dataMin",
  max: "_dataMax"
};
function M1(r, t, e) {
  var i = r.rawExtentInfo;
  return i || (i = new jL(r, t, e), r.rawExtentInfo = i, i);
}
function qo(r, t) {
  return t == null ? null : Cs(t) ? NaN : r.parse(t);
}
function T1(r, t) {
  var e = r.type, i = M1(r, t, r.getExtent()).calculate();
  r.setBlank(i.isBlank);
  var n = i.min, a = i.max, o = t.ecModel;
  if (o && e === "time") {
    var s = y1("bar", o), l = !1;
    if (D(s, function(f) {
      l = l || f.getBaseAxis() === t.axis;
    }), l) {
      var u = _1(s), h = e2(n, a, t, u);
      n = h.min, a = h.max;
    }
  }
  return {
    extent: [n, a],
    // "fix" means "fixed", the value should not be
    // changed in the subsequent steps.
    fixMin: i.minFixed,
    fixMax: i.maxFixed
  };
}
function e2(r, t, e, i) {
  var n = e.axis.getExtent(), a = Math.abs(n[1] - n[0]), o = BL(i, e.axis);
  if (o === void 0)
    return {
      min: r,
      max: t
    };
  var s = 1 / 0;
  D(o, function(c) {
    s = Math.min(c.offset, s);
  });
  var l = -1 / 0;
  D(o, function(c) {
    l = Math.max(c.offset + c.width, l);
  }), s = Math.abs(s), l = Math.abs(l);
  var u = s + l, h = t - r, f = 1 - (s + l) / a, v = h / f - h;
  return t += v * (l / u), r -= v * (s / u), {
    min: r,
    max: t
  };
}
function xg(r, t) {
  var e = t, i = T1(r, e), n = i.extent, a = e.get("splitNumber");
  r instanceof ov && (r.base = e.get("logBase"));
  var o = r.type, s = e.get("interval"), l = o === "interval" || o === "time";
  r.setExtent(n[0], n[1]), r.calcNiceExtent({
    splitNumber: a,
    fixMin: i.fixMin,
    fixMax: i.fixMax,
    minInterval: l ? e.get("minInterval") : null,
    maxInterval: l ? e.get("maxInterval") : null
  }), s != null && r.setInterval && r.setInterval(s);
}
function r2(r, t) {
  if (t = t || r.get("type"), t)
    switch (t) {
      // Buildin scale
      case "category":
        return new nv({
          ordinalMeta: r.getOrdinalMeta ? r.getOrdinalMeta() : r.getCategories(),
          extent: [1 / 0, -1 / 0]
        });
      case "time":
        return new x1({
          locale: r.ecModel.getLocaleModel(),
          useUTC: r.ecModel.get("useUTC")
        });
      default:
        return new (ir.getClass(t) || zn)();
    }
}
function i2(r) {
  var t = r.scale.getExtent(), e = t[0], i = t[1];
  return !(e > 0 && i > 0 || e < 0 && i < 0);
}
function Fn(r) {
  var t = r.getLabelModel().get("formatter"), e = r.type === "category" ? r.scale.getExtent()[0] : null;
  return r.scale.type === "time" ? /* @__PURE__ */ function(i) {
    return function(n, a) {
      return r.scale.getFormattedLabel(n, a, i);
    };
  }(t) : H(t) ? /* @__PURE__ */ function(i) {
    return function(n) {
      var a = r.scale.getLabel(n), o = i.replace("{value}", a ?? "");
      return o;
    };
  }(t) : X(t) ? /* @__PURE__ */ function(i) {
    return function(n, a) {
      return e != null && (a = n.value - e), i(sv(r, n), a, n.level != null ? {
        level: n.level
      } : null);
    };
  }(t) : function(i) {
    return r.scale.getLabel(i);
  };
}
function sv(r, t) {
  return r.type === "category" ? r.scale.getLabel(t) : t.value;
}
function n2(r) {
  var t = r.model, e = r.scale;
  if (!(!t.get(["axisLabel", "show"]) || e.isBlank())) {
    var i, n, a = e.getExtent();
    e instanceof nv ? n = e.count() : (i = e.getTicks(), n = i.length);
    var o = r.getLabelModel(), s = Fn(r), l, u = 1;
    n > 40 && (u = Math.ceil(n / 40));
    for (var h = 0; h < n; h += u) {
      var f = i ? i[h] : {
        value: a[0] + h
      }, v = s(f, h), c = o.getTextRect(v), d = a2(c, o.get("rotate") || 0);
      l ? l.union(d) : l = d;
    }
    return l;
  }
}
function a2(r, t) {
  var e = t * Math.PI / 180, i = r.width, n = r.height, a = i * Math.abs(Math.cos(e)) + Math.abs(n * Math.sin(e)), o = i * Math.abs(Math.sin(e)) + Math.abs(n * Math.cos(e)), s = new lt(r.x, r.y, a, o);
  return s;
}
function lv(r) {
  var t = r.get("interval");
  return t ?? "auto";
}
function C1(r) {
  return r.type === "category" && lv(r.getLabelModel()) === 0;
}
function A1(r, t) {
  var e = {};
  return D(r.mapDimensionsAll(t), function(i) {
    e[d1(r, i)] = !0;
  }), gt(e);
}
function o2(r, t, e) {
  t && D(A1(t, e), function(i) {
    var n = t.getApproximateExtent(i);
    n[0] < r[0] && (r[0] = n[0]), n[1] > r[1] && (r[1] = n[1]);
  });
}
var s2 = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getNeedCrossZero = function() {
      var t = this.option;
      return !t.scale;
    }, r.prototype.getCoordSysModel = function() {
    }, r;
  }()
), wg = [], l2 = {
  registerPreprocessor: o1,
  registerProcessor: s1,
  registerPostInit: JD,
  registerPostUpdate: tL,
  registerUpdateLifecycle: ev,
  registerAction: zi,
  registerCoordinateSystem: eL,
  registerLayout: rL,
  registerVisual: Fi,
  registerTransform: nL,
  registerLoading: l1,
  registerMap: iL,
  registerImpl: kD,
  PRIORITY: YD,
  ComponentModel: ht,
  ComponentView: he,
  SeriesModel: er,
  ChartView: ze,
  // TODO Use ComponentModel and SeriesModel instead of Constructor
  registerComponentModel: function(r) {
    ht.registerClass(r);
  },
  registerComponentView: function(r) {
    he.registerClass(r);
  },
  registerSeriesModel: function(r) {
    er.registerClass(r);
  },
  registerChartView: function(r) {
    ze.registerClass(r);
  },
  registerSubTypeDefaulter: function(r, t) {
    ht.registerSubTypeDefaulter(r, t);
  },
  registerPainter: function(r, t) {
    gw(r, t);
  }
};
function Ce(r) {
  if (z(r)) {
    D(r, function(t) {
      Ce(t);
    });
    return;
  }
  ot(wg, r) >= 0 || (wg.push(r), X(r) && (r = {
    install: r
  }), r.install(l2));
}
var ja = yt();
function D1(r, t) {
  var e = $(t, function(i) {
    return r.scale.parse(i);
  });
  return r.type === "time" && e.length > 0 && (e.sort(), e.unshift(e[0]), e.push(e[e.length - 1])), e;
}
function u2(r) {
  var t = r.getLabelModel().get("customValues");
  if (t) {
    var e = Fn(r), i = r.scale.getExtent(), n = D1(r, t), a = wt(n, function(o) {
      return o >= i[0] && o <= i[1];
    });
    return {
      labels: $(a, function(o) {
        var s = {
          value: o
        };
        return {
          formattedLabel: e(s),
          rawLabel: r.scale.getLabel(s),
          tickValue: o
        };
      })
    };
  }
  return r.type === "category" ? f2(r) : v2(r);
}
function h2(r, t) {
  var e = r.getTickModel().get("customValues");
  if (e) {
    var i = r.scale.getExtent(), n = D1(r, e);
    return {
      ticks: wt(n, function(a) {
        return a >= i[0] && a <= i[1];
      })
    };
  }
  return r.type === "category" ? c2(r, t) : {
    ticks: $(r.scale.getTicks(), function(a) {
      return a.value;
    })
  };
}
function f2(r) {
  var t = r.getLabelModel(), e = L1(r, t);
  return !t.get("show") || r.scale.isBlank() ? {
    labels: [],
    labelCategoryInterval: e.labelCategoryInterval
  } : e;
}
function L1(r, t) {
  var e = I1(r, "labels"), i = lv(t), n = P1(e, i);
  if (n)
    return n;
  var a, o;
  return X(i) ? a = E1(r, i) : (o = i === "auto" ? d2(r) : i, a = k1(r, o)), R1(e, i, {
    labels: a,
    labelCategoryInterval: o
  });
}
function c2(r, t) {
  var e = I1(r, "ticks"), i = lv(t), n = P1(e, i);
  if (n)
    return n;
  var a, o;
  if ((!t.get("show") || r.scale.isBlank()) && (a = []), X(i))
    a = E1(r, i, !0);
  else if (i === "auto") {
    var s = L1(r, r.getLabelModel());
    o = s.labelCategoryInterval, a = $(s.labels, function(l) {
      return l.tickValue;
    });
  } else
    o = i, a = k1(r, o, !0);
  return R1(e, i, {
    ticks: a,
    tickCategoryInterval: o
  });
}
function v2(r) {
  var t = r.scale.getTicks(), e = Fn(r);
  return {
    labels: $(t, function(i, n) {
      return {
        level: i.level,
        formattedLabel: e(i, n),
        rawLabel: r.scale.getLabel(i),
        tickValue: i.value
      };
    })
  };
}
function I1(r, t) {
  return ja(r)[t] || (ja(r)[t] = []);
}
function P1(r, t) {
  for (var e = 0; e < r.length; e++)
    if (r[e].key === t)
      return r[e].value;
}
function R1(r, t, e) {
  return r.push({
    key: t,
    value: e
  }), e;
}
function d2(r) {
  var t = ja(r).autoInterval;
  return t ?? (ja(r).autoInterval = r.calculateCategoryInterval());
}
function p2(r) {
  var t = g2(r), e = Fn(r), i = (t.axisRotate - t.labelRotate) / 180 * Math.PI, n = r.scale, a = n.getExtent(), o = n.count();
  if (a[1] - a[0] < 1)
    return 0;
  var s = 1;
  o > 40 && (s = Math.max(1, Math.floor(o / 40)));
  for (var l = a[0], u = r.dataToCoord(l + 1) - r.dataToCoord(l), h = Math.abs(u * Math.cos(i)), f = Math.abs(u * Math.sin(i)), v = 0, c = 0; l <= a[1]; l += s) {
    var d = 0, p = 0, g = mc(e({
      value: l
    }), t.font, "center", "top");
    d = g.width * 1.3, p = g.height * 1.3, v = Math.max(v, d, 7), c = Math.max(c, p, 7);
  }
  var m = v / h, y = c / f;
  isNaN(m) && (m = 1 / 0), isNaN(y) && (y = 1 / 0);
  var _ = Math.max(0, Math.floor(Math.min(m, y))), b = ja(r.model), x = r.getExtent(), S = b.lastAutoInterval, w = b.lastTickCount;
  return S != null && w != null && Math.abs(S - _) <= 1 && Math.abs(w - o) <= 1 && S > _ && b.axisExtent0 === x[0] && b.axisExtent1 === x[1] ? _ = S : (b.lastTickCount = o, b.lastAutoInterval = _, b.axisExtent0 = x[0], b.axisExtent1 = x[1]), _;
}
function g2(r) {
  var t = r.getLabelModel();
  return {
    axisRotate: r.getRotate ? r.getRotate() : r.isHorizontal && !r.isHorizontal() ? 90 : 0,
    labelRotate: t.get("rotate") || 0,
    font: t.getFont()
  };
}
function k1(r, t, e) {
  var i = Fn(r), n = r.scale, a = n.getExtent(), o = r.getLabelModel(), s = [], l = Math.max((t || 0) + 1, 1), u = a[0], h = n.count();
  u !== 0 && l > 1 && h / l > 2 && (u = Math.round(Math.ceil(u / l) * l));
  var f = C1(r), v = o.get("showMinLabel") || f, c = o.get("showMaxLabel") || f;
  v && u !== a[0] && p(a[0]);
  for (var d = u; d <= a[1]; d += l)
    p(d);
  c && d - l !== a[1] && p(a[1]);
  function p(g) {
    var m = {
      value: g
    };
    s.push(e ? g : {
      formattedLabel: i(m),
      rawLabel: n.getLabel(m),
      tickValue: g
    });
  }
  return s;
}
function E1(r, t, e) {
  var i = r.scale, n = Fn(r), a = [];
  return D(i.getTicks(), function(o) {
    var s = i.getLabel(o), l = o.value;
    t(o.value, s) && a.push(e ? l : {
      formattedLabel: n(o),
      rawLabel: s,
      tickValue: l
    });
  }), a;
}
var Mg = [0, 1], m2 = (
  /** @class */
  function() {
    function r(t, e, i) {
      this.onBand = !1, this.inverse = !1, this.dim = t, this.scale = e, this._extent = i || [0, 0];
    }
    return r.prototype.contain = function(t) {
      var e = this._extent, i = Math.min(e[0], e[1]), n = Math.max(e[0], e[1]);
      return t >= i && t <= n;
    }, r.prototype.containData = function(t) {
      return this.scale.contain(t);
    }, r.prototype.getExtent = function() {
      return this._extent.slice();
    }, r.prototype.getPixelPrecision = function(t) {
      return n0(t || this.scale.getExtent(), this._extent);
    }, r.prototype.setExtent = function(t, e) {
      var i = this._extent;
      i[0] = t, i[1] = e;
    }, r.prototype.dataToCoord = function(t, e) {
      var i = this._extent, n = this.scale;
      return t = n.normalize(t), this.onBand && n.type === "ordinal" && (i = i.slice(), Tg(i, n.count())), St(t, Mg, i, e);
    }, r.prototype.coordToData = function(t, e) {
      var i = this._extent, n = this.scale;
      this.onBand && n.type === "ordinal" && (i = i.slice(), Tg(i, n.count()));
      var a = St(t, i, Mg, e);
      return this.scale.scale(a);
    }, r.prototype.pointToData = function(t, e) {
    }, r.prototype.getTicksCoords = function(t) {
      t = t || {};
      var e = t.tickModel || this.getTickModel(), i = h2(this, e), n = i.ticks, a = $(n, function(s) {
        return {
          coord: this.dataToCoord(this.scale.type === "ordinal" ? this.scale.getRawOrdinalNumber(s) : s),
          tickValue: s
        };
      }, this), o = e.get("alignWithLabel");
      return y2(this, a, o, t.clamp), a;
    }, r.prototype.getMinorTicksCoords = function() {
      if (this.scale.type === "ordinal")
        return [];
      var t = this.model.getModel("minorTick"), e = t.get("splitNumber");
      e > 0 && e < 100 || (e = 5);
      var i = this.scale.getMinorTicks(e), n = $(i, function(a) {
        return $(a, function(o) {
          return {
            coord: this.dataToCoord(o),
            tickValue: o
          };
        }, this);
      }, this);
      return n;
    }, r.prototype.getViewLabels = function() {
      return u2(this).labels;
    }, r.prototype.getLabelModel = function() {
      return this.model.getModel("axisLabel");
    }, r.prototype.getTickModel = function() {
      return this.model.getModel("axisTick");
    }, r.prototype.getBandWidth = function() {
      var t = this._extent, e = this.scale.getExtent(), i = e[1] - e[0] + (this.onBand ? 1 : 0);
      i === 0 && (i = 1);
      var n = Math.abs(t[1] - t[0]);
      return Math.abs(n) / i;
    }, r.prototype.calculateCategoryInterval = function() {
      return p2(this);
    }, r;
  }()
);
function Tg(r, t) {
  var e = r[1] - r[0], i = t, n = e / i / 2;
  r[0] += n, r[1] -= n;
}
function y2(r, t, e, i) {
  var n = t.length;
  if (!r.onBand || e || !n)
    return;
  var a = r.getExtent(), o, s;
  if (n === 1)
    t[0].coord = a[0], o = t[1] = {
      coord: a[1],
      tickValue: t[0].tickValue
    };
  else {
    var l = t[n - 1].tickValue - t[0].tickValue, u = (t[n - 1].coord - t[0].coord) / l;
    D(t, function(c) {
      c.coord -= u / 2;
    });
    var h = r.scale.getExtent();
    s = 1 + h[1] - t[n - 1].tickValue, o = {
      coord: t[n - 1].coord + u * s,
      tickValue: h[1] + 1
    }, t.push(o);
  }
  var f = a[0] > a[1];
  v(t[0].coord, a[0]) && (i ? t[0].coord = a[0] : t.shift()), i && v(a[0], t[0].coord) && t.unshift({
    coord: a[0]
  }), v(a[1], o.coord) && (i ? o.coord = a[1] : t.pop()), i && v(o.coord, a[1]) && t.push({
    coord: a[1]
  });
  function v(c, d) {
    return c = Ct(c), d = Ct(d), f ? c > d : c < d;
  }
}
var aa = Math.PI * 2, fi = $r.CMD, _2 = ["top", "right", "bottom", "left"];
function b2(r, t, e, i, n) {
  var a = e.width, o = e.height;
  switch (r) {
    case "top":
      i.set(e.x + a / 2, e.y - t), n.set(0, -1);
      break;
    case "bottom":
      i.set(e.x + a / 2, e.y + o + t), n.set(0, 1);
      break;
    case "left":
      i.set(e.x - t, e.y + o / 2), n.set(-1, 0);
      break;
    case "right":
      i.set(e.x + a + t, e.y + o / 2), n.set(1, 0);
      break;
  }
}
function S2(r, t, e, i, n, a, o, s, l) {
  o -= r, s -= t;
  var u = Math.sqrt(o * o + s * s);
  o /= u, s /= u;
  var h = o * e + r, f = s * e + t;
  if (Math.abs(i - n) % aa < 1e-4)
    return l[0] = h, l[1] = f, u - e;
  if (a) {
    var v = i;
    i = lr(n), n = lr(v);
  } else
    i = lr(i), n = lr(n);
  i > n && (n += aa);
  var c = Math.atan2(s, o);
  if (c < 0 && (c += aa), c >= i && c <= n || c + aa >= i && c + aa <= n)
    return l[0] = h, l[1] = f, u - e;
  var d = e * Math.cos(i) + r, p = e * Math.sin(i) + t, g = e * Math.cos(n) + r, m = e * Math.sin(n) + t, y = (d - o) * (d - o) + (p - s) * (p - s), _ = (g - o) * (g - o) + (m - s) * (m - s);
  return y < _ ? (l[0] = d, l[1] = p, Math.sqrt(y)) : (l[0] = g, l[1] = m, Math.sqrt(_));
}
function Rf(r, t, e, i, n, a, o, s) {
  var l = n - r, u = a - t, h = e - r, f = i - t, v = Math.sqrt(h * h + f * f);
  h /= v, f /= v;
  var c = l * h + u * f, d = c / v;
  s && (d = Math.min(Math.max(d, 0), 1)), d *= v;
  var p = o[0] = r + d * h, g = o[1] = t + d * f;
  return Math.sqrt((p - n) * (p - n) + (g - a) * (g - a));
}
function O1(r, t, e, i, n, a, o) {
  e < 0 && (r = r + e, e = -e), i < 0 && (t = t + i, i = -i);
  var s = r + e, l = t + i, u = o[0] = Math.min(Math.max(n, r), s), h = o[1] = Math.min(Math.max(a, t), l);
  return Math.sqrt((u - n) * (u - n) + (h - a) * (h - a));
}
var Ee = [];
function x2(r, t, e) {
  var i = O1(t.x, t.y, t.width, t.height, r.x, r.y, Ee);
  return e.set(Ee[0], Ee[1]), i;
}
function w2(r, t, e) {
  for (var i = 0, n = 0, a = 0, o = 0, s, l, u = 1 / 0, h = t.data, f = r.x, v = r.y, c = 0; c < h.length; ) {
    var d = h[c++];
    c === 1 && (i = h[c], n = h[c + 1], a = i, o = n);
    var p = u;
    switch (d) {
      case fi.M:
        a = h[c++], o = h[c++], i = a, n = o;
        break;
      case fi.L:
        p = Rf(i, n, h[c], h[c + 1], f, v, Ee, !0), i = h[c++], n = h[c++];
        break;
      case fi.C:
        p = Yy(i, n, h[c++], h[c++], h[c++], h[c++], h[c], h[c + 1], f, v, Ee), i = h[c++], n = h[c++];
        break;
      case fi.Q:
        p = Zy(i, n, h[c++], h[c++], h[c], h[c + 1], f, v, Ee), i = h[c++], n = h[c++];
        break;
      case fi.A:
        var g = h[c++], m = h[c++], y = h[c++], _ = h[c++], b = h[c++], x = h[c++];
        c += 1;
        var S = !!(1 - h[c++]);
        s = Math.cos(b) * y + g, l = Math.sin(b) * _ + m, c <= 1 && (a = s, o = l);
        var w = (f - g) * _ / y + g;
        p = S2(g, m, _, b, b + x, S, w, v, Ee), i = Math.cos(b + x) * y + g, n = Math.sin(b + x) * _ + m;
        break;
      case fi.R:
        a = i = h[c++], o = n = h[c++];
        var T = h[c++], A = h[c++];
        p = O1(a, o, T, A, f, v, Ee);
        break;
      case fi.Z:
        p = Rf(i, n, a, o, f, v, Ee, !0), i = a, n = o;
        break;
    }
    p < u && (u = p, e.set(Ee[0], Ee[1]));
  }
  return u;
}
var Si = new tt(), Pt = new tt(), oe = new tt(), vn = new tt(), oa = new tt();
function Cg(r, t) {
  if (r) {
    var e = r.getTextGuideLine(), i = r.getTextContent();
    if (i && e) {
      var n = r.textGuideLineConfig || {}, a = [[0, 0], [0, 0], [0, 0]], o = n.candidates || _2, s = i.getBoundingRect().clone();
      s.applyTransform(i.getComputedTransform());
      var l = 1 / 0, u = n.anchor, h = r.getComputedTransform(), f = h && hl([], h), v = t.get("length2") || 0;
      u && oe.copy(u);
      for (var c = 0; c < o.length; c++) {
        var d = o[c];
        b2(d, 0, s, Si, vn), tt.scaleAndAdd(Pt, Si, vn, v), Pt.transform(f);
        var p = r.getBoundingRect(), g = u ? u.distance(Pt) : r instanceof ft ? w2(Pt, r.path, oe) : x2(Pt, p, oe);
        g < l && (l = g, Pt.transform(h), oe.transform(h), oe.toArray(a[0]), Pt.toArray(a[1]), Si.toArray(a[2]));
      }
      M2(a, t.get("minTurnAngle")), e.setShape({
        points: a
      });
    }
  }
}
var Ag = [], ci = new tt();
function M2(r, t) {
  if (t <= 180 && t > 0) {
    t = t / 180 * Math.PI, Si.fromArray(r[0]), Pt.fromArray(r[1]), oe.fromArray(r[2]), tt.sub(vn, Si, Pt), tt.sub(oa, oe, Pt);
    var e = vn.len(), i = oa.len();
    if (!(e < 1e-3 || i < 1e-3)) {
      vn.scale(1 / e), oa.scale(1 / i);
      var n = vn.dot(oa), a = Math.cos(t);
      if (a < n) {
        var o = Rf(Pt.x, Pt.y, oe.x, oe.y, Si.x, Si.y, Ag, !1);
        ci.fromArray(Ag), ci.scaleAndAdd(oa, o / Math.tan(Math.PI - t));
        var s = oe.x !== Pt.x ? (ci.x - Pt.x) / (oe.x - Pt.x) : (ci.y - Pt.y) / (oe.y - Pt.y);
        if (isNaN(s))
          return;
        s < 0 ? tt.copy(ci, Pt) : s > 1 && tt.copy(ci, oe), ci.toArray(r[1]);
      }
    }
  }
}
function ih(r, t, e, i) {
  var n = e === "normal", a = n ? r : r.ensureState(e);
  a.ignore = t;
  var o = i.get("smooth");
  o && o === !0 && (o = 0.3), a.shape = a.shape || {}, o > 0 && (a.shape.smooth = o);
  var s = i.getModel("lineStyle").getLineStyle();
  n ? r.useStyle(s) : a.style = s;
}
function T2(r, t) {
  var e = t.smooth, i = t.points;
  if (i)
    if (r.moveTo(i[0][0], i[0][1]), e > 0 && i.length >= 3) {
      var n = $h(i[0], i[1]), a = $h(i[1], i[2]);
      if (!n || !a) {
        r.lineTo(i[1][0], i[1][1]), r.lineTo(i[2][0], i[2][1]);
        return;
      }
      var o = Math.min(n, a) * e, s = ql([], i[1], i[0], o / n), l = ql([], i[1], i[2], o / a), u = ql([], s, l, 0.5);
      r.bezierCurveTo(s[0], s[1], s[0], s[1], u[0], u[1]), r.bezierCurveTo(l[0], l[1], l[0], l[1], i[2][0], i[2][1]);
    } else
      for (var h = 1; h < i.length; h++)
        r.lineTo(i[h][0], i[h][1]);
}
function C2(r, t, e) {
  var i = r.getTextGuideLine(), n = r.getTextContent();
  if (!n) {
    i && r.removeTextGuideLine();
    return;
  }
  for (var a = t.normal, o = a.get("show"), s = n.ignore, l = 0; l < zs.length; l++) {
    var u = zs[l], h = t[u], f = u === "normal";
    if (h) {
      var v = h.get("show"), c = f ? s : j(n.states[u] && n.states[u].ignore, s);
      if (c || !j(v, o)) {
        var d = f ? i : i && i.states[u];
        d && (d.ignore = !0), i && ih(i, !0, u, h);
        continue;
      }
      i || (i = new lo(), r.setTextGuideLine(i), !f && (s || !o) && ih(i, !0, "normal", t.normal), r.stateProxy && (i.stateProxy = r.stateProxy)), ih(i, !1, u, h);
    }
  }
  if (i) {
    ut(i.style, e), i.style.fill = null;
    var p = a.get("showAbove"), g = r.textGuideLineConfig = r.textGuideLineConfig || {};
    g.showAbove = p || !1, i.buildPath = T2;
  }
}
function A2(r, t) {
  t = t || "labelLine";
  for (var e = {
    normal: r.getModel(t)
  }, i = 0; i < ie.length; i++) {
    var n = ie[i];
    e[n] = r.getModel([n, t]);
  }
  return e;
}
function N1(r) {
  for (var t = [], e = 0; e < r.length; e++) {
    var i = r[e];
    if (!i.defaultAttr.ignore) {
      var n = i.label, a = n.getComputedTransform(), o = n.getBoundingRect(), s = !a || a[1] < 1e-5 && a[2] < 1e-5, l = n.style.margin || 0, u = o.clone();
      u.applyTransform(a), u.x -= l / 2, u.y -= l / 2, u.width += l, u.height += l;
      var h = s ? new Vs(o, a) : null;
      t.push({
        label: n,
        labelLine: i.labelLine,
        rect: u,
        localRect: o,
        obb: h,
        priority: i.priority,
        defaultAttr: i.defaultAttr,
        layoutOption: i.computedLayoutOption,
        axisAligned: s,
        transform: a
      });
    }
  }
  return t;
}
function B1(r, t, e, i, n, a) {
  var o = r.length;
  if (o < 2)
    return;
  r.sort(function(S, w) {
    return S.rect[t] - w.rect[t];
  });
  for (var s = 0, l, u = !1, h = 0; h < o; h++) {
    var f = r[h], v = f.rect;
    l = v[t] - s, l < 0 && (v[t] -= l, f.label[t] -= l, u = !0), s = v[t] + v[e];
  }
  var c = r[0], d = r[o - 1], p, g;
  m(), p < 0 && b(-p, 0.8), g < 0 && b(g, 0.8), m(), y(p, g, 1), y(g, p, -1), m(), p < 0 && x(-p), g < 0 && x(g);
  function m() {
    p = c.rect[t] - i, g = n - d.rect[t] - d.rect[e];
  }
  function y(S, w, T) {
    if (S < 0) {
      var A = Math.min(w, -S);
      if (A > 0) {
        _(A * T, 0, o);
        var L = A + S;
        L < 0 && b(-L * T, 1);
      } else
        b(-S * T, 1);
    }
  }
  function _(S, w, T) {
    S !== 0 && (u = !0);
    for (var A = w; A < T; A++) {
      var L = r[A], M = L.rect;
      M[t] += S, L.label[t] += S;
    }
  }
  function b(S, w) {
    for (var T = [], A = 0, L = 1; L < o; L++) {
      var M = r[L - 1].rect, C = Math.max(r[L].rect[t] - M[t] - M[e], 0);
      T.push(C), A += C;
    }
    if (A) {
      var I = Math.min(Math.abs(S) / A, w);
      if (S > 0)
        for (var L = 0; L < o - 1; L++) {
          var P = T[L] * I;
          _(P, 0, L + 1);
        }
      else
        for (var L = o - 1; L > 0; L--) {
          var P = T[L - 1] * I;
          _(-P, L, o);
        }
    }
  }
  function x(S) {
    var w = S < 0 ? -1 : 1;
    S = Math.abs(S);
    for (var T = Math.ceil(S / (o - 1)), A = 0; A < o - 1; A++)
      if (w > 0 ? _(T, 0, A + 1) : _(-T, o - A - 1, o), S -= T, S <= 0)
        return;
  }
  return u;
}
function D2(r, t, e, i) {
  return B1(r, "x", "width", t, e);
}
function L2(r, t, e, i) {
  return B1(r, "y", "height", t, e);
}
function z1(r) {
  var t = [];
  r.sort(function(p, g) {
    return g.priority - p.priority;
  });
  var e = new lt(0, 0, 0, 0);
  function i(p) {
    if (!p.ignore) {
      var g = p.ensureState("emphasis");
      g.ignore == null && (g.ignore = !1);
    }
    p.ignore = !0;
  }
  for (var n = 0; n < r.length; n++) {
    var a = r[n], o = a.axisAligned, s = a.localRect, l = a.transform, u = a.label, h = a.labelLine;
    e.copy(a.rect), e.width -= 0.1, e.height -= 0.1, e.x += 0.05, e.y += 0.05;
    for (var f = a.obb, v = !1, c = 0; c < t.length; c++) {
      var d = t[c];
      if (e.intersect(d.rect)) {
        if (o && d.axisAligned) {
          v = !0;
          break;
        }
        if (d.obb || (d.obb = new Vs(d.localRect, d.transform)), f || (f = new Vs(s, l)), f.intersect(d.obb)) {
          v = !0;
          break;
        }
      }
    }
    v ? (i(u), h && i(h)) : (u.attr("ignore", a.defaultAttr.ignore), h && h.attr("ignore", a.defaultAttr.labelGuideIgnore), t.push(a));
  }
}
function I2(r) {
  if (r) {
    for (var t = [], e = 0; e < r.length; e++)
      t.push(r[e].slice());
    return t;
  }
}
function P2(r, t) {
  var e = r.label, i = t && t.getTextGuideLine();
  return {
    dataIndex: r.dataIndex,
    dataType: r.dataType,
    seriesIndex: r.seriesModel.seriesIndex,
    text: r.label.style.text,
    rect: r.hostRect,
    labelRect: r.rect,
    // x: labelAttr.x,
    // y: labelAttr.y,
    align: e.style.align,
    verticalAlign: e.style.verticalAlign,
    labelLinePoints: I2(i && i.shape.points)
  };
}
var Dg = ["align", "verticalAlign", "width", "height", "fontSize"], Wt = new fl(), nh = yt(), R2 = yt();
function Ko(r, t, e) {
  for (var i = 0; i < e.length; i++) {
    var n = e[i];
    t[n] != null && (r[n] = t[n]);
  }
}
var Qo = ["x", "y", "rotation"], k2 = (
  /** @class */
  function() {
    function r() {
      this._labelList = [], this._chartViewList = [];
    }
    return r.prototype.clearLabels = function() {
      this._labelList = [], this._chartViewList = [];
    }, r.prototype._addLabel = function(t, e, i, n, a) {
      var o = n.style, s = n.__hostTarget, l = s.textConfig || {}, u = n.getComputedTransform(), h = n.getBoundingRect().plain();
      lt.applyTransform(h, h, u), u ? Wt.setLocalTransform(u) : (Wt.x = Wt.y = Wt.rotation = Wt.originX = Wt.originY = 0, Wt.scaleX = Wt.scaleY = 1), Wt.rotation = lr(Wt.rotation);
      var f = n.__hostTarget, v;
      if (f) {
        v = f.getBoundingRect().plain();
        var c = f.getComputedTransform();
        lt.applyTransform(v, v, c);
      }
      var d = v && f.getTextGuideLine();
      this._labelList.push({
        label: n,
        labelLine: d,
        seriesModel: i,
        dataIndex: t,
        dataType: e,
        layoutOption: a,
        computedLayoutOption: null,
        rect: h,
        hostRect: v,
        // Label with lower priority will be hidden when overlapped
        // Use rect size as default priority
        priority: v ? v.width * v.height : 0,
        // Save default label attributes.
        // For restore if developers want get back to default value in callback.
        defaultAttr: {
          ignore: n.ignore,
          labelGuideIgnore: d && d.ignore,
          x: Wt.x,
          y: Wt.y,
          scaleX: Wt.scaleX,
          scaleY: Wt.scaleY,
          rotation: Wt.rotation,
          style: {
            x: o.x,
            y: o.y,
            align: o.align,
            verticalAlign: o.verticalAlign,
            width: o.width,
            height: o.height,
            fontSize: o.fontSize
          },
          cursor: n.cursor,
          attachedPos: l.position,
          attachedRot: l.rotation
        }
      });
    }, r.prototype.addLabelsOfSeries = function(t) {
      var e = this;
      this._chartViewList.push(t);
      var i = t.__model, n = i.get("labelLayout");
      (X(n) || gt(n).length) && t.group.traverse(function(a) {
        if (a.ignore)
          return !0;
        var o = a.getTextContent(), s = rt(a);
        o && !o.disableLabelLayout && e._addLabel(s.dataIndex, s.dataType, i, o, n);
      });
    }, r.prototype.updateLayoutConfig = function(t) {
      var e = t.getWidth(), i = t.getHeight();
      function n(_, b) {
        return function() {
          Cg(_, b);
        };
      }
      for (var a = 0; a < this._labelList.length; a++) {
        var o = this._labelList[a], s = o.label, l = s.__hostTarget, u = o.defaultAttr, h = void 0;
        X(o.layoutOption) ? h = o.layoutOption(P2(o, l)) : h = o.layoutOption, h = h || {}, o.computedLayoutOption = h;
        var f = Math.PI / 180;
        l && l.setTextConfig({
          // Force to set local false.
          local: !1,
          // Ignore position and rotation config on the host el if x or y is changed.
          position: h.x != null || h.y != null ? null : u.attachedPos,
          // Ignore rotation config on the host el if rotation is changed.
          rotation: h.rotate != null ? h.rotate * f : u.attachedRot,
          offset: [h.dx || 0, h.dy || 0]
        });
        var v = !1;
        if (h.x != null ? (s.x = xt(h.x, e), s.setStyle("x", 0), v = !0) : (s.x = u.x, s.setStyle("x", u.style.x)), h.y != null ? (s.y = xt(h.y, i), s.setStyle("y", 0), v = !0) : (s.y = u.y, s.setStyle("y", u.style.y)), h.labelLinePoints) {
          var c = l.getTextGuideLine();
          c && (c.setShape({
            points: h.labelLinePoints
          }), v = !1);
        }
        var d = nh(s);
        d.needsUpdateLabelLine = v, s.rotation = h.rotate != null ? h.rotate * f : u.rotation, s.scaleX = u.scaleX, s.scaleY = u.scaleY;
        for (var p = 0; p < Dg.length; p++) {
          var g = Dg[p];
          s.setStyle(g, h[g] != null ? h[g] : u.style[g]);
        }
        if (h.draggable) {
          if (s.draggable = !0, s.cursor = "move", l) {
            var m = o.seriesModel;
            if (o.dataIndex != null) {
              var y = o.seriesModel.getData(o.dataType);
              m = y.getItemModel(o.dataIndex);
            }
            s.on("drag", n(l, m.getModel("labelLine")));
          }
        } else
          s.off("drag"), s.cursor = u.cursor;
      }
    }, r.prototype.layout = function(t) {
      var e = t.getWidth(), i = t.getHeight(), n = N1(this._labelList), a = wt(n, function(l) {
        return l.layoutOption.moveOverlap === "shiftX";
      }), o = wt(n, function(l) {
        return l.layoutOption.moveOverlap === "shiftY";
      });
      D2(a, 0, e), L2(o, 0, i);
      var s = wt(n, function(l) {
        return l.layoutOption.hideOverlap;
      });
      z1(s);
    }, r.prototype.processLabelsOverall = function() {
      var t = this;
      D(this._chartViewList, function(e) {
        var i = e.__model, n = e.ignoreLabelLineUpdate, a = i.isAnimationEnabled();
        e.group.traverse(function(o) {
          if (o.ignore && !o.forceLabelAnimation)
            return !0;
          var s = !n, l = o.getTextContent();
          !s && l && (s = nh(l).needsUpdateLabelLine), s && t._updateLabelLine(o, i), a && t._animateLabels(o, i);
        });
      });
    }, r.prototype._updateLabelLine = function(t, e) {
      var i = t.getTextContent(), n = rt(t), a = n.dataIndex;
      if (i && a != null) {
        var o = e.getData(n.dataType), s = o.getItemModel(a), l = {}, u = o.getItemVisual(a, "style");
        if (u) {
          var h = o.getVisual("drawType");
          l.stroke = u[h];
        }
        var f = s.getModel("labelLine");
        C2(t, A2(s), l), Cg(t, f);
      }
    }, r.prototype._animateLabels = function(t, e) {
      var i = t.getTextContent(), n = t.getTextGuideLine();
      if (i && (t.forceLabelAnimation || !i.ignore && !i.invisible && !t.disableLabelAnimation && !_n(t))) {
        var a = nh(i), o = a.oldLayout, s = rt(t), l = s.dataIndex, u = {
          x: i.x,
          y: i.y,
          rotation: i.rotation
        }, h = e.getData(s.dataType);
        if (o) {
          i.attr(o);
          var v = t.prevStates;
          v && (ot(v, "select") >= 0 && i.attr(a.oldLayoutSelect), ot(v, "emphasis") >= 0 && i.attr(a.oldLayoutEmphasis)), Nt(i, u, e, l);
        } else if (i.attr(u), !On(i).valueAnimation) {
          var f = j(i.style.opacity, 1);
          i.style.opacity = 0, ue(i, {
            style: {
              opacity: f
            }
          }, e, l);
        }
        if (a.oldLayout = u, i.states.select) {
          var c = a.oldLayoutSelect = {};
          Ko(c, u, Qo), Ko(c, i.states.select, Qo);
        }
        if (i.states.emphasis) {
          var d = a.oldLayoutEmphasis = {};
          Ko(d, u, Qo), Ko(d, i.states.emphasis, Qo);
        }
        KT(i, l, h, e, e);
      }
      if (n && !n.ignore && !n.invisible) {
        var a = R2(n), o = a.oldLayout, p = {
          points: n.shape.points
        };
        o ? (n.attr({
          shape: o
        }), Nt(n, {
          shape: p
        }, e)) : (n.setShape(p), n.style.strokePercent = 0, ue(n, {
          style: {
            strokePercent: 1
          }
        }, e)), a.oldLayout = p;
      }
    }, r;
  }()
), ah = yt();
function E2(r) {
  r.registerUpdateLifecycle("series:beforeupdate", function(t, e, i) {
    var n = ah(e).labelManager;
    n || (n = ah(e).labelManager = new k2()), n.clearLabels();
  }), r.registerUpdateLifecycle("series:layoutlabels", function(t, e, i) {
    var n = ah(e).labelManager;
    i.updatedSeries.forEach(function(a) {
      n.addLabelsOfSeries(e.getViewOfSeriesModel(a));
    }), n.updateLayoutConfig(e), n.layout(e), n.processLabelsOverall();
  });
}
var O2 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.hasSymbolVisual = !0, e;
    }
    return t.prototype.getInitialData = function(e) {
      return iv(null, this, {
        useEncodeDefaulter: !0
      });
    }, t.prototype.getLegendIcon = function(e) {
      var i = new bt(), n = Te("line", 0, e.itemHeight / 2, e.itemWidth, 0, e.lineStyle.stroke, !1);
      i.add(n), n.setStyle(e.lineStyle);
      var a = this.getData().getVisual("symbol"), o = this.getData().getVisual("symbolRotate"), s = a === "none" ? "circle" : a, l = e.itemHeight * 0.8, u = Te(s, (e.itemWidth - l) / 2, (e.itemHeight - l) / 2, l, l, e.itemStyle.fill);
      i.add(u), u.setStyle(e.itemStyle);
      var h = e.iconRotate === "inherit" ? o : e.iconRotate || 0;
      return u.rotation = h * Math.PI / 180, u.setOrigin([e.itemWidth / 2, e.itemHeight / 2]), s.indexOf("empty") > -1 && (u.style.stroke = u.style.fill, u.style.fill = "#fff", u.style.lineWidth = 2), i;
    }, t.type = "series.line", t.dependencies = ["grid", "polar"], t.defaultOption = {
      // zlevel: 0,
      z: 3,
      coordinateSystem: "cartesian2d",
      legendHoverLink: !0,
      clip: !0,
      label: {
        position: "top"
      },
      // itemStyle: {
      // },
      endLabel: {
        show: !1,
        valueAnimation: !0,
        distance: 8
      },
      lineStyle: {
        width: 2,
        type: "solid"
      },
      emphasis: {
        scale: !0
      },
      // areaStyle: {
      // origin of areaStyle. Valid values:
      // `'auto'/null/undefined`: from axisLine to data
      // `'start'`: from min to data
      // `'end'`: from data to max
      // origin: 'auto'
      // },
      // false, 'start', 'end', 'middle'
      step: !1,
      // Disabled if step is true
      smooth: !1,
      smoothMonotone: null,
      symbol: "emptyCircle",
      symbolSize: 4,
      symbolRotate: null,
      showSymbol: !0,
      // `false`: follow the label interval strategy.
      // `true`: show all symbols.
      // `'auto'`: If possible, show all symbols, otherwise
      //           follow the label interval strategy.
      showAllSymbol: "auto",
      // Whether to connect break point.
      connectNulls: !1,
      // Sampling for large data. Can be: 'average', 'max', 'min', 'sum', 'lttb'.
      sampling: "none",
      animationEasing: "linear",
      // Disable progressive
      progressive: 0,
      hoverLayerThreshold: 1 / 0,
      universalTransition: {
        divideShape: "clone"
      },
      triggerLineEvent: !1
    }, t;
  }(er)
);
function uv(r, t) {
  var e = r.mapDimensionsAll("defaultedLabel"), i = e.length;
  if (i === 1) {
    var n = Ln(r, t, e[0]);
    return n != null ? n + "" : null;
  } else if (i) {
    for (var a = [], o = 0; o < e.length; o++)
      a.push(Ln(r, t, e[o]));
    return a.join(" ");
  }
}
function F1(r, t) {
  var e = r.mapDimensionsAll("defaultedLabel");
  if (!z(t))
    return t + "";
  for (var i = [], n = 0; n < e.length; n++) {
    var a = r.getDimensionIndex(e[n]);
    a >= 0 && i.push(t[a]);
  }
  return i.join(" ");
}
var hv = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n, a) {
      var o = r.call(this) || this;
      return o.updateData(e, i, n, a), o;
    }
    return t.prototype._createSymbol = function(e, i, n, a, o) {
      this.removeAll();
      var s = Te(e, -1, -1, 2, 2, null, o);
      s.attr({
        z2: 100,
        culling: !0,
        scaleX: a[0] / 2,
        scaleY: a[1] / 2
      }), s.drift = N2, this._symbolType = e, this.add(s);
    }, t.prototype.stopSymbolAnimation = function(e) {
      this.childAt(0).stopAnimation(null, e);
    }, t.prototype.getSymbolType = function() {
      return this._symbolType;
    }, t.prototype.getSymbolPath = function() {
      return this.childAt(0);
    }, t.prototype.highlight = function() {
      Ga(this.childAt(0));
    }, t.prototype.downplay = function() {
      Wa(this.childAt(0));
    }, t.prototype.setZ = function(e, i) {
      var n = this.childAt(0);
      n.zlevel = e, n.z = i;
    }, t.prototype.setDraggable = function(e, i) {
      var n = this.childAt(0);
      n.draggable = e, n.cursor = !i && e ? "move" : n.cursor;
    }, t.prototype.updateData = function(e, i, n, a) {
      this.silent = !1;
      var o = e.getItemVisual(i, "symbol") || "circle", s = e.hostModel, l = t.getSymbolSize(e, i), u = o !== this._symbolType, h = a && a.disableAnimation;
      if (u) {
        var f = e.getItemVisual(i, "symbolKeepAspect");
        this._createSymbol(o, e, i, l, f);
      } else {
        var v = this.childAt(0);
        v.silent = !1;
        var c = {
          scaleX: l[0] / 2,
          scaleY: l[1] / 2
        };
        h ? v.attr(c) : Nt(v, c, s, i), z0(v);
      }
      if (this._updateCommon(e, i, l, n, a), u) {
        var v = this.childAt(0);
        if (!h) {
          var c = {
            scaleX: this._sizeX,
            scaleY: this._sizeY,
            style: {
              // Always fadeIn. Because it has fadeOut animation when symbol is removed..
              opacity: v.style.opacity
            }
          };
          v.scaleX = v.scaleY = 0, v.style.opacity = 0, ue(v, c, s, i);
        }
      }
      h && this.childAt(0).stopAnimation("leave");
    }, t.prototype._updateCommon = function(e, i, n, a, o) {
      var s = this.childAt(0), l = e.hostModel, u, h, f, v, c, d, p, g, m;
      if (a && (u = a.emphasisItemStyle, h = a.blurItemStyle, f = a.selectItemStyle, v = a.focus, c = a.blurScope, p = a.labelStatesModels, g = a.hoverScale, m = a.cursorStyle, d = a.emphasisDisabled), !a || e.hasItemOption) {
        var y = a && a.itemModel ? a.itemModel : e.getItemModel(i), _ = y.getModel("emphasis");
        u = _.getModel("itemStyle").getItemStyle(), f = y.getModel(["select", "itemStyle"]).getItemStyle(), h = y.getModel(["blur", "itemStyle"]).getItemStyle(), v = _.get("focus"), c = _.get("blurScope"), d = _.get("disabled"), p = En(y), g = _.getShallow("scale"), m = y.getShallow("cursor");
      }
      var b = e.getItemVisual(i, "symbolRotate");
      s.attr("rotation", (b || 0) * Math.PI / 180 || 0);
      var x = El(e.getItemVisual(i, "symbolOffset"), n);
      x && (s.x = x[0], s.y = x[1]), m && s.attr("cursor", m);
      var S = e.getItemVisual(i, "style"), w = S.fill;
      if (s instanceof mr) {
        var T = s.style;
        s.useStyle(B({
          // TODO other properties like x, y ?
          image: T.image,
          x: T.x,
          y: T.y,
          width: T.width,
          height: T.height
        }, S));
      } else
        s.__isEmptyBrush ? s.useStyle(B({}, S)) : s.useStyle(S), s.style.decal = null, s.setColor(w, o && o.symbolInnerColor), s.style.strokeNoScale = !0;
      var A = e.getItemVisual(i, "liftZ"), L = this._z2;
      A != null ? L == null && (this._z2 = s.z2, s.z2 += A) : L != null && (s.z2 = L, this._z2 = null);
      var M = o && o.useNameLabel;
      ho(s, p, {
        labelFetcher: l,
        labelDataIndex: i,
        defaultText: C,
        inheritColor: w,
        defaultOpacity: S.opacity
      });
      function C(R) {
        return M ? e.getName(R) : uv(e, R);
      }
      this._sizeX = n[0] / 2, this._sizeY = n[1] / 2;
      var I = s.ensureState("emphasis");
      I.style = u, s.ensureState("select").style = f, s.ensureState("blur").style = h;
      var P = g == null || g === !0 ? Math.max(1.1, 3 / this._sizeY) : isFinite(g) && g > 0 ? +g : 1;
      I.scaleX = this._sizeX * P, I.scaleY = this._sizeY * P, this.setSymbolScale(1), Ua(this, v, c, d);
    }, t.prototype.setSymbolScale = function(e) {
      this.scaleX = this.scaleY = e;
    }, t.prototype.fadeOut = function(e, i, n) {
      var a = this.childAt(0), o = rt(this).dataIndex, s = n && n.animation;
      if (this.silent = a.silent = !0, n && n.fadeLabel) {
        var l = a.getTextContent();
        l && Hs(l, {
          style: {
            opacity: 0
          }
        }, i, {
          dataIndex: o,
          removeOpt: s,
          cb: function() {
            a.removeTextContent();
          }
        });
      } else
        a.removeTextContent();
      Hs(a, {
        style: {
          opacity: 0
        },
        scaleX: 0,
        scaleY: 0
      }, i, {
        dataIndex: o,
        cb: e,
        removeOpt: s
      });
    }, t.getSymbolSize = function(e, i) {
      return Qc(e.getItemVisual(i, "symbolSize"));
    }, t;
  }(bt)
);
function N2(r, t) {
  this.parent.drift(r, t);
}
function oh(r, t, e, i) {
  return t && !isNaN(t[0]) && !isNaN(t[1]) && !(i.isIgnore && i.isIgnore(e)) && !(i.clipShape && !i.clipShape.contain(t[0], t[1])) && r.getItemVisual(e, "symbol") !== "none";
}
function Lg(r) {
  return r != null && !U(r) && (r = {
    isIgnore: r
  }), r || {};
}
function Ig(r) {
  var t = r.hostModel, e = t.getModel("emphasis");
  return {
    emphasisItemStyle: e.getModel("itemStyle").getItemStyle(),
    blurItemStyle: t.getModel(["blur", "itemStyle"]).getItemStyle(),
    selectItemStyle: t.getModel(["select", "itemStyle"]).getItemStyle(),
    focus: e.get("focus"),
    blurScope: e.get("blurScope"),
    emphasisDisabled: e.get("disabled"),
    hoverScale: e.get("scale"),
    labelStatesModels: En(t),
    cursorStyle: t.get("cursor")
  };
}
var V1 = (
  /** @class */
  function() {
    function r(t) {
      this.group = new bt(), this._SymbolCtor = t || hv;
    }
    return r.prototype.updateData = function(t, e) {
      this._progressiveEls = null, e = Lg(e);
      var i = this.group, n = t.hostModel, a = this._data, o = this._SymbolCtor, s = e.disableAnimation, l = Ig(t), u = {
        disableAnimation: s
      }, h = e.getSymbolPoint || function(f) {
        return t.getItemLayout(f);
      };
      a || i.removeAll(), t.diff(a).add(function(f) {
        var v = h(f);
        if (oh(t, v, f, e)) {
          var c = new o(t, f, l, u);
          c.setPosition(v), t.setItemGraphicEl(f, c), i.add(c);
        }
      }).update(function(f, v) {
        var c = a.getItemGraphicEl(v), d = h(f);
        if (!oh(t, d, f, e)) {
          i.remove(c);
          return;
        }
        var p = t.getItemVisual(f, "symbol") || "circle", g = c && c.getSymbolType && c.getSymbolType();
        if (!c || g && g !== p)
          i.remove(c), c = new o(t, f, l, u), c.setPosition(d);
        else {
          c.updateData(t, f, l, u);
          var m = {
            x: d[0],
            y: d[1]
          };
          s ? c.attr(m) : Nt(c, m, n);
        }
        i.add(c), t.setItemGraphicEl(f, c);
      }).remove(function(f) {
        var v = a.getItemGraphicEl(f);
        v && v.fadeOut(function() {
          i.remove(v);
        }, n);
      }).execute(), this._getSymbolPoint = h, this._data = t;
    }, r.prototype.updateLayout = function() {
      var t = this, e = this._data;
      e && e.eachItemGraphicEl(function(i, n) {
        var a = t._getSymbolPoint(n);
        i.setPosition(a), i.markRedraw();
      });
    }, r.prototype.incrementalPrepareUpdate = function(t) {
      this._seriesScope = Ig(t), this._data = null, this.group.removeAll();
    }, r.prototype.incrementalUpdate = function(t, e, i) {
      this._progressiveEls = [], i = Lg(i);
      function n(l) {
        l.isGroup || (l.incremental = !0, l.ensureState("emphasis").hoverLayer = !0);
      }
      for (var a = t.start; a < t.end; a++) {
        var o = e.getItemLayout(a);
        if (oh(e, o, a, i)) {
          var s = new this._SymbolCtor(e, a, this._seriesScope);
          s.traverse(n), s.setPosition(o), this.group.add(s), e.setItemGraphicEl(a, s), this._progressiveEls.push(s);
        }
      }
    }, r.prototype.eachRendered = function(t) {
      uo(this._progressiveEls || this.group, t);
    }, r.prototype.remove = function(t) {
      var e = this.group, i = this._data;
      i && t ? i.eachItemGraphicEl(function(n) {
        n.fadeOut(function() {
          e.remove(n);
        }, i.hostModel);
      }) : e.removeAll();
    }, r;
  }()
);
function H1(r, t, e) {
  var i = r.getBaseAxis(), n = r.getOtherAxis(i), a = B2(n, e), o = i.dim, s = n.dim, l = t.mapDimension(s), u = t.mapDimension(o), h = s === "x" || s === "radius" ? 1 : 0, f = $(r.dimensions, function(d) {
    return t.mapDimension(d);
  }), v = !1, c = t.getCalculationInfo("stackResultDimension");
  return Ni(
    t,
    f[0]
    /* , dims[1] */
  ) && (v = !0, f[0] = c), Ni(
    t,
    f[1]
    /* , dims[0] */
  ) && (v = !0, f[1] = c), {
    dataDimsForPoint: f,
    valueStart: a,
    valueAxisDim: s,
    baseAxisDim: o,
    stacked: !!v,
    valueDim: l,
    baseDim: u,
    baseDataOffset: h,
    stackedOverDimension: t.getCalculationInfo("stackedOverDimension")
  };
}
function B2(r, t) {
  var e = 0, i = r.scale.getExtent();
  return t === "start" ? e = i[0] : t === "end" ? e = i[1] : mt(t) && !isNaN(t) ? e = t : i[0] > 0 ? e = i[0] : i[1] < 0 && (e = i[1]), e;
}
function $1(r, t, e, i) {
  var n = NaN;
  r.stacked && (n = e.get(e.getCalculationInfo("stackedOverDimension"), i)), isNaN(n) && (n = r.valueStart);
  var a = r.baseDataOffset, o = [];
  return o[a] = e.get(r.baseDim, i), o[1 - a] = n, t.dataToPoint(o);
}
function z2(r, t) {
  var e = [];
  return t.diff(r).add(function(i) {
    e.push({
      cmd: "+",
      idx: i
    });
  }).update(function(i, n) {
    e.push({
      cmd: "=",
      idx: n,
      idx1: i
    });
  }).remove(function(i) {
    e.push({
      cmd: "-",
      idx: i
    });
  }).execute(), e;
}
function F2(r, t, e, i, n, a, o, s) {
  for (var l = z2(r, t), u = [], h = [], f = [], v = [], c = [], d = [], p = [], g = H1(n, t, o), m = r.getLayout("points") || [], y = t.getLayout("points") || [], _ = 0; _ < l.length; _++) {
    var b = l[_], x = !0, S = void 0, w = void 0;
    switch (b.cmd) {
      case "=":
        S = b.idx * 2, w = b.idx1 * 2;
        var T = m[S], A = m[S + 1], L = y[w], M = y[w + 1];
        (isNaN(T) || isNaN(A)) && (T = L, A = M), u.push(T, A), h.push(L, M), f.push(e[S], e[S + 1]), v.push(i[w], i[w + 1]), p.push(t.getRawIndex(b.idx1));
        break;
      case "+":
        var C = b.idx, I = g.dataDimsForPoint, P = n.dataToPoint([t.get(I[0], C), t.get(I[1], C)]);
        w = C * 2, u.push(P[0], P[1]), h.push(y[w], y[w + 1]);
        var R = $1(g, n, t, C);
        f.push(R[0], R[1]), v.push(i[w], i[w + 1]), p.push(t.getRawIndex(C));
        break;
      case "-":
        x = !1;
    }
    x && (c.push(b), d.push(d.length));
  }
  d.sort(function(dt, Xt) {
    return p[dt] - p[Xt];
  });
  for (var k = u.length, F = ur(k), N = ur(k), E = ur(k), Y = ur(k), V = [], _ = 0; _ < d.length; _++) {
    var J = d[_], st = _ * 2, vt = J * 2;
    F[st] = u[vt], F[st + 1] = u[vt + 1], N[st] = h[vt], N[st + 1] = h[vt + 1], E[st] = f[vt], E[st + 1] = f[vt + 1], Y[st] = v[vt], Y[st + 1] = v[vt + 1], V[_] = c[J];
  }
  return {
    current: F,
    next: N,
    stackedOnCurrent: E,
    stackedOnNext: Y,
    status: V
  };
}
var Ar = Math.min, Dr = Math.max;
function Ai(r, t) {
  return isNaN(r) || isNaN(t);
}
function kf(r, t, e, i, n, a, o, s, l) {
  for (var u, h, f, v, c, d, p = e, g = 0; g < i; g++) {
    var m = t[p * 2], y = t[p * 2 + 1];
    if (p >= n || p < 0)
      break;
    if (Ai(m, y)) {
      if (l) {
        p += a;
        continue;
      }
      break;
    }
    if (p === e)
      r[a > 0 ? "moveTo" : "lineTo"](m, y), f = m, v = y;
    else {
      var _ = m - u, b = y - h;
      if (_ * _ + b * b < 0.5) {
        p += a;
        continue;
      }
      if (o > 0) {
        for (var x = p + a, S = t[x * 2], w = t[x * 2 + 1]; S === m && w === y && g < i; )
          g++, x += a, p += a, S = t[x * 2], w = t[x * 2 + 1], m = t[p * 2], y = t[p * 2 + 1], _ = m - u, b = y - h;
        var T = g + 1;
        if (l)
          for (; Ai(S, w) && T < i; )
            T++, x += a, S = t[x * 2], w = t[x * 2 + 1];
        var A = 0.5, L = 0, M = 0, C = void 0, I = void 0;
        if (T >= i || Ai(S, w))
          c = m, d = y;
        else {
          L = S - u, M = w - h;
          var P = m - u, R = S - m, k = y - h, F = w - y, N = void 0, E = void 0;
          if (s === "x") {
            N = Math.abs(P), E = Math.abs(R);
            var Y = L > 0 ? 1 : -1;
            c = m - Y * N * o, d = y, C = m + Y * E * o, I = y;
          } else if (s === "y") {
            N = Math.abs(k), E = Math.abs(F);
            var V = M > 0 ? 1 : -1;
            c = m, d = y - V * N * o, C = m, I = y + V * E * o;
          } else
            N = Math.sqrt(P * P + k * k), E = Math.sqrt(R * R + F * F), A = E / (E + N), c = m - L * o * (1 - A), d = y - M * o * (1 - A), C = m + L * o * A, I = y + M * o * A, C = Ar(C, Dr(S, m)), I = Ar(I, Dr(w, y)), C = Dr(C, Ar(S, m)), I = Dr(I, Ar(w, y)), L = C - m, M = I - y, c = m - L * N / E, d = y - M * N / E, c = Ar(c, Dr(u, m)), d = Ar(d, Dr(h, y)), c = Dr(c, Ar(u, m)), d = Dr(d, Ar(h, y)), L = m - c, M = y - d, C = m + L * E / N, I = y + M * E / N;
        }
        r.bezierCurveTo(f, v, c, d, m, y), f = C, v = I;
      } else
        r.lineTo(m, y);
    }
    u = m, h = y, p += a;
  }
  return g;
}
var G1 = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
      this.smooth = 0, this.smoothConstraint = !0;
    }
    return r;
  }()
), V2 = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "ec-polyline", i;
    }
    return t.prototype.getDefaultStyle = function() {
      return {
        stroke: "#000",
        fill: null
      };
    }, t.prototype.getDefaultShape = function() {
      return new G1();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.points, a = 0, o = n.length / 2;
      if (i.connectNulls) {
        for (; o > 0 && Ai(n[o * 2 - 2], n[o * 2 - 1]); o--)
          ;
        for (; a < o && Ai(n[a * 2], n[a * 2 + 1]); a++)
          ;
      }
      for (; a < o; )
        a += kf(e, n, a, o, o, 1, i.smooth, i.smoothMonotone, i.connectNulls) + 1;
    }, t.prototype.getPointOn = function(e, i) {
      this.path || (this.createPathProxy(), this.buildPath(this.path, this.shape));
      for (var n = this.path, a = n.data, o = $r.CMD, s, l, u = i === "x", h = [], f = 0; f < a.length; ) {
        var v = a[f++], c = void 0, d = void 0, p = void 0, g = void 0, m = void 0, y = void 0, _ = void 0;
        switch (v) {
          case o.M:
            s = a[f++], l = a[f++];
            break;
          case o.L:
            if (c = a[f++], d = a[f++], _ = u ? (e - s) / (c - s) : (e - l) / (d - l), _ <= 1 && _ >= 0) {
              var b = u ? (d - l) * _ + l : (c - s) * _ + s;
              return u ? [e, b] : [b, e];
            }
            s = c, l = d;
            break;
          case o.C:
            c = a[f++], d = a[f++], p = a[f++], g = a[f++], m = a[f++], y = a[f++];
            var x = u ? Ls(s, c, p, m, e, h) : Ls(l, d, g, y, e, h);
            if (x > 0)
              for (var S = 0; S < x; S++) {
                var w = h[S];
                if (w <= 1 && w >= 0) {
                  var b = u ? Dt(l, d, g, y, w) : Dt(s, c, p, m, w);
                  return u ? [e, b] : [b, e];
                }
              }
            s = m, l = y;
            break;
        }
      }
    }, t;
  }(ft)
), H2 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  }(G1)
), $2 = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "ec-polygon", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new H2();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.points, a = i.stackedOnPoints, o = 0, s = n.length / 2, l = i.smoothMonotone;
      if (i.connectNulls) {
        for (; s > 0 && Ai(n[s * 2 - 2], n[s * 2 - 1]); s--)
          ;
        for (; o < s && Ai(n[o * 2], n[o * 2 + 1]); o++)
          ;
      }
      for (; o < s; ) {
        var u = kf(e, n, o, s, s, 1, i.smooth, l, i.connectNulls);
        kf(e, a, o + u - 1, u, s, -1, i.stackedOnSmooth, l, i.connectNulls), o += u + 1, e.closePath();
      }
    }, t;
  }(ft)
);
function W1(r, t, e, i, n) {
  var a = r.getArea(), o = a.x, s = a.y, l = a.width, u = a.height, h = e.get(["lineStyle", "width"]) || 0;
  o -= h / 2, s -= h / 2, l += h, u += h, l = Math.ceil(l), o !== Math.floor(o) && (o = Math.floor(o), l++);
  var f = new _t({
    shape: {
      x: o,
      y: s,
      width: l,
      height: u
    }
  });
  if (t) {
    var v = r.getBaseAxis(), c = v.isHorizontal(), d = v.inverse;
    c ? (d && (f.shape.x += l), f.shape.width = 0) : (d || (f.shape.y += u), f.shape.height = 0);
    var p = X(n) ? function(g) {
      n(g, f);
    } : null;
    ue(f, {
      shape: {
        width: l,
        height: u,
        x: o,
        y: s
      }
    }, e, null, i, p);
  }
  return f;
}
function U1(r, t, e) {
  var i = r.getArea(), n = Ct(i.r0, 1), a = Ct(i.r, 1), o = new kn({
    shape: {
      cx: Ct(r.cx, 1),
      cy: Ct(r.cy, 1),
      r0: n,
      r: a,
      startAngle: i.startAngle,
      endAngle: i.endAngle,
      clockwise: i.clockwise
    }
  });
  if (t) {
    var s = r.getBaseAxis().dim === "angle";
    s ? o.shape.endAngle = i.startAngle : o.shape.r = n, ue(o, {
      shape: {
        endAngle: i.endAngle,
        r: a
      }
    }, e);
  }
  return o;
}
function G2(r, t, e, i, n) {
  if (r) {
    if (r.type === "polar")
      return U1(r, t, e);
    if (r.type === "cartesian2d")
      return W1(r, t, e, i, n);
  } else return null;
  return null;
}
function Fl(r, t) {
  return r.type === t;
}
function Pg(r, t) {
  if (r.length === t.length) {
    for (var e = 0; e < r.length; e++)
      if (r[e] !== t[e])
        return;
    return !0;
  }
}
function Rg(r) {
  for (var t = 1 / 0, e = 1 / 0, i = -1 / 0, n = -1 / 0, a = 0; a < r.length; ) {
    var o = r[a++], s = r[a++];
    isNaN(o) || (t = Math.min(o, t), i = Math.max(o, i)), isNaN(s) || (e = Math.min(s, e), n = Math.max(s, n));
  }
  return [[t, e], [i, n]];
}
function kg(r, t) {
  var e = Rg(r), i = e[0], n = e[1], a = Rg(t), o = a[0], s = a[1];
  return Math.max(Math.abs(i[0] - o[0]), Math.abs(i[1] - o[1]), Math.abs(n[0] - s[0]), Math.abs(n[1] - s[1]));
}
function Eg(r) {
  return mt(r) ? r : r ? 0.5 : 0;
}
function W2(r, t, e) {
  if (!e.valueDim)
    return [];
  for (var i = t.count(), n = ur(i * 2), a = 0; a < i; a++) {
    var o = $1(e, r, t, a);
    n[a * 2] = o[0], n[a * 2 + 1] = o[1];
  }
  return n;
}
function Lr(r, t, e, i, n) {
  var a = e.getBaseAxis(), o = a.dim === "x" || a.dim === "radius" ? 0 : 1, s = [], l = 0, u = [], h = [], f = [], v = [];
  if (n) {
    for (l = 0; l < r.length; l += 2) {
      var c = t || r;
      !isNaN(c[l]) && !isNaN(c[l + 1]) && v.push(r[l], r[l + 1]);
    }
    r = v;
  }
  for (l = 0; l < r.length - 2; l += 2)
    switch (f[0] = r[l + 2], f[1] = r[l + 3], h[0] = r[l], h[1] = r[l + 1], s.push(h[0], h[1]), i) {
      case "end":
        u[o] = f[o], u[1 - o] = h[1 - o], s.push(u[0], u[1]);
        break;
      case "middle":
        var d = (h[o] + f[o]) / 2, p = [];
        u[o] = p[o] = d, u[1 - o] = h[1 - o], p[1 - o] = f[1 - o], s.push(u[0], u[1]), s.push(p[0], p[1]);
        break;
      default:
        u[o] = h[o], u[1 - o] = f[1 - o], s.push(u[0], u[1]);
    }
  return s.push(r[l++], r[l++]), s;
}
function U2(r, t) {
  var e = [], i = r.length, n, a;
  function o(h, f, v) {
    var c = h.coord, d = (v - c) / (f.coord - c), p = $x(d, [h.color, f.color]);
    return {
      coord: v,
      color: p
    };
  }
  for (var s = 0; s < i; s++) {
    var l = r[s], u = l.coord;
    if (u < 0)
      n = l;
    else if (u > t) {
      a ? e.push(o(a, l, t)) : n && e.push(o(n, l, 0), o(n, l, t));
      break;
    } else
      n && (e.push(o(n, l, 0)), n = null), e.push(l), a = l;
  }
  return e;
}
function Y2(r, t, e) {
  var i = r.getVisual("visualMeta");
  if (!(!i || !i.length || !r.count()) && t.type === "cartesian2d") {
    for (var n, a, o = i.length - 1; o >= 0; o--) {
      var s = r.getDimensionInfo(i[o].dimension);
      if (n = s && s.coordDim, n === "x" || n === "y") {
        a = i[o];
        break;
      }
    }
    if (a) {
      var l = t.getAxis(n), u = $(a.stops, function(_) {
        return {
          coord: l.toGlobalCoord(l.dataToCoord(_.value)),
          color: _.color
        };
      }), h = u.length, f = a.outerColors.slice();
      h && u[0].coord > u[h - 1].coord && (u.reverse(), f.reverse());
      var v = U2(u, n === "x" ? e.getWidth() : e.getHeight()), c = v.length;
      if (!c && h)
        return u[0].coord < 0 ? f[1] ? f[1] : u[h - 1].color : f[0] ? f[0] : u[0].color;
      var d = 10, p = v[0].coord - d, g = v[c - 1].coord + d, m = g - p;
      if (m < 1e-3)
        return "transparent";
      D(v, function(_) {
        _.offset = (_.coord - p) / m;
      }), v.push({
        // NOTE: inRangeStopLen may still be 0 if stoplen is zero.
        offset: c ? v[c - 1].offset : 0.5,
        color: f[1] || "transparent"
      }), v.unshift({
        offset: c ? v[0].offset : 0.5,
        color: f[0] || "transparent"
      });
      var y = new Pc(0, 0, 0, 0, v, !0);
      return y[n] = p, y[n + "2"] = g, y;
    }
  }
}
function X2(r, t, e) {
  var i = r.get("showAllSymbol"), n = i === "auto";
  if (!(i && !n)) {
    var a = e.getAxesByScale("ordinal")[0];
    if (a && !(n && Z2(a, t))) {
      var o = t.mapDimension(a.dim), s = {};
      return D(a.getViewLabels(), function(l) {
        var u = a.scale.getRawOrdinalNumber(l.tickValue);
        s[u] = 1;
      }), function(l) {
        return !s.hasOwnProperty(t.get(o, l));
      };
    }
  }
}
function Z2(r, t) {
  var e = r.getExtent(), i = Math.abs(e[1] - e[0]) / r.scale.count();
  isNaN(i) && (i = 0);
  for (var n = t.count(), a = Math.max(1, Math.round(n / 5)), o = 0; o < n; o += a)
    if (hv.getSymbolSize(
      t,
      o
      // Only for cartesian, where `isHorizontal` exists.
    )[r.isHorizontal() ? 1 : 0] * 1.5 > i)
      return !1;
  return !0;
}
function q2(r, t) {
  return isNaN(r) || isNaN(t);
}
function K2(r) {
  for (var t = r.length / 2; t > 0 && q2(r[t * 2 - 2], r[t * 2 - 1]); t--)
    ;
  return t - 1;
}
function Og(r, t) {
  return [r[t * 2], r[t * 2 + 1]];
}
function Q2(r, t, e) {
  for (var i = r.length / 2, n = e === "x" ? 0 : 1, a, o, s = 0, l = -1, u = 0; u < i; u++)
    if (o = r[u * 2 + n], !(isNaN(o) || isNaN(r[u * 2 + 1 - n]))) {
      if (u === 0) {
        a = o;
        continue;
      }
      if (a <= t && o >= t || a >= t && o <= t) {
        l = u;
        break;
      }
      s = u, a = o;
    }
  return {
    range: [s, l],
    t: (t - a) / (o - a)
  };
}
function Y1(r) {
  if (r.get(["endLabel", "show"]))
    return !0;
  for (var t = 0; t < ie.length; t++)
    if (r.get([ie[t], "endLabel", "show"]))
      return !0;
  return !1;
}
function sh(r, t, e, i) {
  if (Fl(t, "cartesian2d")) {
    var n = i.getModel("endLabel"), a = n.get("valueAnimation"), o = i.getData(), s = {
      lastFrameIndex: 0
    }, l = Y1(i) ? function(c, d) {
      r._endLabelOnDuring(c, d, o, s, a, n, t);
    } : null, u = t.getBaseAxis().isHorizontal(), h = W1(t, e, i, function() {
      var c = r._endLabel;
      c && e && s.originalX != null && c.attr({
        x: s.originalX,
        y: s.originalY
      });
    }, l);
    if (!i.get("clip", !0)) {
      var f = h.shape, v = Math.max(f.width, f.height);
      u ? (f.y -= v, f.height += v * 2) : (f.x -= v, f.width += v * 2);
    }
    return l && l(1, h), h;
  } else
    return U1(t, e, i);
}
function j2(r, t) {
  var e = t.getBaseAxis(), i = e.isHorizontal(), n = e.inverse, a = i ? n ? "right" : "left" : "center", o = i ? "middle" : n ? "top" : "bottom";
  return {
    normal: {
      align: r.get("align") || a,
      verticalAlign: r.get("verticalAlign") || o
    }
  };
}
var J2 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.init = function() {
      var e = new bt(), i = new V1();
      this.group.add(i.group), this._symbolDraw = i, this._lineGroup = e, this._changePolyState = W(this._changePolyState, this);
    }, t.prototype.render = function(e, i, n) {
      var a = e.coordinateSystem, o = this.group, s = e.getData(), l = e.getModel("lineStyle"), u = e.getModel("areaStyle"), h = s.getLayout("points") || [], f = a.type === "polar", v = this._coordSys, c = this._symbolDraw, d = this._polyline, p = this._polygon, g = this._lineGroup, m = !i.ssr && e.get("animation"), y = !u.isEmpty(), _ = u.get("origin"), b = H1(a, s, _), x = y && W2(a, s, b), S = e.get("showSymbol"), w = e.get("connectNulls"), T = S && !f && X2(e, s, a), A = this._data;
      A && A.eachItemGraphicEl(function(dt, Xt) {
        dt.__temp && (o.remove(dt), A.setItemGraphicEl(Xt, null));
      }), S || c.remove(), o.add(g);
      var L = f ? !1 : e.get("step"), M;
      a && a.getArea && e.get("clip", !0) && (M = a.getArea(), M.width != null ? (M.x -= 0.1, M.y -= 0.1, M.width += 0.2, M.height += 0.2) : M.r0 && (M.r0 -= 0.5, M.r += 0.5)), this._clipShapeForSymbol = M;
      var C = Y2(s, a, n) || s.getVisual("style")[s.getVisual("drawType")];
      if (!(d && v.type === a.type && L === this._step))
        S && c.updateData(s, {
          isIgnore: T,
          clipShape: M,
          disableAnimation: !0,
          getSymbolPoint: function(dt) {
            return [h[dt * 2], h[dt * 2 + 1]];
          }
        }), m && this._initSymbolLabelAnimation(s, a, M), L && (x && (x = Lr(x, h, a, L, w)), h = Lr(h, null, a, L, w)), d = this._newPolyline(h), y ? p = this._newPolygon(h, x) : p && (g.remove(p), p = this._polygon = null), f || this._initOrUpdateEndLabel(e, a, ki(C)), g.setClipPath(sh(this, a, !0, e));
      else {
        y && !p ? p = this._newPolygon(h, x) : p && !y && (g.remove(p), p = this._polygon = null), f || this._initOrUpdateEndLabel(e, a, ki(C));
        var I = g.getClipPath();
        if (I) {
          var P = sh(this, a, !1, e);
          ue(I, {
            shape: P.shape
          }, e);
        } else
          g.setClipPath(sh(this, a, !0, e));
        S && c.updateData(s, {
          isIgnore: T,
          clipShape: M,
          disableAnimation: !0,
          getSymbolPoint: function(dt) {
            return [h[dt * 2], h[dt * 2 + 1]];
          }
        }), (!Pg(this._stackedOnPoints, x) || !Pg(this._points, h)) && (m ? this._doUpdateAnimation(s, x, a, n, L, _, w) : (L && (x && (x = Lr(x, h, a, L, w)), h = Lr(h, null, a, L, w)), d.setShape({
          points: h
        }), p && p.setShape({
          points: h,
          stackedOnPoints: x
        })));
      }
      var R = e.getModel("emphasis"), k = R.get("focus"), F = R.get("blurScope"), N = R.get("disabled");
      if (d.useStyle(ut(
        // Use color in lineStyle first
        l.getLineStyle(),
        {
          fill: "none",
          stroke: C,
          lineJoin: "bevel"
        }
      )), hf(d, e, "lineStyle"), d.style.lineWidth > 0 && e.get(["emphasis", "lineStyle", "width"]) === "bolder") {
        var E = d.getState("emphasis").style;
        E.lineWidth = +d.style.lineWidth + 1;
      }
      rt(d).seriesIndex = e.seriesIndex, Ua(d, k, F, N);
      var Y = Eg(e.get("smooth")), V = e.get("smoothMonotone");
      if (d.setShape({
        smooth: Y,
        smoothMonotone: V,
        connectNulls: w
      }), p) {
        var J = s.getCalculationInfo("stackedOnSeries"), st = 0;
        p.useStyle(ut(u.getAreaStyle(), {
          fill: C,
          opacity: 0.7,
          lineJoin: "bevel",
          decal: s.getVisual("style").decal
        })), J && (st = Eg(J.get("smooth"))), p.setShape({
          smooth: Y,
          stackedOnSmooth: st,
          smoothMonotone: V,
          connectNulls: w
        }), hf(p, e, "areaStyle"), rt(p).seriesIndex = e.seriesIndex, Ua(p, k, F, N);
      }
      var vt = this._changePolyState;
      s.eachItemGraphicEl(function(dt) {
        dt && (dt.onHoverStateChange = vt);
      }), this._polyline.onHoverStateChange = vt, this._data = s, this._coordSys = a, this._stackedOnPoints = x, this._points = h, this._step = L, this._valueOrigin = _, e.get("triggerLineEvent") && (this.packEventData(e, d), p && this.packEventData(e, p));
    }, t.prototype.packEventData = function(e, i) {
      rt(i).eventData = {
        componentType: "series",
        componentSubType: "line",
        componentIndex: e.componentIndex,
        seriesIndex: e.seriesIndex,
        seriesName: e.name,
        seriesType: "line"
      };
    }, t.prototype.highlight = function(e, i, n, a) {
      var o = e.getData(), s = Ri(o, a);
      if (this._changePolyState("emphasis"), !(s instanceof Array) && s != null && s >= 0) {
        var l = o.getLayout("points"), u = o.getItemGraphicEl(s);
        if (!u) {
          var h = l[s * 2], f = l[s * 2 + 1];
          if (isNaN(h) || isNaN(f) || this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(h, f))
            return;
          var v = e.get("zlevel") || 0, c = e.get("z") || 0;
          u = new hv(o, s), u.x = h, u.y = f, u.setZ(v, c);
          var d = u.getSymbolPath().getTextContent();
          d && (d.zlevel = v, d.z = c, d.z2 = this._polyline.z2 + 1), u.__temp = !0, o.setItemGraphicEl(s, u), u.stopSymbolAnimation(!0), this.group.add(u);
        }
        u.highlight();
      } else
        ze.prototype.highlight.call(this, e, i, n, a);
    }, t.prototype.downplay = function(e, i, n, a) {
      var o = e.getData(), s = Ri(o, a);
      if (this._changePolyState("normal"), s != null && s >= 0) {
        var l = o.getItemGraphicEl(s);
        l && (l.__temp ? (o.setItemGraphicEl(s, null), this.group.remove(l)) : l.downplay());
      } else
        ze.prototype.downplay.call(this, e, i, n, a);
    }, t.prototype._changePolyState = function(e) {
      var i = this._polygon;
      Wd(this._polyline, e), i && Wd(i, e);
    }, t.prototype._newPolyline = function(e) {
      var i = this._polyline;
      return i && this._lineGroup.remove(i), i = new V2({
        shape: {
          points: e
        },
        segmentIgnoreThreshold: 2,
        z2: 10
      }), this._lineGroup.add(i), this._polyline = i, i;
    }, t.prototype._newPolygon = function(e, i) {
      var n = this._polygon;
      return n && this._lineGroup.remove(n), n = new $2({
        shape: {
          points: e,
          stackedOnPoints: i
        },
        segmentIgnoreThreshold: 2
      }), this._lineGroup.add(n), this._polygon = n, n;
    }, t.prototype._initSymbolLabelAnimation = function(e, i, n) {
      var a, o, s = i.getBaseAxis(), l = s.inverse;
      i.type === "cartesian2d" ? (a = s.isHorizontal(), o = !1) : i.type === "polar" && (a = s.dim === "angle", o = !0);
      var u = e.hostModel, h = u.get("animationDuration");
      X(h) && (h = h(null));
      var f = u.get("animationDelay") || 0, v = X(f) ? f(null) : f;
      e.eachItemGraphicEl(function(c, d) {
        var p = c;
        if (p) {
          var g = [c.x, c.y], m = void 0, y = void 0, _ = void 0;
          if (n)
            if (o) {
              var b = n, x = i.pointToCoord(g);
              a ? (m = b.startAngle, y = b.endAngle, _ = -x[1] / 180 * Math.PI) : (m = b.r0, y = b.r, _ = x[0]);
            } else {
              var S = n;
              a ? (m = S.x, y = S.x + S.width, _ = c.x) : (m = S.y + S.height, y = S.y, _ = c.y);
            }
          var w = y === m ? 0 : (_ - m) / (y - m);
          l && (w = 1 - w);
          var T = X(f) ? f(d) : h * w + v, A = p.getSymbolPath(), L = A.getTextContent();
          p.attr({
            scaleX: 0,
            scaleY: 0
          }), p.animateTo({
            scaleX: 1,
            scaleY: 1
          }, {
            duration: 200,
            setToFinal: !0,
            delay: T
          }), L && L.animateFrom({
            style: {
              opacity: 0
            }
          }, {
            duration: 300,
            delay: T
          }), A.disableLabelAnimation = !0;
        }
      });
    }, t.prototype._initOrUpdateEndLabel = function(e, i, n) {
      var a = e.getModel("endLabel");
      if (Y1(e)) {
        var o = e.getData(), s = this._polyline, l = o.getLayout("points");
        if (!l) {
          s.removeTextContent(), this._endLabel = null;
          return;
        }
        var u = this._endLabel;
        u || (u = this._endLabel = new At({
          z2: 200
          // should be higher than item symbol
        }), u.ignoreClip = !0, s.setTextContent(this._endLabel), s.disableLabelAnimation = !0);
        var h = K2(l);
        h >= 0 && (ho(s, En(e, "endLabel"), {
          inheritColor: n,
          labelFetcher: e,
          labelDataIndex: h,
          defaultText: function(f, v, c) {
            return c != null ? F1(o, c) : uv(o, f);
          },
          enableTextSetter: !0
        }, j2(a, i)), s.textConfig.position = null);
      } else this._endLabel && (this._polyline.removeTextContent(), this._endLabel = null);
    }, t.prototype._endLabelOnDuring = function(e, i, n, a, o, s, l) {
      var u = this._endLabel, h = this._polyline;
      if (u) {
        e < 1 && a.originalX == null && (a.originalX = u.x, a.originalY = u.y);
        var f = n.getLayout("points"), v = n.hostModel, c = v.get("connectNulls"), d = s.get("precision"), p = s.get("distance") || 0, g = l.getBaseAxis(), m = g.isHorizontal(), y = g.inverse, _ = i.shape, b = y ? m ? _.x : _.y + _.height : m ? _.x + _.width : _.y, x = (m ? p : 0) * (y ? -1 : 1), S = (m ? 0 : -p) * (y ? -1 : 1), w = m ? "x" : "y", T = Q2(f, b, w), A = T.range, L = A[1] - A[0], M = void 0;
        if (L >= 1) {
          if (L > 1 && !c) {
            var C = Og(f, A[0]);
            u.attr({
              x: C[0] + x,
              y: C[1] + S
            }), o && (M = v.getRawValue(A[0]));
          } else {
            var C = h.getPointOn(b, w);
            C && u.attr({
              x: C[0] + x,
              y: C[1] + S
            });
            var I = v.getRawValue(A[0]), P = v.getRawValue(A[1]);
            o && (M = c0(n, d, I, P, T.t));
          }
          a.lastFrameIndex = A[0];
        } else {
          var R = e === 1 || a.lastFrameIndex > 0 ? A[0] : 0, C = Og(f, R);
          o && (M = v.getRawValue(R)), u.attr({
            x: C[0] + x,
            y: C[1] + S
          });
        }
        if (o) {
          var k = On(u);
          typeof k.setLabelText == "function" && k.setLabelText(M);
        }
      }
    }, t.prototype._doUpdateAnimation = function(e, i, n, a, o, s, l) {
      var u = this._polyline, h = this._polygon, f = e.hostModel, v = F2(this._data, e, this._stackedOnPoints, i, this._coordSys, n, this._valueOrigin), c = v.current, d = v.stackedOnCurrent, p = v.next, g = v.stackedOnNext;
      if (o && (d = Lr(v.stackedOnCurrent, v.current, n, o, l), c = Lr(v.current, null, n, o, l), g = Lr(v.stackedOnNext, v.next, n, o, l), p = Lr(v.next, null, n, o, l)), kg(c, p) > 3e3 || h && kg(d, g) > 3e3) {
        u.stopAnimation(), u.setShape({
          points: p
        }), h && (h.stopAnimation(), h.setShape({
          points: p,
          stackedOnPoints: g
        }));
        return;
      }
      u.shape.__points = v.current, u.shape.points = c;
      var m = {
        shape: {
          points: p
        }
      };
      v.current !== c && (m.shape.__points = v.next), u.stopAnimation(), Nt(u, m, f), h && (h.setShape({
        // Reuse the points with polyline.
        points: c,
        stackedOnPoints: d
      }), h.stopAnimation(), Nt(h, {
        shape: {
          stackedOnPoints: g
        }
      }, f), u.shape.points !== h.shape.points && (h.shape.points = u.shape.points));
      for (var y = [], _ = v.status, b = 0; b < _.length; b++) {
        var x = _[b].cmd;
        if (x === "=") {
          var S = e.getItemGraphicEl(_[b].idx1);
          S && y.push({
            el: S,
            ptIdx: b
            // Index of points
          });
        }
      }
      u.animators && u.animators.length && u.animators[0].during(function() {
        h && h.dirtyShape();
        for (var w = u.shape.__points, T = 0; T < y.length; T++) {
          var A = y[T].el, L = y[T].ptIdx * 2;
          A.x = w[L], A.y = w[L + 1], A.markRedraw();
        }
      });
    }, t.prototype.remove = function(e) {
      var i = this.group, n = this._data;
      this._lineGroup.removeAll(), this._symbolDraw.remove(!0), n && n.eachItemGraphicEl(function(a, o) {
        a.__temp && (i.remove(a), n.setItemGraphicEl(o, null));
      }), this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._endLabel = this._data = null;
    }, t.type = "line", t;
  }(ze)
);
function tI(r, t) {
  return {
    seriesType: r,
    plan: qc(),
    reset: function(e) {
      var i = e.getData(), n = e.coordinateSystem;
      if (e.pipelineContext, !!n) {
        var a = $(n.dimensions, function(f) {
          return i.mapDimension(f);
        }).slice(0, 2), o = a.length, s = i.getCalculationInfo("stackResultDimension");
        Ni(i, a[0]) && (a[0] = s), Ni(i, a[1]) && (a[1] = s);
        var l = i.getStore(), u = i.getDimensionIndex(a[0]), h = i.getDimensionIndex(a[1]);
        return o && {
          progress: function(f, v) {
            for (var c = f.end - f.start, d = ur(c * o), p = [], g = [], m = f.start, y = 0; m < f.end; m++) {
              var _ = void 0;
              if (o === 1) {
                var b = l.get(u, m);
                _ = n.dataToPoint(b, null, g);
              } else
                p[0] = l.get(u, m), p[1] = l.get(h, m), _ = n.dataToPoint(p, null, g);
              d[y++] = _[0], d[y++] = _[1];
            }
            v.setLayout("points", d);
          }
        };
      }
    }
  };
}
var eI = {
  average: function(r) {
    for (var t = 0, e = 0, i = 0; i < r.length; i++)
      isNaN(r[i]) || (t += r[i], e++);
    return e === 0 ? NaN : t / e;
  },
  sum: function(r) {
    for (var t = 0, e = 0; e < r.length; e++)
      t += r[e] || 0;
    return t;
  },
  max: function(r) {
    for (var t = -1 / 0, e = 0; e < r.length; e++)
      r[e] > t && (t = r[e]);
    return isFinite(t) ? t : NaN;
  },
  min: function(r) {
    for (var t = 1 / 0, e = 0; e < r.length; e++)
      r[e] < t && (t = r[e]);
    return isFinite(t) ? t : NaN;
  },
  // TODO
  // Median
  nearest: function(r) {
    return r[0];
  }
}, rI = function(r) {
  return Math.round(r.length / 2);
};
function X1(r) {
  return {
    seriesType: r,
    // FIXME:TS never used, so comment it
    // modifyOutputEnd: true,
    reset: function(t, e, i) {
      var n = t.getData(), a = t.get("sampling"), o = t.coordinateSystem, s = n.count();
      if (s > 10 && o.type === "cartesian2d" && a) {
        var l = o.getBaseAxis(), u = o.getOtherAxis(l), h = l.getExtent(), f = i.getDevicePixelRatio(), v = Math.abs(h[1] - h[0]) * (f || 1), c = Math.round(s / v);
        if (isFinite(c) && c > 1) {
          a === "lttb" ? t.setData(n.lttbDownSample(n.mapDimension(u.dim), 1 / c)) : a === "minmax" && t.setData(n.minmaxDownSample(n.mapDimension(u.dim), 1 / c));
          var d = void 0;
          H(a) ? d = eI[a] : X(a) && (d = a), d && t.setData(n.downSample(n.mapDimension(u.dim), 1 / c, d, rI));
        }
      }
    }
  };
}
function iI(r) {
  r.registerChartView(J2), r.registerSeriesModel(O2), r.registerLayout(tI("line")), r.registerVisual({
    seriesType: "line",
    reset: function(t) {
      var e = t.getData(), i = t.getModel("lineStyle").getLineStyle();
      i && !i.stroke && (i.stroke = e.getVisual("style").fill), e.setVisual("legendLineStyle", i);
    }
  }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, X1("line"));
}
var Ef = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function(e, i) {
      return iv(null, this, {
        useEncodeDefaulter: !0
      });
    }, t.prototype.getMarkerPosition = function(e, i, n) {
      var a = this.coordinateSystem;
      if (a && a.clampData) {
        var o = a.clampData(e), s = a.dataToPoint(o);
        if (n)
          D(a.getAxes(), function(v, c) {
            if (v.type === "category" && i != null) {
              var d = v.getTicksCoords(), p = v.getTickModel().get("alignWithLabel"), g = o[c], m = i[c] === "x1" || i[c] === "y1";
              if (m && !p && (g += 1), d.length < 2)
                return;
              if (d.length === 2) {
                s[c] = v.toGlobalCoord(v.getExtent()[m ? 1 : 0]);
                return;
              }
              for (var y = void 0, _ = void 0, b = 1, x = 0; x < d.length; x++) {
                var S = d[x].coord, w = x === d.length - 1 ? d[x - 1].tickValue + b : d[x].tickValue;
                if (w === g) {
                  _ = S;
                  break;
                } else if (w < g)
                  y = S;
                else if (y != null && w > g) {
                  _ = (S + y) / 2;
                  break;
                }
                x === 1 && (b = w - d[0].tickValue);
              }
              _ == null && (y ? y && (_ = d[d.length - 1].coord) : _ = d[0].coord), s[c] = v.toGlobalCoord(_);
            }
          });
        else {
          var l = this.getData(), u = l.getLayout("offset"), h = l.getLayout("size"), f = a.getBaseAxis().isHorizontal() ? 0 : 1;
          s[f] += u + h / 2;
        }
        return s;
      }
      return [NaN, NaN];
    }, t.type = "series.__base_bar__", t.defaultOption = {
      // zlevel: 0,
      z: 2,
      coordinateSystem: "cartesian2d",
      legendHoverLink: !0,
      // stack: null
      // Cartesian coordinate system
      // xAxisIndex: 0,
      // yAxisIndex: 0,
      barMinHeight: 0,
      barMinAngle: 0,
      // cursor: null,
      large: !1,
      largeThreshold: 400,
      progressive: 3e3,
      progressiveChunkMode: "mod"
    }, t;
  }(er)
);
er.registerClass(Ef);
var nI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function() {
      return iv(null, this, {
        useEncodeDefaulter: !0,
        createInvertedIndices: !!this.get("realtimeSort", !0) || null
      });
    }, t.prototype.getProgressive = function() {
      return this.get("large") ? this.get("progressive") : !1;
    }, t.prototype.getProgressiveThreshold = function() {
      var e = this.get("progressiveThreshold"), i = this.get("largeThreshold");
      return i > e && (e = i), e;
    }, t.prototype.brushSelector = function(e, i, n) {
      return n.rect(i.getItemLayout(e));
    }, t.type = "series.bar", t.dependencies = ["grid", "polar"], t.defaultOption = Nn(Ef.defaultOption, {
      // If clipped
      // Only available on cartesian2d
      clip: !0,
      roundCap: !1,
      showBackground: !1,
      backgroundStyle: {
        color: "rgba(180, 180, 180, 0.2)",
        borderColor: null,
        borderWidth: 0,
        borderType: "solid",
        borderRadius: 0,
        shadowBlur: 0,
        shadowColor: null,
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        opacity: 1
      },
      select: {
        itemStyle: {
          borderColor: "#212121"
        }
      },
      realtimeSort: !1
    }), t;
  }(Ef)
), aI = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
      this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
    }
    return r;
  }()
), Ng = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "sausage", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new aI();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.cx, a = i.cy, o = Math.max(i.r0 || 0, 0), s = Math.max(i.r, 0), l = (s - o) * 0.5, u = o + l, h = i.startAngle, f = i.endAngle, v = i.clockwise, c = Math.PI * 2, d = v ? f - h < c : h - f < c;
      d || (h = f - (v ? c : -c));
      var p = Math.cos(h), g = Math.sin(h), m = Math.cos(f), y = Math.sin(f);
      d ? (e.moveTo(p * o + n, g * o + a), e.arc(p * u + n, g * u + a, l, -Math.PI + h, h, !v)) : e.moveTo(p * s + n, g * s + a), e.arc(n, a, s, h, f, !v), e.arc(m * u + n, y * u + a, l, f - Math.PI * 2, f - Math.PI, !v), o !== 0 && e.arc(n, a, o, f, h, v);
    }, t;
  }(ft)
);
function oI(r, t) {
  t = t || {};
  var e = t.isRoundCap;
  return function(i, n, a) {
    var o = n.position;
    if (!o || o instanceof Array)
      return Es(i, n, a);
    var s = r(o), l = n.distance != null ? n.distance : 5, u = this.shape, h = u.cx, f = u.cy, v = u.r, c = u.r0, d = (v + c) / 2, p = u.startAngle, g = u.endAngle, m = (p + g) / 2, y = e ? Math.abs(v - c) / 2 : 0, _ = Math.cos, b = Math.sin, x = h + v * _(p), S = f + v * b(p), w = "left", T = "top";
    switch (s) {
      case "startArc":
        x = h + (c - l) * _(m), S = f + (c - l) * b(m), w = "center", T = "top";
        break;
      case "insideStartArc":
        x = h + (c + l) * _(m), S = f + (c + l) * b(m), w = "center", T = "bottom";
        break;
      case "startAngle":
        x = h + d * _(p) + jo(p, l + y, !1), S = f + d * b(p) + Jo(p, l + y, !1), w = "right", T = "middle";
        break;
      case "insideStartAngle":
        x = h + d * _(p) + jo(p, -l + y, !1), S = f + d * b(p) + Jo(p, -l + y, !1), w = "left", T = "middle";
        break;
      case "middle":
        x = h + d * _(m), S = f + d * b(m), w = "center", T = "middle";
        break;
      case "endArc":
        x = h + (v + l) * _(m), S = f + (v + l) * b(m), w = "center", T = "bottom";
        break;
      case "insideEndArc":
        x = h + (v - l) * _(m), S = f + (v - l) * b(m), w = "center", T = "top";
        break;
      case "endAngle":
        x = h + d * _(g) + jo(g, l + y, !0), S = f + d * b(g) + Jo(g, l + y, !0), w = "left", T = "middle";
        break;
      case "insideEndAngle":
        x = h + d * _(g) + jo(g, -l + y, !0), S = f + d * b(g) + Jo(g, -l + y, !0), w = "right", T = "middle";
        break;
      default:
        return Es(i, n, a);
    }
    return i = i || {}, i.x = x, i.y = S, i.align = w, i.verticalAlign = T, i;
  };
}
function sI(r, t, e, i) {
  if (mt(i)) {
    r.setTextConfig({
      rotation: i
    });
    return;
  } else if (z(t)) {
    r.setTextConfig({
      rotation: 0
    });
    return;
  }
  var n = r.shape, a = n.clockwise ? n.startAngle : n.endAngle, o = n.clockwise ? n.endAngle : n.startAngle, s = (a + o) / 2, l, u = e(t);
  switch (u) {
    case "startArc":
    case "insideStartArc":
    case "middle":
    case "insideEndArc":
    case "endArc":
      l = s;
      break;
    case "startAngle":
    case "insideStartAngle":
      l = a;
      break;
    case "endAngle":
    case "insideEndAngle":
      l = o;
      break;
    default:
      r.setTextConfig({
        rotation: 0
      });
      return;
  }
  var h = Math.PI * 1.5 - l;
  u === "middle" && h > Math.PI / 2 && h < Math.PI * 1.5 && (h -= Math.PI), r.setTextConfig({
    rotation: h
  });
}
function jo(r, t, e) {
  return t * Math.sin(r) * (e ? -1 : 1);
}
function Jo(r, t, e) {
  return t * Math.cos(r) * (e ? 1 : -1);
}
function lI(r, t, e) {
  var i = r.get("borderRadius");
  if (i == null)
    return {
      cornerRadius: 0
    };
  z(i) || (i = [i, i, i, i]);
  var n = Math.abs(t.r || 0 - t.r0 || 0);
  return {
    cornerRadius: $(i, function(a) {
      return tr(a, n);
    })
  };
}
var lh = Math.max, uh = Math.min;
function uI(r, t) {
  var e = r.getArea && r.getArea();
  if (Fl(r, "cartesian2d")) {
    var i = r.getBaseAxis();
    if (i.type !== "category" || !i.onBand) {
      var n = t.getLayout("bandWidth");
      i.isHorizontal() ? (e.x -= n, e.width += n * 2) : (e.y -= n, e.height += n * 2);
    }
  }
  return e;
}
var hI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r.call(this) || this;
      return e.type = t.type, e._isFirstFrame = !0, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this._model = e, this._removeOnRenderedListener(n), this._updateDrawMode(e);
      var o = e.get("coordinateSystem");
      (o === "cartesian2d" || o === "polar") && (this._progressiveEls = null, this._isLargeDraw ? this._renderLarge(e, i, n) : this._renderNormal(e, i, n, a));
    }, t.prototype.incrementalPrepareRender = function(e) {
      this._clear(), this._updateDrawMode(e), this._updateLargeClip(e);
    }, t.prototype.incrementalRender = function(e, i) {
      this._progressiveEls = [], this._incrementalRenderLarge(e, i);
    }, t.prototype.eachRendered = function(e) {
      uo(this._progressiveEls || this.group, e);
    }, t.prototype._updateDrawMode = function(e) {
      var i = e.pipelineContext.large;
      (this._isLargeDraw == null || i !== this._isLargeDraw) && (this._isLargeDraw = i, this._clear());
    }, t.prototype._renderNormal = function(e, i, n, a) {
      var o = this.group, s = e.getData(), l = this._data, u = e.coordinateSystem, h = u.getBaseAxis(), f;
      u.type === "cartesian2d" ? f = h.isHorizontal() : u.type === "polar" && (f = h.dim === "angle");
      var v = e.isAnimationEnabled() ? e : null, c = fI(e, u);
      c && this._enableRealtimeSort(c, s, n);
      var d = e.get("clip", !0) || c, p = uI(u, s);
      o.removeClipPath();
      var g = e.get("roundCap", !0), m = e.get("showBackground", !0), y = e.getModel("backgroundStyle"), _ = y.get("borderRadius") || 0, b = [], x = this._backgroundEls, S = a && a.isInitSort, w = a && a.type === "changeAxisOrder";
      function T(M) {
        var C = ts[u.type](s, M), I = yI(u, f, C);
        return I.useStyle(y.getItemStyle()), u.type === "cartesian2d" ? I.setShape("r", _) : I.setShape("cornerRadius", _), b[M] = I, I;
      }
      s.diff(l).add(function(M) {
        var C = s.getItemModel(M), I = ts[u.type](s, M, C);
        if (m && T(M), !(!s.hasValue(M) || !Hg[u.type](I))) {
          var P = !1;
          d && (P = Bg[u.type](p, I));
          var R = zg[u.type](e, s, M, I, f, v, h.model, !1, g);
          c && (R.forceLabelAnimation = !0), $g(R, s, M, C, I, e, f, u.type === "polar"), S ? R.attr({
            shape: I
          }) : c ? Fg(c, v, R, I, M, f, !1, !1) : ue(R, {
            shape: I
          }, e, M), s.setItemGraphicEl(M, R), o.add(R), R.ignore = P;
        }
      }).update(function(M, C) {
        var I = s.getItemModel(M), P = ts[u.type](s, M, I);
        if (m) {
          var R = void 0;
          x.length === 0 ? R = T(C) : (R = x[C], R.useStyle(y.getItemStyle()), u.type === "cartesian2d" ? R.setShape("r", _) : R.setShape("cornerRadius", _), b[M] = R);
          var k = ts[u.type](s, M), F = q1(f, k, u);
          Nt(R, {
            shape: F
          }, v, M);
        }
        var N = l.getItemGraphicEl(C);
        if (!s.hasValue(M) || !Hg[u.type](P)) {
          o.remove(N);
          return;
        }
        var E = !1;
        if (d && (E = Bg[u.type](p, P), E && o.remove(N)), N ? z0(N) : N = zg[u.type](e, s, M, P, f, v, h.model, !!N, g), c && (N.forceLabelAnimation = !0), w) {
          var Y = N.getTextContent();
          if (Y) {
            var V = On(Y);
            V.prevValue != null && (V.prevValue = V.value);
          }
        } else
          $g(N, s, M, I, P, e, f, u.type === "polar");
        S ? N.attr({
          shape: P
        }) : c ? Fg(c, v, N, P, M, f, !0, w) : Nt(N, {
          shape: P
        }, e, M, null), s.setItemGraphicEl(M, N), N.ignore = E, o.add(N);
      }).remove(function(M) {
        var C = l.getItemGraphicEl(M);
        C && df(C, e, M);
      }).execute();
      var A = this._backgroundGroup || (this._backgroundGroup = new bt());
      A.removeAll();
      for (var L = 0; L < b.length; ++L)
        A.add(b[L]);
      o.add(A), this._backgroundEls = b, this._data = s;
    }, t.prototype._renderLarge = function(e, i, n) {
      this._clear(), Wg(e, this.group), this._updateLargeClip(e);
    }, t.prototype._incrementalRenderLarge = function(e, i) {
      this._removeBackground(), Wg(i, this.group, this._progressiveEls, !0);
    }, t.prototype._updateLargeClip = function(e) {
      var i = e.get("clip", !0) && G2(e.coordinateSystem, !1, e), n = this.group;
      i ? n.setClipPath(i) : n.removeClipPath();
    }, t.prototype._enableRealtimeSort = function(e, i, n) {
      var a = this;
      if (i.count()) {
        var o = e.baseAxis;
        if (this._isFirstFrame)
          this._dispatchInitSort(i, e, n), this._isFirstFrame = !1;
        else {
          var s = function(l) {
            var u = i.getItemGraphicEl(l), h = u && u.shape;
            return h && // The result should be consistent with the initial sort by data value.
            // Do not support the case that both positive and negative exist.
            Math.abs(o.isHorizontal() ? h.height : h.width) || 0;
          };
          this._onRendered = function() {
            a._updateSortWithinSameData(i, s, o, n);
          }, n.getZr().on("rendered", this._onRendered);
        }
      }
    }, t.prototype._dataSort = function(e, i, n) {
      var a = [];
      return e.each(e.mapDimension(i.dim), function(o, s) {
        var l = n(s);
        l = l ?? NaN, a.push({
          dataIndex: s,
          mappedValue: l,
          ordinalNumber: o
        });
      }), a.sort(function(o, s) {
        return s.mappedValue - o.mappedValue;
      }), {
        ordinalNumbers: $(a, function(o) {
          return o.ordinalNumber;
        })
      };
    }, t.prototype._isOrderChangedWithinSameData = function(e, i, n) {
      for (var a = n.scale, o = e.mapDimension(n.dim), s = Number.MAX_VALUE, l = 0, u = a.getOrdinalMeta().categories.length; l < u; ++l) {
        var h = e.rawIndexOf(o, a.getRawOrdinalNumber(l)), f = h < 0 ? Number.MIN_VALUE : i(e.indexOfRawIndex(h));
        if (f > s)
          return !0;
        s = f;
      }
      return !1;
    }, t.prototype._isOrderDifferentInView = function(e, i) {
      for (var n = i.scale, a = n.getExtent(), o = Math.max(0, a[0]), s = Math.min(a[1], n.getOrdinalMeta().categories.length - 1); o <= s; ++o)
        if (e.ordinalNumbers[o] !== n.getRawOrdinalNumber(o))
          return !0;
    }, t.prototype._updateSortWithinSameData = function(e, i, n, a) {
      if (this._isOrderChangedWithinSameData(e, i, n)) {
        var o = this._dataSort(e, n, i);
        this._isOrderDifferentInView(o, n) && (this._removeOnRenderedListener(a), a.dispatchAction({
          type: "changeAxisOrder",
          componentType: n.dim + "Axis",
          axisId: n.index,
          sortInfo: o
        }));
      }
    }, t.prototype._dispatchInitSort = function(e, i, n) {
      var a = i.baseAxis, o = this._dataSort(e, a, function(s) {
        return e.get(e.mapDimension(i.otherAxis.dim), s);
      });
      n.dispatchAction({
        type: "changeAxisOrder",
        componentType: a.dim + "Axis",
        isInitSort: !0,
        axisId: a.index,
        sortInfo: o
      });
    }, t.prototype.remove = function(e, i) {
      this._clear(this._model), this._removeOnRenderedListener(i);
    }, t.prototype.dispose = function(e, i) {
      this._removeOnRenderedListener(i);
    }, t.prototype._removeOnRenderedListener = function(e) {
      this._onRendered && (e.getZr().off("rendered", this._onRendered), this._onRendered = null);
    }, t.prototype._clear = function(e) {
      var i = this.group, n = this._data;
      e && e.isAnimationEnabled() && n && !this._isLargeDraw ? (this._removeBackground(), this._backgroundEls = [], n.eachItemGraphicEl(function(a) {
        df(a, e, rt(a).dataIndex);
      })) : i.removeAll(), this._data = null, this._isFirstFrame = !0;
    }, t.prototype._removeBackground = function() {
      this.group.remove(this._backgroundGroup), this._backgroundGroup = null;
    }, t.type = "bar", t;
  }(ze)
), Bg = {
  cartesian2d: function(r, t) {
    var e = t.width < 0 ? -1 : 1, i = t.height < 0 ? -1 : 1;
    e < 0 && (t.x += t.width, t.width = -t.width), i < 0 && (t.y += t.height, t.height = -t.height);
    var n = r.x + r.width, a = r.y + r.height, o = lh(t.x, r.x), s = uh(t.x + t.width, n), l = lh(t.y, r.y), u = uh(t.y + t.height, a), h = s < o, f = u < l;
    return t.x = h && o > n ? s : o, t.y = f && l > a ? u : l, t.width = h ? 0 : s - o, t.height = f ? 0 : u - l, e < 0 && (t.x += t.width, t.width = -t.width), i < 0 && (t.y += t.height, t.height = -t.height), h || f;
  },
  polar: function(r, t) {
    var e = t.r0 <= t.r ? 1 : -1;
    if (e < 0) {
      var i = t.r;
      t.r = t.r0, t.r0 = i;
    }
    var n = uh(t.r, r.r), a = lh(t.r0, r.r0);
    t.r = n, t.r0 = a;
    var o = n - a < 0;
    if (e < 0) {
      var i = t.r;
      t.r = t.r0, t.r0 = i;
    }
    return o;
  }
}, zg = {
  cartesian2d: function(r, t, e, i, n, a, o, s, l) {
    var u = new _t({
      shape: B({}, i),
      z2: 1
    });
    if (u.__dataIndex = e, u.name = "item", a) {
      var h = u.shape, f = n ? "height" : "width";
      h[f] = 0;
    }
    return u;
  },
  polar: function(r, t, e, i, n, a, o, s, l) {
    var u = !n && l ? Ng : kn, h = new u({
      shape: i,
      z2: 1
    });
    h.name = "item";
    var f = Z1(n);
    if (h.calculateTextPosition = oI(f, {
      isRoundCap: u === Ng
    }), a) {
      var v = h.shape, c = n ? "r" : "endAngle", d = {};
      v[c] = n ? i.r0 : i.startAngle, d[c] = i[c], (s ? Nt : ue)(h, {
        shape: d
        // __value: typeof dataValue === 'string' ? parseInt(dataValue, 10) : dataValue
      }, a);
    }
    return h;
  }
};
function fI(r, t) {
  var e = r.get("realtimeSort", !0), i = t.getBaseAxis();
  if (e && i.type === "category" && t.type === "cartesian2d")
    return {
      baseAxis: i,
      otherAxis: t.getOtherAxis(i)
    };
}
function Fg(r, t, e, i, n, a, o, s) {
  var l, u;
  a ? (u = {
    x: i.x,
    width: i.width
  }, l = {
    y: i.y,
    height: i.height
  }) : (u = {
    y: i.y,
    height: i.height
  }, l = {
    x: i.x,
    width: i.width
  }), s || (o ? Nt : ue)(e, {
    shape: l
  }, t, n, null);
  var h = t ? r.baseAxis.model : null;
  (o ? Nt : ue)(e, {
    shape: u
  }, h, n);
}
function Vg(r, t) {
  for (var e = 0; e < t.length; e++)
    if (!isFinite(r[t[e]]))
      return !0;
  return !1;
}
var cI = ["x", "y", "width", "height"], vI = ["cx", "cy", "r", "startAngle", "endAngle"], Hg = {
  cartesian2d: function(r) {
    return !Vg(r, cI);
  },
  polar: function(r) {
    return !Vg(r, vI);
  }
}, ts = {
  // itemModel is only used to get borderWidth, which is not needed
  // when calculating bar background layout.
  cartesian2d: function(r, t, e) {
    var i = r.getItemLayout(t), n = e ? pI(e, i) : 0, a = i.width > 0 ? 1 : -1, o = i.height > 0 ? 1 : -1;
    return {
      x: i.x + a * n / 2,
      y: i.y + o * n / 2,
      width: i.width - a * n,
      height: i.height - o * n
    };
  },
  polar: function(r, t, e) {
    var i = r.getItemLayout(t);
    return {
      cx: i.cx,
      cy: i.cy,
      r0: i.r0,
      r: i.r,
      startAngle: i.startAngle,
      endAngle: i.endAngle,
      clockwise: i.clockwise
    };
  }
};
function dI(r) {
  return r.startAngle != null && r.endAngle != null && r.startAngle === r.endAngle;
}
function Z1(r) {
  return /* @__PURE__ */ function(t) {
    var e = t ? "Arc" : "Angle";
    return function(i) {
      switch (i) {
        case "start":
        case "insideStart":
        case "end":
        case "insideEnd":
          return i + e;
        default:
          return i;
      }
    };
  }(r);
}
function $g(r, t, e, i, n, a, o, s) {
  var l = t.getItemVisual(e, "style");
  if (s) {
    if (!a.get("roundCap")) {
      var h = r.shape, f = lI(i.getModel("itemStyle"), h);
      B(h, f), r.setShape(h);
    }
  } else {
    var u = i.get(["itemStyle", "borderRadius"]) || 0;
    r.setShape("r", u);
  }
  r.useStyle(l);
  var v = i.getShallow("cursor");
  v && r.attr("cursor", v);
  var c = s ? o ? n.r >= n.r0 ? "endArc" : "startArc" : n.endAngle >= n.startAngle ? "endAngle" : "startAngle" : o ? n.height >= 0 ? "bottom" : "top" : n.width >= 0 ? "right" : "left", d = En(i);
  ho(r, d, {
    labelFetcher: a,
    labelDataIndex: e,
    defaultText: uv(a.getData(), e),
    inheritColor: l.fill,
    defaultOpacity: l.opacity,
    defaultOutsidePosition: c
  });
  var p = r.getTextContent();
  if (s && p) {
    var g = i.get(["label", "position"]);
    r.textConfig.inside = g === "middle" ? !0 : null, sI(r, g === "outside" ? c : g, Z1(o), i.get(["label", "rotate"]));
  }
  qT(p, d, a.getRawValue(e), function(y) {
    return F1(t, y);
  });
  var m = i.getModel(["emphasis"]);
  Ua(r, m.get("focus"), m.get("blurScope"), m.get("disabled")), hf(r, i), dI(n) && (r.style.fill = "none", r.style.stroke = "none", D(r.states, function(y) {
    y.style && (y.style.fill = y.style.stroke = "none");
  }));
}
function pI(r, t) {
  var e = r.get(["itemStyle", "borderColor"]);
  if (!e || e === "none")
    return 0;
  var i = r.get(["itemStyle", "borderWidth"]) || 0, n = isNaN(t.width) ? Number.MAX_VALUE : Math.abs(t.width), a = isNaN(t.height) ? Number.MAX_VALUE : Math.abs(t.height);
  return Math.min(i, n, a);
}
var gI = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
    }
    return r;
  }()
), Gg = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "largeBar", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new gI();
    }, t.prototype.buildPath = function(e, i) {
      for (var n = i.points, a = this.baseDimIdx, o = 1 - this.baseDimIdx, s = [], l = [], u = this.barWidth, h = 0; h < n.length; h += 3)
        l[a] = u, l[o] = n[h + 2], s[a] = n[h + a], s[o] = n[h + o], e.rect(s[0], s[1], l[0], l[1]);
    }, t;
  }(ft)
);
function Wg(r, t, e, i) {
  var n = r.getData(), a = n.getLayout("valueAxisHorizontal") ? 1 : 0, o = n.getLayout("largeDataIndices"), s = n.getLayout("size"), l = r.getModel("backgroundStyle"), u = n.getLayout("largeBackgroundPoints");
  if (u) {
    var h = new Gg({
      shape: {
        points: u
      },
      incremental: !!i,
      silent: !0,
      z2: 0
    });
    h.baseDimIdx = a, h.largeDataIndices = o, h.barWidth = s, h.useStyle(l.getItemStyle()), t.add(h), e && e.push(h);
  }
  var f = new Gg({
    shape: {
      points: n.getLayout("largePoints")
    },
    incremental: !!i,
    ignoreCoarsePointer: !0,
    z2: 1
  });
  f.baseDimIdx = a, f.largeDataIndices = o, f.barWidth = s, t.add(f), f.useStyle(n.getVisual("style")), f.style.stroke = null, rt(f).seriesIndex = r.seriesIndex, r.get("silent") || (f.on("mousedown", Ug), f.on("mousemove", Ug)), e && e.push(f);
}
var Ug = Kc(function(r) {
  var t = this, e = mI(t, r.offsetX, r.offsetY);
  rt(t).dataIndex = e >= 0 ? e : null;
}, 30, !1);
function mI(r, t, e) {
  for (var i = r.baseDimIdx, n = 1 - i, a = r.shape.points, o = r.largeDataIndices, s = [], l = [], u = r.barWidth, h = 0, f = a.length / 3; h < f; h++) {
    var v = h * 3;
    if (l[i] = u, l[n] = a[v + 2], s[i] = a[v + i], s[n] = a[v + n], l[n] < 0 && (s[n] += l[n], l[n] = -l[n]), t >= s[0] && t <= s[0] + l[0] && e >= s[1] && e <= s[1] + l[1])
      return o[h];
  }
  return -1;
}
function q1(r, t, e) {
  if (Fl(e, "cartesian2d")) {
    var i = t, n = e.getArea();
    return {
      x: r ? i.x : n.x,
      y: r ? n.y : i.y,
      width: r ? i.width : n.width,
      height: r ? n.height : i.height
    };
  } else {
    var n = e.getArea(), a = t;
    return {
      cx: n.cx,
      cy: n.cy,
      r0: r ? n.r0 : a.r0,
      r: r ? n.r : a.r,
      startAngle: r ? a.startAngle : 0,
      endAngle: r ? a.endAngle : Math.PI * 2
    };
  }
}
function yI(r, t, e) {
  var i = r.type === "polar" ? kn : _t;
  return new i({
    shape: q1(t, e, r),
    silent: !0,
    z2: 0
  });
}
function _I(r) {
  r.registerChartView(hI), r.registerSeriesModel(nI), r.registerLayout(r.PRIORITY.VISUAL.LAYOUT, pt(zL, "bar")), r.registerLayout(r.PRIORITY.VISUAL.PROGRESSIVE_LAYOUT, FL("bar")), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, X1("bar")), r.registerAction({
    type: "changeAxisOrder",
    event: "changeAxisOrder",
    update: "update"
  }, function(t, e) {
    var i = t.componentType || "series";
    e.eachComponent({
      mainType: i,
      query: t
    }, function(n) {
      t.sortInfo && n.axis.setCategorySortInfo(t.sortInfo);
    });
  });
}
var bI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.type = "grid", t.dependencies = ["xAxis", "yAxis"], t.layoutMode = "box", t.defaultOption = {
      show: !1,
      // zlevel: 0,
      z: 0,
      left: "10%",
      top: 60,
      right: "10%",
      bottom: 70,
      // If grid size contain label
      containLabel: !1,
      // width: {totalWidth} - left - right,
      // height: {totalHeight} - top - bottom,
      backgroundColor: "rgba(0,0,0,0)",
      borderWidth: 1,
      borderColor: "#ccc"
    }, t;
  }(ht)
), Of = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.getCoordSysModel = function() {
      return this.getReferringComponents("grid", te).models[0];
    }, t.type = "cartesian2dAxis", t;
  }(ht)
);
Fe(Of, s2);
var K1 = {
  show: !0,
  // zlevel: 0,
  z: 0,
  // Inverse the axis.
  inverse: !1,
  // Axis name displayed.
  name: "",
  // 'start' | 'middle' | 'end'
  nameLocation: "end",
  // By degree. By default auto rotate by nameLocation.
  nameRotate: null,
  nameTruncate: {
    maxWidth: null,
    ellipsis: "...",
    placeholder: "."
  },
  // Use global text style by default.
  nameTextStyle: {},
  // The gap between axisName and axisLine.
  nameGap: 15,
  // Default `false` to support tooltip.
  silent: !1,
  // Default `false` to avoid legacy user event listener fail.
  triggerEvent: !1,
  tooltip: {
    show: !1
  },
  axisPointer: {},
  axisLine: {
    show: !0,
    onZero: !0,
    onZeroAxisIndex: null,
    lineStyle: {
      color: "#6E7079",
      width: 1,
      type: "solid"
    },
    // The arrow at both ends the the axis.
    symbol: ["none", "none"],
    symbolSize: [10, 15]
  },
  axisTick: {
    show: !0,
    // Whether axisTick is inside the grid or outside the grid.
    inside: !1,
    // The length of axisTick.
    length: 5,
    lineStyle: {
      width: 1
    }
  },
  axisLabel: {
    show: !0,
    // Whether axisLabel is inside the grid or outside the grid.
    inside: !1,
    rotate: 0,
    // true | false | null/undefined (auto)
    showMinLabel: null,
    // true | false | null/undefined (auto)
    showMaxLabel: null,
    margin: 8,
    // formatter: null,
    fontSize: 12
  },
  splitLine: {
    show: !0,
    showMinLine: !0,
    showMaxLine: !0,
    lineStyle: {
      color: ["#E0E6F1"],
      width: 1,
      type: "solid"
    }
  },
  splitArea: {
    show: !1,
    areaStyle: {
      color: ["rgba(250,250,250,0.2)", "rgba(210,219,238,0.2)"]
    }
  }
}, SI = it({
  // The gap at both ends of the axis. For categoryAxis, boolean.
  boundaryGap: !0,
  // Set false to faster category collection.
  deduplication: null,
  // splitArea: {
  // show: false
  // },
  splitLine: {
    show: !1
  },
  axisTick: {
    // If tick is align with label when boundaryGap is true
    alignWithLabel: !1,
    interval: "auto"
  },
  axisLabel: {
    interval: "auto"
  }
}, K1), fv = it({
  boundaryGap: [0, 0],
  axisLine: {
    // Not shown when other axis is categoryAxis in cartesian
    show: "auto"
  },
  axisTick: {
    // Not shown when other axis is categoryAxis in cartesian
    show: "auto"
  },
  // TODO
  // min/max: [30, datamin, 60] or [20, datamin] or [datamin, 60]
  splitNumber: 5,
  minorTick: {
    // Minor tick, not available for cateogry axis.
    show: !1,
    // Split number of minor ticks. The value should be in range of (0, 100)
    splitNumber: 5,
    // Length of minor tick
    length: 3,
    // Line style
    lineStyle: {
      // Default to be same with axisTick
    }
  },
  minorSplitLine: {
    show: !1,
    lineStyle: {
      color: "#F4F7FD",
      width: 1
    }
  }
}, K1), xI = it({
  splitNumber: 6,
  axisLabel: {
    // To eliminate labels that are not nice
    showMinLabel: !1,
    showMaxLabel: !1,
    rich: {
      primary: {
        fontWeight: "bold"
      }
    }
  },
  splitLine: {
    show: !1
  }
}, fv), wI = ut({
  logBase: 10
}, fv);
const MI = {
  category: SI,
  value: fv,
  time: xI,
  log: wI
};
var TI = {
  value: 1,
  category: 1,
  time: 1,
  log: 1
};
function Yg(r, t, e, i) {
  D(TI, function(n, a) {
    var o = it(it({}, MI[a], !0), i, !0), s = (
      /** @class */
      function(l) {
        O(u, l);
        function u() {
          var h = l !== null && l.apply(this, arguments) || this;
          return h.type = t + "Axis." + a, h;
        }
        return u.prototype.mergeDefaultAndTheme = function(h, f) {
          var v = Za(this), c = v ? co(h) : {}, d = f.getTheme();
          it(h, d.get(a + "Axis")), it(h, this.getDefaultOption()), h.type = Xg(h), v && Dn(h, c, v);
        }, u.prototype.optionUpdated = function() {
          var h = this.option;
          h.type === "category" && (this.__ordinalMeta = If.createByAxisModel(this));
        }, u.prototype.getCategories = function(h) {
          var f = this.option;
          if (f.type === "category")
            return h ? f.data : this.__ordinalMeta.categories;
        }, u.prototype.getOrdinalMeta = function() {
          return this.__ordinalMeta;
        }, u.type = t + "Axis." + a, u.defaultOption = o, u;
      }(e)
    );
    r.registerComponentModel(s);
  }), r.registerSubTypeDefaulter(t + "Axis", Xg);
}
function Xg(r) {
  return r.type || (r.data ? "category" : "value");
}
var CI = (
  /** @class */
  function() {
    function r(t) {
      this.type = "cartesian", this._dimList = [], this._axes = {}, this.name = t || "";
    }
    return r.prototype.getAxis = function(t) {
      return this._axes[t];
    }, r.prototype.getAxes = function() {
      return $(this._dimList, function(t) {
        return this._axes[t];
      }, this);
    }, r.prototype.getAxesByScale = function(t) {
      return t = t.toLowerCase(), wt(this.getAxes(), function(e) {
        return e.scale.type === t;
      });
    }, r.prototype.addAxis = function(t) {
      var e = t.dim;
      this._axes[e] = t, this._dimList.push(e);
    }, r;
  }()
), Nf = ["x", "y"];
function Zg(r) {
  return r.type === "interval" || r.type === "time";
}
var AI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "cartesian2d", e.dimensions = Nf, e;
    }
    return t.prototype.calcAffineTransform = function() {
      this._transform = this._invTransform = null;
      var e = this.getAxis("x").scale, i = this.getAxis("y").scale;
      if (!(!Zg(e) || !Zg(i))) {
        var n = e.getExtent(), a = i.getExtent(), o = this.dataToPoint([n[0], a[0]]), s = this.dataToPoint([n[1], a[1]]), l = n[1] - n[0], u = a[1] - a[0];
        if (!(!l || !u)) {
          var h = (s[0] - o[0]) / l, f = (s[1] - o[1]) / u, v = o[0] - n[0] * h, c = o[1] - a[0] * f, d = this._transform = [h, 0, 0, f, v, c];
          this._invTransform = hl([], d);
        }
      }
    }, t.prototype.getBaseAxis = function() {
      return this.getAxesByScale("ordinal")[0] || this.getAxesByScale("time")[0] || this.getAxis("x");
    }, t.prototype.containPoint = function(e) {
      var i = this.getAxis("x"), n = this.getAxis("y");
      return i.contain(i.toLocalCoord(e[0])) && n.contain(n.toLocalCoord(e[1]));
    }, t.prototype.containData = function(e) {
      return this.getAxis("x").containData(e[0]) && this.getAxis("y").containData(e[1]);
    }, t.prototype.containZone = function(e, i) {
      var n = this.dataToPoint(e), a = this.dataToPoint(i), o = this.getArea(), s = new lt(n[0], n[1], a[0] - n[0], a[1] - n[1]);
      return o.intersect(s);
    }, t.prototype.dataToPoint = function(e, i, n) {
      n = n || [];
      var a = e[0], o = e[1];
      if (this._transform && a != null && isFinite(a) && o != null && isFinite(o))
        return we(n, e, this._transform);
      var s = this.getAxis("x"), l = this.getAxis("y");
      return n[0] = s.toGlobalCoord(s.dataToCoord(a, i)), n[1] = l.toGlobalCoord(l.dataToCoord(o, i)), n;
    }, t.prototype.clampData = function(e, i) {
      var n = this.getAxis("x").scale, a = this.getAxis("y").scale, o = n.getExtent(), s = a.getExtent(), l = n.parse(e[0]), u = a.parse(e[1]);
      return i = i || [], i[0] = Math.min(Math.max(Math.min(o[0], o[1]), l), Math.max(o[0], o[1])), i[1] = Math.min(Math.max(Math.min(s[0], s[1]), u), Math.max(s[0], s[1])), i;
    }, t.prototype.pointToData = function(e, i) {
      var n = [];
      if (this._invTransform)
        return we(n, e, this._invTransform);
      var a = this.getAxis("x"), o = this.getAxis("y");
      return n[0] = a.coordToData(a.toLocalCoord(e[0]), i), n[1] = o.coordToData(o.toLocalCoord(e[1]), i), n;
    }, t.prototype.getOtherAxis = function(e) {
      return this.getAxis(e.dim === "x" ? "y" : "x");
    }, t.prototype.getArea = function(e) {
      e = e || 0;
      var i = this.getAxis("x").getGlobalExtent(), n = this.getAxis("y").getGlobalExtent(), a = Math.min(i[0], i[1]) - e, o = Math.min(n[0], n[1]) - e, s = Math.max(i[0], i[1]) - a + e, l = Math.max(n[0], n[1]) - o + e;
      return new lt(a, o, s, l);
    }, t;
  }(CI)
), DI = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n, a, o) {
      var s = r.call(this, e, i, n) || this;
      return s.index = 0, s.type = a || "value", s.position = o || "bottom", s;
    }
    return t.prototype.isHorizontal = function() {
      var e = this.position;
      return e === "top" || e === "bottom";
    }, t.prototype.getGlobalExtent = function(e) {
      var i = this.getExtent();
      return i[0] = this.toGlobalCoord(i[0]), i[1] = this.toGlobalCoord(i[1]), e && i[0] > i[1] && i.reverse(), i;
    }, t.prototype.pointToData = function(e, i) {
      return this.coordToData(this.toLocalCoord(e[this.dim === "x" ? 0 : 1]), i);
    }, t.prototype.setCategorySortInfo = function(e) {
      if (this.type !== "category")
        return !1;
      this.model.option.categorySortInfo = e, this.scale.setSortInfo(e);
    }, t;
  }(m2)
);
function Bf(r, t, e) {
  e = e || {};
  var i = r.coordinateSystem, n = t.axis, a = {}, o = n.getAxesOnZeroOf()[0], s = n.position, l = o ? "onZero" : s, u = n.dim, h = i.getRect(), f = [h.x, h.x + h.width, h.y, h.y + h.height], v = {
    left: 0,
    right: 1,
    top: 0,
    bottom: 1,
    onZero: 2
  }, c = t.get("offset") || 0, d = u === "x" ? [f[2] - c, f[3] + c] : [f[0] - c, f[1] + c];
  if (o) {
    var p = o.toGlobalCoord(o.dataToCoord(0));
    d[v.onZero] = Math.max(Math.min(p, d[1]), d[0]);
  }
  a.position = [u === "y" ? d[v[l]] : f[0], u === "x" ? d[v[l]] : f[3]], a.rotation = Math.PI / 2 * (u === "x" ? 0 : 1);
  var g = {
    top: -1,
    bottom: 1,
    left: -1,
    right: 1
  };
  a.labelDirection = a.tickDirection = a.nameDirection = g[s], a.labelOffset = o ? d[v[s]] - d[v.onZero] : 0, t.get(["axisTick", "inside"]) && (a.tickDirection = -a.tickDirection), Ii(e.labelInside, t.get(["axisLabel", "inside"])) && (a.labelDirection = -a.labelDirection);
  var m = t.get(["axisLabel", "rotate"]);
  return a.labelRotate = l === "top" ? -m : m, a.z2 = 1, a;
}
function qg(r) {
  return r.get("coordinateSystem") === "cartesian2d";
}
function Kg(r) {
  var t = {
    xAxisModel: null,
    yAxisModel: null
  };
  return D(t, function(e, i) {
    var n = i.replace(/Model$/, ""), a = r.getReferringComponents(n, te).models[0];
    t[i] = a;
  }), t;
}
var hh = Math.log;
function LI(r, t, e) {
  var i = zn.prototype, n = i.getTicks.call(e), a = i.getTicks.call(e, !0), o = n.length - 1, s = i.getInterval.call(e), l = T1(r, t), u = l.extent, h = l.fixMin, f = l.fixMax;
  if (r.type === "log") {
    var v = hh(r.base);
    u = [hh(u[0]) / v, hh(u[1]) / v];
  }
  r.setExtent(u[0], u[1]), r.calcNiceExtent({
    splitNumber: o,
    fixMin: h,
    fixMax: f
  });
  var c = i.getExtent.call(r);
  h && (u[0] = c[0]), f && (u[1] = c[1]);
  var d = i.getInterval.call(r), p = u[0], g = u[1];
  if (h && f)
    d = (g - p) / o;
  else if (h)
    for (g = u[0] + d * o; g < u[1] && isFinite(g) && isFinite(u[1]); )
      d = rh(d), g = u[0] + d * o;
  else if (f)
    for (p = u[1] - d * o; p > u[0] && isFinite(p) && isFinite(u[0]); )
      d = rh(d), p = u[1] - d * o;
  else {
    var m = r.getTicks().length - 1;
    m > o && (d = rh(d));
    var y = d * o;
    g = Math.ceil(u[1] / d) * d, p = Ct(g - y), p < 0 && u[0] >= 0 ? (p = 0, g = Ct(y)) : g > 0 && u[1] <= 0 && (g = 0, p = -Ct(y));
  }
  var _ = (n[0].value - a[0].value) / s, b = (n[o].value - a[o].value) / s;
  i.setExtent.call(r, p + d * _, g + d * b), i.setInterval.call(r, d), (_ || b) && i.setNiceExtent.call(r, p + d, g - d);
}
var II = (
  /** @class */
  function() {
    function r(t, e, i) {
      this.type = "grid", this._coordsMap = {}, this._coordsList = [], this._axesMap = {}, this._axesList = [], this.axisPointerEnabled = !0, this.dimensions = Nf, this._initCartesian(t, e, i), this.model = t;
    }
    return r.prototype.getRect = function() {
      return this._rect;
    }, r.prototype.update = function(t, e) {
      var i = this._axesMap;
      this._updateScale(t, this.model);
      function n(o) {
        var s, l = gt(o), u = l.length;
        if (u) {
          for (var h = [], f = u - 1; f >= 0; f--) {
            var v = +l[f], c = o[v], d = c.model, p = c.scale;
            // Only value and log axis without interval support alignTicks.
            Pf(p) && d.get("alignTicks") && d.get("interval") == null ? h.push(c) : (xg(p, d), Pf(p) && (s = c));
          }
          h.length && (s || (s = h.pop(), xg(s.scale, s.model)), D(h, function(g) {
            LI(g.scale, g.model, s.scale);
          }));
        }
      }
      n(i.x), n(i.y);
      var a = {};
      D(i.x, function(o) {
        Qg(i, "y", o, a);
      }), D(i.y, function(o) {
        Qg(i, "x", o, a);
      }), this.resize(this.model, e);
    }, r.prototype.resize = function(t, e, i) {
      var n = t.getBoxLayoutParams(), a = !i && t.get("containLabel"), o = Ei(n, {
        width: e.getWidth(),
        height: e.getHeight()
      });
      this._rect = o;
      var s = this._axesList;
      l(), a && (D(s, function(u) {
        if (!u.model.get(["axisLabel", "inside"])) {
          var h = n2(u);
          if (h) {
            var f = u.isHorizontal() ? "height" : "width", v = u.model.get(["axisLabel", "margin"]);
            o[f] -= h[f] + v, u.position === "top" ? o.y += h.height + v : u.position === "left" && (o.x += h.width + v);
          }
        }
      }), l()), D(this._coordsList, function(u) {
        u.calcAffineTransform();
      });
      function l() {
        D(s, function(u) {
          var h = u.isHorizontal(), f = h ? [0, o.width] : [0, o.height], v = u.inverse ? 1 : 0;
          u.setExtent(f[v], f[1 - v]), PI(u, h ? o.x : o.y);
        });
      }
    }, r.prototype.getAxis = function(t, e) {
      var i = this._axesMap[t];
      if (i != null)
        return i[e || 0];
    }, r.prototype.getAxes = function() {
      return this._axesList.slice();
    }, r.prototype.getCartesian = function(t, e) {
      if (t != null && e != null) {
        var i = "x" + t + "y" + e;
        return this._coordsMap[i];
      }
      U(t) && (e = t.yAxisIndex, t = t.xAxisIndex);
      for (var n = 0, a = this._coordsList; n < a.length; n++)
        if (a[n].getAxis("x").index === t || a[n].getAxis("y").index === e)
          return a[n];
    }, r.prototype.getCartesians = function() {
      return this._coordsList.slice();
    }, r.prototype.convertToPixel = function(t, e, i) {
      var n = this._findConvertTarget(e);
      return n.cartesian ? n.cartesian.dataToPoint(i) : n.axis ? n.axis.toGlobalCoord(n.axis.dataToCoord(i)) : null;
    }, r.prototype.convertFromPixel = function(t, e, i) {
      var n = this._findConvertTarget(e);
      return n.cartesian ? n.cartesian.pointToData(i) : n.axis ? n.axis.coordToData(n.axis.toLocalCoord(i)) : null;
    }, r.prototype._findConvertTarget = function(t) {
      var e = t.seriesModel, i = t.xAxisModel || e && e.getReferringComponents("xAxis", te).models[0], n = t.yAxisModel || e && e.getReferringComponents("yAxis", te).models[0], a = t.gridModel, o = this._coordsList, s, l;
      if (e)
        s = e.coordinateSystem, ot(o, s) < 0 && (s = null);
      else if (i && n)
        s = this.getCartesian(i.componentIndex, n.componentIndex);
      else if (i)
        l = this.getAxis("x", i.componentIndex);
      else if (n)
        l = this.getAxis("y", n.componentIndex);
      else if (a) {
        var u = a.coordinateSystem;
        u === this && (s = this._coordsList[0]);
      }
      return {
        cartesian: s,
        axis: l
      };
    }, r.prototype.containPoint = function(t) {
      var e = this._coordsList[0];
      if (e)
        return e.containPoint(t);
    }, r.prototype._initCartesian = function(t, e, i) {
      var n = this, a = this, o = {
        left: !1,
        right: !1,
        top: !1,
        bottom: !1
      }, s = {
        x: {},
        y: {}
      }, l = {
        x: 0,
        y: 0
      };
      if (e.eachComponent("xAxis", u("x"), this), e.eachComponent("yAxis", u("y"), this), !l.x || !l.y) {
        this._axesMap = {}, this._axesList = [];
        return;
      }
      this._axesMap = s, D(s.x, function(h, f) {
        D(s.y, function(v, c) {
          var d = "x" + f + "y" + c, p = new AI(d);
          p.master = n, p.model = t, n._coordsMap[d] = p, n._coordsList.push(p), p.addAxis(h), p.addAxis(v);
        });
      });
      function u(h) {
        return function(f, v) {
          if (fh(f, t)) {
            var c = f.get("position");
            h === "x" ? c !== "top" && c !== "bottom" && (c = o.bottom ? "top" : "bottom") : c !== "left" && c !== "right" && (c = o.left ? "right" : "left"), o[c] = !0;
            var d = new DI(h, r2(f), [0, 0], f.get("type"), c), p = d.type === "category";
            d.onBand = p && f.get("boundaryGap"), d.inverse = f.get("inverse"), f.axis = d, d.model = f, d.grid = a, d.index = v, a._axesList.push(d), s[h][v] = d, l[h]++;
          }
        };
      }
    }, r.prototype._updateScale = function(t, e) {
      D(this._axesList, function(n) {
        if (n.scale.setExtent(1 / 0, -1 / 0), n.type === "category") {
          var a = n.model.get("categorySortInfo");
          n.scale.setSortInfo(a);
        }
      }), t.eachSeries(function(n) {
        if (qg(n)) {
          var a = Kg(n), o = a.xAxisModel, s = a.yAxisModel;
          if (!fh(o, e) || !fh(s, e))
            return;
          var l = this.getCartesian(o.componentIndex, s.componentIndex), u = n.getData(), h = l.getAxis("x"), f = l.getAxis("y");
          i(u, h), i(u, f);
        }
      }, this);
      function i(n, a) {
        D(A1(n, a.dim), function(o) {
          a.scale.unionExtentFromData(n, o);
        });
      }
    }, r.prototype.getTooltipAxes = function(t) {
      var e = [], i = [];
      return D(this.getCartesians(), function(n) {
        var a = t != null && t !== "auto" ? n.getAxis(t) : n.getBaseAxis(), o = n.getOtherAxis(a);
        ot(e, a) < 0 && e.push(a), ot(i, o) < 0 && i.push(o);
      }), {
        baseAxes: e,
        otherAxes: i
      };
    }, r.create = function(t, e) {
      var i = [];
      return t.eachComponent("grid", function(n, a) {
        var o = new r(n, t, e);
        o.name = "grid_" + a, o.resize(n, e, !0), n.coordinateSystem = o, i.push(o);
      }), t.eachSeries(function(n) {
        if (qg(n)) {
          var a = Kg(n), o = a.xAxisModel, s = a.yAxisModel, l = o.getCoordSysModel(), u = l.coordinateSystem;
          n.coordinateSystem = u.getCartesian(o.componentIndex, s.componentIndex);
        }
      }), i;
    }, r.dimensions = Nf, r;
  }()
);
function fh(r, t) {
  return r.getCoordSysModel() === t;
}
function Qg(r, t, e, i) {
  e.getAxesOnZeroOf = function() {
    return a ? [a] : [];
  };
  var n = r[t], a, o = e.model, s = o.get(["axisLine", "onZero"]), l = o.get(["axisLine", "onZeroAxisIndex"]);
  if (!s)
    return;
  if (l != null)
    jg(n[l]) && (a = n[l]);
  else
    for (var u in n)
      if (n.hasOwnProperty(u) && jg(n[u]) && !i[h(n[u])]) {
        a = n[u];
        break;
      }
  a && (i[h(a)] = !0);
  function h(f) {
    return f.dim + "_" + f.index;
  }
}
function jg(r) {
  return r && r.type !== "category" && r.type !== "time" && i2(r);
}
function PI(r, t) {
  var e = r.getExtent(), i = e[0] + e[1];
  r.toGlobalCoord = r.dim === "x" ? function(n) {
    return n + t;
  } : function(n) {
    return i - n + t;
  }, r.toLocalCoord = r.dim === "x" ? function(n) {
    return n - t;
  } : function(n) {
    return i - n + t;
  };
}
var Or = Math.PI, Hr = (
  /** @class */
  function() {
    function r(t, e) {
      this.group = new bt(), this.opt = e, this.axisModel = t, ut(e, {
        labelOffset: 0,
        nameDirection: 1,
        tickDirection: 1,
        labelDirection: 1,
        silent: !0,
        handleAutoShown: function() {
          return !0;
        }
      });
      var i = new bt({
        x: e.position[0],
        y: e.position[1],
        rotation: e.rotation
      });
      i.updateTransform(), this._transformGroup = i;
    }
    return r.prototype.hasBuilder = function(t) {
      return !!Jg[t];
    }, r.prototype.add = function(t) {
      Jg[t](this.opt, this.axisModel, this.group, this._transformGroup);
    }, r.prototype.getGroup = function() {
      return this.group;
    }, r.innerTextLayout = function(t, e, i) {
      var n = a0(e - t), a, o;
      return Os(n) ? (o = i > 0 ? "top" : "bottom", a = "center") : Os(n - Or) ? (o = i > 0 ? "bottom" : "top", a = "center") : (o = "middle", n > 0 && n < Or ? a = i > 0 ? "right" : "left" : a = i > 0 ? "left" : "right"), {
        rotation: n,
        textAlign: a,
        textVerticalAlign: o
      };
    }, r.makeAxisEventDataBase = function(t) {
      var e = {
        componentType: t.mainType,
        componentIndex: t.componentIndex
      };
      return e[t.mainType + "Index"] = t.componentIndex, e;
    }, r.isLabelSilent = function(t) {
      var e = t.get("tooltip");
      return t.get("silent") || !(t.get("triggerEvent") || e && e.show);
    }, r;
  }()
), Jg = {
  axisLine: function(r, t, e, i) {
    var n = t.get(["axisLine", "show"]);
    if (n === "auto" && r.handleAutoShown && (n = r.handleAutoShown("axisLine")), !!n) {
      var a = t.axis.getExtent(), o = i.transform, s = [a[0], 0], l = [a[1], 0], u = s[0] > l[0];
      o && (we(s, s, o), we(l, l, o));
      var h = B({
        lineCap: "round"
      }, t.getModel(["axisLine", "lineStyle"]).getLineStyle()), f = new gr({
        shape: {
          x1: s[0],
          y1: s[1],
          x2: l[0],
          y2: l[1]
        },
        style: h,
        strokeContainThreshold: r.strokeContainThreshold || 5,
        silent: !0,
        z2: 1
      });
      Ya(f.shape, f.style.lineWidth), f.anid = "line", e.add(f);
      var v = t.get(["axisLine", "symbol"]);
      if (v != null) {
        var c = t.get(["axisLine", "symbolSize"]);
        H(v) && (v = [v, v]), (H(c) || mt(c)) && (c = [c, c]);
        var d = El(t.get(["axisLine", "symbolOffset"]) || 0, c), p = c[0], g = c[1];
        D([{
          rotate: r.rotation + Math.PI / 2,
          offset: d[0],
          r: 0
        }, {
          rotate: r.rotation - Math.PI / 2,
          offset: d[1],
          r: Math.sqrt((s[0] - l[0]) * (s[0] - l[0]) + (s[1] - l[1]) * (s[1] - l[1]))
        }], function(m, y) {
          if (v[y] !== "none" && v[y] != null) {
            var _ = Te(v[y], -p / 2, -g / 2, p, g, h.stroke, !0), b = m.r + m.offset, x = u ? l : s;
            _.attr({
              rotation: m.rotate,
              x: x[0] + b * Math.cos(r.rotation),
              y: x[1] - b * Math.sin(r.rotation),
              silent: !0,
              z2: 11
            }), e.add(_);
          }
        });
      }
    }
  },
  axisTickLabel: function(r, t, e, i) {
    var n = EI(e, i, t, r), a = NI(e, i, t, r);
    if (kI(t, a, n), OI(e, i, t, r.tickDirection), t.get(["axisLabel", "hideOverlap"])) {
      var o = N1($(a, function(s) {
        return {
          label: s,
          priority: s.z2,
          defaultAttr: {
            ignore: s.ignore
          }
        };
      }));
      z1(o);
    }
  },
  axisName: function(r, t, e, i) {
    var n = Ii(r.axisName, t.get("name"));
    if (n) {
      var a = t.get("nameLocation"), o = r.nameDirection, s = t.getModel("nameTextStyle"), l = t.get("nameGap") || 0, u = t.axis.getExtent(), h = u[0] > u[1] ? -1 : 1, f = [
        a === "start" ? u[0] - h * l : a === "end" ? u[1] + h * l : (u[0] + u[1]) / 2,
        // Reuse labelOffset.
        em(a) ? r.labelOffset + o * l : 0
      ], v, c = t.get("nameRotate");
      c != null && (c = c * Or / 180);
      var d;
      em(a) ? v = Hr.innerTextLayout(
        r.rotation,
        c ?? r.rotation,
        // Adapt to axis.
        o
      ) : (v = RI(r.rotation, a, c || 0, u), d = r.axisNameAvailableWidth, d != null && (d = Math.abs(d / Math.sin(v.rotation)), !isFinite(d) && (d = null)));
      var p = s.getFont(), g = t.get("nameTruncate", !0) || {}, m = g.ellipsis, y = Ii(r.nameTruncateMaxWidth, g.maxWidth, d), _ = new At({
        x: f[0],
        y: f[1],
        rotation: v.rotation,
        silent: Hr.isLabelSilent(t),
        style: Be(s, {
          text: n,
          font: p,
          overflow: "truncate",
          width: y,
          ellipsis: m,
          fill: s.getTextColor() || t.get(["axisLine", "lineStyle", "color"]),
          align: s.get("align") || v.textAlign,
          verticalAlign: s.get("verticalAlign") || v.textVerticalAlign
        }),
        z2: 1
      });
      if (xl({
        el: _,
        componentModel: t,
        itemName: n
      }), _.__fullText = n, _.anid = "name", t.get("triggerEvent")) {
        var b = Hr.makeAxisEventDataBase(t);
        b.targetType = "axisName", b.name = n, rt(_).eventData = b;
      }
      i.add(_), _.updateTransform(), e.add(_), _.decomposeTransform();
    }
  }
};
function RI(r, t, e, i) {
  var n = a0(e - r), a, o, s = i[0] > i[1], l = t === "start" && !s || t !== "start" && s;
  return Os(n - Or / 2) ? (o = l ? "bottom" : "top", a = "center") : Os(n - Or * 1.5) ? (o = l ? "top" : "bottom", a = "center") : (o = "middle", n < Or * 1.5 && n > Or / 2 ? a = l ? "left" : "right" : a = l ? "right" : "left"), {
    rotation: n,
    textAlign: a,
    textVerticalAlign: o
  };
}
function kI(r, t, e) {
  if (!C1(r.axis)) {
    var i = r.get(["axisLabel", "showMinLabel"]), n = r.get(["axisLabel", "showMaxLabel"]);
    t = t || [], e = e || [];
    var a = t[0], o = t[1], s = t[t.length - 1], l = t[t.length - 2], u = e[0], h = e[1], f = e[e.length - 1], v = e[e.length - 2];
    i === !1 ? (de(a), de(u)) : tm(a, o) && (i ? (de(o), de(h)) : (de(a), de(u))), n === !1 ? (de(s), de(f)) : tm(l, s) && (n ? (de(l), de(v)) : (de(s), de(f)));
  }
}
function de(r) {
  r && (r.ignore = !0);
}
function tm(r, t) {
  var e = r && r.getBoundingRect().clone(), i = t && t.getBoundingRect().clone();
  if (!(!e || !i)) {
    var n = dc([]);
    return pc(n, n, -r.rotation), e.applyTransform(mn([], n, r.getLocalTransform())), i.applyTransform(mn([], n, t.getLocalTransform())), e.intersect(i);
  }
}
function em(r) {
  return r === "middle" || r === "center";
}
function Q1(r, t, e, i, n) {
  for (var a = [], o = [], s = [], l = 0; l < r.length; l++) {
    var u = r[l].coord;
    o[0] = u, o[1] = 0, s[0] = u, s[1] = e, t && (we(o, o, t), we(s, s, t));
    var h = new gr({
      shape: {
        x1: o[0],
        y1: o[1],
        x2: s[0],
        y2: s[1]
      },
      style: i,
      z2: 2,
      autoBatch: !0,
      silent: !0
    });
    Ya(h.shape, h.style.lineWidth), h.anid = n + "_" + r[l].tickValue, a.push(h);
  }
  return a;
}
function EI(r, t, e, i) {
  var n = e.axis, a = e.getModel("axisTick"), o = a.get("show");
  if (o === "auto" && i.handleAutoShown && (o = i.handleAutoShown("axisTick")), !(!o || n.scale.isBlank())) {
    for (var s = a.getModel("lineStyle"), l = i.tickDirection * a.get("length"), u = n.getTicksCoords(), h = Q1(u, t.transform, l, ut(s.getLineStyle(), {
      stroke: e.get(["axisLine", "lineStyle", "color"])
    }), "ticks"), f = 0; f < h.length; f++)
      r.add(h[f]);
    return h;
  }
}
function OI(r, t, e, i) {
  var n = e.axis, a = e.getModel("minorTick");
  if (!(!a.get("show") || n.scale.isBlank())) {
    var o = n.getMinorTicksCoords();
    if (o.length)
      for (var s = a.getModel("lineStyle"), l = i * a.get("length"), u = ut(s.getLineStyle(), ut(e.getModel("axisTick").getLineStyle(), {
        stroke: e.get(["axisLine", "lineStyle", "color"])
      })), h = 0; h < o.length; h++)
        for (var f = Q1(o[h], t.transform, l, u, "minorticks_" + h), v = 0; v < f.length; v++)
          r.add(f[v]);
  }
}
function NI(r, t, e, i) {
  var n = e.axis, a = Ii(i.axisLabelShow, e.get(["axisLabel", "show"]));
  if (!(!a || n.scale.isBlank())) {
    var o = e.getModel("axisLabel"), s = o.get("margin"), l = n.getViewLabels(), u = (Ii(i.labelRotate, o.get("rotate")) || 0) * Or / 180, h = Hr.innerTextLayout(i.rotation, u, i.labelDirection), f = e.getCategories && e.getCategories(!0), v = [], c = Hr.isLabelSilent(e), d = e.get("triggerEvent");
    return D(l, function(p, g) {
      var m = n.scale.type === "ordinal" ? n.scale.getRawOrdinalNumber(p.tickValue) : p.tickValue, y = p.formattedLabel, _ = p.rawLabel, b = o;
      if (f && f[m]) {
        var x = f[m];
        U(x) && x.textStyle && (b = new Mt(x.textStyle, o, e.ecModel));
      }
      var S = b.getTextColor() || e.get(["axisLine", "lineStyle", "color"]), w = n.dataToCoord(m), T = b.getShallow("align", !0) || h.textAlign, A = j(b.getShallow("alignMinLabel", !0), T), L = j(b.getShallow("alignMaxLabel", !0), T), M = b.getShallow("verticalAlign", !0) || b.getShallow("baseline", !0) || h.textVerticalAlign, C = j(b.getShallow("verticalAlignMinLabel", !0), M), I = j(b.getShallow("verticalAlignMaxLabel", !0), M), P = new At({
        x: w,
        y: i.labelOffset + i.labelDirection * s,
        rotation: h.rotation,
        silent: c,
        z2: 10 + (p.level || 0),
        style: Be(b, {
          text: y,
          align: g === 0 ? A : g === l.length - 1 ? L : T,
          verticalAlign: g === 0 ? C : g === l.length - 1 ? I : M,
          fill: X(S) ? S(
            // (1) In category axis with data zoom, tick is not the original
            // index of axis.data. So tick should not be exposed to user
            // in category axis.
            // (2) Compatible with previous version, which always use formatted label as
            // input. But in interval scale the formatted label is like '223,445', which
            // maked user replace ','. So we modify it to return original val but remain
            // it as 'string' to avoid error in replacing.
            n.type === "category" ? _ : n.type === "value" ? m + "" : m,
            g
          ) : S
        })
      });
      if (P.anid = "label_" + m, xl({
        el: P,
        componentModel: e,
        itemName: y,
        formatterParamsExtra: {
          isTruncated: function() {
            return P.isTruncated;
          },
          value: _,
          tickIndex: g
        }
      }), d) {
        var R = Hr.makeAxisEventDataBase(e);
        R.targetType = "axisLabel", R.value = _, R.tickIndex = g, n.type === "category" && (R.dataIndex = m), rt(P).eventData = R;
      }
      t.add(P), P.updateTransform(), v.push(P), r.add(P), P.decomposeTransform();
    }), v;
  }
}
function BI(r, t) {
  var e = {
    /**
     * key: makeKey(axis.model)
     * value: {
     *      axis,
     *      coordSys,
     *      axisPointerModel,
     *      triggerTooltip,
     *      triggerEmphasis,
     *      involveSeries,
     *      snap,
     *      seriesModels,
     *      seriesDataCount
     * }
     */
    axesInfo: {},
    seriesInvolved: !1,
    /**
     * key: makeKey(coordSys.model)
     * value: Object: key makeKey(axis.model), value: axisInfo
     */
    coordSysAxesInfo: {},
    coordSysMap: {}
  };
  return zI(e, r, t), e.seriesInvolved && VI(e, r), e;
}
function zI(r, t, e) {
  var i = t.getComponent("tooltip"), n = t.getComponent("axisPointer"), a = n.get("link", !0) || [], o = [];
  D(e.getCoordinateSystems(), function(s) {
    if (!s.axisPointerEnabled)
      return;
    var l = Ja(s.model), u = r.coordSysAxesInfo[l] = {};
    r.coordSysMap[l] = s;
    var h = s.model, f = h.getModel("tooltip", i);
    if (D(s.getAxes(), pt(p, !1, null)), s.getTooltipAxes && i && f.get("show")) {
      var v = f.get("trigger") === "axis", c = f.get(["axisPointer", "type"]) === "cross", d = s.getTooltipAxes(f.get(["axisPointer", "axis"]));
      (v || c) && D(d.baseAxes, pt(p, c ? "cross" : !0, v)), c && D(d.otherAxes, pt(p, "cross", !1));
    }
    function p(g, m, y) {
      var _ = y.model.getModel("axisPointer", n), b = _.get("show");
      if (!(!b || b === "auto" && !g && !zf(_))) {
        m == null && (m = _.get("triggerTooltip")), _ = g ? FI(y, f, n, t, g, m) : _;
        var x = _.get("snap"), S = _.get("triggerEmphasis"), w = Ja(y.model), T = m || x || y.type === "category", A = r.axesInfo[w] = {
          key: w,
          axis: y,
          coordSys: s,
          axisPointerModel: _,
          triggerTooltip: m,
          triggerEmphasis: S,
          involveSeries: T,
          snap: x,
          useHandle: zf(_),
          seriesModels: [],
          linkGroup: null
        };
        u[w] = A, r.seriesInvolved = r.seriesInvolved || T;
        var L = HI(a, y);
        if (L != null) {
          var M = o[L] || (o[L] = {
            axesInfo: {}
          });
          M.axesInfo[w] = A, M.mapper = a[L].mapper, A.linkGroup = M;
        }
      }
    }
  });
}
function FI(r, t, e, i, n, a) {
  var o = t.getModel("axisPointer"), s = ["type", "snap", "lineStyle", "shadowStyle", "label", "animation", "animationDurationUpdate", "animationEasingUpdate", "z"], l = {};
  D(s, function(v) {
    l[v] = Z(o.get(v));
  }), l.snap = r.type !== "category" && !!a, o.get("type") === "cross" && (l.type = "line");
  var u = l.label || (l.label = {});
  if (u.show == null && (u.show = !1), n === "cross") {
    var h = o.get(["label", "show"]);
    if (u.show = h ?? !0, !a) {
      var f = l.lineStyle = o.get("crossStyle");
      f && ut(u, f.textStyle);
    }
  }
  return r.model.getModel("axisPointer", new Mt(l, e, i));
}
function VI(r, t) {
  t.eachSeries(function(e) {
    var i = e.coordinateSystem, n = e.get(["tooltip", "trigger"], !0), a = e.get(["tooltip", "show"], !0);
    !i || n === "none" || n === !1 || n === "item" || a === !1 || e.get(["axisPointer", "show"], !0) === !1 || D(r.coordSysAxesInfo[Ja(i.model)], function(o) {
      var s = o.axis;
      i.getAxis(s.dim) === s && (o.seriesModels.push(e), o.seriesDataCount == null && (o.seriesDataCount = 0), o.seriesDataCount += e.getData().count());
    });
  });
}
function HI(r, t) {
  for (var e = t.model, i = t.dim, n = 0; n < r.length; n++) {
    var a = r[n] || {};
    if (ch(a[i + "AxisId"], e.id) || ch(a[i + "AxisIndex"], e.componentIndex) || ch(a[i + "AxisName"], e.name))
      return n;
  }
}
function ch(r, t) {
  return r === "all" || z(r) && ot(r, t) >= 0 || r === t;
}
function $I(r) {
  var t = cv(r);
  if (t) {
    var e = t.axisPointerModel, i = t.axis.scale, n = e.option, a = e.get("status"), o = e.get("value");
    o != null && (o = i.parse(o));
    var s = zf(e);
    a == null && (n.status = s ? "show" : "hide");
    var l = i.getExtent().slice();
    l[0] > l[1] && l.reverse(), // Pick a value on axis when initializing.
    (o == null || o > l[1]) && (o = l[1]), o < l[0] && (o = l[0]), n.value = o, s && (n.status = t.axis.scale.isBlank() ? "hide" : "show");
  }
}
function cv(r) {
  var t = (r.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
  return t && t.axesInfo[Ja(r)];
}
function GI(r) {
  var t = cv(r);
  return t && t.axisPointerModel;
}
function zf(r) {
  return !!r.get(["handle", "show"]);
}
function Ja(r) {
  return r.type + "||" + r.id;
}
var rm = {}, j1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.axisPointerClass && $I(e), r.prototype.render.apply(this, arguments), this._doUpdateAxisPointerClass(e, n, !0);
    }, t.prototype.updateAxisPointer = function(e, i, n, a) {
      this._doUpdateAxisPointerClass(e, n, !1);
    }, t.prototype.remove = function(e, i) {
      var n = this._axisPointer;
      n && n.remove(i);
    }, t.prototype.dispose = function(e, i) {
      this._disposeAxisPointer(i), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._doUpdateAxisPointerClass = function(e, i, n) {
      var a = t.getAxisPointerClass(this.axisPointerClass);
      if (a) {
        var o = GI(e);
        o ? (this._axisPointer || (this._axisPointer = new a())).render(e, o, i, n) : this._disposeAxisPointer(i);
      }
    }, t.prototype._disposeAxisPointer = function(e) {
      this._axisPointer && this._axisPointer.dispose(e), this._axisPointer = null;
    }, t.registerAxisPointerClass = function(e, i) {
      rm[e] = i;
    }, t.getAxisPointerClass = function(e) {
      return e && rm[e];
    }, t.type = "axis", t;
  }(he)
), Ff = yt();
function WI(r, t, e, i) {
  var n = e.axis;
  if (!n.scale.isBlank()) {
    var a = e.getModel("splitArea"), o = a.getModel("areaStyle"), s = o.get("color"), l = i.coordinateSystem.getRect(), u = n.getTicksCoords({
      tickModel: a,
      clamp: !0
    });
    if (u.length) {
      var h = s.length, f = Ff(r).splitAreaColors, v = Q(), c = 0;
      if (f)
        for (var d = 0; d < u.length; d++) {
          var p = f.get(u[d].tickValue);
          if (p != null) {
            c = (p + (h - 1) * d) % h;
            break;
          }
        }
      var g = n.toGlobalCoord(u[0].coord), m = o.getAreaStyle();
      s = z(s) ? s : [s];
      for (var d = 1; d < u.length; d++) {
        var y = n.toGlobalCoord(u[d].coord), _ = void 0, b = void 0, x = void 0, S = void 0;
        n.isHorizontal() ? (_ = g, b = l.y, x = y - _, S = l.height, g = _ + x) : (_ = l.x, b = g, x = l.width, S = y - b, g = b + S);
        var w = u[d - 1].tickValue;
        w != null && v.set(w, c), t.add(new _t({
          anid: w != null ? "area_" + w : null,
          shape: {
            x: _,
            y: b,
            width: x,
            height: S
          },
          style: ut({
            fill: s[c]
          }, m),
          autoBatch: !0,
          silent: !0
        })), c = (c + 1) % h;
      }
      Ff(r).splitAreaColors = v;
    }
  }
}
function UI(r) {
  Ff(r).splitAreaColors = null;
}
var YI = ["axisLine", "axisTickLabel", "axisName"], XI = ["splitArea", "splitLine", "minorSplitLine"], J1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.axisPointerClass = "CartesianAxisPointer", e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.group.removeAll();
      var o = this._axisGroup;
      if (this._axisGroup = new bt(), this.group.add(this._axisGroup), !!e.get("show")) {
        var s = e.getCoordSysModel(), l = Bf(s, e), u = new Hr(e, B({
          handleAutoShown: function(f) {
            for (var v = s.coordinateSystem.getCartesians(), c = 0; c < v.length; c++)
              if (Pf(v[c].getOtherAxis(e.axis).scale))
                return !0;
            return !1;
          }
        }, l));
        D(YI, u.add, u), this._axisGroup.add(u.getGroup()), D(XI, function(f) {
          e.get([f, "show"]) && ZI[f](this, this._axisGroup, e, s);
        }, this);
        var h = a && a.type === "changeAxisOrder" && a.isInitSort;
        h || $0(o, this._axisGroup, e), r.prototype.render.call(this, e, i, n, a);
      }
    }, t.prototype.remove = function() {
      UI(this);
    }, t.type = "cartesianAxis", t;
  }(j1)
), ZI = {
  splitLine: function(r, t, e, i) {
    var n = e.axis;
    if (!n.scale.isBlank()) {
      var a = e.getModel("splitLine"), o = a.getModel("lineStyle"), s = o.get("color"), l = a.get("showMinLine") !== !1, u = a.get("showMaxLine") !== !1;
      s = z(s) ? s : [s];
      for (var h = i.coordinateSystem.getRect(), f = n.isHorizontal(), v = 0, c = n.getTicksCoords({
        tickModel: a
      }), d = [], p = [], g = o.getLineStyle(), m = 0; m < c.length; m++) {
        var y = n.toGlobalCoord(c[m].coord);
        if (!(m === 0 && !l || m === c.length - 1 && !u)) {
          var _ = c[m].tickValue;
          f ? (d[0] = y, d[1] = h.y, p[0] = y, p[1] = h.y + h.height) : (d[0] = h.x, d[1] = y, p[0] = h.x + h.width, p[1] = y);
          var b = v++ % s.length, x = new gr({
            anid: _ != null ? "line_" + _ : null,
            autoBatch: !0,
            shape: {
              x1: d[0],
              y1: d[1],
              x2: p[0],
              y2: p[1]
            },
            style: ut({
              stroke: s[b]
            }, g),
            silent: !0
          });
          Ya(x.shape, g.lineWidth), t.add(x);
        }
      }
    }
  },
  minorSplitLine: function(r, t, e, i) {
    var n = e.axis, a = e.getModel("minorSplitLine"), o = a.getModel("lineStyle"), s = i.coordinateSystem.getRect(), l = n.isHorizontal(), u = n.getMinorTicksCoords();
    if (u.length)
      for (var h = [], f = [], v = o.getLineStyle(), c = 0; c < u.length; c++)
        for (var d = 0; d < u[c].length; d++) {
          var p = n.toGlobalCoord(u[c][d].coord);
          l ? (h[0] = p, h[1] = s.y, f[0] = p, f[1] = s.y + s.height) : (h[0] = s.x, h[1] = p, f[0] = s.x + s.width, f[1] = p);
          var g = new gr({
            anid: "minor_line_" + u[c][d].tickValue,
            autoBatch: !0,
            shape: {
              x1: h[0],
              y1: h[1],
              x2: f[0],
              y2: f[1]
            },
            style: v,
            silent: !0
          });
          Ya(g.shape, v.lineWidth), t.add(g);
        }
  },
  splitArea: function(r, t, e, i) {
    WI(r, t, e, i);
  }
}, tb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "xAxis", t;
  }(J1)
), qI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = tb.type, e;
    }
    return t.type = "yAxis", t;
  }(J1)
), KI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "grid", e;
    }
    return t.prototype.render = function(e, i) {
      this.group.removeAll(), e.get("show") && this.group.add(new _t({
        shape: e.coordinateSystem.getRect(),
        style: ut({
          fill: e.get("backgroundColor")
        }, e.getItemStyle()),
        silent: !0,
        z2: -1
      }));
    }, t.type = "grid", t;
  }(he)
), im = {
  // gridIndex: 0,
  // gridId: '',
  offset: 0
};
function QI(r) {
  r.registerComponentView(KI), r.registerComponentModel(bI), r.registerCoordinateSystem("cartesian2d", II), Yg(r, "x", Of, im), Yg(r, "y", Of, im), r.registerComponentView(tb), r.registerComponentView(qI), r.registerPreprocessor(function(t) {
    t.xAxis && t.yAxis && !t.grid && (t.grid = {});
  });
}
var nm = "\0_ec_interaction_mutex";
function am(r, t) {
  return !!jI(r)[t];
}
function jI(r) {
  return r[nm] || (r[nm] = {});
}
zi({
  type: "takeGlobalCursor",
  event: "globalCursorTaken",
  update: "update"
}, $t);
var JI = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i._zr = e;
      var n = W(i._mousedownHandler, i), a = W(i._mousemoveHandler, i), o = W(i._mouseupHandler, i), s = W(i._mousewheelHandler, i), l = W(i._pinchHandler, i);
      return i.enable = function(u, h) {
        this.disable(), this._opt = ut(Z(h) || {}, {
          zoomOnMouseWheel: !0,
          moveOnMouseMove: !0,
          // By default, wheel do not trigger move.
          moveOnMouseWheel: !1,
          preventDefaultMouseMove: !0
        }), u == null && (u = !0), (u === !0 || u === "move" || u === "pan") && (e.on("mousedown", n), e.on("mousemove", a), e.on("mouseup", o)), (u === !0 || u === "scale" || u === "zoom") && (e.on("mousewheel", s), e.on("pinch", l));
      }, i.disable = function() {
        e.off("mousedown", n), e.off("mousemove", a), e.off("mouseup", o), e.off("mousewheel", s), e.off("pinch", l);
      }, i;
    }
    return t.prototype.isDragging = function() {
      return this._dragging;
    }, t.prototype.isPinching = function() {
      return this._pinching;
    }, t.prototype.setPointerChecker = function(e) {
      this.pointerChecker = e;
    }, t.prototype.dispose = function() {
      this.disable();
    }, t.prototype._mousedownHandler = function(e) {
      if (!qv(e)) {
        for (var i = e.target; i; ) {
          if (i.draggable)
            return;
          i = i.__hostTarget || i.parent;
        }
        var n = e.offsetX, a = e.offsetY;
        this.pointerChecker && this.pointerChecker(e, n, a) && (this._x = n, this._y = a, this._dragging = !0);
      }
    }, t.prototype._mousemoveHandler = function(e) {
      if (!(!this._dragging || !xs("moveOnMouseMove", e, this._opt) || e.gestureEvent === "pinch" || am(this._zr, "globalPan"))) {
        var i = e.offsetX, n = e.offsetY, a = this._x, o = this._y, s = i - a, l = n - o;
        this._x = i, this._y = n, this._opt.preventDefaultMouseMove && dr(e.event), eb(this, "pan", "moveOnMouseMove", e, {
          dx: s,
          dy: l,
          oldX: a,
          oldY: o,
          newX: i,
          newY: n,
          isAvailableBehavior: null
        });
      }
    }, t.prototype._mouseupHandler = function(e) {
      qv(e) || (this._dragging = !1);
    }, t.prototype._mousewheelHandler = function(e) {
      var i = xs("zoomOnMouseWheel", e, this._opt), n = xs("moveOnMouseWheel", e, this._opt), a = e.wheelDelta, o = Math.abs(a), s = e.offsetX, l = e.offsetY;
      if (!(a === 0 || !i && !n)) {
        if (i) {
          var u = o > 3 ? 1.4 : o > 1 ? 1.2 : 1.1, h = a > 0 ? u : 1 / u;
          vh(this, "zoom", "zoomOnMouseWheel", e, {
            scale: h,
            originX: s,
            originY: l,
            isAvailableBehavior: null
          });
        }
        if (n) {
          var f = Math.abs(a), v = (a > 0 ? 1 : -1) * (f > 3 ? 0.4 : f > 1 ? 0.15 : 0.05);
          vh(this, "scrollMove", "moveOnMouseWheel", e, {
            scrollDelta: v,
            originX: s,
            originY: l,
            isAvailableBehavior: null
          });
        }
      }
    }, t.prototype._pinchHandler = function(e) {
      if (!am(this._zr, "globalPan")) {
        var i = e.pinchScale > 1 ? 1.1 : 1 / 1.1;
        vh(this, "zoom", null, e, {
          scale: i,
          originX: e.pinchX,
          originY: e.pinchY,
          isAvailableBehavior: null
        });
      }
    }, t;
  }(Ve)
);
function vh(r, t, e, i, n) {
  r.pointerChecker && r.pointerChecker(i, n.originX, n.originY) && (dr(i.event), eb(r, t, e, i, n));
}
function eb(r, t, e, i, n) {
  n.isAvailableBehavior = W(xs, null, e, i), r.trigger(t, n);
}
function xs(r, t, e) {
  var i = e[r];
  return !r || i && (!H(i) || t.event[i + "Key"]);
}
var to = D, tP = U, Js = -1, Gt = (
  /** @class */
  function() {
    function r(t) {
      var e = t.mappingMethod, i = t.type, n = this.option = Z(t);
      this.type = i, this.mappingMethod = e, this._normalizeData = iP[e];
      var a = r.visualHandlers[i];
      this.applyVisual = a.applyVisual, this.getColorMapper = a.getColorMapper, this._normalizedToVisual = a._normalizedToVisual[e], e === "piecewise" ? (dh(n), eP(n)) : e === "category" ? n.categories ? rP(n) : dh(n, !0) : (Je(e !== "linear" || n.dataExtent), dh(n));
    }
    return r.prototype.mapValueToVisual = function(t) {
      var e = this._normalizeData(t);
      return this._normalizedToVisual(e, t);
    }, r.prototype.getNormalizer = function() {
      return W(this._normalizeData, this);
    }, r.listVisualTypes = function() {
      return gt(r.visualHandlers);
    }, r.isValidType = function(t) {
      return r.visualHandlers.hasOwnProperty(t);
    }, r.eachVisual = function(t, e, i) {
      U(t) ? D(t, e, i) : e.call(i, t);
    }, r.mapVisual = function(t, e, i) {
      var n, a = z(t) ? [] : U(t) ? {} : (n = !0, null);
      return r.eachVisual(t, function(o, s) {
        var l = e.call(i, o, s);
        n ? a = l : a[s] = l;
      }), a;
    }, r.retrieveVisuals = function(t) {
      var e = {}, i;
      return t && to(r.visualHandlers, function(n, a) {
        t.hasOwnProperty(a) && (e[a] = t[a], i = !0);
      }), i ? e : null;
    }, r.prepareVisualTypes = function(t) {
      if (z(t))
        t = t.slice();
      else if (tP(t)) {
        var e = [];
        to(t, function(i, n) {
          e.push(n);
        }), t = e;
      } else
        return [];
      return t.sort(function(i, n) {
        return n === "color" && i !== "color" && i.indexOf("color") === 0 ? 1 : -1;
      }), t;
    }, r.dependsOn = function(t, e) {
      return e === "color" ? !!(t && t.indexOf(e) === 0) : t === e;
    }, r.findPieceIndex = function(t, e, i) {
      for (var n, a = 1 / 0, o = 0, s = e.length; o < s; o++) {
        var l = e[o].value;
        if (l != null) {
          if (l === t || H(l) && l === t + "")
            return o;
          i && v(l, o);
        }
      }
      for (var o = 0, s = e.length; o < s; o++) {
        var u = e[o], h = u.interval, f = u.close;
        if (h) {
          if (h[0] === -1 / 0) {
            if (rs(f[1], t, h[1]))
              return o;
          } else if (h[1] === 1 / 0) {
            if (rs(f[0], h[0], t))
              return o;
          } else if (rs(f[0], h[0], t) && rs(f[1], t, h[1]))
            return o;
          i && v(h[0], o), i && v(h[1], o);
        }
      }
      if (i)
        return t === 1 / 0 ? e.length - 1 : t === -1 / 0 ? 0 : n;
      function v(c, d) {
        var p = Math.abs(c - t);
        p < a && (a = p, n = d);
      }
    }, r.visualHandlers = {
      color: {
        applyVisual: sa("color"),
        getColorMapper: function() {
          var t = this.option;
          return W(t.mappingMethod === "category" ? function(e, i) {
            return !i && (e = this._normalizeData(e)), _a.call(this, e);
          } : function(e, i, n) {
            var a = !!n;
            return !i && (e = this._normalizeData(e)), n = au(e, t.parsedVisual, n), a ? n : fr(n, "rgba");
          }, this);
        },
        _normalizedToVisual: {
          linear: function(t) {
            return fr(au(t, this.option.parsedVisual), "rgba");
          },
          category: _a,
          piecewise: function(t, e) {
            var i = Hf.call(this, e);
            return i == null && (i = fr(au(t, this.option.parsedVisual), "rgba")), i;
          },
          fixed: di
        }
      },
      colorHue: es(function(t, e) {
        return ou(t, e);
      }),
      colorSaturation: es(function(t, e) {
        return ou(t, null, e);
      }),
      colorLightness: es(function(t, e) {
        return ou(t, null, null, e);
      }),
      colorAlpha: es(function(t, e) {
        return Gx(t, e);
      }),
      decal: {
        applyVisual: sa("decal"),
        _normalizedToVisual: {
          linear: null,
          category: _a,
          piecewise: null,
          fixed: null
        }
      },
      opacity: {
        applyVisual: sa("opacity"),
        _normalizedToVisual: Vf([0, 1])
      },
      liftZ: {
        applyVisual: sa("liftZ"),
        _normalizedToVisual: {
          linear: di,
          category: di,
          piecewise: di,
          fixed: di
        }
      },
      symbol: {
        applyVisual: function(t, e, i) {
          var n = this.mapValueToVisual(t);
          i("symbol", n);
        },
        _normalizedToVisual: {
          linear: om,
          category: _a,
          piecewise: function(t, e) {
            var i = Hf.call(this, e);
            return i == null && (i = om.call(this, t)), i;
          },
          fixed: di
        }
      },
      symbolSize: {
        applyVisual: sa("symbolSize"),
        _normalizedToVisual: Vf([0, 1])
      }
    }, r;
  }()
);
function eP(r) {
  var t = r.pieceList;
  r.hasSpecialVisual = !1, D(t, function(e, i) {
    e.originIndex = i, e.visual != null && (r.hasSpecialVisual = !0);
  });
}
function rP(r) {
  var t = r.categories, e = r.categoryMap = {}, i = r.visual;
  if (to(t, function(o, s) {
    e[o] = s;
  }), !z(i)) {
    var n = [];
    U(i) ? to(i, function(o, s) {
      var l = e[s];
      n[l ?? Js] = o;
    }) : n[Js] = i, i = rb(r, n);
  }
  for (var a = t.length - 1; a >= 0; a--)
    i[a] == null && (delete e[t[a]], t.pop());
}
function dh(r, t) {
  var e = r.visual, i = [];
  U(e) ? to(e, function(a) {
    i.push(a);
  }) : e != null && i.push(e);
  var n = {
    color: 1,
    symbol: 1
  };
  !t && i.length === 1 && !n.hasOwnProperty(r.type) && (i[1] = i[0]), rb(r, i);
}
function es(r) {
  return {
    applyVisual: function(t, e, i) {
      var n = this.mapValueToVisual(t);
      i("color", r(e("color"), n));
    },
    _normalizedToVisual: Vf([0, 1])
  };
}
function om(r) {
  var t = this.option.visual;
  return t[Math.round(St(r, [0, 1], [0, t.length - 1], !0))] || {};
}
function sa(r) {
  return function(t, e, i) {
    i(r, this.mapValueToVisual(t));
  };
}
function _a(r) {
  var t = this.option.visual;
  return t[this.option.loop && r !== Js ? r % t.length : r];
}
function di() {
  return this.option.visual[0];
}
function Vf(r) {
  return {
    linear: function(t) {
      return St(t, r, this.option.visual, !0);
    },
    category: _a,
    piecewise: function(t, e) {
      var i = Hf.call(this, e);
      return i == null && (i = St(t, r, this.option.visual, !0)), i;
    },
    fixed: di
  };
}
function Hf(r) {
  var t = this.option, e = t.pieceList;
  if (t.hasSpecialVisual) {
    var i = Gt.findPieceIndex(r, e), n = e[i];
    if (n && n.visual)
      return n.visual[this.type];
  }
}
function rb(r, t) {
  return r.visual = t, r.type === "color" && (r.parsedVisual = $(t, function(e) {
    var i = Me(e);
    return i || [0, 0, 0, 1];
  })), t;
}
var iP = {
  linear: function(r) {
    return St(r, this.option.dataExtent, [0, 1], !0);
  },
  piecewise: function(r) {
    var t = this.option.pieceList, e = Gt.findPieceIndex(r, t, !0);
    if (e != null)
      return St(e, [0, t.length - 1], [0, 1], !0);
  },
  category: function(r) {
    var t = this.option.categories ? this.option.categoryMap[r] : r;
    return t ?? Js;
  },
  fixed: $t
};
function rs(r, t, e) {
  return r ? t <= e : t < e;
}
var sm = gr.prototype, ph = bl.prototype, ib = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
      this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.percent = 1;
    }
    return r;
  }()
);
(function(r) {
  O(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t;
})(ib);
function gh(r) {
  return isNaN(+r.cpx1) || isNaN(+r.cpy1);
}
var nP = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "ec-line", i;
    }
    return t.prototype.getDefaultStyle = function() {
      return {
        stroke: "#000",
        fill: null
      };
    }, t.prototype.getDefaultShape = function() {
      return new ib();
    }, t.prototype.buildPath = function(e, i) {
      gh(i) ? sm.buildPath.call(this, e, i) : ph.buildPath.call(this, e, i);
    }, t.prototype.pointAt = function(e) {
      return gh(this.shape) ? sm.pointAt.call(this, e) : ph.pointAt.call(this, e);
    }, t.prototype.tangentAt = function(e) {
      var i = this.shape, n = gh(i) ? [i.x2 - i.x1, i.y2 - i.y1] : ph.tangentAt.call(this, e);
      return cc(n, n);
    }, t;
  }(ft)
), mh = ["fromSymbol", "toSymbol"];
function lm(r) {
  return "_" + r + "Type";
}
function um(r, t, e) {
  var i = t.getItemVisual(e, r);
  if (!i || i === "none")
    return i;
  var n = t.getItemVisual(e, r + "Size"), a = t.getItemVisual(e, r + "Rotate"), o = t.getItemVisual(e, r + "Offset"), s = t.getItemVisual(e, r + "KeepAspect"), l = Qc(n), u = El(o || 0, l);
  return i + l + u + (a || "") + (s || "");
}
function hm(r, t, e) {
  var i = t.getItemVisual(e, r);
  if (!(!i || i === "none")) {
    var n = t.getItemVisual(e, r + "Size"), a = t.getItemVisual(e, r + "Rotate"), o = t.getItemVisual(e, r + "Offset"), s = t.getItemVisual(e, r + "KeepAspect"), l = Qc(n), u = El(o || 0, l), h = Te(i, -l[0] / 2 + u[0], -l[1] / 2 + u[1], l[0], l[1], null, s);
    return h.__specifiedRotation = a == null || isNaN(a) ? void 0 : +a * Math.PI / 180 || 0, h.name = r, h;
  }
}
function aP(r) {
  var t = new nP({
    name: "line",
    subPixelOptimize: !0
  });
  return $f(t.shape, r), t;
}
function $f(r, t) {
  r.x1 = t[0][0], r.y1 = t[0][1], r.x2 = t[1][0], r.y2 = t[1][1], r.percent = 1;
  var e = t[2];
  e ? (r.cpx1 = e[0], r.cpy1 = e[1]) : (r.cpx1 = NaN, r.cpy1 = NaN);
}
var oP = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n) {
      var a = r.call(this) || this;
      return a._createLine(e, i, n), a;
    }
    return t.prototype._createLine = function(e, i, n) {
      var a = e.hostModel, o = e.getItemLayout(i), s = aP(o);
      s.shape.percent = 0, ue(s, {
        shape: {
          percent: 1
        }
      }, a, i), this.add(s), D(mh, function(l) {
        var u = hm(l, e, i);
        this.add(u), this[lm(l)] = um(l, e, i);
      }, this), this._updateCommonStl(e, i, n);
    }, t.prototype.updateData = function(e, i, n) {
      var a = e.hostModel, o = this.childOfName("line"), s = e.getItemLayout(i), l = {
        shape: {}
      };
      $f(l.shape, s), Nt(o, l, a, i), D(mh, function(u) {
        var h = um(u, e, i), f = lm(u);
        if (this[f] !== h) {
          this.remove(this.childOfName(u));
          var v = hm(u, e, i);
          this.add(v);
        }
        this[f] = h;
      }, this), this._updateCommonStl(e, i, n);
    }, t.prototype.getLinePath = function() {
      return this.childAt(0);
    }, t.prototype._updateCommonStl = function(e, i, n) {
      var a = e.hostModel, o = this.childOfName("line"), s = n && n.emphasisLineStyle, l = n && n.blurLineStyle, u = n && n.selectLineStyle, h = n && n.labelStatesModels, f = n && n.emphasisDisabled, v = n && n.focus, c = n && n.blurScope;
      if (!n || e.hasItemOption) {
        var d = e.getItemModel(i), p = d.getModel("emphasis");
        s = p.getModel("lineStyle").getLineStyle(), l = d.getModel(["blur", "lineStyle"]).getLineStyle(), u = d.getModel(["select", "lineStyle"]).getLineStyle(), f = p.get("disabled"), v = p.get("focus"), c = p.get("blurScope"), h = En(d);
      }
      var g = e.getItemVisual(i, "style"), m = g.stroke;
      o.useStyle(g), o.style.fill = null, o.style.strokeNoScale = !0, o.ensureState("emphasis").style = s, o.ensureState("blur").style = l, o.ensureState("select").style = u, D(mh, function(S) {
        var w = this.childOfName(S);
        if (w) {
          w.setColor(m), w.style.opacity = g.opacity;
          for (var T = 0; T < ie.length; T++) {
            var A = ie[T], L = o.getState(A);
            if (L) {
              var M = L.style || {}, C = w.ensureState(A), I = C.style || (C.style = {});
              M.stroke != null && (I[w.__isEmptyBrush ? "stroke" : "fill"] = M.stroke), M.opacity != null && (I.opacity = M.opacity);
            }
          }
          w.markRedraw();
        }
      }, this);
      var y = a.getRawValue(i);
      ho(this, h, {
        labelDataIndex: i,
        labelFetcher: {
          getFormattedLabel: function(S, w) {
            return a.getFormattedLabel(S, w, e.dataType);
          }
        },
        inheritColor: m || "#000",
        defaultOpacity: g.opacity,
        defaultText: (y == null ? e.getName(i) : isFinite(y) ? Ct(y) : y) + ""
      });
      var _ = this.getTextContent();
      if (_) {
        var b = h.normal;
        _.__align = _.style.align, _.__verticalAlign = _.style.verticalAlign, _.__position = b.get("position") || "middle";
        var x = b.get("distance");
        z(x) || (x = [x, x]), _.__labelDistance = x;
      }
      this.setTextConfig({
        position: null,
        local: !0,
        inside: !1
        // Can't be inside for stroke element.
      }), Ua(this, v, c, f);
    }, t.prototype.highlight = function() {
      Ga(this);
    }, t.prototype.downplay = function() {
      Wa(this);
    }, t.prototype.updateLayout = function(e, i) {
      this.setLinePoints(e.getItemLayout(i));
    }, t.prototype.setLinePoints = function(e) {
      var i = this.childOfName("line");
      $f(i.shape, e), i.dirty();
    }, t.prototype.beforeUpdate = function() {
      var e = this, i = e.childOfName("fromSymbol"), n = e.childOfName("toSymbol"), a = e.getTextContent();
      if (!i && !n && (!a || a.ignore))
        return;
      for (var o = 1, s = this.parent; s; )
        s.scaleX && (o /= s.scaleX), s = s.parent;
      var l = e.childOfName("line");
      if (!this.__dirty && !l.__dirty)
        return;
      var u = l.shape.percent, h = l.pointAt(0), f = l.pointAt(u), v = By([], f, h);
      cc(v, v);
      function c(L, M) {
        var C = L.__specifiedRotation;
        if (C == null) {
          var I = l.tangentAt(M);
          L.attr("rotation", (M === 1 ? -1 : 1) * Math.PI / 2 - Math.atan2(I[1], I[0]));
        } else
          L.attr("rotation", C);
      }
      if (i && (i.setPosition(h), c(i, 0), i.scaleX = i.scaleY = o * u, i.markRedraw()), n && (n.setPosition(f), c(n, 1), n.scaleX = n.scaleY = o * u, n.markRedraw()), a && !a.ignore) {
        a.x = a.y = 0, a.originX = a.originY = 0;
        var d = void 0, p = void 0, g = a.__labelDistance, m = g[0] * o, y = g[1] * o, _ = u / 2, b = l.tangentAt(_), x = [b[1], -b[0]], S = l.pointAt(_);
        x[1] > 0 && (x[0] = -x[0], x[1] = -x[1]);
        var w = b[0] < 0 ? -1 : 1;
        if (a.__position !== "start" && a.__position !== "end") {
          var T = -Math.atan2(b[1], b[0]);
          f[0] < h[0] && (T = Math.PI + T), a.rotation = T;
        }
        var A = void 0;
        switch (a.__position) {
          case "insideStartTop":
          case "insideMiddleTop":
          case "insideEndTop":
          case "middle":
            A = -y, p = "bottom";
            break;
          case "insideStartBottom":
          case "insideMiddleBottom":
          case "insideEndBottom":
            A = y, p = "top";
            break;
          default:
            A = 0, p = "middle";
        }
        switch (a.__position) {
          case "end":
            a.x = v[0] * m + f[0], a.y = v[1] * y + f[1], d = v[0] > 0.8 ? "left" : v[0] < -0.8 ? "right" : "center", p = v[1] > 0.8 ? "top" : v[1] < -0.8 ? "bottom" : "middle";
            break;
          case "start":
            a.x = -v[0] * m + h[0], a.y = -v[1] * y + h[1], d = v[0] > 0.8 ? "right" : v[0] < -0.8 ? "left" : "center", p = v[1] > 0.8 ? "bottom" : v[1] < -0.8 ? "top" : "middle";
            break;
          case "insideStartTop":
          case "insideStart":
          case "insideStartBottom":
            a.x = m * w + h[0], a.y = h[1] + A, d = b[0] < 0 ? "right" : "left", a.originX = -m * w, a.originY = -A;
            break;
          case "insideMiddleTop":
          case "insideMiddle":
          case "insideMiddleBottom":
          case "middle":
            a.x = S[0], a.y = S[1] + A, d = "center", a.originY = -A;
            break;
          case "insideEndTop":
          case "insideEnd":
          case "insideEndBottom":
            a.x = -m * w + f[0], a.y = f[1] + A, d = b[0] >= 0 ? "right" : "left", a.originX = m * w, a.originY = -A;
            break;
        }
        a.scaleX = a.scaleY = o, a.setStyle({
          // Use the user specified text align and baseline first
          verticalAlign: a.__verticalAlign || p,
          align: a.__align || d
        });
      }
    }, t;
  }(bt)
), sP = (
  /** @class */
  function() {
    function r(t) {
      this.group = new bt(), this._LineCtor = t || oP;
    }
    return r.prototype.updateData = function(t) {
      var e = this;
      this._progressiveEls = null;
      var i = this, n = i.group, a = i._lineData;
      i._lineData = t, a || n.removeAll();
      var o = fm(t);
      t.diff(a).add(function(s) {
        e._doAdd(t, s, o);
      }).update(function(s, l) {
        e._doUpdate(a, t, l, s, o);
      }).remove(function(s) {
        n.remove(a.getItemGraphicEl(s));
      }).execute();
    }, r.prototype.updateLayout = function() {
      var t = this._lineData;
      t && t.eachItemGraphicEl(function(e, i) {
        e.updateLayout(t, i);
      }, this);
    }, r.prototype.incrementalPrepareUpdate = function(t) {
      this._seriesScope = fm(t), this._lineData = null, this.group.removeAll();
    }, r.prototype.incrementalUpdate = function(t, e) {
      this._progressiveEls = [];
      function i(s) {
        !s.isGroup && !lP(s) && (s.incremental = !0, s.ensureState("emphasis").hoverLayer = !0);
      }
      for (var n = t.start; n < t.end; n++) {
        var a = e.getItemLayout(n);
        if (yh(a)) {
          var o = new this._LineCtor(e, n, this._seriesScope);
          o.traverse(i), this.group.add(o), e.setItemGraphicEl(n, o), this._progressiveEls.push(o);
        }
      }
    }, r.prototype.remove = function() {
      this.group.removeAll();
    }, r.prototype.eachRendered = function(t) {
      uo(this._progressiveEls || this.group, t);
    }, r.prototype._doAdd = function(t, e, i) {
      var n = t.getItemLayout(e);
      if (yh(n)) {
        var a = new this._LineCtor(t, e, i);
        t.setItemGraphicEl(e, a), this.group.add(a);
      }
    }, r.prototype._doUpdate = function(t, e, i, n, a) {
      var o = t.getItemGraphicEl(i);
      if (!yh(e.getItemLayout(n))) {
        this.group.remove(o);
        return;
      }
      o ? o.updateData(e, n, a) : o = new this._LineCtor(e, n, a), e.setItemGraphicEl(n, o), this.group.add(o);
    }, r;
  }()
);
function lP(r) {
  return r.animators && r.animators.length > 0;
}
function fm(r) {
  var t = r.hostModel, e = t.getModel("emphasis");
  return {
    lineStyle: t.getModel("lineStyle").getLineStyle(),
    emphasisLineStyle: e.getModel(["lineStyle"]).getLineStyle(),
    blurLineStyle: t.getModel(["blur", "lineStyle"]).getLineStyle(),
    selectLineStyle: t.getModel(["select", "lineStyle"]).getLineStyle(),
    emphasisDisabled: e.get("disabled"),
    blurScope: e.get("blurScope"),
    focus: e.get("focus"),
    labelStatesModels: En(t)
  };
}
function cm(r) {
  return isNaN(r[0]) || isNaN(r[1]);
}
function yh(r) {
  return r && !cm(r[0]) && !cm(r[1]);
}
function vo(r, t, e, i, n, a) {
  r = r || 0;
  var o = e[1] - e[0];
  if (n != null && (n = tn(n, [0, o])), a != null && (a = Math.max(a, n ?? 0)), i === "all") {
    var s = Math.abs(t[1] - t[0]);
    s = tn(s, [0, o]), n = a = tn(s, [n, a]), i = 0;
  }
  t[0] = tn(t[0], e), t[1] = tn(t[1], e);
  var l = _h(t, i);
  t[i] += r;
  var u = n || 0, h = e.slice();
  l.sign < 0 ? h[0] += u : h[1] -= u, t[i] = tn(t[i], h);
  var f;
  return f = _h(t, i), n != null && (f.sign !== l.sign || f.span < n) && (t[1 - i] = t[i] + l.sign * n), f = _h(t, i), a != null && f.span > a && (t[1 - i] = t[i] + f.sign * a), t;
}
function _h(r, t) {
  var e = r[t] - r[1 - t];
  return {
    span: Math.abs(e),
    sign: e > 0 ? -1 : e < 0 ? 1 : t ? -1 : 1
  };
}
function tn(r, t) {
  return Math.min(t[1] != null ? t[1] : 1 / 0, Math.max(t[0] != null ? t[0] : -1 / 0, r));
}
var pi = yt(), vm = Z, bh = W, uP = (
  /** @class */
  function() {
    function r() {
      this._dragging = !1, this.animationThreshold = 15;
    }
    return r.prototype.render = function(t, e, i, n) {
      var a = e.get("value"), o = e.get("status");
      if (this._axisModel = t, this._axisPointerModel = e, this._api = i, !(!n && this._lastValue === a && this._lastStatus === o)) {
        this._lastValue = a, this._lastStatus = o;
        var s = this._group, l = this._handle;
        if (!o || o === "hide") {
          s && s.hide(), l && l.hide();
          return;
        }
        s && s.show(), l && l.show();
        var u = {};
        this.makeElOption(u, a, t, e, i);
        var h = u.graphicKey;
        h !== this._lastGraphicKey && this.clear(i), this._lastGraphicKey = h;
        var f = this._moveAnimation = this.determineAnimation(t, e);
        if (!s)
          s = this._group = new bt(), this.createPointerEl(s, u, t, e), this.createLabelEl(s, u, t, e), i.getZr().add(s);
        else {
          var v = pt(dm, e, f);
          this.updatePointerEl(s, u, v), this.updateLabelEl(s, u, v, e);
        }
        gm(s, e, !0), this._renderHandle(a);
      }
    }, r.prototype.remove = function(t) {
      this.clear(t);
    }, r.prototype.dispose = function(t) {
      this.clear(t);
    }, r.prototype.determineAnimation = function(t, e) {
      var i = e.get("animation"), n = t.axis, a = n.type === "category", o = e.get("snap");
      if (!o && !a)
        return !1;
      if (i === "auto" || i == null) {
        var s = this.animationThreshold;
        if (a && n.getBandWidth() > s)
          return !0;
        if (o) {
          var l = cv(t).seriesDataCount, u = n.getExtent();
          return Math.abs(u[0] - u[1]) / l > s;
        }
        return !1;
      }
      return i === !0;
    }, r.prototype.makeElOption = function(t, e, i, n, a) {
    }, r.prototype.createPointerEl = function(t, e, i, n) {
      var a = e.pointer;
      if (a) {
        var o = pi(t).pointerEl = new UT[a.type](vm(e.pointer));
        t.add(o);
      }
    }, r.prototype.createLabelEl = function(t, e, i, n) {
      if (e.label) {
        var a = pi(t).labelEl = new At(vm(e.label));
        t.add(a), pm(a, n);
      }
    }, r.prototype.updatePointerEl = function(t, e, i) {
      var n = pi(t).pointerEl;
      n && e.pointer && (n.setStyle(e.pointer.style), i(n, {
        shape: e.pointer.shape
      }));
    }, r.prototype.updateLabelEl = function(t, e, i, n) {
      var a = pi(t).labelEl;
      a && (a.setStyle(e.label.style), i(a, {
        // Consider text length change in vertical axis, animation should
        // be used on shape, otherwise the effect will be weird.
        // TODOTODO
        // shape: elOption.label.shape,
        x: e.label.x,
        y: e.label.y
      }), pm(a, n));
    }, r.prototype._renderHandle = function(t) {
      if (!(this._dragging || !this.updateHandleTransform)) {
        var e = this._axisPointerModel, i = this._api.getZr(), n = this._handle, a = e.getModel("handle"), o = e.get("status");
        if (!a.get("show") || !o || o === "hide") {
          n && i.remove(n), this._handle = null;
          return;
        }
        var s;
        this._handle || (s = !0, n = this._handle = Oc(a.get("icon"), {
          cursor: "move",
          draggable: !0,
          onmousemove: function(u) {
            dr(u.event);
          },
          onmousedown: bh(this._onHandleDragMove, this, 0, 0),
          drift: bh(this._onHandleDragMove, this),
          ondragend: bh(this._onHandleDragEnd, this)
        }), i.add(n)), gm(n, e, !1), n.setStyle(a.getItemStyle(null, ["color", "borderColor", "borderWidth", "opacity", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"]));
        var l = a.get("size");
        z(l) || (l = [l, l]), n.scaleX = l[0] / 2, n.scaleY = l[1] / 2, Rl(this, "_doDispatchAxisPointer", a.get("throttle") || 0, "fixRate"), this._moveHandleToValue(t, s);
      }
    }, r.prototype._moveHandleToValue = function(t, e) {
      dm(this._axisPointerModel, !e && this._moveAnimation, this._handle, Sh(this.getHandleTransform(t, this._axisModel, this._axisPointerModel)));
    }, r.prototype._onHandleDragMove = function(t, e) {
      var i = this._handle;
      if (i) {
        this._dragging = !0;
        var n = this.updateHandleTransform(Sh(i), [t, e], this._axisModel, this._axisPointerModel);
        this._payloadInfo = n, i.stopAnimation(), i.attr(Sh(n)), pi(i).lastProp = null, this._doDispatchAxisPointer();
      }
    }, r.prototype._doDispatchAxisPointer = function() {
      var t = this._handle;
      if (t) {
        var e = this._payloadInfo, i = this._axisModel;
        this._api.dispatchAction({
          type: "updateAxisPointer",
          x: e.cursorPoint[0],
          y: e.cursorPoint[1],
          tooltipOption: e.tooltipOption,
          axesInfo: [{
            axisDim: i.axis.dim,
            axisIndex: i.componentIndex
          }]
        });
      }
    }, r.prototype._onHandleDragEnd = function() {
      this._dragging = !1;
      var t = this._handle;
      if (t) {
        var e = this._axisPointerModel.get("value");
        this._moveHandleToValue(e), this._api.dispatchAction({
          type: "hideTip"
        });
      }
    }, r.prototype.clear = function(t) {
      this._lastValue = null, this._lastStatus = null;
      var e = t.getZr(), i = this._group, n = this._handle;
      e && i && (this._lastGraphicKey = null, i && e.remove(i), n && e.remove(n), this._group = null, this._handle = null, this._payloadInfo = null), Ys(this, "_doDispatchAxisPointer");
    }, r.prototype.doClear = function() {
    }, r.prototype.buildLabel = function(t, e, i) {
      return i = i || 0, {
        x: t[i],
        y: t[1 - i],
        width: e[i],
        height: e[1 - i]
      };
    }, r;
  }()
);
function dm(r, t, e, i) {
  nb(pi(e).lastProp, i) || (pi(e).lastProp = i, t ? Nt(e, i, r) : (e.stopAnimation(), e.attr(i)));
}
function nb(r, t) {
  if (U(r) && U(t)) {
    var e = !0;
    return D(t, function(i, n) {
      e = e && nb(r[n], i);
    }), !!e;
  } else
    return r === t;
}
function pm(r, t) {
  r[t.get(["label", "show"]) ? "show" : "hide"]();
}
function Sh(r) {
  return {
    x: r.x || 0,
    y: r.y || 0,
    rotation: r.rotation || 0
  };
}
function gm(r, t, e) {
  var i = t.get("z"), n = t.get("zlevel");
  r && r.traverse(function(a) {
    a.type !== "group" && (i != null && (a.z = i), n != null && (a.zlevel = n), a.silent = e);
  });
}
function hP(r) {
  var t = r.get("type"), e = r.getModel(t + "Style"), i;
  return t === "line" ? (i = e.getLineStyle(), i.fill = null) : t === "shadow" && (i = e.getAreaStyle(), i.stroke = null), i;
}
function fP(r, t, e, i, n) {
  var a = e.get("value"), o = ab(a, t.axis, t.ecModel, e.get("seriesDataIndices"), {
    precision: e.get(["label", "precision"]),
    formatter: e.get(["label", "formatter"])
  }), s = e.getModel("label"), l = fo(s.get("padding") || 0), u = s.getFont(), h = mc(o, u), f = n.position, v = h.width + l[1] + l[3], c = h.height + l[0] + l[2], d = n.align;
  d === "right" && (f[0] -= v), d === "center" && (f[0] -= v / 2);
  var p = n.verticalAlign;
  p === "bottom" && (f[1] -= c), p === "middle" && (f[1] -= c / 2), cP(f, v, c, i);
  var g = s.get("backgroundColor");
  (!g || g === "auto") && (g = t.get(["axisLine", "lineStyle", "color"])), r.label = {
    // shape: {x: 0, y: 0, width: width, height: height, r: labelModel.get('borderRadius')},
    x: f[0],
    y: f[1],
    style: Be(s, {
      text: o,
      font: u,
      fill: s.getTextColor(),
      padding: l,
      backgroundColor: g
    }),
    // Label should be over axisPointer.
    z2: 10
  };
}
function cP(r, t, e, i) {
  var n = i.getWidth(), a = i.getHeight();
  r[0] = Math.min(r[0] + t, n) - t, r[1] = Math.min(r[1] + e, a) - e, r[0] = Math.max(r[0], 0), r[1] = Math.max(r[1], 0);
}
function ab(r, t, e, i, n) {
  r = t.scale.parse(r);
  var a = t.scale.getLabel({
    value: r
  }, {
    // If `precision` is set, width can be fixed (like '12.00500'), which
    // helps to debounce when when moving label.
    precision: n.precision
  }), o = n.formatter;
  if (o) {
    var s = {
      value: sv(t, {
        value: r
      }),
      axisDimension: t.dim,
      axisIndex: t.index,
      seriesData: []
    };
    D(i, function(l) {
      var u = e.getSeriesByIndex(l.seriesIndex), h = l.dataIndexInside, f = u && u.getDataParams(h);
      f && s.seriesData.push(f);
    }), H(o) ? a = o.replace("{value}", a) : X(o) && (a = o(s));
  }
  return a;
}
function ob(r, t, e) {
  var i = gn();
  return pc(i, i, e.rotation), Yh(i, i, e.position), Fr([r.dataToCoord(t), (e.labelOffset || 0) + (e.labelDirection || 1) * (e.labelMargin || 0)], i);
}
function vP(r, t, e, i, n, a) {
  var o = Hr.innerTextLayout(e.rotation, 0, e.labelDirection);
  e.labelMargin = n.get(["label", "margin"]), fP(t, i, n, a, {
    position: ob(i.axis, r, e),
    align: o.textAlign,
    verticalAlign: o.textVerticalAlign
  });
}
function dP(r, t, e) {
  return e = e || 0, {
    x1: r[e],
    y1: r[1 - e],
    x2: t[e],
    y2: t[1 - e]
  };
}
function pP(r, t, e) {
  return e = e || 0, {
    x: r[e],
    y: r[1 - e],
    width: t[e],
    height: t[1 - e]
  };
}
var gP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.makeElOption = function(e, i, n, a, o) {
      var s = n.axis, l = s.grid, u = a.get("type"), h = mm(l, s).getOtherAxis(s).getGlobalExtent(), f = s.toGlobalCoord(s.dataToCoord(i, !0));
      if (u && u !== "none") {
        var v = hP(a), c = mP[u](s, f, h);
        c.style = v, e.graphicKey = c.type, e.pointer = c;
      }
      var d = Bf(l.model, n);
      vP(
        // @ts-ignore
        i,
        e,
        d,
        n,
        a,
        o
      );
    }, t.prototype.getHandleTransform = function(e, i, n) {
      var a = Bf(i.axis.grid.model, i, {
        labelInside: !1
      });
      a.labelMargin = n.get(["handle", "margin"]);
      var o = ob(i.axis, e, a);
      return {
        x: o[0],
        y: o[1],
        rotation: a.rotation + (a.labelDirection < 0 ? Math.PI : 0)
      };
    }, t.prototype.updateHandleTransform = function(e, i, n, a) {
      var o = n.axis, s = o.grid, l = o.getGlobalExtent(!0), u = mm(s, o).getOtherAxis(o).getGlobalExtent(), h = o.dim === "x" ? 0 : 1, f = [e.x, e.y];
      f[h] += i[h], f[h] = Math.min(l[1], f[h]), f[h] = Math.max(l[0], f[h]);
      var v = (u[1] + u[0]) / 2, c = [v, v];
      c[h] = f[h];
      var d = [{
        verticalAlign: "middle"
      }, {
        align: "center"
      }];
      return {
        x: f[0],
        y: f[1],
        rotation: e.rotation,
        cursorPoint: c,
        tooltipOption: d[h]
      };
    }, t;
  }(uP)
);
function mm(r, t) {
  var e = {};
  return e[t.dim + "AxisIndex"] = t.index, r.getCartesian(e);
}
var mP = {
  line: function(r, t, e) {
    var i = dP([t, e[0]], [t, e[1]], ym(r));
    return {
      type: "Line",
      subPixelOptimize: !0,
      shape: i
    };
  },
  shadow: function(r, t, e) {
    var i = Math.max(1, r.getBandWidth()), n = e[1] - e[0];
    return {
      type: "Rect",
      shape: pP([t - i / 2, e[0]], [i, n], ym(r))
    };
  }
};
function ym(r) {
  return r.dim === "x" ? 0 : 1;
}
var yP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "axisPointer", t.defaultOption = {
      // 'auto' means that show when triggered by tooltip or handle.
      show: "auto",
      // zlevel: 0,
      z: 50,
      type: "line",
      // axispointer triggered by tootip determine snap automatically,
      // see `modelHelper`.
      snap: !1,
      triggerTooltip: !0,
      triggerEmphasis: !0,
      value: null,
      status: null,
      link: [],
      // Do not set 'auto' here, otherwise global animation: false
      // will not effect at this axispointer.
      animation: null,
      animationDurationUpdate: 200,
      lineStyle: {
        color: "#B9BEC9",
        width: 1,
        type: "dashed"
      },
      shadowStyle: {
        color: "rgba(210,219,238,0.2)"
      },
      label: {
        show: !0,
        formatter: null,
        precision: "auto",
        margin: 3,
        color: "#fff",
        padding: [5, 7, 5, 7],
        backgroundColor: "auto",
        borderColor: null,
        borderWidth: 0,
        borderRadius: 3
      },
      handle: {
        show: !1,
        // eslint-disable-next-line
        icon: "M10.7,11.9v-1.3H9.3v1.3c-4.9,0.3-8.8,4.4-8.8,9.4c0,5,3.9,9.1,8.8,9.4h1.3c4.9-0.3,8.8-4.4,8.8-9.4C19.5,16.3,15.6,12.2,10.7,11.9z M13.3,24.4H6.7v-1.2h6.6z M13.3,22H6.7v-1.2h6.6z M13.3,19.6H6.7v-1.2h6.6z",
        size: 45,
        // handle margin is from symbol center to axis, which is stable when circular move.
        margin: 50,
        // color: '#1b8bbd'
        // color: '#2f4554'
        color: "#333",
        shadowBlur: 3,
        shadowColor: "#aaa",
        shadowOffsetX: 0,
        shadowOffsetY: 2,
        // For mobile performance
        throttle: 40
      }
    }, t;
  }(ht)
), hr = yt(), _P = D;
function sb(r, t, e) {
  if (!K.node) {
    var i = t.getZr();
    hr(i).records || (hr(i).records = {}), bP(i, t);
    var n = hr(i).records[r] || (hr(i).records[r] = {});
    n.handler = e;
  }
}
function bP(r, t) {
  if (hr(r).initialized)
    return;
  hr(r).initialized = !0, e("click", pt(_m, "click")), e("mousemove", pt(_m, "mousemove")), e("globalout", xP);
  function e(i, n) {
    r.on(i, function(a) {
      var o = wP(t);
      _P(hr(r).records, function(s) {
        s && n(s, a, o.dispatchAction);
      }), SP(o.pendings, t);
    });
  }
}
function SP(r, t) {
  var e = r.showTip.length, i = r.hideTip.length, n;
  e ? n = r.showTip[e - 1] : i && (n = r.hideTip[i - 1]), n && (n.dispatchAction = null, t.dispatchAction(n));
}
function xP(r, t, e) {
  r.handler("leave", null, e);
}
function _m(r, t, e, i) {
  t.handler(r, e, i);
}
function wP(r) {
  var t = {
    showTip: [],
    hideTip: []
  }, e = function(i) {
    var n = t[i.type];
    n ? n.push(i) : (i.dispatchAction = e, r.dispatchAction(i));
  };
  return {
    dispatchAction: e,
    pendings: t
  };
}
function Gf(r, t) {
  if (!K.node) {
    var e = t.getZr(), i = (hr(e).records || {})[r];
    i && (hr(e).records[r] = null);
  }
}
var MP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n) {
      var a = i.getComponent("tooltip"), o = e.get("triggerOn") || a && a.get("triggerOn") || "mousemove|click";
      sb("axisPointer", n, function(s, l, u) {
        o !== "none" && (s === "leave" || o.indexOf(s) >= 0) && u({
          type: "updateAxisPointer",
          currTrigger: s,
          x: l && l.offsetX,
          y: l && l.offsetY
        });
      });
    }, t.prototype.remove = function(e, i) {
      Gf("axisPointer", i);
    }, t.prototype.dispose = function(e, i) {
      Gf("axisPointer", i);
    }, t.type = "axisPointer", t;
  }(he)
);
function lb(r, t) {
  var e = [], i = r.seriesIndex, n;
  if (i == null || !(n = t.getSeriesByIndex(i)))
    return {
      point: []
    };
  var a = n.getData(), o = Ri(a, r);
  if (o == null || o < 0 || z(o))
    return {
      point: []
    };
  var s = a.getItemGraphicEl(o), l = n.coordinateSystem;
  if (n.getTooltipPosition)
    e = n.getTooltipPosition(o) || [];
  else if (l && l.dataToPoint)
    if (r.isStacked) {
      var u = l.getBaseAxis(), h = l.getOtherAxis(u), f = h.dim, v = u.dim, c = f === "x" || f === "radius" ? 1 : 0, d = a.mapDimension(v), p = [];
      p[c] = a.get(d, o), p[1 - c] = a.get(a.getCalculationInfo("stackResultDimension"), o), e = l.dataToPoint(p) || [];
    } else
      e = l.dataToPoint(a.getValues($(l.dimensions, function(m) {
        return a.mapDimension(m);
      }), o)) || [];
  else if (s) {
    var g = s.getBoundingRect().clone();
    g.applyTransform(s.transform), e = [g.x + g.width / 2, g.y + g.height / 2];
  }
  return {
    point: e,
    el: s
  };
}
var bm = yt();
function TP(r, t, e) {
  var i = r.currTrigger, n = [r.x, r.y], a = r, o = r.dispatchAction || W(e.dispatchAction, e), s = t.getComponent("axisPointer").coordSysAxesInfo;
  if (s) {
    ws(n) && (n = lb({
      seriesIndex: a.seriesIndex,
      // Do not use dataIndexInside from other ec instance.
      // FIXME: auto detect it?
      dataIndex: a.dataIndex
    }, t).point);
    var l = ws(n), u = a.axesInfo, h = s.axesInfo, f = i === "leave" || ws(n), v = {}, c = {}, d = {
      list: [],
      map: {}
    }, p = {
      showPointer: pt(AP, c),
      showTooltip: pt(DP, d)
    };
    D(s.coordSysMap, function(m, y) {
      var _ = l || m.containPoint(n);
      D(s.coordSysAxesInfo[y], function(b, x) {
        var S = b.axis, w = RP(u, b);
        if (!f && _ && (!u || w)) {
          var T = w && w.value;
          T == null && !l && (T = S.pointToData(n)), T != null && Sm(b, T, p, !1, v);
        }
      });
    });
    var g = {};
    return D(h, function(m, y) {
      var _ = m.linkGroup;
      _ && !c[y] && D(_.axesInfo, function(b, x) {
        var S = c[x];
        if (b !== m && S) {
          var w = S.value;
          _.mapper && (w = m.axis.scale.parse(_.mapper(w, xm(b), xm(m)))), g[m.key] = w;
        }
      });
    }), D(g, function(m, y) {
      Sm(h[y], m, p, !0, v);
    }), LP(c, h, v), IP(d, n, r, o), PP(h, o, e), v;
  }
}
function Sm(r, t, e, i, n) {
  var a = r.axis;
  if (!(a.scale.isBlank() || !a.containData(t))) {
    if (!r.involveSeries) {
      e.showPointer(r, t);
      return;
    }
    var o = CP(t, r), s = o.payloadBatch, l = o.snapToValue;
    s[0] && n.seriesIndex == null && B(n, s[0]), !i && r.snap && a.containData(l) && l != null && (t = l), e.showPointer(r, t, s), e.showTooltip(r, o, l);
  }
}
function CP(r, t) {
  var e = t.axis, i = e.dim, n = r, a = [], o = Number.MAX_VALUE, s = -1;
  return D(t.seriesModels, function(l, u) {
    var h = l.getData().mapDimensionsAll(i), f, v;
    if (l.getAxisTooltipData) {
      var c = l.getAxisTooltipData(h, r, e);
      v = c.dataIndices, f = c.nestestValue;
    } else {
      if (v = l.getData().indicesOfNearest(
        h[0],
        r,
        // Add a threshold to avoid find the wrong dataIndex
        // when data length is not same.
        // false,
        e.type === "category" ? 0.5 : null
      ), !v.length)
        return;
      f = l.getData().get(h[0], v[0]);
    }
    if (!(f == null || !isFinite(f))) {
      var d = r - f, p = Math.abs(d);
      p <= o && ((p < o || d >= 0 && s < 0) && (o = p, s = d, n = f, a.length = 0), D(v, function(g) {
        a.push({
          seriesIndex: l.seriesIndex,
          dataIndexInside: g,
          dataIndex: l.getData().getRawIndex(g)
        });
      }));
    }
  }), {
    payloadBatch: a,
    snapToValue: n
  };
}
function AP(r, t, e, i) {
  r[t.key] = {
    value: e,
    payloadBatch: i
  };
}
function DP(r, t, e, i) {
  var n = e.payloadBatch, a = t.axis, o = a.model, s = t.axisPointerModel;
  if (!(!t.triggerTooltip || !n.length)) {
    var l = t.coordSys.model, u = Ja(l), h = r.map[u];
    h || (h = r.map[u] = {
      coordSysId: l.id,
      coordSysIndex: l.componentIndex,
      coordSysType: l.type,
      coordSysMainType: l.mainType,
      dataByAxis: []
    }, r.list.push(h)), h.dataByAxis.push({
      axisDim: a.dim,
      axisIndex: o.componentIndex,
      axisType: o.type,
      axisId: o.id,
      value: i,
      // Caustion: viewHelper.getValueLabel is actually on "view stage", which
      // depends that all models have been updated. So it should not be performed
      // here. Considering axisPointerModel used here is volatile, which is hard
      // to be retrieve in TooltipView, we prepare parameters here.
      valueLabelOpt: {
        precision: s.get(["label", "precision"]),
        formatter: s.get(["label", "formatter"])
      },
      seriesDataIndices: n.slice()
    });
  }
}
function LP(r, t, e) {
  var i = e.axesInfo = [];
  D(t, function(n, a) {
    var o = n.axisPointerModel.option, s = r[a];
    s ? (!n.useHandle && (o.status = "show"), o.value = s.value, o.seriesDataIndices = (s.payloadBatch || []).slice()) : !n.useHandle && (o.status = "hide"), o.status === "show" && i.push({
      axisDim: n.axis.dim,
      axisIndex: n.axis.model.componentIndex,
      value: o.value
    });
  });
}
function IP(r, t, e, i) {
  if (ws(t) || !r.list.length) {
    i({
      type: "hideTip"
    });
    return;
  }
  var n = ((r.list[0].dataByAxis[0] || {}).seriesDataIndices || [])[0] || {};
  i({
    type: "showTip",
    escapeConnect: !0,
    x: t[0],
    y: t[1],
    tooltipOption: e.tooltipOption,
    position: e.position,
    dataIndexInside: n.dataIndexInside,
    dataIndex: n.dataIndex,
    seriesIndex: n.seriesIndex,
    dataByCoordSys: r.list
  });
}
function PP(r, t, e) {
  var i = e.getZr(), n = "axisPointerLastHighlights", a = bm(i)[n] || {}, o = bm(i)[n] = {};
  D(r, function(u, h) {
    var f = u.axisPointerModel.option;
    f.status === "show" && u.triggerEmphasis && D(f.seriesDataIndices, function(v) {
      var c = v.seriesIndex + " | " + v.dataIndex;
      o[c] = v;
    });
  });
  var s = [], l = [];
  D(a, function(u, h) {
    !o[h] && l.push(u);
  }), D(o, function(u, h) {
    !a[h] && s.push(u);
  }), l.length && e.dispatchAction({
    type: "downplay",
    escapeConnect: !0,
    // Not blur others when highlight in axisPointer.
    notBlur: !0,
    batch: l
  }), s.length && e.dispatchAction({
    type: "highlight",
    escapeConnect: !0,
    // Not blur others when highlight in axisPointer.
    notBlur: !0,
    batch: s
  });
}
function RP(r, t) {
  for (var e = 0; e < (r || []).length; e++) {
    var i = r[e];
    if (t.axis.dim === i.axisDim && t.axis.model.componentIndex === i.axisIndex)
      return i;
  }
}
function xm(r) {
  var t = r.axis.model, e = {}, i = e.axisDim = r.axis.dim;
  return e.axisIndex = e[i + "AxisIndex"] = t.componentIndex, e.axisName = e[i + "AxisName"] = t.name, e.axisId = e[i + "AxisId"] = t.id, e;
}
function ws(r) {
  return !r || r[0] == null || isNaN(r[0]) || r[1] == null || isNaN(r[1]);
}
function ub(r) {
  j1.registerAxisPointerClass("CartesianAxisPointer", gP), r.registerComponentModel(yP), r.registerComponentView(MP), r.registerPreprocessor(function(t) {
    if (t) {
      (!t.axisPointer || t.axisPointer.length === 0) && (t.axisPointer = {});
      var e = t.axisPointer.link;
      e && !z(e) && (t.axisPointer.link = [e]);
    }
  }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, function(t, e) {
    t.getComponent("axisPointer").coordSysAxesInfo = BI(t, e);
  }), r.registerAction({
    type: "updateAxisPointer",
    event: "updateAxisPointer",
    update: ":updateAxisPointer"
  }, TP);
}
function kP(r) {
  Ce(QI), Ce(ub);
}
var wm = ["x", "y", "radius", "angle", "single"], EP = ["cartesian2d", "polar", "singleAxis"];
function OP(r) {
  var t = r.get("coordinateSystem");
  return ot(EP, t) >= 0;
}
function Nr(r) {
  return r + "Axis";
}
function NP(r, t) {
  var e = Q(), i = [], n = Q();
  r.eachComponent({
    mainType: "dataZoom",
    query: t
  }, function(h) {
    n.get(h.uid) || s(h);
  });
  var a;
  do
    a = !1, r.eachComponent("dataZoom", o);
  while (a);
  function o(h) {
    !n.get(h.uid) && l(h) && (s(h), a = !0);
  }
  function s(h) {
    n.set(h.uid, !0), i.push(h), u(h);
  }
  function l(h) {
    var f = !1;
    return h.eachTargetAxis(function(v, c) {
      var d = e.get(v);
      d && d[c] && (f = !0);
    }), f;
  }
  function u(h) {
    h.eachTargetAxis(function(f, v) {
      (e.get(f) || e.set(f, []))[v] = !0;
    });
  }
  return i;
}
function hb(r) {
  var t = r.ecModel, e = {
    infoList: [],
    infoMap: Q()
  };
  return r.eachTargetAxis(function(i, n) {
    var a = t.getComponent(Nr(i), n);
    if (a) {
      var o = a.getCoordSysModel();
      if (o) {
        var s = o.uid, l = e.infoMap.get(s);
        l || (l = {
          model: o,
          axisModels: []
        }, e.infoList.push(l), e.infoMap.set(s, l)), l.axisModels.push(a);
      }
    }
  }), e;
}
var xh = (
  /** @class */
  function() {
    function r() {
      this.indexList = [], this.indexMap = [];
    }
    return r.prototype.add = function(t) {
      this.indexMap[t] || (this.indexList.push(t), this.indexMap[t] = !0);
    }, r;
  }()
), tl = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._autoThrottle = !0, e._noTarget = !0, e._rangePropMode = ["percent", "percent"], e;
    }
    return t.prototype.init = function(e, i, n) {
      var a = Mm(e);
      this.settledOption = a, this.mergeDefaultAndTheme(e, n), this._doInit(a);
    }, t.prototype.mergeOption = function(e) {
      var i = Mm(e);
      it(this.option, e, !0), it(this.settledOption, i, !0), this._doInit(i);
    }, t.prototype._doInit = function(e) {
      var i = this.option;
      this._setDefaultThrottle(e), this._updateRangeUse(e);
      var n = this.settledOption;
      D([["start", "startValue"], ["end", "endValue"]], function(a, o) {
        this._rangePropMode[o] === "value" && (i[a[0]] = n[a[0]] = null);
      }, this), this._resetTarget();
    }, t.prototype._resetTarget = function() {
      var e = this.get("orient", !0), i = this._targetAxisInfoMap = Q(), n = this._fillSpecifiedTargetAxis(i);
      n ? this._orient = e || this._makeAutoOrientByTargetAxis() : (this._orient = e || "horizontal", this._fillAutoTargetAxisByOrient(i, this._orient)), this._noTarget = !0, i.each(function(a) {
        a.indexList.length && (this._noTarget = !1);
      }, this);
    }, t.prototype._fillSpecifiedTargetAxis = function(e) {
      var i = !1;
      return D(wm, function(n) {
        var a = this.getReferringComponents(Nr(n), Nw);
        if (a.specified) {
          i = !0;
          var o = new xh();
          D(a.models, function(s) {
            o.add(s.componentIndex);
          }), e.set(n, o);
        }
      }, this), i;
    }, t.prototype._fillAutoTargetAxisByOrient = function(e, i) {
      var n = this.ecModel, a = !0;
      if (a) {
        var o = i === "vertical" ? "y" : "x", s = n.findComponents({
          mainType: o + "Axis"
        });
        l(s, o);
      }
      if (a) {
        var s = n.findComponents({
          mainType: "singleAxis",
          filter: function(h) {
            return h.get("orient", !0) === i;
          }
        });
        l(s, "single");
      }
      function l(u, h) {
        var f = u[0];
        if (f) {
          var v = new xh();
          if (v.add(f.componentIndex), e.set(h, v), a = !1, h === "x" || h === "y") {
            var c = f.getReferringComponents("grid", te).models[0];
            c && D(u, function(d) {
              f.componentIndex !== d.componentIndex && c === d.getReferringComponents("grid", te).models[0] && v.add(d.componentIndex);
            });
          }
        }
      }
      a && D(wm, function(u) {
        if (a) {
          var h = n.findComponents({
            mainType: Nr(u),
            filter: function(v) {
              return v.get("type", !0) === "category";
            }
          });
          if (h[0]) {
            var f = new xh();
            f.add(h[0].componentIndex), e.set(u, f), a = !1;
          }
        }
      }, this);
    }, t.prototype._makeAutoOrientByTargetAxis = function() {
      var e;
      return this.eachTargetAxis(function(i) {
        !e && (e = i);
      }, this), e === "y" ? "vertical" : "horizontal";
    }, t.prototype._setDefaultThrottle = function(e) {
      if (e.hasOwnProperty("throttle") && (this._autoThrottle = !1), this._autoThrottle) {
        var i = this.ecModel.option;
        this.option.throttle = i.animation && i.animationDurationUpdate > 0 ? 100 : 20;
      }
    }, t.prototype._updateRangeUse = function(e) {
      var i = this._rangePropMode, n = this.get("rangeMode");
      D([["start", "startValue"], ["end", "endValue"]], function(a, o) {
        var s = e[a[0]] != null, l = e[a[1]] != null;
        s && !l ? i[o] = "percent" : !s && l ? i[o] = "value" : n ? i[o] = n[o] : s && (i[o] = "percent");
      });
    }, t.prototype.noTarget = function() {
      return this._noTarget;
    }, t.prototype.getFirstTargetAxisModel = function() {
      var e;
      return this.eachTargetAxis(function(i, n) {
        e == null && (e = this.ecModel.getComponent(Nr(i), n));
      }, this), e;
    }, t.prototype.eachTargetAxis = function(e, i) {
      this._targetAxisInfoMap.each(function(n, a) {
        D(n.indexList, function(o) {
          e.call(i, a, o);
        });
      });
    }, t.prototype.getAxisProxy = function(e, i) {
      var n = this.getAxisModel(e, i);
      if (n)
        return n.__dzAxisProxy;
    }, t.prototype.getAxisModel = function(e, i) {
      var n = this._targetAxisInfoMap.get(e);
      if (n && n.indexMap[i])
        return this.ecModel.getComponent(Nr(e), i);
    }, t.prototype.setRawRange = function(e) {
      var i = this.option, n = this.settledOption;
      D([["start", "startValue"], ["end", "endValue"]], function(a) {
        (e[a[0]] != null || e[a[1]] != null) && (i[a[0]] = n[a[0]] = e[a[0]], i[a[1]] = n[a[1]] = e[a[1]]);
      }, this), this._updateRangeUse(e);
    }, t.prototype.setCalculatedRange = function(e) {
      var i = this.option;
      D(["start", "startValue", "end", "endValue"], function(n) {
        i[n] = e[n];
      });
    }, t.prototype.getPercentRange = function() {
      var e = this.findRepresentativeAxisProxy();
      if (e)
        return e.getDataPercentWindow();
    }, t.prototype.getValueRange = function(e, i) {
      if (e == null && i == null) {
        var n = this.findRepresentativeAxisProxy();
        if (n)
          return n.getDataValueWindow();
      } else
        return this.getAxisProxy(e, i).getDataValueWindow();
    }, t.prototype.findRepresentativeAxisProxy = function(e) {
      if (e)
        return e.__dzAxisProxy;
      for (var i, n = this._targetAxisInfoMap.keys(), a = 0; a < n.length; a++)
        for (var o = n[a], s = this._targetAxisInfoMap.get(o), l = 0; l < s.indexList.length; l++) {
          var u = this.getAxisProxy(o, s.indexList[l]);
          if (u.hostedBy(this))
            return u;
          i || (i = u);
        }
      return i;
    }, t.prototype.getRangePropMode = function() {
      return this._rangePropMode.slice();
    }, t.prototype.getOrient = function() {
      return this._orient;
    }, t.type = "dataZoom", t.dependencies = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "series", "toolbox"], t.defaultOption = {
      // zlevel: 0,
      z: 4,
      filterMode: "filter",
      start: 0,
      end: 100
    }, t;
  }(ht)
);
function Mm(r) {
  var t = {};
  return D(["start", "end", "startValue", "endValue", "throttle"], function(e) {
    r.hasOwnProperty(e) && (t[e] = r[e]);
  }), t;
}
var fb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.dataZoomModel = e, this.ecModel = i, this.api = n;
    }, t.type = "dataZoom", t;
  }(he)
), sn = D, Tm = mi, BP = (
  /** @class */
  function() {
    function r(t, e, i, n) {
      this._dimName = t, this._axisIndex = e, this.ecModel = n, this._dataZoomModel = i;
    }
    return r.prototype.hostedBy = function(t) {
      return this._dataZoomModel === t;
    }, r.prototype.getDataValueWindow = function() {
      return this._valueWindow.slice();
    }, r.prototype.getDataPercentWindow = function() {
      return this._percentWindow.slice();
    }, r.prototype.getTargetSeriesModels = function() {
      var t = [];
      return this.ecModel.eachSeries(function(e) {
        if (OP(e)) {
          var i = Nr(this._dimName), n = e.getReferringComponents(i, te).models[0];
          n && this._axisIndex === n.componentIndex && t.push(e);
        }
      }, this), t;
    }, r.prototype.getAxisModel = function() {
      return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
    }, r.prototype.getMinMaxSpan = function() {
      return Z(this._minMaxSpan);
    }, r.prototype.calculateDataWindow = function(t) {
      var e = this._dataExtent, i = this.getAxisModel(), n = i.axis.scale, a = this._dataZoomModel.getRangePropMode(), o = [0, 100], s = [], l = [], u;
      sn(["start", "end"], function(v, c) {
        var d = t[v], p = t[v + "Value"];
        a[c] === "percent" ? (d == null && (d = o[c]), p = n.parse(St(d, o, e))) : (u = !0, p = p == null ? e[c] : n.parse(p), d = St(p, e, o)), l[c] = p == null || isNaN(p) ? e[c] : p, s[c] = d == null || isNaN(d) ? o[c] : d;
      }), Tm(l), Tm(s);
      var h = this._minMaxSpan;
      u ? f(l, s, e, o, !1) : f(s, l, o, e, !0);
      function f(v, c, d, p, g) {
        var m = g ? "Span" : "ValueSpan";
        vo(0, v, d, "all", h["min" + m], h["max" + m]);
        for (var y = 0; y < 2; y++)
          c[y] = St(v[y], d, p, !0), g && (c[y] = n.parse(c[y]));
      }
      return {
        valueWindow: l,
        percentWindow: s
      };
    }, r.prototype.reset = function(t) {
      if (t === this._dataZoomModel) {
        var e = this.getTargetSeriesModels();
        this._dataExtent = zP(this, this._dimName, e), this._updateMinMaxSpan();
        var i = this.calculateDataWindow(t.settledOption);
        this._valueWindow = i.valueWindow, this._percentWindow = i.percentWindow, this._setAxisModel();
      }
    }, r.prototype.filterData = function(t, e) {
      if (t !== this._dataZoomModel)
        return;
      var i = this._dimName, n = this.getTargetSeriesModels(), a = t.get("filterMode"), o = this._valueWindow;
      if (a === "none")
        return;
      sn(n, function(l) {
        var u = l.getData(), h = u.mapDimensionsAll(i);
        if (h.length) {
          if (a === "weakFilter") {
            var f = u.getStore(), v = $(h, function(c) {
              return u.getDimensionIndex(c);
            }, u);
            u.filterSelf(function(c) {
              for (var d, p, g, m = 0; m < h.length; m++) {
                var y = f.get(v[m], c), _ = !isNaN(y), b = y < o[0], x = y > o[1];
                if (_ && !b && !x)
                  return !0;
                _ && (g = !0), b && (d = !0), x && (p = !0);
              }
              return g && d && p;
            });
          } else
            sn(h, function(c) {
              if (a === "empty")
                l.setData(u = u.map(c, function(p) {
                  return s(p) ? p : NaN;
                }));
              else {
                var d = {};
                d[c] = o, u.selectRange(d);
              }
            });
          sn(h, function(c) {
            u.setApproximateExtent(o, c);
          });
        }
      });
      function s(l) {
        return l >= o[0] && l <= o[1];
      }
    }, r.prototype._updateMinMaxSpan = function() {
      var t = this._minMaxSpan = {}, e = this._dataZoomModel, i = this._dataExtent;
      sn(["min", "max"], function(n) {
        var a = e.get(n + "Span"), o = e.get(n + "ValueSpan");
        o != null && (o = this.getAxisModel().axis.scale.parse(o)), o != null ? a = St(i[0] + o, i, [0, 100], !0) : a != null && (o = St(a, [0, 100], i, !0) - i[0]), t[n + "Span"] = a, t[n + "ValueSpan"] = o;
      }, this);
    }, r.prototype._setAxisModel = function() {
      var t = this.getAxisModel(), e = this._percentWindow, i = this._valueWindow;
      if (e) {
        var n = n0(i, [0, 500]);
        n = Math.min(n, 20);
        var a = t.axis.scale.rawExtentInfo;
        e[0] !== 0 && a.setDeterminedMinMax("min", +i[0].toFixed(n)), e[1] !== 100 && a.setDeterminedMinMax("max", +i[1].toFixed(n)), a.freeze();
      }
    }, r;
  }()
);
function zP(r, t, e) {
  var i = [1 / 0, -1 / 0];
  sn(e, function(o) {
    o2(i, o.getData(), t);
  });
  var n = r.getAxisModel(), a = M1(n.axis.scale, n, i).calculate();
  return [a.min, a.max];
}
var FP = {
  // `dataZoomProcessor` will only be performed in needed series. Consider if
  // there is a line series and a pie series, it is better not to update the
  // line series if only pie series is needed to be updated.
  getTargetSeries: function(r) {
    function t(n) {
      r.eachComponent("dataZoom", function(a) {
        a.eachTargetAxis(function(o, s) {
          var l = r.getComponent(Nr(o), s);
          n(o, s, l, a);
        });
      });
    }
    t(function(n, a, o, s) {
      o.__dzAxisProxy = null;
    });
    var e = [];
    t(function(n, a, o, s) {
      o.__dzAxisProxy || (o.__dzAxisProxy = new BP(n, a, s, r), e.push(o.__dzAxisProxy));
    });
    var i = Q();
    return D(e, function(n) {
      D(n.getTargetSeriesModels(), function(a) {
        i.set(a.uid, a);
      });
    }), i;
  },
  // Consider appendData, where filter should be performed. Because data process is
  // in block mode currently, it is not need to worry about that the overallProgress
  // execute every frame.
  overallReset: function(r, t) {
    r.eachComponent("dataZoom", function(e) {
      e.eachTargetAxis(function(i, n) {
        e.getAxisProxy(i, n).reset(e);
      }), e.eachTargetAxis(function(i, n) {
        e.getAxisProxy(i, n).filterData(e, t);
      });
    }), r.eachComponent("dataZoom", function(e) {
      var i = e.findRepresentativeAxisProxy();
      if (i) {
        var n = i.getDataPercentWindow(), a = i.getDataValueWindow();
        e.setCalculatedRange({
          start: n[0],
          end: n[1],
          startValue: a[0],
          endValue: a[1]
        });
      }
    });
  }
};
function VP(r) {
  r.registerAction("dataZoom", function(t, e) {
    var i = NP(e, t);
    D(i, function(n) {
      n.setRawRange({
        start: t.start,
        end: t.end,
        startValue: t.startValue,
        endValue: t.endValue
      });
    });
  });
}
var Cm = !1;
function cb(r) {
  Cm || (Cm = !0, r.registerProcessor(r.PRIORITY.PROCESSOR.FILTER, FP), VP(r), r.registerSubTypeDefaulter("dataZoom", function() {
    return "slider";
  }));
}
function HP(r, t) {
  var e = fo(t.get("padding")), i = t.getItemStyle(["color", "opacity"]);
  return i.fill = t.get("backgroundColor"), r = new _t({
    shape: {
      x: r.x - e[3],
      y: r.y - e[0],
      width: r.width + e[1] + e[3],
      height: r.height + e[0] + e[2],
      r: t.get("borderRadius")
    },
    style: i,
    silent: !0,
    z2: -1
  }), r;
}
var $P = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "tooltip", t.dependencies = ["axisPointer"], t.defaultOption = {
      // zlevel: 0,
      z: 60,
      show: !0,
      // tooltip main content
      showContent: !0,
      // 'trigger' only works on coordinate system.
      // 'item' | 'axis' | 'none'
      trigger: "item",
      // 'click' | 'mousemove' | 'none'
      triggerOn: "mousemove|click",
      alwaysShowContent: !1,
      displayMode: "single",
      renderMode: "auto",
      // whether restraint content inside viewRect.
      // If renderMode: 'richText', default true.
      // If renderMode: 'html', defaut false (for backward compat).
      confine: null,
      showDelay: 0,
      hideDelay: 100,
      // Animation transition time, unit is second
      transitionDuration: 0.4,
      enterable: !1,
      backgroundColor: "#fff",
      // box shadow
      shadowBlur: 10,
      shadowColor: "rgba(0, 0, 0, .2)",
      shadowOffsetX: 1,
      shadowOffsetY: 2,
      // tooltip border radius, unit is px, default is 4
      borderRadius: 4,
      // tooltip border width, unit is px, default is 0 (no border)
      borderWidth: 1,
      // Tooltip inside padding, default is 5 for all direction
      // Array is allowed to set up, right, bottom, left, same with css
      // The default value: See `tooltip/tooltipMarkup.ts#getPaddingFromTooltipModel`.
      padding: null,
      // Extra css text
      extraCssText: "",
      // axis indicator, trigger by axis
      axisPointer: {
        // default is line
        // legal values: 'line' | 'shadow' | 'cross'
        type: "line",
        // Valid when type is line, appoint tooltip line locate on which line. Optional
        // legal values: 'x' | 'y' | 'angle' | 'radius' | 'auto'
        // default is 'auto', chose the axis which type is category.
        // for multiply y axis, cartesian coord chose x axis, polar chose angle axis
        axis: "auto",
        animation: "auto",
        animationDurationUpdate: 200,
        animationEasingUpdate: "exponentialOut",
        crossStyle: {
          color: "#999",
          width: 1,
          type: "dashed",
          // TODO formatter
          textStyle: {}
        }
        // lineStyle and shadowStyle should not be specified here,
        // otherwise it will always override those styles on option.axisPointer.
      },
      textStyle: {
        color: "#666",
        fontSize: 14
      }
    }, t;
  }(ht)
);
function vb(r) {
  var t = r.get("confine");
  return t != null ? !!t : r.get("renderMode") === "richText";
}
function db(r) {
  if (K.domSupported) {
    for (var t = document.documentElement.style, e = 0, i = r.length; e < i; e++)
      if (r[e] in t)
        return r[e];
  }
}
var pb = db(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]), GP = db(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]);
function gb(r, t) {
  if (!r)
    return t;
  t = n_(t, !0);
  var e = r.indexOf(t);
  return r = e === -1 ? t : "-" + r.slice(0, e) + "-" + t, r.toLowerCase();
}
function WP(r, t) {
  var e = r.currentStyle || document.defaultView && document.defaultView.getComputedStyle(r);
  return e ? e[t] : null;
}
var UP = gb(GP, "transition"), vv = gb(pb, "transform"), YP = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;" + (K.transform3dSupported ? "will-change:transform;" : "");
function XP(r) {
  return r = r === "left" ? "right" : r === "right" ? "left" : r === "top" ? "bottom" : "top", r;
}
function ZP(r, t, e) {
  if (!H(e) || e === "inside")
    return "";
  var i = r.get("backgroundColor"), n = r.get("borderWidth");
  t = ki(t);
  var a = XP(e), o = Math.max(Math.round(n) * 1.5, 6), s = "", l = vv + ":", u;
  ot(["left", "right"], a) > -1 ? (s += "top:50%", l += "translateY(-50%) rotate(" + (u = a === "left" ? -225 : -45) + "deg)") : (s += "left:50%", l += "translateX(-50%) rotate(" + (u = a === "top" ? 225 : 45) + "deg)");
  var h = u * Math.PI / 180, f = o + n, v = f * Math.abs(Math.cos(h)) + f * Math.abs(Math.sin(h)), c = Math.round(((v - Math.SQRT2 * n) / 2 + Math.SQRT2 * n - (v - f) / 2) * 100) / 100;
  s += ";" + a + ":-" + c + "px";
  var d = t + " solid " + n + "px;", p = ["position:absolute;width:" + o + "px;height:" + o + "px;z-index:-1;", s + ";" + l + ";", "border-bottom:" + d, "border-right:" + d, "background-color:" + i + ";"];
  return '<div style="' + p.join("") + '"></div>';
}
function qP(r, t) {
  var e = "cubic-bezier(0.23,1,0.32,1)", i = " " + r / 2 + "s " + e, n = "opacity" + i + ",visibility" + i;
  return t || (i = " " + r + "s " + e, n += K.transformSupported ? "," + vv + i : ",left" + i + ",top" + i), UP + ":" + n;
}
function Am(r, t, e) {
  var i = r.toFixed(0) + "px", n = t.toFixed(0) + "px";
  if (!K.transformSupported)
    return e ? "top:" + n + ";left:" + i + ";" : [["top", n], ["left", i]];
  var a = K.transform3dSupported, o = "translate" + (a ? "3d" : "") + "(" + i + "," + n + (a ? ",0" : "") + ")";
  return e ? "top:0;left:0;" + vv + ":" + o + ";" : [["top", 0], ["left", 0], [pb, o]];
}
function KP(r) {
  var t = [], e = r.get("fontSize"), i = r.getTextColor();
  i && t.push("color:" + i), t.push("font:" + r.getFont());
  var n = j(r.get("lineHeight"), Math.round(e * 3 / 2));
  e && t.push("line-height:" + n + "px");
  var a = r.get("textShadowColor"), o = r.get("textShadowBlur") || 0, s = r.get("textShadowOffsetX") || 0, l = r.get("textShadowOffsetY") || 0;
  return a && o && t.push("text-shadow:" + s + "px " + l + "px " + o + "px " + a), D(["decoration", "align"], function(u) {
    var h = r.get(u);
    h && t.push("text-" + u + ":" + h);
  }), t.join(";");
}
function QP(r, t, e) {
  var i = [], n = r.get("transitionDuration"), a = r.get("backgroundColor"), o = r.get("shadowBlur"), s = r.get("shadowColor"), l = r.get("shadowOffsetX"), u = r.get("shadowOffsetY"), h = r.getModel("textStyle"), f = I_(r, "html"), v = l + "px " + u + "px " + o + "px " + s;
  return i.push("box-shadow:" + v), t && n && i.push(qP(n, e)), a && i.push("background-color:" + a), D(["width", "color", "radius"], function(c) {
    var d = "border-" + c, p = n_(d), g = r.get(p);
    g != null && i.push(d + ":" + g + (c === "color" ? "" : "px"));
  }), i.push(KP(h)), f != null && i.push("padding:" + fo(f).join("px ") + "px"), i.join(";") + ";";
}
function Dm(r, t, e, i, n) {
  var a = t && t.painter;
  if (e) {
    var o = a && a.getViewportRoot();
    o && hx(r, o, e, i, n);
  } else {
    r[0] = i, r[1] = n;
    var s = a && a.getViewportRootOffset();
    s && (r[0] += s.offsetLeft, r[1] += s.offsetTop);
  }
  r[2] = r[0] / t.getWidth(), r[3] = r[1] / t.getHeight();
}
var jP = (
  /** @class */
  function() {
    function r(t, e) {
      if (this._show = !1, this._styleCoord = [0, 0, 0, 0], this._enterable = !0, this._alwaysShowContent = !1, this._firstShow = !0, this._longHide = !0, K.wxa)
        return null;
      var i = document.createElement("div");
      i.domBelongToZr = !0, this.el = i;
      var n = this._zr = t.getZr(), a = e.appendTo, o = a && (H(a) ? document.querySelector(a) : za(a) ? a : X(a) && a(t.getDom()));
      Dm(this._styleCoord, n, o, t.getWidth() / 2, t.getHeight() / 2), (o || t.getDom()).appendChild(i), this._api = t, this._container = o;
      var s = this;
      i.onmouseenter = function() {
        s._enterable && (clearTimeout(s._hideTimeout), s._show = !0), s._inContent = !0;
      }, i.onmousemove = function(l) {
        if (l = l || window.event, !s._enterable) {
          var u = n.handler, h = n.painter.getViewportRoot();
          ge(h, l, !0), u.dispatch("mousemove", l);
        }
      }, i.onmouseleave = function() {
        s._inContent = !1, s._enterable && s._show && s.hideLater(s._hideDelay);
      };
    }
    return r.prototype.update = function(t) {
      if (!this._container) {
        var e = this._api.getDom(), i = WP(e, "position"), n = e.style;
        n.position !== "absolute" && i !== "absolute" && (n.position = "relative");
      }
      var a = t.get("alwaysShowContent");
      a && this._moveIfResized(), this._alwaysShowContent = a, this.el.className = t.get("className") || "";
    }, r.prototype.show = function(t, e) {
      clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
      var i = this.el, n = i.style, a = this._styleCoord;
      i.innerHTML ? n.cssText = YP + QP(t, !this._firstShow, this._longHide) + Am(a[0], a[1], !0) + ("border-color:" + ki(e) + ";") + (t.get("extraCssText") || "") + (";pointer-events:" + (this._enterable ? "auto" : "none")) : n.display = "none", this._show = !0, this._firstShow = !1, this._longHide = !1;
    }, r.prototype.setContent = function(t, e, i, n, a) {
      var o = this.el;
      if (t == null) {
        o.innerHTML = "";
        return;
      }
      var s = "";
      if (H(a) && i.get("trigger") === "item" && !vb(i) && (s = ZP(i, n, a)), H(t))
        o.innerHTML = t + s;
      else if (t) {
        o.innerHTML = "", z(t) || (t = [t]);
        for (var l = 0; l < t.length; l++)
          za(t[l]) && t[l].parentNode !== o && o.appendChild(t[l]);
        if (s && o.childNodes.length) {
          var u = document.createElement("div");
          u.innerHTML = s, o.appendChild(u);
        }
      }
    }, r.prototype.setEnterable = function(t) {
      this._enterable = t;
    }, r.prototype.getSize = function() {
      var t = this.el;
      return t ? [t.offsetWidth, t.offsetHeight] : [0, 0];
    }, r.prototype.moveTo = function(t, e) {
      if (this.el) {
        var i = this._styleCoord;
        if (Dm(i, this._zr, this._container, t, e), i[0] != null && i[1] != null) {
          var n = this.el.style, a = Am(i[0], i[1]);
          D(a, function(o) {
            n[o[0]] = o[1];
          });
        }
      }
    }, r.prototype._moveIfResized = function() {
      var t = this._styleCoord[2], e = this._styleCoord[3];
      this.moveTo(t * this._zr.getWidth(), e * this._zr.getHeight());
    }, r.prototype.hide = function() {
      var t = this, e = this.el.style;
      e.visibility = "hidden", e.opacity = "0", K.transform3dSupported && (e.willChange = ""), this._show = !1, this._longHideTimeout = setTimeout(function() {
        return t._longHide = !0;
      }, 500);
    }, r.prototype.hideLater = function(t) {
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(W(this.hide, this), t)) : this.hide());
    }, r.prototype.isShow = function() {
      return this._show;
    }, r.prototype.dispose = function() {
      clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
      var t = this.el.parentNode;
      t && t.removeChild(this.el), this.el = this._container = null;
    }, r;
  }()
), JP = (
  /** @class */
  function() {
    function r(t) {
      this._show = !1, this._styleCoord = [0, 0, 0, 0], this._alwaysShowContent = !1, this._enterable = !0, this._zr = t.getZr(), Im(this._styleCoord, this._zr, t.getWidth() / 2, t.getHeight() / 2);
    }
    return r.prototype.update = function(t) {
      var e = t.get("alwaysShowContent");
      e && this._moveIfResized(), this._alwaysShowContent = e;
    }, r.prototype.show = function() {
      this._hideTimeout && clearTimeout(this._hideTimeout), this.el.show(), this._show = !0;
    }, r.prototype.setContent = function(t, e, i, n, a) {
      var o = this;
      U(t) && Qt(""), this.el && this._zr.remove(this.el);
      var s = i.getModel("textStyle");
      this.el = new At({
        style: {
          rich: e.richTextStyles,
          text: t,
          lineHeight: 22,
          borderWidth: 1,
          borderColor: n,
          textShadowColor: s.get("textShadowColor"),
          fill: i.get(["textStyle", "color"]),
          padding: I_(i, "richText"),
          verticalAlign: "top",
          align: "left"
        },
        z: i.get("z")
      }), D(["backgroundColor", "borderRadius", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"], function(u) {
        o.el.style[u] = i.get(u);
      }), D(["textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], function(u) {
        o.el.style[u] = s.get(u) || 0;
      }), this._zr.add(this.el);
      var l = this;
      this.el.on("mouseover", function() {
        l._enterable && (clearTimeout(l._hideTimeout), l._show = !0), l._inContent = !0;
      }), this.el.on("mouseout", function() {
        l._enterable && l._show && l.hideLater(l._hideDelay), l._inContent = !1;
      });
    }, r.prototype.setEnterable = function(t) {
      this._enterable = t;
    }, r.prototype.getSize = function() {
      var t = this.el, e = this.el.getBoundingRect(), i = Lm(t.style);
      return [e.width + i.left + i.right, e.height + i.top + i.bottom];
    }, r.prototype.moveTo = function(t, e) {
      var i = this.el;
      if (i) {
        var n = this._styleCoord;
        Im(n, this._zr, t, e), t = n[0], e = n[1];
        var a = i.style, o = Pr(a.borderWidth || 0), s = Lm(a);
        i.x = t + o + s.left, i.y = e + o + s.top, i.markRedraw();
      }
    }, r.prototype._moveIfResized = function() {
      var t = this._styleCoord[2], e = this._styleCoord[3];
      this.moveTo(t * this._zr.getWidth(), e * this._zr.getHeight());
    }, r.prototype.hide = function() {
      this.el && this.el.hide(), this._show = !1;
    }, r.prototype.hideLater = function(t) {
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(W(this.hide, this), t)) : this.hide());
    }, r.prototype.isShow = function() {
      return this._show;
    }, r.prototype.dispose = function() {
      this._zr.remove(this.el);
    }, r;
  }()
);
function Pr(r) {
  return Math.max(0, r);
}
function Lm(r) {
  var t = Pr(r.shadowBlur || 0), e = Pr(r.shadowOffsetX || 0), i = Pr(r.shadowOffsetY || 0);
  return {
    left: Pr(t - e),
    right: Pr(t + e),
    top: Pr(t - i),
    bottom: Pr(t + i)
  };
}
function Im(r, t, e, i) {
  r[0] = e, r[1] = i, r[2] = r[0] / t.getWidth(), r[3] = r[1] / t.getHeight();
}
var tR = new _t({
  shape: {
    x: -1,
    y: -1,
    width: 2,
    height: 2
  }
}), eR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.init = function(e, i) {
      if (!(K.node || !i.getDom())) {
        var n = e.getComponent("tooltip"), a = this._renderMode = zw(n.get("renderMode"));
        this._tooltipContent = a === "richText" ? new JP(i) : new jP(i, {
          appendTo: n.get("appendToBody", !0) ? "body" : n.get("appendTo", !0)
        });
      }
    }, t.prototype.render = function(e, i, n) {
      if (!(K.node || !n.getDom())) {
        this.group.removeAll(), this._tooltipModel = e, this._ecModel = i, this._api = n;
        var a = this._tooltipContent;
        a.update(e), a.setEnterable(e.get("enterable")), this._initGlobalListener(), this._keepShow(), this._renderMode !== "richText" && e.get("transitionDuration") ? Rl(this, "_updatePosition", 50, "fixRate") : Ys(this, "_updatePosition");
      }
    }, t.prototype._initGlobalListener = function() {
      var e = this._tooltipModel, i = e.get("triggerOn");
      sb("itemTooltip", this._api, W(function(n, a, o) {
        i !== "none" && (i.indexOf(n) >= 0 ? this._tryShow(a, o) : n === "leave" && this._hide(o));
      }, this));
    }, t.prototype._keepShow = function() {
      var e = this._tooltipModel, i = this._ecModel, n = this._api, a = e.get("triggerOn");
      if (this._lastX != null && this._lastY != null && a !== "none" && a !== "click") {
        var o = this;
        clearTimeout(this._refreshUpdateTimeout), this._refreshUpdateTimeout = setTimeout(function() {
          !n.isDisposed() && o.manuallyShowTip(e, i, n, {
            x: o._lastX,
            y: o._lastY,
            dataByCoordSys: o._lastDataByCoordSys
          });
        });
      }
    }, t.prototype.manuallyShowTip = function(e, i, n, a) {
      if (!(a.from === this.uid || K.node || !n.getDom())) {
        var o = Pm(a, n);
        this._ticket = "";
        var s = a.dataByCoordSys, l = aR(a, i, n);
        if (l) {
          var u = l.el.getBoundingRect().clone();
          u.applyTransform(l.el.transform), this._tryShow({
            offsetX: u.x + u.width / 2,
            offsetY: u.y + u.height / 2,
            target: l.el,
            position: a.position,
            // When manully trigger, the mouse is not on the el, so we'd better to
            // position tooltip on the bottom of the el and display arrow is possible.
            positionDefault: "bottom"
          }, o);
        } else if (a.tooltip && a.x != null && a.y != null) {
          var h = tR;
          h.x = a.x, h.y = a.y, h.update(), rt(h).tooltipConfig = {
            name: null,
            option: a.tooltip
          }, this._tryShow({
            offsetX: a.x,
            offsetY: a.y,
            target: h
          }, o);
        } else if (s)
          this._tryShow({
            offsetX: a.x,
            offsetY: a.y,
            position: a.position,
            dataByCoordSys: s,
            tooltipOption: a.tooltipOption
          }, o);
        else if (a.seriesIndex != null) {
          if (this._manuallyAxisShowTip(e, i, n, a))
            return;
          var f = lb(a, i), v = f.point[0], c = f.point[1];
          v != null && c != null && this._tryShow({
            offsetX: v,
            offsetY: c,
            target: f.el,
            position: a.position,
            // When manully trigger, the mouse is not on the el, so we'd better to
            // position tooltip on the bottom of the el and display arrow is possible.
            positionDefault: "bottom"
          }, o);
        } else a.x != null && a.y != null && (n.dispatchAction({
          type: "updateAxisPointer",
          x: a.x,
          y: a.y
        }), this._tryShow({
          offsetX: a.x,
          offsetY: a.y,
          position: a.position,
          target: n.getZr().findHover(a.x, a.y).target
        }, o));
      }
    }, t.prototype.manuallyHideTip = function(e, i, n, a) {
      var o = this._tooltipContent;
      this._tooltipModel && o.hideLater(this._tooltipModel.get("hideDelay")), this._lastX = this._lastY = this._lastDataByCoordSys = null, a.from !== this.uid && this._hide(Pm(a, n));
    }, t.prototype._manuallyAxisShowTip = function(e, i, n, a) {
      var o = a.seriesIndex, s = a.dataIndex, l = i.getComponent("axisPointer").coordSysAxesInfo;
      if (!(o == null || s == null || l == null)) {
        var u = i.getSeriesByIndex(o);
        if (u) {
          var h = u.getData(), f = la([h.getItemModel(s), u, (u.coordinateSystem || {}).model], this._tooltipModel);
          if (f.get("trigger") === "axis")
            return n.dispatchAction({
              type: "updateAxisPointer",
              seriesIndex: o,
              dataIndex: s,
              position: a.position
            }), !0;
        }
      }
    }, t.prototype._tryShow = function(e, i) {
      var n = e.target, a = this._tooltipModel;
      if (a) {
        this._lastX = e.offsetX, this._lastY = e.offsetY;
        var o = e.dataByCoordSys;
        if (o && o.length)
          this._showAxisTooltip(o, e);
        else if (n) {
          var s = rt(n);
          if (s.ssrType === "legend")
            return;
          this._lastDataByCoordSys = null;
          var l, u;
          cn(n, function(h) {
            if (rt(h).dataIndex != null)
              return l = h, !0;
            if (rt(h).tooltipConfig != null)
              return u = h, !0;
          }, !0), l ? this._showSeriesItemTooltip(e, l, i) : u ? this._showComponentItemTooltip(e, u, i) : this._hide(i);
        } else
          this._lastDataByCoordSys = null, this._hide(i);
      }
    }, t.prototype._showOrMove = function(e, i) {
      var n = e.get("showDelay");
      i = W(i, this), clearTimeout(this._showTimout), n > 0 ? this._showTimout = setTimeout(i, n) : i();
    }, t.prototype._showAxisTooltip = function(e, i) {
      var n = this._ecModel, a = this._tooltipModel, o = [i.offsetX, i.offsetY], s = la([i.tooltipOption], a), l = this._renderMode, u = [], h = Oi("section", {
        blocks: [],
        noHeader: !0
      }), f = [], v = new Wu();
      D(e, function(y) {
        D(y.dataByAxis, function(_) {
          var b = n.getComponent(_.axisDim + "Axis", _.axisIndex), x = _.value;
          if (!(!b || x == null)) {
            var S = ab(x, b.axis, n, _.seriesDataIndices, _.valueLabelOpt), w = Oi("section", {
              header: S,
              noHeader: !Ke(S),
              sortBlocks: !0,
              blocks: []
            });
            h.blocks.push(w), D(_.seriesDataIndices, function(T) {
              var A = n.getSeriesByIndex(T.seriesIndex), L = T.dataIndexInside, M = A.getDataParams(L);
              if (!(M.dataIndex < 0)) {
                M.axisDim = _.axisDim, M.axisIndex = _.axisIndex, M.axisType = _.axisType, M.axisId = _.axisId, M.axisValue = sv(b.axis, {
                  value: x
                }), M.axisValueLabel = S, M.marker = v.makeTooltipMarker("item", ki(M.color), l);
                var C = Pp(A.formatTooltip(L, !0, null)), I = C.frag;
                if (I) {
                  var P = la([A], a).get("valueFormatter");
                  w.blocks.push(P ? B({
                    valueFormatter: P
                  }, I) : I);
                }
                C.text && f.push(C.text), u.push(M);
              }
            });
          }
        });
      }), h.blocks.reverse(), f.reverse();
      var c = i.position, d = s.get("order"), p = Np(h, v, l, d, n.get("useUTC"), s.get("textStyle"));
      p && f.unshift(p);
      var g = l === "richText" ? `

` : "<br/>", m = f.join(g);
      this._showOrMove(s, function() {
        this._updateContentNotChangedOnAxis(e, u) ? this._updatePosition(s, c, o[0], o[1], this._tooltipContent, u) : this._showTooltipContent(s, m, u, Math.random() + "", o[0], o[1], c, null, v);
      });
    }, t.prototype._showSeriesItemTooltip = function(e, i, n) {
      var a = this._ecModel, o = rt(i), s = o.seriesIndex, l = a.getSeriesByIndex(s), u = o.dataModel || l, h = o.dataIndex, f = o.dataType, v = u.getData(f), c = this._renderMode, d = e.positionDefault, p = la([v.getItemModel(h), u, l && (l.coordinateSystem || {}).model], this._tooltipModel, d ? {
        position: d
      } : null), g = p.get("trigger");
      if (!(g != null && g !== "item")) {
        var m = u.getDataParams(h, f), y = new Wu();
        m.marker = y.makeTooltipMarker("item", ki(m.color), c);
        var _ = Pp(u.formatTooltip(h, !1, f)), b = p.get("order"), x = p.get("valueFormatter"), S = _.frag, w = S ? Np(x ? B({
          valueFormatter: x
        }, S) : S, y, c, b, a.get("useUTC"), p.get("textStyle")) : _.text, T = "item_" + u.name + "_" + h;
        this._showOrMove(p, function() {
          this._showTooltipContent(p, w, m, T, e.offsetX, e.offsetY, e.position, e.target, y);
        }), n({
          type: "showTip",
          dataIndexInside: h,
          dataIndex: v.getRawIndex(h),
          seriesIndex: s,
          from: this.uid
        });
      }
    }, t.prototype._showComponentItemTooltip = function(e, i, n) {
      var a = this._renderMode === "html", o = rt(i), s = o.tooltipConfig, l = s.option || {}, u = l.encodeHTMLContent;
      if (H(l)) {
        var h = l;
        l = {
          content: h,
          // Fixed formatter
          formatter: h
        }, u = !0;
      }
      u && a && l.content && (l = Z(l), l.content = Kt(l.content));
      var f = [l], v = this._ecModel.getComponent(o.componentMainType, o.componentIndex);
      v && f.push(v), f.push({
        formatter: l.content
      });
      var c = e.positionDefault, d = la(f, this._tooltipModel, c ? {
        position: c
      } : null), p = d.get("content"), g = Math.random() + "", m = new Wu();
      this._showOrMove(d, function() {
        var y = Z(d.get("formatterParams") || {});
        this._showTooltipContent(d, p, y, g, e.offsetX, e.offsetY, e.position, i, m);
      }), n({
        type: "showTip",
        from: this.uid
      });
    }, t.prototype._showTooltipContent = function(e, i, n, a, o, s, l, u, h) {
      if (this._ticket = "", !(!e.get("showContent") || !e.get("show"))) {
        var f = this._tooltipContent;
        f.setEnterable(e.get("enterable"));
        var v = e.get("formatter");
        l = l || e.get("position");
        var c = i, d = this._getNearestPoint([o, s], n, e.get("trigger"), e.get("borderColor")), p = d.color;
        if (v)
          if (H(v)) {
            var g = e.ecModel.get("useUTC"), m = z(n) ? n[0] : n, y = m && m.axisType && m.axisType.indexOf("time") >= 0;
            c = v, y && (c = Tl(m.axisValue, c, g)), c = a_(c, n, !0);
          } else if (X(v)) {
            var _ = W(function(b, x) {
              b === this._ticket && (f.setContent(x, h, e, p, l), this._updatePosition(e, l, o, s, f, n, u));
            }, this);
            this._ticket = a, c = v(n, a, _);
          } else
            c = v;
        f.setContent(c, h, e, p, l), f.show(e, p), this._updatePosition(e, l, o, s, f, n, u);
      }
    }, t.prototype._getNearestPoint = function(e, i, n, a) {
      if (n === "axis" || z(i))
        return {
          color: a || (this._renderMode === "html" ? "#fff" : "none")
        };
      if (!z(i))
        return {
          color: a || i.color || i.borderColor
        };
    }, t.prototype._updatePosition = function(e, i, n, a, o, s, l) {
      var u = this._api.getWidth(), h = this._api.getHeight();
      i = i || e.get("position");
      var f = o.getSize(), v = e.get("align"), c = e.get("verticalAlign"), d = l && l.getBoundingRect().clone();
      if (l && d.applyTransform(l.transform), X(i) && (i = i([n, a], s, o.el, d, {
        viewSize: [u, h],
        contentSize: f.slice()
      })), z(i))
        n = xt(i[0], u), a = xt(i[1], h);
      else if (U(i)) {
        var p = i;
        p.width = f[0], p.height = f[1];
        var g = Ei(p, {
          width: u,
          height: h
        });
        n = g.x, a = g.y, v = null, c = null;
      } else if (H(i) && l) {
        var m = nR(i, d, f, e.get("borderWidth"));
        n = m[0], a = m[1];
      } else {
        var m = rR(n, a, o, u, h, v ? null : 20, c ? null : 20);
        n = m[0], a = m[1];
      }
      if (v && (n -= Rm(v) ? f[0] / 2 : v === "right" ? f[0] : 0), c && (a -= Rm(c) ? f[1] / 2 : c === "bottom" ? f[1] : 0), vb(e)) {
        var m = iR(n, a, o, u, h);
        n = m[0], a = m[1];
      }
      o.moveTo(n, a);
    }, t.prototype._updateContentNotChangedOnAxis = function(e, i) {
      var n = this._lastDataByCoordSys, a = this._cbParamsList, o = !!n && n.length === e.length;
      return o && D(n, function(s, l) {
        var u = s.dataByAxis || [], h = e[l] || {}, f = h.dataByAxis || [];
        o = o && u.length === f.length, o && D(u, function(v, c) {
          var d = f[c] || {}, p = v.seriesDataIndices || [], g = d.seriesDataIndices || [];
          o = o && v.value === d.value && v.axisType === d.axisType && v.axisId === d.axisId && p.length === g.length, o && D(p, function(m, y) {
            var _ = g[y];
            o = o && m.seriesIndex === _.seriesIndex && m.dataIndex === _.dataIndex;
          }), a && D(v.seriesDataIndices, function(m) {
            var y = m.seriesIndex, _ = i[y], b = a[y];
            _ && b && b.data !== _.data && (o = !1);
          });
        });
      }), this._lastDataByCoordSys = e, this._cbParamsList = i, !!o;
    }, t.prototype._hide = function(e) {
      this._lastDataByCoordSys = null, e({
        type: "hideTip",
        from: this.uid
      });
    }, t.prototype.dispose = function(e, i) {
      K.node || !i.getDom() || (Ys(this, "_updatePosition"), this._tooltipContent.dispose(), Gf("itemTooltip", i));
    }, t.type = "tooltip", t;
  }(he)
);
function la(r, t, e) {
  var i = t.ecModel, n;
  e ? (n = new Mt(e, i, i), n = new Mt(t.option, n, i)) : n = t;
  for (var a = r.length - 1; a >= 0; a--) {
    var o = r[a];
    o && (o instanceof Mt && (o = o.get("tooltip", !0)), H(o) && (o = {
      formatter: o
    }), o && (n = new Mt(o, n, i)));
  }
  return n;
}
function Pm(r, t) {
  return r.dispatchAction || W(t.dispatchAction, t);
}
function rR(r, t, e, i, n, a, o) {
  var s = e.getSize(), l = s[0], u = s[1];
  return a != null && (r + l + a + 2 > i ? r -= l + a : r += a), o != null && (t + u + o > n ? t -= u + o : t += o), [r, t];
}
function iR(r, t, e, i, n) {
  var a = e.getSize(), o = a[0], s = a[1];
  return r = Math.min(r + o, i) - o, t = Math.min(t + s, n) - s, r = Math.max(r, 0), t = Math.max(t, 0), [r, t];
}
function nR(r, t, e, i) {
  var n = e[0], a = e[1], o = Math.ceil(Math.SQRT2 * i) + 8, s = 0, l = 0, u = t.width, h = t.height;
  switch (r) {
    case "inside":
      s = t.x + u / 2 - n / 2, l = t.y + h / 2 - a / 2;
      break;
    case "top":
      s = t.x + u / 2 - n / 2, l = t.y - a - o;
      break;
    case "bottom":
      s = t.x + u / 2 - n / 2, l = t.y + h + o;
      break;
    case "left":
      s = t.x - n - o, l = t.y + h / 2 - a / 2;
      break;
    case "right":
      s = t.x + u + o, l = t.y + h / 2 - a / 2;
  }
  return [s, l];
}
function Rm(r) {
  return r === "center" || r === "middle";
}
function aR(r, t, e) {
  var i = Sc(r).queryOptionMap, n = i.keys()[0];
  if (!(!n || n === "series")) {
    var a = ao(t, n, i.get(n), {
      useDefault: !1,
      enableAll: !1,
      enableNone: !1
    }), o = a.models[0];
    if (o) {
      var s = e.getViewOfComponentModel(o), l;
      if (s.group.traverse(function(u) {
        var h = rt(u).tooltipConfig;
        if (h && h.name === r.name)
          return l = u, !0;
      }), l)
        return {
          componentMainType: n,
          componentIndex: o.componentIndex,
          el: l
        };
    }
  }
}
function oR(r) {
  Ce(ub), r.registerComponentModel($P), r.registerComponentView(eR), r.registerAction({
    type: "showTip",
    event: "showTip",
    update: "tooltip:manuallyShowTip"
  }, $t), r.registerAction({
    type: "hideTip",
    event: "hideTip",
    update: "tooltip:manuallyHideTip"
  }, $t);
}
var km = D;
function Em(r) {
  if (r) {
    for (var t in r)
      if (r.hasOwnProperty(t))
        return !0;
  }
}
function Om(r, t, e) {
  var i = {};
  return km(t, function(a) {
    var o = i[a] = n();
    km(r[a], function(s, l) {
      if (Gt.isValidType(l)) {
        var u = {
          type: l,
          visual: s
        };
        e && e(u, a), o[l] = new Gt(u), l === "opacity" && (u = Z(u), u.type = "colorAlpha", o.__hidden.__alphaForOpacity = new Gt(u));
      }
    });
  }), i;
  function n() {
    var a = function() {
    };
    a.prototype.__hidden = a.prototype;
    var o = new a();
    return o;
  }
}
function sR(r, t, e) {
  var i;
  D(e, function(n) {
    t.hasOwnProperty(n) && Em(t[n]) && (i = !0);
  }), i && D(e, function(n) {
    t.hasOwnProperty(n) && Em(t[n]) ? r[n] = Z(t[n]) : delete r[n];
  });
}
function lR(r, t, e, i) {
  var n = {};
  return D(r, function(a) {
    var o = Gt.prepareVisualTypes(t[a]);
    n[a] = o;
  }), {
    progress: function(o, s) {
      var l;
      i != null && (l = s.getDimensionIndex(i));
      function u(x) {
        return F_(s, f, x);
      }
      function h(x, S) {
        nD(s, f, x, S);
      }
      for (var f, v = s.getStore(); (f = o.next()) != null; ) {
        var c = s.getRawDataItem(f);
        if (!(c && c.visualMap === !1))
          for (var d = i != null ? v.get(l, f) : f, p = e(d), g = t[p], m = n[p], y = 0, _ = m.length; y < _; y++) {
            var b = m[y];
            g[b] && g[b].applyVisual(d, u, h);
          }
      }
    }
  };
}
function mb(r, t) {
  if (!r)
    return !1;
  for (var e = z(r) ? r : [r], i = 0; i < e.length; i++)
    if (e[i] && e[i][t])
      return !0;
  return !1;
}
function is(r) {
  nf(r, "label", ["show"]);
}
var ns = yt(), Bi = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.createdBySelf = !1, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n), this._mergeOption(e, n, !1, !0);
    }, t.prototype.isAnimationEnabled = function() {
      if (K.node)
        return !1;
      var e = this.__hostSeries;
      return this.getShallow("animation") && e && e.isAnimationEnabled();
    }, t.prototype.mergeOption = function(e, i) {
      this._mergeOption(e, i, !1, !1);
    }, t.prototype._mergeOption = function(e, i, n, a) {
      var o = this.mainType;
      n || i.eachSeries(function(s) {
        var l = s.get(this.mainType, !0), u = ns(s)[o];
        if (!l || !l.data) {
          ns(s)[o] = null;
          return;
        }
        u ? u._mergeOption(l, i, !0) : (a && is(l), D(l.data, function(h) {
          h instanceof Array ? (is(h[0]), is(h[1])) : is(h);
        }), u = this.createMarkerModelFromSeries(l, this, i), B(u, {
          mainType: this.mainType,
          // Use the same series index and name
          seriesIndex: s.seriesIndex,
          name: s.name,
          createdBySelf: !0
        }), u.__hostSeries = s), ns(s)[o] = u;
      }, this);
    }, t.prototype.formatTooltip = function(e, i, n) {
      var a = this.getData(), o = this.getRawValue(e), s = a.getName(e);
      return Oi("section", {
        header: this.name,
        blocks: [Oi("nameValue", {
          name: s,
          value: o,
          noName: !s,
          noValue: o == null
        })]
      });
    }, t.prototype.getData = function() {
      return this._data;
    }, t.prototype.setData = function(e) {
      this._data = e;
    }, t.prototype.getDataParams = function(e, i) {
      var n = Xc.prototype.getDataParams.call(this, e, i), a = this.__hostSeries;
      return a && (n.seriesId = a.id, n.seriesName = a.name, n.seriesType = a.subType), n;
    }, t.getMarkerModelFromSeries = function(e, i) {
      return ns(e)[i];
    }, t.type = "marker", t.dependencies = ["series", "grid", "polar", "geo"], t;
  }(ht)
);
Fe(Bi, Xc.prototype);
var uR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.createMarkerModelFromSeries = function(e, i, n) {
      return new t(e, i, n);
    }, t.type = "markPoint", t.defaultOption = {
      // zlevel: 0,
      z: 5,
      symbol: "pin",
      symbolSize: 50,
      // symbolRotate: 0,
      // symbolOffset: [0, 0]
      tooltip: {
        trigger: "item"
      },
      label: {
        show: !0,
        position: "inside"
      },
      itemStyle: {
        borderWidth: 2
      },
      emphasis: {
        label: {
          show: !0
        }
      }
    }, t;
  }(Bi)
);
function hR(r) {
  return !(isNaN(parseFloat(r.x)) && isNaN(parseFloat(r.y)));
}
function fR(r) {
  return !isNaN(parseFloat(r.x)) && !isNaN(parseFloat(r.y));
}
function as(r, t, e, i, n, a) {
  var o = [], s = Ni(
    t,
    i
    /* , otherDataDim */
  ), l = s ? t.getCalculationInfo("stackResultDimension") : i, u = dv(t, l, r), h = t.indicesOfNearest(l, u)[0];
  o[n] = t.get(e, h), o[a] = t.get(l, h);
  var f = t.get(i, h), v = Qe(t.get(i, h));
  return v = Math.min(v, 20), v >= 0 && (o[a] = +o[a].toFixed(v)), [o, f];
}
var wh = {
  min: pt(as, "min"),
  max: pt(as, "max"),
  average: pt(as, "average"),
  median: pt(as, "median")
};
function Wf(r, t) {
  if (t) {
    var e = r.getData(), i = r.coordinateSystem, n = i && i.dimensions;
    if (!fR(t) && !z(t.coord) && z(n)) {
      var a = yb(t, e, i, r);
      if (t = Z(t), t.type && wh[t.type] && a.baseAxis && a.valueAxis) {
        var o = ot(n, a.baseAxis.dim), s = ot(n, a.valueAxis.dim), l = wh[t.type](e, a.baseDataDim, a.valueDataDim, o, s);
        t.coord = l[0], t.value = l[1];
      } else
        t.coord = [t.xAxis != null ? t.xAxis : t.radiusAxis, t.yAxis != null ? t.yAxis : t.angleAxis];
    }
    if (t.coord == null || !z(n))
      t.coord = [];
    else
      for (var u = t.coord, h = 0; h < 2; h++)
        wh[u[h]] && (u[h] = dv(e, e.mapDimension(n[h]), u[h]));
    return t;
  }
}
function yb(r, t, e, i) {
  var n = {};
  return r.valueIndex != null || r.valueDim != null ? (n.valueDataDim = r.valueIndex != null ? t.getDimension(r.valueIndex) : r.valueDim, n.valueAxis = e.getAxis(cR(i, n.valueDataDim)), n.baseAxis = e.getOtherAxis(n.valueAxis), n.baseDataDim = t.mapDimension(n.baseAxis.dim)) : (n.baseAxis = i.getBaseAxis(), n.valueAxis = e.getOtherAxis(n.baseAxis), n.baseDataDim = t.mapDimension(n.baseAxis.dim), n.valueDataDim = t.mapDimension(n.valueAxis.dim)), n;
}
function cR(r, t) {
  var e = r.getData().getDimensionInfo(t);
  return e && e.coordDim;
}
function Uf(r, t) {
  return r && r.containData && t.coord && !hR(t) ? r.containData(t.coord) : !0;
}
function _b(r, t) {
  return r ? function(e, i, n, a) {
    var o = a < 2 ? e.coord && e.coord[a] : e.value;
    return Mn(o, t[a]);
  } : function(e, i, n, a) {
    return Mn(e.value, t[a]);
  };
}
function dv(r, t, e) {
  if (e === "average") {
    var i = 0, n = 0;
    return r.each(t, function(a, o) {
      isNaN(a) || (i += a, n++);
    }), i / n;
  } else return e === "median" ? r.getMedian(t) : r.getDataExtent(t)[e === "max" ? 1 : 0];
}
var Mh = yt(), bb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.init = function() {
      this.markerGroupMap = Q();
    }, t.prototype.render = function(e, i, n) {
      var a = this, o = this.markerGroupMap;
      o.each(function(s) {
        Mh(s).keep = !1;
      }), i.eachSeries(function(s) {
        var l = Bi.getMarkerModelFromSeries(s, a.type);
        l && a.renderSeries(s, l, i, n);
      }), o.each(function(s) {
        !Mh(s).keep && a.group.remove(s.group);
      });
    }, t.prototype.markKeep = function(e) {
      Mh(e).keep = !0;
    }, t.prototype.toggleBlurSeries = function(e, i) {
      var n = this;
      D(e, function(a) {
        var o = Bi.getMarkerModelFromSeries(a, n.type);
        if (o) {
          var s = o.getData();
          s.eachItemGraphicEl(function(l) {
            l && (i ? A0(l) : Cc(l));
          });
        }
      });
    }, t.type = "marker", t;
  }(he)
);
function Nm(r, t, e) {
  var i = t.coordinateSystem;
  r.each(function(n) {
    var a = r.getItemModel(n), o, s = xt(a.get("x"), e.getWidth()), l = xt(a.get("y"), e.getHeight());
    if (!isNaN(s) && !isNaN(l))
      o = [s, l];
    else if (t.getMarkerPosition)
      o = t.getMarkerPosition(r.getValues(r.dimensions, n));
    else if (i) {
      var u = r.get(i.dimensions[0], n), h = r.get(i.dimensions[1], n);
      o = i.dataToPoint([u, h]);
    }
    isNaN(s) || (o[0] = s), isNaN(l) || (o[1] = l), r.setItemLayout(n, o);
  });
}
var vR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.updateTransform = function(e, i, n) {
      i.eachSeries(function(a) {
        var o = Bi.getMarkerModelFromSeries(a, "markPoint");
        o && (Nm(o.getData(), a, n), this.markerGroupMap.get(a.id).updateLayout());
      }, this);
    }, t.prototype.renderSeries = function(e, i, n, a) {
      var o = e.coordinateSystem, s = e.id, l = e.getData(), u = this.markerGroupMap, h = u.get(s) || u.set(s, new V1()), f = dR(o, e, i);
      i.setData(f), Nm(i.getData(), e, a), f.each(function(v) {
        var c = f.getItemModel(v), d = c.getShallow("symbol"), p = c.getShallow("symbolSize"), g = c.getShallow("symbolRotate"), m = c.getShallow("symbolOffset"), y = c.getShallow("symbolKeepAspect");
        if (X(d) || X(p) || X(g) || X(m)) {
          var _ = i.getRawValue(v), b = i.getDataParams(v);
          X(d) && (d = d(_, b)), X(p) && (p = p(_, b)), X(g) && (g = g(_, b)), X(m) && (m = m(_, b));
        }
        var x = c.getModel("itemStyle").getItemStyle(), S = kl(l, "color");
        x.fill || (x.fill = S), f.setItemVisual(v, {
          symbol: d,
          symbolSize: p,
          symbolRotate: g,
          symbolOffset: m,
          symbolKeepAspect: y,
          style: x
        });
      }), h.updateData(f), this.group.add(h.group), f.eachItemGraphicEl(function(v) {
        v.traverse(function(c) {
          rt(c).dataModel = i;
        });
      }), this.markKeep(h), h.group.silent = i.get("silent") || e.get("silent");
    }, t.type = "markPoint", t;
  }(bb)
);
function dR(r, t, e) {
  var i;
  r ? i = $(r && r.dimensions, function(s) {
    var l = t.getData().getDimensionInfo(t.getData().mapDimension(s)) || {};
    return B(B({}, l), {
      name: s,
      // DON'T use ordinalMeta to parse and collect ordinal.
      ordinalMeta: null
    });
  }) : i = [{
    name: "value",
    type: "float"
  }];
  var n = new ka(i, e), a = $(e.get("data"), pt(Wf, t));
  r && (a = wt(a, pt(Uf, r)));
  var o = _b(!!r, i);
  return n.initData(a, null, o), n;
}
function pR(r) {
  r.registerComponentModel(uR), r.registerComponentView(vR), r.registerPreprocessor(function(t) {
    mb(t.series, "markPoint") && (t.markPoint = t.markPoint || {});
  });
}
var gR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.createMarkerModelFromSeries = function(e, i, n) {
      return new t(e, i, n);
    }, t.type = "markLine", t.defaultOption = {
      // zlevel: 0,
      z: 5,
      symbol: ["circle", "arrow"],
      symbolSize: [8, 16],
      // symbolRotate: 0,
      symbolOffset: 0,
      precision: 2,
      tooltip: {
        trigger: "item"
      },
      label: {
        show: !0,
        position: "end",
        distance: 5
      },
      lineStyle: {
        type: "dashed"
      },
      emphasis: {
        label: {
          show: !0
        },
        lineStyle: {
          width: 3
        }
      },
      animationEasing: "linear"
    }, t;
  }(Bi)
), os = yt(), mR = function(r, t, e, i) {
  var n = r.getData(), a;
  if (z(i))
    a = i;
  else {
    var o = i.type;
    if (o === "min" || o === "max" || o === "average" || o === "median" || i.xAxis != null || i.yAxis != null) {
      var s = void 0, l = void 0;
      if (i.yAxis != null || i.xAxis != null)
        s = t.getAxis(i.yAxis != null ? "y" : "x"), l = Ii(i.yAxis, i.xAxis);
      else {
        var u = yb(i, n, t, r);
        s = u.valueAxis;
        var h = d1(n, u.valueDataDim);
        l = dv(n, h, o);
      }
      var f = s.dim === "x" ? 0 : 1, v = 1 - f, c = Z(i), d = {
        coord: []
      };
      c.type = null, c.coord = [], c.coord[v] = -1 / 0, d.coord[v] = 1 / 0;
      var p = e.get("precision");
      p >= 0 && mt(l) && (l = +l.toFixed(Math.min(p, 20))), c.coord[f] = d.coord[f] = l, a = [c, d, {
        type: o,
        valueIndex: i.valueIndex,
        // Force to use the value of calculated value.
        value: l
      }];
    } else
      a = [];
  }
  var g = [Wf(r, a[0]), Wf(r, a[1]), B({}, a[2])];
  return g[2].type = g[2].type || null, it(g[2], g[0]), it(g[2], g[1]), g;
};
function el(r) {
  return !isNaN(r) && !isFinite(r);
}
function Bm(r, t, e, i) {
  var n = 1 - r, a = i.dimensions[r];
  return el(t[n]) && el(e[n]) && t[r] === e[r] && i.getAxis(a).containData(t[r]);
}
function yR(r, t) {
  if (r.type === "cartesian2d") {
    var e = t[0].coord, i = t[1].coord;
    if (e && i && (Bm(1, e, i, r) || Bm(0, e, i, r)))
      return !0;
  }
  return Uf(r, t[0]) && Uf(r, t[1]);
}
function Th(r, t, e, i, n) {
  var a = i.coordinateSystem, o = r.getItemModel(t), s, l = xt(o.get("x"), n.getWidth()), u = xt(o.get("y"), n.getHeight());
  if (!isNaN(l) && !isNaN(u))
    s = [l, u];
  else {
    if (i.getMarkerPosition)
      s = i.getMarkerPosition(r.getValues(r.dimensions, t));
    else {
      var h = a.dimensions, f = r.get(h[0], t), v = r.get(h[1], t);
      s = a.dataToPoint([f, v]);
    }
    if (Fl(a, "cartesian2d")) {
      var c = a.getAxis("x"), d = a.getAxis("y"), h = a.dimensions;
      el(r.get(h[0], t)) ? s[0] = c.toGlobalCoord(c.getExtent()[e ? 0 : 1]) : el(r.get(h[1], t)) && (s[1] = d.toGlobalCoord(d.getExtent()[e ? 0 : 1]));
    }
    isNaN(l) || (s[0] = l), isNaN(u) || (s[1] = u);
  }
  r.setItemLayout(t, s);
}
var _R = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.updateTransform = function(e, i, n) {
      i.eachSeries(function(a) {
        var o = Bi.getMarkerModelFromSeries(a, "markLine");
        if (o) {
          var s = o.getData(), l = os(o).from, u = os(o).to;
          l.each(function(h) {
            Th(l, h, !0, a, n), Th(u, h, !1, a, n);
          }), s.each(function(h) {
            s.setItemLayout(h, [l.getItemLayout(h), u.getItemLayout(h)]);
          }), this.markerGroupMap.get(a.id).updateLayout();
        }
      }, this);
    }, t.prototype.renderSeries = function(e, i, n, a) {
      var o = e.coordinateSystem, s = e.id, l = e.getData(), u = this.markerGroupMap, h = u.get(s) || u.set(s, new sP());
      this.group.add(h.group);
      var f = bR(o, e, i), v = f.from, c = f.to, d = f.line;
      os(i).from = v, os(i).to = c, i.setData(d);
      var p = i.get("symbol"), g = i.get("symbolSize"), m = i.get("symbolRotate"), y = i.get("symbolOffset");
      z(p) || (p = [p, p]), z(g) || (g = [g, g]), z(m) || (m = [m, m]), z(y) || (y = [y, y]), f.from.each(function(b) {
        _(v, b, !0), _(c, b, !1);
      }), d.each(function(b) {
        var x = d.getItemModel(b).getModel("lineStyle").getLineStyle();
        d.setItemLayout(b, [v.getItemLayout(b), c.getItemLayout(b)]), x.stroke == null && (x.stroke = v.getItemVisual(b, "style").fill), d.setItemVisual(b, {
          fromSymbolKeepAspect: v.getItemVisual(b, "symbolKeepAspect"),
          fromSymbolOffset: v.getItemVisual(b, "symbolOffset"),
          fromSymbolRotate: v.getItemVisual(b, "symbolRotate"),
          fromSymbolSize: v.getItemVisual(b, "symbolSize"),
          fromSymbol: v.getItemVisual(b, "symbol"),
          toSymbolKeepAspect: c.getItemVisual(b, "symbolKeepAspect"),
          toSymbolOffset: c.getItemVisual(b, "symbolOffset"),
          toSymbolRotate: c.getItemVisual(b, "symbolRotate"),
          toSymbolSize: c.getItemVisual(b, "symbolSize"),
          toSymbol: c.getItemVisual(b, "symbol"),
          style: x
        });
      }), h.updateData(d), f.line.eachItemGraphicEl(function(b) {
        rt(b).dataModel = i, b.traverse(function(x) {
          rt(x).dataModel = i;
        });
      });
      function _(b, x, S) {
        var w = b.getItemModel(x);
        Th(b, x, S, e, a);
        var T = w.getModel("itemStyle").getItemStyle();
        T.fill == null && (T.fill = kl(l, "color")), b.setItemVisual(x, {
          symbolKeepAspect: w.get("symbolKeepAspect"),
          // `0` should be considered as a valid value, so use `retrieve2` instead of `||`
          symbolOffset: j(w.get("symbolOffset", !0), y[S ? 0 : 1]),
          symbolRotate: j(w.get("symbolRotate", !0), m[S ? 0 : 1]),
          // TODO: when 2d array is supported, it should ignore parent
          symbolSize: j(w.get("symbolSize"), g[S ? 0 : 1]),
          symbol: j(w.get("symbol", !0), p[S ? 0 : 1]),
          style: T
        });
      }
      this.markKeep(h), h.group.silent = i.get("silent") || e.get("silent");
    }, t.type = "markLine", t;
  }(bb)
);
function bR(r, t, e) {
  var i;
  r ? i = $(r && r.dimensions, function(u) {
    var h = t.getData().getDimensionInfo(t.getData().mapDimension(u)) || {};
    return B(B({}, h), {
      name: u,
      // DON'T use ordinalMeta to parse and collect ordinal.
      ordinalMeta: null
    });
  }) : i = [{
    name: "value",
    type: "float"
  }];
  var n = new ka(i, e), a = new ka(i, e), o = new ka([], e), s = $(e.get("data"), pt(mR, t, r, e));
  r && (s = wt(s, pt(yR, r)));
  var l = _b(!!r, i);
  return n.initData($(s, function(u) {
    return u[0];
  }), null, l), a.initData($(s, function(u) {
    return u[1];
  }), null, l), o.initData($(s, function(u) {
    return u[2];
  })), o.hasItemOption = !0, {
    from: n,
    to: a,
    line: o
  };
}
function SR(r) {
  r.registerComponentModel(gR), r.registerComponentView(_R), r.registerPreprocessor(function(t) {
    mb(t.series, "markLine") && (t.markLine = t.markLine || {});
  });
}
var xR = function(r, t) {
  if (t === "all")
    return {
      type: "all",
      title: r.getLocaleModel().get(["legend", "selector", "all"])
    };
  if (t === "inverse")
    return {
      type: "inverse",
      title: r.getLocaleModel().get(["legend", "selector", "inverse"])
    };
}, Yf = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.layoutMode = {
        type: "box",
        // legend.width/height are maxWidth/maxHeight actually,
        // whereas real width/height is calculated by its content.
        // (Setting {left: 10, right: 10} does not make sense).
        // So consider the case:
        // `setOption({legend: {left: 10});`
        // then `setOption({legend: {right: 10});`
        // The previous `left` should be cleared by setting `ignoreSize`.
        ignoreSize: !0
      }, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n), e.selected = e.selected || {}, this._updateSelector(e);
    }, t.prototype.mergeOption = function(e, i) {
      r.prototype.mergeOption.call(this, e, i), this._updateSelector(e);
    }, t.prototype._updateSelector = function(e) {
      var i = e.selector, n = this.ecModel;
      i === !0 && (i = e.selector = ["all", "inverse"]), z(i) && D(i, function(a, o) {
        H(a) && (a = {
          type: a
        }), i[o] = it(a, xR(n, a.type));
      });
    }, t.prototype.optionUpdated = function() {
      this._updateData(this.ecModel);
      var e = this._data;
      if (e[0] && this.get("selectedMode") === "single") {
        for (var i = !1, n = 0; n < e.length; n++) {
          var a = e[n].get("name");
          if (this.isSelected(a)) {
            this.select(a), i = !0;
            break;
          }
        }
        !i && this.select(e[0].get("name"));
      }
    }, t.prototype._updateData = function(e) {
      var i = [], n = [];
      e.eachRawSeries(function(l) {
        var u = l.name;
        n.push(u);
        var h;
        if (l.legendVisualProvider) {
          var f = l.legendVisualProvider, v = f.getAllNames();
          e.isSeriesFiltered(l) || (n = n.concat(v)), v.length ? i = i.concat(v) : h = !0;
        } else
          h = !0;
        h && bc(l) && i.push(l.name);
      }), this._availableNames = n;
      var a = this.get("data") || i, o = Q(), s = $(a, function(l) {
        return (H(l) || mt(l)) && (l = {
          name: l
        }), o.get(l.name) ? null : (o.set(l.name, !0), new Mt(l, this, this.ecModel));
      }, this);
      this._data = wt(s, function(l) {
        return !!l;
      });
    }, t.prototype.getData = function() {
      return this._data;
    }, t.prototype.select = function(e) {
      var i = this.option.selected, n = this.get("selectedMode");
      if (n === "single") {
        var a = this._data;
        D(a, function(o) {
          i[o.get("name")] = !1;
        });
      }
      i[e] = !0;
    }, t.prototype.unSelect = function(e) {
      this.get("selectedMode") !== "single" && (this.option.selected[e] = !1);
    }, t.prototype.toggleSelected = function(e) {
      var i = this.option.selected;
      i.hasOwnProperty(e) || (i[e] = !0), this[i[e] ? "unSelect" : "select"](e);
    }, t.prototype.allSelect = function() {
      var e = this._data, i = this.option.selected;
      D(e, function(n) {
        i[n.get("name", !0)] = !0;
      });
    }, t.prototype.inverseSelect = function() {
      var e = this._data, i = this.option.selected;
      D(e, function(n) {
        var a = n.get("name", !0);
        i.hasOwnProperty(a) || (i[a] = !0), i[a] = !i[a];
      });
    }, t.prototype.isSelected = function(e) {
      var i = this.option.selected;
      return !(i.hasOwnProperty(e) && !i[e]) && ot(this._availableNames, e) >= 0;
    }, t.prototype.getOrient = function() {
      return this.get("orient") === "vertical" ? {
        index: 1,
        name: "vertical"
      } : {
        index: 0,
        name: "horizontal"
      };
    }, t.type = "legend.plain", t.dependencies = ["series"], t.defaultOption = {
      // zlevel: 0,
      z: 4,
      show: !0,
      orient: "horizontal",
      left: "center",
      // right: 'center',
      top: 0,
      // bottom: null,
      align: "auto",
      backgroundColor: "rgba(0,0,0,0)",
      borderColor: "#ccc",
      borderRadius: 0,
      borderWidth: 0,
      padding: 5,
      itemGap: 10,
      itemWidth: 25,
      itemHeight: 14,
      symbolRotate: "inherit",
      symbolKeepAspect: !0,
      inactiveColor: "#ccc",
      inactiveBorderColor: "#ccc",
      inactiveBorderWidth: "auto",
      itemStyle: {
        color: "inherit",
        opacity: "inherit",
        borderColor: "inherit",
        borderWidth: "auto",
        borderCap: "inherit",
        borderJoin: "inherit",
        borderDashOffset: "inherit",
        borderMiterLimit: "inherit"
      },
      lineStyle: {
        width: "auto",
        color: "inherit",
        inactiveColor: "#ccc",
        inactiveWidth: 2,
        opacity: "inherit",
        type: "inherit",
        cap: "inherit",
        join: "inherit",
        dashOffset: "inherit",
        miterLimit: "inherit"
      },
      textStyle: {
        color: "#333"
      },
      selectedMode: !0,
      selector: !1,
      selectorLabel: {
        show: !0,
        borderRadius: 10,
        padding: [3, 5, 3, 5],
        fontSize: 12,
        fontFamily: "sans-serif",
        color: "#666",
        borderWidth: 1,
        borderColor: "#666"
      },
      emphasis: {
        selectorLabel: {
          show: !0,
          color: "#eee",
          backgroundColor: "#666"
        }
      },
      selectorPosition: "auto",
      selectorItemGap: 7,
      selectorButtonGap: 10,
      tooltip: {
        show: !1
      }
    }, t;
  }(ht)
), en = pt, Xf = D, ss = bt, Sb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.newlineDisabled = !1, e;
    }
    return t.prototype.init = function() {
      this.group.add(this._contentGroup = new ss()), this.group.add(this._selectorGroup = new ss()), this._isFirstRender = !0;
    }, t.prototype.getContentGroup = function() {
      return this._contentGroup;
    }, t.prototype.getSelectorGroup = function() {
      return this._selectorGroup;
    }, t.prototype.render = function(e, i, n) {
      var a = this._isFirstRender;
      if (this._isFirstRender = !1, this.resetInner(), !!e.get("show", !0)) {
        var o = e.get("align"), s = e.get("orient");
        (!o || o === "auto") && (o = e.get("left") === "right" && s === "vertical" ? "right" : "left");
        var l = e.get("selector", !0), u = e.get("selectorPosition", !0);
        l && (!u || u === "auto") && (u = s === "horizontal" ? "end" : "start"), this.renderInner(o, e, i, n, l, s, u);
        var h = e.getBoxLayoutParams(), f = {
          width: n.getWidth(),
          height: n.getHeight()
        }, v = e.get("padding"), c = Ei(h, f, v), d = this.layoutInner(e, o, c, a, l, u), p = Ei(ut({
          width: d.width,
          height: d.height
        }, h), f, v);
        this.group.x = p.x - d.x, this.group.y = p.y - d.y, this.group.markRedraw(), this.group.add(this._backgroundEl = HP(d, e));
      }
    }, t.prototype.resetInner = function() {
      this.getContentGroup().removeAll(), this._backgroundEl && this.group.remove(this._backgroundEl), this.getSelectorGroup().removeAll();
    }, t.prototype.renderInner = function(e, i, n, a, o, s, l) {
      var u = this.getContentGroup(), h = Q(), f = i.get("selectedMode"), v = [];
      n.eachRawSeries(function(c) {
        !c.get("legendHoverLink") && v.push(c.id);
      }), Xf(i.getData(), function(c, d) {
        var p = c.get("name");
        if (!this.newlineDisabled && (p === "" || p === `
`)) {
          var g = new ss();
          g.newline = !0, u.add(g);
          return;
        }
        var m = n.getSeriesByName(p)[0];
        if (!h.get(p))
          if (m) {
            var y = m.getData(), _ = y.getVisual("legendLineStyle") || {}, b = y.getVisual("legendIcon"), x = y.getVisual("style"), S = this._createItem(m, p, d, c, i, e, _, x, b, f, a);
            S.on("click", en(zm, p, null, a, v)).on("mouseover", en(Zf, m.name, null, a, v)).on("mouseout", en(qf, m.name, null, a, v)), n.ssr && S.eachChild(function(w) {
              var T = rt(w);
              T.seriesIndex = m.seriesIndex, T.dataIndex = d, T.ssrType = "legend";
            }), h.set(p, !0);
          } else
            n.eachRawSeries(function(w) {
              if (!h.get(p) && w.legendVisualProvider) {
                var T = w.legendVisualProvider;
                if (!T.containName(p))
                  return;
                var A = T.indexOfName(p), L = T.getItemVisual(A, "style"), M = T.getItemVisual(A, "legendIcon"), C = Me(L.fill);
                C && C[3] === 0 && (C[3] = 0.2, L = B(B({}, L), {
                  fill: fr(C, "rgba")
                }));
                var I = this._createItem(w, p, d, c, i, e, {}, L, M, f, a);
                I.on("click", en(zm, null, p, a, v)).on("mouseover", en(Zf, null, p, a, v)).on("mouseout", en(qf, null, p, a, v)), n.ssr && I.eachChild(function(P) {
                  var R = rt(P);
                  R.seriesIndex = w.seriesIndex, R.dataIndex = d, R.ssrType = "legend";
                }), h.set(p, !0);
              }
            }, this);
      }, this), o && this._createSelector(o, i, a, s, l);
    }, t.prototype._createSelector = function(e, i, n, a, o) {
      var s = this.getSelectorGroup();
      Xf(e, function(u) {
        var h = u.type, f = new At({
          style: {
            x: 0,
            y: 0,
            align: "center",
            verticalAlign: "middle"
          },
          onclick: function() {
            n.dispatchAction({
              type: h === "all" ? "legendAllSelect" : "legendInverseSelect",
              legendId: i.id
            });
          }
        });
        s.add(f);
        var v = i.getModel("selectorLabel"), c = i.getModel(["emphasis", "selectorLabel"]);
        ho(f, {
          normal: v,
          emphasis: c
        }, {
          defaultText: u.title
        }), Fs(f);
      });
    }, t.prototype._createItem = function(e, i, n, a, o, s, l, u, h, f, v) {
      var c = e.visualDrawType, d = o.get("itemWidth"), p = o.get("itemHeight"), g = o.isSelected(i), m = a.get("symbolRotate"), y = a.get("symbolKeepAspect"), _ = a.get("icon");
      h = _ || h || "roundRect";
      var b = wR(h, a, l, u, c, g, v), x = new ss(), S = a.getModel("textStyle");
      if (X(e.getLegendIcon) && (!_ || _ === "inherit"))
        x.add(e.getLegendIcon({
          itemWidth: d,
          itemHeight: p,
          icon: h,
          iconRotate: m,
          itemStyle: b.itemStyle,
          lineStyle: b.lineStyle,
          symbolKeepAspect: y
        }));
      else {
        var w = _ === "inherit" && e.getData().getVisual("symbol") ? m === "inherit" ? e.getData().getVisual("symbolRotate") : m : 0;
        x.add(MR({
          itemWidth: d,
          itemHeight: p,
          icon: h,
          iconRotate: w,
          itemStyle: b.itemStyle,
          symbolKeepAspect: y
        }));
      }
      var T = s === "left" ? d + 5 : -5, A = s, L = o.get("formatter"), M = i;
      H(L) && L ? M = L.replace("{name}", i ?? "") : X(L) && (M = L(i));
      var C = g ? S.getTextColor() : a.get("inactiveColor");
      x.add(new At({
        style: Be(S, {
          text: M,
          x: T,
          y: p / 2,
          fill: C,
          align: A,
          verticalAlign: "middle"
        }, {
          inheritColor: C
        })
      }));
      var I = new _t({
        shape: x.getBoundingRect(),
        style: {
          // Cannot use 'invisible' because SVG SSR will miss the node
          fill: "transparent"
        }
      }), P = a.getModel("tooltip");
      return P.get("show") && xl({
        el: I,
        componentModel: o,
        itemName: i,
        itemTooltipOption: P.option
      }), x.add(I), x.eachChild(function(R) {
        R.silent = !0;
      }), I.silent = !f, this.getContentGroup().add(x), Fs(x), x.__legendDataIndex = n, x;
    }, t.prototype.layoutInner = function(e, i, n, a, o, s) {
      var l = this.getContentGroup(), u = this.getSelectorGroup();
      wn(e.get("orient"), l, e.get("itemGap"), n.width, n.height);
      var h = l.getBoundingRect(), f = [-h.x, -h.y];
      if (u.markRedraw(), l.markRedraw(), o) {
        wn(
          // Buttons in selectorGroup always layout horizontally
          "horizontal",
          u,
          e.get("selectorItemGap", !0)
        );
        var v = u.getBoundingRect(), c = [-v.x, -v.y], d = e.get("selectorButtonGap", !0), p = e.getOrient().index, g = p === 0 ? "width" : "height", m = p === 0 ? "height" : "width", y = p === 0 ? "y" : "x";
        s === "end" ? c[p] += h[g] + d : f[p] += v[g] + d, c[1 - p] += h[m] / 2 - v[m] / 2, u.x = c[0], u.y = c[1], l.x = f[0], l.y = f[1];
        var _ = {
          x: 0,
          y: 0
        };
        return _[g] = h[g] + d + v[g], _[m] = Math.max(h[m], v[m]), _[y] = Math.min(0, v[y] + c[1 - p]), _;
      } else
        return l.x = f[0], l.y = f[1], this.group.getBoundingRect();
    }, t.prototype.remove = function() {
      this.getContentGroup().removeAll(), this._isFirstRender = !0;
    }, t.type = "legend.plain", t;
  }(he)
);
function wR(r, t, e, i, n, a, o) {
  function s(g, m) {
    g.lineWidth === "auto" && (g.lineWidth = m.lineWidth > 0 ? 2 : 0), Xf(g, function(y, _) {
      g[_] === "inherit" && (g[_] = m[_]);
    });
  }
  var l = t.getModel("itemStyle"), u = l.getItemStyle(), h = r.lastIndexOf("empty", 0) === 0 ? "fill" : "stroke", f = l.getShallow("decal");
  u.decal = !f || f === "inherit" ? i.decal : Cf(f, o), u.fill === "inherit" && (u.fill = i[n]), u.stroke === "inherit" && (u.stroke = i[h]), u.opacity === "inherit" && (u.opacity = (n === "fill" ? i : e).opacity), s(u, i);
  var v = t.getModel("lineStyle"), c = v.getLineStyle();
  if (s(c, e), u.fill === "auto" && (u.fill = i.fill), u.stroke === "auto" && (u.stroke = i.fill), c.stroke === "auto" && (c.stroke = i.fill), !a) {
    var d = t.get("inactiveBorderWidth"), p = u[h];
    u.lineWidth = d === "auto" ? i.lineWidth > 0 && p ? 2 : 0 : u.lineWidth, u.fill = t.get("inactiveColor"), u.stroke = t.get("inactiveBorderColor"), c.stroke = v.get("inactiveColor"), c.lineWidth = v.get("inactiveWidth");
  }
  return {
    itemStyle: u,
    lineStyle: c
  };
}
function MR(r) {
  var t = r.icon || "roundRect", e = Te(t, 0, 0, r.itemWidth, r.itemHeight, r.itemStyle.fill, r.symbolKeepAspect);
  return e.setStyle(r.itemStyle), e.rotation = (r.iconRotate || 0) * Math.PI / 180, e.setOrigin([r.itemWidth / 2, r.itemHeight / 2]), t.indexOf("empty") > -1 && (e.style.stroke = e.style.fill, e.style.fill = "#fff", e.style.lineWidth = 2), e;
}
function zm(r, t, e, i) {
  qf(r, t, e, i), e.dispatchAction({
    type: "legendToggleSelect",
    name: r ?? t
  }), Zf(r, t, e, i);
}
function xb(r) {
  for (var t = r.getZr().storage.getDisplayList(), e, i = 0, n = t.length; i < n && !(e = t[i].states.emphasis); )
    i++;
  return e && e.hoverLayer;
}
function Zf(r, t, e, i) {
  xb(e) || e.dispatchAction({
    type: "highlight",
    seriesName: r,
    name: t,
    excludeSeriesId: i
  });
}
function qf(r, t, e, i) {
  xb(e) || e.dispatchAction({
    type: "downplay",
    seriesName: r,
    name: t,
    excludeSeriesId: i
  });
}
function TR(r) {
  var t = r.findComponents({
    mainType: "legend"
  });
  t && t.length && r.filterSeries(function(e) {
    for (var i = 0; i < t.length; i++)
      if (!t[i].isSelected(e.name))
        return !1;
    return !0;
  });
}
function ua(r, t, e) {
  var i = r === "allSelect" || r === "inverseSelect", n = {}, a = [];
  e.eachComponent({
    mainType: "legend",
    query: t
  }, function(s) {
    i ? s[r]() : s[r](t.name), Fm(s, n), a.push(s.componentIndex);
  });
  var o = {};
  return e.eachComponent("legend", function(s) {
    D(n, function(l, u) {
      s[l ? "select" : "unSelect"](u);
    }), Fm(s, o);
  }), i ? {
    selected: o,
    // return legendIndex array to tell the developers which legends are allSelect / inverseSelect
    legendIndex: a
  } : {
    name: t.name,
    selected: o
  };
}
function Fm(r, t) {
  var e = t || {};
  return D(r.getData(), function(i) {
    var n = i.get("name");
    if (!(n === `
` || n === "")) {
      var a = r.isSelected(n);
      Pi(e, n) ? e[n] = e[n] && a : e[n] = a;
    }
  }), e;
}
function CR(r) {
  r.registerAction("legendToggleSelect", "legendselectchanged", pt(ua, "toggleSelected")), r.registerAction("legendAllSelect", "legendselectall", pt(ua, "allSelect")), r.registerAction("legendInverseSelect", "legendinverseselect", pt(ua, "inverseSelect")), r.registerAction("legendSelect", "legendselected", pt(ua, "select")), r.registerAction("legendUnSelect", "legendunselected", pt(ua, "unSelect"));
}
function wb(r) {
  r.registerComponentModel(Yf), r.registerComponentView(Sb), r.registerProcessor(r.PRIORITY.PROCESSOR.SERIES_FILTER, TR), r.registerSubTypeDefaulter("legend", function() {
    return "plain";
  }), CR(r);
}
var AR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.setScrollDataIndex = function(e) {
      this.option.scrollDataIndex = e;
    }, t.prototype.init = function(e, i, n) {
      var a = co(e);
      r.prototype.init.call(this, e, i, n), Vm(this, e, a);
    }, t.prototype.mergeOption = function(e, i) {
      r.prototype.mergeOption.call(this, e, i), Vm(this, this.option, e);
    }, t.type = "legend.scroll", t.defaultOption = Nn(Yf.defaultOption, {
      scrollDataIndex: 0,
      pageButtonItemGap: 5,
      pageButtonGap: null,
      pageButtonPosition: "end",
      pageFormatter: "{current}/{total}",
      pageIcons: {
        horizontal: ["M0,0L12,-10L12,10z", "M0,0L-12,-10L-12,10z"],
        vertical: ["M0,0L20,0L10,-20z", "M0,0L20,0L10,20z"]
      },
      pageIconColor: "#2f4554",
      pageIconInactiveColor: "#aaa",
      pageIconSize: 15,
      pageTextStyle: {
        color: "#333"
      },
      animationDurationUpdate: 800
    }), t;
  }(Yf)
);
function Vm(r, t, e) {
  var i = r.getOrient(), n = [1, 1];
  n[i.index] = 0, Dn(t, e, {
    type: "box",
    ignoreSize: !!n
  });
}
var Hm = bt, Ch = ["width", "height"], Ah = ["x", "y"], DR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.newlineDisabled = !0, e._currentIndex = 0, e;
    }
    return t.prototype.init = function() {
      r.prototype.init.call(this), this.group.add(this._containerGroup = new Hm()), this._containerGroup.add(this.getContentGroup()), this.group.add(this._controllerGroup = new Hm());
    }, t.prototype.resetInner = function() {
      r.prototype.resetInner.call(this), this._controllerGroup.removeAll(), this._containerGroup.removeClipPath(), this._containerGroup.__rectSize = null;
    }, t.prototype.renderInner = function(e, i, n, a, o, s, l) {
      var u = this;
      r.prototype.renderInner.call(this, e, i, n, a, o, s, l);
      var h = this._controllerGroup, f = i.get("pageIconSize", !0), v = z(f) ? f : [f, f];
      d("pagePrev", 0);
      var c = i.getModel("pageTextStyle");
      h.add(new At({
        name: "pageText",
        style: {
          // Placeholder to calculate a proper layout.
          text: "xx/xx",
          fill: c.getTextColor(),
          font: c.getFont(),
          verticalAlign: "middle",
          align: "center"
        },
        silent: !0
      })), d("pageNext", 1);
      function d(p, g) {
        var m = p + "DataIndex", y = Oc(i.get("pageIcons", !0)[i.getOrient().name][g], {
          // Buttons will be created in each render, so we do not need
          // to worry about avoiding using legendModel kept in scope.
          onclick: W(u._pageGo, u, m, i, a)
        }, {
          x: -v[0] / 2,
          y: -v[1] / 2,
          width: v[0],
          height: v[1]
        });
        y.name = p, h.add(y);
      }
    }, t.prototype.layoutInner = function(e, i, n, a, o, s) {
      var l = this.getSelectorGroup(), u = e.getOrient().index, h = Ch[u], f = Ah[u], v = Ch[1 - u], c = Ah[1 - u];
      o && wn(
        // Buttons in selectorGroup always layout horizontally
        "horizontal",
        l,
        e.get("selectorItemGap", !0)
      );
      var d = e.get("selectorButtonGap", !0), p = l.getBoundingRect(), g = [-p.x, -p.y], m = Z(n);
      o && (m[h] = n[h] - p[h] - d);
      var y = this._layoutContentAndController(e, a, m, u, h, v, c, f);
      if (o) {
        if (s === "end")
          g[u] += y[h] + d;
        else {
          var _ = p[h] + d;
          g[u] -= _, y[f] -= _;
        }
        y[h] += p[h] + d, g[1 - u] += y[c] + y[v] / 2 - p[v] / 2, y[v] = Math.max(y[v], p[v]), y[c] = Math.min(y[c], p[c] + g[1 - u]), l.x = g[0], l.y = g[1], l.markRedraw();
      }
      return y;
    }, t.prototype._layoutContentAndController = function(e, i, n, a, o, s, l, u) {
      var h = this.getContentGroup(), f = this._containerGroup, v = this._controllerGroup;
      wn(e.get("orient"), h, e.get("itemGap"), a ? n.width : null, a ? null : n.height), wn(
        // Buttons in controller are layout always horizontally.
        "horizontal",
        v,
        e.get("pageButtonItemGap", !0)
      );
      var c = h.getBoundingRect(), d = v.getBoundingRect(), p = this._showController = c[o] > n[o], g = [-c.x, -c.y];
      i || (g[a] = h[u]);
      var m = [0, 0], y = [-d.x, -d.y], _ = j(e.get("pageButtonGap", !0), e.get("itemGap", !0));
      if (p) {
        var b = e.get("pageButtonPosition", !0);
        b === "end" ? y[a] += n[o] - d[o] : m[a] += d[o] + _;
      }
      y[1 - a] += c[s] / 2 - d[s] / 2, h.setPosition(g), f.setPosition(m), v.setPosition(y);
      var x = {
        x: 0,
        y: 0
      };
      if (x[o] = p ? n[o] : c[o], x[s] = Math.max(c[s], d[s]), x[l] = Math.min(0, d[l] + y[1 - a]), f.__rectSize = n[o], p) {
        var S = {
          x: 0,
          y: 0
        };
        S[o] = Math.max(n[o] - d[o] - _, 0), S[s] = x[s], f.setClipPath(new _t({
          shape: S
        })), f.__rectSize = S[o];
      } else
        v.eachChild(function(T) {
          T.attr({
            invisible: !0,
            silent: !0
          });
        });
      var w = this._getPageInfo(e);
      return w.pageIndex != null && Nt(
        h,
        {
          x: w.contentPosition[0],
          y: w.contentPosition[1]
        },
        // When switch from "show controller" to "not show controller", view should be
        // updated immediately without animation, otherwise causes weird effect.
        p ? e : null
      ), this._updatePageInfoView(e, w), x;
    }, t.prototype._pageGo = function(e, i, n) {
      var a = this._getPageInfo(i)[e];
      a != null && n.dispatchAction({
        type: "legendScroll",
        scrollDataIndex: a,
        legendId: i.id
      });
    }, t.prototype._updatePageInfoView = function(e, i) {
      var n = this._controllerGroup;
      D(["pagePrev", "pageNext"], function(h) {
        var f = h + "DataIndex", v = i[f] != null, c = n.childOfName(h);
        c && (c.setStyle("fill", v ? e.get("pageIconColor", !0) : e.get("pageIconInactiveColor", !0)), c.cursor = v ? "pointer" : "default");
      });
      var a = n.childOfName("pageText"), o = e.get("pageFormatter"), s = i.pageIndex, l = s != null ? s + 1 : 0, u = i.pageCount;
      a && o && a.setStyle("text", H(o) ? o.replace("{current}", l == null ? "" : l + "").replace("{total}", u == null ? "" : u + "") : o({
        current: l,
        total: u
      }));
    }, t.prototype._getPageInfo = function(e) {
      var i = e.get("scrollDataIndex", !0), n = this.getContentGroup(), a = this._containerGroup.__rectSize, o = e.getOrient().index, s = Ch[o], l = Ah[o], u = this._findTargetItemIndex(i), h = n.children(), f = h[u], v = h.length, c = v ? 1 : 0, d = {
        contentPosition: [n.x, n.y],
        pageCount: c,
        pageIndex: c - 1,
        pagePrevDataIndex: null,
        pageNextDataIndex: null
      };
      if (!f)
        return d;
      var p = b(f);
      d.contentPosition[o] = -p.s;
      for (var g = u + 1, m = p, y = p, _ = null; g <= v; ++g)
        _ = b(h[g]), // Half of the last item is out of the window.
        (!_ && y.e > m.s + a || _ && !x(_, m.s)) && (y.i > m.i ? m = y : m = _, m && (d.pageNextDataIndex == null && (d.pageNextDataIndex = m.i), ++d.pageCount)), y = _;
      for (var g = u - 1, m = p, y = p, _ = null; g >= -1; --g)
        _ = b(h[g]), // If the the end item does not intersect with the window started
        // from the current item, a page can be settled.
        (!_ || !x(y, _.s)) && m.i < y.i && (y = m, d.pagePrevDataIndex == null && (d.pagePrevDataIndex = m.i), ++d.pageCount, ++d.pageIndex), m = _;
      return d;
      function b(S) {
        if (S) {
          var w = S.getBoundingRect(), T = w[l] + S[l];
          return {
            s: T,
            e: T + w[s],
            i: S.__legendDataIndex
          };
        }
      }
      function x(S, w) {
        return S.e >= w && S.s <= w + a;
      }
    }, t.prototype._findTargetItemIndex = function(e) {
      if (!this._showController)
        return 0;
      var i, n = this.getContentGroup(), a;
      return n.eachChild(function(o, s) {
        var l = o.__legendDataIndex;
        a == null && l != null && (a = s), l === e && (i = s);
      }), i ?? a;
    }, t.type = "legend.scroll", t;
  }(Sb)
);
function LR(r) {
  r.registerAction("legendScroll", "legendscroll", function(t, e) {
    var i = t.scrollDataIndex;
    i != null && e.eachComponent({
      mainType: "legend",
      subType: "scroll",
      query: t
    }, function(n) {
      n.setScrollDataIndex(i);
    });
  });
}
function IR(r) {
  Ce(wb), r.registerComponentModel(AR), r.registerComponentView(DR), LR(r);
}
function PR(r) {
  Ce(wb), Ce(IR);
}
var RR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "dataZoom.inside", t.defaultOption = Nn(tl.defaultOption, {
      disabled: !1,
      zoomLock: !1,
      zoomOnMouseWheel: !0,
      moveOnMouseMove: !0,
      moveOnMouseWheel: !1,
      preventDefaultMouseMove: !0
    }), t;
  }(tl)
), pv = yt();
function kR(r, t, e) {
  pv(r).coordSysRecordMap.each(function(i) {
    var n = i.dataZoomInfoMap.get(t.uid);
    n && (n.getRange = e);
  });
}
function ER(r, t) {
  for (var e = pv(r).coordSysRecordMap, i = e.keys(), n = 0; n < i.length; n++) {
    var a = i[n], o = e.get(a), s = o.dataZoomInfoMap;
    if (s) {
      var l = t.uid, u = s.get(l);
      u && (s.removeKey(l), s.keys().length || Mb(e, o));
    }
  }
}
function Mb(r, t) {
  if (t) {
    r.removeKey(t.model.uid);
    var e = t.controller;
    e && e.dispose();
  }
}
function OR(r, t) {
  var e = {
    model: t,
    containsPoint: pt(BR, t),
    dispatchAction: pt(NR, r),
    dataZoomInfoMap: null,
    controller: null
  }, i = e.controller = new JI(r.getZr());
  return D(["pan", "zoom", "scrollMove"], function(n) {
    i.on(n, function(a) {
      var o = [];
      e.dataZoomInfoMap.each(function(s) {
        if (a.isAvailableBehavior(s.model.option)) {
          var l = (s.getRange || {})[n], u = l && l(s.dzReferCoordSysInfo, e.model.mainType, e.controller, a);
          !s.model.get("disabled", !0) && u && o.push({
            dataZoomId: s.model.id,
            start: u[0],
            end: u[1]
          });
        }
      }), o.length && e.dispatchAction(o);
    });
  }), e;
}
function NR(r, t) {
  r.isDisposed() || r.dispatchAction({
    type: "dataZoom",
    animation: {
      easing: "cubicOut",
      duration: 100
    },
    batch: t
  });
}
function BR(r, t, e, i) {
  return r.coordinateSystem.containPoint([e, i]);
}
function zR(r) {
  var t, e = "type_", i = {
    type_true: 2,
    type_move: 1,
    type_false: 0,
    type_undefined: -1
  }, n = !0;
  return r.each(function(a) {
    var o = a.model, s = o.get("disabled", !0) ? !1 : o.get("zoomLock", !0) ? "move" : !0;
    i[e + s] > i[e + t] && (t = s), n = n && o.get("preventDefaultMouseMove", !0);
  }), {
    controlType: t,
    opt: {
      // RoamController will enable all of these functionalities,
      // and the final behavior is determined by its event listener
      // provided by each inside zoom.
      zoomOnMouseWheel: !0,
      moveOnMouseMove: !0,
      moveOnMouseWheel: !0,
      preventDefaultMouseMove: !!n
    }
  };
}
function FR(r) {
  r.registerProcessor(r.PRIORITY.PROCESSOR.FILTER, function(t, e) {
    var i = pv(e), n = i.coordSysRecordMap || (i.coordSysRecordMap = Q());
    n.each(function(a) {
      a.dataZoomInfoMap = null;
    }), t.eachComponent({
      mainType: "dataZoom",
      subType: "inside"
    }, function(a) {
      var o = hb(a);
      D(o.infoList, function(s) {
        var l = s.model.uid, u = n.get(l) || n.set(l, OR(e, s.model)), h = u.dataZoomInfoMap || (u.dataZoomInfoMap = Q());
        h.set(a.uid, {
          dzReferCoordSysInfo: s,
          model: a,
          getRange: null
        });
      });
    }), n.each(function(a) {
      var o = a.controller, s, l = a.dataZoomInfoMap;
      if (l) {
        var u = l.keys()[0];
        u != null && (s = l.get(u));
      }
      if (!s) {
        Mb(n, a);
        return;
      }
      var h = zR(l);
      o.enable(h.controlType, h.opt), o.setPointerChecker(a.containsPoint), Rl(a, "dispatchAction", s.model.get("throttle", !0), "fixRate");
    });
  });
}
var VR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "dataZoom.inside", e;
    }
    return t.prototype.render = function(e, i, n) {
      if (r.prototype.render.apply(this, arguments), e.noTarget()) {
        this._clear();
        return;
      }
      this.range = e.getPercentRange(), kR(n, e, {
        pan: W(Dh.pan, this),
        zoom: W(Dh.zoom, this),
        scrollMove: W(Dh.scrollMove, this)
      });
    }, t.prototype.dispose = function() {
      this._clear(), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._clear = function() {
      ER(this.api, this.dataZoomModel), this.range = null;
    }, t.type = "dataZoom.inside", t;
  }(fb)
), Dh = {
  zoom: function(r, t, e, i) {
    var n = this.range, a = n.slice(), o = r.axisModels[0];
    if (o) {
      var s = Lh[t](null, [i.originX, i.originY], o, e, r), l = (s.signal > 0 ? s.pixelStart + s.pixelLength - s.pixel : s.pixel - s.pixelStart) / s.pixelLength * (a[1] - a[0]) + a[0], u = Math.max(1 / i.scale, 0);
      a[0] = (a[0] - l) * u + l, a[1] = (a[1] - l) * u + l;
      var h = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
      if (vo(0, a, [0, 100], 0, h.minSpan, h.maxSpan), this.range = a, n[0] !== a[0] || n[1] !== a[1])
        return a;
    }
  },
  pan: $m(function(r, t, e, i, n, a) {
    var o = Lh[i]([a.oldX, a.oldY], [a.newX, a.newY], t, n, e);
    return o.signal * (r[1] - r[0]) * o.pixel / o.pixelLength;
  }),
  scrollMove: $m(function(r, t, e, i, n, a) {
    var o = Lh[i]([0, 0], [a.scrollDelta, a.scrollDelta], t, n, e);
    return o.signal * (r[1] - r[0]) * a.scrollDelta;
  })
};
function $m(r) {
  return function(t, e, i, n) {
    var a = this.range, o = a.slice(), s = t.axisModels[0];
    if (s) {
      var l = r(o, s, t, e, i, n);
      if (vo(l, o, [0, 100], "all"), this.range = o, a[0] !== o[0] || a[1] !== o[1])
        return o;
    }
  };
}
var Lh = {
  grid: function(r, t, e, i, n) {
    var a = e.axis, o = {}, s = n.model.coordinateSystem.getRect();
    return r = r || [0, 0], a.dim === "x" ? (o.pixel = t[0] - r[0], o.pixelLength = s.width, o.pixelStart = s.x, o.signal = a.inverse ? 1 : -1) : (o.pixel = t[1] - r[1], o.pixelLength = s.height, o.pixelStart = s.y, o.signal = a.inverse ? -1 : 1), o;
  },
  polar: function(r, t, e, i, n) {
    var a = e.axis, o = {}, s = n.model.coordinateSystem, l = s.getRadiusAxis().getExtent(), u = s.getAngleAxis().getExtent();
    return r = r ? s.pointToCoord(r) : [0, 0], t = s.pointToCoord(t), e.mainType === "radiusAxis" ? (o.pixel = t[0] - r[0], o.pixelLength = l[1] - l[0], o.pixelStart = l[0], o.signal = a.inverse ? 1 : -1) : (o.pixel = t[1] - r[1], o.pixelLength = u[1] - u[0], o.pixelStart = u[0], o.signal = a.inverse ? -1 : 1), o;
  },
  singleAxis: function(r, t, e, i, n) {
    var a = e.axis, o = n.model.coordinateSystem.getRect(), s = {};
    return r = r || [0, 0], a.orient === "horizontal" ? (s.pixel = t[0] - r[0], s.pixelLength = o.width, s.pixelStart = o.x, s.signal = a.inverse ? 1 : -1) : (s.pixel = t[1] - r[1], s.pixelLength = o.height, s.pixelStart = o.y, s.signal = a.inverse ? -1 : 1), s;
  }
};
function HR(r) {
  cb(r), r.registerComponentModel(RR), r.registerComponentView(VR), FR(r);
}
var $R = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "dataZoom.slider", t.layoutMode = "box", t.defaultOption = Nn(tl.defaultOption, {
      show: !0,
      // deault value can only be drived in view stage.
      right: "ph",
      top: "ph",
      width: "ph",
      height: "ph",
      left: null,
      bottom: null,
      borderColor: "#d2dbee",
      borderRadius: 3,
      backgroundColor: "rgba(47,69,84,0)",
      // dataBackgroundColor: '#ddd',
      dataBackground: {
        lineStyle: {
          color: "#d2dbee",
          width: 0.5
        },
        areaStyle: {
          color: "#d2dbee",
          opacity: 0.2
        }
      },
      selectedDataBackground: {
        lineStyle: {
          color: "#8fb0f7",
          width: 0.5
        },
        areaStyle: {
          color: "#8fb0f7",
          opacity: 0.2
        }
      },
      // Color of selected window.
      fillerColor: "rgba(135,175,274,0.2)",
      handleIcon: "path://M-9.35,34.56V42m0-40V9.5m-2,0h4a2,2,0,0,1,2,2v21a2,2,0,0,1-2,2h-4a2,2,0,0,1-2-2v-21A2,2,0,0,1-11.35,9.5Z",
      // Percent of the slider height
      handleSize: "100%",
      handleStyle: {
        color: "#fff",
        borderColor: "#ACB8D1"
      },
      moveHandleSize: 7,
      moveHandleIcon: "path://M-320.9-50L-320.9-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-348-41-339-50-320.9-50z M-212.3-50L-212.3-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-239.4-41-230.4-50-212.3-50z M-103.7-50L-103.7-50c18.1,0,27.1,9,27.1,27.1V85.7c0,18.1-9,27.1-27.1,27.1l0,0c-18.1,0-27.1-9-27.1-27.1V-22.9C-130.9-41-121.8-50-103.7-50z",
      moveHandleStyle: {
        color: "#D2DBEE",
        opacity: 0.7
      },
      showDetail: !0,
      showDataShadow: "auto",
      realtime: !0,
      zoomLock: !1,
      textStyle: {
        color: "#6E7079"
      },
      brushSelect: !0,
      brushStyle: {
        color: "rgba(135,175,274,0.15)"
      },
      emphasis: {
        handleLabel: {
          show: !0
        },
        handleStyle: {
          borderColor: "#8FB0F7"
        },
        moveHandleStyle: {
          color: "#8FB0F7"
        }
      }
    }), t;
  }(tl)
), ha = _t, Gm = 7, GR = 1, Ih = 30, WR = 7, fa = "horizontal", Wm = "vertical", UR = 5, YR = ["line", "bar", "candlestick", "scatter"], XR = {
  easing: "cubicOut",
  duration: 100,
  delay: 0
}, ZR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._displayables = {}, e;
    }
    return t.prototype.init = function(e, i) {
      this.api = i, this._onBrush = W(this._onBrush, this), this._onBrushEnd = W(this._onBrushEnd, this);
    }, t.prototype.render = function(e, i, n, a) {
      if (r.prototype.render.apply(this, arguments), Rl(this, "_dispatchZoomAction", e.get("throttle"), "fixRate"), this._orient = e.getOrient(), e.get("show") === !1) {
        this.group.removeAll();
        return;
      }
      if (e.noTarget()) {
        this._clear(), this.group.removeAll();
        return;
      }
      (!a || a.type !== "dataZoom" || a.from !== this.uid) && this._buildView(), this._updateView();
    }, t.prototype.dispose = function() {
      this._clear(), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._clear = function() {
      Ys(this, "_dispatchZoomAction");
      var e = this.api.getZr();
      e.off("mousemove", this._onBrush), e.off("mouseup", this._onBrushEnd);
    }, t.prototype._buildView = function() {
      var e = this.group;
      e.removeAll(), this._brushing = !1, this._displayables.brushRect = null, this._resetLocation(), this._resetInterval();
      var i = this._displayables.sliderGroup = new bt();
      this._renderBackground(), this._renderHandle(), this._renderDataShadow(), e.add(i), this._positionGroup();
    }, t.prototype._resetLocation = function() {
      var e = this.dataZoomModel, i = this.api, n = e.get("brushSelect"), a = n ? WR : 0, o = this._findCoordRect(), s = {
        width: i.getWidth(),
        height: i.getHeight()
      }, l = this._orient === fa ? {
        // Why using 'right', because right should be used in vertical,
        // and it is better to be consistent for dealing with position param merge.
        right: s.width - o.x - o.width,
        top: s.height - Ih - Gm - a,
        width: o.width,
        height: Ih
      } : {
        right: Gm,
        top: o.y,
        width: Ih,
        height: o.height
      }, u = co(e.option);
      D(["right", "top", "width", "height"], function(f) {
        u[f] === "ph" && (u[f] = l[f]);
      });
      var h = Ei(u, s);
      this._location = {
        x: h.x,
        y: h.y
      }, this._size = [h.width, h.height], this._orient === Wm && this._size.reverse();
    }, t.prototype._positionGroup = function() {
      var e = this.group, i = this._location, n = this._orient, a = this.dataZoomModel.getFirstTargetAxisModel(), o = a && a.get("inverse"), s = this._displayables.sliderGroup, l = (this._dataShadowInfo || {}).otherAxisInverse;
      s.attr(n === fa && !o ? {
        scaleY: l ? 1 : -1,
        scaleX: 1
      } : n === fa && o ? {
        scaleY: l ? 1 : -1,
        scaleX: -1
      } : n === Wm && !o ? {
        scaleY: l ? -1 : 1,
        scaleX: 1,
        rotation: Math.PI / 2
      } : {
        scaleY: l ? -1 : 1,
        scaleX: -1,
        rotation: Math.PI / 2
      });
      var u = e.getBoundingRect([s]);
      e.x = i.x - u.x, e.y = i.y - u.y, e.markRedraw();
    }, t.prototype._getViewExtent = function() {
      return [0, this._size[0]];
    }, t.prototype._renderBackground = function() {
      var e = this.dataZoomModel, i = this._size, n = this._displayables.sliderGroup, a = e.get("brushSelect");
      n.add(new ha({
        silent: !0,
        shape: {
          x: 0,
          y: 0,
          width: i[0],
          height: i[1]
        },
        style: {
          fill: e.get("backgroundColor")
        },
        z2: -40
      }));
      var o = new ha({
        shape: {
          x: 0,
          y: 0,
          width: i[0],
          height: i[1]
        },
        style: {
          fill: "transparent"
        },
        z2: 0,
        onclick: W(this._onClickPanel, this)
      }), s = this.api.getZr();
      a ? (o.on("mousedown", this._onBrushStart, this), o.cursor = "crosshair", s.on("mousemove", this._onBrush), s.on("mouseup", this._onBrushEnd)) : (s.off("mousemove", this._onBrush), s.off("mouseup", this._onBrushEnd)), n.add(o);
    }, t.prototype._renderDataShadow = function() {
      var e = this._dataShadowInfo = this._prepareDataShadowInfo();
      if (this._displayables.dataShadowSegs = [], !e)
        return;
      var i = this._size, n = this._shadowSize || [], a = e.series, o = a.getRawData(), s = a.getShadowDim && a.getShadowDim(), l = s && o.getDimensionInfo(s) ? a.getShadowDim() : e.otherDim;
      if (l == null)
        return;
      var u = this._shadowPolygonPts, h = this._shadowPolylinePts;
      if (o !== this._shadowData || l !== this._shadowDim || i[0] !== n[0] || i[1] !== n[1]) {
        var f = o.getDataExtent(l), v = (f[1] - f[0]) * 0.3;
        f = [f[0] - v, f[1] + v];
        var c = [0, i[1]], d = [0, i[0]], p = [[i[0], 0], [0, 0]], g = [], m = d[1] / (o.count() - 1), y = 0, _ = Math.round(o.count() / i[0]), b;
        o.each([l], function(A, L) {
          if (_ > 0 && L % _) {
            y += m;
            return;
          }
          var M = A == null || isNaN(A) || A === "", C = M ? 0 : St(A, f, c, !0);
          M && !b && L ? (p.push([p[p.length - 1][0], 0]), g.push([g[g.length - 1][0], 0])) : !M && b && (p.push([y, 0]), g.push([y, 0])), p.push([y, C]), g.push([y, C]), y += m, b = M;
        }), u = this._shadowPolygonPts = p, h = this._shadowPolylinePts = g;
      }
      this._shadowData = o, this._shadowDim = l, this._shadowSize = [i[0], i[1]];
      var x = this.dataZoomModel;
      function S(A) {
        var L = x.getModel(A ? "selectedDataBackground" : "dataBackground"), M = new bt(), C = new so({
          shape: {
            points: u
          },
          segmentIgnoreThreshold: 1,
          style: L.getModel("areaStyle").getAreaStyle(),
          silent: !0,
          z2: -20
        }), I = new lo({
          shape: {
            points: h
          },
          segmentIgnoreThreshold: 1,
          style: L.getModel("lineStyle").getLineStyle(),
          silent: !0,
          z2: -19
        });
        return M.add(C), M.add(I), M;
      }
      for (var w = 0; w < 3; w++) {
        var T = S(w === 1);
        this._displayables.sliderGroup.add(T), this._displayables.dataShadowSegs.push(T);
      }
    }, t.prototype._prepareDataShadowInfo = function() {
      var e = this.dataZoomModel, i = e.get("showDataShadow");
      if (i !== !1) {
        var n, a = this.ecModel;
        return e.eachTargetAxis(function(o, s) {
          var l = e.getAxisProxy(o, s).getTargetSeriesModels();
          D(l, function(u) {
            if (!n && !(i !== !0 && ot(YR, u.get("type")) < 0)) {
              var h = a.getComponent(Nr(o), s).axis, f = qR(o), v, c = u.coordinateSystem;
              f != null && c.getOtherAxis && (v = c.getOtherAxis(h).inverse), f = u.getData().mapDimension(f), n = {
                thisAxis: h,
                series: u,
                thisDim: o,
                otherDim: f,
                otherAxisInverse: v
              };
            }
          }, this);
        }, this), n;
      }
    }, t.prototype._renderHandle = function() {
      var e = this.group, i = this._displayables, n = i.handles = [null, null], a = i.handleLabels = [null, null], o = this._displayables.sliderGroup, s = this._size, l = this.dataZoomModel, u = this.api, h = l.get("borderRadius") || 0, f = l.get("brushSelect"), v = i.filler = new ha({
        silent: f,
        style: {
          fill: l.get("fillerColor")
        },
        textConfig: {
          position: "inside"
        }
      });
      o.add(v), o.add(new ha({
        silent: !0,
        subPixelOptimize: !0,
        shape: {
          x: 0,
          y: 0,
          width: s[0],
          height: s[1],
          r: h
        },
        style: {
          // deprecated option
          stroke: l.get("dataBackgroundColor") || l.get("borderColor"),
          lineWidth: GR,
          fill: "rgba(0,0,0,0)"
        }
      })), D([0, 1], function(_) {
        var b = l.get("handleIcon");
        !Zs[b] && b.indexOf("path://") < 0 && b.indexOf("image://") < 0 && (b = "path://" + b);
        var x = Te(b, -1, 0, 2, 2, null, !0);
        x.attr({
          cursor: Um(this._orient),
          draggable: !0,
          drift: W(this._onDragMove, this, _),
          ondragend: W(this._onDragEnd, this),
          onmouseover: W(this._showDataInfo, this, !0),
          onmouseout: W(this._showDataInfo, this, !1),
          z2: 5
        });
        var S = x.getBoundingRect(), w = l.get("handleSize");
        this._handleHeight = xt(w, this._size[1]), this._handleWidth = S.width / S.height * this._handleHeight, x.setStyle(l.getModel("handleStyle").getItemStyle()), x.style.strokeNoScale = !0, x.rectHover = !0, x.ensureState("emphasis").style = l.getModel(["emphasis", "handleStyle"]).getItemStyle(), Fs(x);
        var T = l.get("handleColor");
        T != null && (x.style.fill = T), o.add(n[_] = x);
        var A = l.getModel("textStyle"), L = l.get("handleLabel") || {}, M = L.show || !1;
        e.add(a[_] = new At({
          silent: !0,
          invisible: !M,
          style: Be(A, {
            x: 0,
            y: 0,
            text: "",
            verticalAlign: "middle",
            align: "center",
            fill: A.getTextColor(),
            font: A.getFont()
          }),
          z2: 10
        }));
      }, this);
      var c = v;
      if (f) {
        var d = xt(l.get("moveHandleSize"), s[1]), p = i.moveHandle = new _t({
          style: l.getModel("moveHandleStyle").getItemStyle(),
          silent: !0,
          shape: {
            r: [0, 0, 2, 2],
            y: s[1] - 0.5,
            height: d
          }
        }), g = d * 0.8, m = i.moveHandleIcon = Te(l.get("moveHandleIcon"), -g / 2, -g / 2, g, g, "#fff", !0);
        m.silent = !0, m.y = s[1] + d / 2 - 0.5, p.ensureState("emphasis").style = l.getModel(["emphasis", "moveHandleStyle"]).getItemStyle();
        var y = Math.min(s[1] / 2, Math.max(d, 10));
        c = i.moveZone = new _t({
          invisible: !0,
          shape: {
            y: s[1] - y,
            height: d + y
          }
        }), c.on("mouseover", function() {
          u.enterEmphasis(p);
        }).on("mouseout", function() {
          u.leaveEmphasis(p);
        }), o.add(p), o.add(m), o.add(c);
      }
      c.attr({
        draggable: !0,
        cursor: Um(this._orient),
        drift: W(this._onDragMove, this, "all"),
        ondragstart: W(this._showDataInfo, this, !0),
        ondragend: W(this._onDragEnd, this),
        onmouseover: W(this._showDataInfo, this, !0),
        onmouseout: W(this._showDataInfo, this, !1)
      });
    }, t.prototype._resetInterval = function() {
      var e = this._range = this.dataZoomModel.getPercentRange(), i = this._getViewExtent();
      this._handleEnds = [St(e[0], [0, 100], i, !0), St(e[1], [0, 100], i, !0)];
    }, t.prototype._updateInterval = function(e, i) {
      var n = this.dataZoomModel, a = this._handleEnds, o = this._getViewExtent(), s = n.findRepresentativeAxisProxy().getMinMaxSpan(), l = [0, 100];
      vo(i, a, o, n.get("zoomLock") ? "all" : e, s.minSpan != null ? St(s.minSpan, l, o, !0) : null, s.maxSpan != null ? St(s.maxSpan, l, o, !0) : null);
      var u = this._range, h = this._range = mi([St(a[0], o, l, !0), St(a[1], o, l, !0)]);
      return !u || u[0] !== h[0] || u[1] !== h[1];
    }, t.prototype._updateView = function(e) {
      var i = this._displayables, n = this._handleEnds, a = mi(n.slice()), o = this._size;
      D([0, 1], function(c) {
        var d = i.handles[c], p = this._handleHeight;
        d.attr({
          scaleX: p / 2,
          scaleY: p / 2,
          // This is a trick, by adding an extra tiny offset to let the default handle's end point align to the drag window.
          // NOTE: It may affect some custom shapes a bit. But we prefer to have better result by default.
          x: n[c] + (c ? -1 : 1),
          y: o[1] / 2 - p / 2
        });
      }, this), i.filler.setShape({
        x: a[0],
        y: 0,
        width: a[1] - a[0],
        height: o[1]
      });
      var s = {
        x: a[0],
        width: a[1] - a[0]
      };
      i.moveHandle && (i.moveHandle.setShape(s), i.moveZone.setShape(s), i.moveZone.getBoundingRect(), i.moveHandleIcon && i.moveHandleIcon.attr("x", s.x + s.width / 2));
      for (var l = i.dataShadowSegs, u = [0, a[0], a[1], o[0]], h = 0; h < l.length; h++) {
        var f = l[h], v = f.getClipPath();
        v || (v = new _t(), f.setClipPath(v)), v.setShape({
          x: u[h],
          y: 0,
          width: u[h + 1] - u[h],
          height: o[1]
        });
      }
      this._updateDataInfo(e);
    }, t.prototype._updateDataInfo = function(e) {
      var i = this.dataZoomModel, n = this._displayables, a = n.handleLabels, o = this._orient, s = ["", ""];
      if (i.get("showDetail")) {
        var l = i.findRepresentativeAxisProxy();
        if (l) {
          var u = l.getAxisModel().axis, h = this._range, f = e ? l.calculateDataWindow({
            start: h[0],
            end: h[1]
          }).valueWindow : l.getDataValueWindow();
          s = [this._formatLabel(f[0], u), this._formatLabel(f[1], u)];
        }
      }
      var v = mi(this._handleEnds.slice());
      c.call(this, 0), c.call(this, 1);
      function c(d) {
        var p = Da(n.handles[d].parent, this.group), g = Ec(d === 0 ? "right" : "left", p), m = this._handleWidth / 2 + UR, y = Fr([v[d] + (d === 0 ? -m : m), this._size[1] / 2], p);
        a[d].setStyle({
          x: y[0],
          y: y[1],
          verticalAlign: o === fa ? "middle" : g,
          align: o === fa ? g : "center",
          text: s[d]
        });
      }
    }, t.prototype._formatLabel = function(e, i) {
      var n = this.dataZoomModel, a = n.get("labelFormatter"), o = n.get("labelPrecision");
      (o == null || o === "auto") && (o = i.getPixelPrecision());
      var s = e == null || isNaN(e) ? "" : i.type === "category" || i.type === "time" ? i.scale.getLabel({
        value: Math.round(e)
      }) : e.toFixed(Math.min(o, 20));
      return X(a) ? a(e, s) : H(a) ? a.replace("{value}", s) : s;
    }, t.prototype._showDataInfo = function(e) {
      var i = this.dataZoomModel.get("handleLabel") || {}, n = i.show || !1, a = this.dataZoomModel.getModel(["emphasis", "handleLabel"]), o = a.get("show") || !1, s = e || this._dragging ? o : n, l = this._displayables, u = l.handleLabels;
      u[0].attr("invisible", !s), u[1].attr("invisible", !s), l.moveHandle && this.api[s ? "enterEmphasis" : "leaveEmphasis"](l.moveHandle, 1);
    }, t.prototype._onDragMove = function(e, i, n, a) {
      this._dragging = !0, dr(a.event);
      var o = this._displayables.sliderGroup.getLocalTransform(), s = Fr([i, n], o, !0), l = this._updateInterval(e, s[0]), u = this.dataZoomModel.get("realtime");
      this._updateView(!u), l && u && this._dispatchZoomAction(!0);
    }, t.prototype._onDragEnd = function() {
      this._dragging = !1, this._showDataInfo(!1);
      var e = this.dataZoomModel.get("realtime");
      !e && this._dispatchZoomAction(!1);
    }, t.prototype._onClickPanel = function(e) {
      var i = this._size, n = this._displayables.sliderGroup.transformCoordToLocal(e.offsetX, e.offsetY);
      if (!(n[0] < 0 || n[0] > i[0] || n[1] < 0 || n[1] > i[1])) {
        var a = this._handleEnds, o = (a[0] + a[1]) / 2, s = this._updateInterval("all", n[0] - o);
        this._updateView(), s && this._dispatchZoomAction(!1);
      }
    }, t.prototype._onBrushStart = function(e) {
      var i = e.offsetX, n = e.offsetY;
      this._brushStart = new tt(i, n), this._brushing = !0, this._brushStartTime = +/* @__PURE__ */ new Date();
    }, t.prototype._onBrushEnd = function(e) {
      if (this._brushing) {
        var i = this._displayables.brushRect;
        if (this._brushing = !1, !!i) {
          i.attr("ignore", !0);
          var n = i.shape, a = +/* @__PURE__ */ new Date();
          if (!(a - this._brushStartTime < 200 && Math.abs(n.width) < 5)) {
            var o = this._getViewExtent(), s = [0, 100];
            this._range = mi([St(n.x, o, s, !0), St(n.x + n.width, o, s, !0)]), this._handleEnds = [n.x, n.x + n.width], this._updateView(), this._dispatchZoomAction(!1);
          }
        }
      }
    }, t.prototype._onBrush = function(e) {
      this._brushing && (dr(e.event), this._updateBrushRect(e.offsetX, e.offsetY));
    }, t.prototype._updateBrushRect = function(e, i) {
      var n = this._displayables, a = this.dataZoomModel, o = n.brushRect;
      o || (o = n.brushRect = new ha({
        silent: !0,
        style: a.getModel("brushStyle").getItemStyle()
      }), n.sliderGroup.add(o)), o.attr("ignore", !1);
      var s = this._brushStart, l = this._displayables.sliderGroup, u = l.transformCoordToLocal(e, i), h = l.transformCoordToLocal(s.x, s.y), f = this._size;
      u[0] = Math.max(Math.min(f[0], u[0]), 0), o.setShape({
        x: h[0],
        y: 0,
        width: u[0] - h[0],
        height: f[1]
      });
    }, t.prototype._dispatchZoomAction = function(e) {
      var i = this._range;
      this.api.dispatchAction({
        type: "dataZoom",
        from: this.uid,
        dataZoomId: this.dataZoomModel.id,
        animation: e ? XR : null,
        start: i[0],
        end: i[1]
      });
    }, t.prototype._findCoordRect = function() {
      var e, i = hb(this.dataZoomModel).infoList;
      if (!e && i.length) {
        var n = i[0].model.coordinateSystem;
        e = n.getRect && n.getRect();
      }
      if (!e) {
        var a = this.api.getWidth(), o = this.api.getHeight();
        e = {
          x: a * 0.2,
          y: o * 0.2,
          width: a * 0.6,
          height: o * 0.6
        };
      }
      return e;
    }, t.type = "dataZoom.slider", t;
  }(fb)
);
function qR(r) {
  var t = {
    x: "y",
    y: "x",
    radius: "angle",
    angle: "radius"
  };
  return t[r];
}
function Um(r) {
  return r === "vertical" ? "ns-resize" : "ew-resize";
}
function KR(r) {
  r.registerComponentModel($R), r.registerComponentView(ZR), cb(r);
}
function QR(r) {
  Ce(HR), Ce(KR);
}
var Tb = {
  /**
   * @public
   */
  get: function(r, t, e) {
    var i = Z((jR[r] || {})[t]);
    return e && z(i) ? i[i.length - 1] : i;
  }
}, jR = {
  color: {
    active: ["#006edd", "#e0ffff"],
    inactive: ["rgba(0,0,0,0)"]
  },
  colorHue: {
    active: [0, 360],
    inactive: [0, 0]
  },
  colorSaturation: {
    active: [0.3, 1],
    inactive: [0, 0]
  },
  colorLightness: {
    active: [0.9, 0.5],
    inactive: [0, 0]
  },
  colorAlpha: {
    active: [0.3, 1],
    inactive: [0, 0]
  },
  opacity: {
    active: [0.3, 1],
    inactive: [0, 0]
  },
  symbol: {
    active: ["circle", "roundRect", "diamond"],
    inactive: ["none"]
  },
  symbolSize: {
    active: [10, 50],
    inactive: [0, 0]
  }
}, Ym = Gt.mapVisual, JR = Gt.eachVisual, tk = z, Xm = D, ek = mi, rk = St, rl = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.stateList = ["inRange", "outOfRange"], e.replacableOptionKeys = ["inRange", "outOfRange", "target", "controller", "color"], e.layoutMode = {
        type: "box",
        ignoreSize: !0
      }, e.dataBound = [-1 / 0, 1 / 0], e.targetVisuals = {}, e.controllerVisuals = {}, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n);
    }, t.prototype.optionUpdated = function(e, i) {
      var n = this.option;
      !i && sR(n, e, this.replacableOptionKeys), this.textStyleModel = this.getModel("textStyle"), this.resetItemSize(), this.completeVisualOption();
    }, t.prototype.resetVisual = function(e) {
      var i = this.stateList;
      e = W(e, this), this.controllerVisuals = Om(this.option.controller, i, e), this.targetVisuals = Om(this.option.target, i, e);
    }, t.prototype.getItemSymbol = function() {
      return null;
    }, t.prototype.getTargetSeriesIndices = function() {
      var e = this.option.seriesIndex, i = [];
      return e == null || e === "all" ? this.ecModel.eachSeries(function(n, a) {
        i.push(a);
      }) : i = Ot(e), i;
    }, t.prototype.eachTargetSeries = function(e, i) {
      D(this.getTargetSeriesIndices(), function(n) {
        var a = this.ecModel.getSeriesByIndex(n);
        a && e.call(i, a);
      }, this);
    }, t.prototype.isTargetSeries = function(e) {
      var i = !1;
      return this.eachTargetSeries(function(n) {
        n === e && (i = !0);
      }), i;
    }, t.prototype.formatValueText = function(e, i, n) {
      var a = this.option, o = a.precision, s = this.dataBound, l = a.formatter, u;
      n = n || ["<", ">"], z(e) && (e = e.slice(), u = !0);
      var h = i ? e : u ? [f(e[0]), f(e[1])] : f(e);
      if (H(l))
        return l.replace("{value}", u ? h[0] : h).replace("{value2}", u ? h[1] : h);
      if (X(l))
        return u ? l(e[0], e[1]) : l(e);
      if (u)
        return e[0] === s[0] ? n[0] + " " + h[1] : e[1] === s[1] ? n[1] + " " + h[0] : h[0] + " - " + h[1];
      return h;
      function f(v) {
        return v === s[0] ? "min" : v === s[1] ? "max" : (+v).toFixed(Math.min(o, 20));
      }
    }, t.prototype.resetExtent = function() {
      var e = this.option, i = ek([e.min, e.max]);
      this._dataExtent = i;
    }, t.prototype.getDataDimensionIndex = function(e) {
      var i = this.option.dimension;
      if (i != null)
        return e.getDimensionIndex(i);
      for (var n = e.dimensions, a = n.length - 1; a >= 0; a--) {
        var o = n[a], s = e.getDimensionInfo(o);
        if (!s.isCalculationCoord)
          return s.storeDimIndex;
      }
    }, t.prototype.getExtent = function() {
      return this._dataExtent.slice();
    }, t.prototype.completeVisualOption = function() {
      var e = this.ecModel, i = this.option, n = {
        inRange: i.inRange,
        outOfRange: i.outOfRange
      }, a = i.target || (i.target = {}), o = i.controller || (i.controller = {});
      it(a, n), it(o, n);
      var s = this.isCategory();
      l.call(this, a), l.call(this, o), u.call(this, a, "inRange", "outOfRange"), h.call(this, o);
      function l(f) {
        tk(i.color) && !f.inRange && (f.inRange = {
          color: i.color.slice().reverse()
        }), f.inRange = f.inRange || {
          color: e.get("gradientColor")
        };
      }
      function u(f, v, c) {
        var d = f[v], p = f[c];
        d && !p && (p = f[c] = {}, Xm(d, function(g, m) {
          if (Gt.isValidType(m)) {
            var y = Tb.get(m, "inactive", s);
            y != null && (p[m] = y, m === "color" && !p.hasOwnProperty("opacity") && !p.hasOwnProperty("colorAlpha") && (p.opacity = [0, 0]));
          }
        }));
      }
      function h(f) {
        var v = (f.inRange || {}).symbol || (f.outOfRange || {}).symbol, c = (f.inRange || {}).symbolSize || (f.outOfRange || {}).symbolSize, d = this.get("inactiveColor"), p = this.getItemSymbol(), g = p || "roundRect";
        Xm(this.stateList, function(m) {
          var y = this.itemSize, _ = f[m];
          _ || (_ = f[m] = {
            color: s ? d : [d]
          }), _.symbol == null && (_.symbol = v && Z(v) || (s ? g : [g])), _.symbolSize == null && (_.symbolSize = c && Z(c) || (s ? y[0] : [y[0], y[0]])), _.symbol = Ym(_.symbol, function(S) {
            return S === "none" ? g : S;
          });
          var b = _.symbolSize;
          if (b != null) {
            var x = -1 / 0;
            JR(b, function(S) {
              S > x && (x = S);
            }), _.symbolSize = Ym(b, function(S) {
              return rk(S, [0, x], [0, y[0]], !0);
            });
          }
        }, this);
      }
    }, t.prototype.resetItemSize = function() {
      this.itemSize = [parseFloat(this.get("itemWidth")), parseFloat(this.get("itemHeight"))];
    }, t.prototype.isCategory = function() {
      return !!this.option.categories;
    }, t.prototype.setSelected = function(e) {
    }, t.prototype.getSelected = function() {
      return null;
    }, t.prototype.getValueState = function(e) {
      return null;
    }, t.prototype.getVisualMeta = function(e) {
      return null;
    }, t.type = "visualMap", t.dependencies = ["series"], t.defaultOption = {
      show: !0,
      // zlevel: 0,
      z: 4,
      seriesIndex: "all",
      min: 0,
      max: 200,
      left: 0,
      right: null,
      top: null,
      bottom: 0,
      itemWidth: null,
      itemHeight: null,
      inverse: !1,
      orient: "vertical",
      backgroundColor: "rgba(0,0,0,0)",
      borderColor: "#ccc",
      contentColor: "#5793f3",
      inactiveColor: "#aaa",
      borderWidth: 0,
      padding: 5,
      // 接受数组分别设定上右下左边距，同css
      textGap: 10,
      precision: 0,
      textStyle: {
        color: "#333"
        // 值域文字颜色
      }
    }, t;
  }(ht)
), Zm = [20, 140], ik = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.optionUpdated = function(e, i) {
      r.prototype.optionUpdated.apply(this, arguments), this.resetExtent(), this.resetVisual(function(n) {
        n.mappingMethod = "linear", n.dataExtent = this.getExtent();
      }), this._resetRange();
    }, t.prototype.resetItemSize = function() {
      r.prototype.resetItemSize.apply(this, arguments);
      var e = this.itemSize;
      (e[0] == null || isNaN(e[0])) && (e[0] = Zm[0]), (e[1] == null || isNaN(e[1])) && (e[1] = Zm[1]);
    }, t.prototype._resetRange = function() {
      var e = this.getExtent(), i = this.option.range;
      !i || i.auto ? (e.auto = 1, this.option.range = e) : z(i) && (i[0] > i[1] && i.reverse(), i[0] = Math.max(i[0], e[0]), i[1] = Math.min(i[1], e[1]));
    }, t.prototype.completeVisualOption = function() {
      r.prototype.completeVisualOption.apply(this, arguments), D(this.stateList, function(e) {
        var i = this.option.controller[e].symbolSize;
        i && i[0] !== i[1] && (i[0] = i[1] / 3);
      }, this);
    }, t.prototype.setSelected = function(e) {
      this.option.range = e.slice(), this._resetRange();
    }, t.prototype.getSelected = function() {
      var e = this.getExtent(), i = mi((this.get("range") || []).slice());
      return i[0] > e[1] && (i[0] = e[1]), i[1] > e[1] && (i[1] = e[1]), i[0] < e[0] && (i[0] = e[0]), i[1] < e[0] && (i[1] = e[0]), i;
    }, t.prototype.getValueState = function(e) {
      var i = this.option.range, n = this.getExtent();
      return (i[0] <= n[0] || i[0] <= e) && (i[1] >= n[1] || e <= i[1]) ? "inRange" : "outOfRange";
    }, t.prototype.findTargetDataIndices = function(e) {
      var i = [];
      return this.eachTargetSeries(function(n) {
        var a = [], o = n.getData();
        o.each(this.getDataDimensionIndex(o), function(s, l) {
          e[0] <= s && s <= e[1] && a.push(l);
        }, this), i.push({
          seriesId: n.id,
          dataIndex: a
        });
      }, this), i;
    }, t.prototype.getVisualMeta = function(e) {
      var i = qm(this, "outOfRange", this.getExtent()), n = qm(this, "inRange", this.option.range.slice()), a = [];
      function o(c, d) {
        a.push({
          value: c,
          color: e(c, d)
        });
      }
      for (var s = 0, l = 0, u = n.length, h = i.length; l < h && (!n.length || i[l] <= n[0]); l++)
        i[l] < n[s] && o(i[l], "outOfRange");
      for (var f = 1; s < u; s++, f = 0)
        f && a.length && o(n[s], "outOfRange"), o(n[s], "inRange");
      for (var f = 1; l < h; l++)
        (!n.length || n[n.length - 1] < i[l]) && (f && (a.length && o(a[a.length - 1].value, "outOfRange"), f = 0), o(i[l], "outOfRange"));
      var v = a.length;
      return {
        stops: a,
        outerColors: [v ? a[0].color : "transparent", v ? a[v - 1].color : "transparent"]
      };
    }, t.type = "visualMap.continuous", t.defaultOption = Nn(rl.defaultOption, {
      align: "auto",
      calculable: !1,
      hoverLink: !0,
      realtime: !0,
      handleIcon: "path://M-11.39,9.77h0a3.5,3.5,0,0,1-3.5,3.5h-22a3.5,3.5,0,0,1-3.5-3.5h0a3.5,3.5,0,0,1,3.5-3.5h22A3.5,3.5,0,0,1-11.39,9.77Z",
      handleSize: "120%",
      handleStyle: {
        borderColor: "#fff",
        borderWidth: 1
      },
      indicatorIcon: "circle",
      indicatorSize: "50%",
      indicatorStyle: {
        borderColor: "#fff",
        borderWidth: 2,
        shadowBlur: 2,
        shadowOffsetX: 1,
        shadowOffsetY: 1,
        shadowColor: "rgba(0,0,0,0.2)"
      }
      // emphasis: {
      //     handleStyle: {
      //         shadowBlur: 3,
      //         shadowOffsetX: 1,
      //         shadowOffsetY: 1,
      //         shadowColor: 'rgba(0,0,0,0.2)'
      //     }
      // }
    }), t;
  }(rl)
);
function qm(r, t, e) {
  if (e[0] === e[1])
    return e.slice();
  for (var i = 200, n = (e[1] - e[0]) / i, a = e[0], o = [], s = 0; s <= i && a < e[1]; s++)
    o.push(a), a += n;
  return o.push(e[1]), o;
}
var Cb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.autoPositionValues = {
        left: 1,
        right: 1,
        top: 1,
        bottom: 1
      }, e;
    }
    return t.prototype.init = function(e, i) {
      this.ecModel = e, this.api = i;
    }, t.prototype.render = function(e, i, n, a) {
      if (this.visualMapModel = e, e.get("show") === !1) {
        this.group.removeAll();
        return;
      }
      this.doRender(e, i, n, a);
    }, t.prototype.renderBackground = function(e) {
      var i = this.visualMapModel, n = fo(i.get("padding") || 0), a = e.getBoundingRect();
      e.add(new _t({
        z2: -1,
        silent: !0,
        shape: {
          x: a.x - n[3],
          y: a.y - n[0],
          width: a.width + n[3] + n[1],
          height: a.height + n[0] + n[2]
        },
        style: {
          fill: i.get("backgroundColor"),
          stroke: i.get("borderColor"),
          lineWidth: i.get("borderWidth")
        }
      }));
    }, t.prototype.getControllerVisual = function(e, i, n) {
      n = n || {};
      var a = n.forceState, o = this.visualMapModel, s = {};
      if (i === "color") {
        var l = o.get("contentColor");
        s.color = l;
      }
      function u(c) {
        return s[c];
      }
      function h(c, d) {
        s[c] = d;
      }
      var f = o.controllerVisuals[a || o.getValueState(e)], v = Gt.prepareVisualTypes(f);
      return D(v, function(c) {
        var d = f[c];
        n.convertOpacityToAlpha && c === "opacity" && (c = "colorAlpha", d = f.__alphaForOpacity), Gt.dependsOn(c, i) && d && d.applyVisual(e, u, h);
      }), s[i];
    }, t.prototype.positionGroup = function(e) {
      var i = this.visualMapModel, n = this.api;
      mC(e, i.getBoxLayoutParams(), {
        width: n.getWidth(),
        height: n.getHeight()
      });
    }, t.prototype.doRender = function(e, i, n, a) {
    }, t.type = "visualMap", t;
  }(he)
), Km = [["left", "right", "width"], ["top", "bottom", "height"]];
function Ab(r, t, e) {
  var i = r.option, n = i.align;
  if (n != null && n !== "auto")
    return n;
  for (var a = {
    width: t.getWidth(),
    height: t.getHeight()
  }, o = i.orient === "horizontal" ? 1 : 0, s = Km[o], l = [0, null, 10], u = {}, h = 0; h < 3; h++)
    u[Km[1 - o][h]] = l[h], u[s[h]] = h === 2 ? e[0] : i[s[h]];
  var f = [["x", "width", 3], ["y", "height", 0]][o], v = Ei(u, a, i.padding);
  return s[(v.margin[f[2]] || 0) + v[f[0]] + v[f[1]] * 0.5 < a[f[1]] * 0.5 ? 0 : 1];
}
function Ms(r, t) {
  return D(r || [], function(e) {
    e.dataIndex != null && (e.dataIndexInside = e.dataIndex, e.dataIndex = null), e.highlightKey = "visualMap" + (t ? t.componentIndex : "");
  }), r;
}
var Ze = St, nk = D, Qm = Math.min, Ph = Math.max, ak = 12, ok = 6, sk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._shapes = {}, e._dataInterval = [], e._handleEnds = [], e._hoverLinkDataIndices = [], e;
    }
    return t.prototype.init = function(e, i) {
      r.prototype.init.call(this, e, i), this._hoverLinkFromSeriesMouseOver = W(this._hoverLinkFromSeriesMouseOver, this), this._hideIndicator = W(this._hideIndicator, this);
    }, t.prototype.doRender = function(e, i, n, a) {
      (!a || a.type !== "selectDataRange" || a.from !== this.uid) && this._buildView();
    }, t.prototype._buildView = function() {
      this.group.removeAll();
      var e = this.visualMapModel, i = this.group;
      this._orient = e.get("orient"), this._useHandle = e.get("calculable"), this._resetInterval(), this._renderBar(i);
      var n = e.get("text");
      this._renderEndsText(i, n, 0), this._renderEndsText(i, n, 1), this._updateView(!0), this.renderBackground(i), this._updateView(), this._enableHoverLinkToSeries(), this._enableHoverLinkFromSeries(), this.positionGroup(i);
    }, t.prototype._renderEndsText = function(e, i, n) {
      if (i) {
        var a = i[1 - n];
        a = a != null ? a + "" : "";
        var o = this.visualMapModel, s = o.get("textGap"), l = o.itemSize, u = this._shapes.mainGroup, h = this._applyTransform([l[0] / 2, n === 0 ? -s : l[1] + s], u), f = this._applyTransform(n === 0 ? "bottom" : "top", u), v = this._orient, c = this.visualMapModel.textStyleModel;
        this.group.add(new At({
          style: Be(c, {
            x: h[0],
            y: h[1],
            verticalAlign: v === "horizontal" ? "middle" : f,
            align: v === "horizontal" ? f : "center",
            text: a
          })
        }));
      }
    }, t.prototype._renderBar = function(e) {
      var i = this.visualMapModel, n = this._shapes, a = i.itemSize, o = this._orient, s = this._useHandle, l = Ab(i, this.api, a), u = n.mainGroup = this._createBarGroup(l), h = new bt();
      u.add(h), h.add(n.outOfRange = jm()), h.add(n.inRange = jm(null, s ? ty(this._orient) : null, W(this._dragHandle, this, "all", !1), W(this._dragHandle, this, "all", !0))), h.setClipPath(new _t({
        shape: {
          x: 0,
          y: 0,
          width: a[0],
          height: a[1],
          r: 3
        }
      }));
      var f = i.textStyleModel.getTextRect("国"), v = Ph(f.width, f.height);
      s && (n.handleThumbs = [], n.handleLabels = [], n.handleLabelPoints = [], this._createHandle(i, u, 0, a, v, o), this._createHandle(i, u, 1, a, v, o)), this._createIndicator(i, u, a, v, o), e.add(u);
    }, t.prototype._createHandle = function(e, i, n, a, o, s) {
      var l = W(this._dragHandle, this, n, !1), u = W(this._dragHandle, this, n, !0), h = tr(e.get("handleSize"), a[0]), f = Te(e.get("handleIcon"), -h / 2, -h / 2, h, h, null, !0), v = ty(this._orient);
      f.attr({
        cursor: v,
        draggable: !0,
        drift: l,
        ondragend: u,
        onmousemove: function(m) {
          dr(m.event);
        }
      }), f.x = a[0] / 2, f.useStyle(e.getModel("handleStyle").getItemStyle()), f.setStyle({
        strokeNoScale: !0,
        strokeFirst: !0
      }), f.style.lineWidth *= 2, f.ensureState("emphasis").style = e.getModel(["emphasis", "handleStyle"]).getItemStyle(), Dc(f, !0), i.add(f);
      var c = this.visualMapModel.textStyleModel, d = new At({
        cursor: v,
        draggable: !0,
        drift: l,
        onmousemove: function(m) {
          dr(m.event);
        },
        ondragend: u,
        style: Be(c, {
          x: 0,
          y: 0,
          text: ""
        })
      });
      d.ensureState("blur").style = {
        opacity: 0.1
      }, d.stateTransition = {
        duration: 200
      }, this.group.add(d);
      var p = [h, 0], g = this._shapes;
      g.handleThumbs[n] = f, g.handleLabelPoints[n] = p, g.handleLabels[n] = d;
    }, t.prototype._createIndicator = function(e, i, n, a, o) {
      var s = tr(e.get("indicatorSize"), n[0]), l = Te(e.get("indicatorIcon"), -s / 2, -s / 2, s, s, null, !0);
      l.attr({
        cursor: "move",
        invisible: !0,
        silent: !0,
        x: n[0] / 2
      });
      var u = e.getModel("indicatorStyle").getItemStyle();
      if (l instanceof mr) {
        var h = l.style;
        l.useStyle(B({
          // TODO other properties like x, y ?
          image: h.image,
          x: h.x,
          y: h.y,
          width: h.width,
          height: h.height
        }, u));
      } else
        l.useStyle(u);
      i.add(l);
      var f = this.visualMapModel.textStyleModel, v = new At({
        silent: !0,
        invisible: !0,
        style: Be(f, {
          x: 0,
          y: 0,
          text: ""
        })
      });
      this.group.add(v);
      var c = [(o === "horizontal" ? a / 2 : ok) + n[0] / 2, 0], d = this._shapes;
      d.indicator = l, d.indicatorLabel = v, d.indicatorLabelPoint = c, this._firstShowIndicator = !0;
    }, t.prototype._dragHandle = function(e, i, n, a) {
      if (this._useHandle) {
        if (this._dragging = !i, !i) {
          var o = this._applyTransform([n, a], this._shapes.mainGroup, !0);
          this._updateInterval(e, o[1]), this._hideIndicator(), this._updateView();
        }
        i === !this.visualMapModel.get("realtime") && this.api.dispatchAction({
          type: "selectDataRange",
          from: this.uid,
          visualMapId: this.visualMapModel.id,
          selected: this._dataInterval.slice()
        }), i ? !this._hovering && this._clearHoverLinkToSeries() : Jm(this.visualMapModel) && this._doHoverLinkToSeries(this._handleEnds[e], !1);
      }
    }, t.prototype._resetInterval = function() {
      var e = this.visualMapModel, i = this._dataInterval = e.getSelected(), n = e.getExtent(), a = [0, e.itemSize[1]];
      this._handleEnds = [Ze(i[0], n, a, !0), Ze(i[1], n, a, !0)];
    }, t.prototype._updateInterval = function(e, i) {
      i = i || 0;
      var n = this.visualMapModel, a = this._handleEnds, o = [0, n.itemSize[1]];
      vo(
        i,
        a,
        o,
        e,
        // cross is forbidden
        0
      );
      var s = n.getExtent();
      this._dataInterval = [Ze(a[0], o, s, !0), Ze(a[1], o, s, !0)];
    }, t.prototype._updateView = function(e) {
      var i = this.visualMapModel, n = i.getExtent(), a = this._shapes, o = [0, i.itemSize[1]], s = e ? o : this._handleEnds, l = this._createBarVisual(this._dataInterval, n, s, "inRange"), u = this._createBarVisual(n, n, o, "outOfRange");
      a.inRange.setStyle({
        fill: l.barColor
        // opacity: visualInRange.opacity
      }).setShape("points", l.barPoints), a.outOfRange.setStyle({
        fill: u.barColor
        // opacity: visualOutOfRange.opacity
      }).setShape("points", u.barPoints), this._updateHandle(s, l);
    }, t.prototype._createBarVisual = function(e, i, n, a) {
      var o = {
        forceState: a,
        convertOpacityToAlpha: !0
      }, s = this._makeColorGradient(e, o), l = [this.getControllerVisual(e[0], "symbolSize", o), this.getControllerVisual(e[1], "symbolSize", o)], u = this._createBarPoints(n, l);
      return {
        barColor: new Pc(0, 0, 0, 1, s),
        barPoints: u,
        handlesColor: [s[0].color, s[s.length - 1].color]
      };
    }, t.prototype._makeColorGradient = function(e, i) {
      var n = 100, a = [], o = (e[1] - e[0]) / n;
      a.push({
        color: this.getControllerVisual(e[0], "color", i),
        offset: 0
      });
      for (var s = 1; s < n; s++) {
        var l = e[0] + o * s;
        if (l > e[1])
          break;
        a.push({
          color: this.getControllerVisual(l, "color", i),
          offset: s / n
        });
      }
      return a.push({
        color: this.getControllerVisual(e[1], "color", i),
        offset: 1
      }), a;
    }, t.prototype._createBarPoints = function(e, i) {
      var n = this.visualMapModel.itemSize;
      return [[n[0] - i[0], e[0]], [n[0], e[0]], [n[0], e[1]], [n[0] - i[1], e[1]]];
    }, t.prototype._createBarGroup = function(e) {
      var i = this._orient, n = this.visualMapModel.get("inverse");
      return new bt(i === "horizontal" && !n ? {
        scaleX: e === "bottom" ? 1 : -1,
        rotation: Math.PI / 2
      } : i === "horizontal" && n ? {
        scaleX: e === "bottom" ? -1 : 1,
        rotation: -Math.PI / 2
      } : i === "vertical" && !n ? {
        scaleX: e === "left" ? 1 : -1,
        scaleY: -1
      } : {
        scaleX: e === "left" ? 1 : -1
      });
    }, t.prototype._updateHandle = function(e, i) {
      if (this._useHandle) {
        var n = this._shapes, a = this.visualMapModel, o = n.handleThumbs, s = n.handleLabels, l = a.itemSize, u = a.getExtent(), h = this._applyTransform("left", n.mainGroup);
        nk([0, 1], function(f) {
          var v = o[f];
          v.setStyle("fill", i.handlesColor[f]), v.y = e[f];
          var c = Ze(e[f], [0, l[1]], u, !0), d = this.getControllerVisual(c, "symbolSize");
          v.scaleX = v.scaleY = d / l[0], v.x = l[0] - d / 2;
          var p = Fr(n.handleLabelPoints[f], Da(v, this.group));
          if (this._orient === "horizontal") {
            var g = h === "left" || h === "top" ? (l[0] - d) / 2 : (l[0] - d) / -2;
            p[1] += g;
          }
          s[f].setStyle({
            x: p[0],
            y: p[1],
            text: a.formatValueText(this._dataInterval[f]),
            verticalAlign: "middle",
            align: this._orient === "vertical" ? this._applyTransform("left", n.mainGroup) : "center"
          });
        }, this);
      }
    }, t.prototype._showIndicator = function(e, i, n, a) {
      var o = this.visualMapModel, s = o.getExtent(), l = o.itemSize, u = [0, l[1]], h = this._shapes, f = h.indicator;
      if (f) {
        f.attr("invisible", !1);
        var v = {
          convertOpacityToAlpha: !0
        }, c = this.getControllerVisual(e, "color", v), d = this.getControllerVisual(e, "symbolSize"), p = Ze(e, s, u, !0), g = l[0] - d / 2, m = {
          x: f.x,
          y: f.y
        };
        f.y = p, f.x = g;
        var y = Fr(h.indicatorLabelPoint, Da(f, this.group)), _ = h.indicatorLabel;
        _.attr("invisible", !1);
        var b = this._applyTransform("left", h.mainGroup), x = this._orient, S = x === "horizontal";
        _.setStyle({
          text: (n || "") + o.formatValueText(i),
          verticalAlign: S ? b : "middle",
          align: S ? "center" : b
        });
        var w = {
          x: g,
          y: p,
          style: {
            fill: c
          }
        }, T = {
          style: {
            x: y[0],
            y: y[1]
          }
        };
        if (o.ecModel.isAnimationEnabled() && !this._firstShowIndicator) {
          var A = {
            duration: 100,
            easing: "cubicInOut",
            additive: !0
          };
          f.x = m.x, f.y = m.y, f.animateTo(w, A), _.animateTo(T, A);
        } else
          f.attr(w), _.attr(T);
        this._firstShowIndicator = !1;
        var L = this._shapes.handleLabels;
        if (L)
          for (var M = 0; M < L.length; M++)
            this.api.enterBlur(L[M]);
      }
    }, t.prototype._enableHoverLinkToSeries = function() {
      var e = this;
      this._shapes.mainGroup.on("mousemove", function(i) {
        if (e._hovering = !0, !e._dragging) {
          var n = e.visualMapModel.itemSize, a = e._applyTransform([i.offsetX, i.offsetY], e._shapes.mainGroup, !0, !0);
          a[1] = Qm(Ph(0, a[1]), n[1]), e._doHoverLinkToSeries(a[1], 0 <= a[0] && a[0] <= n[0]);
        }
      }).on("mouseout", function() {
        e._hovering = !1, !e._dragging && e._clearHoverLinkToSeries();
      });
    }, t.prototype._enableHoverLinkFromSeries = function() {
      var e = this.api.getZr();
      this.visualMapModel.option.hoverLink ? (e.on("mouseover", this._hoverLinkFromSeriesMouseOver, this), e.on("mouseout", this._hideIndicator, this)) : this._clearHoverLinkFromSeries();
    }, t.prototype._doHoverLinkToSeries = function(e, i) {
      var n = this.visualMapModel, a = n.itemSize;
      if (n.option.hoverLink) {
        var o = [0, a[1]], s = n.getExtent();
        e = Qm(Ph(o[0], e), o[1]);
        var l = lk(n, s, o), u = [e - l, e + l], h = Ze(e, o, s, !0), f = [Ze(u[0], o, s, !0), Ze(u[1], o, s, !0)];
        u[0] < o[0] && (f[0] = -1 / 0), u[1] > o[1] && (f[1] = 1 / 0), i && (f[0] === -1 / 0 ? this._showIndicator(h, f[1], "< ", l) : f[1] === 1 / 0 ? this._showIndicator(h, f[0], "> ", l) : this._showIndicator(h, h, "≈ ", l));
        var v = this._hoverLinkDataIndices, c = [];
        (i || Jm(n)) && (c = this._hoverLinkDataIndices = n.findTargetDataIndices(f));
        var d = Ew(v, c);
        this._dispatchHighDown("downplay", Ms(d[0], n)), this._dispatchHighDown("highlight", Ms(d[1], n));
      }
    }, t.prototype._hoverLinkFromSeriesMouseOver = function(e) {
      var i;
      if (cn(e.target, function(l) {
        var u = rt(l);
        if (u.dataIndex != null)
          return i = u, !0;
      }, !0), !!i) {
        var n = this.ecModel.getSeriesByIndex(i.seriesIndex), a = this.visualMapModel;
        if (a.isTargetSeries(n)) {
          var o = n.getData(i.dataType), s = o.getStore().get(a.getDataDimensionIndex(o), i.dataIndex);
          isNaN(s) || this._showIndicator(s, s);
        }
      }
    }, t.prototype._hideIndicator = function() {
      var e = this._shapes;
      e.indicator && e.indicator.attr("invisible", !0), e.indicatorLabel && e.indicatorLabel.attr("invisible", !0);
      var i = this._shapes.handleLabels;
      if (i)
        for (var n = 0; n < i.length; n++)
          this.api.leaveBlur(i[n]);
    }, t.prototype._clearHoverLinkToSeries = function() {
      this._hideIndicator();
      var e = this._hoverLinkDataIndices;
      this._dispatchHighDown("downplay", Ms(e, this.visualMapModel)), e.length = 0;
    }, t.prototype._clearHoverLinkFromSeries = function() {
      this._hideIndicator();
      var e = this.api.getZr();
      e.off("mouseover", this._hoverLinkFromSeriesMouseOver), e.off("mouseout", this._hideIndicator);
    }, t.prototype._applyTransform = function(e, i, n, a) {
      var o = Da(i, a ? null : this.group);
      return z(e) ? Fr(e, o, n) : Ec(e, o, n);
    }, t.prototype._dispatchHighDown = function(e, i) {
      i && i.length && this.api.dispatchAction({
        type: e,
        batch: i
      });
    }, t.prototype.dispose = function() {
      this._clearHoverLinkFromSeries(), this._clearHoverLinkToSeries();
    }, t.type = "visualMap.continuous", t;
  }(Cb)
);
function jm(r, t, e, i) {
  return new so({
    shape: {
      points: r
    },
    draggable: !!e,
    cursor: t,
    drift: e,
    onmousemove: function(n) {
      dr(n.event);
    },
    ondragend: i
  });
}
function lk(r, t, e) {
  var i = ak / 2, n = r.get("hoverLinkDataSize");
  return n && (i = Ze(n, t, e, !0) / 2), i;
}
function Jm(r) {
  var t = r.get("hoverLinkOnHandle");
  return !!(t ?? r.get("realtime"));
}
function ty(r) {
  return r === "vertical" ? "ns-resize" : "ew-resize";
}
var uk = {
  type: "selectDataRange",
  event: "dataRangeSelected",
  // FIXME use updateView appears wrong
  update: "update"
}, hk = function(r, t) {
  t.eachComponent({
    mainType: "visualMap",
    query: r
  }, function(e) {
    e.setSelected(r.selected);
  });
}, fk = [
  {
    createOnAllSeries: !0,
    reset: function(r, t) {
      var e = [];
      return t.eachComponent("visualMap", function(i) {
        var n = r.pipelineContext;
        !i.isTargetSeries(r) || n && n.large || e.push(lR(i.stateList, i.targetVisuals, W(i.getValueState, i), i.getDataDimensionIndex(r.getData())));
      }), e;
    }
  },
  // Only support color.
  {
    createOnAllSeries: !0,
    reset: function(r, t) {
      var e = r.getData(), i = [];
      t.eachComponent("visualMap", function(n) {
        if (n.isTargetSeries(r)) {
          var a = n.getVisualMeta(W(ck, null, r, n)) || {
            stops: [],
            outerColors: []
          }, o = n.getDataDimensionIndex(e);
          o >= 0 && (a.dimension = o, i.push(a));
        }
      }), r.getData().setVisual("visualMeta", i);
    }
  }
];
function ck(r, t, e, i) {
  for (var n = t.targetVisuals[i], a = Gt.prepareVisualTypes(n), o = {
    color: kl(r.getData(), "color")
    // default color.
  }, s = 0, l = a.length; s < l; s++) {
    var u = a[s], h = n[u === "opacity" ? "__alphaForOpacity" : u];
    h && h.applyVisual(e, f, v);
  }
  return o.color;
  function f(c) {
    return o[c];
  }
  function v(c, d) {
    o[c] = d;
  }
}
var ey = D;
function vk(r) {
  var t = r && r.visualMap;
  z(t) || (t = t ? [t] : []), ey(t, function(e) {
    if (e) {
      rn(e, "splitList") && !rn(e, "pieces") && (e.pieces = e.splitList, delete e.splitList);
      var i = e.pieces;
      i && z(i) && ey(i, function(n) {
        U(n) && (rn(n, "start") && !rn(n, "min") && (n.min = n.start), rn(n, "end") && !rn(n, "max") && (n.max = n.end));
      });
    }
  });
}
function rn(r, t) {
  return r && r.hasOwnProperty && r.hasOwnProperty(t);
}
var ry = !1;
function Db(r) {
  ry || (ry = !0, r.registerSubTypeDefaulter("visualMap", function(t) {
    return !t.categories && (!(t.pieces ? t.pieces.length > 0 : t.splitNumber > 0) || t.calculable) ? "continuous" : "piecewise";
  }), r.registerAction(uk, hk), D(fk, function(t) {
    r.registerVisual(r.PRIORITY.VISUAL.COMPONENT, t);
  }), r.registerPreprocessor(vk));
}
function dk(r) {
  r.registerComponentModel(ik), r.registerComponentView(sk), Db(r);
}
var pk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._pieceList = [], e;
    }
    return t.prototype.optionUpdated = function(e, i) {
      r.prototype.optionUpdated.apply(this, arguments), this.resetExtent();
      var n = this._mode = this._determineMode();
      this._pieceList = [], gk[this._mode].call(this, this._pieceList), this._resetSelected(e, i);
      var a = this.option.categories;
      this.resetVisual(function(o, s) {
        n === "categories" ? (o.mappingMethod = "category", o.categories = Z(a)) : (o.dataExtent = this.getExtent(), o.mappingMethod = "piecewise", o.pieceList = $(this._pieceList, function(l) {
          return l = Z(l), s !== "inRange" && (l.visual = null), l;
        }));
      });
    }, t.prototype.completeVisualOption = function() {
      var e = this.option, i = {}, n = Gt.listVisualTypes(), a = this.isCategory();
      D(e.pieces, function(s) {
        D(n, function(l) {
          s.hasOwnProperty(l) && (i[l] = 1);
        });
      }), D(i, function(s, l) {
        var u = !1;
        D(this.stateList, function(h) {
          u = u || o(e, h, l) || o(e.target, h, l);
        }, this), !u && D(this.stateList, function(h) {
          (e[h] || (e[h] = {}))[l] = Tb.get(l, h === "inRange" ? "active" : "inactive", a);
        });
      }, this);
      function o(s, l, u) {
        return s && s[l] && s[l].hasOwnProperty(u);
      }
      r.prototype.completeVisualOption.apply(this, arguments);
    }, t.prototype._resetSelected = function(e, i) {
      var n = this.option, a = this._pieceList, o = (i ? n : e).selected || {};
      if (n.selected = o, D(a, function(l, u) {
        var h = this.getSelectedMapKey(l);
        o.hasOwnProperty(h) || (o[h] = !0);
      }, this), n.selectedMode === "single") {
        var s = !1;
        D(a, function(l, u) {
          var h = this.getSelectedMapKey(l);
          o[h] && (s ? o[h] = !1 : s = !0);
        }, this);
      }
    }, t.prototype.getItemSymbol = function() {
      return this.get("itemSymbol");
    }, t.prototype.getSelectedMapKey = function(e) {
      return this._mode === "categories" ? e.value + "" : e.index + "";
    }, t.prototype.getPieceList = function() {
      return this._pieceList;
    }, t.prototype._determineMode = function() {
      var e = this.option;
      return e.pieces && e.pieces.length > 0 ? "pieces" : this.option.categories ? "categories" : "splitNumber";
    }, t.prototype.setSelected = function(e) {
      this.option.selected = Z(e);
    }, t.prototype.getValueState = function(e) {
      var i = Gt.findPieceIndex(e, this._pieceList);
      return i != null && this.option.selected[this.getSelectedMapKey(this._pieceList[i])] ? "inRange" : "outOfRange";
    }, t.prototype.findTargetDataIndices = function(e) {
      var i = [], n = this._pieceList;
      return this.eachTargetSeries(function(a) {
        var o = [], s = a.getData();
        s.each(this.getDataDimensionIndex(s), function(l, u) {
          var h = Gt.findPieceIndex(l, n);
          h === e && o.push(u);
        }, this), i.push({
          seriesId: a.id,
          dataIndex: o
        });
      }, this), i;
    }, t.prototype.getRepresentValue = function(e) {
      var i;
      if (this.isCategory())
        i = e.value;
      else if (e.value != null)
        i = e.value;
      else {
        var n = e.interval || [];
        i = n[0] === -1 / 0 && n[1] === 1 / 0 ? 0 : (n[0] + n[1]) / 2;
      }
      return i;
    }, t.prototype.getVisualMeta = function(e) {
      if (this.isCategory())
        return;
      var i = [], n = ["", ""], a = this;
      function o(h, f) {
        var v = a.getRepresentValue({
          interval: h
        });
        f || (f = a.getValueState(v));
        var c = e(v, f);
        h[0] === -1 / 0 ? n[0] = c : h[1] === 1 / 0 ? n[1] = c : i.push({
          value: h[0],
          color: c
        }, {
          value: h[1],
          color: c
        });
      }
      var s = this._pieceList.slice();
      if (!s.length)
        s.push({
          interval: [-1 / 0, 1 / 0]
        });
      else {
        var l = s[0].interval[0];
        l !== -1 / 0 && s.unshift({
          interval: [-1 / 0, l]
        }), l = s[s.length - 1].interval[1], l !== 1 / 0 && s.push({
          interval: [l, 1 / 0]
        });
      }
      var u = -1 / 0;
      return D(s, function(h) {
        var f = h.interval;
        f && (f[0] > u && o([u, f[0]], "outOfRange"), o(f.slice()), u = f[1]);
      }, this), {
        stops: i,
        outerColors: n
      };
    }, t.type = "visualMap.piecewise", t.defaultOption = Nn(rl.defaultOption, {
      selected: null,
      minOpen: !1,
      maxOpen: !1,
      align: "auto",
      itemWidth: 20,
      itemHeight: 14,
      itemSymbol: "roundRect",
      pieces: null,
      categories: null,
      splitNumber: 5,
      selectedMode: "multiple",
      itemGap: 10,
      hoverLink: !0
      // Enable hover highlight.
    }), t;
  }(rl)
), gk = {
  splitNumber: function(r) {
    var t = this.option, e = Math.min(t.precision, 20), i = this.getExtent(), n = t.splitNumber;
    n = Math.max(parseInt(n, 10), 1), t.splitNumber = n;
    for (var a = (i[1] - i[0]) / n; +a.toFixed(e) !== a && e < 5; )
      e++;
    t.precision = e, a = +a.toFixed(e), t.minOpen && r.push({
      interval: [-1 / 0, i[0]],
      close: [0, 0]
    });
    for (var o = 0, s = i[0]; o < n; s += a, o++) {
      var l = o === n - 1 ? i[1] : s + a;
      r.push({
        interval: [s, l],
        close: [1, 1]
      });
    }
    t.maxOpen && r.push({
      interval: [i[1], 1 / 0],
      close: [0, 0]
    }), Sd(r), D(r, function(u, h) {
      u.index = h, u.text = this.formatValueText(u.interval);
    }, this);
  },
  categories: function(r) {
    var t = this.option;
    D(t.categories, function(e) {
      r.push({
        text: this.formatValueText(e, !0),
        value: e
      });
    }, this), iy(t, r);
  },
  pieces: function(r) {
    var t = this.option;
    D(t.pieces, function(e, i) {
      U(e) || (e = {
        value: e
      });
      var n = {
        text: "",
        index: i
      };
      if (e.label != null && (n.text = e.label), e.hasOwnProperty("value")) {
        var a = n.value = e.value;
        n.interval = [a, a], n.close = [1, 1];
      } else {
        for (var o = n.interval = [], s = n.close = [0, 0], l = [1, 0, 1], u = [-1 / 0, 1 / 0], h = [], f = 0; f < 2; f++) {
          for (var v = [["gte", "gt", "min"], ["lte", "lt", "max"]][f], c = 0; c < 3 && o[f] == null; c++)
            o[f] = e[v[c]], s[f] = l[c], h[f] = c === 2;
          o[f] == null && (o[f] = u[f]);
        }
        h[0] && o[1] === 1 / 0 && (s[0] = 0), h[1] && o[0] === -1 / 0 && (s[1] = 0), o[0] === o[1] && s[0] && s[1] && (n.value = o[0]);
      }
      n.visual = Gt.retrieveVisuals(e), r.push(n);
    }, this), iy(t, r), Sd(r), D(r, function(e) {
      var i = e.close, n = [["<", "≤"][i[1]], [">", "≥"][i[0]]];
      e.text = e.text || this.formatValueText(e.value != null ? e.value : e.interval, !1, n);
    }, this);
  }
};
function iy(r, t) {
  var e = r.inverse;
  (r.orient === "vertical" ? !e : e) && t.reverse();
}
var mk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.doRender = function() {
      var e = this.group;
      e.removeAll();
      var i = this.visualMapModel, n = i.get("textGap"), a = i.textStyleModel, o = a.getFont(), s = a.getTextColor(), l = this._getItemAlign(), u = i.itemSize, h = this._getViewData(), f = h.endsText, v = Ii(i.get("showLabel", !0), !f), c = !i.get("selectedMode");
      f && this._renderEndsText(e, f[0], u, v, l), D(h.viewPieceList, function(d) {
        var p = d.piece, g = new bt();
        g.onclick = W(this._onItemClick, this, p), this._enableHoverLink(g, d.indexInModelPieceList);
        var m = i.getRepresentValue(p);
        if (this._createItemSymbol(g, m, [0, 0, u[0], u[1]], c), v) {
          var y = this.visualMapModel.getValueState(m);
          g.add(new At({
            style: {
              x: l === "right" ? -n : u[0] + n,
              y: u[1] / 2,
              text: p.text,
              verticalAlign: "middle",
              align: l,
              font: o,
              fill: s,
              opacity: y === "outOfRange" ? 0.5 : 1
            },
            silent: c
          }));
        }
        e.add(g);
      }, this), f && this._renderEndsText(e, f[1], u, v, l), wn(i.get("orient"), e, i.get("itemGap")), this.renderBackground(e), this.positionGroup(e);
    }, t.prototype._enableHoverLink = function(e, i) {
      var n = this;
      e.on("mouseover", function() {
        return a("highlight");
      }).on("mouseout", function() {
        return a("downplay");
      });
      var a = function(o) {
        var s = n.visualMapModel;
        s.option.hoverLink && n.api.dispatchAction({
          type: o,
          batch: Ms(s.findTargetDataIndices(i), s)
        });
      };
    }, t.prototype._getItemAlign = function() {
      var e = this.visualMapModel, i = e.option;
      if (i.orient === "vertical")
        return Ab(e, this.api, e.itemSize);
      var n = i.align;
      return (!n || n === "auto") && (n = "left"), n;
    }, t.prototype._renderEndsText = function(e, i, n, a, o) {
      if (i) {
        var s = new bt(), l = this.visualMapModel.textStyleModel;
        s.add(new At({
          style: Be(l, {
            x: a ? o === "right" ? n[0] : 0 : n[0] / 2,
            y: n[1] / 2,
            verticalAlign: "middle",
            align: a ? o : "center",
            text: i
          })
        })), e.add(s);
      }
    }, t.prototype._getViewData = function() {
      var e = this.visualMapModel, i = $(e.getPieceList(), function(s, l) {
        return {
          piece: s,
          indexInModelPieceList: l
        };
      }), n = e.get("text"), a = e.get("orient"), o = e.get("inverse");
      return (a === "horizontal" ? o : !o) ? i.reverse() : n && (n = n.slice().reverse()), {
        viewPieceList: i,
        endsText: n
      };
    }, t.prototype._createItemSymbol = function(e, i, n, a) {
      var o = Te(
        // symbol will be string
        this.getControllerVisual(i, "symbol"),
        n[0],
        n[1],
        n[2],
        n[3],
        // color will be string
        this.getControllerVisual(i, "color")
      );
      o.silent = a, e.add(o);
    }, t.prototype._onItemClick = function(e) {
      var i = this.visualMapModel, n = i.option, a = n.selectedMode;
      if (a) {
        var o = Z(n.selected), s = i.getSelectedMapKey(e);
        a === "single" || a === !0 ? (o[s] = !0, D(o, function(l, u) {
          o[u] = u === s;
        })) : o[s] = !o[s], this.api.dispatchAction({
          type: "selectDataRange",
          from: this.uid,
          visualMapId: this.visualMapModel.id,
          selected: o
        });
      }
    }, t.type = "visualMap.piecewise", t;
  }(Cb)
);
function yk(r) {
  r.registerComponentModel(pk), r.registerComponentView(mk), Db(r);
}
function _k(r) {
  Ce(dk), Ce(yk);
}
function ny(r, t, e) {
  var i = In.createCanvas(), n = t.getWidth(), a = t.getHeight(), o = i.style;
  return o && (o.position = "absolute", o.left = "0", o.top = "0", o.width = n + "px", o.height = a + "px", i.setAttribute("data-zr-dom-id", r)), i.width = n * e, i.height = a * e, i;
}
var Rh = function(r) {
  O(t, r);
  function t(e, i, n) {
    var a = r.call(this) || this;
    a.motionBlur = !1, a.lastFrameAlpha = 0.7, a.dpr = 1, a.virtual = !1, a.config = {}, a.incremental = !1, a.zlevel = 0, a.maxRepaintRectCount = 5, a.__dirty = !0, a.__firstTimePaint = !0, a.__used = !1, a.__drawIndex = 0, a.__startIndex = 0, a.__endIndex = 0, a.__prevStartIndex = null, a.__prevEndIndex = null;
    var o;
    n = n || ks, typeof e == "string" ? o = ny(e, i, n) : U(e) && (o = e, e = o.id), a.id = e, a.dom = o;
    var s = o.style;
    return s && (Ny(o), o.onselectstart = function() {
      return !1;
    }, s.padding = "0", s.margin = "0", s.borderWidth = "0"), a.painter = i, a.dpr = n, a;
  }
  return t.prototype.getElementCount = function() {
    return this.__endIndex - this.__startIndex;
  }, t.prototype.afterBrush = function() {
    this.__prevStartIndex = this.__startIndex, this.__prevEndIndex = this.__endIndex;
  }, t.prototype.initContext = function() {
    this.ctx = this.dom.getContext("2d"), this.ctx.dpr = this.dpr;
  }, t.prototype.setUnpainted = function() {
    this.__firstTimePaint = !0;
  }, t.prototype.createBackBuffer = function() {
    var e = this.dpr;
    this.domBack = ny("back-" + this.id, this.painter, e), this.ctxBack = this.domBack.getContext("2d"), e !== 1 && this.ctxBack.scale(e, e);
  }, t.prototype.createRepaintRects = function(e, i, n, a) {
    if (this.__firstTimePaint)
      return this.__firstTimePaint = !1, null;
    var o = [], s = this.maxRepaintRectCount, l = !1, u = new lt(0, 0, 0, 0);
    function h(y) {
      if (!(!y.isFinite() || y.isZero()))
        if (o.length === 0) {
          var _ = new lt(0, 0, 0, 0);
          _.copy(y), o.push(_);
        } else {
          for (var b = !1, x = 1 / 0, S = 0, w = 0; w < o.length; ++w) {
            var T = o[w];
            if (T.intersect(y)) {
              var A = new lt(0, 0, 0, 0);
              A.copy(T), A.union(y), o[w] = A, b = !0;
              break;
            } else if (l) {
              u.copy(y), u.union(T);
              var L = y.width * y.height, M = T.width * T.height, C = u.width * u.height, I = C - L - M;
              I < x && (x = I, S = w);
            }
          }
          if (l && (o[S].union(y), b = !0), !b) {
            var _ = new lt(0, 0, 0, 0);
            _.copy(y), o.push(_);
          }
          l || (l = o.length >= s);
        }
    }
    for (var f = this.__startIndex; f < this.__endIndex; ++f) {
      var v = e[f];
      if (v) {
        var c = v.shouldBePainted(n, a, !0, !0), d = v.__isRendered && (v.__dirty & se || !c) ? v.getPrevPaintRect() : null;
        d && h(d);
        var p = c && (v.__dirty & se || !v.__isRendered) ? v.getPaintRect() : null;
        p && h(p);
      }
    }
    for (var f = this.__prevStartIndex; f < this.__prevEndIndex; ++f) {
      var v = i[f], c = v && v.shouldBePainted(n, a, !0, !0);
      if (v && (!c || !v.__zr) && v.__isRendered) {
        var d = v.getPrevPaintRect();
        d && h(d);
      }
    }
    var g;
    do {
      g = !1;
      for (var f = 0; f < o.length; ) {
        if (o[f].isZero()) {
          o.splice(f, 1);
          continue;
        }
        for (var m = f + 1; m < o.length; )
          o[f].intersect(o[m]) ? (g = !0, o[f].union(o[m]), o.splice(m, 1)) : m++;
        f++;
      }
    } while (g);
    return this._paintRects = o, o;
  }, t.prototype.debugGetPaintRects = function() {
    return (this._paintRects || []).slice();
  }, t.prototype.resize = function(e, i) {
    var n = this.dpr, a = this.dom, o = a.style, s = this.domBack;
    o && (o.width = e + "px", o.height = i + "px"), a.width = e * n, a.height = i * n, s && (s.width = e * n, s.height = i * n, n !== 1 && this.ctxBack.scale(n, n));
  }, t.prototype.clear = function(e, i, n) {
    var a = this.dom, o = this.ctx, s = a.width, l = a.height;
    i = i || this.clearColor;
    var u = this.motionBlur && !e, h = this.lastFrameAlpha, f = this.dpr, v = this;
    u && (this.domBack || this.createBackBuffer(), this.ctxBack.globalCompositeOperation = "copy", this.ctxBack.drawImage(a, 0, 0, s / f, l / f));
    var c = this.domBack;
    function d(p, g, m, y) {
      if (o.clearRect(p, g, m, y), i && i !== "transparent") {
        var _ = void 0;
        if (ll(i)) {
          var b = i.global || i.__width === m && i.__height === y;
          _ = b && i.__canvasGradient || Mf(o, i, {
            x: 0,
            y: 0,
            width: m,
            height: y
          }), i.__canvasGradient = _, i.__width = m, i.__height = y;
        } else jS(i) && (i.scaleX = i.scaleX || f, i.scaleY = i.scaleY || f, _ = Tf(o, i, {
          dirty: function() {
            v.setUnpainted(), v.painter.refresh();
          }
        }));
        o.save(), o.fillStyle = _ || i, o.fillRect(p, g, m, y), o.restore();
      }
      u && (o.save(), o.globalAlpha = h, o.drawImage(c, p, g, m, y), o.restore());
    }
    !n || u ? d(0, 0, s, l) : n.length && D(n, function(p) {
      d(p.x * f, p.y * f, p.width * f, p.height * f);
    });
  }, t;
}(Ve), ay = 1e5, vi = 314159, ls = 0.01, bk = 1e-3;
function Sk(r) {
  return r ? r.__builtin__ ? !0 : !(typeof r.resize != "function" || typeof r.refresh != "function") : !1;
}
function xk(r, t) {
  var e = document.createElement("div");
  return e.style.cssText = [
    "position:relative",
    "width:" + r + "px",
    "height:" + t + "px",
    "padding:0",
    "margin:0",
    "border-width:0"
  ].join(";") + ";", e;
}
var wk = function() {
  function r(t, e, i, n) {
    this.type = "canvas", this._zlevelList = [], this._prevDisplayList = [], this._layers = {}, this._layerConfig = {}, this._needsManuallyCompositing = !1, this.type = "canvas";
    var a = !t.nodeName || t.nodeName.toUpperCase() === "CANVAS";
    this._opts = i = B({}, i || {}), this.dpr = i.devicePixelRatio || ks, this._singleCanvas = a, this.root = t;
    var o = t.style;
    o && (Ny(t), t.innerHTML = ""), this.storage = e;
    var s = this._zlevelList;
    this._prevDisplayList = [];
    var l = this._layers;
    if (a) {
      var h = t, f = h.width, v = h.height;
      i.width != null && (f = i.width), i.height != null && (v = i.height), this.dpr = i.devicePixelRatio || 1, h.width = f * this.dpr, h.height = v * this.dpr, this._width = f, this._height = v;
      var c = new Rh(h, this, this.dpr);
      c.__builtin__ = !0, c.initContext(), l[vi] = c, c.zlevel = vi, s.push(vi), this._domRoot = t;
    } else {
      this._width = $o(t, 0, i), this._height = $o(t, 1, i);
      var u = this._domRoot = xk(this._width, this._height);
      t.appendChild(u);
    }
  }
  return r.prototype.getType = function() {
    return "canvas";
  }, r.prototype.isSingleCanvas = function() {
    return this._singleCanvas;
  }, r.prototype.getViewportRoot = function() {
    return this._domRoot;
  }, r.prototype.getViewportRootOffset = function() {
    var t = this.getViewportRoot();
    if (t)
      return {
        offsetLeft: t.offsetLeft || 0,
        offsetTop: t.offsetTop || 0
      };
  }, r.prototype.refresh = function(t) {
    var e = this.storage.getDisplayList(!0), i = this._prevDisplayList, n = this._zlevelList;
    this._redrawId = Math.random(), this._paintList(e, i, t, this._redrawId);
    for (var a = 0; a < n.length; a++) {
      var o = n[a], s = this._layers[o];
      if (!s.__builtin__ && s.refresh) {
        var l = a === 0 ? this._backgroundColor : null;
        s.refresh(l);
      }
    }
    return this._opts.useDirtyRect && (this._prevDisplayList = e.slice()), this;
  }, r.prototype.refreshHover = function() {
    this._paintHoverList(this.storage.getDisplayList(!1));
  }, r.prototype._paintHoverList = function(t) {
    var e = t.length, i = this._hoverlayer;
    if (i && i.clear(), !!e) {
      for (var n = {
        inHover: !0,
        viewWidth: this._width,
        viewHeight: this._height
      }, a, o = 0; o < e; o++) {
        var s = t[o];
        s.__inHover && (i || (i = this._hoverlayer = this.getLayer(ay)), a || (a = i.ctx, a.save()), bi(a, s, n, o === e - 1));
      }
      a && a.restore();
    }
  }, r.prototype.getHoverLayer = function() {
    return this.getLayer(ay);
  }, r.prototype.paintOne = function(t, e) {
    G_(t, e);
  }, r.prototype._paintList = function(t, e, i, n) {
    if (this._redrawId === n) {
      i = i || !1, this._updateLayerStatus(t);
      var a = this._doPaintList(t, e, i), o = a.finished, s = a.needsRefreshHover;
      if (this._needsManuallyCompositing && this._compositeManually(), s && this._paintHoverList(t), o)
        this.eachLayer(function(u) {
          u.afterBrush && u.afterBrush();
        });
      else {
        var l = this;
        As(function() {
          l._paintList(t, e, i, n);
        });
      }
    }
  }, r.prototype._compositeManually = function() {
    var t = this.getLayer(vi).ctx, e = this._domRoot.width, i = this._domRoot.height;
    t.clearRect(0, 0, e, i), this.eachBuiltinLayer(function(n) {
      n.virtual && t.drawImage(n.dom, 0, 0, e, i);
    });
  }, r.prototype._doPaintList = function(t, e, i) {
    for (var n = this, a = [], o = this._opts.useDirtyRect, s = 0; s < this._zlevelList.length; s++) {
      var l = this._zlevelList[s], u = this._layers[l];
      u.__builtin__ && u !== this._hoverlayer && (u.__dirty || i) && a.push(u);
    }
    for (var h = !0, f = !1, v = function(p) {
      var g = a[p], m = g.ctx, y = o && g.createRepaintRects(t, e, c._width, c._height), _ = i ? g.__startIndex : g.__drawIndex, b = !i && g.incremental && Date.now, x = b && Date.now(), S = g.zlevel === c._zlevelList[0] ? c._backgroundColor : null;
      if (g.__startIndex === g.__endIndex)
        g.clear(!1, S, y);
      else if (_ === g.__startIndex) {
        var w = t[_];
        (!w.incremental || !w.notClear || i) && g.clear(!1, S, y);
      }
      _ === -1 && (console.error("For some unknown reason. drawIndex is -1"), _ = g.__startIndex);
      var T, A = function(I) {
        var P = {
          inHover: !1,
          allClipped: !1,
          prevEl: null,
          viewWidth: n._width,
          viewHeight: n._height
        };
        for (T = _; T < g.__endIndex; T++) {
          var R = t[T];
          if (R.__inHover && (f = !0), n._doPaintEl(R, g, o, I, P, T === g.__endIndex - 1), b) {
            var k = Date.now() - x;
            if (k > 15)
              break;
          }
        }
        P.prevElClipPaths && m.restore();
      };
      if (y)
        if (y.length === 0)
          T = g.__endIndex;
        else
          for (var L = c.dpr, M = 0; M < y.length; ++M) {
            var C = y[M];
            m.save(), m.beginPath(), m.rect(C.x * L, C.y * L, C.width * L, C.height * L), m.clip(), A(C), m.restore();
          }
      else
        m.save(), A(), m.restore();
      g.__drawIndex = T, g.__drawIndex < g.__endIndex && (h = !1);
    }, c = this, d = 0; d < a.length; d++)
      v(d);
    return K.wxa && D(this._layers, function(p) {
      p && p.ctx && p.ctx.draw && p.ctx.draw();
    }), {
      finished: h,
      needsRefreshHover: f
    };
  }, r.prototype._doPaintEl = function(t, e, i, n, a, o) {
    var s = e.ctx;
    if (i) {
      var l = t.getPaintRect();
      (!n || l && l.intersect(n)) && (bi(s, t, a, o), t.setPrevPaintRect(l));
    } else
      bi(s, t, a, o);
  }, r.prototype.getLayer = function(t, e) {
    this._singleCanvas && !this._needsManuallyCompositing && (t = vi);
    var i = this._layers[t];
    return i || (i = new Rh("zr_" + t, this, this.dpr), i.zlevel = t, i.__builtin__ = !0, this._layerConfig[t] ? it(i, this._layerConfig[t], !0) : this._layerConfig[t - ls] && it(i, this._layerConfig[t - ls], !0), e && (i.virtual = e), this.insertLayer(t, i), i.initContext()), i;
  }, r.prototype.insertLayer = function(t, e) {
    var i = this._layers, n = this._zlevelList, a = n.length, o = this._domRoot, s = null, l = -1;
    if (!i[t] && Sk(e)) {
      if (a > 0 && t > n[0]) {
        for (l = 0; l < a - 1 && !(n[l] < t && n[l + 1] > t); l++)
          ;
        s = i[n[l]];
      }
      if (n.splice(l + 1, 0, t), i[t] = e, !e.virtual)
        if (s) {
          var u = s.dom;
          u.nextSibling ? o.insertBefore(e.dom, u.nextSibling) : o.appendChild(e.dom);
        } else
          o.firstChild ? o.insertBefore(e.dom, o.firstChild) : o.appendChild(e.dom);
      e.painter || (e.painter = this);
    }
  }, r.prototype.eachLayer = function(t, e) {
    for (var i = this._zlevelList, n = 0; n < i.length; n++) {
      var a = i[n];
      t.call(e, this._layers[a], a);
    }
  }, r.prototype.eachBuiltinLayer = function(t, e) {
    for (var i = this._zlevelList, n = 0; n < i.length; n++) {
      var a = i[n], o = this._layers[a];
      o.__builtin__ && t.call(e, o, a);
    }
  }, r.prototype.eachOtherLayer = function(t, e) {
    for (var i = this._zlevelList, n = 0; n < i.length; n++) {
      var a = i[n], o = this._layers[a];
      o.__builtin__ || t.call(e, o, a);
    }
  }, r.prototype.getLayers = function() {
    return this._layers;
  }, r.prototype._updateLayerStatus = function(t) {
    this.eachBuiltinLayer(function(f, v) {
      f.__dirty = f.__used = !1;
    });
    function e(f) {
      a && (a.__endIndex !== f && (a.__dirty = !0), a.__endIndex = f);
    }
    if (this._singleCanvas)
      for (var i = 1; i < t.length; i++) {
        var n = t[i];
        if (n.zlevel !== t[i - 1].zlevel || n.incremental) {
          this._needsManuallyCompositing = !0;
          break;
        }
      }
    var a = null, o = 0, s, l;
    for (l = 0; l < t.length; l++) {
      var n = t[l], u = n.zlevel, h = void 0;
      s !== u && (s = u, o = 0), n.incremental ? (h = this.getLayer(u + bk, this._needsManuallyCompositing), h.incremental = !0, o = 1) : h = this.getLayer(u + (o > 0 ? ls : 0), this._needsManuallyCompositing), h.__builtin__ || hc("ZLevel " + u + " has been used by unkown layer " + h.id), h !== a && (h.__used = !0, h.__startIndex !== l && (h.__dirty = !0), h.__startIndex = l, h.incremental ? h.__drawIndex = -1 : h.__drawIndex = l, e(l), a = h), n.__dirty & se && !n.__inHover && (h.__dirty = !0, h.incremental && h.__drawIndex < 0 && (h.__drawIndex = l));
    }
    e(l), this.eachBuiltinLayer(function(f, v) {
      !f.__used && f.getElementCount() > 0 && (f.__dirty = !0, f.__startIndex = f.__endIndex = f.__drawIndex = 0), f.__dirty && f.__drawIndex < 0 && (f.__drawIndex = f.__startIndex);
    });
  }, r.prototype.clear = function() {
    return this.eachBuiltinLayer(this._clearLayer), this;
  }, r.prototype._clearLayer = function(t) {
    t.clear();
  }, r.prototype.setBackgroundColor = function(t) {
    this._backgroundColor = t, D(this._layers, function(e) {
      e.setUnpainted();
    });
  }, r.prototype.configLayer = function(t, e) {
    if (e) {
      var i = this._layerConfig;
      i[t] ? it(i[t], e, !0) : i[t] = e;
      for (var n = 0; n < this._zlevelList.length; n++) {
        var a = this._zlevelList[n];
        if (a === t || a === t + ls) {
          var o = this._layers[a];
          it(o, i[t], !0);
        }
      }
    }
  }, r.prototype.delLayer = function(t) {
    var e = this._layers, i = this._zlevelList, n = e[t];
    n && (n.dom.parentNode.removeChild(n.dom), delete e[t], i.splice(ot(i, t), 1));
  }, r.prototype.resize = function(t, e) {
    if (this._domRoot.style) {
      var i = this._domRoot;
      i.style.display = "none";
      var n = this._opts, a = this.root;
      if (t != null && (n.width = t), e != null && (n.height = e), t = $o(a, 0, n), e = $o(a, 1, n), i.style.display = "", this._width !== t || e !== this._height) {
        i.style.width = t + "px", i.style.height = e + "px";
        for (var o in this._layers)
          this._layers.hasOwnProperty(o) && this._layers[o].resize(t, e);
        this.refresh(!0);
      }
      this._width = t, this._height = e;
    } else {
      if (t == null || e == null)
        return;
      this._width = t, this._height = e, this.getLayer(vi).resize(t, e);
    }
    return this;
  }, r.prototype.clearLayer = function(t) {
    var e = this._layers[t];
    e && e.clear();
  }, r.prototype.dispose = function() {
    this.root.innerHTML = "", this.root = this.storage = this._domRoot = this._layers = null;
  }, r.prototype.getRenderedCanvas = function(t) {
    if (t = t || {}, this._singleCanvas && !this._compositeManually)
      return this._layers[vi].dom;
    var e = new Rh("image", this, t.pixelRatio || this.dpr);
    e.initContext(), e.clear(!1, t.backgroundColor || this._backgroundColor);
    var i = e.ctx;
    if (t.pixelRatio <= this.dpr) {
      this.refresh();
      var n = e.dom.width, a = e.dom.height;
      this.eachLayer(function(f) {
        f.__builtin__ ? i.drawImage(f.dom, 0, 0, n, a) : f.renderToCanvas && (i.save(), f.renderToCanvas(i), i.restore());
      });
    } else
      for (var o = {
        inHover: !1,
        viewWidth: this._width,
        viewHeight: this._height
      }, s = this.storage.getDisplayList(!0), l = 0, u = s.length; l < u; l++) {
        var h = s[l];
        bi(i, h, o, l === u - 1);
      }
    return e.dom;
  }, r.prototype.getWidth = function() {
    return this._width;
  }, r.prototype.getHeight = function() {
    return this._height;
  }, r;
}();
function Mk(r) {
  r.registerPainter("canvas", wk);
}
Ce([
  iI,
  _I,
  kP,
  oR,
  PR,
  _k,
  SR,
  pR,
  QR,
  Mk,
  E2
  // needed for labelLayout.hideOverlap
]);
const Tk = 10, Ck = 350, Ak = 500, Dk = 1e3, oy = ["mousemove", "mousedown", "mouseup", "click", "mouseover", "mouseout", "dblclick"];
function Lk(r, t, e = () => !1) {
  let i = "idle", n = 0, a = 0, o = 0, s = -1 / 0, l, u = !1;
  const h = (T) => {
    const A = r.getBoundingClientRect();
    return { x: T.clientX - A.left, y: T.clientY - A.top };
  }, f = (T, A, L) => {
    var C;
    const M = (C = t()) == null ? void 0 : C.getZr();
    M && M.handler.dispatch(T, {
      zrX: A,
      zrY: L,
      offsetX: A,
      offsetY: L,
      zrByTouch: !0,
      which: 1,
      preventDefault() {
      },
      stopPropagation() {
      }
    });
  }, v = (T, A) => {
    f("mousemove", T, A), u = !0;
  }, c = () => {
    var T;
    u && (u = !1, (T = t()) == null || T.dispatchAction({ type: "hideTip" }));
  }, d = () => {
    l !== void 0 && (clearTimeout(l), l = void 0);
  }, p = (T) => {
    if (T.stopPropagation(), s = Date.now(), d(), T.touches.length !== 1) {
      i = "multi", c();
      return;
    }
    const A = h(T.touches[0]);
    n = A.x, a = A.y, o = Date.now(), i = "pending", l = setTimeout(() => {
      l = void 0, i === "pending" && (i = "scrub", v(n, a));
    }, Ck);
  }, g = (T) => {
    if (T.stopPropagation(), s = Date.now(), i === "scrub") {
      T.cancelable && T.preventDefault();
      const A = h(T.touches[0]);
      e() ? v(n, A.y) : v(A.x, a);
    } else if (i === "pending") {
      const A = h(T.touches[0]);
      Math.hypot(A.x - n, A.y - a) > Tk && (i = "scroll", d(), c());
    }
  }, m = (T) => {
    T.stopPropagation(), s = Date.now(), d(), i === "pending" && Date.now() - o <= Ak && (v(n, a), f("mousedown", n, a), f("mouseup", n, a), f("click", n, a)), T.touches.length === 0 && (i = "idle");
  }, y = (T) => {
    T.stopPropagation(), s = Date.now(), d(), i === "scrub" && c(), i = "idle";
  }, _ = (T) => {
    Date.now() - s < Dk && T.stopPropagation();
  }, b = (T) => {
    T.composedPath().includes(r) || c();
  }, x = { capture: !0 }, S = { capture: !0, passive: !1 }, w = { capture: !0, passive: !0 };
  r.addEventListener("touchstart", p, w), r.addEventListener("touchmove", g, S), r.addEventListener("touchend", m, w), r.addEventListener("touchcancel", y, w);
  for (const T of oy) r.addEventListener(T, _, x);
  return document.addEventListener("touchstart", b, w), () => {
    d(), r.removeEventListener("touchstart", p, x), r.removeEventListener("touchmove", g, x), r.removeEventListener("touchend", m, x), r.removeEventListener("touchcancel", y, x);
    for (const T of oy) r.removeEventListener(T, _, x);
    document.removeEventListener("touchstart", b, x);
  };
}
const Ik = 56, sy = 8;
function Lb(r) {
  var a, o;
  const t = (r == null ? void 0 : r.height) ?? 220;
  if (r != null && r.compact) return t;
  const e = (a = r == null ? void 0 : r.tabs) != null && a.length ? 36 : r != null && r.title ? 30 : 0, i = r != null && r.series.some((s) => s.in_header || s.header_stats) ? 50 : 0, n = (o = r == null ? void 0 : r.cheapest) != null && o.footer ? 24 : 0;
  return 20 + e + i + t + n;
}
function Pk(r) {
  return Math.max(1, Math.ceil((Lb(r) + sy) / (Ik + sy)));
}
function Rk(r, t, e, i = "lowest", n) {
  const a = r.filter((f) => f[1] !== null && (!n || f[0] >= n.start && f[0] < n.end)).sort((f, v) => f[0] - v[0]);
  if (a.length < 2 || !(t > 0)) return null;
  const o = a.slice(1).map((f, v) => f[0] - a[v][0]).sort((f, v) => f - v), s = o[Math.floor(o.length / 2)], l = Math.max(1, Math.round(t * 36e5 / s)), u = a.findIndex(([f]) => f + s > e);
  if (u < 0) return null;
  let h = null;
  for (let f = u; f + l <= a.length; f++) {
    if (a[f + l - 1][0] - a[f][0] !== (l - 1) * s) continue;
    let v = 0;
    for (let d = f; d < f + l; d++) v += a[d][1];
    const c = v / l;
    (!h || (i === "lowest" ? c < h.avg : c > h.avg)) && (h = { start: a[f][0], end: a[f + l - 1][0] + s, avg: c, step: s });
  }
  return h;
}
const ly = {
  da: { lowest: "Billigste", highest: "Dyreste", hours: (r) => `${r} ${r === 1 ? "time" : "timer"}`, today: "i dag", tomorrow: "i morgen", at: "kl. ", avg: "gns." },
  en: { lowest: "Cheapest", highest: "Most expensive", hours: (r) => `${r} ${r === 1 ? "hour" : "hours"}`, today: "today", tomorrow: "tomorrow", at: "", avg: "avg" }
}, uy = (r) => String(r).padStart(2, "0"), hy = (r) => {
  const t = new Date(r);
  return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
};
function kk(r, t, e, i, n, a, o) {
  const s = (i ?? "en").split("-")[0], l = ly[s] ?? ly.en, u = Math.round((hy(r.start) - hy(n)) / 864e5), h = u === 0 ? l.today : u === 1 ? l.tomorrow : new Date(r.start).toLocaleDateString(s === "da" ? "da-DK" : "en-GB", { weekday: "long" }), f = new Date(r.start), v = new Date(r.end);
  return `${l[e]} ${l.hours(t)}: ${h} ${l.at}${uy(f.getHours())}–${uy(v.getHours())} · ${l.avg} ${a(r.avg)}${o ? ` ${o}` : ""}`;
}
const Ek = {
  "5minute": 3e5,
  hour: 36e5,
  day: 864e5,
  week: 6048e5,
  month: 2592e6
}, Ok = 12e4, Nk = 36e5;
function fy(r) {
  const t = typeof r == "number" ? r : typeof r == "string" && r.trim() !== "" ? Number(r) : NaN;
  return Number.isFinite(t) ? t : null;
}
function or(r, t) {
  return {
    source: t.source || r.source,
    stat_type: t.stat_type || r.stat_type,
    stat_period: t.stat_period || r.stat_period,
    group_by: t.group_by && t.group_by.minutes > 0 ? t.group_by : r.group_by && r.group_by.minutes > 0 ? r.group_by : void 0
  };
}
const Kf = (r, t) => `${r}|${t}`;
function Bk(r, t) {
  const e = or(r, t);
  return e.source === "statistics" ? `stat|${Kf(e.stat_type, e.stat_period)}|${t.entity}` : t.entity;
}
const zk = (r) => String(new Date(r).getHours()).padStart(2, "0"), cy = {
  get(r) {
    try {
      return window.localStorage.getItem(r);
    } catch {
      return null;
    }
  },
  set(r, t) {
    try {
      window.localStorage.setItem(r, t);
    } catch {
    }
  }
}, nl = class nl extends dn {
  constructor() {
    super(), this._themeKey = "", this._visible = !1, this._builtWidth = 0, this._dataKey = "", this._points = {}, this._raf = 0, this._seen = [], this._warnings = [], this._empty = !1, this._header = [], this._tab = 0;
  }
  // ---- Lovelace API ----
  setConfig(t) {
    this._config = Nh(t);
    const e = Number(cy.get(this._tabKey()));
    this._tab = Number.isInteger(e) && e >= 0 && e < this._config.tabs.length ? e : 0, this._restartData();
  }
  // ---- range tabs ----
  _tabKey() {
    const t = this._config;
    return `charmex-tab|${(t == null ? void 0 : t.title) ?? ""}|${(t == null ? void 0 : t.tabs.map((e) => e.label).join("|")) ?? ""}`;
  }
  /** The time span in use: the selected tab's, else the card's. */
  _span() {
    var e;
    const t = this._config;
    return ((e = t.tabs[this._tab]) == null ? void 0 : e.span) ?? t.span;
  }
  _selectTab(t) {
    t !== this._tab && (this._tab = t, cy.set(this._tabKey(), String(t)), this._restartDataIfNeeded(), this._scheduleRender());
  }
  _fmt() {
    var i, n, a;
    const t = ((i = this._hass) == null ? void 0 : i.locale) ?? { language: ((n = this._hass) == null ? void 0 : n.language) ?? "en" }, e = JSON.stringify(t);
    return ((a = this._fmtCache) == null ? void 0 : a.key) !== e && (this._fmtCache = { key: e, fmt: Ly(t) }), this._fmtCache.fmt;
  }
  set hass(t) {
    var a;
    const e = !this._hass;
    this._hass = t, e && this._restartDataIfNeeded();
    const i = ((a = this._config) == null ? void 0 : a.series.map((o) => t.states[o.entity])) ?? [], n = NS(t);
    (e || n !== this._themeKey || i.length !== this._seen.length || i.some((o, s) => o !== this._seen[s])) && (this._seen = i, this._themeKey = n, this._scheduleRender());
  }
  get hass() {
    return this._hass;
  }
  getCardSize() {
    return Math.ceil(Lb(this._config) / 50);
  }
  getGridOptions() {
    const t = this._config;
    return { rows: Pk(t), columns: 12, min_rows: 1 };
  }
  static getStubConfig(t) {
    const e = Object.values((t == null ? void 0 : t.states) ?? {}).filter((i) => i.entity_id.startsWith("sensor.") && fy(i.state) !== null).map((i) => i.entity_id);
    return jb(e);
  }
  static getConfigElement() {
    return document.createElement("charmex-card-editor");
  }
  // ---- lifecycle ----
  connectedCallback() {
    super.connectedCallback(), this._io = new IntersectionObserver((t) => {
      t.some((i) => i.isIntersecting) && !this._visible && (this._visible = !0, this._restartDataIfNeeded(), this._scheduleRender());
    }), this._io.observe(this);
  }
  disconnectedCallback() {
    var t, e, i, n;
    super.disconnectedCallback(), (t = this._io) == null || t.disconnect(), (e = this._ro) == null || e.disconnect(), this._stopData(), this._dataKey = "", this._visible = !1, cancelAnimationFrame(this._raf), (i = this._untouch) == null || i.call(this), this._untouch = void 0, (n = this._chart) == null || n.dispose(), this._chart = void 0;
  }
  firstUpdated() {
    const t = this.renderRoot.querySelector("#chart");
    t && (this._ro = new ResizeObserver(() => {
      t.clientWidth === 0 || t.clientHeight === 0 || (this._chart ? (this._chart.resize(), t.clientWidth !== this._builtWidth && this._scheduleRender()) : this._scheduleRender());
    }), this._ro.observe(t));
  }
  updated(t) {
    t.has("_config") && this._scheduleRender();
  }
  // ---- data ----
  _key() {
    const t = this._config;
    return t ? JSON.stringify([
      this._span(),
      t.series.map((e) => {
        const i = or(t, e);
        return [e.entity, e.attribute ?? "", i.source, i.source === "statistics" ? Kf(i.stat_type, i.stat_period) : ""];
      })
    ]) : "";
  }
  _restartData() {
    this._dataKey = "", this._restartDataIfNeeded();
  }
  _restartDataIfNeeded() {
    const t = this._config;
    if (!t || !this._hass || !this._visible) return;
    const e = this._key();
    if (e === this._dataKey) return;
    this._dataKey = e, this._stopData(), this._points = {}, this._dataError = void 0;
    const i = new Set(t.series.map((n) => or(t, n).source));
    i.has("statistics") && this._loadStatistics(), i.has("history") && this._subscribeHistory();
  }
  _stopData() {
    this._unsub && (this._unsub().catch(() => {
    }), this._unsub = void 0), clearTimeout(this._statsTimer);
  }
  _entityIds(t) {
    const e = this._config;
    return [...new Set(e.series.filter((i) => or(e, i).source === t).map((i) => i.entity).filter(Boolean))];
  }
  async _subscribeHistory() {
    const t = this._config, e = this._dataKey, { start: i, end: n } = Wl(this._span(), /* @__PURE__ */ new Date()), a = n.getTime() < Date.now() ? n : void 0, o = {};
    for (const s of t.series) s.attribute && or(t, s).source === "history" && (o[s.entity] = s.attribute);
    try {
      const s = await aS(
        this._hass.connection,
        this._entityIds("history"),
        i,
        a,
        Object.keys(o).length > 0,
        (l) => {
          this._points = { ...this._points, ...l }, this._scheduleRender();
        },
        o
      );
      e !== this._dataKey ? s() : this._unsub = s;
    } catch (s) {
      this._dataError = `History: ${s.message ?? s}`, this._warnings = [this._dataError];
    }
  }
  async _loadStatistics() {
    const t = this._config, e = this._dataKey, { start: i, end: n } = Wl(this._span(), /* @__PURE__ */ new Date()), a = /* @__PURE__ */ new Map();
    for (const u of t.series) {
      const h = or(t, u);
      if (h.source !== "statistics" || !u.entity) continue;
      const f = Kf(h.stat_type, h.stat_period);
      a.has(f) || a.set(f, { type: h.stat_type, period: h.stat_period, ids: /* @__PURE__ */ new Set() }), a.get(f).ids.add(u.entity);
    }
    try {
      const u = await Promise.all([...a.entries()].map(async ([h, f]) => {
        const v = await oS(this._hass.connection, [...f.ids], i, n, f.period, f.type);
        return Object.entries(v).map(([c, d]) => [`stat|${h}|${c}`, d]);
      }));
      if (e !== this._dataKey) return;
      this._dataError = void 0, this._points = { ...this._points, ...Object.fromEntries(u.flat()) }, this._scheduleRender();
    } catch (u) {
      this._dataError = `Statistics: ${u.message ?? u}`, this._warnings = [this._dataError];
    }
    const o = Math.min(...[...a.values()].map((u) => Ek[u.period])), s = Date.now(), l = Math.min(o - s % o + Ok, Nk);
    clearTimeout(this._statsTimer), this._statsTimer = setTimeout(() => {
      e === this._dataKey && this._loadStatistics();
    }, l);
  }
  /** Current value of a series' entity (or its attribute). */
  _stateValue(t) {
    var i;
    const e = (i = this._hass) == null ? void 0 : i.states[t.entity];
    return e ? fy(t.attribute ? e.attributes[t.attribute] : e.state) : null;
  }
  /** Points for sources read straight from the current state (live, attribute list). */
  _statePoints(t, e) {
    var n;
    const i = (n = this._hass) == null ? void 0 : n.states[t.entity];
    return i ? e === "attribute_list" ? fS(i.attributes, t.list_attributes || t.attribute || "", t.time_key, t.value_key) : [[Date.now(), this._stateValue(t)]] : [];
  }
  _isBar(t) {
    const e = this._config;
    return e.chart === "bar" || e.chart === "hbar" || e.chart === "mixed" && t.type === "bar";
  }
  // ---- render ----
  _scheduleRender() {
    this._raf || (this._raf = requestAnimationFrame(() => {
      this._raf = 0, this._renderChart();
    }));
  }
  /**
   * Header values follow the chart's colours: the threshold colour of each value (the series' own scale when it is
   * drawn with thresholds, else the scale of the first thresholded series in the chart). `header_color` overrides.
   */
  _buildHeader(t, e, i, n, a) {
    const o = (h) => (h ?? []).map((f) => f[1]).filter((f) => f !== null), s = t.series.findIndex((h) => h.in_chart && !this._isMissing(h.entity) && (h.thresholds ?? t.thresholds)), l = s < 0 ? void 0 : oc(t.series[s].thresholds ?? t.thresholds, o(i[s])), u = [];
    for (const { s: h, pts: f, sName: v, sColor: c, fmtH: d } of e) {
      const p = xS(h, o(f), t.thresholds, l), g = (m) => SS(m, h.header_color, p, c);
      if (h.in_header) {
        const m = h.header_value === "state" ? this._stateValue(h) : null, y = h.header_value === "state" && m !== null ? m * h.multiply + h.offset : dS(f, h.header_value);
        u.push({ name: v, value: y === null ? "–" : d(y), unit: h.unit || a(h.entity), color: g(y) });
      }
      if (h.header_stats) {
        const m = gS(f), y = (_, b, x) => ({
          value: b === void 0 ? "–" : d(b),
          time: x && _ && h.header_stat_times ? zk(_[0]) : void 0,
          color: g(b)
        });
        u.push({
          name: v,
          value: "",
          unit: n(h),
          color: h.header_color ?? c,
          stats: { min: y(m == null ? void 0 : m.min, m == null ? void 0 : m.min[1], !0), avg: y(void 0, m == null ? void 0 : m.avg, !1), max: y(m == null ? void 0 : m.max, m == null ? void 0 : m.max[1], !0) }
        });
      }
    }
    return u;
  }
  _isMissing(t) {
    var e;
    return t ? t.includes(":") ? !1 : !((e = this._hass) != null && e.states[t]) : !0;
  }
  _renderChart() {
    var T, A, L;
    if (!this._config || !this._hass || !this._visible || this._config.series.length === 0) return;
    const t = this.renderRoot.querySelector("#chart");
    if (!t || t.clientWidth === 0 || t.clientHeight === 0) return;
    const e = OS(this.renderRoot);
    let i, n;
    try {
      i = Bh(this._config, e), n = yS(this), n = { ...n, palette: n.palette.map(e) };
    } finally {
      e.dispose();
    }
    this._chart || (this._chart = QD(t, void 0, { renderer: "canvas" }), this._untouch = Lk(t, () => this._chart, () => {
      var M;
      return ((M = this._config) == null ? void 0 : M.chart) === "hbar";
    }));
    const a = Date.now(), { start: o, end: s } = Wl(this._span(), new Date(a)), l = this._fmt(), u = i.series.map((M, C) => [M, C]).filter(([M]) => M.in_chart && !this._isMissing(M.entity)), h = i.cheapest ? (T = u[Math.min(i.cheapest.series, u.length - 1)]) == null ? void 0 : T[1] : void 0;
    let f = null;
    const v = (M) => M.unit || i.y_axes[M.y_axis].unit || m(M.entity), d = i.series.every((M) => or(i, M).source === "live") ? void 0 : { start: o.getTime(), end: s.getTime() }, p = [], g = [], m = (M) => {
      var C;
      return (C = this._hass.states[M]) == null ? void 0 : C.attributes.unit_of_measurement;
    }, y = i.series.map((M, C) => {
      var Y;
      if (this._isMissing(M.entity)) return { entity: M.entity, points: [], missing: !0 };
      const I = or(i, M);
      let P = I.source === "live" || I.source === "attribute_list" ? this._statePoints(M, I.source) : this._points[Bk(i, M)] ?? [];
      if (C === h && i.cheapest) {
        const V = Ev(I.group_by ? kv(P, I.group_by.minutes, I.group_by.func) : P, M.multiply, M.offset);
        f = Rk(V, i.cheapest.hours, a, i.cheapest.find, d);
      }
      I.source === "history" ? P = rS(P, d.start, d.end) : d && I.source !== "live" && (P = P.filter(([V]) => V >= d.start && V < d.end)), I.group_by && (P = kv(P, I.group_by.minutes, I.group_by.func)), P = Ev(P, M.multiply, M.offset);
      const R = I.group_by ? { minutes: I.group_by.minutes } : I.source === "statistics" ? { period: I.stat_period } : I.source === "attribute_list" ? cS(P) : void 0;
      if (M.average_line) {
        const V = pS(P, a, R);
        P = V === null || !d ? [] : [[d.start, V], [d.end, V]];
      }
      const k = M.name || ((Y = this._hass.states[M.entity]) == null ? void 0 : Y.attributes.friendly_name) || M.entity, F = M.color ?? n.palette[C % 8], N = (V) => l(V, M.decimals ?? MS(V));
      g[C] = P, (M.in_header || M.header_stats) && p.push({ s: M, i: C, pts: P, sName: k, sColor: F, fmtH: N });
      const E = i.series.some((V) => V.type === "bar");
      return R && !M.average_line && mS(i.chart, M.type, E) && (P = vS(P, R)), { entity: M.entity, points: P };
    }), _ = this._buildHeader(i, p, g, v, m);
    JSON.stringify(_) !== JSON.stringify(this._header) && (this._header = _);
    let b;
    if ((A = i.cheapest) != null && A.footer && f && h !== void 0) {
      const M = i.series[h], C = M.thresholds ?? i.thresholds, I = C != null && C.stops.length ? [...C.stops].sort((R, k) => R.value - k.value)[0].color : M.color ?? n.palette[h % 8];
      b = {
        text: kk(
          f,
          i.cheapest.hours,
          i.cheapest.find,
          ((L = this._hass.locale) == null ? void 0 : L.language) ?? this._hass.language,
          a,
          (R) => l(R, M.decimals ?? 2),
          v(M)
        ),
        color: I
      };
    }
    JSON.stringify(b) !== JSON.stringify(this._footer) && (this._footer = b);
    const x = {
      ...i,
      series: i.series.map((M) => {
        var C;
        return {
          ...M,
          name: M.name || ((C = this._hass.states[M.entity]) == null ? void 0 : C.attributes.friendly_name) || M.entity
        };
      })
    }, S = ES(x, y, n, m, d, a, { fmt: l, window: f, width: t.clientWidth });
    this._builtWidth = t.clientWidth, this._chart.setOption(S.option, { notMerge: !0 });
    const w = Object.keys(this._points).length > 0 || i.series.every((M) => ["live", "attribute_list"].includes(or(i, M).source));
    this._empty = S.empty && w && i.series.some((M) => M.in_chart), this._warnings = this._dataError ? [this._dataError, ...S.warnings] : S.warnings;
  }
  render() {
    const t = this._config;
    if (!t) return at;
    const e = t.series.length === 0;
    return nt`
      <ha-card class=${t.compact ? "compact" : ""}>
        ${t.title || t.tabs.length ? nt`<div class="top">
          ${t.title ? nt`<div class="title">${t.title}</div>` : at}
          ${t.tabs.length ? nt`<div class="tabs" role="tablist">${t.tabs.map((i, n) => nt`<button role="tab"
            class=${n === this._tab ? "on" : ""} aria-selected=${n === this._tab} @click=${() => this._selectTab(n)}>${i.label}</button>`)}</div>` : at}
        </div>` : at}
        ${this._header.length ? nt`<div class="header">${this._header.map((i) => nt`<div class="hv">
          ${i.stats ? nt`<div class="num stats">
              <span style="color:${i.stats.min.color}">▼ ${i.stats.min.value}${i.stats.min.time ? nt`<small>${i.stats.min.time}</small>` : at}</span>
              <span style="color:${i.stats.avg.color}">Ø ${i.stats.avg.value}</span>
              <span style="color:${i.stats.max.color}">▲ ${i.stats.max.value}${i.stats.max.time ? nt`<small>${i.stats.max.time}</small>` : at}</span>
              ${i.unit ? nt`<span class="unit">${i.unit}</span>` : at}</div>` : nt`<div class="num" style="color:${i.color}">${i.value}${i.unit ? nt`<span class="unit">${i.unit}</span>` : at}</div>`}
          <div class="hname">${i.name}</div></div>`)}</div>` : at}
        <div class="wrap" style="flex-basis:${t.height}px">
          <div id="chart"></div>
          ${e ? nt`<div class="overlay">Add a series in the editor</div>` : at}
          ${!e && this._empty ? nt`<div class="overlay">No data</div>` : at}
        </div>
        ${this._footer ? nt`<div class="footer"><span class="fdot" style="background:${this._footer.color}"></span>${this._footer.text}</div>` : at}
        ${this._warnings.length ? nt`<div class="warnings">${this._warnings.map((i) => nt`<span class="chip">⚠ ${i}</span>`)}</div>` : at}
      </ha-card>
    `;
  }
};
nl.properties = {
  _config: { state: !0 },
  _warnings: { state: !0 },
  _empty: { state: !0 },
  _header: { state: !0 },
  _tab: { state: !0 },
  _footer: { state: !0 }
}, nl.styles = _y`
    :host { display: block; height: 100%; }
    ha-card { overflow: hidden; padding: 12px 12px 8px; box-sizing: border-box; height: 100%; display: flex; flex-direction: column; }
    .top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px 12px; padding: 0 4px 8px; }
    .title { font-size: 16px; font-weight: 600; color: var(--primary-text-color); }
    .tabs { display: flex; gap: 2px; padding: 2px; border-radius: 999px; background: var(--ha-color-fill-neutral-quiet-resting, rgba(255,255,255,.06)); margin-left: auto; }
    .tabs button {
      border: none; background: none; font: inherit; font-size: 12px; font-weight: 500; color: var(--secondary-text-color);
      padding: 4px 12px; border-radius: 999px; cursor: pointer; white-space: nowrap;
    }
    .tabs button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .stats { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 14px; }
    .stats small { font-size: 11px; font-weight: 500; margin-left: 3px; color: var(--secondary-text-color); }
    .footer { display: flex; align-items: center; gap: 6px; font-size: 12px; color: var(--secondary-text-color); padding: 6px 4px 0; }
    .fdot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .header { display: flex; flex-wrap: wrap; gap: 4px 20px; padding: 0 4px 8px; }
    .hv { min-width: 0; }
    .num { font-size: 22px; font-weight: 600; line-height: 1.2; white-space: nowrap; }
    .unit { font-size: 13px; font-weight: 500; margin-left: 3px; opacity: .8; }
    .hname { font-size: 12px; color: var(--secondary-text-color); white-space: nowrap; }
    /* Themes style ha-card through these variables; !important beats ha-card's own :host and inline styles. */
    ha-card.compact {
      --ha-card-background: transparent; --card-background-color: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0;
      background: transparent !important; box-shadow: none !important; border: none !important; border-radius: 0; padding: 0;
    }
    /* Compact (sparkline) cards float the header over the chart's top-right corner, like mini-graph, so it adds no height. */
    ha-card.compact { position: relative; }
    ha-card.compact .header { position: absolute; top: 0; right: 6px; z-index: 1; padding: 0; justify-content: flex-end; pointer-events: none; }
    ha-card.compact .num { font-size: 14px; }
    ha-card.compact .unit { font-size: 11px; }
    ha-card.compact .hname { display: none; }
    .wrap { position: relative; width: 100%; flex: 1 1 auto; min-height: 60px; } /* basis = configured height; grows to fill a taller grid cell, shrinks (to 60px) rather than push rows below out of a shorter one */
    #chart { position: absolute; inset: 0; -webkit-touch-callout: none; -webkit-user-select: none; user-select: none; }
    .overlay {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      color: var(--secondary-text-color); font-size: 14px; pointer-events: none;
    }
    .warnings { display: flex; flex-wrap: wrap; gap: 6px; padding: 6px 4px 0; }
    .chip {
      font-size: 12px; color: var(--ha-color-on-warning-normal, #ffcd80);
      background: var(--ha-color-fill-warning-quiet-resting, rgba(255,183,77,.12));
      border-radius: 10px; padding: 2px 8px;
    }
  `;
let Qf = nl;
const Yt = (r, t = "dropdown") => ({
  select: { mode: t, options: r.map(([e, i]) => ({ value: e, label: i })) }
}), xi = (r, t, e, i = "slider", n) => ({
  number: { min: r, max: t, step: e, mode: i, ...n ? { unit_of_measurement: n } : {} }
}), jt = (r = "any") => ({ number: { mode: "box", step: r } }), kh = { text: { type: "color" } }, Rt = { boolean: {} }, vr = { text: {} }, Fk = [
  ["history", "History"],
  ["statistics", "Long-term statistics"],
  ["live", "Live state"],
  ["attribute_list", "Attribute list (forecast/price lists)"]
], Vk = [["mean", "Mean"], ["min", "Min"], ["max", "Max"], ["sum", "Sum"], ["state", "State"], ["change", "Change"]], Hk = [["5minute", "5 minutes"], ["hour", "Hour"], ["day", "Day"], ["week", "Week"], ["month", "Month"]], $k = [["avg", "Average"], ["min", "Min"], ["max", "Max"], ["sum", "Sum"], ["first", "First"], ["last", "Last"], ["delta", "Change (delta)"]], Gk = () => ({
  name: "group_by",
  type: "expandable",
  title: "Group by",
  schema: [
    {
      name: "",
      type: "grid",
      schema: [
        { name: "minutes", selector: jt(1) },
        { name: "func", selector: Yt($k) }
      ]
    }
  ]
});
function Ib() {
  return [
    {
      name: "",
      type: "grid",
      schema: [
        { name: "hours", selector: jt(1) },
        { name: "days", selector: jt(1) },
        { name: "months", selector: jt(1) }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "start", selector: Yt([["", "Rolling window"], ["hour", "Start of this hour"], ["day", "Start of day"], ["week", "Start of week"], ["month", "Start of month"], ["year", "Start of year"]]) },
        { name: "end", selector: Yt([["", "Now"], ["hour", "End of this hour"], ["day", "End of today"], ["month", "End of this month"]]) }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "offset_hours", selector: jt(1) },
        { name: "offset_days", selector: jt(1) },
        { name: "offset_months", selector: jt(1) }
      ]
    }
  ];
}
function Wk() {
  const r = (i, n) => ({ name: "", type: "expandable", title: i, schema: n }), t = (...i) => ({ name: "", type: "grid", schema: i }), e = [
    { name: "title", selector: vr },
    t({ name: "chart", selector: Yt([["area", "Area"], ["line", "Line"], ["bar", "Bar"], ["hbar", "Horizontal bar"], ["mixed", "Mixed line + bar"]]) }),
    r("Size and layout", [
      t(
        { name: "height", selector: xi(100, 600, 10, "slider", "px") },
        { name: "bar_gap", selector: xi(0, 80, 5, "slider", "%") }
      ),
      t(
        { name: "legend", selector: Yt([["bottom", "Bottom"], ["top", "Top"], ["none", "Hidden"]]) },
        { name: "tooltip", selector: Rt }
      ),
      { name: "compact", selector: Rt }
    ]),
    { name: "span", type: "expandable", title: "Time span", schema: Ib() }
  ];
  return e.push(
    r("Now and midnight", [
      t({ name: "now_line", selector: Rt }, { name: "now_label", selector: vr }),
      t({ name: "now_badge", selector: Rt }, { name: "day_lines", selector: Rt })
    ]),
    {
      name: "markers",
      type: "expandable",
      title: "Min / max",
      schema: [t(
        { name: "max", title: "Max bubble (pin)", selector: Rt },
        { name: "min", title: "Min bubble (pin)", selector: Rt },
        { name: "values", title: "Min/max values (text)", selector: Rt },
        { name: "avg", title: "Average line", selector: Rt }
      )]
    },
    {
      name: "cheapest",
      type: "expandable",
      title: "Cheapest window",
      schema: [
        t(
          { name: "hours", selector: jt(1) },
          { name: "series", selector: jt(1) },
          { name: "find", selector: Yt([["lowest", "Lowest average"], ["highest", "Highest average"]]) }
        ),
        t({ name: "marker", selector: Rt }, { name: "footer", selector: Rt })
      ]
    }
  ), e;
}
function Uk(r, t = "history") {
  const e = [
    { name: "entity", selector: { entity: {} }, required: !0 },
    { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
    { name: "name", selector: vr },
    Yk(t),
    {
      name: "",
      type: "grid",
      schema: [
        { name: "color", selector: kh },
        { name: "gradient", selector: kh }
      ]
    }
  ];
  return e.push({
    name: "draw",
    selector: Yt(r === "mixed" ? [["line", "Line"], ["bar", "Bar"], ["none", "Header only"]] : [["chart", "In chart"], ["none", "Header only"]])
  }), e.push(
    { name: "curve", selector: Yt([["smooth", "Smooth"], ["straight", "Straight"], ["step", "Step"]]) },
    { name: "width", selector: xi(0, 8, 0.5) },
    { name: "glow", selector: xi(0, 20, 1) },
    { name: "fill", selector: xi(0, 1, 0.05) },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "y_axis", selector: Yt([["left", "Left"], ["right", "Right"]]) },
        { name: "stack", selector: vr }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "multiply", selector: jt() },
        { name: "offset", selector: jt() }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "show_legend", selector: Rt },
        { name: "show_tooltip", selector: Rt }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "labels", selector: Yt([["none", "None"], ["all", "All points"], ["minmax", "Min and max only"]]) },
        { name: "label_direction", selector: Yt([["auto", "Auto (vertical when narrow)"], ["horizontal", "Horizontal"], ["vertical", "Vertical"]]) },
        { name: "dash", selector: jt(1) },
        { name: "decimals", selector: xi(0, 4, 1, "box") },
        { name: "unit", selector: vr }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "in_header", selector: Rt },
        { name: "average_line", selector: Rt }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "header_stats", selector: Rt },
        { name: "header_stat_times", selector: Rt },
        { name: "header_color", selector: kh }
      ]
    },
    {
      name: "header_value",
      selector: Yt([
        ["state", "Current state"],
        ["last", "Last point"],
        ["sum", "Sum"],
        ["avg", "Average"],
        ["min", "Min"],
        ["max", "Max"],
        ["delta", "Change (last - first)"]
      ])
    }
  ), e;
}
function Yk(r) {
  const t = [{ name: "source", selector: Yt(Fk) }];
  return r === "statistics" && t.push({
    name: "",
    type: "grid",
    schema: [
      { name: "stat_type", selector: Yt(Vk) },
      { name: "stat_period", selector: Yt(Hk) }
    ]
  }), r === "attribute_list" && t.push(
    { name: "list_attributes", selector: vr },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "time_key", selector: vr },
        { name: "value_key", selector: vr }
      ]
    }
  ), t.push(Gk()), { name: "", type: "expandable", title: "Data source", schema: t };
}
function Eh(r) {
  return {
    name: r,
    type: "expandable",
    title: r === "left" ? "Left y-axis" : "Right y-axis",
    schema: [
      {
        name: "",
        type: "grid",
        schema: [
          { name: "min", selector: jt() },
          { name: "max", selector: jt() },
          { name: "unit", selector: vr },
          { name: "decimals", selector: xi(0, 4, 1, "box") }
        ]
      },
      { name: "show", selector: Rt }
    ]
  };
}
function Xk(r) {
  return r ? [Eh("left"), Eh("right")] : [Eh("left")];
}
function Zk(r, t) {
  return { ...r, tabs: t };
}
const vy = (r) => !!r && r.minutes > 0;
function gv(r, t) {
  const e = {
    source: r.source || t.source,
    stat_type: r.stat_type || t.stat_type,
    stat_period: r.stat_period || t.stat_period
  }, i = vy(r.group_by) ? r.group_by : vy(t.group_by) ? t.group_by : void 0;
  return i && (e.group_by = i), e;
}
function qk(r, t, e = {}) {
  const i = r.in_chart ? t === "mixed" ? r.type ?? "line" : "chart" : "none";
  return { ...r, ...gv(r, e), draw: i };
}
function dy(r) {
  const t = r.series.map((i) => {
    const n = gv(i, r), a = { ...i, source: n.source, stat_type: n.stat_type, stat_period: n.stat_period };
    return n.group_by ? a.group_by = n.group_by : delete a.group_by, a;
  }), e = { ...r, series: t };
  return delete e.group_by, e;
}
function Kk(r, t) {
  const { draw: e, ...i } = r, n = { ...i, in_chart: e !== "none" };
  return t === "mixed" && (e === "line" || e === "bar") && (n.type = e), n;
}
function py(r, t, e) {
  return { ...r, series: r.series.map((i, n) => n === t ? { ...i, ...e } : i) };
}
function Qk(r, t) {
  const e = gv(r.series[0] ?? {}, r);
  return { ...r, series: [...r.series, Ty({ entity: t, source: e.source, stat_type: e.stat_type, stat_period: e.stat_period })] };
}
function jk(r, t) {
  return { ...r, series: r.series.filter((e, i) => i !== t) };
}
function Jk(r, t, e) {
  if (e < 0 || e >= r.series.length || t === e) return r;
  const i = [...r.series], [n] = i.splice(t, 1);
  return i.splice(e, 0, n), { ...r, series: i };
}
function tE(r, t) {
  if (t.length !== 0)
    return { mode: (r == null ? void 0 : r.mode) ?? "step", stops: t, ...r != null && r.relative ? { relative: !0 } : {} };
}
function jf(r) {
  if (Array.isArray(r)) return r.map((e) => jf(e));
  if (r === null || typeof r != "object") return r;
  const t = {};
  for (const [e, i] of Object.entries(r)) {
    if (i === "" || i === void 0 || i === null) continue;
    const n = jf(i);
    n && typeof n == "object" && !Array.isArray(n) && Object.keys(n).length === 0 || (t[e] = n);
  }
  return t;
}
const eE = [["chart", "Chart"], ["series", "Series"], ["axes", "Axes"], ["colours", "Colours"]], rE = {
  title: "Title",
  chart: "Chart type",
  source: "Source",
  height: "Height",
  hours: "Hours",
  days: "Days",
  start: "Start at",
  offset_hours: "Offset (hours, -24 = yesterday)",
  stat_type: "Statistic",
  stat_period: "Period",
  minutes: "Bucket (minutes, 0 = off)",
  func: "Function",
  legend: "Legend",
  tooltip: "Tooltip",
  entity: "Entity",
  attribute: "Attribute (optional)",
  name: "Name",
  color: "Colour",
  gradient: "Gradient to",
  type: "Draw as",
  draw: "Draw as",
  curve: "Curve",
  width: "Line width",
  glow: "Glow",
  fill: "Fill opacity",
  y_axis: "Y-axis",
  stack: "Stack group",
  multiply: "Multiply by",
  offset: "Add",
  show_legend: "In legend",
  show_tooltip: "In tooltip",
  min: "Min",
  max: "Max",
  unit: "Unit",
  decimals: "Decimals",
  show: "Show axis",
  avg: "Average",
  months: "Months",
  end: "End at",
  offset_days: "Offset (days)",
  offset_months: "Offset (months, -12 = last year)",
  now_line: "Now line",
  now_label: "Now label",
  compact: "Compact (sparkline)",
  list_attributes: "List attributes (comma separated)",
  time_key: "Time key (auto)",
  value_key: "Value key (auto)",
  labels: "Value labels",
  label_direction: "Label direction (bars)",
  bar_gap: "Gap between bars",
  dash: "Dash length (0 = solid)",
  in_chart: "Show in chart",
  in_header: "Show in header",
  header_value: "Header value",
  average_line: "Average line (completed buckets)",
  now_badge: "Now badge (value pill above the current bar)",
  day_lines: "Midnight lines",
  header_stats: "Header ▼ min · Ø avg · ▲ max",
  header_stat_times: "Show hour of min/max",
  header_color: "Header colour (empty = follow chart)",
  series: "Series (0 = first in chart)",
  find: "Find",
  marker: "Dashes under the bars",
  footer: "Footer sentence"
};
let gy;
function iE() {
  return customElements.get("ha-form") && customElements.get("ha-entity-picker") ? Promise.resolve() : (gy ?? (gy = (async () => {
    var i, n;
    const r = window;
    if (!r.loadCardHelpers) return;
    const e = await (await r.loadCardHelpers()).createCardElement({ type: "entities", entities: [] });
    await ((n = (i = e == null ? void 0 : e.constructor) == null ? void 0 : i.getConfigElement) == null ? void 0 : n.call(i)), await customElements.whenDefined("ha-form");
  })().catch(() => {
  })), gy);
}
const al = class al extends dn {
  constructor() {
    super(), this._label = (t) => t.title ?? rE[t.name] ?? t.name, this._tab = "chart", this._open = -1, this._ready = !!customElements.get("ha-form");
  }
  setConfig(t) {
    this._config = Nh(t);
  }
  connectedCallback() {
    super.connectedCallback(), this._ready || iE().then(() => {
      this._ready = !!customElements.get("ha-form");
    });
  }
  _emit(t) {
    const e = Nh(jf(t));
    this._config = e, this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: e }, bubbles: !0, composed: !0 }));
  }
  _form(t, e, i) {
    return nt`<ha-form
      .hass=${this.hass}
      .data=${t}
      .schema=${e}
      .computeLabel=${this._label}
      @value-changed=${(n) => {
      n.stopPropagation(), i(n.detail.value);
    }}
    ></ha-form>`;
  }
  render() {
    const t = this._config;
    return t ? nt`
      <div class="tabs" role="tablist">
        ${eE.map(([e, i]) => nt`<button
          role="tab" class=${this._tab === e ? "active" : ""} aria-selected=${this._tab === e}
          @click=${() => this._tab = e}>${i}</button>`)}
      </div>
      <div class="body">
        ${this._ready ? this._renderTab(t) : nt`<div class="hint">Loading editor…</div>`}
      </div>
    ` : at;
  }
  _renderTab(t) {
    switch (this._tab) {
      case "chart":
        return nt`${this._form(t, Wk(), (e) => this._emit({ ...t, ...e }))}
          <ha-expansion-panel outlined .header=${t.tabs.length ? `Range tabs (${t.tabs.length})` : "Range tabs"}>
            <div class="fold">
              <p class="hint">Buttons above the chart that switch the time span. The first tab is used until one is picked.</p>
              ${this._tabsEditor(t)}
            </div>
          </ha-expansion-panel>`;
      case "series":
        return this._renderSeries(t);
      case "axes":
        return this._form(
          t.y_axes,
          Xk(t.series.some((e) => e.y_axis === "right")),
          (e) => this._emit({ ...t, y_axes: { ...t.y_axes, ...e } })
        );
      case "colours":
        return this._renderColours(t);
    }
  }
  _renderSeries(t) {
    return nt`
      ${t.series.length === 0 ? nt`<div class="hint">No series yet. Pick an entity below.</div>` : at}
      ${t.series.map((e, i) => {
      var o, s;
      const n = e.color ?? ca[i % ca.length], a = this._open === i;
      return nt`
          <div class="row ${a ? "open" : ""}">
            <button class="row-head" @click=${() => this._open = a ? -1 : i} aria-expanded=${a}>
              <span class="dot" style="background:${n}"></span>
              <span class="row-name">${e.name || ((s = (o = this.hass) == null ? void 0 : o.states[e.entity]) == null ? void 0 : s.attributes.friendly_name) || e.entity || "(no entity)"}</span>
              <span class="row-sub">${e.entity}</span>
            </button>
            <button class="icon" title="Move up" ?disabled=${i === 0} @click=${() => this._move(i, i - 1)}>↑</button>
            <button class="icon" title="Move down" ?disabled=${i === t.series.length - 1} @click=${() => this._move(i, i + 1)}>↓</button>
            <button class="icon" title="Remove" @click=${() => {
        this._open = -1, this._emit(jk(t, i));
      }}>✕</button>
          </div>
          ${a ? nt`<div class="panel">
            ${this._form(qk(e, t.chart, t), Uk(t.chart, e.source || t.source), (l) => this._emit(py(dy(t), i, Kk(l, t.chart))))}
            <h4>Series thresholds</h4>
            ${this._stopsEditor(e.thresholds, (l) => this._emit(py(t, i, { thresholds: l })))}
          </div>` : at}
        `;
    })}
      <div class="add">
        ${this._form({ add: "" }, [{ name: "add", selector: { entity: {} } }], (e) => {
      e.add && (this._open = t.series.length, this._emit(Qk(dy(t), e.add)));
    })}
      </div>
    `;
  }
  _move(t, e) {
    const i = this._config;
    this._open === t && (this._open = e), this._emit(Jk(i, t, e));
  }
  _renderColours(t) {
    return nt`
      <h4>Thresholds (all series)</h4>
      <p class="hint">Colour by value. Series thresholds (Series tab) override these.</p>
      ${this._stopsEditor(t.thresholds, (e) => this._emit({ ...t, thresholds: e }))}
      <h4>Reference lines</h4>
      ${this._annotationsEditor(t)}
    `;
  }
  _stopsEditor(t, e) {
    const i = (t == null ? void 0 : t.stops) ?? [], n = (a) => e(tE(t, a));
    return nt`
      <div class="list">
        ${i.length ? nt`<label class="inline">Mode
          <select .value=${(t == null ? void 0 : t.mode) ?? "step"} @change=${(a) => e({ mode: a.target.value, stops: i })}>
            <option value="step">Step (hard colour bands)</option>
            <option value="gradient">Gradient (blend between stops)</option>
          </select></label>
          <label class="inline"><input type="checkbox" .checked=${!!(t != null && t.relative)} @change=${(a) => e({ mode: (t == null ? void 0 : t.mode) ?? "step", stops: i, ...a.target.checked ? { relative: !0 } : {} })}>
            Relative to the data's range (values are %, 0 = lowest, 100 = highest)</label>` : at}
        ${i.map((a, o) => nt`<div class="line">
          <label>${t != null && t.relative ? "From %" : "From value"} <input type="number" step="any" .value=${String(a.value)}
            @change=${(s) => n(i.map((l, u) => u === o ? { ...l, value: Number(s.target.value) } : l))}></label>
          <label>Colour <input type="color" .value=${a.color}
            @change=${(s) => n(i.map((l, u) => u === o ? { ...l, color: s.target.value } : l))}></label>
          <button class="icon" title="Remove stop" @click=${() => n(i.filter((s, l) => l !== o))}>✕</button>
        </div>`)}
        <button class="add-btn" @click=${() => {
      const a = i[i.length - 1];
      n([...i, { value: a ? a.value + 10 : 0, color: ca[i.length % ca.length] }]);
    }}>+ Add colour stop</button>
      </div>
    `;
  }
  _tabsEditor(t) {
    const e = t.tabs, i = (o) => this._emit(Zk(t, o)), n = (o, s) => i(e.map((l, u) => u === o ? { ...l, ...s } : l)), a = (o, s) => {
      if (s < 0 || s >= e.length) return;
      const l = [...e], [u] = l.splice(o, 1);
      l.splice(s, 0, u), i(l);
    };
    return nt`<div class="list">
      ${e.map((o, s) => nt`<div class="tab-item">
        <div class="line">
          <label>Label <input type="text" .value=${o.label}
            @change=${(l) => n(s, { label: l.target.value })}></label>
          <button class="icon" title="Move up" ?disabled=${s === 0} @click=${() => a(s, s - 1)}>↑</button>
          <button class="icon" title="Move down" ?disabled=${s === e.length - 1} @click=${() => a(s, s + 1)}>↓</button>
          <button class="icon" title="Remove tab" @click=${() => i(e.filter((l, u) => u !== s))}>✕</button>
        </div>
        ${this._form(o.span, Ib(), (l) => n(s, { span: l }))}
      </div>`)}
      <button class="add-btn" @click=${() => i([...e, { label: `Tab ${e.length + 1}`, span: { ...t.span } }])}>+ Add tab</button>
    </div>`;
  }
  _annotationsEditor(t) {
    const e = t.annotations, i = (a) => this._emit({ ...t, annotations: a }), n = (a, o) => i(e.map((s, l) => l === a ? { ...s, ...o } : s));
    return nt`<div class="list">
      ${e.map((a, o) => nt`<div class="line">
        <label>Value <input type="number" step="any" .value=${String(a.y)}
          @change=${(s) => n(o, { y: Number(s.target.value) })}></label>
        <label>Label <input type="text" .value=${a.label ?? ""}
          @change=${(s) => n(o, { label: s.target.value || void 0 })}></label>
        <label>Colour <input type="color" .value=${a.color ?? "#a6a6a6"}
          @change=${(s) => n(o, { color: s.target.value })}></label>
        <label>Axis <select .value=${a.axis ?? "left"}
          @change=${(s) => n(o, { axis: s.target.value })}>
          <option value="left">Left</option><option value="right">Right</option></select></label>
        <button class="icon" title="Remove line" @click=${() => i(e.filter((s, l) => l !== o))}>✕</button>
      </div>`)}
      <button class="add-btn" @click=${() => i([...e, { y: 0, axis: "left" }])}>+ Add reference line</button>
    </div>`;
  }
};
al.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _tab: { state: !0 },
  _open: { state: !0 },
  _ready: { state: !0 }
}, al.styles = _y`
    :host { display: block; }
    ha-expansion-panel { display: block; margin-top: 24px; }
    .fold { padding: 0 16px 16px; }
    .tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--divider-color, #444); margin-bottom: 12px; }
    .tabs button {
      flex: 1; background: none; border: none; border-bottom: 2px solid transparent; padding: 10px 4px;
      color: var(--secondary-text-color); font: inherit; font-weight: 500; cursor: pointer;
    }
    .tabs button.active { color: var(--primary-color); border-bottom-color: var(--primary-color); }
    .hint { color: var(--secondary-text-color); font-size: 13px; margin: 4px 0 8px; }
    h4 { margin: 16px 0 6px; font-weight: 500; color: var(--primary-text-color); }
    .row { display: flex; align-items: center; gap: 4px; border-radius: 8px; background: var(--ha-color-fill-neutral-quiet-resting, rgba(255,255,255,.04)); margin-bottom: 6px; }
    .row-head {
      flex: 1; display: flex; align-items: center; gap: 10px; min-width: 0; background: none; border: none;
      color: var(--primary-text-color); font: inherit; text-align: left; padding: 10px; cursor: pointer;
    }
    .row-name { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .row-sub { color: var(--secondary-text-color); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dot { width: 12px; height: 12px; border-radius: 50%; flex: none; box-shadow: 0 0 6px currentColor; }
    .panel { padding: 4px 4px 12px; margin-bottom: 8px; }
    .icon, .add-btn {
      background: none; border: none; color: var(--secondary-text-color); cursor: pointer; font: inherit;
      min-width: 32px; min-height: 32px; border-radius: 6px;
    }
    .icon:hover:not([disabled]), .add-btn:hover { color: var(--primary-color); }
    .icon[disabled] { opacity: .3; cursor: default; }
    .add-btn { color: var(--primary-color); padding: 6px 8px; align-self: flex-start; }
    .add { margin-top: 8px; }
    .tab-item { border-radius: 8px; padding: 8px; background: var(--ha-color-fill-neutral-quiet-resting, rgba(255,255,255,.04)); }
    .list { display: flex; flex-direction: column; gap: 6px; }
    .line { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; }
    label { display: flex; flex-direction: column; font-size: 12px; color: var(--secondary-text-color); gap: 2px; }
    label.inline { flex-direction: row; align-items: center; gap: 8px; }
    input, select {
      font: inherit; color: var(--primary-text-color); background: var(--ha-color-form-background, rgba(255,255,255,.06));
      border: 1px solid var(--ha-color-border-neutral-quiet, #444); border-radius: 6px; padding: 6px 8px; min-height: 32px; box-sizing: border-box;
    }
    input[type='number'] { width: 90px; }
    input[type='text'] { width: 120px; }
    input[type='color'] { width: 48px; padding: 2px; }
  `;
let Jf = al;
const nE = "0.8.0", aE = {
  version: nE
}, oE = aE.version;
customElements.get("charmex-card") || customElements.define("charmex-card", Qf);
customElements.get("charmex-card-editor") || customElements.define("charmex-card-editor", Jf);
const il = window;
il.customCards = il.customCards ?? [];
il.customCards.some((r) => r.type === "charmex-card") || il.customCards.push({
  type: "charmex-card",
  name: "CharMeX",
  description: "Charts with a UI editor",
  preview: !0
});
console.info(
  `%c CharMeX %c ${oE} `,
  "color:#171717;background:#ff9800;font-weight:700",
  "color:#ff9800;background:#202124"
);
export {
  oE as VERSION
};
