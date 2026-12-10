/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _s = globalThis, gc = _s.ShadowRoot && (_s.ShadyCSS === void 0 || _s.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, mc = Symbol(), Ev = /* @__PURE__ */ new WeakMap();
let By = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== mc) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (gc && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Ev.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Ev.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const jb = (r) => new By(typeof r == "string" ? r : r + "", void 0, mc), zy = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((i, n, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + r[a + 1], r[0]);
  return new By(e, r, mc);
}, Jb = (r, t) => {
  if (gc) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), n = _s.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = e.cssText, r.appendChild(i);
  }
}, Ov = gc ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return jb(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: tS, defineProperty: eS, getOwnPropertyDescriptor: rS, getOwnPropertyNames: iS, getOwnPropertySymbols: nS, getPrototypeOf: aS } = Object, Fr = globalThis, Nv = Fr.trustedTypes, oS = Nv ? Nv.emptyScript : "", Ql = Fr.reactiveElementPolyfillSupport, Ia = (r, t) => r, Zh = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? oS : null;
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
} }, Fy = (r, t) => !tS(r, t), Bv = { attribute: !0, type: String, converter: Zh, reflect: !1, useDefault: !1, hasChanged: Fy };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), Fr.litPropertyMetadata ?? (Fr.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let ln = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Bv) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && eS(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: a } = rS(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? Bv;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ia("elementProperties"))) return;
    const t = aS(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ia("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ia("properties"))) {
      const e = this.properties, i = [...iS(e), ...nS(e)];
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
      for (const n of i) e.unshift(Ov(n));
    } else t !== void 0 && e.push(Ov(t));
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
    return Jb(t, this.constructor.elementStyles), t;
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
      const o = (((a = i.converter) == null ? void 0 : a.toAttribute) !== void 0 ? i.converter : Zh).toAttribute(e, i.type);
      this._$Em = t, o == null ? this.removeAttribute(n) : this.setAttribute(n, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, o;
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const s = i.getPropertyOptions(n), l = typeof s.converter == "function" ? { fromAttribute: s.converter } : ((a = s.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? s.converter : Zh;
      this._$Em = n;
      const u = l.fromAttribute(e, s.type);
      this[n] = u ?? ((o = this._$Ej) == null ? void 0 : o.get(n)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, a) {
    var o;
    if (t !== void 0) {
      const s = this.constructor;
      if (n === !1 && (a = this[t]), i ?? (i = s.getPropertyOptions(t)), !((i.hasChanged ?? Fy)(a, e) || i.useDefault && i.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(s._$Eu(t, i)))) return;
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
ln.elementStyles = [], ln.shadowRootOptions = { mode: "open" }, ln[Ia("elementProperties")] = /* @__PURE__ */ new Map(), ln[Ia("finalized")] = /* @__PURE__ */ new Map(), Ql == null || Ql({ ReactiveElement: ln }), (Fr.reactiveElementVersions ?? (Fr.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Pa = globalThis, zv = (r) => r, Ns = Pa.trustedTypes, Fv = Ns ? Ns.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, Vy = "$lit$", Er = `lit$${Math.random().toFixed(9).slice(2)}$`, $y = "?" + Er, sS = `<${$y}>`, Pi = document, Ua = () => Pi.createComment(""), Ya = (r) => r === null || typeof r != "object" && typeof r != "function", yc = Array.isArray, lS = (r) => yc(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", jl = `[ 	
\f\r]`, Zn = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Vv = /-->/g, $v = />/g, Ur = RegExp(`>|${jl}(?:([^\\s"'>=/]+)(${jl}*=${jl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Hv = /'/g, Gv = /"/g, Hy = /^(?:script|style|textarea|title)$/i, uS = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), J = uS(1), Ri = Symbol.for("lit-noChange"), rt = Symbol.for("lit-nothing"), Wv = /* @__PURE__ */ new WeakMap(), _i = Pi.createTreeWalker(Pi, 129);
function Gy(r, t) {
  if (!yc(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Fv !== void 0 ? Fv.createHTML(t) : t;
}
const hS = (r, t) => {
  const e = r.length - 1, i = [];
  let n, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = Zn;
  for (let s = 0; s < e; s++) {
    const l = r[s];
    let u, h, f = -1, v = 0;
    for (; v < l.length && (o.lastIndex = v, h = o.exec(l), h !== null); ) v = o.lastIndex, o === Zn ? h[1] === "!--" ? o = Vv : h[1] !== void 0 ? o = $v : h[2] !== void 0 ? (Hy.test(h[2]) && (n = RegExp("</" + h[2], "g")), o = Ur) : h[3] !== void 0 && (o = Ur) : o === Ur ? h[0] === ">" ? (o = n ?? Zn, f = -1) : h[1] === void 0 ? f = -2 : (f = o.lastIndex - h[2].length, u = h[1], o = h[3] === void 0 ? Ur : h[3] === '"' ? Gv : Hv) : o === Gv || o === Hv ? o = Ur : o === Vv || o === $v ? o = Zn : (o = Ur, n = void 0);
    const c = o === Ur && r[s + 1].startsWith("/>") ? " " : "";
    a += o === Zn ? l + sS : f >= 0 ? (i.push(u), l.slice(0, f) + Vy + l.slice(f) + Er + c) : l + Er + (f === -2 ? s : c);
  }
  return [Gy(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class Xa {
  constructor({ strings: t, _$litType$: e }, i) {
    let n;
    this.parts = [];
    let a = 0, o = 0;
    const s = t.length - 1, l = this.parts, [u, h] = hS(t, e);
    if (this.el = Xa.createElement(u, i), _i.currentNode = this.el.content, e === 2 || e === 3) {
      const f = this.el.content.firstChild;
      f.replaceWith(...f.childNodes);
    }
    for (; (n = _i.nextNode()) !== null && l.length < s; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const f of n.getAttributeNames()) if (f.endsWith(Vy)) {
          const v = h[o++], c = n.getAttribute(f).split(Er), d = /([.?@])?(.*)/.exec(v);
          l.push({ type: 1, index: a, name: d[2], strings: c, ctor: d[1] === "." ? cS : d[1] === "?" ? vS : d[1] === "@" ? dS : ml }), n.removeAttribute(f);
        } else f.startsWith(Er) && (l.push({ type: 6, index: a }), n.removeAttribute(f));
        if (Hy.test(n.tagName)) {
          const f = n.textContent.split(Er), v = f.length - 1;
          if (v > 0) {
            n.textContent = Ns ? Ns.emptyScript : "";
            for (let c = 0; c < v; c++) n.append(f[c], Ua()), _i.nextNode(), l.push({ type: 2, index: ++a });
            n.append(f[v], Ua());
          }
        }
      } else if (n.nodeType === 8) if (n.data === $y) l.push({ type: 2, index: a });
      else {
        let f = -1;
        for (; (f = n.data.indexOf(Er, f + 1)) !== -1; ) l.push({ type: 7, index: a }), f += Er.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const i = Pi.createElement("template");
    return i.innerHTML = t, i;
  }
}
function Ln(r, t, e = r, i) {
  var o, s;
  if (t === Ri) return t;
  let n = i !== void 0 ? (o = e._$Co) == null ? void 0 : o[i] : e._$Cl;
  const a = Ya(t) ? void 0 : t._$litDirective$;
  return (n == null ? void 0 : n.constructor) !== a && ((s = n == null ? void 0 : n._$AO) == null || s.call(n, !1), a === void 0 ? n = void 0 : (n = new a(r), n._$AT(r, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = n : e._$Cl = n), n !== void 0 && (t = Ln(r, n._$AS(r, t.values), n, i)), t;
}
class fS {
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
    const { el: { content: e }, parts: i } = this._$AD, n = ((t == null ? void 0 : t.creationScope) ?? Pi).importNode(e, !0);
    _i.currentNode = n;
    let a = _i.nextNode(), o = 0, s = 0, l = i[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let u;
        l.type === 2 ? u = new kn(a, a.nextSibling, this, t) : l.type === 1 ? u = new l.ctor(a, l.name, l.strings, this, t) : l.type === 6 && (u = new pS(a, this, t)), this._$AV.push(u), l = i[++s];
      }
      o !== (l == null ? void 0 : l.index) && (a = _i.nextNode(), o++);
    }
    return _i.currentNode = Pi, n;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class kn {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, n) {
    this.type = 2, this._$AH = rt, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = n, this._$Cv = (n == null ? void 0 : n.isConnected) ?? !0;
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
    t = Ln(this, t, e), Ya(t) ? t === rt || t == null || t === "" ? (this._$AH !== rt && this._$AR(), this._$AH = rt) : t !== this._$AH && t !== Ri && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : lS(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== rt && Ya(this._$AH) ? this._$AA.nextSibling.data = t : this.T(Pi.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: i } = t, n = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Xa.createElement(Gy(i.h, i.h[0]), this.options)), i);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === n) this._$AH.p(e);
    else {
      const o = new fS(n, this), s = o.u(this.options);
      o.p(e), this.T(s), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Wv.get(t.strings);
    return e === void 0 && Wv.set(t.strings, e = new Xa(t)), e;
  }
  k(t) {
    yc(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, n = 0;
    for (const a of t) n === e.length ? e.push(i = new kn(this.O(Ua()), this.O(Ua()), this, this.options)) : i = e[n], i._$AI(a), n++;
    n < e.length && (this._$AR(i && i._$AB.nextSibling, n), e.length = n);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const n = zv(t).nextSibling;
      zv(t).remove(), t = n;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ml {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, n, a) {
    this.type = 1, this._$AH = rt, this._$AN = void 0, this.element = t, this.name = e, this._$AM = n, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = rt;
  }
  _$AI(t, e = this, i, n) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = Ln(this, t, e, 0), o = !Ya(t) || t !== this._$AH && t !== Ri, o && (this._$AH = t);
    else {
      const s = t;
      let l, u;
      for (t = a[0], l = 0; l < a.length - 1; l++) u = Ln(this, s[i + l], e, l), u === Ri && (u = this._$AH[l]), o || (o = !Ya(u) || u !== this._$AH[l]), u === rt ? t = rt : t !== rt && (t += (u ?? "") + a[l + 1]), this._$AH[l] = u;
    }
    o && !n && this.j(t);
  }
  j(t) {
    t === rt ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class cS extends ml {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === rt ? void 0 : t;
  }
}
class vS extends ml {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== rt);
  }
}
class dS extends ml {
  constructor(t, e, i, n, a) {
    super(t, e, i, n, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = Ln(this, t, e, 0) ?? rt) === Ri) return;
    const i = this._$AH, n = t === rt && i !== rt || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, a = t !== rt && (i === rt || n);
    n && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class pS {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    Ln(this, t);
  }
}
const gS = { I: kn }, Jl = Pa.litHtmlPolyfillSupport;
Jl == null || Jl(Xa, kn), (Pa.litHtmlVersions ?? (Pa.litHtmlVersions = [])).push("3.3.3");
const mS = (r, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let n = i._$litPart$;
  if (n === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = n = new kn(t.insertBefore(Ua(), a), a, void 0, e ?? {});
  }
  return n._$AI(r), n;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ci = globalThis;
let yn = class extends ln {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = mS(e, this.renderRoot, this.renderOptions);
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
    return Ri;
  }
};
var Ny;
yn._$litElement$ = !0, yn.finalized = !0, (Ny = Ci.litElementHydrateSupport) == null || Ny.call(Ci, { LitElement: yn });
const tu = Ci.litElementPolyfillSupport;
tu == null || tu({ LitElement: yn });
(Ci.litElementVersions ?? (Ci.litElementVersions = [])).push("4.2.2");
const ye = {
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
}, yS = ["line", "area", "bar"];
function _S(r, t) {
  return r === "bar" || r === "hbar" ? "bar" : r === "line" ? "line" : r === "mixed" ? t.type === "bar" ? "bar" : (t.fill ?? ye.series.fill) > 0 ? "area" : "line" : "area";
}
function bS(r, t) {
  if (t) return "hbar";
  const e = new Set(r.map((i) => i.type));
  return e.size === 1 ? [...e][0] : e.size === 0 ? "area" : "mixed";
}
function qh(r, t = "area") {
  const e = ye.series;
  return {
    ...r,
    type: yS.includes(r.type) ? r.type : t,
    entity: String(r.entity ?? ""),
    glow: r.glow ?? e.glow,
    width: r.width ?? e.width,
    curve: r.curve ?? e.curve,
    fill: r.fill ?? e.fill,
    y_axis: r.y_axis ?? e.y_axis,
    multiply: r.multiply ?? e.multiply,
    offset: r.offset ?? e.offset,
    show_legend: r.show_legend ?? e.show_legend,
    show_tooltip: r.show_tooltip ?? e.show_tooltip,
    in_chart: r.in_chart ?? e.in_chart,
    in_header: r.in_header ?? e.in_header,
    header_value: r.header_value ?? e.header_value,
    labels: r.labels === !0 ? "all" : r.labels === "all" || r.labels === "minmax" ? r.labels : e.labels,
    label_direction: r.label_direction === "horizontal" || r.label_direction === "vertical" ? r.label_direction : e.label_direction,
    header_stats: r.header_stats ?? e.header_stats,
    header_stat_times: r.header_stat_times ?? e.header_stat_times,
    header_color: typeof r.header_color == "string" && r.header_color ? r.header_color : void 0,
    dash: r.dash ?? e.dash,
    average_line: r.average_line ?? e.average_line
  };
}
function Uv(r, t) {
  return {
    ...r ?? {},
    decimals: (r == null ? void 0 : r.decimals) ?? ye.axis.decimals,
    show: (r == null ? void 0 : r.show) ?? t
  };
}
function SS(r) {
  return Array.isArray(r) ? r.filter((t) => t && typeof t == "object").map((t) => ({ label: String(t.label ?? ""), span: t.span && typeof t.span == "object" ? t.span : { hours: 24 } })) : [];
}
function xS(r) {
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
function Kh(r) {
  var l, u;
  if (r === null || typeof r != "object" || Array.isArray(r))
    throw new Error("CharMeX config must be an object");
  const t = r, e = Number(t.config_version) >= 2, i = Array.isArray(t.series) ? t.series.map((h) => h ?? {}) : [], n = t.chart ?? ye.chart, a = i.map((h) => qh(e ? h : { ...h, type: _S(n, h) })), o = e ? !!t.horizontal : n === "hbar", s = a.some((h) => h.y_axis === "right");
  return {
    ...t,
    type: "custom:charmex-card",
    config_version: 2,
    horizontal: o,
    chart: bS(a, o),
    height: t.height ?? ye.height,
    bar_gap: typeof t.bar_gap == "number" ? Math.min(80, Math.max(0, t.bar_gap)) : ye.bar_gap,
    span: t.span ?? { ...ye.span },
    source: t.source ?? ye.source,
    stat_type: t.stat_type ?? ye.stat_type,
    stat_period: t.stat_period ?? ye.stat_period,
    series: a,
    y_axes: {
      left: Uv((l = t.y_axes) == null ? void 0 : l.left, !0),
      right: Uv((u = t.y_axes) == null ? void 0 : u.right, s)
    },
    annotations: Array.isArray(t.annotations) ? t.annotations : [],
    markers: { min: !1, max: !1, values: !1, avg: !1, ...t.markers ?? {} },
    legend: t.legend ?? ye.legend,
    tooltip: t.tooltip ?? ye.tooltip,
    now_line: t.now_line ?? !1,
    now_badge: t.now_badge ?? !1,
    day_lines: t.day_lines ?? !1,
    tabs: SS(t.tabs),
    cheapest: xS(t.cheapest),
    compact: t.compact ?? !1
  };
}
function wS(r) {
  const t = r.find((e) => e.startsWith("sensor."));
  return {
    type: "custom:charmex-card",
    config_version: 2,
    span: { hours: 24 },
    series: t ? [{ entity: t, type: "area" }] : []
  };
}
const _c = 36e5, bc = (r, t) => new Date(r.getFullYear(), r.getMonth(), r.getDate() + t, r.getHours(), r.getMinutes(), r.getSeconds(), r.getMilliseconds()), Sc = (r, t) => new Date(r.getFullYear(), r.getMonth() + t, r.getDate(), r.getHours(), r.getMinutes(), r.getSeconds(), r.getMilliseconds());
function MS(r, t) {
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
function TS(r, t) {
  let e;
  return r === "hour" ? e = new Date(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours()) : r === "day" ? e = new Date(t.getFullYear(), t.getMonth(), t.getDate()) : e = new Date(t.getFullYear(), t.getMonth(), 1), e.getTime() === t.getTime() ? e : r === "hour" ? new Date(e.getTime() + _c) : r === "day" ? bc(e, 1) : Sc(e, 1);
}
const Yv = (r) => r.hours !== void 0 || r.days !== void 0 || r.months !== void 0;
function Xv(r, t, e) {
  let i = r;
  return t.months && (i = Sc(i, e * t.months)), t.days && (i = bc(i, e * t.days)), t.hours && (i = new Date(i.getTime() + e * t.hours * _c)), i;
}
function Zv(r, t) {
  let e = r;
  return t.offset_months && (e = Sc(e, t.offset_months)), t.offset_days && (e = bc(e, t.offset_days)), t.offset_hours && (e = new Date(e.getTime() + t.offset_hours * _c)), e;
}
function eu(r, t) {
  const e = Yv(r) ? r : { hours: 24 };
  let i, n;
  return r.start ? (i = MS(r.start, t), n = Yv(r) ? Xv(i, r, 1) : t) : (n = r.end ? TS(r.end, t) : t, i = Xv(n, e, -1)), { start: Zv(i, r), end: Zv(n, r) };
}
function CS(r, t) {
  let e = 0;
  for (; e < r.length && r[e][0] < t; ) e++;
  return e > 0 ? r.slice(e - 1) : r;
}
function AS(r, t, e) {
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
function DS(r) {
  if (typeof r == "number") return Number.isFinite(r) ? r : null;
  if (typeof r != "string" || r.trim() === "") return null;
  const t = Number(r);
  return Number.isFinite(t) ? t : null;
}
function LS(r, t) {
  let e = {};
  return r.map((i) => {
    i.a && (e = i.a);
    const n = t ? e[t] : i.s;
    return [Math.round((i.lc ?? i.lu) * 1e3), DS(n)];
  });
}
async function IS(r, t, e, i, n, a, o = {}) {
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
      const d = c.map((g) => (g.a && (l[v] = g.a), g.a || !l[v] ? g : { ...g, a: l[v] })), p = LS(d, o[v]);
      s[v] = CS([...s[v] ?? [], ...p], f);
    }
    a({ ...s });
  }, u);
}
async function PS(r, t, e, i, n, a) {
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
const qv = 1440, Kv = (r) => Math.round(Date.UTC(r.getFullYear(), r.getMonth(), r.getDate()) / 864e5);
function RS(r, t, e) {
  const i = new Date(r);
  if (t >= qv) {
    const o = Math.max(1, Math.round(t / qv)), s = new Date(i.getFullYear(), i.getMonth(), i.getDate()), l = e === void 0 ? 0 : Kv(new Date(e)), u = ((Kv(i) - l) % o + o) % o;
    return new Date(s.getFullYear(), s.getMonth(), s.getDate() - u).getTime();
  }
  const n = i.getHours() * 60 + i.getMinutes(), a = Math.floor(n / t) * t;
  return new Date(i.getFullYear(), i.getMonth(), i.getDate(), 0, a).getTime();
}
function kS(r, t) {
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
function Qv(r, t, e, i) {
  if (!(t > 0)) return r;
  const n = /* @__PURE__ */ new Map();
  for (const [a, o] of r) {
    const s = RS(a, t, i);
    n.has(s) || n.set(s, []), o !== null && n.get(s).push(o);
  }
  return [...n.entries()].sort((a, o) => a[0] - o[0]).map(([a, o]) => [a, kS(o, e)]);
}
function jv(r, t, e) {
  return t === 1 && e === 0 ? r : r.map(([i, n]) => [i, n === null ? null : n * t + e]);
}
const ES = ["start", "hour", "time", "datetime", "date", "from", "timestamp"], OS = ["value", "price", "state", "total"];
function Jv(r) {
  const t = typeof r == "number" ? r : typeof r == "string" && r.trim() !== "" ? Number(r) : NaN;
  return Number.isFinite(t) ? t : null;
}
function td(r) {
  if (typeof r == "number") return r < 1e11 ? r * 1e3 : r;
  if (typeof r != "string") return null;
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r.trim());
  if (t) return new Date(+t[1], +t[2] - 1, +t[3]).getTime();
  const e = Date.parse(r);
  return Number.isNaN(e) ? null : e;
}
const ed = (r, t, e) => t ? r[t] : r[e.find((i) => i in r) ?? ""];
function NS(r, t, e, i) {
  const n = /* @__PURE__ */ new Map();
  for (const a of t.split(",").map((o) => o.trim()).filter(Boolean)) {
    const o = r[a];
    if (Array.isArray(o))
      for (const s of o) {
        let l, u;
        if (Array.isArray(s))
          l = td(s[0]), u = Jv(s[1]);
        else if (s && typeof s == "object")
          l = td(ed(s, e, ES)), u = Jv(ed(s, i, OS));
        else continue;
        l !== null && !n.has(l) && n.set(l, u);
      }
  }
  return [...n.entries()].sort((a, o) => a[0] - o[0]);
}
function Wy(r, t) {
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
function BS(r) {
  const t = [];
  for (let i = 1; i < r.length; i++) t.push(r[i][0] - r[i - 1][0]);
  if (t.length === 0) return;
  t.sort((i, n) => i - n);
  const e = t[Math.floor(t.length / 2)];
  return e >= 27 * 864e5 ? { period: "month" } : Math.abs(e - 864e5) <= 36e5 ? { minutes: 1440 } : { minutes: Math.max(1, Math.round(e / 6e4)) };
}
function zS(r, t) {
  return r.map(([e, i]) => [(e + Wy(e, t)) / 2, i]);
}
const Uy = (r) => r.map((t) => t[1]).filter((t) => t !== null);
function FS(r, t, e) {
  if (t === "state") return null;
  const i = Uy(r);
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
function VS(r, t, e) {
  const i = r.filter(([a, o]) => o !== null && o !== 0 && (!e || Wy(a, e) <= t)), n = Uy(i);
  return n.length ? n.reduce((a, o) => a + o, 0) / n.length : null;
}
function $S(r) {
  const t = r.filter((a) => a[1] !== null);
  if (t.length === 0) return null;
  let e = t[0], i = t[0], n = 0;
  for (const a of t)
    a[1] < e[1] && (e = a), a[1] > i[1] && (i = a), n += a[1];
  return { min: e, max: i, avg: n / t.length };
}
function HS(r, t, e) {
  return r === "bar" || r === "hbar" ? !0 : r !== "mixed" ? !1 : t === "bar" || e;
}
const xa = [
  "#ff9800",
  "#00e5ff",
  "#8ab4f8",
  "#80c884",
  "#ff4f9a",
  "#b388ff",
  "#dfc271",
  "#d06568"
], Mo = {
  text: "rgb(242,242,242)",
  axisText: "rgb(166,166,166)",
  grid: "rgb(50,52,56)",
  background: "rgb(32,33,36)"
};
function GS(r) {
  const t = getComputedStyle(r), e = (i, n) => t.getPropertyValue(i).trim() || n;
  return {
    text: e("--primary-text-color", Mo.text),
    axisText: e("--secondary-text-color", Mo.axisText),
    grid: e("--ha-color-border-neutral-quiet", e("--divider-color", Mo.grid)),
    background: e("--ha-card-background", e("--card-background-color", Mo.background)),
    // Themes can set the default series colours: --charmex-color-1 … --charmex-color-8.
    palette: xa.map((i, n) => e(`--charmex-color-${n + 1}`, i))
  };
}
const WS = {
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
}, ru = /* @__PURE__ */ new Map();
function US(r) {
  var i, n;
  const t = r.toLowerCase();
  if (!/^[a-z]+$/.test(t) || t === "transparent" || t === "currentcolor") return;
  if (ru.has(t)) return ru.get(t);
  let e = WS[t];
  if (!e && typeof document < "u") {
    const a = (n = (i = document.createElement("canvas")).getContext) == null ? void 0 : n.call(i, "2d");
    if (a) {
      a.fillStyle = "#010203", a.fillStyle = t;
      const o = String(a.fillStyle);
      o !== "#010203" && o.startsWith("#") && (e = o);
    }
  }
  return e && ru.set(t, e), e;
}
function In(r) {
  const t = r.trim(), e = US(t) ?? t, i = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);
  if (i) {
    const a = i[1].length === 3 ? i[1].split("").map((o) => o + o).join("") : i[1];
    return [0, 2, 4].map((o) => parseInt(a.slice(o, o + 2), 16));
  }
  const n = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(e);
  return n ? [n[1], n[2], n[3]].map(Number) : void 0;
}
function rd(r, t) {
  const e = In(r);
  return e ? `rgba(${e[0]},${e[1]},${e[2]},${t})` : r.trim();
}
function xc(r, t) {
  if (!r || !r.relative) return r;
  const e = t.filter((o) => Number.isFinite(o)), i = e.length ? Math.min(...e) : 0, a = (e.length ? Math.max(...e) : 100) - i || 1;
  return { mode: r.mode, stops: r.stops.map((o) => ({ ...o, value: i + a * o.value / 100 })) };
}
function Yy(r, t, e) {
  const i = r ? [...r.stops].sort((d, p) => d.value - p.value) : [];
  if (i.length === 0) return e;
  if (t <= i[0].value) return i[0].color;
  const n = i[i.length - 1];
  if (t >= n.value) return n.color;
  const a = i.findIndex((d, p) => t >= d.value && t < i[p + 1].value), o = i[a], s = i[a + 1];
  if (r.mode !== "gradient") return o.color;
  const l = In(o.color), u = In(s.color);
  if (!l || !u) return o.color;
  const h = (t - o.value) / (s.value - o.value), [f, v, c] = l.map((d, p) => Math.round(d + (u[p] - d) * h));
  return `rgb(${f},${v},${c})`;
}
function YS(r, t, e, i) {
  return t || (r == null || !Number.isFinite(r) ? i : Yy(e, r, i));
}
function XS(r, t, e, i) {
  const n = r.thresholds ?? e;
  return r.in_chart && n ? xc(n, t) : i;
}
function ZS(r) {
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
function Xy(r) {
  const t = ZS(r), e = (r == null ? void 0 : r.number_format) !== "none", i = /* @__PURE__ */ new Map(), n = (a) => {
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
const qS = (r) => Math.abs(r) >= 100 ? 0 : Math.abs(r) >= 10 ? 1 : 2, KS = 6.5, QS = 70;
function jS(r, t, e, i, n) {
  if (r !== "auto") return r === "vertical";
  if (!n || !e || !i || !t.length) return !1;
  const a = (n - QS) * e / i, o = Math.max(...t.map((s) => s.length)) * KS + 6;
  return a < o;
}
function iu(r) {
  const t = In(r);
  return t && 0.299 * t[0] + 0.587 * t[1] + 0.114 * t[2] > 150 ? "#111" : "#fff";
}
function JS(r, t) {
  let e = -1, i = 1 / 0;
  if (r.forEach(([o, s], l) => {
    if (s === null) return;
    const u = Math.abs(o - t);
    u < i && (e = l, i = u);
  }), e < 0) return -1;
  const n = r.slice(1).map((o, s) => o[0] - r[s][0]).sort((o, s) => o - s), a = n.length ? n[Math.floor(n.length / 2)] : 1 / 0;
  return i <= a ? e : -1;
}
function Qh(r) {
  const t = r.slice(1).map((e, i) => e[0] - r[i][0]).filter((e) => e > 0).sort((e, i) => e - i);
  return t.length ? t[Math.floor(t.length / 2)] : 0;
}
const id = 864e5, tx = 14, nd = new Intl.DateTimeFormat("en", { month: "short" });
function ex(r, t) {
  const e = r.find((u) => u.length > 1), i = e ? Qh(e) : 0;
  if (i < id * 0.8) return;
  const n = [...new Set(r.flat().filter((u) => u[1] !== null).map((u) => u[0]))].filter((u) => !t || u >= t.start && u <= t.end).sort((u, h) => u - h);
  if (!n.length) return;
  const a = i >= id * 25, o = Math.ceil(n.length / tx), s = n.filter((u, h) => h % o === 0);
  return { at: n, labels: s, format: (u) => {
    const h = new Date(u);
    return a ? h.getMonth() === 0 ? `{b|${h.getFullYear()}}` : nd.format(h) : h.getDate() !== 1 ? String(h.getDate()) : h.getMonth() === 0 ? `{b|${h.getFullYear()}}` : `{b|${nd.format(h)}}`;
  } };
}
function rx(r, t) {
  const e = [], i = new Date(r);
  let n = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 1);
  for (; n.getTime() < t; )
    e.push(n.getTime()), n = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1);
  return e;
}
const To = (r) => String(r).padStart(2, "0");
function ix(r) {
  const t = /* @__PURE__ */ new Map(), e = [];
  for (const n of r)
    if (!(!n.starts || n.starts.length !== n.points.length)) {
      n.points.forEach((a, o) => t.set(a[0], n.starts[o]));
      for (let a = 1; a < n.starts.length; a++) e.push(n.starts[a] - n.starts[a - 1]);
    }
  if (!t.size) return;
  e.sort((n, a) => n - a);
  const i = e.length ? e[e.length >> 1] : 36e5;
  return ({ value: n }) => {
    const a = new Date(t.get(n) ?? n), o = `${a.getFullYear()}-${To(a.getMonth() + 1)}`;
    if (i >= 27 * 864e5) return o;
    const s = `${o}-${To(a.getDate())}`;
    return i >= 828e5 ? s : `${s} ${To(a.getHours())}:${To(a.getMinutes())}`;
  };
}
const nu = (r, t, e) => ({
  type: "linear",
  x: 0,
  y: 0,
  x2: r ? 0 : 1,
  y2: r ? 1 : 0,
  colorStops: [{ offset: 0, color: t }, { offset: 1, color: e }]
}), Co = 16;
function nx(r) {
  const t = [{ lt: r[0].value, color: r[0].color }];
  for (let e = 0; e < r.length - 1; e++) {
    const i = r[e], n = r[e + 1], a = In(i.color), o = In(n.color);
    if (!a || !o || n.value <= i.value) {
      t.push({ gte: i.value, lt: n.value, color: i.color });
      continue;
    }
    const s = (n.value - i.value) / Co;
    for (let l = 0; l < Co; l++) {
      const u = (l + 0.5) / Co, [h, f, v] = a.map((d, p) => Math.round(d + (o[p] - d) * u)), c = l === Co - 1 ? n.value : i.value + (l + 1) * s;
      t.push({ gte: i.value + l * s, lt: c, color: `rgb(${h},${f},${v})` });
    }
  }
  return t.push({ gte: r[r.length - 1].value, color: r[r.length - 1].color }), t.filter((e) => !(e.gte !== void 0 && e.lt !== void 0 && e.lt <= e.gte));
}
function ax(r, t) {
  const e = [...r.stops].sort((a, o) => a.value - o.value);
  if (e.length === 0) return;
  const i = { seriesIndex: t, dimension: 1, show: !1, type: "piecewise" };
  if (r.mode === "gradient" && e.length > 1) return { ...i, pieces: ox(nx(e)) };
  const n = e.map((a, o) => {
    const s = e[o + 1], l = {};
    return o > 0 && (l.gte = a.value), s && (l.lt = s.value), o === 0 && !s && (l.gt = -1 / 0), l.color = a.color, l;
  });
  return { ...i, pieces: n };
}
function ox(r) {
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
function ad(r, t, e, i, n, a = !1, o = r === "left") {
  return {
    type: "value",
    position: a ? "bottom" : r,
    show: t.show,
    min: t.min,
    max: t.max,
    minInterval: 10 ** -t.decimals,
    axisLabel: {
      color: i.axisText,
      formatter: (s) => `${n(s, t.decimals)}${e ? ` ${e}` : ""}`
    },
    splitLine: { show: o, lineStyle: { color: i.grid } },
    axisLine: { show: !1 }
  };
}
const au = 38;
function sx(r) {
  const t = r * 3 / 5 / 2, e = t * t / (r - t), i = t + e;
  return Math.round((i - r / 2) * 10) / 10;
}
const lx = 20;
function ux(r, t, e, i, n, a, o = {}) {
  var R;
  const s = o.fmt ?? Xy(), l = [], u = [];
  r.series.forEach((L, k) => {
    var E;
    const z = (((E = t[k]) == null ? void 0 : E.entity) === L.entity ? t[k] : t.find((F) => F.entity === L.entity)) ?? { entity: L.entity, points: [] };
    if (z.missing) {
      l.push(`${L.entity} not found`);
      return;
    }
    L.in_chart && u.push({ s: L, d: z, color: L.color ?? e.palette[k % e.palette.length] });
  });
  const h = r.compact, f = r.horizontal, v = !f && u.some(({ s: L }) => L.y_axis === "right"), c = (L) => {
    const k = r.y_axes[L].unit;
    if (k !== void 0 && k !== "") return k;
    const z = u.find(({ s: E }) => f ? !0 : E.y_axis === L);
    return z ? z.s.unit || i(z.s.entity) : void 0;
  }, d = f || !v || u.some(({ s: L }) => L.y_axis !== "right"), p = [ad("left", r.y_axes.left, c("left"), e, s, f)];
  if (d || (p[0].show = !1), v && p.push(ad("right", r.y_axes.right, c("right"), e, s, !1, !d)), h) for (const L of p) L.show = !1;
  let g = n;
  if (f || u.some(({ s: L }) => L.type === "bar")) {
    let L = (n == null ? void 0 : n.start) ?? 1 / 0, k = (n == null ? void 0 : n.end) ?? -1 / 0;
    const z = (E) => f || E.type === "bar" ? "bar" : "line";
    for (const { s: E, d: F } of u) {
      if (z(E) !== "bar" || E.average_line) continue;
      const H = F.points.filter((V) => V[1] !== null && (!n || V[0] >= n.start && V[0] <= n.end)), $ = Qh(F.points) / 2;
      !H.length || !$ || (L = Math.min(L, H[0][0] - $), k = Math.max(k, H[H.length - 1][0] + $));
    }
    Number.isFinite(L) && Number.isFinite(k) && (g = { start: L, end: k });
  }
  const y = ex(u.filter(({ s: L }) => f || L.type === "bar").map(({ d: L }) => L.points), g), _ = {
    type: "time",
    show: !h,
    ...g ? { min: g.start, max: g.end } : {},
    axisLabel: { color: e.axisText, hideOverlap: !0, ...y ? { hideOverlap: !1, customValues: y.labels, formatter: y.format, rich: { b: { fontWeight: "bold", color: e.text } } } : {} },
    ...y ? { axisTick: { customValues: y.at } } : {},
    axisLine: { lineStyle: { color: e.grid } },
    splitLine: { show: !1 }
  }, b = ix(u.map(({ d: L }) => L));
  b && Object.assign(_, { axisPointer: { label: { formatter: b } } });
  const x = /* @__PURE__ */ new Map(), S = [], w = u.map(({ s: L, d: k, color: z }, E) => {
    var Un;
    const F = v ? L.y_axis : "left";
    x.has(F) || x.set(F, E);
    const H = f || L.type === "bar" ? "bar" : "line", $ = (tt) => f ? [tt[1], tt[0]] : tt;
    H === "bar" && n && (k = { ...k, points: k.points.filter((tt) => tt[0] >= n.start && tt[0] <= n.end) });
    const V = {
      name: L.name ?? L.entity,
      type: H,
      data: k.points.map($),
      yAxisIndex: f ? 0 : F === "right" ? 1 : 0,
      color: z
    };
    L.stack && (V.stack = L.stack);
    const lt = k.points.map((tt) => tt[1]).filter((tt) => tt !== null), ft = xc(L.thresholds ?? r.thresholds, lt), gt = !!ft && ft.stops.length > 0, Ft = gt ? [...ft.stops].sort((tt, Nt) => tt.value - Nt.value)[0].color : z;
    V.color = Ft;
    const de = L.unit || r.y_axes[F].unit || i(L.entity) || c(F), se = (tt) => s(tt, L.decimals), Ot = (tt) => Yy(ft, tt, z);
    if (L.show_tooltip ? V.tooltip = { valueFormatter: (tt) => typeof tt == "number" ? `${se(tt)}${de ? ` ${de}` : ""}` : "–" } : V.tooltip = { show: !1 }, L.labels === "all") {
      V.label = {
        show: !0,
        position: f ? "right" : "top",
        color: e.text,
        fontSize: 11,
        formatter: (Nt) => {
          const Ue = Nt.value[f ? 0 : 1];
          return typeof Ue == "number" ? se(Ue) : "";
        }
      };
      const tt = g ? g.end - g.start : 0;
      if (H === "bar" && !f && jS(L.label_direction ?? "auto", lt.map((Nt) => se(Nt)), Qh(k.points), tt, o.width)) {
        const Nt = (Ct) => gt ? Ot(Ct) : L.gradient || z, Ue = V.label.formatter;
        Object.assign(V.label, {
          rotate: 90,
          position: "insideBottom",
          align: "left",
          verticalAlign: "middle",
          distance: 6,
          rich: {
            dark: { color: "#111", fontSize: 11, textBorderColor: "rgba(255,255,255,0.55)", textBorderWidth: 2 },
            light: { color: "#fff", fontSize: 11, textBorderColor: "rgba(0,0,0,0.55)", textBorderWidth: 2 }
          },
          formatter: (Ct) => {
            const kt = Ue(Ct), Yn = Ct.value[1];
            return !kt || typeof Yn != "number" ? kt : `{${iu(Nt(Yn)) === "#111" ? "dark" : "light"}|${kt}}`;
          }
        });
      }
      V.labelLayout = { hideOverlap: !0 };
    }
    if (H === "line" ? (Object.assign(V, { showSymbol: !1, connectNulls: !1, sampling: "lttb" }), L.curve === "smooth" && (V.smooth = 0.4), L.curve === "step" && (V.step = "end"), V.lineStyle = {
      width: L.width,
      color: gt ? void 0 : L.gradient ? nu(!1, z, L.gradient) : z,
      shadowBlur: L.glow,
      shadowColor: Ft,
      ...L.dash > 0 ? { type: [L.dash, L.dash] } : {}
    }, L.type === "area" && (V.areaStyle = gt ? { opacity: L.fill } : { color: nu(!0, rd(z, L.fill), rd(z, 0)) })) : (V.barCategoryGap = `${r.bar_gap ?? 30}%`, V.itemStyle = {
      color: gt ? void 0 : L.gradient ? nu(!f, z, L.gradient) : z,
      borderRadius: f ? [0, 4, 4, 0] : [4, 4, 0, 0],
      shadowBlur: L.glow,
      shadowColor: Ft
    }), ft) {
      const tt = ax(ft, E);
      tt && S.push(tt);
    }
    const nt = E === 0 && r.now_badge && a !== void 0 && (!n || a >= n.start && a <= n.end) ? JS(k.points, a) : -1, Z = /* @__PURE__ */ new Map(), et = (tt) => (Z.has(tt) || Z.set(tt, { value: $(k.points[tt]) }), Z.get(tt));
    if ((L.labels === "minmax" || L.labels === "none" && r.markers.values) && lt.length) {
      const tt = k.points.map((Ct, kt) => [kt, Ct[1]]).filter((Ct) => Ct[1] !== null), Nt = tt.reduce((Ct, kt) => kt[1] < Ct[1] ? kt : Ct), Ue = tt.reduce((Ct, kt) => kt[1] > Ct[1] ? kt : Ct);
      for (const [Ct, kt] of Ue[0] === Nt[0] ? [Nt] : [Nt, Ue])
        Ct !== nt && (et(Ct).label = {
          show: !0,
          position: f ? "right" : "top",
          color: Ot(kt),
          fontSize: 11,
          fontWeight: 600,
          formatter: () => se(kt)
        });
    }
    if (nt >= 0) {
      const tt = k.points[nt][1], Nt = Ot(tt), Ue = f ? 0 : nt <= 1 ? 1 : nt >= k.points.length - 2 ? -1 : 0, Ct = Ue ? [nt, nt + Ue].filter((Pe) => Pe >= 0 && Pe < k.points.length) : [nt], kt = Ct.reduce((Pe, Xn) => (k.points[Xn][1] ?? -1 / 0) > (k.points[Pe][1] ?? -1 / 0) ? Xn : Pe, nt), Yn = Ct.some((Pe) => {
        var Xn;
        return Pe !== nt && (L.labels === "all" || ((Xn = Z.get(Pe)) == null ? void 0 : Xn.label));
      }), kv = (k.points[kt][1] ?? -1 / 0) >= Math.max(...lt), Kb = Yn && !kv;
      if (Yn && kv)
        for (const Pe of Ct) Pe !== nt && (et(Pe).label = { show: !1 });
      const Qb = kt === nt ? k.points[nt] : [k.points[nt][0], k.points[kt][1]];
      H === "bar" ? et(nt).itemStyle = { color: Nt, borderColor: e.text, borderWidth: 1.5 } : et(nt).symbol = "circle", V.markPoint ?? (V.markPoint = { data: [] }), V.markPoint.data.push({
        coord: $(Qb),
        symbol: "circle",
        symbolSize: 1,
        itemStyle: { color: "transparent" },
        label: {
          show: !0,
          position: f ? "right" : "top",
          distance: Kb ? 22 : 6,
          // Near the plot's edges, grow the pill inwards so it neither clips nor covers the axis labels.
          ...!f && nt <= 1 ? { align: "left", offset: [-8, 0] } : {},
          ...!f && nt >= k.points.length - 2 && nt > 1 ? { align: "right", offset: [8, 0] } : {},
          formatter: `${r.now_label || "Now"} ${se(tt)}${de ? ` ${de}` : ""}`,
          backgroundColor: Nt,
          color: iu(Nt),
          borderRadius: 10,
          padding: [3, 8],
          fontSize: 12,
          fontWeight: 600
        }
      });
    }
    Z.size && (V.data = k.points.map((tt, Nt) => Z.get(Nt) ?? $(tt)));
    const Lt = [], Wn = {
      color: iu(Ft),
      fontSize: 10,
      offset: [0, sx(au)],
      formatter: (tt) => typeof tt.value == "number" ? se(tt.value) : ""
    };
    return r.markers.max && Lt.push({ type: "max", symbolSize: au, label: Wn }), r.markers.min && Lt.push({ type: "min", symbolSize: au, label: Wn }), Lt.length && (V.markPoint = { data: [...Lt, ...((Un = V.markPoint) == null ? void 0 : Un.data) ?? []], label: { color: e.text } }), r.markers.avg && (V.markLine = {
      symbol: "none",
      silent: !0,
      data: [{ type: "average" }],
      label: { show: !1 },
      ...r.markers.avg_color ? { lineStyle: { color: r.markers.avg_color } } : {}
    }), V;
  });
  for (const L of r.annotations) {
    const k = x.get(v ? L.axis : "left");
    if (k === void 0) continue;
    const z = w[k];
    z.markLine ?? (z.markLine = { symbol: "none", data: [] }), z.markLine.data.unshift({
      yAxis: L.y,
      name: L.label,
      label: { formatter: L.label ?? `${L.y}`, color: L.color ?? e.axisText },
      lineStyle: { color: L.color ?? e.axisText, type: "dashed" }
    });
  }
  if (r.now_line && a !== void 0 && w.length > 0 && (!n || a >= n.start && a <= n.end)) {
    const L = w[0];
    L.markLine ?? (L.markLine = { symbol: "none", data: [] }), L.markLine.data.push({
      [f ? "yAxis" : "xAxis"]: a,
      // With the badge on, the badge carries the label.
      label: { show: !r.now_badge, formatter: r.now_label ?? "", color: e.axisText, position: "end" },
      lineStyle: { color: e.axisText, type: "dashed", width: 1 }
    });
  }
  const T = o.window;
  if (T && ((R = r.cheapest) != null && R.marker) && !f && w.length > 0) {
    const L = w[Math.min(r.cheapest.series, w.length - 1)], k = L.color;
    L.markPoint ?? (L.markPoint = { data: [] });
    for (let z = T.start; z < T.end; z += T.step)
      n && (z < n.start || z + T.step > n.end) || L.markPoint.data.push({
        coord: [z + T.step / 2, 0],
        symbol: "roundRect",
        symbolSize: [12, 3],
        symbolOffset: [0, 5],
        itemStyle: { color: k },
        label: { show: !1 }
      });
  }
  if (r.day_lines && n && w.length > 0 && !f) {
    const L = w[0];
    L.markLine ?? (L.markLine = { symbol: "none", data: [] });
    for (const k of rx(n.start, n.end))
      L.markLine.data.push({ xAxis: k, label: { show: !1 }, lineStyle: { color: e.axisText, type: "dashed", width: 1, opacity: 0.6 } });
  }
  const C = !f && u.some(({ s: L }) => L.in_chart) && r.markers.max, D = !f && r.now_line && !r.now_badge && !!r.now_label, M = (r.legend === "top" ? 32 : 12) + (r.now_badge ? 18 : 0) + (C ? 30 : D ? 12 : 0), I = u.every(({ d: L }) => !L.points.some(([, k]) => k !== null)), P = {
    backgroundColor: "transparent",
    animationDuration: 300,
    textStyle: { color: e.text },
    grid: h ? { left: 0, right: 0, top: r.series.some((L) => L.in_header) ? lx : 0, bottom: 0, containLabel: !1 } : { left: 8, right: 8, top: M, bottom: r.legend === "bottom" ? 32 : 8, containLabel: !0 },
    legend: {
      show: !h && r.legend !== "none",
      [r.legend === "top" ? "top" : "bottom"]: 0,
      textStyle: { color: e.axisText },
      icon: "roundRect",
      data: u.filter(({ s: L }) => L.show_legend).map(({ s: L }) => L.name ?? L.entity)
    },
    tooltip: {
      show: r.tooltip,
      trigger: "axis",
      backgroundColor: e.background,
      borderColor: e.grid,
      textStyle: { color: e.text }
    },
    xAxis: [f ? p[0] : _],
    yAxis: f ? [_] : p,
    series: w
  };
  return S.length && (P.visualMap = S), { option: P, empty: I, warnings: l };
}
function jh(r, t) {
  if (typeof r == "string") return r.includes("var(") ? t(r) : r;
  if (Array.isArray(r)) {
    let e = !1;
    const i = r.map((n) => {
      const a = jh(n, t);
      return a !== n && (e = !0), a;
    });
    return e ? i : r;
  }
  if (r && typeof r == "object") {
    let e = !1;
    const i = {};
    for (const [n, a] of Object.entries(r)) {
      const o = jh(a, t);
      o !== a && (e = !0), i[n] = o;
    }
    return e ? i : r;
  }
  return r;
}
const od = "rgb(1, 2, 3)";
function hx(r) {
  const t = r.ownerDocument ?? document, e = t.createElement("span");
  e.style.cssText = `position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;color:${od}`;
  const i = t.createElement("span");
  e.appendChild(i), r.appendChild(e);
  const n = /* @__PURE__ */ new Map();
  return Object.assign((o) => {
    const s = n.get(o);
    if (s !== void 0) return s;
    i.style.color = "", i.style.color = o;
    const l = getComputedStyle(i).color, u = !l || l === od ? o : l;
    return n.set(o, u), u;
  }, { dispose: () => e.remove() });
}
function fx(r) {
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
var Jh = function(r, t) {
  return Jh = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(e, i) {
    e.__proto__ = i;
  } || function(e, i) {
    for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && (e[n] = i[n]);
  }, Jh(r, t);
};
function O(r, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
  Jh(r, t);
  function e() {
    this.constructor = r;
  }
  r.prototype = t === null ? Object.create(t) : (e.prototype = t.prototype, new e());
}
var cx = /* @__PURE__ */ function() {
  function r() {
    this.firefox = !1, this.ie = !1, this.edge = !1, this.newEdge = !1, this.weChat = !1;
  }
  return r;
}(), vx = /* @__PURE__ */ function() {
  function r() {
    this.browser = new cx(), this.node = !1, this.wxa = !1, this.worker = !1, this.svgSupported = !1, this.touchEventsSupported = !1, this.pointerEventsSupported = !1, this.domSupported = !1, this.transformSupported = !1, this.transform3dSupported = !1, this.hasGlobalWindow = typeof window < "u";
  }
  return r;
}(), K = new vx();
typeof wx == "object" && typeof wx.getSystemInfoSync == "function" ? (K.wxa = !0, K.touchEventsSupported = !0) : typeof document > "u" && typeof self < "u" ? K.worker = !0 : !K.hasGlobalWindow || "Deno" in window ? (K.node = !0, K.svgSupported = !0) : dx(navigator.userAgent, K);
function dx(r, t) {
  var e = t.browser, i = r.match(/Firefox\/([\d.]+)/), n = r.match(/MSIE\s([\d.]+)/) || r.match(/Trident\/.+?rv:(([\d.]+))/), a = r.match(/Edge?\/([\d.]+)/), o = /micromessenger/i.test(r);
  i && (e.firefox = !0, e.version = i[1]), n && (e.ie = !0, e.version = n[1]), a && (e.edge = !0, e.version = a[1], e.newEdge = +a[1].split(".")[0] > 18), o && (e.weChat = !0), t.svgSupported = typeof SVGRect < "u", t.touchEventsSupported = "ontouchstart" in window && !e.ie && !e.edge, t.pointerEventsSupported = "onpointerdown" in window && (e.edge || e.ie && +e.version >= 11), t.domSupported = typeof document < "u";
  var s = document.documentElement.style;
  t.transform3dSupported = (e.ie && "transition" in s || e.edge || "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix() || "MozPerspective" in s) && !("OTransition" in s), t.transformSupported = t.transform3dSupported || e.ie && +e.version >= 9;
}
var wc = 12, px = "sans-serif", ki = wc + "px " + px, gx = 20, mx = 100, yx = "007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N";
function _x(r) {
  var t = {};
  if (typeof JSON > "u")
    return t;
  for (var e = 0; e < r.length; e++) {
    var i = String.fromCharCode(e + 32), n = (r.charCodeAt(e) - gx) / mx;
    t[i] = n;
  }
  return t;
}
var bx = _x(yx), En = {
  createCanvas: function() {
    return typeof document < "u" && document.createElement("canvas");
  },
  measureText: /* @__PURE__ */ function() {
    var r, t;
    return function(e, i) {
      if (!r) {
        var n = En.createCanvas();
        r = n && n.getContext("2d");
      }
      if (r)
        return t !== i && (t = r.font = i || ki), r.measureText(e);
      e = e || "", i = i || ki;
      var a = /((?:\d+)?\.?\d*)px/.exec(i), o = a && +a[1] || wc, s = 0;
      if (i.indexOf("mono") >= 0)
        s = o * e.length;
      else
        for (var l = 0; l < e.length; l++) {
          var u = bx[e[l]];
          s += u == null ? o : u * o;
        }
      return { width: s };
    };
  }(),
  loadImage: function(r, t, e) {
    var i = new Image();
    return i.onload = t, i.onerror = e, i.src = r, i;
  }
}, Zy = On([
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
}, {}), qy = On([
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
}, {}), fo = Object.prototype.toString, yl = Array.prototype, Sx = yl.forEach, xx = yl.filter, Mc = yl.slice, Mx = yl.map, sd = (function() {
}).constructor, Ao = sd ? sd.prototype : null, Tc = "__proto__", Tx = 2311;
function Ky() {
  return Tx++;
}
function Cc() {
  for (var r = [], t = 0; t < arguments.length; t++)
    r[t] = arguments[t];
  typeof console < "u" && console.error.apply(console, r);
}
function q(r) {
  if (r == null || typeof r != "object")
    return r;
  var t = r, e = fo.call(r);
  if (e === "[object Array]") {
    if (!Ra(r)) {
      t = [];
      for (var i = 0, n = r.length; i < n; i++)
        t[i] = q(r[i]);
    }
  } else if (qy[e]) {
    if (!Ra(r)) {
      var a = r.constructor;
      if (a.from)
        t = a.from(r);
      else {
        t = new a(r.length);
        for (var i = 0, n = r.length; i < n; i++)
          t[i] = r[i];
      }
    }
  } else if (!Zy[e] && !Ra(r) && !Za(r)) {
    t = {};
    for (var o in r)
      r.hasOwnProperty(o) && o !== Tc && (t[o] = q(r[o]));
  }
  return t;
}
function ot(r, t, e) {
  if (!Y(t) || !Y(r))
    return e ? q(t) : r;
  for (var i in t)
    if (t.hasOwnProperty(i) && i !== Tc) {
      var n = r[i], a = t[i];
      Y(a) && Y(n) && !B(a) && !B(n) && !Za(a) && !Za(n) && !ld(a) && !ld(n) && !Ra(a) && !Ra(n) ? ot(n, a, e) : (e || !(i in r)) && (r[i] = q(t[i]));
    }
  return r;
}
function N(r, t) {
  if (Object.assign)
    Object.assign(r, t);
  else
    for (var e in t)
      t.hasOwnProperty(e) && e !== Tc && (r[e] = t[e]);
  return r;
}
function ht(r, t, e) {
  for (var i = mt(t), n = 0, a = i.length; n < a; n++) {
    var o = i[n];
    r[o] == null && (r[o] = t[o]);
  }
  return r;
}
function st(r, t) {
  if (r) {
    if (r.indexOf)
      return r.indexOf(t);
    for (var e = 0, i = r.length; e < i; e++)
      if (r[e] === t)
        return e;
  }
  return -1;
}
function Cx(r, t) {
  var e = r.prototype;
  function i() {
  }
  i.prototype = t.prototype, r.prototype = new i();
  for (var n in e)
    e.hasOwnProperty(n) && (r.prototype[n] = e[n]);
  r.prototype.constructor = r, r.superClass = t;
}
function He(r, t, e) {
  if (r = "prototype" in r ? r.prototype : r, t = "prototype" in t ? t.prototype : t, Object.getOwnPropertyNames)
    for (var i = Object.getOwnPropertyNames(t), n = 0; n < i.length; n++) {
      var a = i[n];
      a !== "constructor" && r[a] == null && (r[a] = t[a]);
    }
  else
    ht(r, t);
}
function ie(r) {
  return !r || typeof r == "string" ? !1 : typeof r.length == "number";
}
function A(r, t, e) {
  if (r && t)
    if (r.forEach && r.forEach === Sx)
      r.forEach(t, e);
    else if (r.length === +r.length)
      for (var i = 0, n = r.length; i < n; i++)
        t.call(e, r[i], i, r);
    else
      for (var a in r)
        r.hasOwnProperty(a) && t.call(e, r[a], a, r);
}
function W(r, t, e) {
  if (!r)
    return [];
  if (!t)
    return Ac(r);
  if (r.map && r.map === Mx)
    return r.map(t, e);
  for (var i = [], n = 0, a = r.length; n < a; n++)
    i.push(t.call(e, r[n], n, r));
  return i;
}
function On(r, t, e, i) {
  if (r && t) {
    for (var n = 0, a = r.length; n < a; n++)
      e = t.call(i, e, r[n], n, r);
    return e;
  }
}
function Mt(r, t, e) {
  if (!r)
    return [];
  if (!t)
    return Ac(r);
  if (r.filter && r.filter === xx)
    return r.filter(t, e);
  for (var i = [], n = 0, a = r.length; n < a; n++)
    t.call(e, r[n], n, r) && i.push(r[n]);
  return i;
}
function mt(r) {
  if (!r)
    return [];
  if (Object.keys)
    return Object.keys(r);
  var t = [];
  for (var e in r)
    r.hasOwnProperty(e) && t.push(e);
  return t;
}
function Ax(r, t) {
  for (var e = [], i = 2; i < arguments.length; i++)
    e[i - 2] = arguments[i];
  return function() {
    return r.apply(t, e.concat(Mc.call(arguments)));
  };
}
var U = Ao && X(Ao.bind) ? Ao.call.bind(Ao.bind) : Ax;
function pt(r) {
  for (var t = [], e = 1; e < arguments.length; e++)
    t[e - 1] = arguments[e];
  return function() {
    return r.apply(this, t.concat(Mc.call(arguments)));
  };
}
function B(r) {
  return Array.isArray ? Array.isArray(r) : fo.call(r) === "[object Array]";
}
function X(r) {
  return typeof r == "function";
}
function G(r) {
  return typeof r == "string";
}
function tf(r) {
  return fo.call(r) === "[object String]";
}
function yt(r) {
  return typeof r == "number";
}
function Y(r) {
  var t = typeof r;
  return t === "function" || !!r && t === "object";
}
function ld(r) {
  return !!Zy[fo.call(r)];
}
function ne(r) {
  return !!qy[fo.call(r)];
}
function Za(r) {
  return typeof r == "object" && typeof r.nodeType == "number" && typeof r.ownerDocument == "object";
}
function _l(r) {
  return r.colorStops != null;
}
function Dx(r) {
  return r.image != null;
}
function Bs(r) {
  return r !== r;
}
function Ei() {
  for (var r = [], t = 0; t < arguments.length; t++)
    r[t] = arguments[t];
  for (var e = 0, i = r.length; e < i; e++)
    if (r[e] != null)
      return r[e];
}
function j(r, t) {
  return r ?? t;
}
function bs(r, t, e) {
  return r ?? t ?? e;
}
function Ac(r) {
  for (var t = [], e = 1; e < arguments.length; e++)
    t[e - 1] = arguments[e];
  return Mc.apply(r, t);
}
function Qy(r) {
  if (typeof r == "number")
    return [r, r, r, r];
  var t = r.length;
  return t === 2 ? [r[0], r[1], r[0], r[1]] : t === 3 ? [r[0], r[1], r[2], r[1]] : r;
}
function er(r, t) {
  if (!r)
    throw new Error(t);
}
function je(r) {
  return r == null ? null : typeof r.trim == "function" ? r.trim() : r.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
}
var jy = "__ec_primitive__";
function ef(r) {
  r[jy] = !0;
}
function Ra(r) {
  return r[jy];
}
var Lx = function() {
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
    return mt(this.data);
  }, r.prototype.forEach = function(t) {
    var e = this.data;
    for (var i in e)
      e.hasOwnProperty(i) && t(e[i], i);
  }, r;
}(), Jy = typeof Map == "function";
function Ix() {
  return Jy ? /* @__PURE__ */ new Map() : new Lx();
}
var Px = function() {
  function r(t) {
    var e = B(t);
    this.data = Ix();
    var i = this;
    t instanceof r ? t.each(n) : t && A(t, n);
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
    return Jy ? Array.from(t) : t;
  }, r.prototype.removeKey = function(t) {
    this.data.delete(t);
  }, r;
}();
function Q(r) {
  return new Px(r);
}
function Rx(r, t) {
  for (var e = new r.constructor(r.length + t.length), i = 0; i < r.length; i++)
    e[i] = r[i];
  for (var n = r.length, i = 0; i < t.length; i++)
    e[i + n] = t[i];
  return e;
}
function bl(r, t) {
  var e;
  if (Object.create)
    e = Object.create(r);
  else {
    var i = function() {
    };
    i.prototype = r, e = new i();
  }
  return t && N(e, t), e;
}
function t0(r) {
  var t = r.style;
  t.webkitUserSelect = "none", t.userSelect = "none", t.webkitTapHighlightColor = "rgba(0,0,0,0)", t["-webkit-touch-callout"] = "none";
}
function Oi(r, t) {
  return r.hasOwnProperty(t);
}
function Ut() {
}
var kx = 180 / Math.PI;
function Nn(r, t) {
  return r == null && (r = 0), t == null && (t = 0), [r, t];
}
function Ex(r) {
  return [r[0], r[1]];
}
function ud(r, t, e) {
  return r[0] = t[0] + e[0], r[1] = t[1] + e[1], r;
}
function e0(r, t, e) {
  return r[0] = t[0] - e[0], r[1] = t[1] - e[1], r;
}
function Ox(r) {
  return Math.sqrt(Nx(r));
}
function Nx(r) {
  return r[0] * r[0] + r[1] * r[1];
}
function ou(r, t, e) {
  return r[0] = t[0] * e, r[1] = t[1] * e, r;
}
function Dc(r, t) {
  var e = Ox(t);
  return e === 0 ? (r[0] = 0, r[1] = 0) : (r[0] = t[0] / e, r[1] = t[1] / e), r;
}
function rf(r, t) {
  return Math.sqrt((r[0] - t[0]) * (r[0] - t[0]) + (r[1] - t[1]) * (r[1] - t[1]));
}
var nf = rf;
function Bx(r, t) {
  return (r[0] - t[0]) * (r[0] - t[0]) + (r[1] - t[1]) * (r[1] - t[1]);
}
var _n = Bx;
function su(r, t, e, i) {
  return r[0] = t[0] + i * (e[0] - t[0]), r[1] = t[1] + i * (e[1] - t[1]), r;
}
function Ce(r, t, e) {
  var i = t[0], n = t[1];
  return r[0] = e[0] * i + e[2] * n + e[4], r[1] = e[1] * i + e[3] * n + e[5], r;
}
function cn(r, t, e) {
  return r[0] = Math.min(t[0], e[0]), r[1] = Math.min(t[1], e[1]), r;
}
function vn(r, t, e) {
  return r[0] = Math.max(t[0], e[0]), r[1] = Math.max(t[1], e[1]), r;
}
var Wi = /* @__PURE__ */ function() {
  function r(t, e) {
    this.target = t, this.topTarget = e && e.topTarget;
  }
  return r;
}(), zx = function() {
  function r(t) {
    this.handler = t, t.on("mousedown", this._dragStart, this), t.on("mousemove", this._drag, this), t.on("mouseup", this._dragEnd, this);
  }
  return r.prototype._dragStart = function(t) {
    for (var e = t.target; e && !e.draggable; )
      e = e.parent || e.__hostTarget;
    e && (this._draggingTarget = e, e.dragging = !0, this._x = t.offsetX, this._y = t.offsetY, this.handler.dispatchToElement(new Wi(e, t), "dragstart", t.event));
  }, r.prototype._drag = function(t) {
    var e = this._draggingTarget;
    if (e) {
      var i = t.offsetX, n = t.offsetY, a = i - this._x, o = n - this._y;
      this._x = i, this._y = n, e.drift(a, o, t), this.handler.dispatchToElement(new Wi(e, t), "drag", t.event);
      var s = this.handler.findHover(i, n, e).target, l = this._dropTarget;
      this._dropTarget = s, e !== s && (l && s !== l && this.handler.dispatchToElement(new Wi(l, t), "dragleave", t.event), s && s !== l && this.handler.dispatchToElement(new Wi(s, t), "dragenter", t.event));
    }
  }, r.prototype._dragEnd = function(t) {
    var e = this._draggingTarget;
    e && (e.dragging = !1), this.handler.dispatchToElement(new Wi(e, t), "dragend", t.event), this._dropTarget && this.handler.dispatchToElement(new Wi(this._dropTarget, t), "drop", t.event), this._draggingTarget = null, this._dropTarget = null;
  }, r;
}(), Ge = function() {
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
}(), Fx = Math.log(2);
function af(r, t, e, i, n, a) {
  var o = i + "-" + n, s = r.length;
  if (a.hasOwnProperty(o))
    return a[o];
  if (t === 1) {
    var l = Math.round(Math.log((1 << s) - 1 & ~n) / Fx);
    return r[e][l];
  }
  for (var u = i | 1 << e, h = e + 1; i & 1 << h; )
    h++;
  for (var f = 0, v = 0, c = 0; v < s; v++) {
    var d = 1 << v;
    d & n || (f += (c % 2 ? -1 : 1) * r[e][v] * af(r, t - 1, h, u, n | d, a), c++);
  }
  return a[o] = f, f;
}
function hd(r, t) {
  var e = [
    [r[0], r[1], 1, 0, 0, 0, -t[0] * r[0], -t[0] * r[1]],
    [0, 0, 0, r[0], r[1], 1, -t[1] * r[0], -t[1] * r[1]],
    [r[2], r[3], 1, 0, 0, 0, -t[2] * r[2], -t[2] * r[3]],
    [0, 0, 0, r[2], r[3], 1, -t[3] * r[2], -t[3] * r[3]],
    [r[4], r[5], 1, 0, 0, 0, -t[4] * r[4], -t[4] * r[5]],
    [0, 0, 0, r[4], r[5], 1, -t[5] * r[4], -t[5] * r[5]],
    [r[6], r[7], 1, 0, 0, 0, -t[6] * r[6], -t[6] * r[7]],
    [0, 0, 0, r[6], r[7], 1, -t[7] * r[6], -t[7] * r[7]]
  ], i = {}, n = af(e, 8, 0, 0, 0, i);
  if (n !== 0) {
    for (var a = [], o = 0; o < 8; o++)
      for (var s = 0; s < 8; s++)
        a[s] == null && (a[s] = 0), a[s] += ((o + s) % 2 ? -1 : 1) * af(e, 7, o === 0 ? 1 : 0, 1 << o, 1 << s, i) / n * t[o];
    return function(l, u, h) {
      var f = u * a[6] + h * a[7] + 1;
      l[0] = (u * a[0] + h * a[1] + a[2]) / f, l[1] = (u * a[3] + h * a[4] + a[5]) / f;
    };
  }
}
var fd = "___zrEVENTSAVED", lu = [];
function Vx(r, t, e, i, n) {
  return of(lu, t, i, n, !0) && of(r, e, lu[0], lu[1]);
}
function of(r, t, e, i, n) {
  if (t.getBoundingClientRect && K.domSupported && !r0(t)) {
    var a = t[fd] || (t[fd] = {}), o = $x(t, a), s = Hx(o, a, n);
    if (s)
      return s(r, e, i), !0;
  }
  return !1;
}
function $x(r, t) {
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
function Hx(r, t, e) {
  for (var i = e ? "invTrans" : "trans", n = t[i], a = t.srcCoords, o = [], s = [], l = !0, u = 0; u < 4; u++) {
    var h = r[u].getBoundingClientRect(), f = 2 * u, v = h.left, c = h.top;
    o.push(v, c), l = l && a && v === a[f] && c === a[f + 1], s.push(r[u].offsetLeft, r[u].offsetTop);
  }
  return l && n ? n : (t.srcCoords = o, t[i] = e ? hd(s, o) : hd(o, s));
}
function r0(r) {
  return r.nodeName.toUpperCase() === "CANVAS";
}
var Gx = /([&<>"'])/g, Wx = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};
function jt(r) {
  return r == null ? "" : (r + "").replace(Gx, function(t, e) {
    return Wx[e];
  });
}
var Ux = /^(?:mouse|pointer|contextmenu|drag|drop)|click/, uu = [], Yx = K.browser.firefox && +K.browser.version.split(".")[0] < 39;
function sf(r, t, e, i) {
  return e = e || {}, i ? cd(r, t, e) : Yx && t.layerX != null && t.layerX !== t.offsetX ? (e.zrX = t.layerX, e.zrY = t.layerY) : t.offsetX != null ? (e.zrX = t.offsetX, e.zrY = t.offsetY) : cd(r, t, e), e;
}
function cd(r, t, e) {
  if (K.domSupported && r.getBoundingClientRect) {
    var i = t.clientX, n = t.clientY;
    if (r0(r)) {
      var a = r.getBoundingClientRect();
      e.zrX = i - a.left, e.zrY = n - a.top;
      return;
    } else if (of(uu, r, i, n)) {
      e.zrX = uu[0], e.zrY = uu[1];
      return;
    }
  }
  e.zrX = e.zrY = 0;
}
function Lc(r) {
  return r || window.event;
}
function _e(r, t, e) {
  if (t = Lc(t), t.zrX != null)
    return t;
  var i = t.type, n = i && i.indexOf("touch") >= 0;
  if (n) {
    var o = i !== "touchend" ? t.targetTouches[0] : t.changedTouches[0];
    o && sf(r, o, t, e);
  } else {
    sf(r, t, t, e);
    var a = Xx(t);
    t.zrDelta = a ? a / 120 : -(t.detail || 0) / 3;
  }
  var s = t.button;
  return t.which == null && s !== void 0 && Ux.test(t.type) && (t.which = s & 1 ? 1 : s & 2 ? 3 : s & 4 ? 2 : 0), t;
}
function Xx(r) {
  var t = r.wheelDelta;
  if (t)
    return t;
  var e = r.deltaX, i = r.deltaY;
  if (e == null || i == null)
    return t;
  var n = Math.abs(i !== 0 ? i : e), a = i > 0 ? -1 : i < 0 ? 1 : e > 0 ? -1 : 1;
  return 3 * n * a;
}
function Zx(r, t, e, i) {
  r.addEventListener(t, e, i);
}
function qx(r, t, e, i) {
  r.removeEventListener(t, e, i);
}
var gr = function(r) {
  r.preventDefault(), r.stopPropagation(), r.cancelBubble = !0;
};
function vd(r) {
  return r.which === 2 || r.which === 3;
}
var Kx = function() {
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
        var l = n[o], u = sf(i, l, {});
        a.points.push([u.zrX, u.zrY]), a.touches.push(l);
      }
      this._track.push(a);
    }
  }, r.prototype._recognize = function(t) {
    for (var e in hu)
      if (hu.hasOwnProperty(e)) {
        var i = hu[e](this._track, t);
        if (i)
          return i;
      }
  }, r;
}();
function dd(r) {
  var t = r[1][0] - r[0][0], e = r[1][1] - r[0][1];
  return Math.sqrt(t * t + e * e);
}
function Qx(r) {
  return [
    (r[0][0] + r[1][0]) / 2,
    (r[0][1] + r[1][1]) / 2
  ];
}
var hu = {
  pinch: function(r, t) {
    var e = r.length;
    if (e) {
      var i = (r[e - 1] || {}).points, n = (r[e - 2] || {}).points || i;
      if (n && n.length > 1 && i && i.length > 1) {
        var a = dd(i) / dd(n);
        !isFinite(a) && (a = 1), t.pinchScale = a;
        var o = Qx(i);
        return t.pinchX = o[0], t.pinchY = o[1], {
          type: "pinch",
          target: r[0].target,
          event: t
        };
      }
    }
  }
};
function bn() {
  return [1, 0, 0, 1, 0, 0];
}
function Ic(r) {
  return r[0] = 1, r[1] = 0, r[2] = 0, r[3] = 1, r[4] = 0, r[5] = 0, r;
}
function jx(r, t) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r[4] = t[4], r[5] = t[5], r;
}
function Sn(r, t, e) {
  var i = t[0] * e[0] + t[2] * e[1], n = t[1] * e[0] + t[3] * e[1], a = t[0] * e[2] + t[2] * e[3], o = t[1] * e[2] + t[3] * e[3], s = t[0] * e[4] + t[2] * e[5] + t[4], l = t[1] * e[4] + t[3] * e[5] + t[5];
  return r[0] = i, r[1] = n, r[2] = a, r[3] = o, r[4] = s, r[5] = l, r;
}
function lf(r, t, e) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r[4] = t[4] + e[0], r[5] = t[5] + e[1], r;
}
function Pc(r, t, e, i) {
  i === void 0 && (i = [0, 0]);
  var n = t[0], a = t[2], o = t[4], s = t[1], l = t[3], u = t[5], h = Math.sin(e), f = Math.cos(e);
  return r[0] = n * f + s * h, r[1] = -n * h + s * f, r[2] = a * f + l * h, r[3] = -a * h + f * l, r[4] = f * (o - i[0]) + h * (u - i[1]) + i[0], r[5] = f * (u - i[1]) - h * (o - i[0]) + i[1], r;
}
function Jx(r, t, e) {
  var i = e[0], n = e[1];
  return r[0] = t[0] * i, r[1] = t[1] * n, r[2] = t[2] * i, r[3] = t[3] * n, r[4] = t[4] * i, r[5] = t[5] * n, r;
}
function Sl(r, t) {
  var e = t[0], i = t[2], n = t[4], a = t[1], o = t[3], s = t[5], l = e * o - a * i;
  return l ? (l = 1 / l, r[0] = o * l, r[1] = -a * l, r[2] = -i * l, r[3] = e * l, r[4] = (i * s - o * n) * l, r[5] = (a * n - e * s) * l, r) : null;
}
var it = function() {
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
}(), Do = Math.min, Lo = Math.max, Yr = new it(), Xr = new it(), Zr = new it(), qr = new it(), qn = new it(), Kn = new it(), ut = function() {
  function r(t, e, i, n) {
    i < 0 && (t = t + i, i = -i), n < 0 && (e = e + n, n = -n), this.x = t, this.y = e, this.width = i, this.height = n;
  }
  return r.prototype.union = function(t) {
    var e = Do(t.x, this.x), i = Do(t.y, this.y);
    isFinite(this.x) && isFinite(this.width) ? this.width = Lo(t.x + t.width, this.x + this.width) - e : this.width = t.width, isFinite(this.y) && isFinite(this.height) ? this.height = Lo(t.y + t.height, this.y + this.height) - i : this.height = t.height, this.x = e, this.y = i;
  }, r.prototype.applyTransform = function(t) {
    r.applyTransform(this, this, t);
  }, r.prototype.calculateTransform = function(t) {
    var e = this, i = t.width / e.width, n = t.height / e.height, a = bn();
    return lf(a, a, [-e.x, -e.y]), Jx(a, a, [i, n]), lf(a, a, [t.x, t.y]), a;
  }, r.prototype.intersect = function(t, e) {
    if (!t)
      return !1;
    t instanceof r || (t = r.create(t));
    var i = this, n = i.x, a = i.x + i.width, o = i.y, s = i.y + i.height, l = t.x, u = t.x + t.width, h = t.y, f = t.y + t.height, v = !(a < l || u < n || s < h || f < o);
    if (e) {
      var c = 1 / 0, d = 0, p = Math.abs(a - l), g = Math.abs(u - n), m = Math.abs(s - h), y = Math.abs(f - o), _ = Math.min(p, g), b = Math.min(m, y);
      a < l || u < n ? _ > d && (d = _, p < g ? it.set(Kn, -p, 0) : it.set(Kn, g, 0)) : _ < c && (c = _, p < g ? it.set(qn, p, 0) : it.set(qn, -g, 0)), s < h || f < o ? b > d && (d = b, m < y ? it.set(Kn, 0, -m) : it.set(Kn, 0, y)) : _ < c && (c = _, m < y ? it.set(qn, 0, m) : it.set(qn, 0, -y));
    }
    return e && it.copy(e, v ? qn : Kn), v;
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
    Yr.x = Zr.x = e.x, Yr.y = qr.y = e.y, Xr.x = qr.x = e.x + e.width, Xr.y = Zr.y = e.y + e.height, Yr.transform(i), qr.transform(i), Xr.transform(i), Zr.transform(i), t.x = Do(Yr.x, Xr.x, Zr.x, qr.x), t.y = Do(Yr.y, Xr.y, Zr.y, qr.y);
    var l = Lo(Yr.x, Xr.x, Zr.x, qr.x), u = Lo(Yr.y, Xr.y, Zr.y, qr.y);
    t.width = l - t.x, t.height = u - t.y;
  }, r;
}(), i0 = "silent";
function tw(r, t, e) {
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
    stop: ew
  };
}
function ew() {
  gr(this.event);
}
var rw = function(r) {
  O(t, r);
  function t() {
    var e = r !== null && r.apply(this, arguments) || this;
    return e.handler = null, e;
  }
  return t.prototype.dispose = function() {
  }, t.prototype.setCursor = function() {
  }, t;
}(Ge), Qn = /* @__PURE__ */ function() {
  function r(t, e) {
    this.x = t, this.y = e;
  }
  return r;
}(), iw = [
  "click",
  "dblclick",
  "mousewheel",
  "mouseout",
  "mouseup",
  "mousedown",
  "mousemove",
  "contextmenu"
], fu = new ut(0, 0, 0, 0), n0 = function(r) {
  O(t, r);
  function t(e, i, n, a, o) {
    var s = r.call(this) || this;
    return s._hovered = new Qn(0, 0), s.storage = e, s.painter = i, s.painterRoot = a, s._pointerSize = o, n = n || new rw(), s.proxy = null, s.setHandlerProxy(n), s._draggingMgr = new zx(s), s;
  }
  return t.prototype.setHandlerProxy = function(e) {
    this.proxy && this.proxy.dispose(), e && (A(iw, function(i) {
      e.on && e.on(i, this[i], this);
    }, this), e.handler = this), this.proxy = e;
  }, t.prototype.mousemove = function(e) {
    var i = e.zrX, n = e.zrY, a = a0(this, i, n), o = this._hovered, s = o.target;
    s && !s.__zr && (o = this.findHover(o.x, o.y), s = o.target);
    var l = this._hovered = a ? new Qn(i, n) : this.findHover(i, n), u = l.target, h = this.proxy;
    h.setCursor && h.setCursor(u ? u.cursor : "default"), s && u !== s && this.dispatchToElement(o, "mouseout", e), this.dispatchToElement(l, "mousemove", e), u && u !== s && this.dispatchToElement(l, "mouseover", e);
  }, t.prototype.mouseout = function(e) {
    var i = e.zrEventControl;
    i !== "only_globalout" && this.dispatchToElement(this._hovered, "mouseout", e), i !== "no_globalout" && this.trigger("globalout", { type: "globalout", event: e });
  }, t.prototype.resize = function() {
    this._hovered = new Qn(0, 0);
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
      for (var o = "on" + i, s = tw(i, e, n); a && (a[o] && (s.cancelBubble = !!a[o].call(a, s)), a.trigger(i, s), a = a.__hostTarget ? a.__hostTarget : a.parent, !s.cancelBubble); )
        ;
      s.cancelBubble || (this.trigger(i, s), this.painter && this.painter.eachOtherLayer && this.painter.eachOtherLayer(function(l) {
        typeof l[o] == "function" && l[o].call(l, s), l.trigger && l.trigger(i, s);
      }));
    }
  }, t.prototype.findHover = function(e, i, n) {
    var a = this.storage.getDisplayList(), o = new Qn(e, i);
    if (pd(a, o, e, i, n), this._pointerSize && !o.target) {
      for (var s = [], l = this._pointerSize, u = l / 2, h = new ut(e - u, i - u, l, l), f = a.length - 1; f >= 0; f--) {
        var v = a[f];
        v !== n && !v.ignore && !v.ignoreCoarsePointer && (!v.parent || !v.parent.ignoreCoarsePointer) && (fu.copy(v.getBoundingRect()), v.transform && fu.applyTransform(v.transform), fu.intersect(h) && s.push(v));
      }
      if (s.length)
        for (var c = 4, d = Math.PI / 12, p = Math.PI * 2, g = 0; g < u; g += c)
          for (var m = 0; m < p; m += d) {
            var y = e + g * Math.cos(m), _ = i + g * Math.sin(m);
            if (pd(s, o, y, _, n), o.target)
              return o;
          }
    }
    return o;
  }, t.prototype.processGesture = function(e, i) {
    this._gestureMgr || (this._gestureMgr = new Kx());
    var n = this._gestureMgr;
    i === "start" && n.clear();
    var a = n.recognize(e, this.findHover(e.zrX, e.zrY, null).target, this.proxy.dom);
    if (i === "end" && n.clear(), a) {
      var o = a.type;
      e.gestureEvent = o;
      var s = new Qn();
      s.target = a.target, this.dispatchToElement(s, o, a.event);
    }
  }, t;
}(Ge);
A(["click", "mousedown", "mouseup", "mousewheel", "dblclick", "contextmenu"], function(r) {
  n0.prototype[r] = function(t) {
    var e = t.zrX, i = t.zrY, n = a0(this, e, i), a, o;
    if ((r !== "mouseup" || !n) && (a = this.findHover(e, i), o = a.target), r === "mousedown")
      this._downEl = o, this._downPoint = [t.zrX, t.zrY], this._upEl = o;
    else if (r === "mouseup")
      this._upEl = o;
    else if (r === "click") {
      if (this._downEl !== this._upEl || !this._downPoint || nf(this._downPoint, [t.zrX, t.zrY]) > 4)
        return;
      this._downPoint = null;
    }
    this.dispatchToElement(a, r, t);
  };
});
function nw(r, t, e) {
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
    return n ? i0 : !0;
  }
  return !1;
}
function pd(r, t, e, i, n) {
  for (var a = r.length - 1; a >= 0; a--) {
    var o = r[a], s = void 0;
    if (o !== n && !o.ignore && (s = nw(o, e, i)) && (!t.topTarget && (t.topTarget = o), s !== i0)) {
      t.target = o;
      break;
    }
  }
}
function a0(r, t, e) {
  var i = r.painter;
  return t < 0 || t > i.getWidth() || e < 0 || e > i.getHeight();
}
var o0 = 32, jn = 7;
function aw(r) {
  for (var t = 0; r >= o0; )
    t |= r & 1, r >>= 1;
  return r + t;
}
function gd(r, t, e, i) {
  var n = t + 1;
  if (n === e)
    return 1;
  if (i(r[n++], r[t]) < 0) {
    for (; n < e && i(r[n], r[n - 1]) < 0; )
      n++;
    ow(r, t, n);
  } else
    for (; n < e && i(r[n], r[n - 1]) >= 0; )
      n++;
  return n - t;
}
function ow(r, t, e) {
  for (e--; t < e; ) {
    var i = r[t];
    r[t++] = r[e], r[e--] = i;
  }
}
function md(r, t, e, i, n) {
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
function cu(r, t, e, i, n, a) {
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
function vu(r, t, e, i, n, a) {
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
function sw(r, t) {
  var e = jn, i, n, a = 0, o = [];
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
    var y = vu(r[g], r, d, p, 0, t);
    d += y, p -= y, p !== 0 && (m = cu(r[d + p - 1], r, g, m, m - 1, t), m !== 0 && (p <= m ? f(d, p, g, m) : v(d, p, g, m)));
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
        if (S = vu(r[_], o, y, d, 0, t), S !== 0) {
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
        if (w = cu(o[y], r, _, g, 0, t), w !== 0) {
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
      } while (S >= jn || w >= jn);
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
      var T = 0, C = 0, D = !1;
      do
        if (t(o[_], r[y]) < 0) {
          if (r[b--] = r[y--], T++, C = 0, --d === 0) {
            D = !0;
            break;
          }
        } else if (r[b--] = o[_--], C++, T = 0, --g === 1) {
          D = !0;
          break;
        }
      while ((T | C) < w);
      if (D)
        break;
      do {
        if (T = d - vu(o[_], r, c, d, d - 1, t), T !== 0) {
          for (b -= T, y -= T, d -= T, S = b + 1, x = y + 1, m = T - 1; m >= 0; m--)
            r[S + m] = r[x + m];
          if (d === 0) {
            D = !0;
            break;
          }
        }
        if (r[b--] = o[_--], --g === 1) {
          D = !0;
          break;
        }
        if (C = g - cu(r[y], o, 0, g, g - 1, t), C !== 0) {
          for (b -= C, _ -= C, g -= C, S = b + 1, x = _ + 1, m = 0; m < C; m++)
            r[S + m] = o[x + m];
          if (g <= 1) {
            D = !0;
            break;
          }
        }
        if (r[b--] = r[y--], --d === 0) {
          D = !0;
          break;
        }
        w--;
      } while (T >= jn || C >= jn);
      if (D)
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
function Ss(r, t, e, i) {
  e || (e = 0), i || (i = r.length);
  var n = i - e;
  if (!(n < 2)) {
    var a = 0;
    if (n < o0) {
      a = gd(r, e, i, t), md(r, e, i, e + a, t);
      return;
    }
    var o = sw(r, t), s = aw(n);
    do {
      if (a = gd(r, e, i, t), a < s) {
        var l = n;
        l > s && (l = s), md(r, e, e + l, e + a, t), a = l;
      }
      o.pushRun(e, a), o.mergeRuns(), n -= a, e += a;
    } while (n !== 0);
    o.forceMergeRuns();
  }
}
var he = 1, wa = 2, un = 4, yd = !1;
function du() {
  yd || (yd = !0, console.warn("z / z2 / zlevel of displayable is invalid, which may cause unexpected errors"));
}
function _d(r, t) {
  return r.zlevel === t.zlevel ? r.z === t.z ? r.z2 - t.z2 : r.z - t.z : r.zlevel - t.zlevel;
}
var lw = function() {
  function r() {
    this._roots = [], this._displayList = [], this._displayListLen = 0, this.displayableSortFunc = _d;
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
    i.length = this._displayListLen, Ss(i, _d);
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
          t.__dirty && (u.__dirty |= he), this._updateAndAddDisplayable(u, e, i);
        }
        t.__dirty = 0;
      } else {
        var h = t;
        e && e.length ? h.__clipPaths = e : h.__clipPaths && h.__clipPaths.length > 0 && (h.__clipPaths = []), isNaN(h.z) && (du(), h.z = 0), isNaN(h.z2) && (du(), h.z2 = 0), isNaN(h.zlevel) && (du(), h.zlevel = 0), this._displayList[this._displayListLen++] = h;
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
    var n = st(this._roots, t);
    n >= 0 && this._roots.splice(n, 1);
  }, r.prototype.delAllRoots = function() {
    this._roots = [], this._displayList = [], this._displayListLen = 0;
  }, r.prototype.getRoots = function() {
    return this._roots;
  }, r.prototype.dispose = function() {
    this._displayList = null, this._roots = null;
  }, r;
}(), zs;
zs = K.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function(r) {
  return setTimeout(r, 16);
};
var ka = {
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
    return 1 - ka.bounceOut(1 - r);
  },
  bounceOut: function(r) {
    return r < 1 / 2.75 ? 7.5625 * r * r : r < 2 / 2.75 ? 7.5625 * (r -= 1.5 / 2.75) * r + 0.75 : r < 2.5 / 2.75 ? 7.5625 * (r -= 2.25 / 2.75) * r + 0.9375 : 7.5625 * (r -= 2.625 / 2.75) * r + 0.984375;
  },
  bounceInOut: function(r) {
    return r < 0.5 ? ka.bounceIn(r * 2) * 0.5 : ka.bounceOut(r * 2 - 1) * 0.5 + 0.5;
  }
}, Io = Math.pow, Vr = Math.sqrt, Fs = 1e-8, s0 = 1e-4, bd = Vr(3), Po = 1 / 3, Qe = Nn(), xe = Nn(), xn = Nn();
function Or(r) {
  return r > -Fs && r < Fs;
}
function l0(r) {
  return r > Fs || r < -Fs;
}
function Rt(r, t, e, i, n) {
  var a = 1 - n;
  return a * a * (a * r + 3 * n * t) + n * n * (n * i + 3 * a * e);
}
function Sd(r, t, e, i, n) {
  var a = 1 - n;
  return 3 * (((t - r) * a + 2 * (e - t) * n) * a + (i - e) * n * n);
}
function Vs(r, t, e, i, n, a) {
  var o = i + 3 * (t - e) - r, s = 3 * (e - t * 2 + r), l = 3 * (t - r), u = r - n, h = s * s - 3 * o * l, f = s * l - 9 * o * u, v = l * l - 3 * s * u, c = 0;
  if (Or(h) && Or(f))
    if (Or(s))
      a[0] = 0;
    else {
      var d = -l / s;
      d >= 0 && d <= 1 && (a[c++] = d);
    }
  else {
    var p = f * f - 4 * h * v;
    if (Or(p)) {
      var g = f / h, d = -s / o + g, m = -g / 2;
      d >= 0 && d <= 1 && (a[c++] = d), m >= 0 && m <= 1 && (a[c++] = m);
    } else if (p > 0) {
      var y = Vr(p), _ = h * s + 1.5 * o * (-f + y), b = h * s + 1.5 * o * (-f - y);
      _ < 0 ? _ = -Io(-_, Po) : _ = Io(_, Po), b < 0 ? b = -Io(-b, Po) : b = Io(b, Po);
      var d = (-s - (_ + b)) / (3 * o);
      d >= 0 && d <= 1 && (a[c++] = d);
    } else {
      var x = (2 * h * s - 3 * o * f) / (2 * Vr(h * h * h)), S = Math.acos(x) / 3, w = Vr(h), T = Math.cos(S), d = (-s - 2 * w * T) / (3 * o), m = (-s + w * (T + bd * Math.sin(S))) / (3 * o), C = (-s + w * (T - bd * Math.sin(S))) / (3 * o);
      d >= 0 && d <= 1 && (a[c++] = d), m >= 0 && m <= 1 && (a[c++] = m), C >= 0 && C <= 1 && (a[c++] = C);
    }
  }
  return c;
}
function u0(r, t, e, i, n) {
  var a = 6 * e - 12 * t + 6 * r, o = 9 * t + 3 * i - 3 * r - 9 * e, s = 3 * t - 3 * r, l = 0;
  if (Or(o)) {
    if (l0(a)) {
      var u = -s / a;
      u >= 0 && u <= 1 && (n[l++] = u);
    }
  } else {
    var h = a * a - 4 * o * s;
    if (Or(h))
      n[0] = -a / (2 * o);
    else if (h > 0) {
      var f = Vr(h), u = (-a + f) / (2 * o), v = (-a - f) / (2 * o);
      u >= 0 && u <= 1 && (n[l++] = u), v >= 0 && v <= 1 && (n[l++] = v);
    }
  }
  return l;
}
function $s(r, t, e, i, n, a) {
  var o = (t - r) * n + r, s = (e - t) * n + t, l = (i - e) * n + e, u = (s - o) * n + o, h = (l - s) * n + s, f = (h - u) * n + u;
  a[0] = r, a[1] = o, a[2] = u, a[3] = f, a[4] = f, a[5] = h, a[6] = l, a[7] = i;
}
function h0(r, t, e, i, n, a, o, s, l, u, h) {
  var f, v = 5e-3, c = 1 / 0, d, p, g, m;
  Qe[0] = l, Qe[1] = u;
  for (var y = 0; y < 1; y += 0.05)
    xe[0] = Rt(r, e, n, o, y), xe[1] = Rt(t, i, a, s, y), g = _n(Qe, xe), g < c && (f = y, c = g);
  c = 1 / 0;
  for (var _ = 0; _ < 32 && !(v < s0); _++)
    d = f - v, p = f + v, xe[0] = Rt(r, e, n, o, d), xe[1] = Rt(t, i, a, s, d), g = _n(xe, Qe), d >= 0 && g < c ? (f = d, c = g) : (xn[0] = Rt(r, e, n, o, p), xn[1] = Rt(t, i, a, s, p), m = _n(xn, Qe), p <= 1 && m < c ? (f = p, c = m) : v *= 0.5);
  return h && (h[0] = Rt(r, e, n, o, f), h[1] = Rt(t, i, a, s, f)), Vr(c);
}
function uw(r, t, e, i, n, a, o, s, l) {
  for (var u = r, h = t, f = 0, v = 1 / l, c = 1; c <= l; c++) {
    var d = c * v, p = Rt(r, e, n, o, d), g = Rt(t, i, a, s, d), m = p - u, y = g - h;
    f += Math.sqrt(m * m + y * y), u = p, h = g;
  }
  return f;
}
function Gt(r, t, e, i) {
  var n = 1 - i;
  return n * (n * r + 2 * i * t) + i * i * e;
}
function xd(r, t, e, i) {
  return 2 * ((1 - i) * (t - r) + i * (e - t));
}
function hw(r, t, e, i, n) {
  var a = r - 2 * t + e, o = 2 * (t - r), s = r - i, l = 0;
  if (Or(a)) {
    if (l0(o)) {
      var u = -s / o;
      u >= 0 && u <= 1 && (n[l++] = u);
    }
  } else {
    var h = o * o - 4 * a * s;
    if (Or(h)) {
      var u = -o / (2 * a);
      u >= 0 && u <= 1 && (n[l++] = u);
    } else if (h > 0) {
      var f = Vr(h), u = (-o + f) / (2 * a), v = (-o - f) / (2 * a);
      u >= 0 && u <= 1 && (n[l++] = u), v >= 0 && v <= 1 && (n[l++] = v);
    }
  }
  return l;
}
function f0(r, t, e) {
  var i = r + e - 2 * t;
  return i === 0 ? 0.5 : (r - t) / i;
}
function Hs(r, t, e, i, n) {
  var a = (t - r) * i + r, o = (e - t) * i + t, s = (o - a) * i + a;
  n[0] = r, n[1] = a, n[2] = s, n[3] = s, n[4] = o, n[5] = e;
}
function c0(r, t, e, i, n, a, o, s, l) {
  var u, h = 5e-3, f = 1 / 0;
  Qe[0] = o, Qe[1] = s;
  for (var v = 0; v < 1; v += 0.05) {
    xe[0] = Gt(r, e, n, v), xe[1] = Gt(t, i, a, v);
    var c = _n(Qe, xe);
    c < f && (u = v, f = c);
  }
  f = 1 / 0;
  for (var d = 0; d < 32 && !(h < s0); d++) {
    var p = u - h, g = u + h;
    xe[0] = Gt(r, e, n, p), xe[1] = Gt(t, i, a, p);
    var c = _n(xe, Qe);
    if (p >= 0 && c < f)
      u = p, f = c;
    else {
      xn[0] = Gt(r, e, n, g), xn[1] = Gt(t, i, a, g);
      var m = _n(xn, Qe);
      g <= 1 && m < f ? (u = g, f = m) : h *= 0.5;
    }
  }
  return l && (l[0] = Gt(r, e, n, u), l[1] = Gt(t, i, a, u)), Vr(f);
}
function fw(r, t, e, i, n, a, o) {
  for (var s = r, l = t, u = 0, h = 1 / o, f = 1; f <= o; f++) {
    var v = f * h, c = Gt(r, e, n, v), d = Gt(t, i, a, v), p = c - s, g = d - l;
    u += Math.sqrt(p * p + g * g), s = c, l = d;
  }
  return u;
}
var cw = /cubic-bezier\(([0-9,\.e ]+)\)/;
function v0(r) {
  var t = r && cw.exec(r);
  if (t) {
    var e = t[1].split(","), i = +je(e[0]), n = +je(e[1]), a = +je(e[2]), o = +je(e[3]);
    if (isNaN(i + n + a + o))
      return;
    var s = [];
    return function(l) {
      return l <= 0 ? 0 : l >= 1 ? 1 : Vs(0, i, a, 1, l, s) && Rt(0, n, o, 1, s[0]);
    };
  }
}
var vw = function() {
  function r(t) {
    this._inited = !1, this._startTime = 0, this._pausedTime = 0, this._paused = !1, this._life = t.life || 1e3, this._delay = t.delay || 0, this.loop = t.loop || !1, this.onframe = t.onframe || Ut, this.ondestroy = t.ondestroy || Ut, this.onrestart = t.onrestart || Ut, t.easing && this.setEasing(t.easing);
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
    this.easing = t, this.easingFunc = X(t) ? t : ka[t] || v0(t);
  }, r;
}(), d0 = /* @__PURE__ */ function() {
  function r(t) {
    this.value = t;
  }
  return r;
}(), dw = function() {
  function r() {
    this._len = 0;
  }
  return r.prototype.insert = function(t) {
    var e = new d0(t);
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
}(), co = function() {
  function r(t) {
    this._list = new dw(), this._maxSize = 10, this._map = {}, this._maxSize = t;
  }
  return r.prototype.put = function(t, e) {
    var i = this._list, n = this._map, a = null;
    if (n[t] == null) {
      var o = i.len(), s = this._lastRemovedEntry;
      if (o >= this._maxSize && o > 0) {
        var l = i.head;
        i.remove(l), delete n[l.key], a = l.value, this._lastRemovedEntry = l;
      }
      s ? s.value = e : s = new d0(e), s.key = t, i.insertEntry(s), n[t] = s;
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
}(), wd = {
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
function ze(r) {
  return r = Math.round(r), r < 0 ? 0 : r > 255 ? 255 : r;
}
function pw(r) {
  return r = Math.round(r), r < 0 ? 0 : r > 360 ? 360 : r;
}
function qa(r) {
  return r < 0 ? 0 : r > 1 ? 1 : r;
}
function pu(r) {
  var t = r;
  return t.length && t.charAt(t.length - 1) === "%" ? ze(parseFloat(t) / 100 * 255) : ze(parseInt(t, 10));
}
function Ai(r) {
  var t = r;
  return t.length && t.charAt(t.length - 1) === "%" ? qa(parseFloat(t) / 100) : qa(parseFloat(t));
}
function gu(r, t, e) {
  return e < 0 ? e += 1 : e > 1 && (e -= 1), e * 6 < 1 ? r + (t - r) * e * 6 : e * 2 < 1 ? t : e * 3 < 2 ? r + (t - r) * (2 / 3 - e) * 6 : r;
}
function Nr(r, t, e) {
  return r + (t - r) * e;
}
function me(r, t, e, i, n) {
  return r[0] = t, r[1] = e, r[2] = i, r[3] = n, r;
}
function uf(r, t) {
  return r[0] = t[0], r[1] = t[1], r[2] = t[2], r[3] = t[3], r;
}
var p0 = new co(20), Ro = null;
function Ui(r, t) {
  Ro && uf(Ro, t), Ro = p0.put(r, Ro || t.slice());
}
function Ae(r, t) {
  if (r) {
    t = t || [];
    var e = p0.get(r);
    if (e)
      return uf(t, e);
    r = r + "";
    var i = r.replace(/ /g, "").toLowerCase();
    if (i in wd)
      return uf(t, wd[i]), Ui(r, t), t;
    var n = i.length;
    if (i.charAt(0) === "#") {
      if (n === 4 || n === 5) {
        var a = parseInt(i.slice(1, 4), 16);
        if (!(a >= 0 && a <= 4095)) {
          me(t, 0, 0, 0, 1);
          return;
        }
        return me(t, (a & 3840) >> 4 | (a & 3840) >> 8, a & 240 | (a & 240) >> 4, a & 15 | (a & 15) << 4, n === 5 ? parseInt(i.slice(4), 16) / 15 : 1), Ui(r, t), t;
      } else if (n === 7 || n === 9) {
        var a = parseInt(i.slice(1, 7), 16);
        if (!(a >= 0 && a <= 16777215)) {
          me(t, 0, 0, 0, 1);
          return;
        }
        return me(t, (a & 16711680) >> 16, (a & 65280) >> 8, a & 255, n === 9 ? parseInt(i.slice(7), 16) / 255 : 1), Ui(r, t), t;
      }
      return;
    }
    var o = i.indexOf("("), s = i.indexOf(")");
    if (o !== -1 && s + 1 === n) {
      var l = i.substr(0, o), u = i.substr(o + 1, s - (o + 1)).split(","), h = 1;
      switch (l) {
        case "rgba":
          if (u.length !== 4)
            return u.length === 3 ? me(t, +u[0], +u[1], +u[2], 1) : me(t, 0, 0, 0, 1);
          h = Ai(u.pop());
        case "rgb":
          if (u.length >= 3)
            return me(t, pu(u[0]), pu(u[1]), pu(u[2]), u.length === 3 ? h : Ai(u[3])), Ui(r, t), t;
          me(t, 0, 0, 0, 1);
          return;
        case "hsla":
          if (u.length !== 4) {
            me(t, 0, 0, 0, 1);
            return;
          }
          return u[3] = Ai(u[3]), hf(u, t), Ui(r, t), t;
        case "hsl":
          if (u.length !== 3) {
            me(t, 0, 0, 0, 1);
            return;
          }
          return hf(u, t), Ui(r, t), t;
        default:
          return;
      }
    }
    me(t, 0, 0, 0, 1);
  }
}
function hf(r, t) {
  var e = (parseFloat(r[0]) % 360 + 360) % 360 / 360, i = Ai(r[1]), n = Ai(r[2]), a = n <= 0.5 ? n * (i + 1) : n + i - n * i, o = n * 2 - a;
  return t = t || [], me(t, ze(gu(o, a, e + 1 / 3) * 255), ze(gu(o, a, e) * 255), ze(gu(o, a, e - 1 / 3) * 255), 1), r.length === 4 && (t[3] = r[3]), t;
}
function gw(r) {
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
function Md(r, t) {
  var e = Ae(r);
  if (e) {
    for (var i = 0; i < 3; i++)
      e[i] = e[i] * (1 - t) | 0, e[i] > 255 ? e[i] = 255 : e[i] < 0 && (e[i] = 0);
    return vr(e, e.length === 4 ? "rgba" : "rgb");
  }
}
function mu(r, t, e) {
  if (!(!(t && t.length) || !(r >= 0 && r <= 1))) {
    e = e || [];
    var i = r * (t.length - 1), n = Math.floor(i), a = Math.ceil(i), o = t[n], s = t[a], l = i - n;
    return e[0] = ze(Nr(o[0], s[0], l)), e[1] = ze(Nr(o[1], s[1], l)), e[2] = ze(Nr(o[2], s[2], l)), e[3] = qa(Nr(o[3], s[3], l)), e;
  }
}
function mw(r, t, e) {
  if (!(!(t && t.length) || !(r >= 0 && r <= 1))) {
    var i = r * (t.length - 1), n = Math.floor(i), a = Math.ceil(i), o = Ae(t[n]), s = Ae(t[a]), l = i - n, u = vr([
      ze(Nr(o[0], s[0], l)),
      ze(Nr(o[1], s[1], l)),
      ze(Nr(o[2], s[2], l)),
      qa(Nr(o[3], s[3], l))
    ], "rgba");
    return e ? {
      color: u,
      leftIndex: n,
      rightIndex: a,
      value: i
    } : u;
  }
}
function yu(r, t, e, i) {
  var n = Ae(r);
  if (r)
    return n = gw(n), t != null && (n[0] = pw(t)), e != null && (n[1] = Ai(e)), i != null && (n[2] = Ai(i)), vr(hf(n), "rgba");
}
function yw(r, t) {
  var e = Ae(r);
  if (e && t != null)
    return e[3] = qa(t), vr(e, "rgba");
}
function vr(r, t) {
  if (!(!r || !r.length)) {
    var e = r[0] + "," + r[1] + "," + r[2];
    return (t === "rgba" || t === "hsva" || t === "hsla") && (e += "," + r[3]), t + "(" + e + ")";
  }
}
function Gs(r, t) {
  var e = Ae(r);
  return e ? (0.299 * e[0] + 0.587 * e[1] + 0.114 * e[2]) * e[3] / 255 + (1 - e[3]) * t : 0;
}
var Td = new co(100);
function Cd(r) {
  if (G(r)) {
    var t = Td.get(r);
    return t || (t = Md(r, -0.1), Td.put(r, t)), t;
  } else if (_l(r)) {
    var e = N({}, r);
    return e.colorStops = W(r.colorStops, function(i) {
      return {
        offset: i.offset,
        color: Md(i.color, -0.1)
      };
    }), e;
  }
  return r;
}
function _w(r) {
  return r.type === "linear";
}
function bw(r) {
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
var ff = Array.prototype.slice;
function ur(r, t, e) {
  return (t - r) * e + r;
}
function _u(r, t, e, i) {
  for (var n = t.length, a = 0; a < n; a++)
    r[a] = ur(t[a], e[a], i);
  return r;
}
function Sw(r, t, e, i) {
  for (var n = t.length, a = n && t[0].length, o = 0; o < n; o++) {
    r[o] || (r[o] = []);
    for (var s = 0; s < a; s++)
      r[o][s] = ur(t[o][s], e[o][s], i);
  }
  return r;
}
function ko(r, t, e, i) {
  for (var n = t.length, a = 0; a < n; a++)
    r[a] = t[a] + e[a] * i;
  return r;
}
function Ad(r, t, e, i) {
  for (var n = t.length, a = n && t[0].length, o = 0; o < n; o++) {
    r[o] || (r[o] = []);
    for (var s = 0; s < a; s++)
      r[o][s] = t[o][s] + e[o][s] * i;
  }
  return r;
}
function xw(r, t) {
  for (var e = r.length, i = t.length, n = e > i ? t : r, a = Math.min(e, i), o = n[a - 1] || { color: [0, 0, 0, 0], offset: 0 }, s = a; s < Math.max(e, i); s++)
    n.push({
      offset: o.offset,
      color: o.color.slice()
    });
}
function ww(r, t, e) {
  var i = r, n = t;
  if (!(!i.push || !n.push)) {
    var a = i.length, o = n.length;
    if (a !== o) {
      var s = a > o;
      if (s)
        i.length = o;
      else
        for (var l = a; l < o; l++)
          i.push(e === 1 ? n[l] : ff.call(n[l]));
    }
    for (var u = i[0] && i[0].length, l = 0; l < i.length; l++)
      if (e === 1)
        isNaN(i[l]) && (i[l] = n[l]);
      else
        for (var h = 0; h < u; h++)
          isNaN(i[l][h]) && (i[l][h] = n[l][h]);
  }
}
function xs(r) {
  if (ie(r)) {
    var t = r.length;
    if (ie(r[0])) {
      for (var e = [], i = 0; i < t; i++)
        e.push(ff.call(r[i]));
      return e;
    }
    return ff.call(r);
  }
  return r;
}
function ws(r) {
  return r[0] = Math.floor(r[0]) || 0, r[1] = Math.floor(r[1]) || 0, r[2] = Math.floor(r[2]) || 0, r[3] = r[3] == null ? 1 : r[3], "rgba(" + r.join(",") + ")";
}
function Mw(r) {
  return ie(r && r[0]) ? 2 : 1;
}
var Eo = 0, Ms = 1, g0 = 2, Ma = 3, cf = 4, vf = 5, Dd = 6;
function Ld(r) {
  return r === cf || r === vf;
}
function Oo(r) {
  return r === Ms || r === g0;
}
var Jn = [0, 0, 0, 0], Tw = function() {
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
    var n = this.keyframes, a = n.length, o = !1, s = Dd, l = e;
    if (ie(e)) {
      var u = Mw(e);
      s = u, (u === 1 && !yt(e[0]) || u === 2 && !yt(e[0][0])) && (o = !0);
    } else if (yt(e) && !Bs(e))
      s = Eo;
    else if (G(e))
      if (!isNaN(+e))
        s = Eo;
      else {
        var h = Ae(e);
        h && (l = h, s = Ma);
      }
    else if (_l(e)) {
      var f = N({}, l);
      f.colorStops = W(e.colorStops, function(c) {
        return {
          offset: c.offset,
          color: Ae(c.color)
        };
      }), _w(e) ? s = cf : bw(e) && (s = vf), l = f;
    }
    a === 0 ? this.valType = s : (s !== this.valType || s === Dd) && (o = !0), this.discrete = this.discrete || o;
    var v = {
      time: t,
      value: l,
      rawValue: e,
      percent: 0
    };
    return i && (v.easing = i, v.easingFunc = X(i) ? i : ka[i] || v0(i)), n.push(v), v;
  }, r.prototype.prepare = function(t, e) {
    var i = this.keyframes;
    this._needsSort && i.sort(function(p, g) {
      return p.time - g.time;
    });
    for (var n = this.valType, a = i.length, o = i[a - 1], s = this.discrete, l = Oo(n), u = Ld(n), h = 0; h < a; h++) {
      var f = i[h], v = f.value, c = o.value;
      f.percent = f.time / t, s || (l && h !== a - 1 ? ww(v, c, n) : u && xw(v.colorStops, c.colorStops));
    }
    if (!s && n !== vf && e && this.needsAnimate() && e.needsAnimate() && n === e.valType && !e._finished) {
      this._additiveTrack = e;
      for (var d = i[0].value, h = 0; h < a; h++)
        n === Eo ? i[h].additiveValue = i[h].value - d : n === Ma ? i[h].additiveValue = ko([], i[h].value, d, -1) : Oo(n) && (i[h].additiveValue = n === Ms ? ko([], i[h].value, d, -1) : Ad([], i[h].value, d, -1));
    }
  }, r.prototype.step = function(t, e) {
    if (!this._finished) {
      this._additiveTrack && this._additiveTrack._finished && (this._additiveTrack = null);
      var i = this._additiveTrack != null, n = i ? "additiveValue" : "value", a = this.valType, o = this.keyframes, s = o.length, l = this.propName, u = a === Ma, h, f = this._lastFr, v = Math.min, c, d;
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
        var y = i ? this._additiveValue : u ? Jn : t[l];
        if ((Oo(a) || u) && !y && (y = this._additiveValue = []), this.discrete)
          t[l] = m < 1 ? c.rawValue : d.rawValue;
        else if (Oo(a))
          a === Ms ? _u(y, c[n], d[n], m) : Sw(y, c[n], d[n], m);
        else if (Ld(a)) {
          var _ = c[n], b = d[n], x = a === cf;
          t[l] = {
            type: x ? "linear" : "radial",
            x: ur(_.x, b.x, m),
            y: ur(_.y, b.y, m),
            colorStops: W(_.colorStops, function(w, T) {
              var C = b.colorStops[T];
              return {
                offset: ur(w.offset, C.offset, m),
                color: ws(_u([], w.color, C.color, m))
              };
            }),
            global: b.global
          }, x ? (t[l].x2 = ur(_.x2, b.x2, m), t[l].y2 = ur(_.y2, b.y2, m)) : t[l].r = ur(_.r, b.r, m);
        } else if (u)
          _u(y, c[n], d[n], m), i || (t[l] = ws(y));
        else {
          var S = ur(c[n], d[n], m);
          i ? this._additiveValue = S : t[l] = S;
        }
        i && this._addToTarget(t);
      }
    }
  }, r.prototype._addToTarget = function(t) {
    var e = this.valType, i = this.propName, n = this._additiveValue;
    e === Eo ? t[i] = t[i] + n : e === Ma ? (Ae(t[i], Jn), ko(Jn, Jn, n, 1), t[i] = ws(Jn)) : e === Ms ? ko(t[i], t[i], n, 1) : e === g0 && Ad(t[i], t[i], n, 1);
  }, r;
}(), Rc = function() {
  function r(t, e, i, n) {
    if (this._tracks = {}, this._trackKeys = [], this._maxTime = 0, this._started = 0, this._clip = null, this._target = t, this._loop = e, e && n) {
      Cc("Can' use additive animation on looped animation.");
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
    return this.whenWithKeys(t, e, mt(e), i);
  }, r.prototype.whenWithKeys = function(t, e, i, n) {
    for (var a = this._tracks, o = 0; o < i.length; o++) {
      var s = i[o], l = a[s];
      if (!l) {
        l = a[s] = new Tw(s);
        var u = void 0, h = this._getAdditiveTrack(s);
        if (h) {
          var f = h.keyframes, v = f[f.length - 1];
          u = v && v.value, h.valType === Ma && u && (u = ws(u));
        } else
          u = this._target[s];
        if (u == null)
          continue;
        t > 0 && l.addKeyframe(0, xs(u), n), this._trackKeys.push(s);
      }
      l.addKeyframe(t, xs(e[s]), n);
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
        var v = new vw({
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
    return W(this._trackKeys, function(e) {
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
          l && (t[a] = xs(l.rawValue));
        }
      }
    }
  }, r.prototype.__changeFinalValue = function(t, e) {
    e = e || mt(t);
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
function dn() {
  return (/* @__PURE__ */ new Date()).getTime();
}
var Cw = function(r) {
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
    for (var i = dn() - this._pausedTime, n = i - this._time, a = this._head; a; ) {
      var o = a.next, s = a.step(i, n);
      s && (a.ondestroy(), this.removeClip(a)), a = o;
    }
    this._time = i, e || (this.trigger("frame", n), this.stage.update && this.stage.update());
  }, t.prototype._startLoop = function() {
    var e = this;
    this._running = !0;
    function i() {
      e._running && (zs(i), !e._paused && e.update());
    }
    zs(i);
  }, t.prototype.start = function() {
    this._running || (this._time = dn(), this._pausedTime = 0, this._startLoop());
  }, t.prototype.stop = function() {
    this._running = !1;
  }, t.prototype.pause = function() {
    this._paused || (this._pauseStart = dn(), this._paused = !0);
  }, t.prototype.resume = function() {
    this._paused && (this._pausedTime += dn() - this._pauseStart, this._paused = !1);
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
    var n = new Rc(e, i.loop);
    return this.addAnimator(n), n;
  }, t;
}(Ge), Aw = 300, bu = K.domSupported, Su = function() {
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
  }, i = W(r, function(n) {
    var a = n.replace("mouse", "pointer");
    return e.hasOwnProperty(a) ? a : n;
  });
  return {
    mouse: r,
    touch: t,
    pointer: i
  };
}(), Id = {
  mouse: ["mousemove", "mouseup"],
  pointer: ["pointermove", "pointerup"]
}, Pd = !1;
function df(r) {
  var t = r.pointerType;
  return t === "pen" || t === "touch";
}
function Dw(r) {
  r.touching = !0, r.touchTimer != null && (clearTimeout(r.touchTimer), r.touchTimer = null), r.touchTimer = setTimeout(function() {
    r.touching = !1, r.touchTimer = null;
  }, 700);
}
function xu(r) {
  r && (r.zrByTouch = !0);
}
function Lw(r, t) {
  return _e(r.dom, new Iw(r, t), !0);
}
function m0(r, t) {
  for (var e = t, i = !1; e && e.nodeType !== 9 && !(i = e.domBelongToZr || e !== t && e === r.painterRoot); )
    e = e.parentNode;
  return i;
}
var Iw = /* @__PURE__ */ function() {
  function r(t, e) {
    this.stopPropagation = Ut, this.stopImmediatePropagation = Ut, this.preventDefault = Ut, this.type = e.type, this.target = this.currentTarget = t.dom, this.pointerType = e.pointerType, this.clientX = e.clientX, this.clientY = e.clientY;
  }
  return r;
}(), Oe = {
  mousedown: function(r) {
    r = _e(this.dom, r), this.__mayPointerCapture = [r.zrX, r.zrY], this.trigger("mousedown", r);
  },
  mousemove: function(r) {
    r = _e(this.dom, r);
    var t = this.__mayPointerCapture;
    t && (r.zrX !== t[0] || r.zrY !== t[1]) && this.__togglePointerCapture(!0), this.trigger("mousemove", r);
  },
  mouseup: function(r) {
    r = _e(this.dom, r), this.__togglePointerCapture(!1), this.trigger("mouseup", r);
  },
  mouseout: function(r) {
    r = _e(this.dom, r);
    var t = r.toElement || r.relatedTarget;
    m0(this, t) || (this.__pointerCapturing && (r.zrEventControl = "no_globalout"), this.trigger("mouseout", r));
  },
  wheel: function(r) {
    Pd = !0, r = _e(this.dom, r), this.trigger("mousewheel", r);
  },
  mousewheel: function(r) {
    Pd || (r = _e(this.dom, r), this.trigger("mousewheel", r));
  },
  touchstart: function(r) {
    r = _e(this.dom, r), xu(r), this.__lastTouchMoment = /* @__PURE__ */ new Date(), this.handler.processGesture(r, "start"), Oe.mousemove.call(this, r), Oe.mousedown.call(this, r);
  },
  touchmove: function(r) {
    r = _e(this.dom, r), xu(r), this.handler.processGesture(r, "change"), Oe.mousemove.call(this, r);
  },
  touchend: function(r) {
    r = _e(this.dom, r), xu(r), this.handler.processGesture(r, "end"), Oe.mouseup.call(this, r), +/* @__PURE__ */ new Date() - +this.__lastTouchMoment < Aw && Oe.click.call(this, r);
  },
  pointerdown: function(r) {
    Oe.mousedown.call(this, r);
  },
  pointermove: function(r) {
    df(r) || Oe.mousemove.call(this, r);
  },
  pointerup: function(r) {
    Oe.mouseup.call(this, r);
  },
  pointerout: function(r) {
    df(r) || Oe.mouseout.call(this, r);
  }
};
A(["click", "dblclick", "contextmenu"], function(r) {
  Oe[r] = function(t) {
    t = _e(this.dom, t), this.trigger(r, t);
  };
});
var pf = {
  pointermove: function(r) {
    df(r) || pf.mousemove.call(this, r);
  },
  pointerup: function(r) {
    pf.mouseup.call(this, r);
  },
  mousemove: function(r) {
    this.trigger("mousemove", r);
  },
  mouseup: function(r) {
    var t = this.__pointerCapturing;
    this.__togglePointerCapture(!1), this.trigger("mouseup", r), t && (r.zrEventControl = "only_globalout", this.trigger("mouseout", r));
  }
};
function Pw(r, t) {
  var e = t.domHandlers;
  K.pointerEventsSupported ? A(Su.pointer, function(i) {
    Ts(t, i, function(n) {
      e[i].call(r, n);
    });
  }) : (K.touchEventsSupported && A(Su.touch, function(i) {
    Ts(t, i, function(n) {
      e[i].call(r, n), Dw(t);
    });
  }), A(Su.mouse, function(i) {
    Ts(t, i, function(n) {
      n = Lc(n), t.touching || e[i].call(r, n);
    });
  }));
}
function Rw(r, t) {
  K.pointerEventsSupported ? A(Id.pointer, e) : K.touchEventsSupported || A(Id.mouse, e);
  function e(i) {
    function n(a) {
      a = Lc(a), m0(r, a.target) || (a = Lw(r, a), t.domHandlers[i].call(r, a));
    }
    Ts(t, i, n, { capture: !0 });
  }
}
function Ts(r, t, e, i) {
  r.mounted[t] = e, r.listenerOpts[t] = i, Zx(r.domTarget, t, e, i);
}
function wu(r) {
  var t = r.mounted;
  for (var e in t)
    t.hasOwnProperty(e) && qx(r.domTarget, e, t[e], r.listenerOpts[e]);
  r.mounted = {};
}
var Rd = /* @__PURE__ */ function() {
  function r(t, e) {
    this.mounted = {}, this.listenerOpts = {}, this.touching = !1, this.domTarget = t, this.domHandlers = e;
  }
  return r;
}(), kw = function(r) {
  O(t, r);
  function t(e, i) {
    var n = r.call(this) || this;
    return n.__pointerCapturing = !1, n.dom = e, n.painterRoot = i, n._localHandlerScope = new Rd(e, Oe), bu && (n._globalHandlerScope = new Rd(document, pf)), Pw(n, n._localHandlerScope), n;
  }
  return t.prototype.dispose = function() {
    wu(this._localHandlerScope), bu && wu(this._globalHandlerScope);
  }, t.prototype.setCursor = function(e) {
    this.dom.style && (this.dom.style.cursor = e || "default");
  }, t.prototype.__togglePointerCapture = function(e) {
    if (this.__mayPointerCapture = null, bu && +this.__pointerCapturing ^ +e) {
      this.__pointerCapturing = e;
      var i = this._globalHandlerScope;
      e ? Rw(this, i) : wu(i);
    }
  }, t;
}(Ge), y0 = 1;
K.hasGlobalWindow && (y0 = Math.max(window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1, 1));
var Ws = y0, gf = 0.4, mf = "#333", yf = "#ccc", Ew = "#eee", kd = Ic, Ed = 5e-5;
function Kr(r) {
  return r > Ed || r < -Ed;
}
var Qr = [], Yi = [], Mu = bn(), Tu = Math.abs, xl = function() {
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
    return Kr(this.rotation) || Kr(this.x) || Kr(this.y) || Kr(this.scaleX - 1) || Kr(this.scaleY - 1) || Kr(this.skewX) || Kr(this.skewY);
  }, r.prototype.updateTransform = function() {
    var t = this.parent && this.parent.transform, e = this.needLocalTransform(), i = this.transform;
    if (!(e || t)) {
      i && (kd(i), this.invTransform = null);
      return;
    }
    i = i || bn(), e ? this.getLocalTransform(i) : kd(i), t && (e ? Sn(i, t, i) : jx(i, t)), this.transform = i, this._resolveGlobalScaleRatio(i);
  }, r.prototype._resolveGlobalScaleRatio = function(t) {
    var e = this.globalScaleRatio;
    if (e != null && e !== 1) {
      this.getGlobalScale(Qr);
      var i = Qr[0] < 0 ? -1 : 1, n = Qr[1] < 0 ? -1 : 1, a = ((Qr[0] - i) * e + i) / Qr[0] || 0, o = ((Qr[1] - n) * e + n) / Qr[1] || 0;
      t[0] *= a, t[1] *= a, t[2] *= o, t[3] *= o;
    }
    this.invTransform = this.invTransform || bn(), Sl(this.invTransform, t);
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
      t && t.transform && (t.invTransform = t.invTransform || bn(), Sn(Yi, t.invTransform, e), e = Yi);
      var i = this.originX, n = this.originY;
      (i || n) && (Mu[4] = i, Mu[5] = n, Sn(Yi, e, Mu), Yi[4] -= i, Yi[5] -= n, e = Yi), this.setLocalTransform(e);
    }
  }, r.prototype.getGlobalScale = function(t) {
    var e = this.transform;
    return t = t || [], e ? (t[0] = Math.sqrt(e[0] * e[0] + e[1] * e[1]), t[1] = Math.sqrt(e[2] * e[2] + e[3] * e[3]), e[0] < 0 && (t[0] = -t[0]), e[3] < 0 && (t[1] = -t[1]), t) : (t[0] = 1, t[1] = 1, t);
  }, r.prototype.transformCoordToLocal = function(t, e) {
    var i = [t, e], n = this.invTransform;
    return n && Ce(i, i, n), i;
  }, r.prototype.transformCoordToGlobal = function(t, e) {
    var i = [t, e], n = this.transform;
    return n && Ce(i, i, n), i;
  }, r.prototype.getLineScale = function() {
    var t = this.transform;
    return t && Tu(t[0] - 1) > 1e-10 && Tu(t[3] - 1) > 1e-10 ? Math.sqrt(Tu(t[0] * t[3] - t[2] * t[1])) : 1;
  }, r.prototype.copyTransform = function(t) {
    Ow(this, t);
  }, r.getLocalTransform = function(t, e) {
    e = e || [];
    var i = t.originX || 0, n = t.originY || 0, a = t.scaleX, o = t.scaleY, s = t.anchorX, l = t.anchorY, u = t.rotation || 0, h = t.x, f = t.y, v = t.skewX ? Math.tan(t.skewX) : 0, c = t.skewY ? Math.tan(-t.skewY) : 0;
    if (i || n || s || l) {
      var d = i + s, p = n + l;
      e[4] = -d * a - v * p * o, e[5] = -p * o - c * d * a;
    } else
      e[4] = e[5] = 0;
    return e[0] = a, e[3] = o, e[1] = c * a, e[2] = v * o, u && Pc(e, e, u), e[4] += i + h, e[5] += n + f, e;
  }, r.initDefaultProps = function() {
    var t = r.prototype;
    t.scaleX = t.scaleY = t.globalScaleRatio = 1, t.x = t.y = t.originX = t.originY = t.skewX = t.skewY = t.rotation = t.anchorX = t.anchorY = 0;
  }(), r;
}(), Ka = [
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
function Ow(r, t) {
  for (var e = 0; e < Ka.length; e++) {
    var i = Ka[e];
    r[i] = t[i];
  }
}
var Od = {};
function fe(r, t) {
  t = t || ki;
  var e = Od[t];
  e || (e = Od[t] = new co(500));
  var i = e.get(r);
  return i == null && (i = En.measureText(r, t).width, e.put(r, i)), i;
}
function Nd(r, t, e, i) {
  var n = fe(r, t), a = Ec(t), o = Ta(0, n, e), s = hn(0, a, i), l = new ut(o, s, n, a);
  return l;
}
function kc(r, t, e, i) {
  var n = ((r || "") + "").split(`
`), a = n.length;
  if (a === 1)
    return Nd(n[0], t, e, i);
  for (var o = new ut(0, 0, 0, 0), s = 0; s < n.length; s++) {
    var l = Nd(n[s], t, e, i);
    s === 0 ? o.copy(l) : o.union(l);
  }
  return o;
}
function Ta(r, t, e) {
  return e === "right" ? r -= t : e === "center" && (r -= t / 2), r;
}
function hn(r, t, e) {
  return e === "middle" ? r -= t / 2 : e === "bottom" && (r -= t), r;
}
function Ec(r) {
  return fe("国", r);
}
function rr(r, t) {
  return typeof r == "string" ? r.lastIndexOf("%") >= 0 ? parseFloat(r) / 100 * t : parseFloat(r) : r;
}
function Us(r, t, e) {
  var i = t.position || "inside", n = t.distance != null ? t.distance : 5, a = e.height, o = e.width, s = a / 2, l = e.x, u = e.y, h = "left", f = "top";
  if (i instanceof Array)
    l += rr(i[0], e.width), u += rr(i[1], e.height), h = null, f = null;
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
var Cu = "__zr_normal__", Au = Ka.concat(["ignore"]), Nw = On(Ka, function(r, t) {
  return r[t] = !0, r;
}, { ignore: !1 }), Xi = {}, Bw = new ut(0, 0, 0, 0), wl = function() {
  function r(t) {
    this.id = Ky(), this.animators = [], this.currentStates = [], this.states = {}, this._init(t);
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
        var h = Bw;
        i.layoutRect ? h.copy(i.layoutRect) : h.copy(this.getBoundingRect()), n || h.applyTransform(this.transform), this.calculateTextPosition ? this.calculateTextPosition(Xi, i, h) : Us(Xi, i, h), a.x = Xi.x, a.y = Xi.y, o = Xi.align, s = Xi.verticalAlign;
        var f = i.origin;
        if (f && i.rotation != null) {
          var v = void 0, c = void 0;
          f === "center" ? (v = h.width * 0.5, c = h.height * 0.5) : (v = rr(f[0], h.width), c = rr(f[1], h.height)), u = !0, a.originX = -a.x + v + (n ? 0 : h.x), a.originY = -a.y + c + (n ? 0 : h.y);
        }
      }
      i.rotation != null && (a.rotation = i.rotation);
      var d = i.offset;
      d && (a.x += d[0], a.y += d[1], u || (a.originX = -d[0], a.originY = -d[1]));
      var p = i.inside == null ? typeof i.position == "string" && i.position.indexOf("inside") >= 0 : i.inside, g = this._innerTextDefaultStyle || (this._innerTextDefaultStyle = {}), m = void 0, y = void 0, _ = void 0;
      p && this.canBeInsideText() ? (m = i.insideFill, y = i.insideStroke, (m == null || m === "auto") && (m = this.getInsideTextFill()), (y == null || y === "auto") && (y = this.getInsideTextStroke(m), _ = !0)) : (m = i.outsideFill, y = i.outsideStroke, (m == null || m === "auto") && (m = this.getOutsideFill()), (y == null || y === "auto") && (y = this.getOutsideStroke(m), _ = !0)), m = m || "#000", (m !== g.fill || y !== g.stroke || _ !== g.autoStroke || o !== g.align || s !== g.verticalAlign) && (l = !0, g.fill = m, g.stroke = y, g.autoStroke = _, g.align = o, g.verticalAlign = s, e.setDefaultTextStyle(g)), e.__dirty |= he, l && e.dirtyStyle(!0);
    }
  }, r.prototype.canBeInsideText = function() {
    return !0;
  }, r.prototype.getInsideTextFill = function() {
    return "#fff";
  }, r.prototype.getInsideTextStroke = function(t) {
    return "#000";
  }, r.prototype.getOutsideFill = function() {
    return this.__zr && this.__zr.isDarkMode() ? yf : mf;
  }, r.prototype.getOutsideStroke = function(t) {
    var e = this.__zr && this.__zr.getBackgroundColor(), i = typeof e == "string" && Ae(e);
    i || (i = [255, 255, 255, 1]);
    for (var n = i[3], a = this.__zr.isDarkMode(), o = 0; o < 3; o++)
      i[o] = i[o] * n + (a ? 0 : 255) * (1 - n);
    return i[3] = 1, vr(i, "rgba");
  }, r.prototype.traverse = function(t, e) {
  }, r.prototype.attrKV = function(t, e) {
    t === "textConfig" ? this.setTextConfig(e) : t === "textContent" ? this.setTextContent(e) : t === "clipPath" ? this.setClipPath(e) : t === "extra" ? (this.extra = this.extra || {}, N(this.extra, e)) : this[t] = e;
  }, r.prototype.hide = function() {
    this.ignore = !0, this.markRedraw();
  }, r.prototype.show = function() {
    this.ignore = !1, this.markRedraw();
  }, r.prototype.attr = function(t, e) {
    if (typeof t == "string")
      this.attrKV(t, e);
    else if (Y(t))
      for (var i = t, n = mt(i), a = 0; a < n.length; a++) {
        var o = n[a];
        this.attrKV(o, t[o]);
      }
    return this.markRedraw(), this;
  }, r.prototype.saveCurrentToNormalState = function(t) {
    this._innerSaveToNormal(t);
    for (var e = this._normalState, i = 0; i < this.animators.length; i++) {
      var n = this.animators[i], a = n.__fromStateTransition;
      if (!(n.getLoop() || a && a !== Cu)) {
        var o = n.targetName, s = o ? e[o] : e;
        n.saveTo(s);
      }
    }
  }, r.prototype._innerSaveToNormal = function(t) {
    var e = this._normalState;
    e || (e = this._normalState = {}), t.textConfig && !e.textConfig && (e.textConfig = this.textConfig), this._savePrimaryToNormal(t, e, Au);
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
    this.useState(Cu, !1, t);
  }, r.prototype.useState = function(t, e, i, n) {
    var a = t === Cu, o = this.hasState();
    if (!(!o && a)) {
      var s = this.currentStates, l = this.stateTransition;
      if (!(st(s, t) >= 0 && (e || s.length === 1))) {
        var u;
        if (this.stateProxy && !a && (u = this.stateProxy(t)), u || (u = this.states && this.states[t]), !u && !a) {
          Cc("State " + t + " not exists.");
          return;
        }
        a || this.saveCurrentToNormalState(u);
        var h = !!(u && u.hoverLayer || n);
        h && this._toggleHoverLayerFlag(!0), this._applyStateObj(t, u, this._normalState, e, !i && !this.__inHover && l && l.duration > 0, l);
        var f = this._textContent, v = this._textGuide;
        return f && f.useState(t, e, i, h), v && v.useState(t, e, i, h), a ? (this.currentStates = [], this._normalState = {}) : e ? this.currentStates.push(t) : this.currentStates = [t], this._updateAnimationTargets(), this.markRedraw(), !h && this.__inHover && (this._toggleHoverLayerFlag(!1), this.__dirty &= ~he), u;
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
      p && p.useStates(t, e, v), g && g.useStates(t, e, v), this._updateAnimationTargets(), this.currentStates = t.slice(), this.markRedraw(), !v && this.__inHover && (this._toggleHoverLayerFlag(!1), this.__dirty &= ~he);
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
    var e = st(this.currentStates, t);
    if (e >= 0) {
      var i = this.currentStates.slice();
      i.splice(e, 1), this.useStates(i);
    }
  }, r.prototype.replaceState = function(t, e, i) {
    var n = this.currentStates.slice(), a = st(n, t), o = st(n, e) >= 0;
    a >= 0 ? o ? n.splice(a, 1) : n[a] = e : i && !o && n.push(e), this.useStates(n);
  }, r.prototype.toggleState = function(t, e) {
    e ? this.useState(t, !0) : this.removeState(t);
  }, r.prototype._mergeStates = function(t) {
    for (var e = {}, i, n = 0; n < t.length; n++) {
      var a = t[n];
      N(e, a), a.textConfig && (i = i || {}, N(i, a.textConfig));
    }
    return i && (e.textConfig = i), e;
  }, r.prototype._applyStateObj = function(t, e, i, n, a, o) {
    var s = !(e && n);
    e && e.textConfig ? (this.textConfig = N({}, n ? this.textConfig : i.textConfig), N(this.textConfig, e.textConfig)) : s && i.textConfig && (this.textConfig = i.textConfig);
    for (var l = {}, u = !1, h = 0; h < Au.length; h++) {
      var f = Au[h], v = a && Nw[f];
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
    e !== t && (e && e !== t && this.removeTextContent(), t.innerTransformable = new xl(), this._attachComponent(t), this._textContent = t, this.markRedraw());
  }, r.prototype.setTextConfig = function(t) {
    this.textConfig || (this.textConfig = {}), N(this.textConfig, t), this.markRedraw();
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
    this.__dirty |= he;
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
    var n = t ? this[t] : this, a = new Rc(n, e, i);
    return t && (a.targetName = t), this.addAnimator(a, t), a;
  }, r.prototype.addAnimator = function(t, e) {
    var i = this.__zr, n = this;
    t.during(function() {
      n.updateDuringAnimation(e);
    }).done(function() {
      var a = n.animators, o = st(a, t);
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
    Du(this, t, e, i);
  }, r.prototype.animateFrom = function(t, e, i) {
    Du(this, t, e, i, !0);
  }, r.prototype._transitionState = function(t, e, i, n) {
    for (var a = Du(this, e, i, n), o = 0; o < a.length; o++)
      a[o].__fromStateTransition = t;
  }, r.prototype.getBoundingRect = function() {
    return null;
  }, r.prototype.getPaintRect = function() {
    return null;
  }, r.initDefaultProps = function() {
    var t = r.prototype;
    t.type = "element", t.name = "", t.ignore = t.silent = t.isGroup = t.draggable = t.dragging = t.ignoreClip = t.__inHover = !1, t.__dirty = he;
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
He(wl, Ge);
He(wl, xl);
function Du(r, t, e, i, n) {
  e = e || {};
  var a = [];
  _0(r, "", r, t, e, i, a, n);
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
function Lu(r, t, e) {
  for (var i = 0; i < e; i++)
    r[i] = t[i];
}
function zw(r) {
  return ie(r[0]);
}
function Fw(r, t, e) {
  if (ie(t[e]))
    if (ie(r[e]) || (r[e] = []), ne(t[e])) {
      var i = t[e].length;
      r[e].length !== i && (r[e] = new t[e].constructor(i), Lu(r[e], t[e], i));
    } else {
      var n = t[e], a = r[e], o = n.length;
      if (zw(n))
        for (var s = n[0].length, l = 0; l < o; l++)
          a[l] ? Lu(a[l], n[l], s) : a[l] = Array.prototype.slice.call(n[l]);
      else
        Lu(a, n, o);
      a.length = n.length;
    }
  else
    r[e] = t[e];
}
function Vw(r, t) {
  return r === t || ie(r) && ie(t) && $w(r, t);
}
function $w(r, t) {
  var e = r.length;
  if (e !== t.length)
    return !1;
  for (var i = 0; i < e; i++)
    if (r[i] !== t[i])
      return !1;
  return !0;
}
function _0(r, t, e, i, n, a, o, s) {
  for (var l = mt(i), u = n.duration, h = n.delay, f = n.additive, v = n.setToFinal, c = !Y(a), d = r.animators, p = [], g = 0; g < l.length; g++) {
    var m = l[g], y = i[m];
    if (y != null && e[m] != null && (c || a[m]))
      if (Y(y) && !ie(y) && !_l(y)) {
        if (t) {
          s || (e[m] = y, r.updateDuringAnimation(t));
          continue;
        }
        _0(r, m, e[m], y, n, a && a[m], o, s);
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
          var w = st(d, x);
          d.splice(w, 1);
        }
      }
    }
  if (n.force || (p = Mt(p, function(M) {
    return !Vw(i[M], e[M]);
  }), _ = p.length), _ > 0 || n.force && !o.length) {
    var T = void 0, C = void 0, D = void 0;
    if (s) {
      C = {}, v && (T = {});
      for (var b = 0; b < _; b++) {
        var m = p[b];
        C[m] = e[m], v ? T[m] = i[m] : e[m] = i[m];
      }
    } else if (v) {
      D = {};
      for (var b = 0; b < _; b++) {
        var m = p[b];
        D[m] = xs(e[m]), Fw(e, i, m);
      }
    }
    var x = new Rc(e, !1, !1, f ? Mt(d, function(I) {
      return I.targetName === t;
    }) : null);
    x.targetName = t, n.scope && (x.scope = n.scope), v && T && x.whenWithKeys(0, T, p), D && x.whenWithKeys(0, D, p), x.whenWithKeys(u ?? 500, s ? C : i, p).delay(h || 0), r.addAnimator(x, t), o.push(x);
  }
}
var St = function(r) {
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
    var n = st(this._children, e);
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
    var i = this.__zr, n = this._children, a = st(n, e);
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
    for (var i = new ut(0, 0, 0, 0), n = e || this._children, a = [], o = null, s = 0; s < n.length; s++) {
      var l = n[s];
      if (!(l.ignore || l.invisible)) {
        var u = l.getBoundingRect(), h = l.getLocalTransform(a);
        h ? (ut.applyTransform(i, u, h), o = o || i.clone(), o.union(i)) : (o = o || u.clone(), o.union(u));
      }
    }
    return o || i;
  }, t;
}(wl);
St.prototype.type = "group";
/*!
* ZRender, a high performance 2d drawing library.
*
* Copyright (c) 2013, Baidu Inc.
* All rights reserved.
*
* LICENSE
* https://github.com/ecomfe/zrender/blob/master/LICENSE.txt
*/
var Cs = {}, b0 = {};
function Hw(r) {
  delete b0[r];
}
function Gw(r) {
  if (!r)
    return !1;
  if (typeof r == "string")
    return Gs(r, 1) < gf;
  if (r.colorStops) {
    for (var t = r.colorStops, e = 0, i = t.length, n = 0; n < i; n++)
      e += Gs(t[n].color, 1);
    return e /= i, e < gf;
  }
  return !1;
}
var Ww = function() {
  function r(t, e, i) {
    var n = this;
    this._sleepAfterStill = 10, this._stillFrameAccum = 0, this._needsRefresh = !0, this._needsRefreshHover = !0, this._darkMode = !1, i = i || {}, this.dom = e, this.id = t;
    var a = new lw(), o = i.renderer || "canvas";
    Cs[o] || (o = mt(Cs)[0]), i.useDirtyRect = i.useDirtyRect == null ? !1 : i.useDirtyRect;
    var s = new Cs[o](e, a, i, t), l = i.ssr || s.ssrOnly;
    this.storage = a, this.painter = s;
    var u = !K.node && !K.worker && !l ? new kw(s.getViewportRoot(), s.root) : null, h = i.useCoarsePointer, f = h == null || h === "auto" ? K.touchEventsSupported : !!h, v = 44, c;
    f && (c = j(i.pointerSize, v)), this.handler = new n0(a, s, u, s.root, c), this.animation = new Cw({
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
    this._disposed || (this.painter.setBackgroundColor && this.painter.setBackgroundColor(t), this.refresh(), this._backgroundColor = t, this._darkMode = Gw(t));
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
    var e, i = dn();
    this._needsRefresh && (e = !0, this.refreshImmediately(t)), this._needsRefreshHover && (e = !0, this.refreshHoverImmediately());
    var n = dn();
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
        t[e] instanceof St && t[e].removeSelfFromZr(this);
      this.storage.delAllRoots(), this.painter.clear();
    }
  }, r.prototype.dispose = function() {
    this._disposed || (this.animation.stop(), this.clear(), this.storage.dispose(), this.painter.dispose(), this.handler.dispose(), this.animation = this.storage = this.painter = this.handler = null, this._disposed = !0, Hw(this.id));
  }, r;
}();
function Bd(r, t) {
  var e = new Ww(Ky(), r, t);
  return b0[e.id] = e, e;
}
function Uw(r, t) {
  Cs[r] = t;
}
var zd = 1e-4, S0 = 20;
function Yw(r) {
  return r.replace(/^\s+|\s+$/g, "");
}
function xt(r, t, e, i) {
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
function wt(r, t) {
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
  return G(r) ? Yw(r).match(/%$/) ? parseFloat(r) / 100 * t : parseFloat(r) : r == null ? NaN : +r;
}
function Dt(r, t, e) {
  return t == null && (t = 10), t = Math.min(Math.max(0, t), S0), r = (+r).toFixed(t), e ? r : +r;
}
function bi(r) {
  return r.sort(function(t, e) {
    return t - e;
  }), r;
}
function Je(r) {
  if (r = +r, isNaN(r))
    return 0;
  if (r > 1e-14) {
    for (var t = 1, e = 0; e < 15; e++, t *= 10)
      if (Math.round(r * t) / t === r)
        return e;
  }
  return Xw(r);
}
function Xw(r) {
  var t = r.toString().toLowerCase(), e = t.indexOf("e"), i = e > 0 ? +t.slice(e + 1) : 0, n = e > 0 ? e : t.length, a = t.indexOf("."), o = a < 0 ? 0 : n - 1 - a;
  return Math.max(0, o - i);
}
function x0(r, t) {
  var e = Math.log, i = Math.LN10, n = Math.floor(e(r[1] - r[0]) / i), a = Math.round(e(Math.abs(t[1] - t[0])) / i), o = Math.min(Math.max(-n + a, 0), 20);
  return isFinite(o) ? o : 20;
}
function Zw(r, t) {
  var e = Math.max(Je(r), Je(t)), i = r + t;
  return e > S0 ? i : Dt(i, e);
}
function w0(r) {
  var t = Math.PI * 2;
  return (r % t + t) % t;
}
function Ys(r) {
  return r > -zd && r < zd;
}
var qw = /^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d{1,2})(?::(\d{1,2})(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;
function mr(r) {
  if (r instanceof Date)
    return r;
  if (G(r)) {
    var t = qw.exec(r);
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
function Kw(r) {
  return Math.pow(10, Oc(r));
}
function Oc(r) {
  if (r === 0)
    return 0;
  var t = Math.floor(Math.log(r) / Math.LN10);
  return r / Math.pow(10, t) >= 10 && t++, t;
}
function M0(r, t) {
  var e = Oc(r), i = Math.pow(10, e), n = r / i, a;
  return n < 1.5 ? a = 1 : n < 2.5 ? a = 2 : n < 4 ? a = 3 : n < 7 ? a = 5 : a = 10, r = a * i, e >= -20 ? +r.toFixed(e < 0 ? -e : 0) : r;
}
function Fd(r) {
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
function Xs(r) {
  var t = parseFloat(r);
  return t == r && (t !== 0 || !G(r) || r.indexOf("x") <= 0) ? t : NaN;
}
function Qw(r) {
  return !isNaN(Xs(r));
}
function T0() {
  return Math.round(Math.random() * 9);
}
function C0(r, t) {
  return t === 0 ? r : C0(t, r % t);
}
function Vd(r, t) {
  return r == null ? t : t == null ? r : r * t / C0(r, t);
}
function Jt(r) {
  throw new Error(r);
}
function $d(r, t, e) {
  return (t - r) * e + r;
}
var A0 = "series\0", jw = "\0_ec_\0";
function Bt(r) {
  return r instanceof Array ? r : r == null ? [] : [r];
}
function _f(r, t, e) {
  if (r) {
    r[t] = r[t] || {}, r.emphasis = r.emphasis || {}, r.emphasis[t] = r.emphasis[t] || {};
    for (var i = 0, n = e.length; i < n; i++) {
      var a = e[i];
      !r.emphasis[t].hasOwnProperty(a) && r[t].hasOwnProperty(a) && (r.emphasis[t][a] = r[t][a]);
    }
  }
}
var Hd = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "rich", "tag", "color", "textBorderColor", "textBorderWidth", "width", "height", "lineHeight", "align", "verticalAlign", "baseline", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY", "backgroundColor", "borderColor", "borderWidth", "borderRadius", "padding"];
function vo(r) {
  return Y(r) && !B(r) && !(r instanceof Date) ? r.value : r;
}
function Jw(r) {
  return Y(r) && !(r instanceof Array);
}
function tM(r, t, e) {
  var i = e === "normalMerge", n = e === "replaceMerge", a = e === "replaceAll";
  r = r || [], t = (t || []).slice();
  var o = Q();
  A(t, function(l, u) {
    if (!Y(l)) {
      t[u] = null;
      return;
    }
  });
  var s = eM(r, o, e);
  return (i || n) && rM(s, r, o, t), i && iM(s, t), i || n ? nM(s, t, n) : a && aM(s, t), oM(s), s;
}
function eM(r, t, e) {
  var i = [];
  if (e === "replaceAll")
    return i;
  for (var n = 0; n < r.length; n++) {
    var a = r[n];
    a && a.id != null && t.set(a.id, n), i.push({
      existing: e === "replaceMerge" || Qa(a) ? null : a,
      newOption: null,
      keyInfo: null,
      brandNew: null
    });
  }
  return i;
}
function rM(r, t, e, i) {
  A(i, function(n, a) {
    if (!(!n || n.id == null)) {
      var o = Ea(n.id), s = e.get(o);
      if (s != null) {
        var l = r[s];
        er(!l.newOption, 'Duplicated option on id "' + o + '".'), l.newOption = n, l.existing = t[s], i[a] = null;
      }
    }
  });
}
function iM(r, t) {
  A(t, function(e, i) {
    if (!(!e || e.name == null))
      for (var n = 0; n < r.length; n++) {
        var a = r[n].existing;
        if (!r[n].newOption && a && (a.id == null || e.id == null) && !Qa(e) && !Qa(a) && D0("name", a, e)) {
          r[n].newOption = e, t[i] = null;
          return;
        }
      }
  });
}
function nM(r, t, e) {
  A(t, function(i) {
    if (i) {
      for (
        var n, a = 0;
        // Be `!resultItem` only when `nextIdx >= result.length`.
        (n = r[a]) && (n.newOption || Qa(n.existing) || // In mode "replaceMerge", here no not-mapped-non-internal-existing.
        n.existing && i.id != null && !D0("id", i, n.existing));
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
function aM(r, t) {
  A(t, function(e) {
    r.push({
      newOption: e,
      brandNew: !0,
      existing: null,
      keyInfo: null
    });
  });
}
function oM(r) {
  var t = Q();
  A(r, function(e) {
    var i = e.existing;
    i && t.set(i.id, e);
  }), A(r, function(e) {
    var i = e.newOption;
    er(!i || i.id == null || !t.get(i.id) || t.get(i.id) === e, "id duplicates: " + (i && i.id)), i && i.id != null && t.set(i.id, e), !e.keyInfo && (e.keyInfo = {});
  }), A(r, function(e, i) {
    var n = e.existing, a = e.newOption, o = e.keyInfo;
    if (Y(a)) {
      if (o.name = a.name != null ? Ea(a.name) : n ? n.name : A0 + i, n)
        o.id = Ea(n.id);
      else if (a.id != null)
        o.id = Ea(a.id);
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
function D0(r, t, e) {
  var i = Fe(t[r], null), n = Fe(e[r], null);
  return i != null && n != null && i === n;
}
function Ea(r) {
  return Fe(r, "");
}
function Fe(r, t) {
  return r == null ? t : G(r) ? r : yt(r) || tf(r) ? r + "" : t;
}
function Nc(r) {
  var t = r.name;
  return !!(t && t.indexOf(A0));
}
function Qa(r) {
  return r && r.id != null && Ea(r.id).indexOf(jw) === 0;
}
function sM(r, t, e) {
  A(r, function(i) {
    var n = i.newOption;
    Y(n) && (i.keyInfo.mainType = t, i.keyInfo.subType = lM(t, n, i.existing, e));
  });
}
function lM(r, t, e, i) {
  var n = t.type ? t.type : e ? e.subType : i.determineSubType(r, t);
  return n;
}
function uM(r, t) {
  var e = {}, i = {};
  return n(r || [], e), n(t || [], i, e), [a(e), a(i)];
  function n(o, s, l) {
    for (var u = 0, h = o.length; u < h; u++) {
      var f = Fe(o[u].seriesId, null);
      if (f == null)
        return;
      for (var v = Bt(o[u].dataIndex), c = l && l[f], d = 0, p = v.length; d < p; d++) {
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
function Ni(r, t) {
  if (t.dataIndexInside != null)
    return t.dataIndexInside;
  if (t.dataIndex != null)
    return B(t.dataIndex) ? W(t.dataIndex, function(e) {
      return r.indexOfRawIndex(e);
    }) : r.indexOfRawIndex(t.dataIndex);
  if (t.name != null)
    return B(t.name) ? W(t.name, function(e) {
      return r.indexOfName(e);
    }) : r.indexOfName(t.name);
}
function _t() {
  var r = "__ec_inner_" + hM++;
  return function(t) {
    return t[r] || (t[r] = {});
  };
}
var hM = T0();
function Iu(r, t, e) {
  var i = Bc(t, e), n = i.mainTypeSpecified, a = i.queryOptionMap, o = i.others, s = o, l = e ? e.defaultMainType : null;
  return !n && l && a.set(l, {}), a.each(function(u, h) {
    var f = po(r, h, u, {
      useDefault: l === h,
      enableAll: e && e.enableAll != null ? e.enableAll : !0,
      enableNone: e && e.enableNone != null ? e.enableNone : !0
    });
    s[h + "Models"] = f.models, s[h + "Model"] = f.models[0];
  }), s;
}
function Bc(r, t) {
  var e;
  if (G(r)) {
    var i = {};
    i[r + "Index"] = 0, e = i;
  } else
    e = r;
  var n = Q(), a = {}, o = !1;
  return A(e, function(s, l) {
    if (l === "dataIndex" || l === "dataIndexInside") {
      a[l] = s;
      return;
    }
    var u = l.match(/^(\w+)(Index|Id|Name)$/) || [], h = u[1], f = (u[2] || "").toLowerCase();
    if (!(!h || !f || t && t.includeMainTypes && st(t.includeMainTypes, h) < 0)) {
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
var re = {
  useDefault: !0,
  enableAll: !1,
  enableNone: !1
}, fM = {
  useDefault: !1,
  enableAll: !0,
  enableNone: !0
};
function po(r, t, e, i) {
  i = i || re;
  var n = e.index, a = e.id, o = e.name, s = {
    models: null,
    specified: n != null || a != null || o != null
  };
  if (!s.specified) {
    var l = void 0;
    return s.models = i.useDefault && (l = r.getComponent(t)) ? [l] : [], s;
  }
  return n === "none" || n === !1 ? (er(i.enableNone, '`"none"` or `false` is not a valid value on index option.'), s.models = [], s) : (n === "all" && (er(i.enableAll, '`"all"` is not a valid value on index option.'), n = a = o = null), s.models = r.queryComponents({
    mainType: t,
    index: n,
    id: a,
    name: o
  }), s);
}
function L0(r, t, e) {
  r.setAttribute ? r.setAttribute(t, e) : r[t] = e;
}
function cM(r, t) {
  return r.getAttribute ? r.getAttribute(t) : r[t];
}
function vM(r) {
  return r === "auto" ? K.domSupported ? "html" : "richText" : r || "html";
}
function I0(r, t, e, i, n) {
  var a = t == null || t === "auto";
  if (i == null)
    return i;
  if (yt(i)) {
    var o = $d(e || 0, i, n);
    return Dt(o, a ? Math.max(Je(e || 0), Je(i)) : t);
  } else {
    if (G(i))
      return n < 1 ? e : i;
    for (var s = [], l = e, u = i, h = Math.max(l ? l.length : 0, u.length), f = 0; f < h; ++f) {
      var v = r.getDimensionInfo(f);
      if (v && v.type === "ordinal")
        s[f] = (n < 1 && l ? l : u)[f];
      else {
        var c = l && l[f] ? l[f] : 0, d = u[f], o = $d(c, d, n);
        s[f] = Dt(o, a ? Math.max(Je(c), Je(d)) : t);
      }
    }
    return s;
  }
}
var dM = ".", jr = "___EC__COMPONENT__CONTAINER___", P0 = "___EC__EXTENDED_CLASS___";
function tr(r) {
  var t = {
    main: "",
    sub: ""
  };
  if (r) {
    var e = r.split(dM);
    t.main = e[0] || "", t.sub = e[1] || "";
  }
  return t;
}
function pM(r) {
  er(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(r), 'componentType "' + r + '" illegal');
}
function gM(r) {
  return !!(r && r[P0]);
}
function zc(r, t) {
  r.$constructor = r, r.extend = function(e) {
    var i = this, n;
    return mM(i) ? n = /** @class */
    function(a) {
      O(o, a);
      function o() {
        return a.apply(this, arguments) || this;
      }
      return o;
    }(i) : (n = function() {
      (e.$constructor || i).apply(this, arguments);
    }, Cx(n, this)), N(n.prototype, e), n[P0] = !0, n.extend = this.extend, n.superCall = bM, n.superApply = SM, n.superClass = i, n;
  };
}
function mM(r) {
  return X(r) && /^class\s/.test(Function.prototype.toString.call(r));
}
function R0(r, t) {
  r.extend = t.extend;
}
var yM = Math.round(Math.random() * 10);
function _M(r) {
  var t = ["__\0is_clz", yM++].join("_");
  r.prototype[t] = !0, r.isInstance = function(e) {
    return !!(e && e[t]);
  };
}
function bM(r, t) {
  for (var e = [], i = 2; i < arguments.length; i++)
    e[i - 2] = arguments[i];
  return this.superClass.prototype[t].apply(r, e);
}
function SM(r, t, e) {
  return this.superClass.prototype[t].apply(r, e);
}
function Ml(r) {
  var t = {};
  r.registerClass = function(i) {
    var n = i.type || i.prototype.type;
    if (n) {
      pM(n), i.prototype.type = n;
      var a = tr(n);
      if (!a.sub)
        t[a.main] = i;
      else if (a.sub !== jr) {
        var o = e(a);
        o[a.sub] = i;
      }
    }
    return i;
  }, r.getClass = function(i, n, a) {
    var o = t[i];
    if (o && o[jr] && (o = n ? o[n] : null), a && !o)
      throw new Error(n ? "Component " + i + "." + (n || "") + " is used but not imported." : i + ".type should be specified.");
    return o;
  }, r.getClassesByMainType = function(i) {
    var n = tr(i), a = [], o = t[n.main];
    return o && o[jr] ? A(o, function(s, l) {
      l !== jr && a.push(s);
    }) : a.push(o), a;
  }, r.hasClass = function(i) {
    var n = tr(i);
    return !!t[n.main];
  }, r.getAllClassMainTypes = function() {
    var i = [];
    return A(t, function(n, a) {
      i.push(a);
    }), i;
  }, r.hasSubTypes = function(i) {
    var n = tr(i), a = t[n.main];
    return a && a[jr];
  };
  function e(i) {
    var n = t[i.main];
    return (!n || !n[jr]) && (n = t[i.main] = {}, n[jr] = !0), n;
  }
}
function ja(r, t) {
  for (var e = 0; e < r.length; e++)
    r[e][1] || (r[e][1] = r[e][0]);
  return t = t || !1, function(i, n, a) {
    for (var o = {}, s = 0; s < r.length; s++) {
      var l = r[s][1];
      if (!(n && st(n, l) >= 0 || a && st(a, l) < 0)) {
        var u = i.getShallow(l, t);
        u != null && (o[r[s][0]] = u);
      }
    }
    return o;
  };
}
var xM = [
  ["fill", "color"],
  ["shadowBlur"],
  ["shadowOffsetX"],
  ["shadowOffsetY"],
  ["opacity"],
  ["shadowColor"]
  // Option decal is in `DecalObject` but style.decal is in `PatternObject`.
  // So do not transfer decal directly.
], wM = ja(xM), MM = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getAreaStyle = function(t, e) {
      return wM(this, t, e);
    }, r;
  }()
), bf = new co(50);
function TM(r) {
  if (typeof r == "string") {
    var t = bf.get(r);
    return t && t.image;
  } else
    return r;
}
function k0(r, t, e, i, n) {
  if (r)
    if (typeof r == "string") {
      if (t && t.__zrImageSrc === r || !e)
        return t;
      var a = bf.get(r), o = { hostEl: e, cb: i, cbPayload: n };
      return a ? (t = a.image, !Tl(t) && a.pending.push(o)) : (t = En.loadImage(r, Gd, Gd), t.__zrImageSrc = r, bf.put(r, t.__cachedImgObj = {
        image: t,
        pending: [o]
      })), t;
    } else
      return r;
  else return t;
}
function Gd() {
  var r = this.__cachedImgObj;
  this.onload = this.onerror = this.__cachedImgObj = null;
  for (var t = 0; t < r.pending.length; t++) {
    var e = r.pending[t], i = e.cb;
    i && i(this, e.cbPayload), e.hostEl.dirty();
  }
  r.pending.length = 0;
}
function Tl(r) {
  return r && r.width && r.height;
}
var Pu = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
function CM(r, t, e, i, n, a) {
  if (!e) {
    r.text = "", r.isTruncated = !1;
    return;
  }
  var o = (t + "").split(`
`);
  a = E0(e, i, n, a);
  for (var s = !1, l = {}, u = 0, h = o.length; u < h; u++)
    O0(l, o[u], a), o[u] = l.textLine, s = s || l.isTruncated;
  r.text = o.join(`
`), r.isTruncated = s;
}
function E0(r, t, e, i) {
  i = i || {};
  var n = N({}, i);
  n.font = t, e = j(e, "..."), n.maxIterations = j(i.maxIterations, 2);
  var a = n.minChar = j(i.minChar, 0);
  n.cnCharWidth = fe("国", t);
  var o = n.ascCharWidth = fe("a", t);
  n.placeholder = j(i.placeholder, "");
  for (var s = r = Math.max(0, r - 1), l = 0; l < a && s >= o; l++)
    s -= o;
  var u = fe(e, t);
  return u > s && (e = "", u = 0), s = r - u, n.ellipsis = e, n.ellipsisWidth = u, n.contentWidth = s, n.containerWidth = r, n;
}
function O0(r, t, e) {
  var i = e.containerWidth, n = e.font, a = e.contentWidth;
  if (!i) {
    r.textLine = "", r.isTruncated = !1;
    return;
  }
  var o = fe(t, n);
  if (o <= i) {
    r.textLine = t, r.isTruncated = !1;
    return;
  }
  for (var s = 0; ; s++) {
    if (o <= a || s >= e.maxIterations) {
      t += e.ellipsis;
      break;
    }
    var l = s === 0 ? AM(t, a, e.ascCharWidth, e.cnCharWidth) : o > 0 ? Math.floor(t.length * a / o) : 0;
    t = t.substr(0, l), o = fe(t, n);
  }
  t === "" && (t = e.placeholder), r.textLine = t, r.isTruncated = !0;
}
function AM(r, t, e, i) {
  for (var n = 0, a = 0, o = r.length; a < o && n < t; a++) {
    var s = r.charCodeAt(a);
    n += 0 <= s && s <= 127 ? e : i;
  }
  return a;
}
function DM(r, t) {
  r != null && (r += "");
  var e = t.overflow, i = t.padding, n = t.font, a = e === "truncate", o = Ec(n), s = j(t.lineHeight, o), l = !!t.backgroundColor, u = t.lineOverflow === "truncate", h = !1, f = t.width, v;
  f != null && (e === "break" || e === "breakAll") ? v = r ? N0(r, t.font, f, e === "breakAll", 0).lines : [] : v = r ? r.split(`
`) : [];
  var c = v.length * s, d = j(t.height, c);
  if (c > d && u) {
    var p = Math.floor(d / s);
    h = h || v.length > p, v = v.slice(0, p);
  }
  if (r && a && f != null)
    for (var g = E0(f, n, t.ellipsis, {
      minChar: t.truncateMinChar,
      placeholder: t.placeholder
    }), m = {}, y = 0; y < v.length; y++)
      O0(m, v[y], g), v[y] = m.textLine, h = h || m.isTruncated;
  for (var _ = d, b = 0, y = 0; y < v.length; y++)
    b = Math.max(fe(v[y], n), b);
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
var LM = /* @__PURE__ */ function() {
  function r() {
  }
  return r;
}(), Wd = /* @__PURE__ */ function() {
  function r(t) {
    this.tokens = [], t && (this.tokens = t);
  }
  return r;
}(), IM = /* @__PURE__ */ function() {
  function r() {
    this.width = 0, this.height = 0, this.contentWidth = 0, this.contentHeight = 0, this.outerWidth = 0, this.outerHeight = 0, this.lines = [], this.isTruncated = !1;
  }
  return r;
}();
function PM(r, t) {
  var e = new IM();
  if (r != null && (r += ""), !r)
    return e;
  for (var i = t.width, n = t.height, a = t.overflow, o = (a === "break" || a === "breakAll") && i != null ? { width: i, accumWidth: 0, breakAll: a === "breakAll" } : null, s = Pu.lastIndex = 0, l; (l = Pu.exec(r)) != null; ) {
    var u = l.index;
    u > s && Ru(e, r.substring(s, u), t, o), Ru(e, l[2], t, o, l[1]), s = Pu.lastIndex;
  }
  s < r.length && Ru(e, r.substring(s, r.length), t, o);
  var h = [], f = 0, v = 0, c = t.padding, d = a === "truncate", p = t.lineOverflow === "truncate", g = {};
  function m(H, $, V) {
    H.width = $, H.lineHeight = V, f += V, v = Math.max(v, $);
  }
  t: for (var y = 0; y < e.lines.length; y++) {
    for (var _ = e.lines[y], b = 0, x = 0, S = 0; S < _.tokens.length; S++) {
      var w = _.tokens[S], T = w.styleName && t.rich[w.styleName] || {}, C = w.textPadding = T.padding, D = C ? C[1] + C[3] : 0, M = w.font = T.font || t.font;
      w.contentHeight = Ec(M);
      var I = j(T.height, w.contentHeight);
      if (w.innerHeight = I, C && (I += C[0] + C[2]), w.height = I, w.lineHeight = bs(T.lineHeight, t.lineHeight, I), w.align = T && T.align || t.align, w.verticalAlign = T && T.verticalAlign || "middle", p && n != null && f + w.lineHeight > n) {
        var P = e.lines.length;
        S > 0 ? (_.tokens = _.tokens.slice(0, S), m(_, x, b), e.lines = e.lines.slice(0, y + 1)) : e.lines = e.lines.slice(0, y), e.isTruncated = e.isTruncated || e.lines.length < P;
        break t;
      }
      var R = T.width, L = R == null || R === "auto";
      if (typeof R == "string" && R.charAt(R.length - 1) === "%")
        w.percentWidth = R, h.push(w), w.contentWidth = fe(w.text, M);
      else {
        if (L) {
          var k = T.backgroundColor, z = k && k.image;
          z && (z = TM(z), Tl(z) && (w.width = Math.max(w.width, z.width * I / z.height)));
        }
        var E = d && i != null ? i - x : null;
        E != null && E < w.width ? !L || E < D ? (w.text = "", w.width = w.contentWidth = 0) : (CM(g, w.text, E - D, M, t.ellipsis, { minChar: t.truncateMinChar }), w.text = g.text, e.isTruncated = e.isTruncated || g.isTruncated, w.width = w.contentWidth = fe(w.text, M)) : w.contentWidth = fe(w.text, M);
      }
      w.width += D, x += w.width, T && (b = Math.max(b, w.lineHeight));
    }
    m(_, x, b);
  }
  e.outerWidth = e.width = j(i, v), e.outerHeight = e.height = j(n, f), e.contentHeight = f, e.contentWidth = v, c && (e.outerWidth += c[1] + c[3], e.outerHeight += c[0] + c[2]);
  for (var y = 0; y < h.length; y++) {
    var w = h[y], F = w.percentWidth;
    w.width = parseInt(F, 10) / 100 * e.width;
  }
  return e;
}
function Ru(r, t, e, i, n) {
  var a = t === "", o = n && e.rich[n] || {}, s = r.lines, l = o.font || e.font, u = !1, h, f;
  if (i) {
    var v = o.padding, c = v ? v[1] + v[3] : 0;
    if (o.width != null && o.width !== "auto") {
      var d = rr(o.width, i.width) + c;
      s.length > 0 && d + i.accumWidth > i.width && (h = t.split(`
`), u = !0), i.accumWidth = d;
    } else {
      var p = N0(t, l, i.width, i.breakAll, i.accumWidth);
      i.accumWidth = p.accumWidth + c, f = p.linesWidths, h = p.lines;
    }
  } else
    h = t.split(`
`);
  for (var g = 0; g < h.length; g++) {
    var m = h[g], y = new LM();
    if (y.styleName = n, y.text = m, y.isLineHolder = !m && !a, typeof o.width == "number" ? y.width = o.width : y.width = f ? f[g] : fe(m, l), !g && !u) {
      var _ = (s[s.length - 1] || (s[0] = new Wd())).tokens, b = _.length;
      b === 1 && _[0].isLineHolder ? _[0] = y : (m || !b || a) && _.push(y);
    } else
      s.push(new Wd([y]));
  }
}
function RM(r) {
  var t = r.charCodeAt(0);
  return t >= 32 && t <= 591 || t >= 880 && t <= 4351 || t >= 4608 && t <= 5119 || t >= 7680 && t <= 8303;
}
var kM = On(",&?/;] ".split(""), function(r, t) {
  return r[t] = !0, r;
}, {});
function EM(r) {
  return RM(r) ? !!kM[r] : !0;
}
function N0(r, t, e, i, n) {
  for (var a = [], o = [], s = "", l = "", u = 0, h = 0, f = 0; f < r.length; f++) {
    var v = r.charAt(f);
    if (v === `
`) {
      l && (s += l, h += u), a.push(s), o.push(h), s = "", l = "", u = 0, h = 0;
      continue;
    }
    var c = fe(v, t), d = i ? !1 : !EM(v);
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
var Sf = "__zr_style_" + Math.round(Math.random() * 10), Di = {
  shadowBlur: 0,
  shadowOffsetX: 0,
  shadowOffsetY: 0,
  shadowColor: "#000",
  opacity: 1,
  blend: "source-over"
}, Cl = {
  style: {
    shadowBlur: !0,
    shadowOffsetX: !0,
    shadowOffsetY: !0,
    shadowColor: !0,
    opacity: !0
  }
};
Di[Sf] = !0;
var Ud = ["z", "z2", "invisible"], OM = ["invisible"], go = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype._init = function(e) {
    for (var i = mt(e), n = 0; n < i.length; n++) {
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
    if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && NM(this, e, i) || o && !o[0] && !o[3])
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
      e = this._paintRect || (this._paintRect = new ut(0, 0, 0, 0)), i ? ut.applyTransform(e, n, i) : e.copy(n), (o || s || l) && (e.width += o * 2 + Math.abs(s), e.height += o * 2 + Math.abs(l), e.x = Math.min(e.x, e.x + s - o), e.y = Math.min(e.y, e.y + l - o));
      var u = this.dirtyRectTolerance;
      e.isZero() || (e.x = Math.floor(e.x - u), e.y = Math.floor(e.y - u), e.width = Math.ceil(e.width + 1 + u * 2), e.height = Math.ceil(e.height + 1 + u * 2));
    }
    return e;
  }, t.prototype.setPrevPaintRect = function(e) {
    e ? (this._prevPaintRect = this._prevPaintRect || new ut(0, 0, 0, 0), this._prevPaintRect.copy(e)) : this._prevPaintRect = null;
  }, t.prototype.getPrevPaintRect = function() {
    return this._prevPaintRect;
  }, t.prototype.animateStyle = function(e) {
    return this.animate("style", e);
  }, t.prototype.updateDuringAnimation = function(e) {
    e === "style" ? this.dirtyStyle() : this.markRedraw();
  }, t.prototype.attrKV = function(e, i) {
    e !== "style" ? r.prototype.attrKV.call(this, e, i) : this.style ? this.setStyle(i) : this.useStyle(i);
  }, t.prototype.setStyle = function(e, i) {
    return typeof e == "string" ? this.style[e] = i : N(this.style, e), this.dirtyStyle(), this;
  }, t.prototype.dirtyStyle = function(e) {
    e || this.markRedraw(), this.__dirty |= wa, this._rect && (this._rect = null);
  }, t.prototype.dirty = function() {
    this.dirtyStyle();
  }, t.prototype.styleChanged = function() {
    return !!(this.__dirty & wa);
  }, t.prototype.styleUpdated = function() {
    this.__dirty &= ~wa;
  }, t.prototype.createStyle = function(e) {
    return bl(Di, e);
  }, t.prototype.useStyle = function(e) {
    e[Sf] || (e = this.createStyle(e)), this.__inHover ? this.__hoverStyle = e : this.style = e, this.dirtyStyle();
  }, t.prototype.isStyleObject = function(e) {
    return e[Sf];
  }, t.prototype._innerSaveToNormal = function(e) {
    r.prototype._innerSaveToNormal.call(this, e);
    var i = this._normalState;
    e.style && !i.style && (i.style = this._mergeStyle(this.createStyle(), this.style)), this._savePrimaryToNormal(e, i, Ud);
  }, t.prototype._applyStateObj = function(e, i, n, a, o, s) {
    r.prototype._applyStateObj.call(this, e, i, n, a, o, s);
    var l = !(i && a), u;
    if (i && i.style ? o ? a ? u = i.style : (u = this._mergeStyle(this.createStyle(), n.style), this._mergeStyle(u, i.style)) : (u = this._mergeStyle(this.createStyle(), a ? this.style : n.style), this._mergeStyle(u, i.style)) : l && (u = n.style), u)
      if (o) {
        var h = this.style;
        if (this.style = this.createStyle(l ? {} : h), l)
          for (var f = mt(h), v = 0; v < f.length; v++) {
            var c = f[v];
            c in u && (u[c] = u[c], this.style[c] = h[c]);
          }
        for (var d = mt(u), v = 0; v < d.length; v++) {
          var c = d[v];
          this.style[c] = this.style[c];
        }
        this._transitionState(e, {
          style: u
        }, s, this.getAnimationStyleProps());
      } else
        this.useStyle(u);
    for (var p = this.__inHover ? OM : Ud, v = 0; v < p.length; v++) {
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
    return N(e, i), e;
  }, t.prototype.getAnimationStyleProps = function() {
    return Cl;
  }, t.initDefaultProps = function() {
    var e = t.prototype;
    e.type = "displayable", e.invisible = !1, e.z = 0, e.z2 = 0, e.zlevel = 0, e.culling = !1, e.cursor = "pointer", e.rectHover = !1, e.incremental = !1, e._rect = null, e.dirtyRectTolerance = 0, e.__dirty = he | wa;
  }(), t;
}(wl), ku = new ut(0, 0, 0, 0), Eu = new ut(0, 0, 0, 0);
function NM(r, t, e) {
  return ku.copy(r.getBoundingRect()), r.transform && ku.applyTransform(r.transform), Eu.width = t, Eu.height = e, !ku.intersect(Eu);
}
var we = Math.min, Me = Math.max, Ou = Math.sin, Nu = Math.cos, Jr = Math.PI * 2, No = Nn(), Bo = Nn(), zo = Nn();
function Yd(r, t, e, i, n, a) {
  n[0] = we(r, e), n[1] = we(t, i), a[0] = Me(r, e), a[1] = Me(t, i);
}
var Xd = [], Zd = [];
function BM(r, t, e, i, n, a, o, s, l, u) {
  var h = u0, f = Rt, v = h(r, e, n, o, Xd);
  l[0] = 1 / 0, l[1] = 1 / 0, u[0] = -1 / 0, u[1] = -1 / 0;
  for (var c = 0; c < v; c++) {
    var d = f(r, e, n, o, Xd[c]);
    l[0] = we(d, l[0]), u[0] = Me(d, u[0]);
  }
  v = h(t, i, a, s, Zd);
  for (var c = 0; c < v; c++) {
    var p = f(t, i, a, s, Zd[c]);
    l[1] = we(p, l[1]), u[1] = Me(p, u[1]);
  }
  l[0] = we(r, l[0]), u[0] = Me(r, u[0]), l[0] = we(o, l[0]), u[0] = Me(o, u[0]), l[1] = we(t, l[1]), u[1] = Me(t, u[1]), l[1] = we(s, l[1]), u[1] = Me(s, u[1]);
}
function zM(r, t, e, i, n, a, o, s) {
  var l = f0, u = Gt, h = Me(we(l(r, e, n), 1), 0), f = Me(we(l(t, i, a), 1), 0), v = u(r, e, n, h), c = u(t, i, a, f);
  o[0] = we(r, n, v), o[1] = we(t, a, c), s[0] = Me(r, n, v), s[1] = Me(t, a, c);
}
function FM(r, t, e, i, n, a, o, s, l) {
  var u = cn, h = vn, f = Math.abs(n - a);
  if (f % Jr < 1e-4 && f > 1e-4) {
    s[0] = r - e, s[1] = t - i, l[0] = r + e, l[1] = t + i;
    return;
  }
  if (No[0] = Nu(n) * e + r, No[1] = Ou(n) * i + t, Bo[0] = Nu(a) * e + r, Bo[1] = Ou(a) * i + t, u(s, No, Bo), h(l, No, Bo), n = n % Jr, n < 0 && (n = n + Jr), a = a % Jr, a < 0 && (a = a + Jr), n > a && !o ? a += Jr : n < a && o && (n += Jr), o) {
    var v = a;
    a = n, n = v;
  }
  for (var c = 0; c < a; c += Math.PI / 2)
    c > n && (zo[0] = Nu(c) * e + r, zo[1] = Ou(c) * i + t, u(s, zo, s), h(l, zo, l));
}
var dt = {
  M: 1,
  L: 2,
  C: 3,
  Q: 4,
  A: 5,
  Z: 6,
  R: 7
}, ti = [], ei = [], Ye = [], wr = [], Xe = [], Ze = [], Bu = Math.min, zu = Math.max, ri = Math.cos, ii = Math.sin, or = Math.abs, xf = Math.PI, Rr = xf * 2, Fu = typeof Float32Array < "u", ta = [];
function Vu(r) {
  var t = Math.round(r / xf * 1e8) / 1e8;
  return t % 2 * xf;
}
function VM(r, t) {
  var e = Vu(r[0]);
  e < 0 && (e += Rr);
  var i = e - r[0], n = r[1];
  n += i, !t && n - e >= Rr ? n = e + Rr : t && e - n >= Rr ? n = e - Rr : !t && e > n ? n = e + (Rr - Vu(e - n)) : t && e < n && (n = e - (Rr - Vu(n - e))), r[0] = e, r[1] = n;
}
var Wr = function() {
  function r(t) {
    this.dpr = 1, this._xi = 0, this._yi = 0, this._x0 = 0, this._y0 = 0, this._len = 0, t && (this._saveData = !1), this._saveData && (this.data = []);
  }
  return r.prototype.increaseVersion = function() {
    this._version++;
  }, r.prototype.getVersion = function() {
    return this._version;
  }, r.prototype.setScale = function(t, e, i) {
    i = i || 0, i > 0 && (this._ux = or(i / Ws / t) || 0, this._uy = or(i / Ws / e) || 0);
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
    return this._drawPendingPt(), this.addData(dt.M, t, e), this._ctx && this._ctx.moveTo(t, e), this._x0 = t, this._y0 = e, this._xi = t, this._yi = e, this;
  }, r.prototype.lineTo = function(t, e) {
    var i = or(t - this._xi), n = or(e - this._yi), a = i > this._ux || n > this._uy;
    if (this.addData(dt.L, t, e), this._ctx && a && this._ctx.lineTo(t, e), a)
      this._xi = t, this._yi = e, this._pendingPtDist = 0;
    else {
      var o = i * i + n * n;
      o > this._pendingPtDist && (this._pendingPtX = t, this._pendingPtY = e, this._pendingPtDist = o);
    }
    return this;
  }, r.prototype.bezierCurveTo = function(t, e, i, n, a, o) {
    return this._drawPendingPt(), this.addData(dt.C, t, e, i, n, a, o), this._ctx && this._ctx.bezierCurveTo(t, e, i, n, a, o), this._xi = a, this._yi = o, this;
  }, r.prototype.quadraticCurveTo = function(t, e, i, n) {
    return this._drawPendingPt(), this.addData(dt.Q, t, e, i, n), this._ctx && this._ctx.quadraticCurveTo(t, e, i, n), this._xi = i, this._yi = n, this;
  }, r.prototype.arc = function(t, e, i, n, a, o) {
    this._drawPendingPt(), ta[0] = n, ta[1] = a, VM(ta, o), n = ta[0], a = ta[1];
    var s = a - n;
    return this.addData(dt.A, t, e, i, i, n, s, 0, o ? 0 : 1), this._ctx && this._ctx.arc(t, e, i, n, a, o), this._xi = ri(a) * i + t, this._yi = ii(a) * i + e, this;
  }, r.prototype.arcTo = function(t, e, i, n, a) {
    return this._drawPendingPt(), this._ctx && this._ctx.arcTo(t, e, i, n, a), this;
  }, r.prototype.rect = function(t, e, i, n) {
    return this._drawPendingPt(), this._ctx && this._ctx.rect(t, e, i, n), this.addData(dt.R, t, e, i, n), this;
  }, r.prototype.closePath = function() {
    this._drawPendingPt(), this.addData(dt.Z);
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
    !(this.data && this.data.length === e) && Fu && (this.data = new Float32Array(e));
    for (var i = 0; i < e; i++)
      this.data[i] = t[i];
    this._len = e;
  }, r.prototype.appendPath = function(t) {
    t instanceof Array || (t = [t]);
    for (var e = t.length, i = 0, n = this._len, a = 0; a < e; a++)
      i += t[a].len();
    Fu && this.data instanceof Float32Array && (this.data = new Float32Array(n + i));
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
      t instanceof Array && (t.length = this._len, Fu && this._len > 11 && (this.data = new Float32Array(t)));
    }
  }, r.prototype.getBoundingRect = function() {
    Ye[0] = Ye[1] = Xe[0] = Xe[1] = Number.MAX_VALUE, wr[0] = wr[1] = Ze[0] = Ze[1] = -Number.MAX_VALUE;
    var t = this.data, e = 0, i = 0, n = 0, a = 0, o;
    for (o = 0; o < this._len; ) {
      var s = t[o++], l = o === 1;
      switch (l && (e = t[o], i = t[o + 1], n = e, a = i), s) {
        case dt.M:
          e = n = t[o++], i = a = t[o++], Xe[0] = n, Xe[1] = a, Ze[0] = n, Ze[1] = a;
          break;
        case dt.L:
          Yd(e, i, t[o], t[o + 1], Xe, Ze), e = t[o++], i = t[o++];
          break;
        case dt.C:
          BM(e, i, t[o++], t[o++], t[o++], t[o++], t[o], t[o + 1], Xe, Ze), e = t[o++], i = t[o++];
          break;
        case dt.Q:
          zM(e, i, t[o++], t[o++], t[o], t[o + 1], Xe, Ze), e = t[o++], i = t[o++];
          break;
        case dt.A:
          var u = t[o++], h = t[o++], f = t[o++], v = t[o++], c = t[o++], d = t[o++] + c;
          o += 1;
          var p = !t[o++];
          l && (n = ri(c) * f + u, a = ii(c) * v + h), FM(u, h, f, v, c, d, p, Xe, Ze), e = ri(d) * f + u, i = ii(d) * v + h;
          break;
        case dt.R:
          n = e = t[o++], a = i = t[o++];
          var g = t[o++], m = t[o++];
          Yd(n, a, n + g, a + m, Xe, Ze);
          break;
        case dt.Z:
          e = n, i = a;
          break;
      }
      cn(Ye, Ye, Xe), vn(wr, wr, Ze);
    }
    return o === 0 && (Ye[0] = Ye[1] = wr[0] = wr[1] = 0), new ut(Ye[0], Ye[1], wr[0] - Ye[0], wr[1] - Ye[1]);
  }, r.prototype._calculateLength = function() {
    var t = this.data, e = this._len, i = this._ux, n = this._uy, a = 0, o = 0, s = 0, l = 0;
    this._pathSegLen || (this._pathSegLen = []);
    for (var u = this._pathSegLen, h = 0, f = 0, v = 0; v < e; ) {
      var c = t[v++], d = v === 1;
      d && (a = t[v], o = t[v + 1], s = a, l = o);
      var p = -1;
      switch (c) {
        case dt.M:
          a = s = t[v++], o = l = t[v++];
          break;
        case dt.L: {
          var g = t[v++], m = t[v++], y = g - a, _ = m - o;
          (or(y) > i || or(_) > n || v === e - 1) && (p = Math.sqrt(y * y + _ * _), a = g, o = m);
          break;
        }
        case dt.C: {
          var b = t[v++], x = t[v++], g = t[v++], m = t[v++], S = t[v++], w = t[v++];
          p = uw(a, o, b, x, g, m, S, w, 10), a = S, o = w;
          break;
        }
        case dt.Q: {
          var b = t[v++], x = t[v++], g = t[v++], m = t[v++];
          p = fw(a, o, b, x, g, m, 10), a = g, o = m;
          break;
        }
        case dt.A:
          var T = t[v++], C = t[v++], D = t[v++], M = t[v++], I = t[v++], P = t[v++], R = P + I;
          v += 1, d && (s = ri(I) * D + T, l = ii(I) * M + C), p = zu(D, M) * Bu(Rr, Math.abs(P)), a = ri(R) * D + T, o = ii(R) * M + C;
          break;
        case dt.R: {
          s = a = t[v++], l = o = t[v++];
          var L = t[v++], k = t[v++];
          p = L * 2 + k * 2;
          break;
        }
        case dt.Z: {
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
        switch (T && (u = i[S], h = i[S + 1], s = u, l = h), w !== dt.L && _ > 0 && (t.lineTo(b, x), _ = 0), w) {
          case dt.M:
            s = u = i[S++], l = h = i[S++], t.moveTo(u, h);
            break;
          case dt.L: {
            f = i[S++], v = i[S++];
            var C = or(f - u), D = or(v - h);
            if (C > n || D > a) {
              if (c) {
                var M = d[m++];
                if (g + M > y) {
                  var I = (y - g) / M;
                  t.lineTo(u * (1 - I) + f * I, h * (1 - I) + v * I);
                  break t;
                }
                g += M;
              }
              t.lineTo(f, v), u = f, h = v, _ = 0;
            } else {
              var P = C * C + D * D;
              P > _ && (b = f, x = v, _ = P);
            }
            break;
          }
          case dt.C: {
            var R = i[S++], L = i[S++], k = i[S++], z = i[S++], E = i[S++], F = i[S++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var I = (y - g) / M;
                $s(u, R, k, E, I, ti), $s(h, L, z, F, I, ei), t.bezierCurveTo(ti[1], ei[1], ti[2], ei[2], ti[3], ei[3]);
                break t;
              }
              g += M;
            }
            t.bezierCurveTo(R, L, k, z, E, F), u = E, h = F;
            break;
          }
          case dt.Q: {
            var R = i[S++], L = i[S++], k = i[S++], z = i[S++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var I = (y - g) / M;
                Hs(u, R, k, I, ti), Hs(h, L, z, I, ei), t.quadraticCurveTo(ti[1], ei[1], ti[2], ei[2]);
                break t;
              }
              g += M;
            }
            t.quadraticCurveTo(R, L, k, z), u = k, h = z;
            break;
          }
          case dt.A:
            var H = i[S++], $ = i[S++], V = i[S++], lt = i[S++], ft = i[S++], gt = i[S++], Ft = i[S++], de = !i[S++], se = V > lt ? V : lt, Ot = or(V - lt) > 1e-3, nt = ft + gt, Z = !1;
            if (c) {
              var M = d[m++];
              g + M > y && (nt = ft + gt * (y - g) / M, Z = !0), g += M;
            }
            if (Ot && t.ellipse ? t.ellipse(H, $, V, lt, Ft, ft, nt, de) : t.arc(H, $, se, ft, nt, de), Z)
              break t;
            T && (s = ri(ft) * V + H, l = ii(ft) * lt + $), u = ri(nt) * V + H, h = ii(nt) * lt + $;
            break;
          case dt.R:
            s = u = i[S], l = h = i[S + 1], f = i[S++], v = i[S++];
            var et = i[S++], xr = i[S++];
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var Lt = y - g;
                t.moveTo(f, v), t.lineTo(f + Bu(Lt, et), v), Lt -= et, Lt > 0 && t.lineTo(f + et, v + Bu(Lt, xr)), Lt -= xr, Lt > 0 && t.lineTo(f + zu(et - Lt, 0), v + xr), Lt -= et, Lt > 0 && t.lineTo(f, v + zu(xr - Lt, 0));
                break t;
              }
              g += M;
            }
            t.rect(f, v, et, xr);
            break;
          case dt.Z:
            if (c) {
              var M = d[m++];
              if (g + M > y) {
                var I = (y - g) / M;
                t.lineTo(u * (1 - I) + s * I, h * (1 - I) + l * I);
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
  }, r.CMD = dt, r.initDefaultProps = function() {
    var t = r.prototype;
    t._saveData = !0, t._ux = 0, t._uy = 0, t._pendingPtDist = 0, t._version = 0;
  }(), r;
}();
function Zi(r, t, e, i, n, a, o) {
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
function $M(r, t, e, i, n, a, o, s, l, u, h) {
  if (l === 0)
    return !1;
  var f = l;
  if (h > t + f && h > i + f && h > a + f && h > s + f || h < t - f && h < i - f && h < a - f && h < s - f || u > r + f && u > e + f && u > n + f && u > o + f || u < r - f && u < e - f && u < n - f && u < o - f)
    return !1;
  var v = h0(r, t, e, i, n, a, o, s, u, h, null);
  return v <= f / 2;
}
function HM(r, t, e, i, n, a, o, s, l) {
  if (o === 0)
    return !1;
  var u = o;
  if (l > t + u && l > i + u && l > a + u || l < t - u && l < i - u && l < a - u || s > r + u && s > e + u && s > n + u || s < r - u && s < e - u && s < n - u)
    return !1;
  var h = c0(r, t, e, i, n, a, s, l, null);
  return h <= u / 2;
}
var qd = Math.PI * 2;
function hr(r) {
  return r %= qd, r < 0 && (r += qd), r;
}
var ea = Math.PI * 2;
function GM(r, t, e, i, n, a, o, s, l) {
  if (o === 0)
    return !1;
  var u = o;
  s -= r, l -= t;
  var h = Math.sqrt(s * s + l * l);
  if (h - u > e || h + u < e)
    return !1;
  if (Math.abs(i - n) % ea < 1e-4)
    return !0;
  if (a) {
    var f = i;
    i = hr(n), n = hr(f);
  } else
    i = hr(i), n = hr(n);
  i > n && (n += ea);
  var v = Math.atan2(l, s);
  return v < 0 && (v += ea), v >= i && v <= n || v + ea >= i && v + ea <= n;
}
function ni(r, t, e, i, n, a) {
  if (a > t && a > i || a < t && a < i || i === t)
    return 0;
  var o = (a - t) / (i - t), s = i < t ? 1 : -1;
  (o === 1 || o === 0) && (s = i < t ? 0.5 : -0.5);
  var l = o * (e - r) + r;
  return l === n ? 1 / 0 : l > n ? s : 0;
}
var Mr = Wr.CMD, ai = Math.PI * 2, WM = 1e-4;
function UM(r, t) {
  return Math.abs(r - t) < WM;
}
var Zt = [-1, -1, -1], Se = [-1, -1];
function YM() {
  var r = Se[0];
  Se[0] = Se[1], Se[1] = r;
}
function XM(r, t, e, i, n, a, o, s, l, u) {
  if (u > t && u > i && u > a && u > s || u < t && u < i && u < a && u < s)
    return 0;
  var h = Vs(t, i, a, s, u, Zt);
  if (h === 0)
    return 0;
  for (var f = 0, v = -1, c = void 0, d = void 0, p = 0; p < h; p++) {
    var g = Zt[p], m = g === 0 || g === 1 ? 0.5 : 1, y = Rt(r, e, n, o, g);
    y < l || (v < 0 && (v = u0(t, i, a, s, Se), Se[1] < Se[0] && v > 1 && YM(), c = Rt(t, i, a, s, Se[0]), v > 1 && (d = Rt(t, i, a, s, Se[1]))), v === 2 ? g < Se[0] ? f += c < t ? m : -m : g < Se[1] ? f += d < c ? m : -m : f += s < d ? m : -m : g < Se[0] ? f += c < t ? m : -m : f += s < c ? m : -m);
  }
  return f;
}
function ZM(r, t, e, i, n, a, o, s) {
  if (s > t && s > i && s > a || s < t && s < i && s < a)
    return 0;
  var l = hw(t, i, a, s, Zt);
  if (l === 0)
    return 0;
  var u = f0(t, i, a);
  if (u >= 0 && u <= 1) {
    for (var h = 0, f = Gt(t, i, a, u), v = 0; v < l; v++) {
      var c = Zt[v] === 0 || Zt[v] === 1 ? 0.5 : 1, d = Gt(r, e, n, Zt[v]);
      d < o || (Zt[v] < u ? h += f < t ? c : -c : h += a < f ? c : -c);
    }
    return h;
  } else {
    var c = Zt[0] === 0 || Zt[0] === 1 ? 0.5 : 1, d = Gt(r, e, n, Zt[0]);
    return d < o ? 0 : a < t ? c : -c;
  }
}
function qM(r, t, e, i, n, a, o, s) {
  if (s -= t, s > e || s < -e)
    return 0;
  var l = Math.sqrt(e * e - s * s);
  Zt[0] = -l, Zt[1] = l;
  var u = Math.abs(i - n);
  if (u < 1e-4)
    return 0;
  if (u >= ai - 1e-4) {
    i = 0, n = ai;
    var h = a ? 1 : -1;
    return o >= Zt[0] + r && o <= Zt[1] + r ? h : 0;
  }
  if (i > n) {
    var f = i;
    i = n, n = f;
  }
  i < 0 && (i += ai, n += ai);
  for (var v = 0, c = 0; c < 2; c++) {
    var d = Zt[c];
    if (d + r > o) {
      var p = Math.atan2(s, d), h = a ? 1 : -1;
      p < 0 && (p = ai + p), (p >= i && p <= n || p + ai >= i && p + ai <= n) && (p > Math.PI / 2 && p < Math.PI * 1.5 && (h = -h), v += h);
    }
  }
  return v;
}
function B0(r, t, e, i, n) {
  for (var a = r.data, o = r.len(), s = 0, l = 0, u = 0, h = 0, f = 0, v, c, d = 0; d < o; ) {
    var p = a[d++], g = d === 1;
    switch (p === Mr.M && d > 1 && (e || (s += ni(l, u, h, f, i, n))), g && (l = a[d], u = a[d + 1], h = l, f = u), p) {
      case Mr.M:
        h = a[d++], f = a[d++], l = h, u = f;
        break;
      case Mr.L:
        if (e) {
          if (Zi(l, u, a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += ni(l, u, a[d], a[d + 1], i, n) || 0;
        l = a[d++], u = a[d++];
        break;
      case Mr.C:
        if (e) {
          if ($M(l, u, a[d++], a[d++], a[d++], a[d++], a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += XM(l, u, a[d++], a[d++], a[d++], a[d++], a[d], a[d + 1], i, n) || 0;
        l = a[d++], u = a[d++];
        break;
      case Mr.Q:
        if (e) {
          if (HM(l, u, a[d++], a[d++], a[d], a[d + 1], t, i, n))
            return !0;
        } else
          s += ZM(l, u, a[d++], a[d++], a[d], a[d + 1], i, n) || 0;
        l = a[d++], u = a[d++];
        break;
      case Mr.A:
        var m = a[d++], y = a[d++], _ = a[d++], b = a[d++], x = a[d++], S = a[d++];
        d += 1;
        var w = !!(1 - a[d++]);
        v = Math.cos(x) * _ + m, c = Math.sin(x) * b + y, g ? (h = v, f = c) : s += ni(l, u, v, c, i, n);
        var T = (i - m) * b / _ + m;
        if (e) {
          if (GM(m, y, b, x, x + S, w, t, T, n))
            return !0;
        } else
          s += qM(m, y, b, x, x + S, w, T, n);
        l = Math.cos(x + S) * _ + m, u = Math.sin(x + S) * b + y;
        break;
      case Mr.R:
        h = l = a[d++], f = u = a[d++];
        var C = a[d++], D = a[d++];
        if (v = h + C, c = f + D, e) {
          if (Zi(h, f, v, f, t, i, n) || Zi(v, f, v, c, t, i, n) || Zi(v, c, h, c, t, i, n) || Zi(h, c, h, f, t, i, n))
            return !0;
        } else
          s += ni(v, f, v, c, i, n), s += ni(h, c, h, f, i, n);
        break;
      case Mr.Z:
        if (e) {
          if (Zi(l, u, h, f, t, i, n))
            return !0;
        } else
          s += ni(l, u, h, f, i, n);
        l = h, u = f;
        break;
    }
  }
  return !e && !UM(u, f) && (s += ni(l, u, h, f, i, n) || 0), s !== 0;
}
function KM(r, t, e) {
  return B0(r, 0, !1, t, e);
}
function QM(r, t, e, i) {
  return B0(r, t, !0, e, i);
}
var z0 = ht({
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
}, Di), jM = {
  style: ht({
    fill: !0,
    stroke: !0,
    strokePercent: !0,
    fillOpacity: !0,
    strokeOpacity: !0,
    lineDashOffset: !0,
    lineWidth: !0,
    miterLimit: !0
  }, Cl.style)
}, $u = Ka.concat([
  "invisible",
  "culling",
  "z",
  "z2",
  "zlevel",
  "parent"
]), vt = function(r) {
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
      for (var s = 0; s < $u.length; ++s)
        n[$u[s]] = this[$u[s]];
      n.__dirty |= he;
    } else this._decalEl && (this._decalEl = null);
  }, t.prototype.getDecalElement = function() {
    return this._decalEl;
  }, t.prototype._init = function(e) {
    var i = mt(e);
    this.shape = this.getDefaultShape();
    var n = this.getDefaultStyle();
    n && this.useStyle(n);
    for (var a = 0; a < i.length; a++) {
      var o = i[a], s = e[o];
      o === "style" ? this.style ? N(this.style, s) : this.useStyle(s) : o === "shape" ? N(this.shape, s) : r.prototype.attrKV.call(this, o, s);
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
      if (G(e)) {
        var i = Gs(e, 0);
        return i > 0.5 ? mf : i > 0.2 ? Ew : yf;
      } else if (e)
        return yf;
    }
    return mf;
  }, t.prototype.getInsideTextStroke = function(e) {
    var i = this.style.fill;
    if (G(i)) {
      var n = this.__zr, a = !!(n && n.isDarkMode()), o = Gs(e, 0) < gf;
      if (a === o)
        return i;
    }
  }, t.prototype.buildPath = function(e, i, n) {
  }, t.prototype.pathUpdated = function() {
    this.__dirty &= ~un;
  }, t.prototype.getUpdatedPathProxy = function(e) {
    return !this.path && this.createPathProxy(), this.path.beginPath(), this.buildPath(this.path, this.shape, e), this.path;
  }, t.prototype.createPathProxy = function() {
    this.path = new Wr(!1);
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
      (a || this.__dirty & un) && (o.beginPath(), this.buildPath(o, this.shape, !1), this.pathUpdated()), e = o.getBoundingRect();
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
        if (u > 1e-10 && (this.hasFill() || (l = Math.max(l, this.strokeContainThreshold)), QM(s, l / u, e, i)))
          return !0;
      }
      if (this.hasFill())
        return KM(s, e, i);
    }
    return !1;
  }, t.prototype.dirtyShape = function() {
    this.__dirty |= un, this._rect && (this._rect = null), this._decalEl && this._decalEl.dirtyShape(), this.markRedraw();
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
    return n || (n = this.shape = {}), typeof e == "string" ? n[e] = i : N(n, e), this.dirtyShape(), this;
  }, t.prototype.shapeChanged = function() {
    return !!(this.__dirty & un);
  }, t.prototype.createStyle = function(e) {
    return bl(z0, e);
  }, t.prototype._innerSaveToNormal = function(e) {
    r.prototype._innerSaveToNormal.call(this, e);
    var i = this._normalState;
    e.shape && !i.shape && (i.shape = N({}, this.shape));
  }, t.prototype._applyStateObj = function(e, i, n, a, o, s) {
    r.prototype._applyStateObj.call(this, e, i, n, a, o, s);
    var l = !(i && a), u;
    if (i && i.shape ? o ? a ? u = i.shape : (u = N({}, n.shape), N(u, i.shape)) : (u = N({}, a ? this.shape : n.shape), N(u, i.shape)) : l && (u = n.shape), u)
      if (o) {
        this.shape = N({}, this.shape);
        for (var h = {}, f = mt(u), v = 0; v < f.length; v++) {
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
    return jM;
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
        return q(e.style);
      }, o.prototype.getDefaultShape = function() {
        return q(e.shape);
      }, o;
    }(t);
    for (var n in e)
      typeof e[n] == "function" && (i.prototype[n] = e[n]);
    return i;
  }, t.initDefaultProps = function() {
    var e = t.prototype;
    e.type = "path", e.strokeContainThreshold = 5, e.segmentIgnoreThreshold = 0, e.subPixelOptimize = !1, e.autoBatch = !1, e.__dirty = he | wa | un;
  }(), t;
}(go), JM = ht({
  strokeFirst: !0,
  font: ki,
  x: 0,
  y: 0,
  textAlign: "left",
  textBaseline: "top",
  miterLimit: 2
}, z0), Zs = function(r) {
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
    return bl(JM, e);
  }, t.prototype.setBoundingRect = function(e) {
    this._rect = e;
  }, t.prototype.getBoundingRect = function() {
    var e = this.style;
    if (!this._rect) {
      var i = e.text;
      i != null ? i += "" : i = "";
      var n = kc(i, e.font, e.textAlign, e.textBaseline);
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
}(go);
Zs.prototype.type = "tspan";
var tT = ht({
  x: 0,
  y: 0
}, Di), eT = {
  style: ht({
    x: !0,
    y: !0,
    width: !0,
    height: !0,
    sx: !0,
    sy: !0,
    sWidth: !0,
    sHeight: !0
  }, Cl.style)
};
function rT(r) {
  return !!(r && typeof r != "string" && r.width && r.height);
}
var _r = function(r) {
  O(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.createStyle = function(e) {
    return bl(tT, e);
  }, t.prototype._getSize = function(e) {
    var i = this.style, n = i[e];
    if (n != null)
      return n;
    var a = rT(i.image) ? i.image : this.__image;
    if (!a)
      return 0;
    var o = e === "width" ? "height" : "width", s = i[o];
    return s == null ? a[e] : a[e] / a[o] * s;
  }, t.prototype.getWidth = function() {
    return this._getSize("width");
  }, t.prototype.getHeight = function() {
    return this._getSize("height");
  }, t.prototype.getAnimationStyleProps = function() {
    return eT;
  }, t.prototype.getBoundingRect = function() {
    var e = this.style;
    return this._rect || (this._rect = new ut(e.x || 0, e.y || 0, this.getWidth(), this.getHeight())), this._rect;
  }, t;
}(go);
_r.prototype.type = "image";
function iT(r, t) {
  var e = t.x, i = t.y, n = t.width, a = t.height, o = t.r, s, l, u, h;
  n < 0 && (e = e + n, n = -n), a < 0 && (i = i + a, a = -a), typeof o == "number" ? s = l = u = h = o : o instanceof Array ? o.length === 1 ? s = l = u = h = o[0] : o.length === 2 ? (s = u = o[0], l = h = o[1]) : o.length === 3 ? (s = o[0], l = h = o[1], u = o[2]) : (s = o[0], l = o[1], u = o[2], h = o[3]) : s = l = u = h = 0;
  var f;
  s + l > n && (f = s + l, s *= n / f, l *= n / f), u + h > n && (f = u + h, u *= n / f, h *= n / f), l + u > a && (f = l + u, l *= a / f, u *= a / f), s + h > a && (f = s + h, s *= a / f, h *= a / f), r.moveTo(e + s, i), r.lineTo(e + n - l, i), l !== 0 && r.arc(e + n - l, i + l, l, -Math.PI / 2, 0), r.lineTo(e + n, i + a - u), u !== 0 && r.arc(e + n - u, i + a - u, u, 0, Math.PI / 2), r.lineTo(e + h, i + a), h !== 0 && r.arc(e + h, i + a - h, h, Math.PI / 2, Math.PI), r.lineTo(e, i + s), s !== 0 && r.arc(e + s, i + s, s, Math.PI, Math.PI * 1.5);
}
var pn = Math.round;
function F0(r, t, e) {
  if (t) {
    var i = t.x1, n = t.x2, a = t.y1, o = t.y2;
    r.x1 = i, r.x2 = n, r.y1 = a, r.y2 = o;
    var s = e && e.lineWidth;
    return s && (pn(i * 2) === pn(n * 2) && (r.x1 = r.x2 = Si(i, s, !0)), pn(a * 2) === pn(o * 2) && (r.y1 = r.y2 = Si(a, s, !0))), r;
  }
}
function V0(r, t, e) {
  if (t) {
    var i = t.x, n = t.y, a = t.width, o = t.height;
    r.x = i, r.y = n, r.width = a, r.height = o;
    var s = e && e.lineWidth;
    return s && (r.x = Si(i, s, !0), r.y = Si(n, s, !0), r.width = Math.max(Si(i + a, s, !1) - r.x, a === 0 ? 0 : 1), r.height = Math.max(Si(n + o, s, !1) - r.y, o === 0 ? 0 : 1)), r;
  }
}
function Si(r, t, e) {
  if (!t)
    return r;
  var i = pn(r * 2);
  return (i + pn(t)) % 2 === 0 ? i / 2 : (i + (e ? 1 : -1)) / 2;
}
var nT = /* @__PURE__ */ function() {
  function r() {
    this.x = 0, this.y = 0, this.width = 0, this.height = 0;
  }
  return r;
}(), aT = {}, bt = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new nT();
  }, t.prototype.buildPath = function(e, i) {
    var n, a, o, s;
    if (this.subPixelOptimize) {
      var l = V0(aT, i, this.style);
      n = l.x, a = l.y, o = l.width, s = l.height, l.r = i.r, i = l;
    } else
      n = i.x, a = i.y, o = i.width, s = i.height;
    i.r ? iT(e, i) : e.rect(n, a, o, s);
  }, t.prototype.isZeroArea = function() {
    return !this.shape.width || !this.shape.height;
  }, t;
}(vt);
bt.prototype.type = "rect";
var Kd = {
  fill: "#000"
}, Qd = 2, oT = {
  style: ht({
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
  }, Cl.style)
}, It = function(r) {
  O(t, r);
  function t(e) {
    var i = r.call(this) || this;
    return i.type = "text", i._children = [], i._defaultStyle = Kd, i.attr(e), i;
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
    this._childCursor = 0, fT(this.style), this.style.rich ? this._updateRichTexts() : this._updatePlainTexts(), this._children.length = this._childCursor, this.styleUpdated();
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
      for (var e = new ut(0, 0, 0, 0), i = this._children, n = [], a = null, o = 0; o < i.length; o++) {
        var s = i[o], l = s.getBoundingRect(), u = s.getLocalTransform(n);
        u ? (e.copy(l), e.applyTransform(u), a = a || e.clone(), a.union(e)) : (a = a || l.clone(), a.union(l));
      }
      this._rect = a || e;
    }
    return this._rect;
  }, t.prototype.setDefaultTextStyle = function(e) {
    this._defaultStyle = e || Kd;
  }, t.prototype.setTextContent = function(e) {
  }, t.prototype._mergeStyle = function(e, i) {
    if (!i)
      return e;
    var n = i.rich, a = e.rich || n && {};
    return N(e, i), n && a ? (this._mergeRich(a, n), e.rich = a) : a && (e.rich = a), e;
  }, t.prototype._mergeRich = function(e, i) {
    for (var n = mt(i), a = 0; a < n.length; a++) {
      var o = n[a];
      e[o] = e[o] || {}, N(e[o], i[o]);
    }
  }, t.prototype.getAnimationStyleProps = function() {
    return oT;
  }, t.prototype._getOrCreateChild = function(e) {
    var i = this._children[this._childCursor];
    return (!i || !(i instanceof e)) && (i = new e()), this._children[this._childCursor++] = i, i.__zr = this.__zr, i.parent = this, i;
  }, t.prototype._updatePlainTexts = function() {
    var e = this.style, i = e.font || ki, n = e.padding, a = np(e), o = DM(a, e), s = Hu(e), l = !!e.backgroundColor, u = o.outerHeight, h = o.outerWidth, f = o.contentWidth, v = o.lines, c = o.lineHeight, d = this._defaultStyle;
    this.isTruncated = !!o.isTruncated;
    var p = e.x || 0, g = e.y || 0, m = e.align || d.align || "left", y = e.verticalAlign || d.verticalAlign || "top", _ = p, b = hn(g, o.contentHeight, y);
    if (s || n) {
      var x = Ta(p, h, m), S = hn(g, u, y);
      s && this._renderBackground(e, e, x, S, h, u);
    }
    b += c / 2, n && (_ = ip(p, m, n), y === "top" ? b += n[0] : y === "bottom" && (b -= n[2]));
    for (var w = 0, T = !1, C = rp("fill" in e ? e.fill : (T = !0, d.fill)), D = ep("stroke" in e ? e.stroke : !l && (!d.autoStroke || T) ? (w = Qd, d.stroke) : null), M = e.textShadowBlur > 0, I = e.width != null && (e.overflow === "truncate" || e.overflow === "break" || e.overflow === "breakAll"), P = o.calculatedLineHeight, R = 0; R < v.length; R++) {
      var L = this._getOrCreateChild(Zs), k = L.createStyle();
      L.useStyle(k), k.text = v[R], k.x = _, k.y = b, k.textAlign = m, k.textBaseline = "middle", k.opacity = e.opacity, k.strokeFirst = !0, M && (k.shadowBlur = e.textShadowBlur || 0, k.shadowColor = e.textShadowColor || "transparent", k.shadowOffsetX = e.textShadowOffsetX || 0, k.shadowOffsetY = e.textShadowOffsetY || 0), k.stroke = D, k.fill = C, D && (k.lineWidth = e.lineWidth || w, k.lineDash = e.lineDash, k.lineDashOffset = e.lineDashOffset || 0), k.font = i, Jd(k, e), b += c, I && L.setBoundingRect(new ut(Ta(k.x, f, k.textAlign), hn(k.y, P, k.textBaseline), f, P));
    }
  }, t.prototype._updateRichTexts = function() {
    var e = this.style, i = np(e), n = PM(i, e), a = n.width, o = n.outerWidth, s = n.outerHeight, l = e.padding, u = e.x || 0, h = e.y || 0, f = this._defaultStyle, v = e.align || f.align, c = e.verticalAlign || f.verticalAlign;
    this.isTruncated = !!n.isTruncated;
    var d = Ta(u, o, v), p = hn(h, s, c), g = d, m = p;
    l && (g += l[3], m += l[0]);
    var y = g + a;
    Hu(e) && this._renderBackground(e, e, d, p, o, s);
    for (var _ = !!e.backgroundColor, b = 0; b < n.lines.length; b++) {
      for (var x = n.lines[b], S = x.tokens, w = S.length, T = x.lineHeight, C = x.width, D = 0, M = g, I = y, P = w - 1, R = void 0; D < w && (R = S[D], !R.align || R.align === "left"); )
        this._placeToken(R, e, T, m, M, "left", _), C -= R.width, M += R.width, D++;
      for (; P >= 0 && (R = S[P], R.align === "right"); )
        this._placeToken(R, e, T, m, I, "right", _), C -= R.width, I -= R.width, P--;
      for (M += (a - (M - g) - (y - I) - C) / 2; D <= P; )
        R = S[D], this._placeToken(R, e, T, m, M + R.width / 2, "center", _), M += R.width, D++;
      m += T;
    }
  }, t.prototype._placeToken = function(e, i, n, a, o, s, l) {
    var u = i.rich[e.styleName] || {};
    u.text = e.text;
    var h = e.verticalAlign, f = a + n / 2;
    h === "top" ? f = a + e.height / 2 : h === "bottom" && (f = a + n - e.height / 2);
    var v = !e.isLineHolder && Hu(u);
    v && this._renderBackground(u, i, s === "right" ? o - e.width : s === "center" ? o - e.width / 2 : o, f - e.height / 2, e.width, e.height);
    var c = !!u.backgroundColor, d = e.textPadding;
    d && (o = ip(o, s, d), f -= e.height / 2 - d[0] - e.innerHeight / 2);
    var p = this._getOrCreateChild(Zs), g = p.createStyle();
    p.useStyle(g);
    var m = this._defaultStyle, y = !1, _ = 0, b = rp("fill" in u ? u.fill : "fill" in i ? i.fill : (y = !0, m.fill)), x = ep("stroke" in u ? u.stroke : "stroke" in i ? i.stroke : !c && !l && (!m.autoStroke || y) ? (_ = Qd, m.stroke) : null), S = u.textShadowBlur > 0 || i.textShadowBlur > 0;
    g.text = e.text, g.x = o, g.y = f, S && (g.shadowBlur = u.textShadowBlur || i.textShadowBlur || 0, g.shadowColor = u.textShadowColor || i.textShadowColor || "transparent", g.shadowOffsetX = u.textShadowOffsetX || i.textShadowOffsetX || 0, g.shadowOffsetY = u.textShadowOffsetY || i.textShadowOffsetY || 0), g.textAlign = s, g.textBaseline = "middle", g.font = e.font || ki, g.opacity = bs(u.opacity, i.opacity, 1), Jd(g, u), x && (g.lineWidth = bs(u.lineWidth, i.lineWidth, _), g.lineDash = j(u.lineDash, i.lineDash), g.lineDashOffset = i.lineDashOffset || 0, g.stroke = x), b && (g.fill = b);
    var w = e.contentWidth, T = e.contentHeight;
    p.setBoundingRect(new ut(Ta(g.x, w, g.textAlign), hn(g.y, T, g.textBaseline), w, T));
  }, t.prototype._renderBackground = function(e, i, n, a, o, s) {
    var l = e.backgroundColor, u = e.borderWidth, h = e.borderColor, f = l && l.image, v = l && !f, c = e.borderRadius, d = this, p, g;
    if (v || e.lineHeight || u && h) {
      p = this._getOrCreateChild(bt), p.useStyle(p.createStyle()), p.style.fill = null;
      var m = p.shape;
      m.x = n, m.y = a, m.width = o, m.height = s, m.r = c, p.dirtyShape();
    }
    if (v) {
      var y = p.style;
      y.fill = l || null, y.fillOpacity = j(e.fillOpacity, 1);
    } else if (f) {
      g = this._getOrCreateChild(_r), g.onload = function() {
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
    b.shadowBlur = e.shadowBlur || 0, b.shadowColor = e.shadowColor || "transparent", b.shadowOffsetX = e.shadowOffsetX || 0, b.shadowOffsetY = e.shadowOffsetY || 0, b.opacity = bs(e.opacity, i.opacity, 1);
  }, t.makeFont = function(e) {
    var i = "";
    return hT(e) && (i = [
      e.fontStyle,
      e.fontWeight,
      uT(e.fontSize),
      e.fontFamily || "sans-serif"
    ].join(" ")), i && je(i) || e.textFont || e.font;
  }, t;
}(go), sT = { left: !0, right: 1, center: 1 }, lT = { top: 1, bottom: 1, middle: 1 }, jd = ["fontStyle", "fontWeight", "fontSize", "fontFamily"];
function uT(r) {
  return typeof r == "string" && (r.indexOf("px") !== -1 || r.indexOf("rem") !== -1 || r.indexOf("em") !== -1) ? r : isNaN(+r) ? wc + "px" : r + "px";
}
function Jd(r, t) {
  for (var e = 0; e < jd.length; e++) {
    var i = jd[e], n = t[i];
    n != null && (r[i] = n);
  }
}
function hT(r) {
  return r.fontSize != null || r.fontFamily || r.fontWeight;
}
function fT(r) {
  return tp(r), A(r.rich, tp), r;
}
function tp(r) {
  if (r) {
    r.font = It.makeFont(r);
    var t = r.align;
    t === "middle" && (t = "center"), r.align = t == null || sT[t] ? t : "left";
    var e = r.verticalAlign;
    e === "center" && (e = "middle"), r.verticalAlign = e == null || lT[e] ? e : "top";
    var i = r.padding;
    i && (r.padding = Qy(r.padding));
  }
}
function ep(r, t) {
  return r == null || t <= 0 || r === "transparent" || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
}
function rp(r) {
  return r == null || r === "none" ? null : r.image || r.colorStops ? "#000" : r;
}
function ip(r, t, e) {
  return t === "right" ? r - e[1] : t === "center" ? r + e[3] / 2 - e[1] / 2 : r + e[3];
}
function np(r) {
  var t = r.text;
  return t != null && (t += ""), t;
}
function Hu(r) {
  return !!(r.backgroundColor || r.lineHeight || r.borderWidth && r.borderColor);
}
var at = _t(), cT = function(r, t, e, i) {
  if (i) {
    var n = at(i);
    n.dataIndex = e, n.dataType = t, n.seriesIndex = r, n.ssrType = "chart", i.type === "group" && i.traverse(function(a) {
      var o = at(a);
      o.seriesIndex = r, o.dataIndex = e, o.dataType = t, o.ssrType = "chart";
    });
  }
}, ap = 1, op = {}, $0 = _t(), Fc = _t(), Vc = 0, Al = 1, Dl = 2, ae = ["emphasis", "blur", "select"], qs = ["normal", "emphasis", "blur", "select"], vT = 10, dT = 9, Li = "highlight", As = "downplay", Oa = "select", Ds = "unselect", Na = "toggleSelect";
function qi(r) {
  return r != null && r !== "none";
}
function Ll(r, t, e) {
  r.onHoverStateChange && (r.hoverState || 0) !== e && r.onHoverStateChange(t), r.hoverState = e;
}
function H0(r) {
  Ll(r, "emphasis", Dl);
}
function G0(r) {
  r.hoverState === Dl && Ll(r, "normal", Vc);
}
function $c(r) {
  Ll(r, "blur", Al);
}
function W0(r) {
  r.hoverState === Al && Ll(r, "normal", Vc);
}
function pT(r) {
  r.selected = !0;
}
function gT(r) {
  r.selected = !1;
}
function sp(r, t, e) {
  t(r, e);
}
function br(r, t, e) {
  sp(r, t, e), r.isGroup && r.traverse(function(i) {
    sp(i, t, e);
  });
}
function lp(r, t) {
  switch (t) {
    case "emphasis":
      r.hoverState = Dl;
      break;
    case "normal":
      r.hoverState = Vc;
      break;
    case "blur":
      r.hoverState = Al;
      break;
    case "select":
      r.selected = !0;
  }
}
function mT(r, t, e, i) {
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
function yT(r, t, e, i) {
  var n = e && st(e, "select") >= 0, a = !1;
  if (r instanceof vt) {
    var o = $0(r), s = n && o.selectFill || o.normalFill, l = n && o.selectStroke || o.normalStroke;
    if (qi(s) || qi(l)) {
      i = i || {};
      var u = i.style || {};
      u.fill === "inherit" ? (a = !0, i = N({}, i), u = N({}, u), u.fill = s) : !qi(u.fill) && qi(s) ? (a = !0, i = N({}, i), u = N({}, u), u.fill = Cd(s)) : !qi(u.stroke) && qi(l) && (a || (i = N({}, i), u = N({}, u)), u.stroke = Cd(l)), i.style = u;
    }
  }
  if (i && i.z2 == null) {
    a || (i = N({}, i));
    var h = r.z2EmphasisLift;
    i.z2 = r.z2 + (h ?? vT);
  }
  return i;
}
function _T(r, t, e) {
  if (e && e.z2 == null) {
    e = N({}, e);
    var i = r.z2SelectLift;
    e.z2 = r.z2 + (i ?? dT);
  }
  return e;
}
function bT(r, t, e) {
  var i = st(r.currentStates, t) >= 0, n = r.style.opacity, a = i ? null : mT(r, ["opacity"], t, {
    opacity: 1
  });
  e = e || {};
  var o = e.style || {};
  return o.opacity == null && (e = N({}, e), o = N({
    // Already being applied 'emphasis'. DON'T mul opacity multiple times.
    opacity: i ? n : a.opacity * 0.1
  }, o), e.style = o), e;
}
function Gu(r, t) {
  var e = this.states[r];
  if (this.style) {
    if (r === "emphasis")
      return yT(this, r, t, e);
    if (r === "blur")
      return bT(this, r, e);
    if (r === "select")
      return _T(this, r, e);
  }
  return e;
}
function ST(r) {
  r.stateProxy = Gu;
  var t = r.getTextContent(), e = r.getTextGuideLine();
  t && (t.stateProxy = Gu), e && (e.stateProxy = Gu);
}
function up(r, t) {
  !Z0(r, t) && !r.__highByOuter && br(r, H0);
}
function hp(r, t) {
  !Z0(r, t) && !r.__highByOuter && br(r, G0);
}
function Ja(r, t) {
  r.__highByOuter |= 1 << (t || 0), br(r, H0);
}
function to(r, t) {
  !(r.__highByOuter &= ~(1 << (t || 0))) && br(r, G0);
}
function U0(r) {
  br(r, $c);
}
function Hc(r) {
  br(r, W0);
}
function Y0(r) {
  br(r, pT);
}
function X0(r) {
  br(r, gT);
}
function Z0(r, t) {
  return r.__highDownSilentOnTouch && t.zrByTouch;
}
function q0(r) {
  var t = r.getModel(), e = [], i = [];
  t.eachComponent(function(n, a) {
    var o = Fc(a), s = n === "series", l = s ? r.getViewOfSeriesModel(a) : r.getViewOfComponentModel(a);
    !s && i.push(l), o.isBlured && (l.group.traverse(function(u) {
      W0(u);
    }), s && e.push(a)), o.isBlured = !1;
  }), A(i, function(n) {
    n && n.toggleBlurSeries && n.toggleBlurSeries(e, !1, t);
  });
}
function wf(r, t, e, i) {
  var n = i.getModel();
  e = e || "coordinateSystem";
  function a(u, h) {
    for (var f = 0; f < h.length; f++) {
      var v = u.getItemGraphicEl(h[f]);
      v && Hc(v);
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
          g.__highByOuter && h && t === "self" || $c(g);
        }), ie(t))
          a(u.getData(), t);
        else if (Y(t))
          for (var d = mt(t), p = 0; p < d.length; p++)
            a(u.getData(d[p]), t[d[p]]);
        l.push(u), Fc(u).isBlured = !0;
      }
    }), n.eachComponent(function(u, h) {
      if (u !== "series") {
        var f = i.getViewOfComponentModel(h);
        f && f.toggleBlurSeries && f.toggleBlurSeries(l, !0, n);
      }
    });
  }
}
function Mf(r, t, e) {
  if (!(r == null || t == null)) {
    var i = e.getModel().getComponent(r, t);
    if (i) {
      Fc(i).isBlured = !0;
      var n = e.getViewOfComponentModel(i);
      !n || !n.focusBlurEnabled || n.group.traverse(function(a) {
        $c(a);
      });
    }
  }
}
function xT(r, t, e) {
  var i = r.seriesIndex, n = r.getData(t.dataType);
  if (n) {
    var a = Ni(n, t);
    a = (B(a) ? a[0] : a) || 0;
    var o = n.getItemGraphicEl(a);
    if (!o)
      for (var s = n.count(), l = 0; !o && l < s; )
        o = n.getItemGraphicEl(l++);
    if (o) {
      var u = at(o);
      wf(i, u.focus, u.blurScope, e);
    } else {
      var h = r.get(["emphasis", "focus"]), f = r.get(["emphasis", "blurScope"]);
      h != null && wf(i, h, f, e);
    }
  }
}
function Gc(r, t, e, i) {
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
    if (at(s[u]).focus === "self") {
      l = !0;
      break;
    }
  return {
    focusSelf: l,
    dispatchers: s
  };
}
function wT(r, t, e) {
  var i = at(r), n = Gc(i.componentMainType, i.componentIndex, i.componentHighDownName, e), a = n.dispatchers, o = n.focusSelf;
  a ? (o && Mf(i.componentMainType, i.componentIndex, e), A(a, function(s) {
    return up(s, t);
  })) : (wf(i.seriesIndex, i.focus, i.blurScope, e), i.focus === "self" && Mf(i.componentMainType, i.componentIndex, e), up(r, t));
}
function MT(r, t, e) {
  q0(e);
  var i = at(r), n = Gc(i.componentMainType, i.componentIndex, i.componentHighDownName, e).dispatchers;
  n ? A(n, function(a) {
    return hp(a, t);
  }) : hp(r, t);
}
function TT(r, t, e) {
  if (Af(t)) {
    var i = t.dataType, n = r.getData(i), a = Ni(n, t);
    B(a) || (a = [a]), r[t.type === Na ? "toggleSelect" : t.type === Oa ? "select" : "unselect"](a, i);
  }
}
function fp(r) {
  var t = r.getAllData();
  A(t, function(e) {
    var i = e.data, n = e.type;
    i.eachItemGraphicEl(function(a, o) {
      r.isSelected(o, n) ? Y0(a) : X0(a);
    });
  });
}
function CT(r) {
  var t = [];
  return r.eachSeries(function(e) {
    var i = e.getAllData();
    A(i, function(n) {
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
function Ks(r, t, e) {
  Wc(r, !0), br(r, ST), DT(r, t, e);
}
function AT(r) {
  Wc(r, !1);
}
function eo(r, t, e, i) {
  i ? AT(r) : Ks(r, t, e);
}
function DT(r, t, e) {
  var i = at(r);
  t != null ? (i.focus = t, i.blurScope = e) : i.focus && (i.focus = null);
}
var cp = ["emphasis", "blur", "select"], LT = {
  itemStyle: "getItemStyle",
  lineStyle: "getLineStyle",
  areaStyle: "getAreaStyle"
};
function Tf(r, t, e, i) {
  e = e || "itemStyle";
  for (var n = 0; n < cp.length; n++) {
    var a = cp[n], o = t.getModel([a, e]), s = r.ensureState(a);
    s.style = o[LT[e]]();
  }
}
function Wc(r, t) {
  var e = t === !1, i = r;
  r.highDownSilentOnTouch && (i.__highDownSilentOnTouch = r.highDownSilentOnTouch), (!e || i.__highDownDispatcher) && (i.__highByOuter = i.__highByOuter || 0, i.__highDownDispatcher = !e);
}
function Cf(r) {
  return !!(r && r.__highDownDispatcher);
}
function IT(r) {
  var t = op[r];
  return t == null && ap <= 32 && (t = op[r] = ap++), t;
}
function Af(r) {
  var t = r.type;
  return t === Oa || t === Ds || t === Na;
}
function vp(r) {
  var t = r.type;
  return t === Li || t === As;
}
function PT(r) {
  var t = $0(r);
  t.normalFill = r.style.fill, t.normalStroke = r.style.stroke;
  var e = r.states.select || {};
  t.selectFill = e.style && e.style.fill || null, t.selectStroke = e.style && e.style.stroke || null;
}
var Ki = Wr.CMD, RT = [[], [], []], dp = Math.sqrt, kT = Math.atan2;
function ET(r, t) {
  if (t) {
    var e = r.data, i = r.len(), n, a, o, s, l, u, h = Ki.M, f = Ki.C, v = Ki.L, c = Ki.R, d = Ki.A, p = Ki.Q;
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
          var g = t[4], m = t[5], y = dp(t[0] * t[0] + t[1] * t[1]), _ = dp(t[2] * t[2] + t[3] * t[3]), b = kT(-t[1] / _, t[0] / y);
          e[o] *= y, e[o++] += g, e[o] *= _, e[o++] += m, e[o++] *= y, e[o++] *= _, e[o++] += b, e[o++] += b, o += 2, s = o;
          break;
        case c:
          u[0] = e[o++], u[1] = e[o++], Ce(u, u, t), e[s++] = u[0], e[s++] = u[1], u[0] += e[o++], u[1] += e[o++], Ce(u, u, t), e[s++] = u[0], e[s++] = u[1];
      }
      for (l = 0; l < a; l++) {
        var x = RT[l];
        x[0] = e[o++], x[1] = e[o++], Ce(x, x, t), e[s++] = x[0], e[s++] = x[1];
      }
    }
    r.increaseVersion();
  }
}
var Wu = Math.sqrt, Fo = Math.sin, Vo = Math.cos, ra = Math.PI;
function pp(r) {
  return Math.sqrt(r[0] * r[0] + r[1] * r[1]);
}
function Df(r, t) {
  return (r[0] * t[0] + r[1] * t[1]) / (pp(r) * pp(t));
}
function gp(r, t) {
  return (r[0] * t[1] < r[1] * t[0] ? -1 : 1) * Math.acos(Df(r, t));
}
function mp(r, t, e, i, n, a, o, s, l, u, h) {
  var f = l * (ra / 180), v = Vo(f) * (r - e) / 2 + Fo(f) * (t - i) / 2, c = -1 * Fo(f) * (r - e) / 2 + Vo(f) * (t - i) / 2, d = v * v / (o * o) + c * c / (s * s);
  d > 1 && (o *= Wu(d), s *= Wu(d));
  var p = (n === a ? -1 : 1) * Wu((o * o * (s * s) - o * o * (c * c) - s * s * (v * v)) / (o * o * (c * c) + s * s * (v * v))) || 0, g = p * o * c / s, m = p * -s * v / o, y = (r + e) / 2 + Vo(f) * g - Fo(f) * m, _ = (t + i) / 2 + Fo(f) * g + Vo(f) * m, b = gp([1, 0], [(v - g) / o, (c - m) / s]), x = [(v - g) / o, (c - m) / s], S = [(-1 * v - g) / o, (-1 * c - m) / s], w = gp(x, S);
  if (Df(x, S) <= -1 && (w = ra), Df(x, S) >= 1 && (w = 0), w < 0) {
    var T = Math.round(w / ra * 1e6) / 1e6;
    w = ra * 2 + T % 2 * ra;
  }
  h.addData(u, y, _, o, s, b, w, f, a);
}
var OT = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/ig, NT = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
function BT(r) {
  var t = new Wr();
  if (!r)
    return t;
  var e = 0, i = 0, n = e, a = i, o, s = Wr.CMD, l = r.match(OT);
  if (!l)
    return t;
  for (var u = 0; u < l.length; u++) {
    for (var h = l[u], f = h.charAt(0), v = void 0, c = h.match(NT) || [], d = c.length, p = 0; p < d; p++)
      c[p] = parseFloat(c[p]);
    for (var g = 0; g < d; ) {
      var m = void 0, y = void 0, _ = void 0, b = void 0, x = void 0, S = void 0, w = void 0, T = e, C = i, D = void 0, M = void 0;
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
          m = e, y = i, D = t.len(), M = t.data, o === s.C && (m += e - M[D - 4], y += i - M[D - 3]), v = s.C, T = c[g++], C = c[g++], e = c[g++], i = c[g++], t.addData(v, m, y, T, C, e, i);
          break;
        case "s":
          m = e, y = i, D = t.len(), M = t.data, o === s.C && (m += e - M[D - 4], y += i - M[D - 3]), v = s.C, T = e + c[g++], C = i + c[g++], e += c[g++], i += c[g++], t.addData(v, m, y, T, C, e, i);
          break;
        case "Q":
          T = c[g++], C = c[g++], e = c[g++], i = c[g++], v = s.Q, t.addData(v, T, C, e, i);
          break;
        case "q":
          T = c[g++] + e, C = c[g++] + i, e += c[g++], i += c[g++], v = s.Q, t.addData(v, T, C, e, i);
          break;
        case "T":
          m = e, y = i, D = t.len(), M = t.data, o === s.Q && (m += e - M[D - 4], y += i - M[D - 3]), e = c[g++], i = c[g++], v = s.Q, t.addData(v, m, y, e, i);
          break;
        case "t":
          m = e, y = i, D = t.len(), M = t.data, o === s.Q && (m += e - M[D - 4], y += i - M[D - 3]), e += c[g++], i += c[g++], v = s.Q, t.addData(v, m, y, e, i);
          break;
        case "A":
          _ = c[g++], b = c[g++], x = c[g++], S = c[g++], w = c[g++], T = e, C = i, e = c[g++], i = c[g++], v = s.A, mp(T, C, e, i, S, w, _, b, x, v, t);
          break;
        case "a":
          _ = c[g++], b = c[g++], x = c[g++], S = c[g++], w = c[g++], T = e, C = i, e += c[g++], i += c[g++], v = s.A, mp(T, C, e, i, S, w, _, b, x, v, t);
          break;
      }
    }
    (f === "z" || f === "Z") && (v = s.Z, t.addData(v), e = n, i = a), o = v;
  }
  return t.toStatic(), t;
}
var K0 = function(r) {
  O(t, r);
  function t() {
    return r !== null && r.apply(this, arguments) || this;
  }
  return t.prototype.applyTransform = function(e) {
  }, t;
}(vt);
function Q0(r) {
  return r.setData != null;
}
function j0(r, t) {
  var e = BT(r), i = N({}, t);
  return i.buildPath = function(n) {
    if (Q0(n)) {
      n.setData(e.data);
      var a = n.getContext();
      a && n.rebuildPath(a, 1);
    } else {
      var a = n;
      e.rebuildPath(a, 1);
    }
  }, i.applyTransform = function(n) {
    ET(e, n), this.dirtyShape();
  }, i;
}
function zT(r, t) {
  return new K0(j0(r, t));
}
function FT(r, t) {
  var e = j0(r, t), i = function(n) {
    O(a, n);
    function a(o) {
      var s = n.call(this, o) || this;
      return s.applyTransform = e.applyTransform, s.buildPath = e.buildPath, s;
    }
    return a;
  }(K0);
  return i;
}
function VT(r, t) {
  for (var e = [], i = r.length, n = 0; n < i; n++) {
    var a = r[n];
    e.push(a.getUpdatedPathProxy(!0));
  }
  var o = new vt(t);
  return o.createPathProxy(), o.buildPath = function(s) {
    if (Q0(s)) {
      s.appendPath(e);
      var l = s.getContext();
      l && s.rebuildPath(l, 1);
    }
  }, o;
}
var $T = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0;
  }
  return r;
}(), Il = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new $T();
  }, t.prototype.buildPath = function(e, i) {
    e.moveTo(i.cx + i.r, i.cy), e.arc(i.cx, i.cy, i.r, 0, Math.PI * 2);
  }, t;
}(vt);
Il.prototype.type = "circle";
var HT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.rx = 0, this.ry = 0;
  }
  return r;
}(), Uc = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new HT();
  }, t.prototype.buildPath = function(e, i) {
    var n = 0.5522848, a = i.cx, o = i.cy, s = i.rx, l = i.ry, u = s * n, h = l * n;
    e.moveTo(a - s, o), e.bezierCurveTo(a - s, o - h, a - u, o - l, a, o - l), e.bezierCurveTo(a + u, o - l, a + s, o - h, a + s, o), e.bezierCurveTo(a + s, o + h, a + u, o + l, a, o + l), e.bezierCurveTo(a - u, o + l, a - s, o + h, a - s, o), e.closePath();
  }, t;
}(vt);
Uc.prototype.type = "ellipse";
var J0 = Math.PI, Uu = J0 * 2, oi = Math.sin, Qi = Math.cos, GT = Math.acos, Vt = Math.atan2, yp = Math.abs, Ba = Math.sqrt, Ca = Math.max, qe = Math.min, Ee = 1e-4;
function WT(r, t, e, i, n, a, o, s) {
  var l = e - r, u = i - t, h = o - n, f = s - a, v = f * l - h * u;
  if (!(v * v < Ee))
    return v = (h * (t - a) - f * (r - n)) / v, [r + v * l, t + v * u];
}
function $o(r, t, e, i, n, a, o) {
  var s = r - e, l = t - i, u = (o ? a : -a) / Ba(s * s + l * l), h = u * l, f = -u * s, v = r + h, c = t + f, d = e + h, p = i + f, g = (v + d) / 2, m = (c + p) / 2, y = d - v, _ = p - c, b = y * y + _ * _, x = n - a, S = v * p - d * c, w = (_ < 0 ? -1 : 1) * Ba(Ca(0, x * x * b - S * S)), T = (S * _ - y * w) / b, C = (-S * y - _ * w) / b, D = (S * _ + y * w) / b, M = (-S * y + _ * w) / b, I = T - g, P = C - m, R = D - g, L = M - m;
  return I * I + P * P > R * R + L * L && (T = D, C = M), {
    cx: T,
    cy: C,
    x0: -h,
    y0: -f,
    x1: T * (n / x - 1),
    y1: C * (n / x - 1)
  };
}
function UT(r) {
  var t;
  if (B(r)) {
    var e = r.length;
    if (!e)
      return r;
    e === 1 ? t = [r[0], r[0], 0, 0] : e === 2 ? t = [r[0], r[0], r[1], r[1]] : e === 3 ? t = r.concat(r[2]) : t = r;
  } else
    t = [r, r, r, r];
  return t;
}
function YT(r, t) {
  var e, i = Ca(t.r, 0), n = Ca(t.r0 || 0, 0), a = i > 0, o = n > 0;
  if (!(!a && !o)) {
    if (a || (i = n, n = 0), n > i) {
      var s = i;
      i = n, n = s;
    }
    var l = t.startAngle, u = t.endAngle;
    if (!(isNaN(l) || isNaN(u))) {
      var h = t.cx, f = t.cy, v = !!t.clockwise, c = yp(u - l), d = c > Uu && c % Uu;
      if (d > Ee && (c = d), !(i > Ee))
        r.moveTo(h, f);
      else if (c > Uu - Ee)
        r.moveTo(h + i * Qi(l), f + i * oi(l)), r.arc(h, f, i, l, u, !v), n > Ee && (r.moveTo(h + n * Qi(u), f + n * oi(u)), r.arc(h, f, n, u, l, v));
      else {
        var p = void 0, g = void 0, m = void 0, y = void 0, _ = void 0, b = void 0, x = void 0, S = void 0, w = void 0, T = void 0, C = void 0, D = void 0, M = void 0, I = void 0, P = void 0, R = void 0, L = i * Qi(l), k = i * oi(l), z = n * Qi(u), E = n * oi(u), F = c > Ee;
        if (F) {
          var H = t.cornerRadius;
          H && (e = UT(H), p = e[0], g = e[1], m = e[2], y = e[3]);
          var $ = yp(i - n) / 2;
          if (_ = qe($, m), b = qe($, y), x = qe($, p), S = qe($, g), C = w = Ca(_, b), D = T = Ca(x, S), (w > Ee || T > Ee) && (M = i * Qi(u), I = i * oi(u), P = n * Qi(l), R = n * oi(l), c < J0)) {
            var V = WT(L, k, P, R, M, I, z, E);
            if (V) {
              var lt = L - V[0], ft = k - V[1], gt = M - V[0], Ft = I - V[1], de = 1 / oi(GT((lt * gt + ft * Ft) / (Ba(lt * lt + ft * ft) * Ba(gt * gt + Ft * Ft))) / 2), se = Ba(V[0] * V[0] + V[1] * V[1]);
              C = qe(w, (i - se) / (de + 1)), D = qe(T, (n - se) / (de - 1));
            }
          }
        }
        if (!F)
          r.moveTo(h + L, f + k);
        else if (C > Ee) {
          var Ot = qe(m, C), nt = qe(y, C), Z = $o(P, R, L, k, i, Ot, v), et = $o(M, I, z, E, i, nt, v);
          r.moveTo(h + Z.cx + Z.x0, f + Z.cy + Z.y0), C < w && Ot === nt ? r.arc(h + Z.cx, f + Z.cy, C, Vt(Z.y0, Z.x0), Vt(et.y0, et.x0), !v) : (Ot > 0 && r.arc(h + Z.cx, f + Z.cy, Ot, Vt(Z.y0, Z.x0), Vt(Z.y1, Z.x1), !v), r.arc(h, f, i, Vt(Z.cy + Z.y1, Z.cx + Z.x1), Vt(et.cy + et.y1, et.cx + et.x1), !v), nt > 0 && r.arc(h + et.cx, f + et.cy, nt, Vt(et.y1, et.x1), Vt(et.y0, et.x0), !v));
        } else
          r.moveTo(h + L, f + k), r.arc(h, f, i, l, u, !v);
        if (!(n > Ee) || !F)
          r.lineTo(h + z, f + E);
        else if (D > Ee) {
          var Ot = qe(p, D), nt = qe(g, D), Z = $o(z, E, M, I, n, -nt, v), et = $o(L, k, P, R, n, -Ot, v);
          r.lineTo(h + Z.cx + Z.x0, f + Z.cy + Z.y0), D < T && Ot === nt ? r.arc(h + Z.cx, f + Z.cy, D, Vt(Z.y0, Z.x0), Vt(et.y0, et.x0), !v) : (nt > 0 && r.arc(h + Z.cx, f + Z.cy, nt, Vt(Z.y0, Z.x0), Vt(Z.y1, Z.x1), !v), r.arc(h, f, n, Vt(Z.cy + Z.y1, Z.cx + Z.x1), Vt(et.cy + et.y1, et.cx + et.x1), v), Ot > 0 && r.arc(h + et.cx, f + et.cy, Ot, Vt(et.y1, et.x1), Vt(et.y0, et.x0), !v));
        } else
          r.lineTo(h + z, f + E), r.arc(h, f, n, u, l, v);
      }
      r.closePath();
    }
  }
}
var XT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0, this.cornerRadius = 0;
  }
  return r;
}(), Bn = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new XT();
  }, t.prototype.buildPath = function(e, i) {
    YT(e, i);
  }, t.prototype.isZeroArea = function() {
    return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
  }, t;
}(vt);
Bn.prototype.type = "sector";
var ZT = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0, this.r0 = 0;
  }
  return r;
}(), Yc = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new ZT();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.cx, a = i.cy, o = Math.PI * 2;
    e.moveTo(n + i.r, a), e.arc(n, a, i.r, 0, o, !1), e.moveTo(n + i.r0, a), e.arc(n, a, i.r0, 0, o, !0);
  }, t;
}(vt);
Yc.prototype.type = "ring";
function qT(r, t, e, i) {
  var n = [], a = [], o = [], s = [], l, u, h, f;
  if (i) {
    h = [1 / 0, 1 / 0], f = [-1 / 0, -1 / 0];
    for (var v = 0, c = r.length; v < c; v++)
      cn(h, h, r[v]), vn(f, f, r[v]);
    cn(h, h, i[0]), vn(f, f, i[1]);
  }
  for (var v = 0, c = r.length; v < c; v++) {
    var d = r[v];
    if (e)
      l = r[v ? v - 1 : c - 1], u = r[(v + 1) % c];
    else if (v === 0 || v === c - 1) {
      n.push(Ex(r[v]));
      continue;
    } else
      l = r[v - 1], u = r[v + 1];
    e0(a, u, l), ou(a, a, t);
    var p = rf(d, l), g = rf(d, u), m = p + g;
    m !== 0 && (p /= m, g /= m), ou(o, a, -p), ou(s, a, g);
    var y = ud([], d, o), _ = ud([], d, s);
    i && (vn(y, y, h), cn(y, y, f), vn(_, _, h), cn(_, _, f)), n.push(y), n.push(_);
  }
  return e && n.push(n.shift()), n;
}
function t_(r, t, e) {
  var i = t.smooth, n = t.points;
  if (n && n.length >= 2) {
    if (i) {
      var a = qT(n, i, e, t.smoothConstraint);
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
var KT = /* @__PURE__ */ function() {
  function r() {
    this.points = null, this.smooth = 0, this.smoothConstraint = null;
  }
  return r;
}(), mo = function(r) {
  O(t, r);
  function t(e) {
    return r.call(this, e) || this;
  }
  return t.prototype.getDefaultShape = function() {
    return new KT();
  }, t.prototype.buildPath = function(e, i) {
    t_(e, i, !0);
  }, t;
}(vt);
mo.prototype.type = "polygon";
var QT = /* @__PURE__ */ function() {
  function r() {
    this.points = null, this.percent = 1, this.smooth = 0, this.smoothConstraint = null;
  }
  return r;
}(), yo = function(r) {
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
    return new QT();
  }, t.prototype.buildPath = function(e, i) {
    t_(e, i, !1);
  }, t;
}(vt);
yo.prototype.type = "polyline";
var jT = {}, JT = /* @__PURE__ */ function() {
  function r() {
    this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.percent = 1;
  }
  return r;
}(), yr = function(r) {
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
    return new JT();
  }, t.prototype.buildPath = function(e, i) {
    var n, a, o, s;
    if (this.subPixelOptimize) {
      var l = F0(jT, i, this.style);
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
}(vt);
yr.prototype.type = "line";
var Kt = [], tC = /* @__PURE__ */ function() {
  function r() {
    this.x1 = 0, this.y1 = 0, this.x2 = 0, this.y2 = 0, this.cpx1 = 0, this.cpy1 = 0, this.percent = 1;
  }
  return r;
}();
function _p(r, t, e) {
  var i = r.cpx2, n = r.cpy2;
  return i != null || n != null ? [
    (e ? Sd : Rt)(r.x1, r.cpx1, r.cpx2, r.x2, t),
    (e ? Sd : Rt)(r.y1, r.cpy1, r.cpy2, r.y2, t)
  ] : [
    (e ? xd : Gt)(r.x1, r.cpx1, r.x2, t),
    (e ? xd : Gt)(r.y1, r.cpy1, r.y2, t)
  ];
}
var Pl = function(r) {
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
    return new tC();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.x1, a = i.y1, o = i.x2, s = i.y2, l = i.cpx1, u = i.cpy1, h = i.cpx2, f = i.cpy2, v = i.percent;
    v !== 0 && (e.moveTo(n, a), h == null || f == null ? (v < 1 && (Hs(n, l, o, v, Kt), l = Kt[1], o = Kt[2], Hs(a, u, s, v, Kt), u = Kt[1], s = Kt[2]), e.quadraticCurveTo(l, u, o, s)) : (v < 1 && ($s(n, l, h, o, v, Kt), l = Kt[1], h = Kt[2], o = Kt[3], $s(a, u, f, s, v, Kt), u = Kt[1], f = Kt[2], s = Kt[3]), e.bezierCurveTo(l, u, h, f, o, s)));
  }, t.prototype.pointAt = function(e) {
    return _p(this.shape, e, !1);
  }, t.prototype.tangentAt = function(e) {
    var i = _p(this.shape, e, !0);
    return Dc(i, i);
  }, t;
}(vt);
Pl.prototype.type = "bezier-curve";
var eC = /* @__PURE__ */ function() {
  function r() {
    this.cx = 0, this.cy = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
  }
  return r;
}(), Rl = function(r) {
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
    return new eC();
  }, t.prototype.buildPath = function(e, i) {
    var n = i.cx, a = i.cy, o = Math.max(i.r, 0), s = i.startAngle, l = i.endAngle, u = i.clockwise, h = Math.cos(s), f = Math.sin(s);
    e.moveTo(h * o + n, f * o + a), e.arc(n, a, o, s, l, !u);
  }, t;
}(vt);
Rl.prototype.type = "arc";
var rC = function(r) {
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
    return this._updatePathDirty.call(this), vt.prototype.getBoundingRect.call(this);
  }, t;
}(vt), e_ = function() {
  function r(t) {
    this.colorStops = t || [];
  }
  return r.prototype.addColorStop = function(t, e) {
    this.colorStops.push({
      offset: t,
      color: e
    });
  }, r;
}(), Xc = function(r) {
  O(t, r);
  function t(e, i, n, a, o, s) {
    var l = r.call(this, o) || this;
    return l.x = e ?? 0, l.y = i ?? 0, l.x2 = n ?? 1, l.y2 = a ?? 0, l.type = "linear", l.global = s || !1, l;
  }
  return t;
}(e_), iC = function(r) {
  O(t, r);
  function t(e, i, n, a, o) {
    var s = r.call(this, a) || this;
    return s.x = e ?? 0.5, s.y = i ?? 0.5, s.r = n ?? 0.5, s.type = "radial", s.global = o || !1, s;
  }
  return t;
}(e_), si = [0, 0], li = [0, 0], Ho = new it(), Go = new it(), Qs = function() {
  function r(t, e) {
    this._corners = [], this._axes = [], this._origin = [0, 0];
    for (var i = 0; i < 4; i++)
      this._corners[i] = new it();
    for (var i = 0; i < 2; i++)
      this._axes[i] = new it();
    t && this.fromBoundingRect(t, e);
  }
  return r.prototype.fromBoundingRect = function(t, e) {
    var i = this._corners, n = this._axes, a = t.x, o = t.y, s = a + t.width, l = o + t.height;
    if (i[0].set(a, o), i[1].set(s, o), i[2].set(s, l), i[3].set(a, l), e)
      for (var u = 0; u < 4; u++)
        i[u].transform(e);
    it.sub(n[0], i[1], i[0]), it.sub(n[1], i[3], i[0]), n[0].normalize(), n[1].normalize();
    for (var u = 0; u < 2; u++)
      this._origin[u] = n[u].dot(i[0]);
  }, r.prototype.intersect = function(t, e) {
    var i = !0, n = !e;
    return Ho.set(1 / 0, 1 / 0), Go.set(0, 0), !this._intersectCheckOneSide(this, t, Ho, Go, n, 1) && (i = !1, n) || !this._intersectCheckOneSide(t, this, Ho, Go, n, -1) && (i = !1, n) || n || it.copy(e, i ? Ho : Go), i;
  }, r.prototype._intersectCheckOneSide = function(t, e, i, n, a, o) {
    for (var s = !0, l = 0; l < 2; l++) {
      var u = this._axes[l];
      if (this._getProjMinMaxOnAxis(l, t._corners, si), this._getProjMinMaxOnAxis(l, e._corners, li), si[1] < li[0] || si[0] > li[1]) {
        if (s = !1, a)
          return s;
        var h = Math.abs(li[0] - si[1]), f = Math.abs(si[0] - li[1]);
        Math.min(h, f) > n.len() && (h < f ? it.scale(n, u, -h * o) : it.scale(n, u, f * o));
      } else if (i) {
        var h = Math.abs(li[0] - si[1]), f = Math.abs(si[0] - li[1]);
        Math.min(h, f) < i.len() && (h < f ? it.scale(i, u, h * o) : it.scale(i, u, -f * o));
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
}(), nC = [], aC = function(r) {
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
      for (var e = new ut(1 / 0, 1 / 0, -1 / 0, -1 / 0), i = 0; i < this._displayables.length; i++) {
        var n = this._displayables[i], a = n.getBoundingRect().clone();
        n.needLocalTransform() && a.applyTransform(n.getLocalTransform(nC)), e.union(a);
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
}(go), oC = _t();
function sC(r, t, e, i, n) {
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
function Zc(r, t, e, i, n, a, o) {
  var s = !1, l;
  X(n) ? (o = a, a = n, n = null) : Y(n) && (a = n.cb, o = n.during, s = n.isFrom, l = n.removeOpt, n = n.dataIndex);
  var u = r === "leave";
  u || t.stopAnimation("leave");
  var h = sC(r, i, n, u ? l || {} : null, i && i.getAnimationDelayParams ? i.getAnimationDelayParams(t, n) : null);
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
function zt(r, t, e, i, n, a) {
  Zc("update", r, t, e, i, n, a);
}
function ce(r, t, e, i, n, a) {
  Zc("enter", r, t, e, i, n, a);
}
function wn(r) {
  if (!r.__zr)
    return !0;
  for (var t = 0; t < r.animators.length; t++) {
    var e = r.animators[t];
    if (e.scope === "leave")
      return !0;
  }
  return !1;
}
function js(r, t, e, i, n, a) {
  wn(r) || Zc("leave", r, t, e, i, n, a);
}
function bp(r, t, e, i) {
  r.removeTextContent(), r.removeTextGuideLine(), js(r, {
    style: {
      opacity: 0
    }
  }, t, e, i);
}
function Lf(r, t, e) {
  function i() {
    r.parent && r.parent.remove(r);
  }
  r.isGroup ? r.traverse(function(n) {
    n.isGroup || bp(n, t, e, i);
  }) : bp(r, t, e, i);
}
function r_(r) {
  oC(r).oldStyle = r.style;
}
var Js = Math.max, tl = Math.min, If = {};
function lC(r) {
  return vt.extend(r);
}
var uC = FT;
function hC(r, t) {
  return uC(r, t);
}
function We(r, t) {
  If[r] = t;
}
function fC(r) {
  if (If.hasOwnProperty(r))
    return If[r];
}
function qc(r, t, e, i) {
  var n = zT(r, t);
  return e && (i === "center" && (e = n_(e, n.getBoundingRect())), a_(n, e)), n;
}
function i_(r, t, e) {
  var i = new _r({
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
        i.setStyle(n_(t, a));
      }
    }
  });
  return i;
}
function n_(r, t) {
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
var cC = VT;
function a_(r, t) {
  if (r.applyTransform) {
    var e = r.getBoundingRect(), i = e.calculateTransform(t);
    r.applyTransform(i);
  }
}
function ro(r, t) {
  return F0(r, r, {
    lineWidth: t
  }), r;
}
function vC(r) {
  return V0(r.shape, r.shape, r.style), r;
}
var dC = Si;
function za(r, t) {
  for (var e = Ic([]); r && r !== t; )
    Sn(e, r.getLocalTransform(), e), r = r.parent;
  return e;
}
function $r(r, t, e) {
  return t && !ie(t) && (t = xl.getLocalTransform(t)), e && (t = Sl([], t)), Ce([], r, t);
}
function Kc(r, t, e) {
  var i = t[4] === 0 || t[5] === 0 || t[0] === 0 ? 1 : Math.abs(2 * t[4] / t[0]), n = t[4] === 0 || t[5] === 0 || t[2] === 0 ? 1 : Math.abs(2 * t[4] / t[2]), a = [r === "left" ? -i : r === "right" ? i : 0, r === "top" ? -n : r === "bottom" ? n : 0];
  return a = $r(a, t, e), Math.abs(a[0]) > Math.abs(a[1]) ? a[0] > 0 ? "right" : "left" : a[1] > 0 ? "bottom" : "top";
}
function Sp(r) {
  return !r.isGroup;
}
function pC(r) {
  return r.shape != null;
}
function o_(r, t, e) {
  if (!r || !t)
    return;
  function i(o) {
    var s = {};
    return o.traverse(function(l) {
      Sp(l) && l.anid && (s[l.anid] = l);
    }), s;
  }
  function n(o) {
    var s = {
      x: o.x,
      y: o.y,
      rotation: o.rotation
    };
    return pC(o) && (s.shape = N({}, o.shape)), s;
  }
  var a = i(r);
  t.traverse(function(o) {
    if (Sp(o) && o.anid) {
      var s = a[o.anid];
      if (s) {
        var l = n(o);
        o.attr(n(s)), zt(o, l, e, at(o).dataIndex);
      }
    }
  });
}
function gC(r, t) {
  return W(r, function(e) {
    var i = e[0];
    i = Js(i, t.x), i = tl(i, t.x + t.width);
    var n = e[1];
    return n = Js(n, t.y), n = tl(n, t.y + t.height), [i, n];
  });
}
function mC(r, t) {
  var e = Js(r.x, t.x), i = tl(r.x + r.width, t.x + t.width), n = Js(r.y, t.y), a = tl(r.y + r.height, t.y + t.height);
  if (i >= e && a >= n)
    return {
      x: e,
      y: n,
      width: i - e,
      height: a - n
    };
}
function Qc(r, t, e) {
  var i = N({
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
    return r.indexOf("image://") === 0 ? (n.image = r.slice(8), ht(n, e), new _r(i)) : qc(r.replace("path://", ""), i, e, "center");
}
function yC(r, t, e, i, n) {
  for (var a = 0, o = n[n.length - 1]; a < n.length; a++) {
    var s = n[a];
    if (s_(r, t, e, i, s[0], s[1], o[0], o[1]))
      return !0;
    o = s;
  }
}
function s_(r, t, e, i, n, a, o, s) {
  var l = e - r, u = i - t, h = o - n, f = s - a, v = Yu(h, f, l, u);
  if (_C(v))
    return !1;
  var c = r - n, d = t - a, p = Yu(c, d, l, u) / v;
  if (p < 0 || p > 1)
    return !1;
  var g = Yu(c, d, h, f) / v;
  return !(g < 0 || g > 1);
}
function Yu(r, t, e, i) {
  return r * i - e * t;
}
function _C(r) {
  return r <= 1e-6 && r >= -1e-6;
}
function kl(r) {
  var t = r.itemTooltipOption, e = r.componentModel, i = r.itemName, n = G(t) ? {
    formatter: t
  } : t, a = e.mainType, o = e.componentIndex, s = {
    componentType: a,
    name: i,
    $vars: ["name"]
  };
  s[a + "Index"] = o;
  var l = r.formatterParamsExtra;
  l && A(mt(l), function(h) {
    Oi(s, h) || (s[h] = l[h], s.$vars.push(h));
  });
  var u = at(r.el);
  u.componentMainType = a, u.componentIndex = o, u.tooltipConfig = {
    name: i,
    option: ht({
      content: i,
      encodeHTMLContent: !0,
      formatterParams: s
    }, n)
  };
}
function xp(r, t) {
  var e;
  r.isGroup && (e = t(r)), e || r.traverse(t);
}
function _o(r, t) {
  if (r)
    if (B(r))
      for (var e = 0; e < r.length; e++)
        xp(r[e], t);
    else
      xp(r, t);
}
We("circle", Il);
We("ellipse", Uc);
We("sector", Bn);
We("ring", Yc);
We("polygon", mo);
We("polyline", yo);
We("rect", bt);
We("line", yr);
We("bezierCurve", Pl);
We("arc", Rl);
const bC = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Arc: Rl,
  BezierCurve: Pl,
  BoundingRect: ut,
  Circle: Il,
  CompoundPath: rC,
  Ellipse: Uc,
  Group: St,
  Image: _r,
  IncrementalDisplayable: aC,
  Line: yr,
  LinearGradient: Xc,
  OrientedBoundingRect: Qs,
  Path: vt,
  Point: it,
  Polygon: mo,
  Polyline: yo,
  RadialGradient: iC,
  Rect: bt,
  Ring: Yc,
  Sector: Bn,
  Text: It,
  applyTransform: $r,
  clipPointsByRect: gC,
  clipRectByRect: mC,
  createIcon: Qc,
  extendPath: hC,
  extendShape: lC,
  getShapeClass: fC,
  getTransform: za,
  groupTransition: o_,
  initProps: ce,
  isElementRemoved: wn,
  lineLineIntersect: s_,
  linePolygonIntersect: yC,
  makeImage: i_,
  makePath: qc,
  mergePath: cC,
  registerShape: We,
  removeElement: js,
  removeElementWithFadeOut: Lf,
  resizePath: a_,
  setTooltipConfig: kl,
  subPixelOptimize: dC,
  subPixelOptimizeLine: ro,
  subPixelOptimizeRect: vC,
  transformDirection: Kc,
  traverseElements: _o,
  updateProps: zt
}, Symbol.toStringTag, { value: "Module" }));
var El = {};
function l_(r, t) {
  for (var e = 0; e < ae.length; e++) {
    var i = ae[e], n = t[i], a = r.ensureState(i);
    a.style = a.style || {}, a.style.text = n;
  }
  var o = r.currentStates.slice();
  r.clearStates(!0), r.setStyle({
    text: t.normal
  }), r.useStates(o, !0);
}
function Pf(r, t, e) {
  var i = r.labelFetcher, n = r.labelDataIndex, a = r.labelDimIndex, o = t.normal, s;
  i && (s = i.getFormattedLabel(n, "normal", null, a, o && o.get("formatter"), e != null ? {
    interpolatedValue: e
  } : null)), s == null && (s = X(r.defaultText) ? r.defaultText(n, r, e) : r.defaultText);
  for (var l = {
    normal: s
  }, u = 0; u < ae.length; u++) {
    var h = ae[u], f = t[h];
    l[h] = j(i ? i.getFormattedLabel(n, h, null, a, f && f.get("formatter")) : null, s);
  }
  return l;
}
function bo(r, t, e, i) {
  e = e || El;
  for (var n = r instanceof It, a = !1, o = 0; o < qs.length; o++) {
    var s = t[qs[o]];
    if (s && s.getShallow("show")) {
      a = !0;
      break;
    }
  }
  var l = n ? r : r.getTextContent();
  if (a) {
    n || (l || (l = new It(), r.setTextContent(l)), r.stateProxy && (l.stateProxy = r.stateProxy));
    var u = Pf(e, t), h = t.normal, f = !!h.getShallow("show"), v = Ve(h, i && i.normal, e, !1, !n);
    v.text = u.normal, n || r.setTextConfig(wp(h, e, !1));
    for (var o = 0; o < ae.length; o++) {
      var c = ae[o], s = t[c];
      if (s) {
        var d = l.ensureState(c), p = !!j(s.getShallow("show"), f);
        if (p !== f && (d.ignore = !p), d.style = Ve(s, i && i[c], e, !0, !n), d.style.text = u[c], !n) {
          var g = r.ensureState(c);
          g.textConfig = wp(s, e, !0);
        }
      }
    }
    l.silent = !!h.getShallow("silent"), l.style.x != null && (v.x = l.style.x), l.style.y != null && (v.y = l.style.y), l.ignore = !f, l.useStyle(v), l.dirty(), e.enableTextSetter && (Fn(l).setLabelText = function(m) {
      var y = Pf(e, t, m);
      l_(l, y);
    });
  } else l && (l.ignore = !0);
  r.dirty();
}
function zn(r, t) {
  t = t || "label";
  for (var e = {
    normal: r.getModel(t)
  }, i = 0; i < ae.length; i++) {
    var n = ae[i];
    e[n] = r.getModel([n, t]);
  }
  return e;
}
function Ve(r, t, e, i, n) {
  var a = {};
  return SC(a, r, e, i, n), t && N(a, t), a;
}
function wp(r, t, e) {
  t = t || {};
  var i = {}, n, a = r.getShallow("rotate"), o = j(r.getShallow("distance"), e ? null : 5), s = r.getShallow("offset");
  return n = r.getShallow("position") || (e ? null : "inside"), n === "outside" && (n = t.defaultOutsidePosition || "top"), n != null && (i.position = n), s != null && (i.offset = s), a != null && (a *= Math.PI / 180, i.rotation = a), o != null && (i.distance = o), i.outsideFill = r.get("color") === "inherit" ? t.inheritColor || null : "auto", i;
}
function SC(r, t, e, i, n) {
  e = e || El;
  var a = t.ecModel, o = a && a.option.textStyle, s = xC(t), l;
  if (s) {
    l = {};
    for (var u in s)
      if (s.hasOwnProperty(u)) {
        var h = t.getModel(["rich", u]);
        Ap(l[u] = {}, h, o, e, i, n, !1, !0);
      }
  }
  l && (r.rich = l);
  var f = t.get("overflow");
  f && (r.overflow = f);
  var v = t.get("minMargin");
  v != null && (r.margin = v), Ap(r, t, o, e, i, n, !0, !1);
}
function xC(r) {
  for (var t; r && r !== r.ecModel; ) {
    var e = (r.option || El).rich;
    if (e) {
      t = t || {};
      for (var i = mt(e), n = 0; n < i.length; n++) {
        var a = i[n];
        t[a] = 1;
      }
    }
    r = r.parentModel;
  }
  return t;
}
var Mp = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "textShadowColor", "textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], Tp = ["align", "lineHeight", "width", "height", "tag", "verticalAlign", "ellipsis"], Cp = ["padding", "borderWidth", "borderRadius", "borderDashOffset", "backgroundColor", "borderColor", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"];
function Ap(r, t, e, i, n, a, o, s) {
  e = !n && e || El;
  var l = i && i.inheritColor, u = t.getShallow("color"), h = t.getShallow("textBorderColor"), f = j(t.getShallow("opacity"), e.opacity);
  (u === "inherit" || u === "auto") && (l ? u = l : u = null), (h === "inherit" || h === "auto") && (l ? h = l : h = null), a || (u = u || e.color, h = h || e.textBorderColor), u != null && (r.fill = u), h != null && (r.stroke = h);
  var v = j(t.getShallow("textBorderWidth"), e.textBorderWidth);
  v != null && (r.lineWidth = v);
  var c = j(t.getShallow("textBorderType"), e.textBorderType);
  c != null && (r.lineDash = c);
  var d = j(t.getShallow("textBorderDashOffset"), e.textBorderDashOffset);
  d != null && (r.lineDashOffset = d), !n && f == null && !s && (f = i && i.defaultOpacity), f != null && (r.opacity = f), !n && !a && r.fill == null && i.inheritColor && (r.fill = i.inheritColor);
  for (var p = 0; p < Mp.length; p++) {
    var g = Mp[p], m = j(t.getShallow(g), e[g]);
    m != null && (r[g] = m);
  }
  for (var p = 0; p < Tp.length; p++) {
    var g = Tp[p], m = t.getShallow(g);
    m != null && (r[g] = m);
  }
  if (r.verticalAlign == null) {
    var y = t.getShallow("baseline");
    y != null && (r.verticalAlign = y);
  }
  if (!o || !i.disableBox) {
    for (var p = 0; p < Cp.length; p++) {
      var g = Cp[p], m = t.getShallow(g);
      m != null && (r[g] = m);
    }
    var _ = t.getShallow("borderType");
    _ != null && (r.borderDash = _), (r.backgroundColor === "auto" || r.backgroundColor === "inherit") && l && (r.backgroundColor = l), (r.borderColor === "auto" || r.borderColor === "inherit") && l && (r.borderColor = l);
  }
}
function wC(r, t) {
  var e = t && t.getModel("textStyle");
  return je([
    // FIXME in node-canvas fontWeight is before fontStyle
    r.fontStyle || e && e.getShallow("fontStyle") || "",
    r.fontWeight || e && e.getShallow("fontWeight") || "",
    (r.fontSize || e && e.getShallow("fontSize") || 12) + "px",
    r.fontFamily || e && e.getShallow("fontFamily") || "sans-serif"
  ].join(" "));
}
var Fn = _t();
function MC(r, t, e, i) {
  if (r) {
    var n = Fn(r);
    n.prevValue = n.value, n.value = e;
    var a = t.normal;
    n.valueAnimation = a.get("valueAnimation"), n.valueAnimation && (n.precision = a.get("precision"), n.defaultInterpolatedText = i, n.statesModels = t);
  }
}
function TC(r, t, e, i, n) {
  var a = Fn(r);
  if (!a.valueAnimation || a.prevValue === a.value)
    return;
  var o = a.defaultInterpolatedText, s = j(a.interpolatedValue, a.prevValue), l = a.value;
  function u(h) {
    var f = I0(e, a.precision, s, l, h);
    a.interpolatedValue = h === 1 ? null : f;
    var v = Pf({
      labelDataIndex: t,
      labelFetcher: n,
      defaultText: o ? o(f) : f + ""
    }, a.statesModels, f);
    l_(r, v);
  }
  r.percent = 0, (a.prevValue == null ? ce : zt)(r, {
    // percent is used to prevent animation from being aborted #15916
    percent: 1
  }, i, t, null, u);
}
var CC = ["textStyle", "color"], Xu = ["fontStyle", "fontWeight", "fontSize", "fontFamily", "padding", "lineHeight", "rich", "width", "height", "overflow"], Zu = new It(), AC = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getTextColor = function(t) {
      var e = this.ecModel;
      return this.getShallow("color") || (!t && e ? e.get(CC) : null);
    }, r.prototype.getFont = function() {
      return wC({
        fontStyle: this.getShallow("fontStyle"),
        fontWeight: this.getShallow("fontWeight"),
        fontSize: this.getShallow("fontSize"),
        fontFamily: this.getShallow("fontFamily")
      }, this.ecModel);
    }, r.prototype.getTextRect = function(t) {
      for (var e = {
        text: t,
        verticalAlign: this.getShallow("verticalAlign") || this.getShallow("baseline")
      }, i = 0; i < Xu.length; i++)
        e[Xu[i]] = this.getShallow(Xu[i]);
      return Zu.useStyle(e), Zu.update(), Zu.getBoundingRect();
    }, r;
  }()
), u_ = [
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
], DC = ja(u_), LC = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getLineStyle = function(t) {
      return DC(this, t);
    }, r;
  }()
), h_ = [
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
], IC = ja(h_), PC = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getItemStyle = function(t, e) {
      return IC(this, t, e);
    }, r;
  }()
), Tt = (
  /** @class */
  function() {
    function r(t, e, i) {
      this.parentModel = e, this.ecModel = i, this.option = t;
    }
    return r.prototype.init = function(t, e, i) {
    }, r.prototype.mergeOption = function(t, e) {
      ot(this.option, t, !0);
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
      return new t(q(this.option));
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
zc(Tt);
_M(Tt);
He(Tt, LC);
He(Tt, PC);
He(Tt, MM);
He(Tt, AC);
var RC = Math.round(Math.random() * 10);
function Ol(r) {
  return [r || "", RC++].join("_");
}
function kC(r) {
  var t = {};
  r.registerSubTypeDefaulter = function(e, i) {
    var n = tr(e);
    t[n.main] = i;
  }, r.determineSubType = function(e, i) {
    var n = i.type;
    if (!n) {
      var a = tr(e).main;
      r.hasSubTypes(e) && t[a] && (n = t[a](i));
    }
    return n;
  };
}
function EC(r, t) {
  r.topologicalTravel = function(a, o, s, l) {
    if (!a.length)
      return;
    var u = e(o), h = u.graph, f = u.noEntryList, v = {};
    for (A(a, function(y) {
      v[y] = !0;
    }); f.length; ) {
      var c = f.pop(), d = h[c], p = !!v[c];
      p && (s.call(l, c, d.originalDeps.slice()), delete v[c]), A(d.successor, p ? m : g);
    }
    A(v, function() {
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
    return A(a, function(l) {
      var u = i(o, l), h = u.originalDeps = t(l), f = n(h, a);
      u.entryCount = f.length, u.entryCount === 0 && s.push(l), A(f, function(v) {
        st(u.predecessor, v) < 0 && u.predecessor.push(v);
        var c = i(o, v);
        st(c.successor, v) < 0 && c.successor.push(l);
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
    return A(a, function(l) {
      st(o, l) >= 0 && s.push(l);
    }), s;
  }
}
function Vn(r, t) {
  return ot(ot({}, r, !0), t, !0);
}
const OC = {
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
}, NC = {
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
var el = "ZH", jc = "EN", Mn = jc, Ls = {}, Jc = {}, f_ = K.domSupported ? function() {
  var r = (
    /* eslint-disable-next-line */
    (document.documentElement.lang || navigator.language || navigator.browserLanguage || Mn).toUpperCase()
  );
  return r.indexOf(el) > -1 ? el : Mn;
}() : Mn;
function c_(r, t) {
  r = r.toUpperCase(), Jc[r] = new Tt(t), Ls[r] = t;
}
function BC(r) {
  if (G(r)) {
    var t = Ls[r.toUpperCase()] || {};
    return r === el || r === jc ? q(t) : ot(q(t), q(Ls[Mn]), !1);
  } else
    return ot(q(r), q(Ls[Mn]), !1);
}
function zC(r) {
  return Jc[r];
}
function FC() {
  return Jc[Mn];
}
c_(jc, OC);
c_(el, NC);
var tv = 1e3, ev = tv * 60, Fa = ev * 60, Te = Fa * 24, Dp = Te * 365, Aa = {
  year: "{yyyy}",
  month: "{MMM}",
  day: "{d}",
  hour: "{HH}:{mm}",
  minute: "{HH}:{mm}",
  second: "{HH}:{mm}:{ss}",
  millisecond: "{HH}:{mm}:{ss} {SSS}",
  none: "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss} {SSS}"
}, Wo = "{yyyy}-{MM}-{dd}", Lp = {
  year: "{yyyy}",
  month: "{yyyy}-{MM}",
  day: Wo,
  hour: Wo + " " + Aa.hour,
  minute: Wo + " " + Aa.minute,
  second: Wo + " " + Aa.second,
  millisecond: Aa.none
}, qu = ["year", "month", "day", "hour", "minute", "second", "millisecond"], v_ = ["year", "half-year", "quarter", "month", "week", "half-week", "day", "half-day", "quarter-day", "hour", "minute", "second", "millisecond"];
function Tr(r, t) {
  return r += "", "0000".substr(0, t - r.length) + r;
}
function Tn(r) {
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
function VC(r) {
  return r === Tn(r);
}
function $C(r) {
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
function Nl(r, t, e, i) {
  var n = mr(r), a = n[rv(e)](), o = n[Cn(e)]() + 1, s = Math.floor((o - 1) / 3) + 1, l = n[Bl(e)](), u = n["get" + (e ? "UTC" : "") + "Day"](), h = n[io(e)](), f = (h - 1) % 12 + 1, v = n[zl(e)](), c = n[Fl(e)](), d = n[Vl(e)](), p = h >= 12 ? "pm" : "am", g = p.toUpperCase(), m = i instanceof Tt ? i : zC(i || f_) || FC(), y = m.getModel("time"), _ = y.get("month"), b = y.get("monthAbbr"), x = y.get("dayOfWeek"), S = y.get("dayOfWeekAbbr");
  return (t || "").replace(/{a}/g, p + "").replace(/{A}/g, g + "").replace(/{yyyy}/g, a + "").replace(/{yy}/g, Tr(a % 100 + "", 2)).replace(/{Q}/g, s + "").replace(/{MMMM}/g, _[o - 1]).replace(/{MMM}/g, b[o - 1]).replace(/{MM}/g, Tr(o, 2)).replace(/{M}/g, o + "").replace(/{dd}/g, Tr(l, 2)).replace(/{d}/g, l + "").replace(/{eeee}/g, x[u]).replace(/{ee}/g, S[u]).replace(/{e}/g, u + "").replace(/{HH}/g, Tr(h, 2)).replace(/{H}/g, h + "").replace(/{hh}/g, Tr(f + "", 2)).replace(/{h}/g, f + "").replace(/{mm}/g, Tr(v, 2)).replace(/{m}/g, v + "").replace(/{ss}/g, Tr(c, 2)).replace(/{s}/g, c + "").replace(/{SSS}/g, Tr(d, 3)).replace(/{S}/g, d + "");
}
function HC(r, t, e, i, n) {
  var a = null;
  if (G(e))
    a = e;
  else if (X(e))
    a = e(r.value, t, {
      level: r.level
    });
  else {
    var o = N({}, Aa);
    if (r.level > 0)
      for (var s = 0; s < qu.length; ++s)
        o[qu[s]] = "{primary|" + o[qu[s]] + "}";
    var l = e ? e.inherit === !1 ? e : ht(e, o) : o, u = d_(r.value, n);
    if (l[u])
      a = l[u];
    else if (l.inherit) {
      for (var h = v_.indexOf(u), s = h - 1; s >= 0; --s)
        if (l[u]) {
          a = l[u];
          break;
        }
      a = a || o.none;
    }
    if (B(a)) {
      var f = r.level == null ? 0 : r.level >= 0 ? r.level : a.length + r.level;
      f = Math.min(f, a.length - 1), a = a[f];
    }
  }
  return Nl(new Date(r.value), a, n, i);
}
function d_(r, t) {
  var e = mr(r), i = e[Cn(t)]() + 1, n = e[Bl(t)](), a = e[io(t)](), o = e[zl(t)](), s = e[Fl(t)](), l = e[Vl(t)](), u = l === 0, h = u && s === 0, f = h && o === 0, v = f && a === 0, c = v && n === 1, d = c && i === 1;
  return d ? "year" : c ? "month" : v ? "day" : f ? "hour" : h ? "minute" : u ? "second" : "millisecond";
}
function Ip(r, t, e) {
  var i = yt(r) ? mr(r) : r;
  switch (t = t || d_(r, e), t) {
    case "year":
      return i[rv(e)]();
    case "half-year":
      return i[Cn(e)]() >= 6 ? 1 : 0;
    case "quarter":
      return Math.floor((i[Cn(e)]() + 1) / 4);
    case "month":
      return i[Cn(e)]();
    case "day":
      return i[Bl(e)]();
    case "half-day":
      return i[io(e)]() / 24;
    case "hour":
      return i[io(e)]();
    case "minute":
      return i[zl(e)]();
    case "second":
      return i[Fl(e)]();
    case "millisecond":
      return i[Vl(e)]();
  }
}
function rv(r) {
  return r ? "getUTCFullYear" : "getFullYear";
}
function Cn(r) {
  return r ? "getUTCMonth" : "getMonth";
}
function Bl(r) {
  return r ? "getUTCDate" : "getDate";
}
function io(r) {
  return r ? "getUTCHours" : "getHours";
}
function zl(r) {
  return r ? "getUTCMinutes" : "getMinutes";
}
function Fl(r) {
  return r ? "getUTCSeconds" : "getSeconds";
}
function Vl(r) {
  return r ? "getUTCMilliseconds" : "getMilliseconds";
}
function GC(r) {
  return r ? "setUTCFullYear" : "setFullYear";
}
function p_(r) {
  return r ? "setUTCMonth" : "setMonth";
}
function g_(r) {
  return r ? "setUTCDate" : "setDate";
}
function m_(r) {
  return r ? "setUTCHours" : "setHours";
}
function y_(r) {
  return r ? "setUTCMinutes" : "setMinutes";
}
function __(r) {
  return r ? "setUTCSeconds" : "setSeconds";
}
function b_(r) {
  return r ? "setUTCMilliseconds" : "setMilliseconds";
}
function S_(r) {
  if (!Qw(r))
    return G(r) ? r : "-";
  var t = (r + "").split(".");
  return t[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g, "$1,") + (t.length > 1 ? "." + t[1] : "");
}
function x_(r, t) {
  return r = (r || "").toLowerCase().replace(/-(.)/g, function(e, i) {
    return i.toUpperCase();
  }), t && r && (r = r.charAt(0).toUpperCase() + r.slice(1)), r;
}
var So = Qy;
function Rf(r, t, e) {
  var i = "{yyyy}-{MM}-{dd} {HH}:{mm}:{ss}";
  function n(h) {
    return h && je(h) ? h : "-";
  }
  function a(h) {
    return !!(h != null && !isNaN(h) && isFinite(h));
  }
  var o = t === "time", s = r instanceof Date;
  if (o || s) {
    var l = o ? mr(r) : r;
    if (isNaN(+l)) {
      if (s)
        return "-";
    } else return Nl(l, i, e);
  }
  if (t === "ordinal")
    return tf(r) ? n(r) : yt(r) && a(r) ? r + "" : "-";
  var u = Xs(r);
  return a(u) ? S_(u) : tf(r) ? n(r) : typeof r == "boolean" ? r + "" : "-";
}
var Pp = ["a", "b", "c", "d", "e", "f", "g"], Ku = function(r, t) {
  return "{" + r + (t ?? "") + "}";
};
function w_(r, t, e) {
  B(t) || (t = [t]);
  var i = t.length;
  if (!i)
    return "";
  for (var n = t[0].$vars || [], a = 0; a < n.length; a++) {
    var o = Pp[a];
    r = r.replace(Ku(o), Ku(o, 0));
  }
  for (var s = 0; s < i; s++)
    for (var l = 0; l < n.length; l++) {
      var u = t[s][n[l]];
      r = r.replace(Ku(Pp[l], s), e ? jt(u) : u);
    }
  return r;
}
function WC(r, t) {
  var e = G(r) ? {
    color: r,
    extraCssText: t
  } : r || {}, i = e.color, n = e.type;
  t = e.extraCssText;
  var a = e.renderMode || "html";
  if (!i)
    return "";
  if (a === "html")
    return n === "subItem" ? '<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:' + jt(i) + ";" + (t || "") + '"></span>' : '<span style="display:inline-block;margin-right:4px;border-radius:10px;width:10px;height:10px;background-color:' + jt(i) + ";" + (t || "") + '"></span>';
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
function Bi(r, t) {
  return t = t || "transparent", G(r) ? r : Y(r) && r.colorStops && (r.colorStops[0] || {}).color || t;
}
var Is = A, UC = ["left", "right", "top", "bottom", "width", "height"], Uo = [["width", "left", "right"], ["height", "top", "bottom"]];
function iv(r, t, e, i, n) {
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
var An = iv;
pt(iv, "vertical");
pt(iv, "horizontal");
function zi(r, t, e) {
  e = So(e || 0);
  var i = t.width, n = t.height, a = wt(r.left, i), o = wt(r.top, n), s = wt(r.right, i), l = wt(r.bottom, n), u = wt(r.width, i), h = wt(r.height, n), f = e[2] + e[0], v = e[1] + e[3], c = r.aspect;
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
  var d = new ut(a + e[3], o + e[0], u, h);
  return d.margin = e, d;
}
function YC(r, t, e, i, n, a) {
  a = a || r, a.x = r.x, a.y = r.y;
  var o;
  if (o = r.getBoundingRect(), r.needLocalTransform()) {
    var s = r.getLocalTransform();
    o = o.clone(), o.applyTransform(s);
  }
  var l = zi(ht({
    width: o.width,
    height: o.height
  }, t), e, i), u = l.x - o.x, h = l.y - o.y;
  return a.x += u, a.y += h, a === r && r.markRedraw(), !0;
}
function no(r) {
  var t = r.layoutMode || r.constructor.layoutMode;
  return Y(t) ? t : t ? {
    type: t
  } : null;
}
function Pn(r, t, e) {
  var i = e && e.ignoreSize;
  !B(i) && (i = [i, i]);
  var n = o(Uo[0], 0), a = o(Uo[1], 1);
  u(Uo[0], r, n), u(Uo[1], r, a);
  function o(h, f) {
    var v = {}, c = 0, d = {}, p = 0, g = 2;
    if (Is(h, function(_) {
      d[_] = r[_];
    }), Is(h, function(_) {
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
    Is(h, function(c) {
      f[c] = v[c];
    });
  }
}
function xo(r) {
  return XC({}, r);
}
function XC(r, t) {
  return t && r && Is(UC, function(e) {
    t.hasOwnProperty(e) && (r[e] = t[e]);
  }), r;
}
var ZC = _t(), ct = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n) {
      var a = r.call(this, e, i, n) || this;
      return a.uid = Ol("ec_cpt_model"), a;
    }
    return t.prototype.init = function(e, i, n) {
      this.mergeDefaultAndTheme(e, n);
    }, t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = no(this), a = n ? xo(e) : {}, o = i.getTheme();
      ot(e, o.get(this.mainType)), ot(e, this.getDefaultOption()), n && Pn(e, a, n);
    }, t.prototype.mergeOption = function(e, i) {
      ot(this.option, e, !0);
      var n = no(this);
      n && Pn(this.option, e, n);
    }, t.prototype.optionUpdated = function(e, i) {
    }, t.prototype.getDefaultOption = function() {
      var e = this.constructor;
      if (!gM(e))
        return e.defaultOption;
      var i = ZC(this);
      if (!i.defaultOption) {
        for (var n = [], a = e; a; ) {
          var o = a.prototype.defaultOption;
          o && n.push(o), a = a.superClass;
        }
        for (var s = {}, l = n.length - 1; l >= 0; l--)
          s = ot(s, n[l], !0);
        i.defaultOption = s;
      }
      return i.defaultOption;
    }, t.prototype.getReferringComponents = function(e, i) {
      var n = e + "Index", a = e + "Id";
      return po(this.ecModel, e, {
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
  }(Tt)
);
R0(ct, Tt);
Ml(ct);
kC(ct);
EC(ct, qC);
function qC(r) {
  var t = [];
  return A(ct.getClassesByMainType(r), function(e) {
    t = t.concat(e.dependencies || e.prototype.dependencies || []);
  }), t = W(t, function(e) {
    return tr(e).main;
  }), r !== "dataset" && st(t, "dataset") <= 0 && t.unshift("dataset"), t;
}
var M_ = "";
typeof navigator < "u" && (M_ = navigator.platform || "");
var ji = "rgba(0, 0, 0, 0.2)";
const KC = {
  darkMode: "auto",
  // backgroundColor: 'rgba(0,0,0,0)',
  colorBy: "series",
  color: ["#5470c6", "#91cc75", "#fac858", "#ee6666", "#73c0de", "#3ba272", "#fc8452", "#9a60b4", "#ea7ccc"],
  gradientColor: ["#f6efa6", "#d88273", "#bf444c"],
  aria: {
    decal: {
      decals: [{
        color: ji,
        dashArrayX: [1, 0],
        dashArrayY: [2, 5],
        symbolSize: 1,
        rotation: Math.PI / 6
      }, {
        color: ji,
        symbol: "circle",
        dashArrayX: [[8, 8], [0, 8, 8, 0]],
        dashArrayY: [6, 0],
        symbolSize: 0.8
      }, {
        color: ji,
        dashArrayX: [1, 0],
        dashArrayY: [4, 3],
        rotation: -Math.PI / 4
      }, {
        color: ji,
        dashArrayX: [[6, 6], [0, 6, 6, 0]],
        dashArrayY: [6, 0]
      }, {
        color: ji,
        dashArrayX: [[1, 0], [1, 6]],
        dashArrayY: [1, 0, 6, 0],
        rotation: Math.PI / 4
      }, {
        color: ji,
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
    fontFamily: M_.match(/^Win/) ? "Microsoft YaHei" : "sans-serif",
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
var T_ = Q(["tooltip", "label", "itemName", "itemId", "itemGroupId", "itemChildGroupId", "seriesName"]), Ie = "original", oe = "arrayRows", nr = "objectRows", Sr = "keyedColumns", Hr = "typedArray", C_ = "unknown", dr = "column", $n = "row", le = {
  Must: 1,
  Might: 2,
  Not: 3
  // Other cases
}, A_ = _t();
function QC(r) {
  A_(r).datasetMap = Q();
}
function jC(r, t, e) {
  var i = {}, n = D_(t);
  if (!n || !r)
    return i;
  var a = [], o = [], s = t.ecModel, l = A_(s).datasetMap, u = n.uid + "_" + e.seriesLayoutBy, h, f;
  r = r.slice(), A(r, function(p, g) {
    var m = Y(p) ? p : r[g] = {
      name: p
    };
    m.type === "ordinal" && h == null && (h = g, f = d(m)), i[m.name] = [];
  });
  var v = l.get(u) || l.set(u, {
    categoryWayDim: f,
    valueWayDim: 0
  });
  A(r, function(p, g) {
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
function D_(r) {
  var t = r.get("data", !0);
  if (!t)
    return po(r.ecModel, "dataset", {
      index: r.get("datasetIndex", !0),
      id: r.get("datasetId", !0)
    }, re).models[0];
}
function JC(r) {
  return !r.get("transform", !0) && !r.get("fromTransformResult", !0) ? [] : po(r.ecModel, "dataset", {
    index: r.get("fromDatasetIndex", !0),
    id: r.get("fromDatasetId", !0)
  }, re).models;
}
function L_(r, t) {
  return tA(r.data, r.sourceFormat, r.seriesLayoutBy, r.dimensionsDefine, r.startIndex, t);
}
function tA(r, t, e, i, n, a) {
  var o, s = 5;
  if (ne(r))
    return le.Not;
  var l, u;
  if (i) {
    var h = i[a];
    Y(h) ? (l = h.name, u = h.type) : G(h) && (l = h);
  }
  if (u != null)
    return u === "ordinal" ? le.Must : le.Not;
  if (t === oe) {
    var f = r;
    if (e === $n) {
      for (var v = f[a], c = 0; c < (v || []).length && c < s; c++)
        if ((o = b(v[n + c])) != null)
          return o;
    } else
      for (var c = 0; c < f.length && c < s; c++) {
        var d = f[n + c];
        if (d && (o = b(d[a])) != null)
          return o;
      }
  } else if (t === nr) {
    var p = r;
    if (!l)
      return le.Not;
    for (var c = 0; c < p.length && c < s; c++) {
      var g = p[c];
      if (g && (o = b(g[l])) != null)
        return o;
    }
  } else if (t === Sr) {
    var m = r;
    if (!l)
      return le.Not;
    var v = m[l];
    if (!v || ne(v))
      return le.Not;
    for (var c = 0; c < v.length && c < s; c++)
      if ((o = b(v[c])) != null)
        return o;
  } else if (t === Ie)
    for (var y = r, c = 0; c < y.length && c < s; c++) {
      var g = y[c], _ = vo(g);
      if (!B(_))
        return le.Not;
      if ((o = b(_[a])) != null)
        return o;
    }
  function b(x) {
    var S = G(x);
    if (x != null && Number.isFinite(Number(x)) && x !== "")
      return S ? le.Might : le.Not;
    if (S && x !== "-")
      return le.Must;
  }
  return le.Not;
}
var eA = Q();
function rA(r, t, e) {
  var i = eA.get(t);
  if (!i)
    return e;
  var n = i(r);
  return n ? e.concat(n) : e;
}
var Rp = _t();
_t();
var nv = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.getColorFromPalette = function(t, e, i) {
      var n = Bt(this.get("color", !0)), a = this.get("colorLayer", !0);
      return nA(this, Rp, n, a, t, e, i);
    }, r.prototype.clearColorPalette = function() {
      aA(this, Rp);
    }, r;
  }()
);
function iA(r, t) {
  for (var e = r.length, i = 0; i < e; i++)
    if (r[i].length > t)
      return r[i];
  return r[e - 1];
}
function nA(r, t, e, i, n, a, o) {
  a = a || r;
  var s = t(a), l = s.paletteIdx || 0, u = s.paletteNameMap = s.paletteNameMap || {};
  if (u.hasOwnProperty(n))
    return u[n];
  var h = o == null || !i ? e : iA(i, o);
  if (h = h || e, !(!h || !h.length)) {
    var f = h[l];
    return n && (u[n] = f), s.paletteIdx = (l + 1) % h.length, f;
  }
}
function aA(r, t) {
  t(r).paletteIdx = 0, t(r).paletteNameMap = {};
}
var Yo, ia, kp, Ep = "\0_ec_inner", oA = 1, av = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.init = function(e, i, n, a, o, s) {
      a = a || {}, this.option = null, this._theme = new Tt(a), this._locale = new Tt(o), this._optionManager = s;
    }, t.prototype.setOption = function(e, i, n) {
      var a = Bp(i);
      this._optionManager.setOption(e, n, a), this._resetOption(null, a);
    }, t.prototype.resetOption = function(e, i) {
      return this._resetOption(e, Bp(i));
    }, t.prototype._resetOption = function(e, i) {
      var n = !1, a = this._optionManager;
      if (!e || e === "recreate") {
        var o = a.mountOption(e === "recreate");
        !this.option || e === "recreate" ? kp(this, o) : (this.restoreData(), this._mergeOption(o, i)), n = !0;
      }
      if ((e === "timeline" || e === "media") && this.restoreData(), !e || e === "recreate" || e === "timeline") {
        var s = a.getTimelineOption(this);
        s && (n = !0, this._mergeOption(s, i));
      }
      if (!e || e === "recreate" || e === "media") {
        var l = a.getMediaOption(this);
        l.length && A(l, function(u) {
          n = !0, this._mergeOption(u, i);
        }, this);
      }
      return n;
    }, t.prototype.mergeOption = function(e) {
      this._mergeOption(e, null);
    }, t.prototype._mergeOption = function(e, i) {
      var n = this.option, a = this._componentsMap, o = this._componentsCount, s = [], l = Q(), u = i && i.replaceMergeMainTypeMap;
      QC(this), A(e, function(f, v) {
        f != null && (ct.hasClass(v) ? v && (s.push(v), l.set(v, !0)) : n[v] = n[v] == null ? q(f) : ot(n[v], f, !0));
      }), u && u.each(function(f, v) {
        ct.hasClass(v) && !l.get(v) && (s.push(v), l.set(v, !0));
      }), ct.topologicalTravel(s, ct.getAllClassMainTypes(), h, this);
      function h(f) {
        var v = rA(this, f, Bt(e[f])), c = a.get(f), d = (
          // `!oldCmptList` means init. See the comment in `mappingToExists`
          c ? u && u.get(f) ? "replaceMerge" : "normalMerge" : "replaceAll"
        ), p = tM(c, v, d);
        sM(p, f, ct), n[f] = null, a.set(f, null), o.set(f, 0);
        var g = [], m = [], y = 0, _;
        A(p, function(b, x) {
          var S = b.existing, w = b.newOption;
          if (!w)
            S && (S.mergeOption({}, this), S.optionUpdated({}, !1));
          else {
            var T = f === "series", C = ct.getClass(
              f,
              b.keyInfo.subType,
              !T
              // Give a more detailed warn later if series don't exists
            );
            if (!C)
              return;
            if (f === "tooltip") {
              if (_)
                return;
              _ = !0;
            }
            if (S && S.constructor === C)
              S.name = b.keyInfo.name, S.mergeOption(w, this), S.optionUpdated(w, !1);
            else {
              var D = N({
                componentIndex: x
              }, b.keyInfo);
              S = new C(w, this, this, D), N(S, D), b.brandNew && (S.__requireNewView = !0), S.init(w, this, this), S.optionUpdated(null, !0);
            }
          }
          S ? (g.push(S.option), m.push(S), y++) : (g.push(void 0), m.push(void 0));
        }, this), n[f] = g, a.set(f, m), o.set(f, y), f === "series" && Yo(this);
      }
      this._seriesIndices || Yo(this);
    }, t.prototype.getOption = function() {
      var e = q(this.option);
      return A(e, function(i, n) {
        if (ct.hasClass(n)) {
          for (var a = Bt(i), o = a.length, s = !1, l = o - 1; l >= 0; l--)
            a[l] && !Qa(a[l]) ? s = !0 : (a[l] = null, !s && o--);
          a.length = o, e[n] = a;
        }
      }), delete e[Ep], e;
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
      return n != null ? (l = [], A(Bt(n), function(u) {
        s[u] && l.push(s[u]);
      })) : a != null ? l = Op("id", a, s) : o != null ? l = Op("name", o, s) : l = Mt(s, function(u) {
        return !!u;
      }), Np(l, e);
    }, t.prototype.findComponents = function(e) {
      var i = e.query, n = e.mainType, a = s(i), o = a ? this.queryComponents(a) : Mt(this._componentsMap.get(n), function(u) {
        return !!u;
      });
      return l(Np(o, e));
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
        return e.filter ? Mt(u, e.filter) : u;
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
        for (var l = G(e) ? a.get(e) : Y(e) ? this.findComponents(e) : null, u = 0; l && u < l.length; u++) {
          var h = l[u];
          h && i.call(n, h, h.componentIndex);
        }
    }, t.prototype.getSeriesByName = function(e) {
      var i = Fe(e, null);
      return Mt(this._componentsMap.get("series"), function(n) {
        return !!n && i != null && n.name === i;
      });
    }, t.prototype.getSeriesByIndex = function(e) {
      return this._componentsMap.get("series")[e];
    }, t.prototype.getSeriesByType = function(e) {
      return Mt(this._componentsMap.get("series"), function(i) {
        return !!i && i.subType === e;
      });
    }, t.prototype.getSeries = function() {
      return Mt(this._componentsMap.get("series"), function(e) {
        return !!e;
      });
    }, t.prototype.getSeriesCount = function() {
      return this._componentsCount.get("series");
    }, t.prototype.eachSeries = function(e, i) {
      ia(this), A(this._seriesIndices, function(n) {
        var a = this._componentsMap.get("series")[n];
        e.call(i, a, n);
      }, this);
    }, t.prototype.eachRawSeries = function(e, i) {
      A(this._componentsMap.get("series"), function(n) {
        n && e.call(i, n, n.componentIndex);
      });
    }, t.prototype.eachSeriesByType = function(e, i, n) {
      ia(this), A(this._seriesIndices, function(a) {
        var o = this._componentsMap.get("series")[a];
        o.subType === e && i.call(n, o, a);
      }, this);
    }, t.prototype.eachRawSeriesByType = function(e, i, n) {
      return A(this.getSeriesByType(e), i, n);
    }, t.prototype.isSeriesFiltered = function(e) {
      return ia(this), this._seriesIndicesMap.get(e.componentIndex) == null;
    }, t.prototype.getCurrentSeriesIndices = function() {
      return (this._seriesIndices || []).slice();
    }, t.prototype.filterSeries = function(e, i) {
      ia(this);
      var n = [];
      A(this._seriesIndices, function(a) {
        var o = this._componentsMap.get("series")[a];
        e.call(i, o, a) && n.push(a);
      }, this), this._seriesIndices = n, this._seriesIndicesMap = Q(n);
    }, t.prototype.restoreData = function(e) {
      Yo(this);
      var i = this._componentsMap, n = [];
      i.each(function(a, o) {
        ct.hasClass(o) && n.push(o);
      }), ct.topologicalTravel(n, ct.getAllClassMainTypes(), function(a) {
        A(i.get(a), function(o) {
          o && (a !== "series" || !sA(o, e)) && o.restoreData();
        });
      });
    }, t.internalField = function() {
      Yo = function(e) {
        var i = e._seriesIndices = [];
        A(e._componentsMap.get("series"), function(n) {
          n && i.push(n.componentIndex);
        }), e._seriesIndicesMap = Q(i);
      }, ia = function(e) {
      }, kp = function(e, i) {
        e.option = {}, e.option[Ep] = oA, e._componentsMap = Q({
          series: []
        }), e._componentsCount = Q();
        var n = i.aria;
        Y(n) && n.enabled == null && (n.enabled = !0), lA(i, e._theme.option), ot(i, KC, !1), e._mergeOption(i, null);
      };
    }(), t;
  }(Tt)
);
function sA(r, t) {
  if (t) {
    var e = t.seriesIndex, i = t.seriesId, n = t.seriesName;
    return e != null && r.componentIndex !== e || i != null && r.id !== i || n != null && r.name !== n;
  }
}
function lA(r, t) {
  var e = r.color && !r.colorLayer;
  A(t, function(i, n) {
    n === "colorLayer" && e || ct.hasClass(n) || (typeof i == "object" ? r[n] = r[n] ? ot(r[n], i, !1) : q(i) : r[n] == null && (r[n] = i));
  });
}
function Op(r, t, e) {
  if (B(t)) {
    var i = Q();
    return A(t, function(a) {
      if (a != null) {
        var o = Fe(a, null);
        o != null && i.set(a, !0);
      }
    }), Mt(e, function(a) {
      return a && i.get(a[r]);
    });
  } else {
    var n = Fe(t, null);
    return Mt(e, function(a) {
      return a && n != null && a[r] === n;
    });
  }
}
function Np(r, t) {
  return t.hasOwnProperty("subType") ? Mt(r, function(e) {
    return e && e.subType === t.subType;
  }) : r;
}
function Bp(r) {
  var t = Q();
  return r && A(Bt(r.replaceMerge), function(e) {
    t.set(e, !0);
  }), {
    replaceMergeMainTypeMap: t
  };
}
He(av, nv);
var uA = [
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
], I_ = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      A(uA, function(e) {
        this[e] = U(t[e], t);
      }, this);
    }
    return r;
  }()
), Qu = {}, ov = (
  /** @class */
  function() {
    function r() {
      this._coordinateSystems = [];
    }
    return r.prototype.create = function(t, e) {
      var i = [];
      A(Qu, function(n, a) {
        var o = n.create(t, e);
        i = i.concat(o || []);
      }), this._coordinateSystems = i;
    }, r.prototype.update = function(t, e) {
      A(this._coordinateSystems, function(i) {
        i.update && i.update(t, e);
      });
    }, r.prototype.getCoordinateSystems = function() {
      return this._coordinateSystems.slice();
    }, r.register = function(t, e) {
      Qu[t] = e;
    }, r.get = function(t) {
      return Qu[t];
    }, r;
  }()
), hA = /^(min|max)?(.+)$/, fA = (
  /** @class */
  function() {
    function r(t) {
      this._timelineOptions = [], this._mediaList = [], this._currentMediaIndices = [], this._api = t;
    }
    return r.prototype.setOption = function(t, e, i) {
      t && (A(Bt(t.series), function(o) {
        o && o.data && ne(o.data) && ef(o.data);
      }), A(Bt(t.dataset), function(o) {
        o && o.source && ne(o.source) && ef(o.source);
      })), t = q(t);
      var n = this._optionBackup, a = cA(t, e, !n);
      this._newBaseOption = a.baseOption, n ? (a.timelineOptions.length && (n.timelineOptions = a.timelineOptions), a.mediaList.length && (n.mediaList = a.mediaList), a.mediaDefault && (n.mediaDefault = a.mediaDefault)) : this._optionBackup = a;
    }, r.prototype.mountOption = function(t) {
      var e = this._optionBackup;
      return this._timelineOptions = e.timelineOptions, this._mediaList = e.mediaList, this._mediaDefault = e.mediaDefault, this._currentMediaIndices = [], q(t ? e.baseOption : this._newBaseOption);
    }, r.prototype.getTimelineOption = function(t) {
      var e, i = this._timelineOptions;
      if (i.length) {
        var n = t.getComponent("timeline");
        n && (e = q(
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
        vA(n[l].query, e, i) && o.push(l);
      return !o.length && a && (o = [-1]), o.length && !pA(o, this._currentMediaIndices) && (s = W(o, function(h) {
        return q(h === -1 ? a.option : n[h].option);
      })), this._currentMediaIndices = o, s;
    }, r;
  }()
);
function cA(r, t, e) {
  var i = [], n, a, o = r.baseOption, s = r.timeline, l = r.options, u = r.media, h = !!r.media, f = !!(l || s || o && o.timeline);
  o ? (a = o, a.timeline || (a.timeline = s)) : ((f || h) && (r.options = r.media = null), a = r), h && B(u) && A(u, function(c) {
    c && c.option && (c.query ? i.push(c) : n || (n = c));
  }), v(a), A(l, function(c) {
    return v(c);
  }), A(i, function(c) {
    return v(c.option);
  });
  function v(c) {
    A(t, function(d) {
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
function vA(r, t, e) {
  var i = {
    width: t,
    height: e,
    aspectratio: t / e
    // lower case for convenience.
  }, n = !0;
  return A(r, function(a, o) {
    var s = o.match(hA);
    if (!(!s || !s[1] || !s[2])) {
      var l = s[1], u = s[2].toLowerCase();
      dA(i[u], a, l) || (n = !1);
    }
  }), n;
}
function dA(r, t, e) {
  return e === "min" ? r >= t : e === "max" ? r <= t : r === t;
}
function pA(r, t) {
  return r.join(",") === t.join(",");
}
var Re = A, ao = Y, zp = ["areaStyle", "lineStyle", "nodeStyle", "linkStyle", "chordStyle", "label", "labelLine"];
function ju(r) {
  var t = r && r.itemStyle;
  if (t)
    for (var e = 0, i = zp.length; e < i; e++) {
      var n = zp[e], a = t.normal, o = t.emphasis;
      a && a[n] && (r[n] = r[n] || {}, r[n].normal ? ot(r[n].normal, a[n]) : r[n].normal = a[n], a[n] = null), o && o[n] && (r[n] = r[n] || {}, r[n].emphasis ? ot(r[n].emphasis, o[n]) : r[n].emphasis = o[n], o[n] = null);
    }
}
function Wt(r, t, e) {
  if (r && r[t] && (r[t].normal || r[t].emphasis)) {
    var i = r[t].normal, n = r[t].emphasis;
    i && (e ? (r[t].normal = r[t].emphasis = null, ht(r[t], i)) : r[t] = i), n && (r.emphasis = r.emphasis || {}, r.emphasis[t] = n, n.focus && (r.emphasis.focus = n.focus), n.blurScope && (r.emphasis.blurScope = n.blurScope));
  }
}
function Da(r) {
  Wt(r, "itemStyle"), Wt(r, "lineStyle"), Wt(r, "areaStyle"), Wt(r, "label"), Wt(r, "labelLine"), Wt(r, "upperLabel"), Wt(r, "edgeLabel");
}
function At(r, t) {
  var e = ao(r) && r[t], i = ao(e) && e.textStyle;
  if (i)
    for (var n = 0, a = Hd.length; n < a; n++) {
      var o = Hd[n];
      i.hasOwnProperty(o) && (e[o] = i[o]);
    }
}
function be(r) {
  r && (Da(r), At(r, "label"), r.emphasis && At(r.emphasis, "label"));
}
function gA(r) {
  if (ao(r)) {
    ju(r), Da(r), At(r, "label"), At(r, "upperLabel"), At(r, "edgeLabel"), r.emphasis && (At(r.emphasis, "label"), At(r.emphasis, "upperLabel"), At(r.emphasis, "edgeLabel"));
    var t = r.markPoint;
    t && (ju(t), be(t));
    var e = r.markLine;
    e && (ju(e), be(e));
    var i = r.markArea;
    i && be(i);
    var n = r.data;
    if (r.type === "graph") {
      n = n || r.nodes;
      var a = r.links || r.edges;
      if (a && !ne(a))
        for (var o = 0; o < a.length; o++)
          be(a[o]);
      A(r.categories, function(u) {
        Da(u);
      });
    }
    if (n && !ne(n))
      for (var o = 0; o < n.length; o++)
        be(n[o]);
    if (t = r.markPoint, t && t.data)
      for (var s = t.data, o = 0; o < s.length; o++)
        be(s[o]);
    if (e = r.markLine, e && e.data)
      for (var l = e.data, o = 0; o < l.length; o++)
        B(l[o]) ? (be(l[o][0]), be(l[o][1])) : be(l[o]);
    r.type === "gauge" ? (At(r, "axisLabel"), At(r, "title"), At(r, "detail")) : r.type === "treemap" ? (Wt(r.breadcrumb, "itemStyle"), A(r.levels, function(u) {
      Da(u);
    })) : r.type === "tree" && Da(r.leaves);
  }
}
function sr(r) {
  return B(r) ? r : r ? [r] : [];
}
function Fp(r) {
  return (B(r) ? r[0] : r) || {};
}
function mA(r, t) {
  Re(sr(r.series), function(i) {
    ao(i) && gA(i);
  });
  var e = ["xAxis", "yAxis", "radiusAxis", "angleAxis", "singleAxis", "parallelAxis", "radar"];
  t && e.push("valueAxis", "categoryAxis", "logAxis", "timeAxis"), Re(e, function(i) {
    Re(sr(r[i]), function(n) {
      n && (At(n, "axisLabel"), At(n.axisPointer, "label"));
    });
  }), Re(sr(r.parallel), function(i) {
    var n = i && i.parallelAxisDefault;
    At(n, "axisLabel"), At(n && n.axisPointer, "label");
  }), Re(sr(r.calendar), function(i) {
    Wt(i, "itemStyle"), At(i, "dayLabel"), At(i, "monthLabel"), At(i, "yearLabel");
  }), Re(sr(r.radar), function(i) {
    At(i, "name"), i.name && i.axisName == null && (i.axisName = i.name, delete i.name), i.nameGap != null && i.axisNameGap == null && (i.axisNameGap = i.nameGap, delete i.nameGap);
  }), Re(sr(r.geo), function(i) {
    ao(i) && (be(i), Re(sr(i.regions), function(n) {
      be(n);
    }));
  }), Re(sr(r.timeline), function(i) {
    be(i), Wt(i, "label"), Wt(i, "itemStyle"), Wt(i, "controlStyle", !0);
    var n = i.data;
    B(n) && A(n, function(a) {
      Y(a) && (Wt(a, "label"), Wt(a, "itemStyle"));
    });
  }), Re(sr(r.toolbox), function(i) {
    Wt(i, "iconStyle"), Re(i.feature, function(n) {
      Wt(n, "iconStyle");
    });
  }), At(Fp(r.axisPointer), "label"), At(Fp(r.tooltip).axisPointer, "label");
}
function yA(r, t) {
  for (var e = t.split(","), i = r, n = 0; n < e.length && (i = i && i[e[n]], i != null); n++)
    ;
  return i;
}
function _A(r, t, e, i) {
  for (var n = t.split(","), a = r, o, s = 0; s < n.length - 1; s++)
    o = n[s], a[o] == null && (a[o] = {}), a = a[o];
  a[n[s]] == null && (a[n[s]] = e);
}
function Vp(r) {
  r && A(bA, function(t) {
    t[0] in r && !(t[1] in r) && (r[t[1]] = r[t[0]]);
  });
}
var bA = [["x", "left"], ["y", "top"], ["x2", "right"], ["y2", "bottom"]], SA = ["grid", "geo", "parallel", "legend", "toolbox", "title", "visualMap", "dataZoom", "timeline"], Ju = [["borderRadius", "barBorderRadius"], ["borderColor", "barBorderColor"], ["borderWidth", "barBorderWidth"]];
function na(r) {
  var t = r && r.itemStyle;
  if (t)
    for (var e = 0; e < Ju.length; e++) {
      var i = Ju[e][1], n = Ju[e][0];
      t[i] != null && (t[n] = t[i]);
    }
}
function $p(r) {
  r && r.alignTo === "edge" && r.margin != null && r.edgeDistance == null && (r.edgeDistance = r.margin);
}
function Hp(r) {
  r && r.downplay && !r.blur && (r.blur = r.downplay);
}
function xA(r) {
  r && r.focusNodeAdjacency != null && (r.emphasis = r.emphasis || {}, r.emphasis.focus == null && (r.emphasis.focus = "adjacency"));
}
function P_(r, t) {
  if (r)
    for (var e = 0; e < r.length; e++)
      t(r[e]), r[e] && P_(r[e].children, t);
}
function R_(r, t) {
  mA(r, t), r.series = Bt(r.series), A(r.series, function(e) {
    if (Y(e)) {
      var i = e.type;
      if (i === "line")
        e.clipOverflow != null && (e.clip = e.clipOverflow);
      else if (i === "pie" || i === "gauge") {
        e.clockWise != null && (e.clockwise = e.clockWise), $p(e.label);
        var n = e.data;
        if (n && !ne(n))
          for (var a = 0; a < n.length; a++)
            $p(n[a]);
        e.hoverOffset != null && (e.emphasis = e.emphasis || {}, (e.emphasis.scaleSize = null) && (e.emphasis.scaleSize = e.hoverOffset));
      } else if (i === "gauge") {
        var o = yA(e, "pointer.color");
        o != null && _A(e, "itemStyle.color", o);
      } else if (i === "bar") {
        na(e), na(e.backgroundStyle), na(e.emphasis);
        var n = e.data;
        if (n && !ne(n))
          for (var a = 0; a < n.length; a++)
            typeof n[a] == "object" && (na(n[a]), na(n[a] && n[a].emphasis));
      } else if (i === "sunburst") {
        var s = e.highlightPolicy;
        s && (e.emphasis = e.emphasis || {}, e.emphasis.focus || (e.emphasis.focus = s)), Hp(e), P_(e.data, Hp);
      } else i === "graph" || i === "sankey" ? xA(e) : i === "map" && (e.mapType && !e.map && (e.map = e.mapType), e.mapLocation && ht(e, e.mapLocation));
      e.hoverAnimation != null && (e.emphasis = e.emphasis || {}, e.emphasis && e.emphasis.scale == null && (e.emphasis.scale = e.hoverAnimation)), Vp(e);
    }
  }), r.dataRange && (r.visualMap = r.dataRange), A(SA, function(e) {
    var i = r[e];
    i && (B(i) || (i = [i]), A(i, function(n) {
      Vp(n);
    }));
  });
}
function wA(r) {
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
  }), t.each(MA);
}
function MA(r) {
  A(r, function(t, e) {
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
            v = Zw(v, y), p = y;
            break;
          }
        }
      }
      return i[0] = v, i[1] = p, i;
    });
  });
}
var $l = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      this.data = t.data || (t.sourceFormat === Sr ? {} : []), this.sourceFormat = t.sourceFormat || C_, this.seriesLayoutBy = t.seriesLayoutBy || dr, this.startIndex = t.startIndex || 0, this.dimensionsDetectedCount = t.dimensionsDetectedCount, this.metaRawOption = t.metaRawOption;
      var e = this.dimensionsDefine = t.dimensionsDefine;
      if (e)
        for (var i = 0; i < e.length; i++) {
          var n = e[i];
          n.type == null && L_(this, i) === le.Must && (n.type = "ordinal");
        }
    }
    return r;
  }()
);
function sv(r) {
  return r instanceof $l;
}
function kf(r, t, e) {
  e = e || E_(r);
  var i = t.seriesLayoutBy, n = CA(r, e, i, t.sourceHeader, t.dimensions), a = new $l({
    data: r,
    sourceFormat: e,
    seriesLayoutBy: i,
    dimensionsDefine: n.dimensionsDefine,
    startIndex: n.startIndex,
    dimensionsDetectedCount: n.dimensionsDetectedCount,
    metaRawOption: q(t)
  });
  return a;
}
function k_(r) {
  return new $l({
    data: r,
    sourceFormat: ne(r) ? Hr : Ie
  });
}
function TA(r) {
  return new $l({
    data: r.data,
    sourceFormat: r.sourceFormat,
    seriesLayoutBy: r.seriesLayoutBy,
    dimensionsDefine: q(r.dimensionsDefine),
    startIndex: r.startIndex,
    dimensionsDetectedCount: r.dimensionsDetectedCount
  });
}
function E_(r) {
  var t = C_;
  if (ne(r))
    t = Hr;
  else if (B(r)) {
    r.length === 0 && (t = oe);
    for (var e = 0, i = r.length; e < i; e++) {
      var n = r[e];
      if (n != null) {
        if (B(n) || ne(n)) {
          t = oe;
          break;
        } else if (Y(n)) {
          t = nr;
          break;
        }
      }
    }
  } else if (Y(r)) {
    for (var a in r)
      if (Oi(r, a) && ie(r[a])) {
        t = Sr;
        break;
      }
  }
  return t;
}
function CA(r, t, e, i, n) {
  var a, o;
  if (!r)
    return {
      dimensionsDefine: Gp(n),
      startIndex: o,
      dimensionsDetectedCount: a
    };
  if (t === oe) {
    var s = r;
    i === "auto" || i == null ? Wp(function(u) {
      u != null && u !== "-" && (G(u) ? o == null && (o = 1) : o = 0);
    }, e, s, 10) : o = yt(i) ? i : i ? 1 : 0, !n && o === 1 && (n = [], Wp(function(u, h) {
      n[h] = u != null ? u + "" : "";
    }, e, s, 1 / 0)), a = n ? n.length : e === $n ? s.length : s[0] ? s[0].length : null;
  } else if (t === nr)
    n || (n = AA(r));
  else if (t === Sr)
    n || (n = [], A(r, function(u, h) {
      n.push(h);
    }));
  else if (t === Ie) {
    var l = vo(r[0]);
    a = B(l) && l.length || 1;
  }
  return {
    startIndex: o,
    dimensionsDefine: Gp(n),
    dimensionsDetectedCount: a
  };
}
function AA(r) {
  for (var t = 0, e; t < r.length && !(e = r[t++]); )
    ;
  if (e)
    return mt(e);
}
function Gp(r) {
  if (r) {
    var t = Q();
    return W(r, function(e, i) {
      e = Y(e) ? e : {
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
function Wp(r, t, e, i) {
  if (t === $n)
    for (var n = 0; n < e.length && n < i; n++)
      r(e[n] ? e[n][0] : null, n);
  else
    for (var a = e[0] || [], n = 0; n < a.length && n < i; n++)
      r(a[n], n);
}
function O_(r) {
  var t = r.sourceFormat;
  return t === nr || t === Sr;
}
var ui, hi, fi, Up, Yp, N_ = (
  /** @class */
  function() {
    function r(t, e) {
      var i = sv(t) ? t : k_(t);
      this._source = i;
      var n = this._data = i.data;
      i.sourceFormat === Hr && (this._offset = 0, this._dimSize = e, this._data = n), Yp(this, n, i);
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
      Yp = function(o, s, l) {
        var u = l.sourceFormat, h = l.seriesLayoutBy, f = l.startIndex, v = l.dimensionsDefine, c = Up[lv(u, h)];
        if (N(o, c), u === Hr)
          o.getItem = e, o.count = n, o.fillStorage = i;
        else {
          var d = B_(u, h);
          o.getItem = U(d, null, s, f, v);
          var p = z_(u, h);
          o.count = U(p, null, s, f, v);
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
      Up = (t = {}, t[oe + "_" + dr] = {
        pure: !0,
        appendData: a
      }, t[oe + "_" + $n] = {
        pure: !0,
        appendData: function() {
          throw new Error('Do not support appendData when set seriesLayoutBy: "row".');
        }
      }, t[nr] = {
        pure: !0,
        appendData: a
      }, t[Sr] = {
        pure: !0,
        appendData: function(o) {
          var s = this._data;
          A(o, function(l, u) {
            for (var h = s[u] || (s[u] = []), f = 0; f < (l || []).length; f++)
              h.push(l[f]);
          });
        }
      }, t[Ie] = {
        appendData: a
      }, t[Hr] = {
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
), Xp = function(r, t, e, i) {
  return r[i];
}, DA = (ui = {}, ui[oe + "_" + dr] = function(r, t, e, i) {
  return r[i + t];
}, ui[oe + "_" + $n] = function(r, t, e, i, n) {
  i += t;
  for (var a = n || [], o = r, s = 0; s < o.length; s++) {
    var l = o[s];
    a[s] = l ? l[i] : null;
  }
  return a;
}, ui[nr] = Xp, ui[Sr] = function(r, t, e, i, n) {
  for (var a = n || [], o = 0; o < e.length; o++) {
    var s = e[o].name, l = r[s];
    a[o] = l ? l[i] : null;
  }
  return a;
}, ui[Ie] = Xp, ui);
function B_(r, t) {
  var e = DA[lv(r, t)];
  return e;
}
var Zp = function(r, t, e) {
  return r.length;
}, LA = (hi = {}, hi[oe + "_" + dr] = function(r, t, e) {
  return Math.max(0, r.length - t);
}, hi[oe + "_" + $n] = function(r, t, e) {
  var i = r[0];
  return i ? Math.max(0, i.length - t) : 0;
}, hi[nr] = Zp, hi[Sr] = function(r, t, e) {
  var i = e[0].name, n = r[i];
  return n ? n.length : 0;
}, hi[Ie] = Zp, hi);
function z_(r, t) {
  var e = LA[lv(r, t)];
  return e;
}
var th = function(r, t, e) {
  return r[t];
}, IA = (fi = {}, fi[oe] = th, fi[nr] = function(r, t, e) {
  return r[e];
}, fi[Sr] = th, fi[Ie] = function(r, t, e) {
  var i = vo(r);
  return i instanceof Array ? i[t] : i;
}, fi[Hr] = th, fi);
function F_(r) {
  var t = IA[r];
  return t;
}
function lv(r, t) {
  return r === oe ? r + "_" + t : r;
}
function Rn(r, t, e) {
  if (r) {
    var i = r.getRawDataItem(t);
    if (i != null) {
      var n = r.getStore(), a = n.getSource().sourceFormat;
      if (e != null) {
        var o = r.getDimensionIndex(e), s = n.getDimensionProperty(o);
        return F_(a)(i, o, s);
      } else {
        var l = i;
        return a === Ie && (l = vo(i)), l;
      }
    }
  }
}
var PA = /\{@(.+?)\}/g, uv = (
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
      if (o && (l.value = o.interpolatedValue), n != null && B(l.value) && (l.value = l.value[n]), !a) {
        var u = s.getItemModel(t);
        a = u.get(e === "normal" ? ["label", "formatter"] : [e, "label", "formatter"]);
      }
      if (X(a))
        return l.status = e, l.dimensionIndex = n, a(l);
      if (G(a)) {
        var h = w_(a, l);
        return h.replace(PA, function(f, v) {
          var c = v.length, d = v;
          d.charAt(0) === "[" && d.charAt(c - 1) === "]" && (d = +d.slice(1, c - 1));
          var p = Rn(s, t, d);
          if (o && B(o.interpolatedValue)) {
            var g = s.getDimensionIndex(d);
            g >= 0 && (p = o.interpolatedValue[g]);
          }
          return p != null ? p + "" : "";
        });
      }
    }, r.prototype.getRawValue = function(t, e) {
      return Rn(this.getData(e), t);
    }, r.prototype.formatTooltip = function(t, e, i) {
    }, r;
  }()
);
function qp(r) {
  var t, e;
  return Y(r) ? r.type && (e = r) : t = r, {
    text: t,
    // markers: markers || markersExisting,
    frag: e
  };
}
function Va(r) {
  return new RA(r);
}
var RA = (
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
          if (B(p))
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
      Kp.reset(e, i, n, a), this._callingProgress = t, this._callingProgress({
        start: e,
        end: i,
        count: i - e,
        next: Kp.next
      }, this.context);
    }, r.prototype._doReset = function(t) {
      this._dueIndex = this._outputDueEnd = this._dueEnd = 0, this._settedOutputEnd = null;
      var e, i;
      !t && this._reset && (e = this._reset(this.context), e && e.progress && (i = e.forceFirstProgress, e = e.progress), B(e) && !e.length && (e = null)), this._progress = e, this._modBy = this._modDataCount = null;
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
), Kp = /* @__PURE__ */ function() {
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
function Dn(r, t) {
  var e = t && t.type;
  return e === "ordinal" ? r : (e === "time" && !yt(r) && r != null && r !== "-" && (r = +mr(r)), r == null || r === "" ? NaN : Number(r));
}
Q({
  number: function(r) {
    return parseFloat(r);
  },
  time: function(r) {
    return +mr(r);
  },
  trim: function(r) {
    return G(r) ? je(r) : r;
  }
});
var kA = (
  /** @class */
  function() {
    function r(t, e) {
      var i = t === "desc";
      this._resultLT = i ? 1 : -1, e == null && (e = i ? "min" : "max"), this._incomparable = e === "min" ? -1 / 0 : 1 / 0;
    }
    return r.prototype.evaluate = function(t, e) {
      var i = yt(t) ? t : Xs(t), n = yt(e) ? e : Xs(e), a = isNaN(i), o = isNaN(n);
      if (a && (i = this._incomparable), o && (n = this._incomparable), a && o) {
        var s = G(t), l = G(e);
        s && (i = l ? t : 0), l && (n = s ? e : 0);
      }
      return i < n ? this._resultLT : i > n ? -this._resultLT : 0;
    }, r;
  }()
), EA = (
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
      return Dn(t, e);
    }, r;
  }()
);
function OA(r, t) {
  var e = new EA(), i = r.data, n = e.sourceFormat = r.sourceFormat, a = r.startIndex, o = "";
  r.seriesLayoutBy !== dr && Jt(o);
  var s = [], l = {}, u = r.dimensionsDefine;
  if (u)
    A(u, function(p, g) {
      var m = p.name, y = {
        index: g,
        name: m,
        displayName: p.displayName
      };
      if (s.push(y), m != null) {
        var _ = "";
        Oi(l, m) && Jt(_), l[m] = y;
      }
    });
  else
    for (var h = 0; h < r.dimensionsDetectedCount; h++)
      s.push({
        index: h
      });
  var f = B_(n, dr);
  t.__isBuiltIn && (e.getRawDataItem = function(p) {
    return f(i, a, s, p);
  }, e.getRawData = U(NA, null, r)), e.cloneRawData = U(BA, null, r);
  var v = z_(n, dr);
  e.count = U(v, null, i, a, s);
  var c = F_(n);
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
  return e.getDimensionInfo = U(zA, null, s, l), e.cloneAllDimensionInfo = U(FA, null, s), e;
}
function NA(r) {
  var t = r.sourceFormat;
  if (!hv(t)) {
    var e = "";
    Jt(e);
  }
  return r.data;
}
function BA(r) {
  var t = r.sourceFormat, e = r.data;
  if (!hv(t)) {
    var i = "";
    Jt(i);
  }
  if (t === oe) {
    for (var n = [], a = 0, o = e.length; a < o; a++)
      n.push(e[a].slice());
    return n;
  } else if (t === nr) {
    for (var n = [], a = 0, o = e.length; a < o; a++)
      n.push(N({}, e[a]));
    return n;
  }
}
function zA(r, t, e) {
  if (e != null) {
    if (yt(e) || !isNaN(e) && !Oi(t, e))
      return r[e];
    if (Oi(t, e))
      return t[e];
  }
}
function FA(r) {
  return q(r);
}
var V_ = Q();
function VA(r) {
  r = q(r);
  var t = r.type, e = "";
  t || Jt(e);
  var i = t.split(":");
  i.length !== 2 && Jt(e);
  var n = !1;
  i[0] === "echarts" && (t = i[1], n = !0), r.__isBuiltIn = n, V_.set(t, r);
}
function $A(r, t, e) {
  var i = Bt(r), n = i.length, a = "";
  n || Jt(a);
  for (var o = 0, s = n; o < s; o++) {
    var l = i[o];
    t = HA(l, t), o !== s - 1 && (t.length = Math.max(t.length, 1));
  }
  return t;
}
function HA(r, t, e, i) {
  var n = "";
  t.length || Jt(n), Y(r) || Jt(n);
  var a = r.type, o = V_.get(a);
  o || Jt(n);
  var s = W(t, function(u) {
    return OA(u, o);
  }), l = Bt(o.transform({
    upstream: s[0],
    upstreamList: s,
    config: q(r.config)
  }));
  return W(l, function(u, h) {
    var f = "";
    Y(u) || Jt(f), u.data || Jt(f);
    var v = E_(u.data);
    hv(v) || Jt(f);
    var c, d = t[0];
    if (d && h === 0 && !u.dimensions) {
      var p = d.startIndex;
      p && (u.data = d.data.slice(0, p).concat(u.data)), c = {
        seriesLayoutBy: dr,
        sourceHeader: p,
        dimensions: d.metaRawOption.dimensions
      };
    } else
      c = {
        seriesLayoutBy: dr,
        sourceHeader: 0,
        dimensions: u.dimensions
      };
    return kf(u.data, c, null);
  });
}
function hv(r) {
  return r === oe || r === nr;
}
var Hl = "undefined", GA = typeof Uint32Array === Hl ? Array : Uint32Array, WA = typeof Uint16Array === Hl ? Array : Uint16Array, $_ = typeof Int32Array === Hl ? Array : Int32Array, Qp = typeof Float64Array === Hl ? Array : Float64Array, H_ = {
  float: Qp,
  int: $_,
  // Ordinal data type can be string or int
  ordinal: Array,
  number: Array,
  time: Qp
}, eh;
function Ji(r) {
  return r > 65535 ? GA : WA;
}
function tn() {
  return [1 / 0, -1 / 0];
}
function UA(r) {
  var t = r.constructor;
  return t === Array ? r.slice() : new t(r);
}
function jp(r, t, e, i, n) {
  var a = H_[e || "float"];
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
var Ef = (
  /** @class */
  function() {
    function r() {
      this._chunks = [], this._rawExtent = [], this._extent = [], this._count = 0, this._rawCount = 0, this._calcDimNameToIdx = Q();
    }
    return r.prototype.initData = function(t, e, i) {
      this._provider = t, this._chunks = [], this._indices = null, this.getRawIndex = this._getRawIdxIdentity;
      var n = t.getSource(), a = this.defaultDimValueGetter = eh[n.sourceFormat];
      this._dimValueGetter = i || a, this._rawExtent = [], O_(n), this._dimensions = W(e, function(o) {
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
      }, i.set(t, a), this._chunks[a] = new H_[e || "float"](this._rawCount), this._rawExtent[a] = tn(), a;
    }, r.prototype.collectOrdinalMeta = function(t, e) {
      var i = this._chunks[t], n = this._dimensions[t], a = this._rawExtent, o = n.ordinalOffset || 0, s = i.length;
      o === 0 && (a[t] = tn());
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
        jp(i, u, h.type, l, !0);
      }
      for (var f = [], v = s; v < l; v++)
        for (var c = v - s, d = 0; d < a; d++) {
          var h = n[d], p = eh.arrayRows.call(this, t[c] || f, h.property, c, d);
          i[d][v] = p;
          var g = o[d];
          p < g[0] && (g[0] = p), p > g[1] && (g[1] = p);
        }
      return this._rawCount = this._count = l, {
        start: s,
        end: l
      };
    }, r.prototype._initDataFromProvider = function(t, e, i) {
      for (var n = this._provider, a = this._chunks, o = this._dimensions, s = o.length, l = this._rawExtent, u = W(o, function(y) {
        return y.property;
      }), h = 0; h < s; h++) {
        var f = o[h];
        l[h] || (l[h] = tn()), jp(a, h, f.type, e, i);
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
        var i = Ji(this._rawCount);
        t = new i(this.count());
        for (var a = 0; a < t.length; a++)
          t[a] = a;
      }
      return t;
    }, r.prototype.filter = function(t, e) {
      if (!this._count)
        return this;
      for (var i = this.clone(), n = i.count(), a = Ji(i._rawCount), o = new a(n), s = [], l = t.length, u = 0, h = t[0], f = i._chunks, v = 0; v < n; v++) {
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
      var n = mt(t), a = n.length;
      if (!a)
        return this;
      var o = e.count(), s = Ji(e._rawCount), l = new s(o), u = 0, h = n[0], f = t[h][0], v = t[h][1], c = e._chunks, d = !1;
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
            for (var T = !0, w = e.getRawIndex(m), C = 0; C < a; C++) {
              var D = n[C], y = c[D][w];
              (y < t[D][0] || y > t[D][1]) && (T = !1);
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
        u[e[h]] = tn();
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
      var i = this.clone([t], !0), n = i._chunks, a = n[t], o = this.count(), s = 0, l = Math.floor(1 / e), u = this.getRawIndex(0), h, f, v, c = new (Ji(this._rawCount))(Math.min((Math.ceil(o / l) + 2) * 2, o));
      c[s++] = u;
      for (var d = 1; d < o - 1; d += l) {
        for (var p = Math.min(d + l, o - 1), g = Math.min(d + l * 2, o), m = (g + p) / 2, y = 0, _ = p; _ < g; _++) {
          var b = this.getRawIndex(_), x = a[b];
          isNaN(x) || (y += x);
        }
        y /= g - p;
        var S = d, w = Math.min(d + l, o), T = d - 1, C = a[u];
        h = -1, v = S;
        for (var D = -1, M = 0, _ = S; _ < w; _++) {
          var b = this.getRawIndex(_), x = a[b];
          if (isNaN(x)) {
            M++, D < 0 && (D = b);
            continue;
          }
          f = Math.abs((T - m) * (x - C) - (T - _) * (y - C)), f > h && (h = f, v = b);
        }
        M > 0 && M < w - S && (c[s++] = Math.min(D, v), v = Math.max(D, v)), c[s++] = v, u = v;
      }
      return c[s++] = this.getRawIndex(o - 1), i._count = s, i._indices = c, i.getRawIndex = this._getRawIdx, i;
    }, r.prototype.minmaxDownSample = function(t, e) {
      for (var i = this.clone([t], !0), n = i._chunks, a = Math.floor(1 / e), o = n[t], s = this.count(), l = new (Ji(this._rawCount))(Math.ceil(s / a) * 2), u = 0, h = 0; h < s; h += a) {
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
      for (var a = this.clone([t], !0), o = a._chunks, s = [], l = Math.floor(1 / e), u = o[t], h = this.count(), f = a._rawExtent[t] = tn(), v = new (Ji(this._rawCount))(Math.ceil(h / l)), c = 0, d = 0; d < h; d += l) {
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
      var e = this._chunks[t], i = tn();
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
      var i = new r(), n = this._chunks, a = t && On(t, function(s, l) {
        return s[l] = !0, s;
      }, {});
      if (a)
        for (var o = 0; o < n.length; o++)
          i._chunks[o] = a[o] ? UA(n[o]) : n[o];
      else
        i._chunks = n;
      return this._copyCommonProps(i), e || (i._indices = this._cloneIndices()), i._updateGetRawIdx(), i;
    }, r.prototype._copyCommonProps = function(t) {
      t._count = this._count, t._rawCount = this._rawCount, t._provider = this._provider, t._dimensions = this._dimensions, t._extent = q(this._extent), t._rawExtent = q(this._rawExtent);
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
        return Dn(e[a], this._dimensions[a]);
      }
      eh = {
        arrayRows: t,
        objectRows: function(e, i, n, a) {
          return Dn(e[i], this._dimensions[a]);
        },
        keyedColumns: t,
        original: function(e, i, n, a) {
          var o = e && (e.value == null ? e : e.value);
          return Dn(o instanceof Array ? o[a] : o, this._dimensions[a]);
        },
        typedArray: function(e, i, n, a) {
          return e[a];
        }
      };
    }(), r;
  }()
), YA = (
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
      if (Xo(t)) {
        var o = t, s = void 0, l = void 0, u = void 0;
        if (i) {
          var h = e[0];
          h.prepareSource(), u = h.getSource(), s = u.data, l = u.sourceFormat, a = [h._getVersionSign()];
        } else
          s = o.get("data", !0), l = ne(s) ? Hr : Ie, a = [];
        var f = this._getSourceMetaRawOption() || {}, v = u && u.metaRawOption || {}, c = j(f.seriesLayoutBy, v.seriesLayoutBy) || null, d = j(f.sourceHeader, v.sourceHeader), p = j(f.dimensions, v.dimensions), g = c !== v.seriesLayoutBy || !!d != !!v.sourceHeader || p;
        n = g ? [kf(s, {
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
          n = [kf(_, this._getSourceMetaRawOption(), null)], a = [];
        }
      }
      this._setLocalSource(n, a);
    }, r.prototype._applyTransform = function(t) {
      var e = this._sourceHost, i = e.get("transform", !0), n = e.get("fromTransformResult", !0);
      if (n != null) {
        var a = "";
        t.length !== 1 && Jp(a);
      }
      var o, s = [], l = [];
      return A(t, function(u) {
        u.prepareSource();
        var h = u.getSource(n || 0), f = "";
        n != null && !h && Jp(f), s.push(h), l.push(u._getVersionSign());
      }), i ? o = $A(i, s, {
        datasetIndex: e.componentIndex
      }) : n != null && (o = [TA(s[0])]), {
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
        Xo(this._sourceHost) && l ? s = l._innerGetDataStore(t, e, i) : (s = new Ef(), s.initData(new N_(e, t.length), t)), o[i] = s;
      }
      return s;
    }, r.prototype._getUpstreamSourceManagers = function() {
      var t = this._sourceHost;
      if (Xo(t)) {
        var e = D_(t);
        return e ? [e.getSourceManager()] : [];
      } else
        return W(JC(t), function(i) {
          return i.getSourceManager();
        });
    }, r.prototype._getSourceMetaRawOption = function() {
      var t = this._sourceHost, e, i, n;
      if (Xo(t))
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
function Xo(r) {
  return r.mainType === "series";
}
function Jp(r) {
  throw new Error(r);
}
var XA = "line-height:1";
function G_(r) {
  var t = r.lineHeight;
  return t == null ? XA : "line-height:" + jt(t + "") + "px";
}
function W_(r, t) {
  var e = r.color || "#6e7079", i = r.fontSize || 12, n = r.fontWeight || "400", a = r.color || "#464646", o = r.fontSize || 14, s = r.fontWeight || "900";
  return t === "html" ? {
    // eslint-disable-next-line max-len
    nameStyle: "font-size:" + jt(i + "") + "px;color:" + jt(e) + ";font-weight:" + jt(n + ""),
    // eslint-disable-next-line max-len
    valueStyle: "font-size:" + jt(o + "") + "px;color:" + jt(a) + ";font-weight:" + jt(s + "")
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
var ZA = [0, 10, 20, 30], qA = ["", `
`, `

`, `


`];
function Fi(r, t) {
  return t.type = r, t;
}
function Of(r) {
  return r.type === "section";
}
function U_(r) {
  return Of(r) ? KA : QA;
}
function Y_(r) {
  if (Of(r)) {
    var t = 0, e = r.blocks.length, i = e > 1 || e > 0 && !r.noHeader;
    return A(r.blocks, function(n) {
      var a = Y_(n);
      a >= t && (t = a + +(i && // 0 always can not be readable gap level.
      (!a || Of(n) && !n.noHeader)));
    }), t;
  }
  return 0;
}
function KA(r, t, e, i) {
  var n = t.noHeader, a = jA(Y_(t)), o = [], s = t.blocks || [];
  er(!s || B(s)), s = s || [];
  var l = r.orderMode;
  if (t.sortBlocks && l) {
    s = s.slice();
    var u = {
      valueAsc: "asc",
      valueDesc: "desc"
    };
    if (Oi(u, l)) {
      var h = new kA(u[l], null);
      s.sort(function(p, g) {
        return h.evaluate(p.sortParam, g.sortParam);
      });
    } else l === "seriesDesc" && s.reverse();
  }
  A(s, function(p, g) {
    var m = t.valueFormatter, y = U_(p)(
      // Inherit valueFormatter
      m ? N(N({}, r), {
        valueFormatter: m
      }) : r,
      p,
      g > 0 ? a.html : 0,
      i
    );
    y != null && o.push(y);
  });
  var f = r.renderMode === "richText" ? o.join(a.richText) : Nf(i, o.join(""), n ? e : a.html);
  if (n)
    return f;
  var v = Rf(t.header, "ordinal", r.useUTC), c = W_(i, r.renderMode).nameStyle, d = G_(i);
  return r.renderMode === "richText" ? X_(r, v, c) + a.richText + f : Nf(i, '<div style="' + c + ";" + d + ';">' + jt(v) + "</div>" + f, e);
}
function QA(r, t, e, i) {
  var n = r.renderMode, a = t.noName, o = t.noValue, s = !t.markerType, l = t.name, u = r.useUTC, h = t.valueFormatter || r.valueFormatter || function(b) {
    return b = B(b) ? b : [b], W(b, function(x, S) {
      return Rf(x, B(c) ? c[S] : c, u);
    });
  };
  if (!(a && o)) {
    var f = s ? "" : r.markupStyleCreator.makeTooltipMarker(t.markerType, t.markerColor || "#333", n), v = a ? "" : Rf(l, "ordinal", u), c = t.valueType, d = o ? [] : h(t.value, t.dataIndex), p = !s || !a, g = !s && a, m = W_(i, n), y = m.nameStyle, _ = m.valueStyle;
    return n === "richText" ? (s ? "" : f) + (a ? "" : X_(r, v, y)) + (o ? "" : eD(r, d, p, g, _)) : Nf(i, (s ? "" : f) + (a ? "" : JA(v, !s, y)) + (o ? "" : tD(d, p, g, _)), e);
  }
}
function tg(r, t, e, i, n, a) {
  if (r) {
    var o = U_(r), s = {
      useUTC: n,
      renderMode: e,
      orderMode: i,
      markupStyleCreator: t,
      valueFormatter: r.valueFormatter
    };
    return o(s, r, 0, a);
  }
}
function jA(r) {
  return {
    html: ZA[r],
    richText: qA[r]
  };
}
function Nf(r, t, e) {
  var i = '<div style="clear:both"></div>', n = "margin: " + e + "px 0 0", a = G_(r);
  return '<div style="' + n + ";" + a + ';">' + t + i + "</div>";
}
function JA(r, t, e) {
  var i = t ? "margin-left:2px" : "";
  return '<span style="' + e + ";" + i + '">' + jt(r) + "</span>";
}
function tD(r, t, e, i) {
  var n = e ? "10px" : "20px", a = t ? "float:right;margin-left:" + n : "";
  return r = B(r) ? r : [r], '<span style="' + a + ";" + i + '">' + W(r, function(o) {
    return jt(o);
  }).join("&nbsp;&nbsp;") + "</span>";
}
function X_(r, t, e) {
  return r.markupStyleCreator.wrapRichTextStyle(t, e);
}
function eD(r, t, e, i, n) {
  var a = [n], o = i ? 10 : 20;
  return e && a.push({
    padding: [0, 0, 0, o],
    align: "right"
  }), r.markupStyleCreator.wrapRichTextStyle(B(t) ? t.join("  ") : t, a);
}
function rD(r, t) {
  var e = r.getData().getItemVisual(t, "style"), i = e[r.visualDrawType];
  return Bi(i);
}
function Z_(r, t) {
  var e = r.get("padding");
  return e ?? (t === "richText" ? [8, 10] : 10);
}
var rh = (
  /** @class */
  function() {
    function r() {
      this.richTextStyles = {}, this._nextStyleNameId = T0();
    }
    return r.prototype._generateStyleName = function() {
      return "__EC_aUTo_" + this._nextStyleNameId++;
    }, r.prototype.makeTooltipMarker = function(t, e, i) {
      var n = i === "richText" ? this._generateStyleName() : null, a = WC({
        color: e,
        type: t,
        renderMode: i,
        markerId: n
      });
      return G(a) ? a : (this.richTextStyles[n] = a.style, a.content);
    }, r.prototype.wrapRichTextStyle = function(t, e) {
      var i = {};
      B(e) ? A(e, function(a) {
        return N(i, a);
      }) : N(i, e);
      var n = this._generateStyleName();
      return this.richTextStyles[n] = i, "{" + n + "|" + t + "}";
    }, r;
  }()
);
function iD(r) {
  var t = r.series, e = r.dataIndex, i = r.multipleSeries, n = t.getData(), a = n.mapDimensionsAll("defaultedTooltip"), o = a.length, s = t.getRawValue(e), l = B(s), u = rD(t, e), h, f, v, c;
  if (o > 1 || l && !o) {
    var d = nD(s, t, e, a, u);
    h = d.inlineValues, f = d.inlineValueTypes, v = d.blocks, c = d.inlineValues[0];
  } else if (o) {
    var p = n.getDimensionInfo(a[0]);
    c = h = Rn(n, e, a[0]), f = p.type;
  } else
    c = h = l ? s[0] : s;
  var g = Nc(t), m = g && t.name || "", y = n.getName(e), _ = i ? m : y;
  return Fi("section", {
    header: m,
    // When series name is not specified, do not show a header line with only '-'.
    // This case always happens in tooltip.trigger: 'item'.
    noHeader: i || !g,
    sortParam: c,
    blocks: [Fi("nameValue", {
      markerType: "item",
      markerColor: u,
      // Do not mix display seriesName and itemName in one tooltip,
      // which might confuses users.
      name: _,
      // name dimension might be auto assigned, where the name might
      // be not readable. So we check trim here.
      noName: !je(_),
      value: h,
      valueType: f,
      dataIndex: e
    })].concat(v || [])
  });
}
function nD(r, t, e, i, n) {
  var a = t.getData(), o = On(r, function(f, v, c) {
    var d = a.getDimensionInfo(c);
    return f = f || d && d.tooltip !== !1 && d.displayName != null;
  }, !1), s = [], l = [], u = [];
  i.length ? A(i, function(f) {
    h(Rn(a, e, f), f);
  }) : A(r, h);
  function h(f, v) {
    var c = a.getDimensionInfo(v);
    !c || c.otherDims.tooltip === !1 || (o ? u.push(Fi("nameValue", {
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
var Cr = _t();
function Zo(r, t) {
  return r.getName(t) || r.getId(t);
}
var aD = "__universalTransitionEnabled", ir = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e._selectedDataIndicesMap = {}, e;
    }
    return t.prototype.init = function(e, i, n) {
      this.seriesIndex = this.componentIndex, this.dataTask = Va({
        count: sD,
        reset: lD
      }), this.dataTask.context = {
        model: this
      }, this.mergeDefaultAndTheme(e, n);
      var a = Cr(this).sourceManager = new YA(this);
      a.prepareSource();
      var o = this.getInitialData(e, n);
      rg(o, this), this.dataTask.context.data = o, Cr(this).dataBeforeProcessed = o, eg(this), this._initSelectedMapFromData(o);
    }, t.prototype.mergeDefaultAndTheme = function(e, i) {
      var n = no(this), a = n ? xo(e) : {}, o = this.subType;
      ct.hasClass(o) && (o += "Series"), ot(e, i.getTheme().get(this.subType)), ot(e, this.getDefaultOption()), _f(e, "label", ["show"]), this.fillDataTextStyle(e.data), n && Pn(e, a, n);
    }, t.prototype.mergeOption = function(e, i) {
      e = ot(this.option, e, !0), this.fillDataTextStyle(e.data);
      var n = no(this);
      n && Pn(this.option, e, n);
      var a = Cr(this).sourceManager;
      a.dirty(), a.prepareSource();
      var o = this.getInitialData(e, i);
      rg(o, this), this.dataTask.dirty(), this.dataTask.context.data = o, Cr(this).dataBeforeProcessed = o, eg(this), this._initSelectedMapFromData(o);
    }, t.prototype.fillDataTextStyle = function(e) {
      if (e && !ne(e))
        for (var i = ["show"], n = 0; n < e.length; n++)
          e[n] && e[n].label && _f(e[n], "label", i);
    }, t.prototype.getInitialData = function(e, i) {
    }, t.prototype.appendData = function(e) {
      var i = this.getRawData();
      i.appendData(e.data);
    }, t.prototype.getData = function(e) {
      var i = Bf(this);
      if (i) {
        var n = i.context.data;
        return e == null || !n.getLinkedData ? n : n.getLinkedData(e);
      } else
        return Cr(this).data;
    }, t.prototype.getAllData = function() {
      var e = this.getData();
      return e && e.getLinkedDataAll ? e.getLinkedDataAll() : [{
        data: e
      }];
    }, t.prototype.setData = function(e) {
      var i = Bf(this);
      if (i) {
        var n = i.context;
        n.outputData = e, i !== this.dataTask && (n.data = e);
      }
      Cr(this).data = e;
    }, t.prototype.getEncode = function() {
      var e = this.get("encode", !0);
      if (e)
        return Q(e);
    }, t.prototype.getSourceManager = function() {
      return Cr(this).sourceManager;
    }, t.prototype.getSource = function() {
      return this.getSourceManager().getSource();
    }, t.prototype.getRawData = function() {
      return Cr(this).dataBeforeProcessed;
    }, t.prototype.getColorBy = function() {
      var e = this.get("colorBy");
      return e || "series";
    }, t.prototype.isColorBySeries = function() {
      return this.getColorBy() === "series";
    }, t.prototype.getBaseAxis = function() {
      var e = this.coordinateSystem;
      return e && e.getBaseAxis && e.getBaseAxis();
    }, t.prototype.formatTooltip = function(e, i, n) {
      return iD({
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
      var a = this.ecModel, o = nv.prototype.getColorFromPalette.call(this, e, i, n);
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
          var l = e[s], u = Zo(o, l);
          n[u] = !1, this._selectedDataIndicesMap[u] = -1;
        }
      }
    }, t.prototype.toggleSelect = function(e, i) {
      for (var n = [], a = 0; a < e.length; a++)
        n[0] = e[a], this.isSelected(e[a], i) ? this.unselect(n, i) : this.select(n, i);
    }, t.prototype.getSelectedDataIndices = function() {
      if (this.option.selectedMap === "all")
        return [].slice.call(this.getData().getIndices());
      for (var e = this._selectedDataIndicesMap, i = mt(e), n = [], a = 0; a < i.length; a++) {
        var o = e[i[a]];
        o >= 0 && n.push(o);
      }
      return n;
    }, t.prototype.isSelected = function(e, i) {
      var n = this.option.selectedMap;
      if (!n)
        return !1;
      var a = this.getData(i);
      return (n === "all" || n[Zo(a, e)]) && !a.getItemModel(e).get(["select", "disabled"]);
    }, t.prototype.isUniversalTransitionEnabled = function() {
      if (this[aD])
        return !0;
      var e = this.option.universalTransition;
      return e ? e === !0 ? !0 : e && e.enabled : !1;
    }, t.prototype._innerSelect = function(e, i) {
      var n, a, o = this.option, s = o.selectedMode, l = i.length;
      if (!(!s || !l)) {
        if (s === "series")
          o.selectedMap = "all";
        else if (s === "multiple") {
          Y(o.selectedMap) || (o.selectedMap = {});
          for (var u = o.selectedMap, h = 0; h < l; h++) {
            var f = i[h], v = Zo(e, f);
            u[v] = !0, this._selectedDataIndicesMap[v] = e.getRawIndex(f);
          }
        } else if (s === "single" || s === !0) {
          var c = i[l - 1], v = Zo(e, c);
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
      return ct.registerClass(e);
    }, t.protoInitialize = function() {
      var e = t.prototype;
      e.type = "series.__base__", e.seriesIndex = 0, e.ignoreStyleOnData = !1, e.hasSymbolVisual = !1, e.defaultSymbol = "circle", e.visualStyleAccessPath = "itemStyle", e.visualDrawType = "fill";
    }(), t;
  }(ct)
);
He(ir, uv);
He(ir, nv);
R0(ir, ct);
function eg(r) {
  var t = r.name;
  Nc(r) || (r.name = oD(r) || t);
}
function oD(r) {
  var t = r.getRawData(), e = t.mapDimensionsAll("seriesName"), i = [];
  return A(e, function(n) {
    var a = t.getDimensionInfo(n);
    a.displayName && i.push(a.displayName);
  }), i.join(" ");
}
function sD(r) {
  return r.model.getRawData().count();
}
function lD(r) {
  var t = r.model;
  return t.setData(t.getRawData().cloneShallow()), uD;
}
function uD(r, t) {
  t.outputData && r.end > t.outputData.count() && t.model.getRawData().cloneShallow(t.outputData);
}
function rg(r, t) {
  A(Rx(r.CHANGABLE_METHODS, r.DOWNSAMPLE_METHODS), function(e) {
    r.wrapMethod(e, pt(hD, t));
  });
}
function hD(r, t) {
  var e = Bf(r);
  return e && e.setOutputEnd((t || this).count()), t;
}
function Bf(r) {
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
var ve = (
  /** @class */
  function() {
    function r() {
      this.group = new St(), this.uid = Ol("viewComponent");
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
zc(ve);
Ml(ve);
function fv() {
  var r = _t();
  return function(t) {
    var e = r(t), i = t.pipelineContext, n = !!e.large, a = !!e.progressiveRender, o = e.large = !!(i && i.large), s = e.progressiveRender = !!(i && i.progressiveRender);
    return (n !== o || a !== s) && "reset";
  };
}
var q_ = _t(), fD = fv(), $e = (
  /** @class */
  function() {
    function r() {
      this.group = new St(), this.uid = Ol("viewChart"), this.renderTask = Va({
        plan: cD,
        reset: vD
      }), this.renderTask.context = {
        view: this
      };
    }
    return r.prototype.init = function(t, e) {
    }, r.prototype.render = function(t, e, i, n) {
    }, r.prototype.highlight = function(t, e, i, n) {
      var a = t.getData(n && n.dataType);
      a && ng(a, n, "emphasis");
    }, r.prototype.downplay = function(t, e, i, n) {
      var a = t.getData(n && n.dataType);
      a && ng(a, n, "normal");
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
      _o(this.group, t);
    }, r.markUpdateMethod = function(t, e) {
      q_(t).updateMethod = e;
    }, r.protoInitialize = function() {
      var t = r.prototype;
      t.type = "chart";
    }(), r;
  }()
);
function ig(r, t, e) {
  r && Cf(r) && (t === "emphasis" ? Ja : to)(r, e);
}
function ng(r, t, e) {
  var i = Ni(r, t), n = t && t.highlightKey != null ? IT(t.highlightKey) : null;
  i != null ? A(Bt(i), function(a) {
    ig(r.getItemGraphicEl(a), e, n);
  }) : r.eachItemGraphicEl(function(a) {
    ig(a, e, n);
  });
}
zc($e);
Ml($e);
function cD(r) {
  return fD(r.model);
}
function vD(r) {
  var t = r.model, e = r.ecModel, i = r.api, n = r.payload, a = t.pipelineContext.progressiveRender, o = r.view, s = n && q_(n).updateMethod, l = a ? "incrementalPrepareRender" : s && o[s] ? s : "render";
  return l !== "render" && o[l](t, e, i, n), dD[l];
}
var dD = {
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
}, rl = "\0__throttleOriginMethod", ag = "\0__throttleRate", og = "\0__throttleType";
function cv(r, t, e) {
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
function Gl(r, t, e, i) {
  var n = r[t];
  if (n) {
    var a = n[rl] || n, o = n[og], s = n[ag];
    if (s !== e || o !== i) {
      if (e == null || !i)
        return r[t] = a;
      n = r[t] = cv(a, e, i === "debounce"), n[rl] = a, n[og] = i, n[ag] = e;
    }
    return n;
  }
}
function il(r, t) {
  var e = r[t];
  e && e[rl] && (e.clear && e.clear(), r[t] = e[rl]);
}
var sg = _t(), lg = {
  itemStyle: ja(h_, !0),
  lineStyle: ja(u_, !0)
}, pD = {
  lineStyle: "stroke",
  itemStyle: "fill"
};
function K_(r, t) {
  var e = r.visualStyleMapper || lg[t];
  return e || (console.warn("Unknown style type '" + t + "'."), lg.itemStyle);
}
function Q_(r, t) {
  var e = r.visualDrawType || pD[t];
  return e || (console.warn("Unknown style type '" + t + "'."), "fill");
}
var gD = {
  createOnAllSeries: !0,
  performRawSeries: !0,
  reset: function(r, t) {
    var e = r.getData(), i = r.visualStyleAccessPath || "itemStyle", n = r.getModel(i), a = K_(r, i), o = a(n), s = n.getShallow("decal");
    s && (e.setVisual("decal", s), s.dirty = !0);
    var l = Q_(r, i), u = o[l], h = X(u) ? u : null, f = o.fill === "auto" || o.stroke === "auto";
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
          var p = r.getDataParams(d), g = N({}, o);
          g[l] = h(p), c.setItemVisual(d, "style", g);
        }
      };
  }
}, aa = new Tt(), mD = {
  createOnAllSeries: !0,
  performRawSeries: !0,
  reset: function(r, t) {
    if (!(r.ignoreStyleOnData || t.isSeriesFiltered(r))) {
      var e = r.getData(), i = r.visualStyleAccessPath || "itemStyle", n = K_(r, i), a = e.getVisual("drawType");
      return {
        dataEach: e.hasItemOption ? function(o, s) {
          var l = o.getRawDataItem(s);
          if (l && l[i]) {
            aa.option = l[i];
            var u = n(aa), h = o.ensureUniqueItemVisual(s, "style");
            N(h, u), aa.option.decal && (o.setItemVisual(s, "decal", aa.option.decal), aa.option.decal.dirty = !0), a in u && o.setItemVisual(s, "colorFromPalette", !1);
          }
        } : null
      };
    }
  }
}, yD = {
  performRawSeries: !0,
  overallReset: function(r) {
    var t = Q();
    r.eachSeries(function(e) {
      var i = e.getColorBy();
      if (!e.isColorBySeries()) {
        var n = e.type + "-" + i, a = t.get(n);
        a || (a = {}, t.set(n, a)), sg(e).scope = a;
      }
    }), r.eachSeries(function(e) {
      if (!(e.isColorBySeries() || r.isSeriesFiltered(e))) {
        var i = e.getRawData(), n = {}, a = e.getData(), o = sg(e).scope, s = e.visualStyleAccessPath || "itemStyle", l = Q_(e, s);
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
}, qo = Math.PI;
function _D(r, t) {
  t = t || {}, ht(t, {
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
  var e = new St(), i = new bt({
    style: {
      fill: t.maskColor
    },
    zlevel: t.zlevel,
    z: 1e4
  });
  e.add(i);
  var n = new It({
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
  }), a = new bt({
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
  return t.showSpinner && (o = new Rl({
    shape: {
      startAngle: -qo / 2,
      endAngle: -qo / 2 + 0.1,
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
    endAngle: qo * 3 / 2
  }).start("circularInOut"), o.animateShape(!0).when(1e3, {
    startAngle: qo * 3 / 2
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
var j_ = (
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
      A(this._allHandlers, function(n) {
        var a = t.get(n.uid) || t.set(n.uid, {}), o = "";
        er(!(n.reset && n.overallReset), o), n.reset && this._createSeriesStageTask(n, a, e, i), n.overallReset && this._createOverallStageTask(n, a, e, i);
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
      A(t, function(l, u) {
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
        var v = f.uid, c = s.set(v, o && o.get(v) || Va({
          plan: MD,
          reset: TD,
          count: AD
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
      var a = this, o = e.overallTask = e.overallTask || Va({
        reset: bD
      });
      o.context = {
        ecModel: i,
        api: n,
        overallReset: t.overallReset,
        scheduler: a
      };
      var s = o.agentStubMap, l = o.agentStubMap = Q(), u = t.seriesType, h = t.getTargetSeries, f = !0, v = !1, c = "";
      er(!t.createOnAllSeries, c), u ? i.eachRawSeriesByType(u, d) : h ? h(i, n).each(d) : (f = !1, A(i.getSeries(), d));
      function d(p) {
        var g = p.uid, m = l.set(g, s && s.get(g) || // When the result of `getTargetSeries` changed, the overallTask
        // should be set as dirty and re-performed.
        (v = !0, Va({
          reset: SD,
          onDirty: wD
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
        seriesType: DD(t)
      }), t.uid = Ol("stageHandler"), e && (t.visualType = e), t;
    }, r;
  }()
);
function bD(r) {
  r.overallReset(r.ecModel, r.api, r.payload);
}
function SD(r) {
  return r.overallProgress && xD;
}
function xD() {
  this.agent.dirty(), this.getDownstream().dirty();
}
function wD() {
  this.agent && this.agent.dirty();
}
function MD(r) {
  return r.plan ? r.plan(r.model, r.ecModel, r.api, r.payload) : null;
}
function TD(r) {
  r.useClearVisual && r.data.clearAllVisual();
  var t = r.resetDefines = Bt(r.reset(r.model, r.ecModel, r.api, r.payload));
  return t.length > 1 ? W(t, function(e, i) {
    return J_(i);
  }) : CD;
}
var CD = J_(0);
function J_(r) {
  return function(t, e) {
    var i = e.data, n = e.resetDefines[r];
    if (n && n.dataEach)
      for (var a = t.start; a < t.end; a++)
        n.dataEach(i, a);
    else n && n.progress && n.progress(t, i);
  };
}
function AD(r) {
  return r.data.count();
}
function DD(r) {
  nl = null;
  try {
    r(oo, t1);
  } catch {
  }
  return nl;
}
var oo = {}, t1 = {}, nl;
e1(oo, av);
e1(t1, I_);
oo.eachSeriesByType = oo.eachRawSeriesByType = function(r) {
  nl = r;
};
oo.eachComponent = function(r) {
  r.mainType === "series" && r.subType && (nl = r.subType);
};
function e1(r, t) {
  for (var e in t.prototype)
    r[e] = Ut;
}
var ug = ["#37A2DA", "#32C5E9", "#67E0E3", "#9FE6B8", "#FFDB5C", "#ff9f7f", "#fb7293", "#E062AE", "#E690D1", "#e7bcf3", "#9d96f5", "#8378EA", "#96BFFF"];
const LD = {
  color: ug,
  colorLayer: [["#37A2DA", "#ffd85c", "#fd7b5f"], ["#37A2DA", "#67E0E3", "#FFDB5C", "#ff9f7f", "#E062AE", "#9d96f5"], ["#37A2DA", "#32C5E9", "#9FE6B8", "#FFDB5C", "#ff9f7f", "#fb7293", "#e7bcf3", "#8378EA", "#96BFFF"], ug]
};
var Ht = "#B9B8CE", hg = "#100C2A", Ko = function() {
  return {
    axisLine: {
      lineStyle: {
        color: Ht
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
}, fg = ["#4992ff", "#7cffb2", "#fddd60", "#ff6e76", "#58d9f9", "#05c091", "#ff8a45", "#8d48e3", "#dd79ff"], r1 = {
  darkMode: !0,
  color: fg,
  backgroundColor: hg,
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
      color: Ht
    },
    pageTextStyle: {
      color: Ht
    }
  },
  textStyle: {
    color: Ht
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
      borderColor: Ht
    }
  },
  dataZoom: {
    borderColor: "#71708A",
    textStyle: {
      color: Ht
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
      color: Ht
    }
  },
  timeline: {
    lineStyle: {
      color: Ht
    },
    label: {
      color: Ht
    },
    controlStyle: {
      color: Ht,
      borderColor: Ht
    }
  },
  calendar: {
    itemStyle: {
      color: hg
    },
    dayLabel: {
      color: Ht
    },
    monthLabel: {
      color: Ht
    },
    yearLabel: {
      color: Ht
    }
  },
  timeAxis: Ko(),
  logAxis: Ko(),
  valueAxis: Ko(),
  categoryAxis: Ko(),
  line: {
    symbol: "circle"
  },
  graph: {
    color: fg
  },
  gauge: {
    title: {
      color: Ht
    },
    axisLine: {
      lineStyle: {
        color: [[1, "rgba(207,212,219,0.2)"]]
      }
    },
    axisLabel: {
      color: Ht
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
r1.categoryAxis.splitLine.show = !1;
var ID = (
  /** @class */
  function() {
    function r() {
    }
    return r.prototype.normalizeQuery = function(t) {
      var e = {}, i = {}, n = {};
      if (G(t)) {
        var a = tr(t);
        e.mainType = a.main || null, e.subType = a.sub || null;
      } else {
        var o = ["Index", "Name", "Id"], s = {
          name: 1,
          dataIndex: 1,
          dataType: 1
        };
        A(t, function(l, u) {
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
), zf = ["symbol", "symbolSize", "symbolRotate", "symbolOffset"], cg = zf.concat(["symbolKeepAspect"]), PD = {
  createOnAllSeries: !0,
  // For legend.
  performRawSeries: !0,
  reset: function(r, t) {
    var e = r.getData();
    if (r.legendIcon && e.setVisual("legendIcon", r.legendIcon), !r.hasSymbolVisual)
      return;
    for (var i = {}, n = {}, a = !1, o = 0; o < zf.length; o++) {
      var s = zf[o], l = r.get(s);
      X(l) ? (a = !0, n[s] = l) : i[s] = l;
    }
    if (i.symbol = i.symbol || r.defaultSymbol, e.setVisual(N({
      legendIcon: r.legendIcon || i.symbol,
      symbolKeepAspect: r.get("symbolKeepAspect")
    }, i)), t.isSeriesFiltered(r))
      return;
    var u = mt(n);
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
}, RD = {
  createOnAllSeries: !0,
  // For legend.
  performRawSeries: !0,
  reset: function(r, t) {
    if (!r.hasSymbolVisual || t.isSeriesFiltered(r))
      return;
    var e = r.getData();
    function i(n, a) {
      for (var o = n.getItemModel(a), s = 0; s < cg.length; s++) {
        var l = cg[s], u = o.getShallow(l, !0);
        u != null && n.setItemVisual(a, l, u);
      }
    }
    return {
      dataEach: e.hasItemOption ? i : null
    };
  }
};
function i1(r, t, e) {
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
function Wl(r, t) {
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
function kD(r, t, e, i) {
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
function en(r, t, e, i, n) {
  var a = r + t;
  e.isSilent(a) || i.eachComponent({
    mainType: "series",
    subType: "pie"
  }, function(o) {
    for (var s = o.seriesIndex, l = o.option.selectedMap, u = n.selected, h = 0; h < u.length; h++)
      if (u[h].seriesIndex === s) {
        var f = o.getData(), v = Ni(f, n.fromActionPayload);
        e.trigger(a, {
          type: a,
          seriesId: o.id,
          name: B(v) ? f.getName(v[0]) : f.getName(v),
          selected: G(l) ? l : N({}, l)
        });
      }
  });
}
function ED(r, t, e) {
  r.on("selectchanged", function(i) {
    var n = e.getModel();
    i.isFromClick ? (en("map", "selectchanged", t, n, i), en("pie", "selectchanged", t, n, i)) : i.fromAction === "select" ? (en("map", "selected", t, n, i), en("pie", "selected", t, n, i)) : i.fromAction === "unselect" && (en("map", "unselected", t, n, i), en("pie", "unselected", t, n, i));
  });
}
function gn(r, t, e) {
  for (var i; r && !(t(r) && (i = r, e)); )
    r = r.__hostTarget || r.parent;
  return i;
}
var OD = Math.round(Math.random() * 9), ND = typeof Object.defineProperty == "function", BD = function() {
  function r() {
    this._id = "__ec_inner_" + OD++;
  }
  return r.prototype.get = function(t) {
    return this._guard(t)[this._id];
  }, r.prototype.set = function(t, e) {
    var i = this._guard(t);
    return ND ? Object.defineProperty(i, this._id, {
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
}(), zD = vt.extend({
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
}), FD = vt.extend({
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
}), VD = vt.extend({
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
}), $D = vt.extend({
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
}), HD = {
  line: yr,
  rect: bt,
  roundRect: bt,
  square: bt,
  circle: Il,
  diamond: FD,
  pin: VD,
  arrow: $D,
  triangle: zD
}, GD = {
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
}, al = {};
A(HD, function(r, t) {
  al[t] = new r();
});
var WD = vt.extend({
  type: "symbol",
  shape: {
    symbolType: "",
    x: 0,
    y: 0,
    width: 0,
    height: 0
  },
  calculateTextPosition: function(r, t, e) {
    var i = Us(r, t, e), n = this.shape;
    return n && n.symbolType === "pin" && t.position === "inside" && (i.y = e.y + e.height * 0.4), i;
  },
  buildPath: function(r, t, e) {
    var i = t.symbolType;
    if (i !== "none") {
      var n = al[i];
      n || (i = "rect", n = al[i]), GD[i](t.x, t.y, t.width, t.height, n.shape), n.buildPath(r, n.shape, e);
    }
  }
});
function UD(r, t) {
  if (this.type !== "image") {
    var e = this.style;
    this.__isEmptyBrush ? (e.stroke = r, e.fill = t || "#fff", e.lineWidth = 2) : this.shape.symbolType === "line" ? e.stroke = r : e.fill = r, this.markRedraw();
  }
}
function De(r, t, e, i, n, a, o) {
  var s = r.indexOf("empty") === 0;
  s && (r = r.substr(5, 1).toLowerCase() + r.substr(6));
  var l;
  return r.indexOf("image://") === 0 ? l = i_(r.slice(8), new ut(t, e, i, n), o ? "center" : "cover") : r.indexOf("path://") === 0 ? l = qc(r.slice(7), {}, new ut(t, e, i, n), o ? "center" : "cover") : l = new WD({
    shape: {
      symbolType: r,
      x: t,
      y: e,
      width: i,
      height: n
    }
  }), l.__isEmptyBrush = s, l.setColor = UD, a && l.setColor(a), l;
}
function vv(r) {
  return B(r) || (r = [+r, +r]), [r[0] || 0, r[1] || 0];
}
function Ul(r, t) {
  if (r != null)
    return B(r) || (r = [r, r]), [wt(r[0], t[0]) || 0, wt(j(r[1], r[0]), t[1]) || 0];
}
function xi(r) {
  return isFinite(r);
}
function YD(r, t, e) {
  var i = t.x == null ? 0 : t.x, n = t.x2 == null ? 1 : t.x2, a = t.y == null ? 0 : t.y, o = t.y2 == null ? 0 : t.y2;
  t.global || (i = i * e.width + e.x, n = n * e.width + e.x, a = a * e.height + e.y, o = o * e.height + e.y), i = xi(i) ? i : 0, n = xi(n) ? n : 1, a = xi(a) ? a : 0, o = xi(o) ? o : 0;
  var s = r.createLinearGradient(i, a, n, o);
  return s;
}
function XD(r, t, e) {
  var i = e.width, n = e.height, a = Math.min(i, n), o = t.x == null ? 0.5 : t.x, s = t.y == null ? 0.5 : t.y, l = t.r == null ? 0.5 : t.r;
  t.global || (o = o * i + e.x, s = s * n + e.y, l = l * a), o = xi(o) ? o : 0.5, s = xi(s) ? s : 0.5, l = l >= 0 && xi(l) ? l : 0.5;
  var u = r.createRadialGradient(o, s, 0, o, s, l);
  return u;
}
function Ff(r, t, e) {
  for (var i = t.type === "radial" ? XD(r, t, e) : YD(r, t, e), n = t.colorStops, a = 0; a < n.length; a++)
    i.addColorStop(n[a].offset, n[a].color);
  return i;
}
function ZD(r, t) {
  if (r === t || !r && !t)
    return !1;
  if (!r || !t || r.length !== t.length)
    return !0;
  for (var e = 0; e < r.length; e++)
    if (r[e] !== t[e])
      return !0;
  return !1;
}
function Qo(r) {
  return parseInt(r, 10);
}
function jo(r, t, e) {
  var i = ["width", "height"][t], n = ["clientWidth", "clientHeight"][t], a = ["paddingLeft", "paddingTop"][t], o = ["paddingRight", "paddingBottom"][t];
  if (e[i] != null && e[i] !== "auto")
    return parseFloat(e[i]);
  var s = document.defaultView.getComputedStyle(r);
  return (r[n] || Qo(s[i]) || Qo(r.style[i])) - (Qo(s[a]) || 0) - (Qo(s[o]) || 0) | 0;
}
function qD(r, t) {
  return !r || r === "solid" || !(t > 0) ? null : r === "dashed" ? [4 * t, 2 * t] : r === "dotted" ? [t] : yt(r) ? [r] : B(r) ? r : null;
}
function n1(r) {
  var t = r.style, e = t.lineDash && t.lineWidth > 0 && qD(t.lineDash, t.lineWidth), i = t.lineDashOffset;
  if (e) {
    var n = t.strokeNoScale && r.getLineScale ? r.getLineScale() : 1;
    n && n !== 1 && (e = W(e, function(a) {
      return a / n;
    }), i /= n);
  }
  return [e, i];
}
var KD = new Wr(!0);
function ol(r) {
  var t = r.stroke;
  return !(t == null || t === "none" || !(r.lineWidth > 0));
}
function vg(r) {
  return typeof r == "string" && r !== "none";
}
function sl(r) {
  var t = r.fill;
  return t != null && t !== "none";
}
function dg(r, t) {
  if (t.fillOpacity != null && t.fillOpacity !== 1) {
    var e = r.globalAlpha;
    r.globalAlpha = t.fillOpacity * t.opacity, r.fill(), r.globalAlpha = e;
  } else
    r.fill();
}
function pg(r, t) {
  if (t.strokeOpacity != null && t.strokeOpacity !== 1) {
    var e = r.globalAlpha;
    r.globalAlpha = t.strokeOpacity * t.opacity, r.stroke(), r.globalAlpha = e;
  } else
    r.stroke();
}
function Vf(r, t, e) {
  var i = k0(t.image, t.__image, e);
  if (Tl(i)) {
    var n = r.createPattern(i, t.repeat || "repeat");
    if (typeof DOMMatrix == "function" && n && n.setTransform) {
      var a = new DOMMatrix();
      a.translateSelf(t.x || 0, t.y || 0), a.rotateSelf(0, 0, (t.rotation || 0) * kx), a.scaleSelf(t.scaleX || 1, t.scaleY || 1), n.setTransform(a);
    }
    return n;
  }
}
function QD(r, t, e, i) {
  var n, a = ol(e), o = sl(e), s = e.strokePercent, l = s < 1, u = !t.path;
  (!t.silent || l) && u && t.createPathProxy();
  var h = t.path || KD, f = t.__dirty;
  if (!i) {
    var v = e.fill, c = e.stroke, d = o && !!v.colorStops, p = a && !!c.colorStops, g = o && !!v.image, m = a && !!c.image, y = void 0, _ = void 0, b = void 0, x = void 0, S = void 0;
    (d || p) && (S = t.getBoundingRect()), d && (y = f ? Ff(r, v, S) : t.__canvasFillGradient, t.__canvasFillGradient = y), p && (_ = f ? Ff(r, c, S) : t.__canvasStrokeGradient, t.__canvasStrokeGradient = _), g && (b = f || !t.__canvasFillPattern ? Vf(r, v, t) : t.__canvasFillPattern, t.__canvasFillPattern = b), m && (x = f || !t.__canvasStrokePattern ? Vf(r, c, t) : t.__canvasStrokePattern, t.__canvasStrokePattern = b), d ? r.fillStyle = y : g && (b ? r.fillStyle = b : o = !1), p ? r.strokeStyle = _ : m && (x ? r.strokeStyle = x : a = !1);
  }
  var w = t.getGlobalScale();
  h.setScale(w[0], w[1], t.segmentIgnoreThreshold);
  var T, C;
  r.setLineDash && e.lineDash && (n = n1(t), T = n[0], C = n[1]);
  var D = !0;
  (u || f & un) && (h.setDPR(r.dpr), l ? h.setContext(null) : (h.setContext(r), D = !1), h.reset(), t.buildPath(h, t.shape, i), h.toStatic(), t.pathUpdated()), D && h.rebuildPath(r, l ? s : 1), T && (r.setLineDash(T), r.lineDashOffset = C), i || (e.strokeFirst ? (a && pg(r, e), o && dg(r, e)) : (o && dg(r, e), a && pg(r, e))), T && r.setLineDash([]);
}
function jD(r, t, e) {
  var i = t.__image = k0(e.image, t.__image, t, t.onload);
  if (!(!i || !Tl(i))) {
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
function JD(r, t, e) {
  var i, n = e.text;
  if (n != null && (n += ""), n) {
    r.font = e.font || ki, r.textAlign = e.textAlign, r.textBaseline = e.textBaseline;
    var a = void 0, o = void 0;
    r.setLineDash && e.lineDash && (i = n1(t), a = i[0], o = i[1]), a && (r.setLineDash(a), r.lineDashOffset = o), e.strokeFirst ? (ol(e) && r.strokeText(n, e.x, e.y), sl(e) && r.fillText(n, e.x, e.y)) : (sl(e) && r.fillText(n, e.x, e.y), ol(e) && r.strokeText(n, e.x, e.y)), a && r.setLineDash([]);
  }
}
var gg = ["shadowBlur", "shadowOffsetX", "shadowOffsetY"], mg = [
  ["lineCap", "butt"],
  ["lineJoin", "miter"],
  ["miterLimit", 10]
];
function a1(r, t, e, i, n) {
  var a = !1;
  if (!i && (e = e || {}, t === e))
    return !1;
  if (i || t.opacity !== e.opacity) {
    ee(r, n), a = !0;
    var o = Math.max(Math.min(t.opacity, 1), 0);
    r.globalAlpha = isNaN(o) ? Di.opacity : o;
  }
  (i || t.blend !== e.blend) && (a || (ee(r, n), a = !0), r.globalCompositeOperation = t.blend || Di.blend);
  for (var s = 0; s < gg.length; s++) {
    var l = gg[s];
    (i || t[l] !== e[l]) && (a || (ee(r, n), a = !0), r[l] = r.dpr * (t[l] || 0));
  }
  return (i || t.shadowColor !== e.shadowColor) && (a || (ee(r, n), a = !0), r.shadowColor = t.shadowColor || Di.shadowColor), a;
}
function yg(r, t, e, i, n) {
  var a = so(t, n.inHover), o = i ? null : e && so(e, n.inHover) || {};
  if (a === o)
    return !1;
  var s = a1(r, a, o, i, n);
  if ((i || a.fill !== o.fill) && (s || (ee(r, n), s = !0), vg(a.fill) && (r.fillStyle = a.fill)), (i || a.stroke !== o.stroke) && (s || (ee(r, n), s = !0), vg(a.stroke) && (r.strokeStyle = a.stroke)), (i || a.opacity !== o.opacity) && (s || (ee(r, n), s = !0), r.globalAlpha = a.opacity == null ? 1 : a.opacity), t.hasStroke()) {
    var l = a.lineWidth, u = l / (a.strokeNoScale && t.getLineScale ? t.getLineScale() : 1);
    r.lineWidth !== u && (s || (ee(r, n), s = !0), r.lineWidth = u);
  }
  for (var h = 0; h < mg.length; h++) {
    var f = mg[h], v = f[0];
    (i || a[v] !== o[v]) && (s || (ee(r, n), s = !0), r[v] = a[v] || f[1]);
  }
  return s;
}
function tL(r, t, e, i, n) {
  return a1(r, so(t, n.inHover), e && so(e, n.inHover), i, n);
}
function o1(r, t) {
  var e = t.transform, i = r.dpr || 1;
  e ? r.setTransform(i * e[0], i * e[1], i * e[2], i * e[3], i * e[4], i * e[5]) : r.setTransform(i, 0, 0, i, 0, 0);
}
function eL(r, t, e) {
  for (var i = !1, n = 0; n < r.length; n++) {
    var a = r[n];
    i = i || a.isZeroArea(), o1(t, a), t.beginPath(), a.buildPath(t, a.shape), t.clip();
  }
  e.allClipped = i;
}
function rL(r, t) {
  return r && t ? r[0] !== t[0] || r[1] !== t[1] || r[2] !== t[2] || r[3] !== t[3] || r[4] !== t[4] || r[5] !== t[5] : !(!r && !t);
}
var _g = 1, bg = 2, Sg = 3, xg = 4;
function iL(r) {
  var t = sl(r), e = ol(r);
  return !(r.lineDash || !(+t ^ +e) || t && typeof r.fill != "string" || e && typeof r.stroke != "string" || r.strokePercent < 1 || r.strokeOpacity < 1 || r.fillOpacity < 1);
}
function ee(r, t) {
  t.batchFill && r.fill(), t.batchStroke && r.stroke(), t.batchFill = "", t.batchStroke = "";
}
function so(r, t) {
  return t && r.__hoverStyle || r.style;
}
function s1(r, t) {
  wi(r, t, { inHover: !1, viewWidth: 0, viewHeight: 0 }, !0);
}
function wi(r, t, e, i) {
  var n = t.transform;
  if (!t.shouldBePainted(e.viewWidth, e.viewHeight, !1, !1)) {
    t.__dirty &= ~he, t.__isRendered = !1;
    return;
  }
  var a = t.__clipPaths, o = e.prevElClipPaths, s = !1, l = !1;
  if ((!o || ZD(a, o)) && (o && o.length && (ee(r, e), r.restore(), l = s = !0, e.prevElClipPaths = null, e.allClipped = !1, e.prevEl = null), a && a.length && (ee(r, e), r.save(), eL(a, r, e), s = !0), e.prevElClipPaths = a), e.allClipped) {
    t.__isRendered = !1;
    return;
  }
  t.beforeBrush && t.beforeBrush(), t.innerBeforeBrush();
  var u = e.prevEl;
  u || (l = s = !0);
  var h = t instanceof vt && t.autoBatch && iL(t.style);
  s || rL(n, u.transform) ? (ee(r, e), o1(r, t)) : h || ee(r, e);
  var f = so(t, e.inHover);
  t instanceof vt ? (e.lastDrawType !== _g && (l = !0, e.lastDrawType = _g), yg(r, t, u, l, e), (!h || !e.batchFill && !e.batchStroke) && r.beginPath(), QD(r, t, f, h), h && (e.batchFill = f.fill || "", e.batchStroke = f.stroke || "")) : t instanceof Zs ? (e.lastDrawType !== Sg && (l = !0, e.lastDrawType = Sg), yg(r, t, u, l, e), JD(r, t, f)) : t instanceof _r ? (e.lastDrawType !== bg && (l = !0, e.lastDrawType = bg), tL(r, t, u, l, e), jD(r, t, f)) : t.getTemporalDisplayables && (e.lastDrawType !== xg && (l = !0, e.lastDrawType = xg), nL(r, t, e)), h && i && ee(r, e), t.innerAfterBrush(), t.afterBrush && t.afterBrush(), e.prevEl = t, t.__dirty = 0, t.__isRendered = !0;
}
function nL(r, t, e) {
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
    l.beforeBrush && l.beforeBrush(), l.innerBeforeBrush(), wi(r, l, a, o === s - 1), l.innerAfterBrush(), l.afterBrush && l.afterBrush(), a.prevEl = l;
  }
  for (var u = 0, h = n.length; u < h; u++) {
    var l = n[u];
    l.beforeBrush && l.beforeBrush(), l.innerBeforeBrush(), wi(r, l, a, u === h - 1), l.innerAfterBrush(), l.afterBrush && l.afterBrush(), a.prevEl = l;
  }
  t.clearTemporalDisplayables(), t.notClear = !0, r.restore();
}
var ih = new BD(), wg = new co(100), Mg = ["symbol", "symbolSize", "symbolKeepAspect", "color", "backgroundColor", "dashArrayX", "dashArrayY", "maxTileWidth", "maxTileHeight"];
function $f(r, t) {
  if (r === "none")
    return null;
  var e = t.getDevicePixelRatio(), i = t.getZr(), n = i.painter.type === "svg";
  r.dirty && ih.delete(r);
  var a = ih.get(r);
  if (a)
    return a;
  var o = ht(r, {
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
  return l(s), s.rotation = o.rotation, s.scaleX = s.scaleY = n ? 1 : 1 / e, ih.set(r, s), r.dirty = !1, s;
  function l(u) {
    for (var h = [e], f = !0, v = 0; v < Mg.length; ++v) {
      var c = o[Mg[v]];
      if (c != null && !B(c) && !G(c) && !yt(c) && typeof c != "boolean") {
        f = !1;
        break;
      }
      h.push(c);
    }
    var d;
    if (f) {
      d = h.join(",") + (n ? "-svg" : "");
      var p = wg.get(d);
      p && (n ? u.svgElement = p : u.image = p);
    }
    var g = u1(o.dashArrayX), m = aL(o.dashArrayY), y = l1(o.symbol), _ = oL(g), b = h1(m), x = !n && En.createCanvas(), S = n && {
      tag: "g",
      attrs: {},
      key: "dcl",
      children: []
    }, w = C(), T;
    x && (x.width = w.width * e, x.height = w.height * e, T = x.getContext("2d")), D(), f && wg.put(d, x || S), u.image = x, u.svgElement = S, u.svgWidth = w.width, u.svgHeight = w.height;
    function C() {
      for (var M = 1, I = 0, P = _.length; I < P; ++I)
        M = Vd(M, _[I]);
      for (var R = 1, I = 0, P = y.length; I < P; ++I)
        R = Vd(R, y[I].length);
      M *= R;
      var L = b * _.length * y.length;
      return {
        width: Math.max(1, Math.min(M, o.maxTileWidth)),
        height: Math.max(1, Math.min(L, o.maxTileHeight))
      };
    }
    function D() {
      T && (T.clearRect(0, 0, x.width, x.height), o.backgroundColor && (T.fillStyle = o.backgroundColor, T.fillRect(0, 0, x.width, x.height)));
      for (var M = 0, I = 0; I < m.length; ++I)
        M += m[I];
      if (M <= 0)
        return;
      for (var P = -b, R = 0, L = 0, k = 0; P < w.height; ) {
        if (R % 2 === 0) {
          for (var z = L / 2 % y.length, E = 0, F = 0, H = 0; E < w.width * 2; ) {
            for (var $ = 0, I = 0; I < g[k].length; ++I)
              $ += g[k][I];
            if ($ <= 0)
              break;
            if (F % 2 === 0) {
              var V = (1 - o.symbolSize) * 0.5, lt = E + g[k][F] * V, ft = P + m[R] * V, gt = g[k][F] * o.symbolSize, Ft = m[R] * o.symbolSize, de = H / 2 % y[z].length;
              se(lt, ft, gt, Ft, y[z][de]);
            }
            E += g[k][F], ++H, ++F, F === g[k].length && (F = 0);
          }
          ++k, k === g.length && (k = 0);
        }
        P += m[R], ++L, ++R, R === m.length && (R = 0);
      }
      function se(Ot, nt, Z, et, xr) {
        var Lt = n ? 1 : e, Wn = De(xr, Ot * Lt, nt * Lt, Z * Lt, et * Lt, o.color, o.symbolKeepAspect);
        if (n) {
          var Un = i.painter.renderOneToVNode(Wn);
          Un && S.children.push(Un);
        } else
          s1(T, Wn);
      }
    }
  }
}
function l1(r) {
  if (!r || r.length === 0)
    return [["rect"]];
  if (G(r))
    return [[r]];
  for (var t = !0, e = 0; e < r.length; ++e)
    if (!G(r[e])) {
      t = !1;
      break;
    }
  if (t)
    return l1([r]);
  for (var i = [], e = 0; e < r.length; ++e)
    G(r[e]) ? i.push([r[e]]) : i.push(r[e]);
  return i;
}
function u1(r) {
  if (!r || r.length === 0)
    return [[0, 0]];
  if (yt(r)) {
    var t = Math.ceil(r);
    return [[t, t]];
  }
  for (var e = !0, i = 0; i < r.length; ++i)
    if (!yt(r[i])) {
      e = !1;
      break;
    }
  if (e)
    return u1([r]);
  for (var n = [], i = 0; i < r.length; ++i)
    if (yt(r[i])) {
      var t = Math.ceil(r[i]);
      n.push([t, t]);
    } else {
      var t = W(r[i], function(s) {
        return Math.ceil(s);
      });
      t.length % 2 === 1 ? n.push(t.concat(t)) : n.push(t);
    }
  return n;
}
function aL(r) {
  if (!r || typeof r == "object" && r.length === 0)
    return [0, 0];
  if (yt(r)) {
    var t = Math.ceil(r);
    return [t, t];
  }
  var e = W(r, function(i) {
    return Math.ceil(i);
  });
  return r.length % 2 ? e.concat(e) : e;
}
function oL(r) {
  return W(r, function(t) {
    return h1(t);
  });
}
function h1(r) {
  for (var t = 0, e = 0; e < r.length; ++e)
    t += r[e];
  return r.length % 2 === 1 ? t * 2 : t;
}
function sL(r, t) {
  r.eachRawSeries(function(e) {
    if (!r.isSeriesFiltered(e)) {
      var i = e.getData();
      i.hasItemVisual() && i.each(function(o) {
        var s = i.getItemVisual(o, "decal");
        if (s) {
          var l = i.ensureUniqueItemVisual(o, "style");
          l.decal = $f(s, t);
        }
      });
      var n = i.getVisual("decal");
      if (n) {
        var a = i.getVisual("style");
        a.decal = $f(n, t);
      }
    }
  });
}
var Ne = new Ge(), f1 = {};
function lL(r, t) {
  f1[r] = t;
}
function uL(r) {
  return f1[r];
}
var hL = 1, fL = 800, cL = 900, vL = 1e3, dL = 2e3, pL = 5e3, c1 = 1e3, gL = 1100, dv = 2e3, v1 = 3e3, mL = 4e3, Yl = 4500, yL = 4600, _L = 5e3, bL = 6e3, d1 = 7e3, SL = {
  PROCESSOR: {
    FILTER: vL,
    SERIES_FILTER: fL,
    STATISTIC: pL
  },
  VISUAL: {
    LAYOUT: c1,
    PROGRESSIVE_LAYOUT: gL,
    GLOBAL: dv,
    CHART: v1,
    POST_CHART_LAYOUT: yL,
    COMPONENT: mL,
    BRUSH: _L,
    CHART_ITEM: Yl,
    ARIA: bL,
    DECAL: d1
  }
}, $t = "__flagInMainProcess", Qt = "__pendingUpdate", nh = "__needsUpdateStatus", Tg = /^[a-zA-Z0-9_]+$/, ah = "__connectUpdateStatus", Cg = 0, xL = 1, wL = 2;
function p1(r) {
  return function() {
    for (var t = [], e = 0; e < arguments.length; e++)
      t[e] = arguments[e];
    if (this.isDisposed()) {
      this.id;
      return;
    }
    return m1(this, r, t);
  };
}
function g1(r) {
  return function() {
    for (var t = [], e = 0; e < arguments.length; e++)
      t[e] = arguments[e];
    return m1(this, r, t);
  };
}
function m1(r, t, e) {
  return e[0] = e[0] && e[0].toLowerCase(), Ge.prototype[t].apply(r, e);
}
var y1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  }(Ge)
), _1 = y1.prototype;
_1.on = g1("on");
_1.off = g1("off");
var rn, oh, Jo, Ar, sh, lh, uh, oa, sa, Ag, Dg, hh, Lg, ts, Ig, b1, pe, Pg, S1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n) {
      var a = r.call(this, new ID()) || this;
      a._chartsViews = [], a._chartsMap = {}, a._componentsViews = [], a._componentsMap = {}, a._pendingActions = [], n = n || {}, G(i) && (i = x1[i]), a._dom = e;
      var o = "canvas", s = "auto", l = !1;
      n.ssr;
      var u = a._zr = Bd(e, {
        renderer: n.renderer || o,
        devicePixelRatio: n.devicePixelRatio,
        width: n.width,
        height: n.height,
        ssr: n.ssr,
        useDirtyRect: j(n.useDirtyRect, l),
        useCoarsePointer: j(n.useCoarsePointer, s),
        pointerSize: n.pointerSize
      });
      a._ssr = n.ssr, a._throttledZrFlush = cv(U(u.flush, u), 17), i = q(i), i && R_(i, !0), a._theme = i, a._locale = BC(n.locale || f_), a._coordSysMgr = new ov();
      var h = a._api = Ig(a);
      function f(v, c) {
        return v.__prio - c.__prio;
      }
      return Ss(ul, f), Ss(Hf, f), a._scheduler = new j_(a, h, Hf, ul), a._messageCenter = new y1(), a._initEvents(), a.resize = U(a.resize, a), u.animation.on("frame", a._onframe, a), Ag(u, a), Dg(u, a), ef(a), a;
    }
    return t.prototype._onframe = function() {
      if (!this._disposed) {
        Pg(this);
        var e = this._scheduler;
        if (this[Qt]) {
          var i = this[Qt].silent;
          this[$t] = !0;
          try {
            rn(this), Ar.update.call(this, null, this[Qt].updateParams);
          } catch (l) {
            throw this[$t] = !1, this[Qt] = null, l;
          }
          this._zr.flush(), this[$t] = !1, this[Qt] = null, oa.call(this, i), sa.call(this, i);
        } else if (e.unfinished) {
          var n = hL, a = this._model, o = this._api;
          e.unfinished = !1;
          do {
            var s = +/* @__PURE__ */ new Date();
            e.performSeriesTasks(a), e.performDataProcessorTasks(a), lh(this, a), e.performVisualTasks(a), ts(this, this._model, o, "remain", {}), n -= +/* @__PURE__ */ new Date() - s;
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
      if (!this[$t]) {
        if (this._disposed) {
          this.id;
          return;
        }
        var a, o, s;
        if (Y(i) && (n = i.lazyUpdate, a = i.silent, o = i.replaceMerge, s = i.transition, i = i.notMerge), this[$t] = !0, !this._model || i) {
          var l = new fA(this._api), u = this._theme, h = this._model = new av();
          h.scheduler = this._scheduler, h.ssr = this._ssr, h.init(null, null, null, u, this._locale, l);
        }
        this._model.setOption(e, {
          replaceMerge: o
        }, Gf);
        var f = {
          seriesTransition: s,
          optionChanged: !0
        };
        if (n)
          this[Qt] = {
            silent: a,
            updateParams: f
          }, this[$t] = !1, this.getZr().wakeUp();
        else {
          try {
            rn(this), Ar.update.call(this, null, f);
          } catch (v) {
            throw this[Qt] = null, this[$t] = !1, v;
          }
          this._ssr || this._zr.flush(), this[Qt] = null, this[$t] = !1, oa.call(this, a), sa.call(this, a);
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
        return A(i, function(n) {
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
      A(i, function(l) {
        n.eachComponent({
          mainType: l
        }, function(u) {
          var h = o._componentsMap[u.__viewId];
          h.group.ignore || (a.push(h), h.group.ignore = !0);
        });
      });
      var s = this._zr.painter.getType() === "svg" ? this.getSvgDataURL() : this.renderToCanvas(e).toDataURL("image/" + (e && e.type || "png"));
      return A(a, function(l) {
        l.group.ignore = !1;
      }), s;
    }, t.prototype.getConnectedDataURL = function(e) {
      if (this._disposed) {
        this.id;
        return;
      }
      var i = e.type === "svg", n = this.group, a = Math.min, o = Math.max, s = 1 / 0;
      if (Rg[n]) {
        var l = s, u = s, h = -s, f = -s, v = [], c = e && e.pixelRatio || this.getDevicePixelRatio();
        A(Ha, function(_, b) {
          if (_.group === n) {
            var x = i ? _.getZr().painter.getSvgDom().innerHTML : _.renderToCanvas(q(e)), S = _.getDom().getBoundingClientRect();
            l = a(S.left, l), u = a(S.top, u), h = o(S.right, h), f = o(S.bottom, f), v.push({
              dom: x,
              left: S.left,
              top: S.top
            });
          }
        }), l *= c, u *= c, h *= c, f *= c;
        var d = h - l, p = f - u, g = En.createCanvas(), m = Bd(g, {
          renderer: i ? "svg" : "canvas"
        });
        if (m.resize({
          width: d,
          height: p
        }), i) {
          var y = "";
          return A(v, function(_) {
            var b = _.left - l, x = _.top - u;
            y += '<g transform="translate(' + b + "," + x + ')">' + _.dom + "</g>";
          }), m.painter.getSvgRoot().innerHTML = y, e.connectedBackgroundColor && m.painter.setBackgroundColor(e.connectedBackgroundColor), m.refreshImmediately(), m.painter.toDataURL();
        } else
          return e.connectedBackgroundColor && m.add(new bt({
            shape: {
              x: 0,
              y: 0,
              width: d,
              height: p
            },
            style: {
              fill: e.connectedBackgroundColor
            }
          })), A(v, function(_) {
            var b = new _r({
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
      return sh(this, "convertToPixel", e, i);
    }, t.prototype.convertFromPixel = function(e, i) {
      return sh(this, "convertFromPixel", e, i);
    }, t.prototype.containPixel = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      var n = this._model, a, o = Iu(n, e);
      return A(o, function(s, l) {
        l.indexOf("Models") >= 0 && A(s, function(u) {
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
      var n = this._model, a = Iu(n, e, {
        defaultMainType: "series"
      }), o = a.seriesModel, s = o.getData(), l = a.hasOwnProperty("dataIndexInside") ? a.dataIndexInside : a.hasOwnProperty("dataIndex") ? s.indexOfRawIndex(a.dataIndex) : null;
      return l != null ? i1(s, l, i) : Wl(s, i);
    }, t.prototype.getViewOfComponentModel = function(e) {
      return this._componentsMap[e.__viewId];
    }, t.prototype.getViewOfSeriesModel = function(e) {
      return this._chartsMap[e.__viewId];
    }, t.prototype._initEvents = function() {
      var e = this;
      A(ML, function(i) {
        var n = function(a) {
          var o = e.getModel(), s = a.target, l, u = i === "globalout";
          if (u ? l = {} : s && gn(s, function(d) {
            var p = at(d);
            if (p && p.dataIndex != null) {
              var g = p.dataModel || o.getSeriesByIndex(p.seriesIndex);
              return l = g && g.getDataParams(p.dataIndex, p.dataType, s) || {}, !0;
            } else if (p.eventData)
              return l = N({}, p.eventData), !0;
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
      }), A($a, function(i, n) {
        e._messageCenter.on(n, function(a) {
          this.trigger(n, a);
        }, e);
      }), A(["selectchanged"], function(i) {
        e._messageCenter.on(i, function(n) {
          this.trigger(i, n);
        }, e);
      }), ED(this._messageCenter, this, this._api);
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
      e && L0(this.getDom(), gv, "");
      var i = this, n = i._api, a = i._model;
      A(i._componentsViews, function(o) {
        o.dispose(a, n);
      }), A(i._chartsViews, function(o) {
        o.dispose(a, n);
      }), i._zr.dispose(), i._dom = i._model = i._chartsMap = i._componentsMap = i._chartsViews = i._componentsViews = i._scheduler = i._api = i._zr = i._throttledZrFlush = i._theme = i._coordSysMgr = i._messageCenter = null, delete Ha[i.id];
    }, t.prototype.resize = function(e) {
      if (!this[$t]) {
        if (this._disposed) {
          this.id;
          return;
        }
        this._zr.resize(e);
        var i = this._model;
        if (this._loadingFX && this._loadingFX.resize(), !!i) {
          var n = i.resetOption("media"), a = e && e.silent;
          this[Qt] && (a == null && (a = this[Qt].silent), n = !0, this[Qt] = null), this[$t] = !0;
          try {
            n && rn(this), Ar.update.call(this, {
              type: "resize",
              animation: N({
                // Disable animation
                duration: 0
              }, e && e.animation)
            });
          } catch (o) {
            throw this[$t] = !1, o;
          }
          this[$t] = !1, oa.call(this, a), sa.call(this, a);
        }
      }
    }, t.prototype.showLoading = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      if (Y(e) && (i = e, e = ""), e = e || "default", this.hideLoading(), !!Wf[e]) {
        var n = Wf[e](this._api, i), a = this._zr;
        this._loadingFX = n, a.add(n);
      }
    }, t.prototype.hideLoading = function() {
      if (this._disposed) {
        this.id;
        return;
      }
      this._loadingFX && this._zr.remove(this._loadingFX), this._loadingFX = null;
    }, t.prototype.makeActionFromEvent = function(e) {
      var i = N({}, e);
      return i.type = $a[e.type], i;
    }, t.prototype.dispatchAction = function(e, i) {
      if (this._disposed) {
        this.id;
        return;
      }
      if (Y(i) || (i = {
        silent: !!i
      }), !!ll[e.type] && this._model) {
        if (this[$t]) {
          this._pendingActions.push(e);
          return;
        }
        var n = i.silent;
        uh.call(this, e, n);
        var a = i.flush;
        a ? this._zr.flush() : a !== !1 && K.browser.weChat && this._throttledZrFlush(), oa.call(this, n), sa.call(this, n);
      }
    }, t.prototype.updateLabelLayout = function() {
      Ne.trigger("series:layoutlabels", this._model, this._api, {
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
      rn = function(f) {
        var v = f._scheduler;
        v.restorePipelines(f._model), v.prepareStageTasks(), oh(f, !0), oh(f, !1), v.plan();
      }, oh = function(f, v) {
        for (var c = f._model, d = f._scheduler, p = v ? f._componentsViews : f._chartsViews, g = v ? f._componentsMap : f._chartsMap, m = f._zr, y = f._api, _ = 0; _ < p.length; _++)
          p[_].__alive = !1;
        v ? c.eachComponent(function(S, w) {
          S !== "series" && b(w);
        }) : c.eachSeries(b);
        function b(S) {
          var w = S.__requireNewView;
          S.__requireNewView = !1;
          var T = "_ec_" + S.id + "_" + S.type, C = !w && g[T];
          if (!C) {
            var D = tr(S.type), M = v ? ve.getClass(D.main, D.sub) : (
              // FIXME:TS
              // (ChartView as ChartViewConstructor).getClass('series', classType.sub)
              // For backward compat, still support a chart type declared as only subType
              // like "liquidfill", but recommend "series.liquidfill"
              // But need a base class to make a type series.
              $e.getClass(D.sub)
            );
            C = new M(), C.init(c, y), g[T] = C, p.push(C), m.add(C.group);
          }
          S.__viewId = C.__id = T, C.__alive = !0, C.__model = S, C.group.__ecComponentInfo = {
            mainType: S.mainType,
            index: S.componentIndex
          }, !v && d.prepareView(C, S, c, y);
        }
        for (var _ = 0; _ < p.length; ) {
          var x = p[_];
          x.__alive ? _++ : (!v && x.renderTask.dispose(), m.remove(x.group), x.dispose(c, y), p.splice(_, 1), g[x.__id] === x && delete g[x.__id], x.__id = x.group.__ecComponentInfo = null);
        }
      }, Jo = function(f, v, c, d, p) {
        var g = f._model;
        if (g.setUpdatePayload(c), !d) {
          A([].concat(f._componentsViews).concat(f._chartsViews), x);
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
        _ != null && (b = Q(), A(Bt(_), function(S) {
          var w = Fe(S, null);
          w != null && b.set(w, !0);
        })), g && g.eachComponent(y, function(S) {
          var w = b && b.get(S.id) != null;
          if (!w)
            if (vp(c))
              if (S instanceof ir)
                c.type === Li && !c.notBlur && !S.get(["emphasis", "disabled"]) && xT(S, c, f._api);
              else {
                var T = Gc(S.mainType, S.componentIndex, c.name, f._api), C = T.focusSelf, D = T.dispatchers;
                c.type === Li && C && !c.notBlur && Mf(S.mainType, S.componentIndex, f._api), D && A(D, function(M) {
                  c.type === Li ? Ja(M) : to(M);
                });
              }
            else Af(c) && S instanceof ir && (TT(S, c, f._api), fp(S), pe(f));
        }, f), g && g.eachComponent(y, function(S) {
          var w = b && b.get(S.id) != null;
          w || x(f[d === "series" ? "_chartsMap" : "_componentsMap"][S.__viewId]);
        }, f);
        function x(S) {
          S && S.__alive && S[v] && S[v](S.__model, g, f._api, c);
        }
      }, Ar = {
        prepareAndUpdate: function(f) {
          rn(this), Ar.update.call(this, f, {
            // Needs to mark option changed if newOption is given.
            // It's from MagicType.
            // TODO If use a separate flag optionChanged in payload?
            optionChanged: f.newOption != null
          });
        },
        update: function(f, v) {
          var c = this._model, d = this._api, p = this._zr, g = this._coordSysMgr, m = this._scheduler;
          if (c) {
            c.setUpdatePayload(f), m.restoreData(c, f), m.performSeriesTasks(c), g.create(c, d), m.performDataProcessorTasks(c, f), lh(this, c), g.update(c, d), e(c), m.performVisualTasks(c, f), hh(this, c, d, f, v);
            var y = c.get("backgroundColor") || "transparent", _ = c.get("darkMode");
            p.setBackgroundColor(y), _ != null && _ !== "auto" && p.setDarkMode(_), Ne.trigger("afterupdate", c, d);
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
            }), ts(this, c, d, f, {}, g), Ne.trigger("afterupdate", c, d);
          }
        },
        updateView: function(f) {
          var v = this._model;
          v && (v.setUpdatePayload(f), $e.markUpdateMethod(f, "updateView"), e(v), this._scheduler.performVisualTasks(v, f, {
            setDirty: !0
          }), hh(this, v, this._api, f, {}), Ne.trigger("afterupdate", v, this._api));
        },
        updateVisual: function(f) {
          var v = this, c = this._model;
          c && (c.setUpdatePayload(f), c.eachSeries(function(d) {
            d.getData().clearAllVisual();
          }), $e.markUpdateMethod(f, "updateVisual"), e(c), this._scheduler.performVisualTasks(c, f, {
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
          }), Ne.trigger("afterupdate", c, this._api));
        },
        updateLayout: function(f) {
          Ar.update.call(this, f);
        }
      }, sh = function(f, v, c, d) {
        if (f._disposed) {
          f.id;
          return;
        }
        for (var p = f._model, g = f._coordSysMgr.getCoordinateSystems(), m, y = Iu(p, c), _ = 0; _ < g.length; _++) {
          var b = g[_];
          if (b[v] && (m = b[v](p, y, d)) != null)
            return m;
        }
      }, lh = function(f, v) {
        var c = f._chartsMap, d = f._scheduler;
        v.eachSeries(function(p) {
          d.updateStreamModes(p, c[p.__viewId]);
        });
      }, uh = function(f, v) {
        var c = this, d = this.getModel(), p = f.type, g = f.escapeConnect, m = ll[p], y = m.actionInfo, _ = (y.update || "update").split(":"), b = _.pop(), x = _[0] != null && tr(_[0]);
        this[$t] = !0;
        var S = [f], w = !1;
        f.batch && (w = !0, S = W(f.batch, function(R) {
          return R = ht(N({}, R), f), R.batch = null, R;
        }));
        var T = [], C, D = Af(f), M = vp(f);
        if (M && q0(this._api), A(S, function(R) {
          if (C = m.action(R, c._model, c._api), C = C || N({}, R), C.type = y.event || C.type, T.push(C), M) {
            var L = Bc(f), k = L.queryOptionMap, z = L.mainTypeSpecified, E = z ? k.keys()[0] : "series";
            Jo(c, b, R, E), pe(c);
          } else D ? (Jo(c, b, R, "series"), pe(c)) : x && Jo(c, b, R, x.main, x.sub);
        }), b !== "none" && !M && !D && !x)
          try {
            this[Qt] ? (rn(this), Ar.update.call(this, f), this[Qt] = null) : Ar[b].call(this, f);
          } catch (R) {
            throw this[$t] = !1, R;
          }
        if (w ? C = {
          type: y.event || p,
          escapeConnect: g,
          batch: T
        } : C = T[0], this[$t] = !1, !v) {
          var I = this._messageCenter;
          if (I.trigger(C.type, C), D) {
            var P = {
              type: "selectchanged",
              escapeConnect: g,
              selected: CT(d),
              isFromClick: f.isFromClick || !1,
              fromAction: f.type,
              fromActionPayload: f
            };
            I.trigger(P.type, P);
          }
        }
      }, oa = function(f) {
        for (var v = this._pendingActions; v.length; ) {
          var c = v.shift();
          uh.call(this, c, f);
        }
      }, sa = function(f) {
        !f && this.trigger("updated");
      }, Ag = function(f, v) {
        f.on("rendered", function(c) {
          v.trigger("rendered", c), // Although zr is dirty if initial animation is not finished
          // and this checking is called on frame, we also check
          // animation finished for robustness.
          f.animation.isFinished() && !v[Qt] && !v._scheduler.unfinished && !v._pendingActions.length && v.trigger("finished");
        });
      }, Dg = function(f, v) {
        f.on("mouseover", function(c) {
          var d = c.target, p = gn(d, Cf);
          p && (wT(p, c, v._api), pe(v));
        }).on("mouseout", function(c) {
          var d = c.target, p = gn(d, Cf);
          p && (MT(p, c, v._api), pe(v));
        }).on("click", function(c) {
          var d = c.target, p = gn(d, function(y) {
            return at(y).dataIndex != null;
          }, !0);
          if (p) {
            var g = p.selected ? "unselect" : "select", m = at(p);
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
          Ss(p, function(y, _) {
            return y.zlevel === _.zlevel ? y.z - _.z : y.zlevel - _.zlevel;
          }), A(p, function(y) {
            var _ = f.getComponent(y.type, y.idx), b = y.zlevel, x = y.key;
            g != null && (b = Math.max(g, b)), x ? (b === g && x !== m && b++, m = x) : m && (b === g && b++, m = ""), g = b, _.setZLevel(b);
          });
        }
      }
      hh = function(f, v, c, d, p) {
        i(v), Lg(f, v, c, d, p), A(f._chartsViews, function(g) {
          g.__alive = !1;
        }), ts(f, v, c, d, p), A(f._chartsViews, function(g) {
          g.__alive || g.remove(v, c);
        });
      }, Lg = function(f, v, c, d, p, g) {
        A(g || f._componentsViews, function(m) {
          var y = m.__model;
          u(y, m), m.render(y, v, c, d), s(y, m), h(y, m);
        });
      }, ts = function(f, v, c, d, p, g) {
        var m = f._scheduler;
        p = N(p || {}, {
          updatedSeries: v.getSeries()
        }), Ne.trigger("series:beforeupdate", v, c, p);
        var y = !1;
        v.eachSeries(function(_) {
          var b = f._chartsMap[_.__viewId];
          b.__alive = !0;
          var x = b.renderTask;
          m.updatePayload(x, d), u(_, b), g && g.get(_.uid) && x.dirty(), x.perform(m.getPerformArgs(x)) && (y = !0), b.group.silent = !!_.get("silent"), o(_, b), fp(_);
        }), m.unfinished = y || m.unfinished, Ne.trigger("series:layoutlabels", v, c, p), Ne.trigger("series:transition", v, c, p), v.eachSeries(function(_) {
          var b = f._chartsMap[_.__viewId];
          s(_, b), h(_, b);
        }), a(f, v), Ne.trigger("series:afterupdate", v, c, p);
      }, pe = function(f) {
        f[nh] = !0, f.getZr().wakeUp();
      }, Pg = function(f) {
        f[nh] && (f.getZr().storage.traverse(function(v) {
          wn(v) || n(v);
        }), f[nh] = !1);
      };
      function n(f) {
        for (var v = [], c = f.currentStates, d = 0; d < c.length; d++) {
          var p = c[d];
          p === "emphasis" || p === "blur" || p === "select" || v.push(p);
        }
        f.selected && f.states.select && v.push("select"), f.hoverState === Dl && f.states.emphasis ? v.push("emphasis") : f.hoverState === Al && f.states.blur && v.push("blur"), f.useStates(v);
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
          if (!wn(c)) {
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
            if (wn(m))
              return;
            if (m instanceof vt && PT(m), m.__dirty) {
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
      Ig = function(f) {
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
            Ja(d, p), pe(f);
          }, c.prototype.leaveEmphasis = function(d, p) {
            to(d, p), pe(f);
          }, c.prototype.enterBlur = function(d) {
            U0(d), pe(f);
          }, c.prototype.leaveBlur = function(d) {
            Hc(d), pe(f);
          }, c.prototype.enterSelect = function(d) {
            Y0(d), pe(f);
          }, c.prototype.leaveSelect = function(d) {
            X0(d), pe(f);
          }, c.prototype.getModel = function() {
            return f.getModel();
          }, c.prototype.getViewOfComponentModel = function(d) {
            return f.getViewOfComponentModel(d);
          }, c.prototype.getViewOfSeriesModel = function(d) {
            return f.getViewOfSeriesModel(d);
          }, c;
        }(I_))(f);
      }, b1 = function(f) {
        function v(c, d) {
          for (var p = 0; p < c.length; p++) {
            var g = c[p];
            g[ah] = d;
          }
        }
        A($a, function(c, d) {
          f._messageCenter.on(d, function(p) {
            if (Rg[f.group] && f[ah] !== Cg) {
              if (p && p.escapeConnect)
                return;
              var g = f.makeActionFromEvent(p), m = [];
              A(Ha, function(y) {
                y !== f && y.group === f.group && m.push(y);
              }), v(m, Cg), A(m, function(y) {
                y[ah] !== xL && y.dispatchAction(g);
              }), v(m, wL);
            }
          });
        });
      };
    }(), t;
  }(Ge)
), pv = S1.prototype;
pv.on = p1("on");
pv.off = p1("off");
pv.one = function(r, t, e) {
  var i = this;
  function n() {
    for (var a = [], o = 0; o < arguments.length; o++)
      a[o] = arguments[o];
    t && t.apply && t.apply(this, a), i.off(r, n);
  }
  this.on.call(this, r, n, e);
};
var ML = ["click", "dblclick", "mouseover", "mouseout", "mousemove", "mousedown", "mouseup", "globalout", "contextmenu"];
var ll = {}, $a = {}, Hf = [], Gf = [], ul = [], x1 = {}, Wf = {}, Ha = {}, Rg = {}, TL = +/* @__PURE__ */ new Date() - 0, gv = "_echarts_instance_";
function CL(r, t, e) {
  var i = !(e && e.ssr);
  if (i) {
    var n = AL(r);
    if (n)
      return n;
  }
  var a = new S1(r, t, e);
  return a.id = "ec_" + TL++, Ha[a.id] = a, i && L0(r, gv, a.id), b1(a), Ne.trigger("afterinit", a), a;
}
function AL(r) {
  return Ha[cM(r, gv)];
}
function w1(r, t) {
  x1[r] = t;
}
function M1(r) {
  st(Gf, r) < 0 && Gf.push(r);
}
function T1(r, t) {
  yv(Hf, r, t, dL);
}
function DL(r) {
  mv("afterinit", r);
}
function LL(r) {
  mv("afterupdate", r);
}
function mv(r, t) {
  Ne.on(r, t);
}
function Hi(r, t, e) {
  X(t) && (e = t, t = "");
  var i = Y(r) ? r.type : [r, r = {
    event: t
  }][0];
  r.event = (r.event || i).toLowerCase(), t = r.event, !$a[t] && (er(Tg.test(i) && Tg.test(t)), ll[i] || (ll[i] = {
    action: e,
    actionInfo: r
  }), $a[t] = i);
}
function IL(r, t) {
  ov.register(r, t);
}
function PL(r, t) {
  yv(ul, r, t, c1, "layout");
}
function Gi(r, t) {
  yv(ul, r, t, v1, "visual");
}
var kg = [];
function yv(r, t, e, i, n) {
  if ((X(t) || Y(t)) && (e = t, t = i), !(st(kg, e) >= 0)) {
    kg.push(e);
    var a = j_.wrapStageHandler(e, n);
    a.__prio = t, a.__raw = e, r.push(a);
  }
}
function C1(r, t) {
  Wf[r] = t;
}
function RL(r, t, e) {
  var i = uL("registerMap");
  i && i(r, t, e);
}
var kL = VA;
Gi(dv, gD);
Gi(Yl, mD);
Gi(Yl, yD);
Gi(dv, PD);
Gi(Yl, RD);
Gi(d1, sL);
M1(R_);
T1(cL, wA);
C1("default", _D);
Hi({
  type: Li,
  event: Li,
  update: Li
}, Ut);
Hi({
  type: As,
  event: As,
  update: As
}, Ut);
Hi({
  type: Oa,
  event: Oa,
  update: Oa
}, Ut);
Hi({
  type: Ds,
  event: Ds,
  update: Ds
}, Ut);
Hi({
  type: Na,
  event: Na,
  update: Na
}, Ut);
w1("light", LD);
w1("dark", r1);
function la(r) {
  return r == null ? 0 : r.length || 1;
}
function Eg(r) {
  return r;
}
var EL = (
  /** @class */
  function() {
    function r(t, e, i, n, a, o) {
      this._old = t, this._new = e, this._oldKeyGetter = i || Eg, this._newKeyGetter = n || Eg, this.context = a, this._diffModeMultiple = o === "multiple";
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
        var s = n[o], l = i[s], u = la(l);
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
        var l = a[s], u = i[l], h = n[l], f = la(u), v = la(h);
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
        var n = t[i], a = e[n], o = la(a);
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
          var l = e[s], u = la(l);
          u === 0 ? (e[s] = o, a && i.push(s)) : u === 1 ? e[s] = [l, o] : l.push(o);
        }
      }
    }, r;
  }()
), OL = (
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
function NL(r, t) {
  var e = {}, i = e.encode = {}, n = Q(), a = [], o = [], s = {};
  A(r.dimensions, function(v) {
    var c = r.getDimensionInfo(v), d = c.coordDim;
    if (d) {
      var p = c.coordDimIndex;
      fh(i, d)[p] = v, c.isExtraCoord || (n.set(d, 1), zL(c.type) && (a[0] = v), fh(s, d)[p] = r.getDimensionIndex(c.name)), c.defaultTooltip && o.push(v);
    }
    T_.each(function(g, m) {
      var y = fh(i, m), _ = c.otherDims[m];
      _ != null && _ !== !1 && (y[_] = c.name);
    });
  });
  var l = [], u = {};
  n.each(function(v, c) {
    var d = i[c];
    u[c] = d[0], l = l.concat(d);
  }), e.dataDimsOnCoord = l, e.dataDimIndicesOnCoord = W(l, function(v) {
    return r.getDimensionInfo(v).storeDimIndex;
  }), e.encodeFirstDimNotExtra = u;
  var h = i.label;
  h && h.length && (a = h.slice());
  var f = i.tooltip;
  return f && f.length ? o = f.slice() : o.length || (o = a.slice()), i.defaultedLabel = a, i.defaultedTooltip = o, e.userOutput = new OL(s, t), e;
}
function fh(r, t) {
  return r.hasOwnProperty(t) || (r[t] = []), r[t];
}
function BL(r) {
  return r === "category" ? "ordinal" : r === "time" ? "time" : "float";
}
function zL(r) {
  return !(r === "ordinal" || r === "time");
}
var Ps = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      this.otherDims = {}, t != null && N(this, t);
    }
    return r;
  }()
), FL = _t(), VL = {
  float: "f",
  int: "i",
  ordinal: "o",
  number: "n",
  time: "t"
}, A1 = (
  /** @class */
  function() {
    function r(t) {
      this.dimensions = t.dimensions, this._dimOmitted = t.dimensionOmitted, this.source = t.source, this._fullDimCount = t.fullDimensionCount, this._updateDimOmitted(t.dimensionOmitted);
    }
    return r.prototype.isDimensionOmitted = function() {
      return this._dimOmitted;
    }, r.prototype._updateDimOmitted = function(t) {
      this._dimOmitted = t, t && (this._dimNameMap || (this._dimNameMap = I1(this.source)));
    }, r.prototype.getSourceDimensionIndex = function(t) {
      return j(this._dimNameMap.get(t), -1);
    }, r.prototype.getSourceDimension = function(t) {
      var e = this.source.dimensionsDefine;
      if (e)
        return e[t];
    }, r.prototype.makeStoreSchema = function() {
      for (var t = this._fullDimCount, e = O_(this.source), i = !P1(t), n = "", a = [], o = 0, s = 0; o < t; o++) {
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
        }), e && l != null && (!f || !f.isCalculationCoord) && (n += i ? l.replace(/\`/g, "`1").replace(/\$/g, "`2") : l), n += "$", n += VL[u] || "f", h && (n += h.uid), n += "$";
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
function D1(r) {
  return r instanceof A1;
}
function L1(r) {
  for (var t = Q(), e = 0; e < (r || []).length; e++) {
    var i = r[e], n = Y(i) ? i.name : i;
    n != null && t.get(n) == null && t.set(n, e);
  }
  return t;
}
function I1(r) {
  var t = FL(r);
  return t.dimNameMap || (t.dimNameMap = L1(r.dimensionsDefine));
}
function P1(r) {
  return r > 30;
}
var ua = Y, Dr = W, $L = typeof Int32Array > "u" ? Array : Int32Array, HL = "e\0\0", Og = -1, GL = ["hasItemOption", "_nameList", "_idList", "_invertedIndicesMap", "_dimSummary", "userOutput", "_rawData", "_dimValueGetter", "_nameDimIdx", "_idDimIdx", "_nameRepeatCount"], WL = ["_approximateExtent"], Ng, es, ha, fa, ch, ca, vh, Ga = (
  /** @class */
  function() {
    function r(t, e) {
      this.type = "list", this._dimOmitted = !1, this._nameList = [], this._idList = [], this._visual = {}, this._layout = {}, this._itemVisuals = [], this._itemLayouts = [], this._graphicEls = [], this._approximateExtent = {}, this._calculationInfo = {}, this.hasItemOption = !1, this.TRANSFERABLE_METHODS = ["cloneShallow", "downSample", "minmaxDownSample", "lttbDownSample", "map"], this.CHANGABLE_METHODS = ["filterSelf", "selectRange"], this.DOWNSAMPLE_METHODS = ["downSample", "minmaxDownSample", "lttbDownSample"];
      var i, n = !1;
      D1(t) ? (i = t.dimensions, this._dimOmitted = t.isDimensionOmitted(), this._schema = t) : (n = !0, i = t), i = i || ["x", "y"];
      for (var a = {}, o = [], s = {}, l = !1, u = {}, h = 0; h < i.length; h++) {
        var f = i[h], v = G(f) ? new Ps({
          name: f
        }) : f instanceof Ps ? f : new Ps(f), c = v.name;
        v.type = v.type || "float", v.coordDim || (v.coordDim = c, v.coordDimIndex = 0);
        var d = v.otherDims = v.otherDims || {};
        o.push(c), a[c] = v, u[c] != null && (l = !0), v.createInvertedIndices && (s[c] = []), d.itemName === 0 && (this._nameDimIdx = h), d.itemId === 0 && (this._idDimIdx = h), n && (v.storeDimIndex = h);
      }
      if (this.dimensions = o, this._dimInfos = a, this._initGetDimensionInfo(l), this.hostModel = e, this._invertedIndicesMap = s, this._dimOmitted) {
        var p = this._dimIdxToName = Q();
        A(o, function(g) {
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
      if (yt(t) || t != null && !isNaN(t) && !this._getDimInfo(t) && (!this._dimOmitted || this._schema.getSourceDimensionIndex(t) < 0))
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
      if (t instanceof Ef && (a = t), !a) {
        var o = this.dimensions, s = sv(t) || ie(t) ? new N_(t, o.length) : t;
        a = new Ef();
        var l = Dr(o, function(u) {
          return {
            type: n._dimInfos[u].type,
            property: u
          };
        });
        a.initData(s, l, i);
      }
      this._store = a, this._nameList = (e || []).slice(), this._idList = [], this._nameRepeatCount = {}, this._doInit(0, a.count()), this._dimSummary = NL(this, this._schema), this.userOutput = this._dimSummary.userOutput;
    }, r.prototype.appendData = function(t) {
      var e = this._store.appendData(t);
      this._doInit(e[0], e[1]);
    }, r.prototype.appendValues = function(t, e) {
      var i = this._store.appendValues(t, e && e.length), n = i.start, a = i.end, o = this._shouldMakeIdFromName();
      if (this._updateOrdinalMeta(), e)
        for (var s = n; s < a; s++) {
          var l = s - n;
          this._nameList[s] = e[l], o && vh(this, s);
        }
    }, r.prototype._updateOrdinalMeta = function() {
      for (var t = this._store, e = this.dimensions, i = 0; i < e.length; i++) {
        var n = this._dimInfos[e[i]];
        n.ordinalMeta && t.collectOrdinalMeta(n.storeDimIndex, n.ordinalMeta);
      }
    }, r.prototype._shouldMakeIdFromName = function() {
      var t = this._store.getProvider();
      return this._idDimIdx == null && t.getSource().sourceFormat !== Hr && !t.fillStorage;
    }, r.prototype._doInit = function(t, e) {
      if (!(t >= e)) {
        var i = this._store, n = i.getProvider();
        this._updateOrdinalMeta();
        var a = this._nameList, o = this._idList, s = n.getSource().sourceFormat, l = s === Ie;
        if (l && !n.pure)
          for (var u = [], h = t; h < e; h++) {
            var f = n.getItem(h, u);
            if (!this.hasItemOption && Jw(f) && (this.hasItemOption = !0), f) {
              var v = f.name;
              a[h] == null && v != null && (a[h] = Fe(v, null));
              var c = f.id;
              o[h] == null && c != null && (o[h] = Fe(c, null));
            }
          }
        if (this._shouldMakeIdFromName())
          for (var h = t; h < e; h++)
            vh(this, h);
        Ng(this);
      }
    }, r.prototype.getApproximateExtent = function(t) {
      return this._approximateExtent[t] || this._store.getDataExtent(this._getStoreDimIndex(t));
    }, r.prototype.setApproximateExtent = function(t, e) {
      e = this.getDimension(e), this._approximateExtent[e] = t.slice();
    }, r.prototype.getCalculationInfo = function(t) {
      return this._calculationInfo[t];
    }, r.prototype.setCalculationInfo = function(t, e) {
      ua(t) ? N(this._calculationInfo, t) : this._calculationInfo[t] = e;
    }, r.prototype.getName = function(t) {
      var e = this.getRawIndex(t), i = this._nameList[e];
      return i == null && this._nameDimIdx != null && (i = ha(this, this._nameDimIdx, e)), i == null && (i = ""), i;
    }, r.prototype._getCategory = function(t, e) {
      var i = this._store.get(t, e), n = this._store.getOrdinalMeta(t);
      return n ? n.categories[i] : i;
    }, r.prototype.getId = function(t) {
      return es(this, this.getRawIndex(t));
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
      return B(t) ? n.getValues(Dr(t, function(a) {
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
      return n == null || isNaN(n) ? Og : n;
    }, r.prototype.indicesOfNearest = function(t, e, i) {
      return this._store.indicesOfNearest(this._getStoreDimIndex(t), e, i);
    }, r.prototype.each = function(t, e, i) {
      X(t) && (i = e, e = t, t = []);
      var n = i || this, a = Dr(fa(t), this._getStoreDimIndex, this);
      this._store.each(a, n ? U(e, n) : e);
    }, r.prototype.filterSelf = function(t, e, i) {
      X(t) && (i = e, e = t, t = []);
      var n = i || this, a = Dr(fa(t), this._getStoreDimIndex, this);
      return this._store = this._store.filter(a, n ? U(e, n) : e), this;
    }, r.prototype.selectRange = function(t) {
      var e = this, i = {}, n = mt(t);
      return A(n, function(a) {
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
      var a = i || n || this, o = Dr(fa(t), this._getStoreDimIndex, this), s = ca(this);
      return s._store = this._store.map(o, a ? U(e, a) : e), s;
    }, r.prototype.modify = function(t, e, i, n) {
      var a = i || n || this, o = Dr(fa(t), this._getStoreDimIndex, this);
      this._store.modify(o, a ? U(e, a) : e);
    }, r.prototype.downSample = function(t, e, i, n) {
      var a = ca(this);
      return a._store = this._store.downSample(this._getStoreDimIndex(t), e, i, n), a;
    }, r.prototype.minmaxDownSample = function(t, e) {
      var i = ca(this);
      return i._store = this._store.minmaxDownSample(this._getStoreDimIndex(t), e), i;
    }, r.prototype.lttbDownSample = function(t, e) {
      var i = ca(this);
      return i._store = this._store.lttbDownSample(this._getStoreDimIndex(t), e), i;
    }, r.prototype.getRawDataItem = function(t) {
      return this._store.getRawDataItem(t);
    }, r.prototype.getItemModel = function(t) {
      var e = this.hostModel, i = this.getRawDataItem(t);
      return new Tt(i, e, e && e.ecModel);
    }, r.prototype.diff = function(t) {
      var e = this;
      return new EL(t ? t.getStore().getIndices() : [], this.getStore().getIndices(), function(i) {
        return es(t, i);
      }, function(i) {
        return es(e, i);
      });
    }, r.prototype.getVisual = function(t) {
      var e = this._visual;
      return e && e[t];
    }, r.prototype.setVisual = function(t, e) {
      this._visual = this._visual || {}, ua(t) ? N(this._visual, t) : this._visual[t] = e;
    }, r.prototype.getItemVisual = function(t, e) {
      var i = this._itemVisuals[t], n = i && i[e];
      return n ?? this.getVisual(e);
    }, r.prototype.hasItemVisual = function() {
      return this._itemVisuals.length > 0;
    }, r.prototype.ensureUniqueItemVisual = function(t, e) {
      var i = this._itemVisuals, n = i[t];
      n || (n = i[t] = {});
      var a = n[e];
      return a == null && (a = this.getVisual(e), B(a) ? a = a.slice() : ua(a) && (a = N({}, a)), n[e] = a), a;
    }, r.prototype.setItemVisual = function(t, e, i) {
      var n = this._itemVisuals[t] || {};
      this._itemVisuals[t] = n, ua(e) ? N(n, e) : n[e] = i;
    }, r.prototype.clearAllVisual = function() {
      this._visual = {}, this._itemVisuals = [];
    }, r.prototype.setLayout = function(t, e) {
      ua(t) ? N(this._layout, t) : this._layout[t] = e;
    }, r.prototype.getLayout = function(t) {
      return this._layout[t];
    }, r.prototype.getItemLayout = function(t) {
      return this._itemLayouts[t];
    }, r.prototype.setItemLayout = function(t, e, i) {
      this._itemLayouts[t] = i ? N(this._itemLayouts[t] || {}, e) : e;
    }, r.prototype.clearItemLayouts = function() {
      this._itemLayouts.length = 0;
    }, r.prototype.setItemGraphicEl = function(t, e) {
      var i = this.hostModel && this.hostModel.seriesIndex;
      cT(i, this.dataType, t, e), this._graphicEls[t] = e;
    }, r.prototype.getItemGraphicEl = function(t) {
      return this._graphicEls[t];
    }, r.prototype.eachItemGraphicEl = function(t, e) {
      A(this._graphicEls, function(i, n) {
        i && t && t.call(e, i, n);
      });
    }, r.prototype.cloneShallow = function(t) {
      return t || (t = new r(this._schema ? this._schema : Dr(this.dimensions, this._getDimInfo, this), this.hostModel)), ch(t, this), t._store = this._store, t;
    }, r.prototype.wrapMethod = function(t, e) {
      var i = this[t];
      X(i) && (this.__wrappedMethods = this.__wrappedMethods || [], this.__wrappedMethods.push(t), this[t] = function() {
        var n = i.apply(this, arguments);
        return e.apply(this, [n].concat(Ac(arguments)));
      });
    }, r.internalField = function() {
      Ng = function(t) {
        var e = t._invertedIndicesMap;
        A(e, function(i, n) {
          var a = t._dimInfos[n], o = a.ordinalMeta, s = t._store;
          if (o) {
            i = e[n] = new $L(o.categories.length);
            for (var l = 0; l < i.length; l++)
              i[l] = Og;
            for (var l = 0; l < s.count(); l++)
              i[s.get(a.storeDimIndex, l)] = l;
          }
        });
      }, ha = function(t, e, i) {
        return Fe(t._getCategory(e, i), null);
      }, es = function(t, e) {
        var i = t._idList[e];
        return i == null && t._idDimIdx != null && (i = ha(t, t._idDimIdx, e)), i == null && (i = HL + e), i;
      }, fa = function(t) {
        return B(t) || (t = t != null ? [t] : []), t;
      }, ca = function(t) {
        var e = new r(t._schema ? t._schema : Dr(t.dimensions, t._getDimInfo, t), t.hostModel);
        return ch(e, t), e;
      }, ch = function(t, e) {
        A(GL.concat(e.__wrappedMethods || []), function(i) {
          e.hasOwnProperty(i) && (t[i] = e[i]);
        }), t.__wrappedMethods = e.__wrappedMethods, A(WL, function(i) {
          t[i] = q(e[i]);
        }), t._calculationInfo = N({}, e._calculationInfo);
      }, vh = function(t, e) {
        var i = t._nameList, n = t._idList, a = t._nameDimIdx, o = t._idDimIdx, s = i[e], l = n[e];
        if (s == null && a != null && (i[e] = s = ha(t, a, e)), l == null && o != null && (n[e] = l = ha(t, o, e)), l == null && s != null) {
          var u = t._nameRepeatCount, h = u[s] = (u[s] || 0) + 1;
          l = s, h > 1 && (l += "__ec__" + h), n[e] = l;
        }
      };
    }(), r;
  }()
);
function UL(r, t) {
  sv(r) || (r = k_(r)), t = t || {};
  var e = t.coordDimensions || [], i = t.dimensionsDefine || r.dimensionsDefine || [], n = Q(), a = [], o = XL(r, e, i, t.dimensionsCount), s = t.canOmitUnusedDimensions && P1(o), l = i === r.dimensionsDefine, u = l ? I1(r) : L1(i), h = t.encodeDefine;
  !h && t.encodeDefaulter && (h = t.encodeDefaulter(r, o));
  for (var f = Q(h), v = new $_(o), c = 0; c < v.length; c++)
    v[c] = -1;
  function d(C) {
    var D = v[C];
    if (D < 0) {
      var M = i[C], I = Y(M) ? M : {
        name: M
      }, P = new Ps(), R = I.name;
      R != null && u.get(R) != null && (P.name = P.displayName = R), I.type != null && (P.type = I.type), I.displayName != null && (P.displayName = I.displayName);
      var L = a.length;
      return v[C] = L, P.storeDimIndex = C, a.push(P), P;
    }
    return a[D];
  }
  if (!s)
    for (var c = 0; c < o; c++)
      d(c);
  f.each(function(C, D) {
    var M = Bt(C).slice();
    if (M.length === 1 && !G(M[0]) && M[0] < 0) {
      f.set(D, !1);
      return;
    }
    var I = f.set(D, []);
    A(M, function(P, R) {
      var L = G(P) ? u.get(P) : P;
      L != null && L < o && (I[R] = L, g(d(L), D, R));
    });
  });
  var p = 0;
  A(e, function(C) {
    var D, M, I, P;
    if (G(C))
      D = C, P = {};
    else {
      P = C, D = P.name;
      var R = P.ordinalMeta;
      P.ordinalMeta = null, P = N({}, P), P.ordinalMeta = R, M = P.dimsDef, I = P.otherDims, P.name = P.coordDim = P.coordDimIndex = P.dimsDef = P.otherDims = null;
    }
    var L = f.get(D);
    if (L !== !1) {
      if (L = Bt(L), !L.length)
        for (var k = 0; k < (M && M.length || 1); k++) {
          for (; p < o && d(p).coordDim != null; )
            p++;
          p < o && L.push(p++);
        }
      A(L, function(z, E) {
        var F = d(z);
        if (l && P.type != null && (F.type = P.type), g(ht(F, P), D, E), F.name == null && M) {
          var H = M[E];
          !Y(H) && (H = {
            name: H
          }), F.name = F.displayName = H.name, F.defaultTooltip = H.defaultTooltip;
        }
        I && ht(F.otherDims, I);
      });
    }
  });
  function g(C, D, M) {
    T_.get(D) != null ? C.otherDims[D] = M : (C.coordDim = D, C.coordDimIndex = M, n.set(D, !0));
  }
  var m = t.generateCoord, y = t.generateCoordCount, _ = y != null;
  y = m ? y || 1 : 0;
  var b = m || "value";
  function x(C) {
    C.name == null && (C.name = C.coordDim);
  }
  if (s)
    A(a, function(C) {
      x(C);
    }), a.sort(function(C, D) {
      return C.storeDimIndex - D.storeDimIndex;
    });
  else
    for (var S = 0; S < o; S++) {
      var w = d(S), T = w.coordDim;
      T == null && (w.coordDim = ZL(b, n, _), w.coordDimIndex = 0, (!m || y <= 0) && (w.isExtraCoord = !0), y--), x(w), w.type == null && (L_(r, S) === le.Must || w.isExtraCoord && (w.otherDims.itemName != null || w.otherDims.seriesName != null)) && (w.type = "ordinal");
    }
  return YL(a), new A1({
    source: r,
    dimensions: a,
    fullDimensionCount: o,
    dimensionOmitted: s
  });
}
function YL(r) {
  for (var t = Q(), e = 0; e < r.length; e++) {
    var i = r[e], n = i.name, a = t.get(n) || 0;
    a > 0 && (i.name = n + (a - 1)), a++, t.set(n, a);
  }
}
function XL(r, t, e, i) {
  var n = Math.max(r.dimensionsDetectedCount || 1, t.length, e.length, i || 0);
  return A(t, function(a) {
    var o;
    Y(a) && (o = a.dimsDef) && (n = Math.max(n, o.length));
  }), n;
}
function ZL(r, t, e) {
  if (e || t.hasKey(r)) {
    for (var i = 0; t.hasKey(r + i); )
      i++;
    r += i;
  }
  return t.set(r, !0), r;
}
var qL = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(t) {
      this.coordSysDims = [], this.axisMap = Q(), this.categoryAxisMap = Q(), this.coordSysName = t;
    }
    return r;
  }()
);
function KL(r) {
  var t = r.get("coordinateSystem"), e = new qL(t), i = QL[t];
  if (i)
    return i(r, e, e.axisMap, e.categoryAxisMap), e;
}
var QL = {
  cartesian2d: function(r, t, e, i) {
    var n = r.getReferringComponents("xAxis", re).models[0], a = r.getReferringComponents("yAxis", re).models[0];
    t.coordSysDims = ["x", "y"], e.set("x", n), e.set("y", a), nn(n) && (i.set("x", n), t.firstCategoryDimIndex = 0), nn(a) && (i.set("y", a), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = 1));
  },
  singleAxis: function(r, t, e, i) {
    var n = r.getReferringComponents("singleAxis", re).models[0];
    t.coordSysDims = ["single"], e.set("single", n), nn(n) && (i.set("single", n), t.firstCategoryDimIndex = 0);
  },
  polar: function(r, t, e, i) {
    var n = r.getReferringComponents("polar", re).models[0], a = n.findAxisModel("radiusAxis"), o = n.findAxisModel("angleAxis");
    t.coordSysDims = ["radius", "angle"], e.set("radius", a), e.set("angle", o), nn(a) && (i.set("radius", a), t.firstCategoryDimIndex = 0), nn(o) && (i.set("angle", o), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = 1));
  },
  geo: function(r, t, e, i) {
    t.coordSysDims = ["lng", "lat"];
  },
  parallel: function(r, t, e, i) {
    var n = r.ecModel, a = n.getComponent("parallel", r.get("parallelIndex")), o = t.coordSysDims = a.dimensions.slice();
    A(a.parallelAxisIndex, function(s, l) {
      var u = n.getComponent("parallelAxis", s), h = o[l];
      e.set(h, u), nn(u) && (i.set(h, u), t.firstCategoryDimIndex == null && (t.firstCategoryDimIndex = l));
    });
  }
};
function nn(r) {
  return r.get("type") === "category";
}
function jL(r, t, e) {
  e = e || {};
  var i = e.byIndex, n = e.stackedCoordDimension, a, o, s;
  JL(t) ? a = t : (o = t.schema, a = o.dimensions, s = t.store);
  var l = !!(r && r.get("stack")), u, h, f, v;
  if (A(a, function(y, _) {
    G(y) && (a[_] = y = {
      name: y
    }), l && !y.isExtraCoord && (!i && !u && y.ordinalMeta && (u = y), !h && y.type !== "ordinal" && y.type !== "time" && (!n || n === y.coordDim) && (h = y));
  }), h && !i && !u && (i = !0), h) {
    f = "__\0ecstackresult_" + r.id, v = "__\0ecstackedover_" + r.id, u && (u.createInvertedIndices = !0);
    var c = h.coordDim, d = h.type, p = 0;
    A(a, function(y) {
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
function JL(r) {
  return !D1(r.schema);
}
function Vi(r, t) {
  return !!t && t === r.getCalculationInfo("stackedDimension");
}
function R1(r, t) {
  return Vi(r, t) ? r.getCalculationInfo("stackResultDimension") : t;
}
function t2(r, t) {
  var e = r.get("coordinateSystem"), i = ov.get(e), n;
  return t && t.coordSysDims && (n = W(t.coordSysDims, function(a) {
    var o = {
      name: a
    }, s = t.axisMap.get(a);
    if (s) {
      var l = s.get("type");
      o.type = BL(l);
    }
    return o;
  })), n || (n = i && (i.getDimensionsInfo ? i.getDimensionsInfo() : i.dimensions.slice()) || ["x", "y"]), n;
}
function e2(r, t, e) {
  var i, n;
  return e && A(r, function(a, o) {
    var s = a.coordDim, l = e.categoryAxisMap.get(s);
    l && (i == null && (i = o), a.ordinalMeta = l.getOrdinalMeta(), t && (a.createInvertedIndices = !0)), a.otherDims.itemName != null && (n = !0);
  }), !n && i != null && (r[i].otherDims.itemName = 0), i;
}
function _v(r, t, e) {
  e = e || {};
  var i = t.getSourceManager(), n, a = !1;
  n = i.getSource(), a = n.sourceFormat === Ie;
  var o = KL(t), s = t2(t, o), l = e.useEncodeDefaulter, u = X(l) ? l : l ? pt(jC, s, t) : null, h = {
    coordDimensions: s,
    generateCoord: e.generateCoord,
    encodeDefine: t.getEncode(),
    encodeDefaulter: u,
    canOmitUnusedDimensions: !a
  }, f = UL(n, h), v = e2(f.dimensions, e.createInvertedIndices, o), c = a ? null : i.getSharedDataStore(f), d = jL(t, {
    schema: f,
    store: c
  }), p = new Ga(f, t);
  p.setCalculationInfo(d);
  var g = v != null && r2(n) ? function(m, y, _, b) {
    return b === v ? _ : this.defaultDimValueGetter(m, y, _, b);
  } : null;
  return p.hasItemOption = !1, p.initData(
    // Try to reuse the data store in sourceManager if using dataset.
    a ? n : c,
    null,
    g
  ), p;
}
function r2(r) {
  if (r.sourceFormat === Ie) {
    var t = i2(r.data || []);
    return !B(vo(t));
  }
}
function i2(r) {
  for (var t = 0; t < r.length && r[t] == null; )
    t++;
  return r[t];
}
var ar = (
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
Ml(ar);
var n2 = 0, Uf = (
  /** @class */
  function() {
    function r(t) {
      this.categories = t.categories || [], this._needCollect = t.needCollect, this._deduplication = t.deduplication, this.uid = ++n2;
    }
    return r.createByAxisModel = function(t) {
      var e = t.option, i = e.data, n = i && W(i, a2);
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
      if (!G(t) && !i)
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
function a2(r) {
  return Y(r) && r.value != null ? r.value : r + "";
}
function Yf(r) {
  return r.type === "interval" || r.type === "log";
}
function o2(r, t, e, i) {
  var n = {}, a = r[1] - r[0], o = n.interval = M0(a / t);
  e != null && o < e && (o = n.interval = e), i != null && o > i && (o = n.interval = i);
  var s = n.intervalPrecision = k1(o), l = n.niceTickExtent = [Dt(Math.ceil(r[0] / o) * o, s), Dt(Math.floor(r[1] / o) * o, s)];
  return s2(l, r), n;
}
function dh(r) {
  var t = Math.pow(10, Oc(r)), e = r / t;
  return e ? e === 2 ? e = 3 : e === 3 ? e = 5 : e *= 2 : e = 1, Dt(e * t);
}
function k1(r) {
  return Je(r) + 2;
}
function Bg(r, t, e) {
  r[t] = Math.max(Math.min(r[t], e[1]), e[0]);
}
function s2(r, t) {
  !isFinite(r[0]) && (r[0] = t[0]), !isFinite(r[1]) && (r[1] = t[1]), Bg(r, 0, t), Bg(r, 1, t), r[0] > r[1] && (r[0] = r[1]);
}
function Xl(r, t) {
  return r >= t[0] && r <= t[1];
}
function Zl(r, t) {
  return t[1] === t[0] ? 0.5 : (r - t[0]) / (t[1] - t[0]);
}
function ql(r, t) {
  return r * (t[1] - t[0]) + t[0];
}
var bv = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      i.type = "ordinal";
      var n = i.getSetting("ordinalMeta");
      return n || (n = new Uf({})), B(n) && (n = new Uf({
        categories: W(n, function(a) {
          return Y(a) ? a.value : a;
        })
      })), i._ordinalMeta = n, i._extent = i.getSetting("extent") || [0, n.categories.length - 1], i;
    }
    return t.prototype.parse = function(e) {
      return e == null ? NaN : G(e) ? this._ordinalMeta.getOrdinal(e) : Math.round(e);
    }, t.prototype.contain = function(e) {
      return e = this.parse(e), Xl(e, this._extent) && this._ordinalMeta.categories[e] != null;
    }, t.prototype.normalize = function(e) {
      return e = this._getTickNumber(this.parse(e)), Zl(e, this._extent);
    }, t.prototype.scale = function(e) {
      return e = Math.round(ql(e, this._extent)), this.getRawOrdinalNumber(e);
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
  }(ar)
);
ar.registerClass(bv);
var ci = Dt, Hn = (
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
      return Xl(e, this._extent);
    }, t.prototype.normalize = function(e) {
      return Zl(e, this._extent);
    }, t.prototype.scale = function(e) {
      return ql(e, this._extent);
    }, t.prototype.setExtent = function(e, i) {
      var n = this._extent;
      isNaN(e) || (n[0] = parseFloat(e)), isNaN(i) || (n[1] = parseFloat(i));
    }, t.prototype.unionExtent = function(e) {
      var i = this._extent;
      e[0] < i[0] && (i[0] = e[0]), e[1] > i[1] && (i[1] = e[1]), this.setExtent(i[0], i[1]);
    }, t.prototype.getInterval = function() {
      return this._interval;
    }, t.prototype.setInterval = function(e) {
      this._interval = e, this._niceExtent = this._extent.slice(), this._intervalPrecision = k1(e);
    }, t.prototype.getTicks = function(e) {
      var i = this._interval, n = this._extent, a = this._niceExtent, o = this._intervalPrecision, s = [];
      if (!i)
        return s;
      var l = 1e4;
      n[0] < a[0] && (e ? s.push({
        value: ci(a[0] - i, o)
      }) : s.push({
        value: n[0]
      }));
      for (var u = a[0]; u <= a[1] && (s.push({
        value: u
      }), u = ci(u + i, o), u !== s[s.length - 1].value); )
        if (s.length > l)
          return [];
      var h = s.length ? s[s.length - 1].value : a[1];
      return n[1] > h && (e ? s.push({
        value: ci(h + i, o)
      }) : s.push({
        value: n[1]
      })), s;
    }, t.prototype.getMinorTicks = function(e) {
      for (var i = this.getTicks(!0), n = [], a = this.getExtent(), o = 1; o < i.length; o++) {
        for (var s = i[o], l = i[o - 1], u = 0, h = [], f = s.value - l.value, v = f / e; u < e - 1; ) {
          var c = ci(l.value + (u + 1) * v);
          c > a[0] && c < a[1] && h.push(c), u++;
        }
        n.push(h);
      }
      return n;
    }, t.prototype.getLabel = function(e, i) {
      if (e == null)
        return "";
      var n = i && i.precision;
      n == null ? n = Je(e.value) || 0 : n === "auto" && (n = this._intervalPrecision);
      var a = ci(e.value, n, !0);
      return S_(a);
    }, t.prototype.calcNiceTicks = function(e, i, n) {
      e = e || 5;
      var a = this._extent, o = a[1] - a[0];
      if (isFinite(o)) {
        o < 0 && (o = -o, a.reverse());
        var s = o2(a, e, i, n);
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
      e.fixMin || (i[0] = ci(Math.floor(i[0] / o) * o)), e.fixMax || (i[1] = ci(Math.ceil(i[1] / o) * o));
    }, t.prototype.setNiceExtent = function(e, i) {
      this._niceExtent = [e, i];
    }, t.type = "interval", t;
  }(ar)
);
ar.registerClass(Hn);
var E1 = typeof Float32Array < "u", l2 = E1 ? Float32Array : Array;
function fr(r) {
  return B(r) ? E1 ? new Float32Array(r) : r : new l2(r);
}
var u2 = "__ec_stack_";
function O1(r) {
  return r.get("stack") || u2 + r.seriesIndex;
}
function Sv(r) {
  return r.dim + r.index;
}
function N1(r, t) {
  var e = [];
  return t.eachSeriesByType(r, function(i) {
    z1(i) && e.push(i);
  }), e;
}
function h2(r) {
  var t = {};
  A(r, function(l) {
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
function B1(r) {
  var t = h2(r), e = [];
  return A(r, function(i) {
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
    var d = wt(i.get("barWidth"), s), p = wt(i.get("barMaxWidth"), s), g = wt(
      // barMinWidth by default is 0.5 / 1 in cartesian. Because in value axis,
      // the auto-calculated bar width might be less than 0.5 / 1.
      i.get("barMinWidth") || (F1(i) ? 0.5 : 1),
      s
    ), m = i.get("barGap"), y = i.get("barCategoryGap");
    e.push({
      bandWidth: s,
      barWidth: d,
      barMaxWidth: p,
      barMinWidth: g,
      barGap: m,
      barCategoryGap: y,
      axisKey: Sv(a),
      stackId: O1(i)
    });
  }), f2(e);
}
function f2(r) {
  var t = {};
  A(r, function(i, n) {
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
  return A(t, function(i, n) {
    e[n] = {};
    var a = i.stacks, o = i.bandWidth, s = i.categoryGap;
    if (s == null) {
      var l = mt(a).length;
      s = Math.max(35 - l * 4, 15) + "%";
    }
    var u = wt(s, o), h = wt(i.gap, 1), f = i.remainedWidth, v = i.autoWidthCount, c = (f - u) / (v + (v - 1) * h);
    c = Math.max(c, 0), A(a, function(m) {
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
    A(a, function(m, y) {
      m.width || (m.width = c), p = m, d += m.width * (1 + h);
    }), p && (d -= p.width * h);
    var g = -d / 2;
    A(a, function(m, y) {
      e[n][y] = e[n][y] || {
        bandWidth: o,
        offset: g,
        width: m.width
      }, g += m.width * (1 + h);
    });
  }), e;
}
function c2(r, t, e) {
  if (r && t) {
    var i = r[Sv(t)];
    return i;
  }
}
function v2(r, t) {
  var e = N1(r, t), i = B1(e);
  A(e, function(n) {
    var a = n.getData(), o = n.coordinateSystem, s = o.getBaseAxis(), l = O1(n), u = i[Sv(s)][l], h = u.offset, f = u.width;
    a.setLayout({
      bandWidth: u.bandWidth,
      offset: h,
      size: f
    });
  });
}
function d2(r) {
  return {
    seriesType: r,
    plan: fv(),
    reset: function(t) {
      if (z1(t)) {
        var e = t.getData(), i = t.coordinateSystem, n = i.getBaseAxis(), a = i.getOtherAxis(n), o = e.getDimensionIndex(e.mapDimension(a.dim)), s = e.getDimensionIndex(e.mapDimension(n.dim)), l = t.get("showBackground", !0), u = e.mapDimension(a.dim), h = e.getCalculationInfo("stackResultDimension"), f = Vi(e, u) && !!e.getCalculationInfo("stackedOnSeries"), v = a.isHorizontal(), c = p2(n, a), d = F1(t), p = t.get("barMinHeight") || 0, g = h && e.getDimensionIndex(h), m = e.getLayout("size"), y = e.getLayout("offset");
        return {
          progress: function(_, b) {
            for (var x = _.count, S = d && fr(x * 3), w = d && l && fr(x * 3), T = d && fr(x), C = i.master.getRect(), D = v ? C.width : C.height, M, I = b.getStore(), P = 0; (M = _.next()) != null; ) {
              var R = I.get(f ? g : o, M), L = I.get(s, M), k = c, z = void 0;
              f && (z = +R - I.get(o, M));
              var E = void 0, F = void 0, H = void 0, $ = void 0;
              if (v) {
                var V = i.dataToPoint([R, L]);
                if (f) {
                  var lt = i.dataToPoint([z, L]);
                  k = lt[0];
                }
                E = k, F = V[1] + y, H = V[0] - k, $ = m, Math.abs(H) < p && (H = (H < 0 ? -1 : 1) * p);
              } else {
                var V = i.dataToPoint([L, R]);
                if (f) {
                  var lt = i.dataToPoint([L, z]);
                  k = lt[1];
                }
                E = V[0] + y, F = k, H = m, $ = V[1] - k, Math.abs($) < p && ($ = ($ <= 0 ? -1 : 1) * p);
              }
              d ? (S[P] = E, S[P + 1] = F, S[P + 2] = v ? H : $, w && (w[P] = v ? C.x : E, w[P + 1] = v ? F : C.y, w[P + 2] = D), T[M] = M) : b.setItemLayout(M, {
                x: E,
                y: F,
                width: H,
                height: $
              }), P += 3;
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
function z1(r) {
  return r.coordinateSystem && r.coordinateSystem.type === "cartesian2d";
}
function F1(r) {
  return r.pipelineContext && r.pipelineContext.large;
}
function p2(r, t) {
  var e = t.model.get("startValue");
  return e || (e = 0), t.toGlobalCoord(t.dataToCoord(t.type === "log" ? e > 0 ? e : 1 : e));
}
var g2 = function(r, t, e, i) {
  for (; e < i; ) {
    var n = e + i >>> 1;
    r[n][1] < t ? e = n + 1 : i = n;
  }
  return e;
}, V1 = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "time", i;
    }
    return t.prototype.getLabel = function(e) {
      var i = this.getSetting("useUTC");
      return Nl(e.value, Lp[$C(Tn(this._minLevelUnit))] || Lp.second, i, this.getSetting("locale"));
    }, t.prototype.getFormattedLabel = function(e, i, n) {
      var a = this.getSetting("useUTC"), o = this.getSetting("locale");
      return HC(e, i, n, o, a);
    }, t.prototype.getTicks = function() {
      var e = this._interval, i = this._extent, n = [];
      if (!e)
        return n;
      n.push({
        value: i[0],
        level: 0
      });
      var a = this.getSetting("useUTC"), o = w2(this._minLevelUnit, this._approxInterval, a, i);
      return n = n.concat(o), n.push({
        value: i[1],
        level: 0
      }), n;
    }, t.prototype.calcNiceExtent = function(e) {
      var i = this._extent;
      if (i[0] === i[1] && (i[0] -= Te, i[1] += Te), i[1] === -1 / 0 && i[0] === 1 / 0) {
        var n = /* @__PURE__ */ new Date();
        i[1] = +new Date(n.getFullYear(), n.getMonth(), n.getDate()), i[0] = i[1] - Te;
      }
      this.calcNiceTicks(e.splitNumber, e.minInterval, e.maxInterval);
    }, t.prototype.calcNiceTicks = function(e, i, n) {
      e = e || 10;
      var a = this._extent, o = a[1] - a[0];
      this._approxInterval = o / e, i != null && this._approxInterval < i && (this._approxInterval = i), n != null && this._approxInterval > n && (this._approxInterval = n);
      var s = rs.length, l = Math.min(g2(rs, this._approxInterval, 0, s), s - 1);
      this._interval = rs[l][1], this._minLevelUnit = rs[Math.max(l - 1, 0)][0];
    }, t.prototype.parse = function(e) {
      return yt(e) ? e : +mr(e);
    }, t.prototype.contain = function(e) {
      return Xl(this.parse(e), this._extent);
    }, t.prototype.normalize = function(e) {
      return Zl(this.parse(e), this._extent);
    }, t.prototype.scale = function(e) {
      return ql(e, this._extent);
    }, t.type = "time", t;
  }(Hn)
), rs = [
  // Format                           interval
  ["second", tv],
  ["minute", ev],
  ["hour", Fa],
  ["quarter-day", Fa * 6],
  ["half-day", Fa * 12],
  ["day", Te * 1.2],
  ["half-week", Te * 3.5],
  ["week", Te * 7],
  ["month", Te * 31],
  ["quarter", Te * 95],
  ["half-year", Dp / 2],
  ["year", Dp]
  // 1Y
];
function m2(r, t, e, i) {
  var n = mr(t), a = mr(e), o = function(d) {
    return Ip(n, d, i) === Ip(a, d, i);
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
function y2(r, t) {
  return r /= Te, r > 16 ? 16 : r > 7.5 ? 7 : r > 3.5 ? 4 : r > 1.5 ? 2 : 1;
}
function _2(r) {
  var t = 30 * Te;
  return r /= t, r > 6 ? 6 : r > 3 ? 3 : r > 2 ? 2 : 1;
}
function b2(r) {
  return r /= Fa, r > 12 ? 12 : r > 6 ? 6 : r > 3.5 ? 4 : r > 2 ? 2 : 1;
}
function zg(r, t) {
  return r /= t ? ev : tv, r > 30 ? 30 : r > 20 ? 20 : r > 15 ? 15 : r > 10 ? 10 : r > 5 ? 5 : r > 2 ? 2 : 1;
}
function S2(r) {
  return M0(r);
}
function x2(r, t, e) {
  var i = new Date(r);
  switch (Tn(t)) {
    case "year":
    case "month":
      i[p_(e)](0);
    case "day":
      i[g_(e)](1);
    case "hour":
      i[m_(e)](0);
    case "minute":
      i[y_(e)](0);
    case "second":
      i[__(e)](0), i[b_(e)](0);
  }
  return i.getTime();
}
function w2(r, t, e, i) {
  var n = 1e4, a = v_, o = 0;
  function s(D, M, I, P, R, L, k) {
    for (var z = new Date(M), E = M, F = z[P](); E < I && E <= i[1]; )
      k.push({
        value: E
      }), F += D, z[R](F), E = z.getTime();
    k.push({
      value: E,
      notAdd: !0
    });
  }
  function l(D, M, I) {
    var P = [], R = !M.length;
    if (!m2(Tn(D), i[0], i[1], e)) {
      R && (M = [{
        // TODO Optimize. Not include so may ticks.
        value: x2(new Date(i[0]), D, e)
      }, {
        value: i[1]
      }]);
      for (var L = 0; L < M.length - 1; L++) {
        var k = M[L].value, z = M[L + 1].value;
        if (k !== z) {
          var E = void 0, F = void 0, H = void 0, $ = !1;
          switch (D) {
            case "year":
              E = Math.max(1, Math.round(t / Te / 365)), F = rv(e), H = GC(e);
              break;
            case "half-year":
            case "quarter":
            case "month":
              E = _2(t), F = Cn(e), H = p_(e);
              break;
            case "week":
            // PENDING If week is added. Ignore day.
            case "half-week":
            case "day":
              E = y2(t), F = Bl(e), H = g_(e), $ = !0;
              break;
            case "half-day":
            case "quarter-day":
            case "hour":
              E = b2(t), F = io(e), H = m_(e);
              break;
            case "minute":
              E = zg(t, !0), F = zl(e), H = y_(e);
              break;
            case "second":
              E = zg(t, !1), F = Fl(e), H = __(e);
              break;
            case "millisecond":
              E = S2(t), F = Vl(e), H = b_(e);
              break;
          }
          s(E, k, z, F, H, $, P), D === "year" && I.length > 1 && L === 0 && I.unshift({
            value: I[0].value - E
          });
        }
      }
      for (var L = 0; L < P.length; L++)
        I.push(P[L]);
      return P;
    }
  }
  for (var u = [], h = [], f = 0, v = 0, c = 0; c < a.length && o++ < n; ++c) {
    var d = Tn(a[c]);
    if (VC(a[c])) {
      l(a[c], u[u.length - 1] || [], h);
      var p = a[c + 1] ? Tn(a[c + 1]) : null;
      if (d !== p) {
        if (h.length) {
          v = f, h.sort(function(D, M) {
            return D.value - M.value;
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
  for (var b = Mt(W(u, function(D) {
    return Mt(D, function(M) {
      return M.value >= i[0] && M.value <= i[1] && !M.notAdd;
    });
  }), function(D) {
    return D.length > 0;
  }), x = [], S = b.length - 1, c = 0; c < b.length; ++c)
    for (var w = b[c], T = 0; T < w.length; ++T)
      x.push({
        value: w[T].value,
        level: S - c
      });
  x.sort(function(D, M) {
    return D.value - M.value;
  });
  for (var C = [], c = 0; c < x.length; ++c)
    (c === 0 || x[c].value !== x[c - 1].value) && C.push(x[c]);
  return C;
}
ar.registerClass(V1);
var Fg = ar.prototype, Wa = Hn.prototype, M2 = Dt, T2 = Math.floor, C2 = Math.ceil, is = Math.pow, ke = Math.log, xv = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "log", e.base = 10, e._originalScale = new Hn(), e._interval = 0, e;
    }
    return t.prototype.getTicks = function(e) {
      var i = this._originalScale, n = this._extent, a = i.getExtent(), o = Wa.getTicks.call(this, e);
      return W(o, function(s) {
        var l = s.value, u = Dt(is(this.base, l));
        return u = l === n[0] && this._fixMin ? ns(u, a[0]) : u, u = l === n[1] && this._fixMax ? ns(u, a[1]) : u, {
          value: u
        };
      }, this);
    }, t.prototype.setExtent = function(e, i) {
      var n = ke(this.base);
      e = ke(Math.max(0, e)) / n, i = ke(Math.max(0, i)) / n, Wa.setExtent.call(this, e, i);
    }, t.prototype.getExtent = function() {
      var e = this.base, i = Fg.getExtent.call(this);
      i[0] = is(e, i[0]), i[1] = is(e, i[1]);
      var n = this._originalScale, a = n.getExtent();
      return this._fixMin && (i[0] = ns(i[0], a[0])), this._fixMax && (i[1] = ns(i[1], a[1])), i;
    }, t.prototype.unionExtent = function(e) {
      this._originalScale.unionExtent(e);
      var i = this.base;
      e[0] = ke(e[0]) / ke(i), e[1] = ke(e[1]) / ke(i), Fg.unionExtent.call(this, e);
    }, t.prototype.unionExtentFromData = function(e, i) {
      this.unionExtent(e.getApproximateExtent(i));
    }, t.prototype.calcNiceTicks = function(e) {
      e = e || 10;
      var i = this._extent, n = i[1] - i[0];
      if (!(n === 1 / 0 || n <= 0)) {
        var a = Kw(n), o = e / n * a;
        for (o <= 0.5 && (a *= 10); !isNaN(a) && Math.abs(a) < 1 && Math.abs(a) > 0; )
          a *= 10;
        var s = [Dt(C2(i[0] / a) * a), Dt(T2(i[1] / a) * a)];
        this._interval = a, this._niceExtent = s;
      }
    }, t.prototype.calcNiceExtent = function(e) {
      Wa.calcNiceExtent.call(this, e), this._fixMin = e.fixMin, this._fixMax = e.fixMax;
    }, t.prototype.parse = function(e) {
      return e;
    }, t.prototype.contain = function(e) {
      return e = ke(e) / ke(this.base), Xl(e, this._extent);
    }, t.prototype.normalize = function(e) {
      return e = ke(e) / ke(this.base), Zl(e, this._extent);
    }, t.prototype.scale = function(e) {
      return e = ql(e, this._extent), is(this.base, e);
    }, t.type = "log", t;
  }(ar)
), $1 = xv.prototype;
$1.getMinorTicks = Wa.getMinorTicks;
$1.getLabel = Wa.getLabel;
function ns(r, t) {
  return M2(r, Je(t));
}
ar.registerClass(xv);
var A2 = (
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
      X(o) ? this._modelMinNum = as(t, o({
        min: i[0],
        max: i[1]
      })) : o !== "dataMin" && (this._modelMinNum = as(t, o));
      var s = this._modelMaxRaw = e.get("max", !0);
      if (X(s) ? this._modelMaxNum = as(t, s({
        min: i[0],
        max: i[1]
      })) : s !== "dataMax" && (this._modelMaxNum = as(t, s)), n)
        this._axisDataLen = e.getCategories().length;
      else {
        var l = e.get("boundaryGap"), u = B(l) ? l : [l || 0, l || 0];
        typeof u[0] == "boolean" || typeof u[1] == "boolean" ? this._boundaryGapInner = [0, 0] : this._boundaryGapInner = [rr(u[0], 1), rr(u[1], 1)];
      }
    }, r.prototype.calculate = function() {
      var t = this._isOrdinal, e = this._dataMin, i = this._dataMax, n = this._axisDataLen, a = this._boundaryGapInner, o = t ? null : i - e || Math.abs(e), s = this._modelMinRaw === "dataMin" ? e : this._modelMinNum, l = this._modelMaxRaw === "dataMax" ? i : this._modelMaxNum, u = s != null, h = l != null;
      s == null && (s = t ? n ? 0 : NaN : e - a[0] * o), l == null && (l = t ? n ? n - 1 : NaN : i + a[1] * o), (s == null || !isFinite(s)) && (s = NaN), (l == null || !isFinite(l)) && (l = NaN);
      var f = Bs(s) || Bs(l) || t && !n;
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
      this[L2[t]] = e;
    }, r.prototype.setDeterminedMinMax = function(t, e) {
      var i = D2[t];
      this[i] = e;
    }, r.prototype.freeze = function() {
      this.frozen = !0;
    }, r;
  }()
), D2 = {
  min: "_determinedMin",
  max: "_determinedMax"
}, L2 = {
  min: "_dataMin",
  max: "_dataMax"
};
function H1(r, t, e) {
  var i = r.rawExtentInfo;
  return i || (i = new A2(r, t, e), r.rawExtentInfo = i, i);
}
function as(r, t) {
  return t == null ? null : Bs(t) ? NaN : r.parse(t);
}
function G1(r, t) {
  var e = r.type, i = H1(r, t, r.getExtent()).calculate();
  r.setBlank(i.isBlank);
  var n = i.min, a = i.max, o = t.ecModel;
  if (o && e === "time") {
    var s = N1("bar", o), l = !1;
    if (A(s, function(f) {
      l = l || f.getBaseAxis() === t.axis;
    }), l) {
      var u = B1(s), h = I2(n, a, t, u);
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
function I2(r, t, e, i) {
  var n = e.axis.getExtent(), a = Math.abs(n[1] - n[0]), o = c2(i, e.axis);
  if (o === void 0)
    return {
      min: r,
      max: t
    };
  var s = 1 / 0;
  A(o, function(c) {
    s = Math.min(c.offset, s);
  });
  var l = -1 / 0;
  A(o, function(c) {
    l = Math.max(c.offset + c.width, l);
  }), s = Math.abs(s), l = Math.abs(l);
  var u = s + l, h = t - r, f = 1 - (s + l) / a, v = h / f - h;
  return t += v * (l / u), r -= v * (s / u), {
    min: r,
    max: t
  };
}
function Vg(r, t) {
  var e = t, i = G1(r, e), n = i.extent, a = e.get("splitNumber");
  r instanceof xv && (r.base = e.get("logBase"));
  var o = r.type, s = e.get("interval"), l = o === "interval" || o === "time";
  r.setExtent(n[0], n[1]), r.calcNiceExtent({
    splitNumber: a,
    fixMin: i.fixMin,
    fixMax: i.fixMax,
    minInterval: l ? e.get("minInterval") : null,
    maxInterval: l ? e.get("maxInterval") : null
  }), s != null && r.setInterval && r.setInterval(s);
}
function P2(r, t) {
  if (t = t || r.get("type"), t)
    switch (t) {
      // Buildin scale
      case "category":
        return new bv({
          ordinalMeta: r.getOrdinalMeta ? r.getOrdinalMeta() : r.getCategories(),
          extent: [1 / 0, -1 / 0]
        });
      case "time":
        return new V1({
          locale: r.ecModel.getLocaleModel(),
          useUTC: r.ecModel.get("useUTC")
        });
      default:
        return new (ar.getClass(t) || Hn)();
    }
}
function R2(r) {
  var t = r.scale.getExtent(), e = t[0], i = t[1];
  return !(e > 0 && i > 0 || e < 0 && i < 0);
}
function Gn(r) {
  var t = r.getLabelModel().get("formatter"), e = r.type === "category" ? r.scale.getExtent()[0] : null;
  return r.scale.type === "time" ? /* @__PURE__ */ function(i) {
    return function(n, a) {
      return r.scale.getFormattedLabel(n, a, i);
    };
  }(t) : G(t) ? /* @__PURE__ */ function(i) {
    return function(n) {
      var a = r.scale.getLabel(n), o = i.replace("{value}", a ?? "");
      return o;
    };
  }(t) : X(t) ? /* @__PURE__ */ function(i) {
    return function(n, a) {
      return e != null && (a = n.value - e), i(wv(r, n), a, n.level != null ? {
        level: n.level
      } : null);
    };
  }(t) : function(i) {
    return r.scale.getLabel(i);
  };
}
function wv(r, t) {
  return r.type === "category" ? r.scale.getLabel(t) : t.value;
}
function k2(r) {
  var t = r.model, e = r.scale;
  if (!(!t.get(["axisLabel", "show"]) || e.isBlank())) {
    var i, n, a = e.getExtent();
    e instanceof bv ? n = e.count() : (i = e.getTicks(), n = i.length);
    var o = r.getLabelModel(), s = Gn(r), l, u = 1;
    n > 40 && (u = Math.ceil(n / 40));
    for (var h = 0; h < n; h += u) {
      var f = i ? i[h] : {
        value: a[0] + h
      }, v = s(f, h), c = o.getTextRect(v), d = E2(c, o.get("rotate") || 0);
      l ? l.union(d) : l = d;
    }
    return l;
  }
}
function E2(r, t) {
  var e = t * Math.PI / 180, i = r.width, n = r.height, a = i * Math.abs(Math.cos(e)) + Math.abs(n * Math.sin(e)), o = i * Math.abs(Math.sin(e)) + Math.abs(n * Math.cos(e)), s = new ut(r.x, r.y, a, o);
  return s;
}
function Mv(r) {
  var t = r.get("interval");
  return t ?? "auto";
}
function W1(r) {
  return r.type === "category" && Mv(r.getLabelModel()) === 0;
}
function U1(r, t) {
  var e = {};
  return A(r.mapDimensionsAll(t), function(i) {
    e[R1(r, i)] = !0;
  }), mt(e);
}
function O2(r, t, e) {
  t && A(U1(t, e), function(i) {
    var n = t.getApproximateExtent(i);
    n[0] < r[0] && (r[0] = n[0]), n[1] > r[1] && (r[1] = n[1]);
  });
}
var N2 = (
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
), $g = [], B2 = {
  registerPreprocessor: M1,
  registerProcessor: T1,
  registerPostInit: DL,
  registerPostUpdate: LL,
  registerUpdateLifecycle: mv,
  registerAction: Hi,
  registerCoordinateSystem: IL,
  registerLayout: PL,
  registerVisual: Gi,
  registerTransform: kL,
  registerLoading: C1,
  registerMap: RL,
  registerImpl: lL,
  PRIORITY: SL,
  ComponentModel: ct,
  ComponentView: ve,
  SeriesModel: ir,
  ChartView: $e,
  // TODO Use ComponentModel and SeriesModel instead of Constructor
  registerComponentModel: function(r) {
    ct.registerClass(r);
  },
  registerComponentView: function(r) {
    ve.registerClass(r);
  },
  registerSeriesModel: function(r) {
    ir.registerClass(r);
  },
  registerChartView: function(r) {
    $e.registerClass(r);
  },
  registerSubTypeDefaulter: function(r, t) {
    ct.registerSubTypeDefaulter(r, t);
  },
  registerPainter: function(r, t) {
    Uw(r, t);
  }
};
function Le(r) {
  if (B(r)) {
    A(r, function(t) {
      Le(t);
    });
    return;
  }
  st($g, r) >= 0 || ($g.push(r), X(r) && (r = {
    install: r
  }), r.install(B2));
}
var lo = _t();
function Y1(r, t) {
  var e = W(t, function(i) {
    return r.scale.parse(i);
  });
  return r.type === "time" && e.length > 0 && (e.sort(), e.unshift(e[0]), e.push(e[e.length - 1])), e;
}
function z2(r) {
  var t = r.getLabelModel().get("customValues");
  if (t) {
    var e = Gn(r), i = r.scale.getExtent(), n = Y1(r, t), a = Mt(n, function(o) {
      return o >= i[0] && o <= i[1];
    });
    return {
      labels: W(a, function(o) {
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
  return r.type === "category" ? V2(r) : H2(r);
}
function F2(r, t) {
  var e = r.getTickModel().get("customValues");
  if (e) {
    var i = r.scale.getExtent(), n = Y1(r, e);
    return {
      ticks: Mt(n, function(a) {
        return a >= i[0] && a <= i[1];
      })
    };
  }
  return r.type === "category" ? $2(r, t) : {
    ticks: W(r.scale.getTicks(), function(a) {
      return a.value;
    })
  };
}
function V2(r) {
  var t = r.getLabelModel(), e = X1(r, t);
  return !t.get("show") || r.scale.isBlank() ? {
    labels: [],
    labelCategoryInterval: e.labelCategoryInterval
  } : e;
}
function X1(r, t) {
  var e = Z1(r, "labels"), i = Mv(t), n = q1(e, i);
  if (n)
    return n;
  var a, o;
  return X(i) ? a = j1(r, i) : (o = i === "auto" ? G2(r) : i, a = Q1(r, o)), K1(e, i, {
    labels: a,
    labelCategoryInterval: o
  });
}
function $2(r, t) {
  var e = Z1(r, "ticks"), i = Mv(t), n = q1(e, i);
  if (n)
    return n;
  var a, o;
  if ((!t.get("show") || r.scale.isBlank()) && (a = []), X(i))
    a = j1(r, i, !0);
  else if (i === "auto") {
    var s = X1(r, r.getLabelModel());
    o = s.labelCategoryInterval, a = W(s.labels, function(l) {
      return l.tickValue;
    });
  } else
    o = i, a = Q1(r, o, !0);
  return K1(e, i, {
    ticks: a,
    tickCategoryInterval: o
  });
}
function H2(r) {
  var t = r.scale.getTicks(), e = Gn(r);
  return {
    labels: W(t, function(i, n) {
      return {
        level: i.level,
        formattedLabel: e(i, n),
        rawLabel: r.scale.getLabel(i),
        tickValue: i.value
      };
    })
  };
}
function Z1(r, t) {
  return lo(r)[t] || (lo(r)[t] = []);
}
function q1(r, t) {
  for (var e = 0; e < r.length; e++)
    if (r[e].key === t)
      return r[e].value;
}
function K1(r, t, e) {
  return r.push({
    key: t,
    value: e
  }), e;
}
function G2(r) {
  var t = lo(r).autoInterval;
  return t ?? (lo(r).autoInterval = r.calculateCategoryInterval());
}
function W2(r) {
  var t = U2(r), e = Gn(r), i = (t.axisRotate - t.labelRotate) / 180 * Math.PI, n = r.scale, a = n.getExtent(), o = n.count();
  if (a[1] - a[0] < 1)
    return 0;
  var s = 1;
  o > 40 && (s = Math.max(1, Math.floor(o / 40)));
  for (var l = a[0], u = r.dataToCoord(l + 1) - r.dataToCoord(l), h = Math.abs(u * Math.cos(i)), f = Math.abs(u * Math.sin(i)), v = 0, c = 0; l <= a[1]; l += s) {
    var d = 0, p = 0, g = kc(e({
      value: l
    }), t.font, "center", "top");
    d = g.width * 1.3, p = g.height * 1.3, v = Math.max(v, d, 7), c = Math.max(c, p, 7);
  }
  var m = v / h, y = c / f;
  isNaN(m) && (m = 1 / 0), isNaN(y) && (y = 1 / 0);
  var _ = Math.max(0, Math.floor(Math.min(m, y))), b = lo(r.model), x = r.getExtent(), S = b.lastAutoInterval, w = b.lastTickCount;
  return S != null && w != null && Math.abs(S - _) <= 1 && Math.abs(w - o) <= 1 && S > _ && b.axisExtent0 === x[0] && b.axisExtent1 === x[1] ? _ = S : (b.lastTickCount = o, b.lastAutoInterval = _, b.axisExtent0 = x[0], b.axisExtent1 = x[1]), _;
}
function U2(r) {
  var t = r.getLabelModel();
  return {
    axisRotate: r.getRotate ? r.getRotate() : r.isHorizontal && !r.isHorizontal() ? 90 : 0,
    labelRotate: t.get("rotate") || 0,
    font: t.getFont()
  };
}
function Q1(r, t, e) {
  var i = Gn(r), n = r.scale, a = n.getExtent(), o = r.getLabelModel(), s = [], l = Math.max((t || 0) + 1, 1), u = a[0], h = n.count();
  u !== 0 && l > 1 && h / l > 2 && (u = Math.round(Math.ceil(u / l) * l));
  var f = W1(r), v = o.get("showMinLabel") || f, c = o.get("showMaxLabel") || f;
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
function j1(r, t, e) {
  var i = r.scale, n = Gn(r), a = [];
  return A(i.getTicks(), function(o) {
    var s = i.getLabel(o), l = o.value;
    t(o.value, s) && a.push(e ? l : {
      formattedLabel: n(o),
      rawLabel: s,
      tickValue: l
    });
  }), a;
}
var Hg = [0, 1], Y2 = (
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
      return x0(t || this.scale.getExtent(), this._extent);
    }, r.prototype.setExtent = function(t, e) {
      var i = this._extent;
      i[0] = t, i[1] = e;
    }, r.prototype.dataToCoord = function(t, e) {
      var i = this._extent, n = this.scale;
      return t = n.normalize(t), this.onBand && n.type === "ordinal" && (i = i.slice(), Gg(i, n.count())), xt(t, Hg, i, e);
    }, r.prototype.coordToData = function(t, e) {
      var i = this._extent, n = this.scale;
      this.onBand && n.type === "ordinal" && (i = i.slice(), Gg(i, n.count()));
      var a = xt(t, i, Hg, e);
      return this.scale.scale(a);
    }, r.prototype.pointToData = function(t, e) {
    }, r.prototype.getTicksCoords = function(t) {
      t = t || {};
      var e = t.tickModel || this.getTickModel(), i = F2(this, e), n = i.ticks, a = W(n, function(s) {
        return {
          coord: this.dataToCoord(this.scale.type === "ordinal" ? this.scale.getRawOrdinalNumber(s) : s),
          tickValue: s
        };
      }, this), o = e.get("alignWithLabel");
      return X2(this, a, o, t.clamp), a;
    }, r.prototype.getMinorTicksCoords = function() {
      if (this.scale.type === "ordinal")
        return [];
      var t = this.model.getModel("minorTick"), e = t.get("splitNumber");
      e > 0 && e < 100 || (e = 5);
      var i = this.scale.getMinorTicks(e), n = W(i, function(a) {
        return W(a, function(o) {
          return {
            coord: this.dataToCoord(o),
            tickValue: o
          };
        }, this);
      }, this);
      return n;
    }, r.prototype.getViewLabels = function() {
      return z2(this).labels;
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
      return W2(this);
    }, r;
  }()
);
function Gg(r, t) {
  var e = r[1] - r[0], i = t, n = e / i / 2;
  r[0] += n, r[1] -= n;
}
function X2(r, t, e, i) {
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
    A(t, function(c) {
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
    return c = Dt(c), d = Dt(d), f ? c > d : c < d;
  }
}
var va = Math.PI * 2, vi = Wr.CMD, Z2 = ["top", "right", "bottom", "left"];
function q2(r, t, e, i, n) {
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
function K2(r, t, e, i, n, a, o, s, l) {
  o -= r, s -= t;
  var u = Math.sqrt(o * o + s * s);
  o /= u, s /= u;
  var h = o * e + r, f = s * e + t;
  if (Math.abs(i - n) % va < 1e-4)
    return l[0] = h, l[1] = f, u - e;
  if (a) {
    var v = i;
    i = hr(n), n = hr(v);
  } else
    i = hr(i), n = hr(n);
  i > n && (n += va);
  var c = Math.atan2(s, o);
  if (c < 0 && (c += va), c >= i && c <= n || c + va >= i && c + va <= n)
    return l[0] = h, l[1] = f, u - e;
  var d = e * Math.cos(i) + r, p = e * Math.sin(i) + t, g = e * Math.cos(n) + r, m = e * Math.sin(n) + t, y = (d - o) * (d - o) + (p - s) * (p - s), _ = (g - o) * (g - o) + (m - s) * (m - s);
  return y < _ ? (l[0] = d, l[1] = p, Math.sqrt(y)) : (l[0] = g, l[1] = m, Math.sqrt(_));
}
function Xf(r, t, e, i, n, a, o, s) {
  var l = n - r, u = a - t, h = e - r, f = i - t, v = Math.sqrt(h * h + f * f);
  h /= v, f /= v;
  var c = l * h + u * f, d = c / v;
  s && (d = Math.min(Math.max(d, 0), 1)), d *= v;
  var p = o[0] = r + d * h, g = o[1] = t + d * f;
  return Math.sqrt((p - n) * (p - n) + (g - a) * (g - a));
}
function J1(r, t, e, i, n, a, o) {
  e < 0 && (r = r + e, e = -e), i < 0 && (t = t + i, i = -i);
  var s = r + e, l = t + i, u = o[0] = Math.min(Math.max(n, r), s), h = o[1] = Math.min(Math.max(a, t), l);
  return Math.sqrt((u - n) * (u - n) + (h - a) * (h - a));
}
var Be = [];
function Q2(r, t, e) {
  var i = J1(t.x, t.y, t.width, t.height, r.x, r.y, Be);
  return e.set(Be[0], Be[1]), i;
}
function j2(r, t, e) {
  for (var i = 0, n = 0, a = 0, o = 0, s, l, u = 1 / 0, h = t.data, f = r.x, v = r.y, c = 0; c < h.length; ) {
    var d = h[c++];
    c === 1 && (i = h[c], n = h[c + 1], a = i, o = n);
    var p = u;
    switch (d) {
      case vi.M:
        a = h[c++], o = h[c++], i = a, n = o;
        break;
      case vi.L:
        p = Xf(i, n, h[c], h[c + 1], f, v, Be, !0), i = h[c++], n = h[c++];
        break;
      case vi.C:
        p = h0(i, n, h[c++], h[c++], h[c++], h[c++], h[c], h[c + 1], f, v, Be), i = h[c++], n = h[c++];
        break;
      case vi.Q:
        p = c0(i, n, h[c++], h[c++], h[c], h[c + 1], f, v, Be), i = h[c++], n = h[c++];
        break;
      case vi.A:
        var g = h[c++], m = h[c++], y = h[c++], _ = h[c++], b = h[c++], x = h[c++];
        c += 1;
        var S = !!(1 - h[c++]);
        s = Math.cos(b) * y + g, l = Math.sin(b) * _ + m, c <= 1 && (a = s, o = l);
        var w = (f - g) * _ / y + g;
        p = K2(g, m, _, b, b + x, S, w, v, Be), i = Math.cos(b + x) * y + g, n = Math.sin(b + x) * _ + m;
        break;
      case vi.R:
        a = i = h[c++], o = n = h[c++];
        var T = h[c++], C = h[c++];
        p = J1(a, o, T, C, f, v, Be);
        break;
      case vi.Z:
        p = Xf(i, n, a, o, f, v, Be, !0), i = a, n = o;
        break;
    }
    p < u && (u = p, e.set(Be[0], Be[1]));
  }
  return u;
}
var Mi = new it(), Et = new it(), ue = new it(), mn = new it(), da = new it();
function Wg(r, t) {
  if (r) {
    var e = r.getTextGuideLine(), i = r.getTextContent();
    if (i && e) {
      var n = r.textGuideLineConfig || {}, a = [[0, 0], [0, 0], [0, 0]], o = n.candidates || Z2, s = i.getBoundingRect().clone();
      s.applyTransform(i.getComputedTransform());
      var l = 1 / 0, u = n.anchor, h = r.getComputedTransform(), f = h && Sl([], h), v = t.get("length2") || 0;
      u && ue.copy(u);
      for (var c = 0; c < o.length; c++) {
        var d = o[c];
        q2(d, 0, s, Mi, mn), it.scaleAndAdd(Et, Mi, mn, v), Et.transform(f);
        var p = r.getBoundingRect(), g = u ? u.distance(Et) : r instanceof vt ? j2(Et, r.path, ue) : Q2(Et, p, ue);
        g < l && (l = g, Et.transform(h), ue.transform(h), ue.toArray(a[0]), Et.toArray(a[1]), Mi.toArray(a[2]));
      }
      J2(a, t.get("minTurnAngle")), e.setShape({
        points: a
      });
    }
  }
}
var Ug = [], di = new it();
function J2(r, t) {
  if (t <= 180 && t > 0) {
    t = t / 180 * Math.PI, Mi.fromArray(r[0]), Et.fromArray(r[1]), ue.fromArray(r[2]), it.sub(mn, Mi, Et), it.sub(da, ue, Et);
    var e = mn.len(), i = da.len();
    if (!(e < 1e-3 || i < 1e-3)) {
      mn.scale(1 / e), da.scale(1 / i);
      var n = mn.dot(da), a = Math.cos(t);
      if (a < n) {
        var o = Xf(Et.x, Et.y, ue.x, ue.y, Mi.x, Mi.y, Ug, !1);
        di.fromArray(Ug), di.scaleAndAdd(da, o / Math.tan(Math.PI - t));
        var s = ue.x !== Et.x ? (di.x - Et.x) / (ue.x - Et.x) : (di.y - Et.y) / (ue.y - Et.y);
        if (isNaN(s))
          return;
        s < 0 ? it.copy(di, Et) : s > 1 && it.copy(di, ue), di.toArray(r[1]);
      }
    }
  }
}
function ph(r, t, e, i) {
  var n = e === "normal", a = n ? r : r.ensureState(e);
  a.ignore = t;
  var o = i.get("smooth");
  o && o === !0 && (o = 0.3), a.shape = a.shape || {}, o > 0 && (a.shape.smooth = o);
  var s = i.getModel("lineStyle").getLineStyle();
  n ? r.useStyle(s) : a.style = s;
}
function tI(r, t) {
  var e = t.smooth, i = t.points;
  if (i)
    if (r.moveTo(i[0][0], i[0][1]), e > 0 && i.length >= 3) {
      var n = nf(i[0], i[1]), a = nf(i[1], i[2]);
      if (!n || !a) {
        r.lineTo(i[1][0], i[1][1]), r.lineTo(i[2][0], i[2][1]);
        return;
      }
      var o = Math.min(n, a) * e, s = su([], i[1], i[0], o / n), l = su([], i[1], i[2], o / a), u = su([], s, l, 0.5);
      r.bezierCurveTo(s[0], s[1], s[0], s[1], u[0], u[1]), r.bezierCurveTo(l[0], l[1], l[0], l[1], i[2][0], i[2][1]);
    } else
      for (var h = 1; h < i.length; h++)
        r.lineTo(i[h][0], i[h][1]);
}
function eI(r, t, e) {
  var i = r.getTextGuideLine(), n = r.getTextContent();
  if (!n) {
    i && r.removeTextGuideLine();
    return;
  }
  for (var a = t.normal, o = a.get("show"), s = n.ignore, l = 0; l < qs.length; l++) {
    var u = qs[l], h = t[u], f = u === "normal";
    if (h) {
      var v = h.get("show"), c = f ? s : j(n.states[u] && n.states[u].ignore, s);
      if (c || !j(v, o)) {
        var d = f ? i : i && i.states[u];
        d && (d.ignore = !0), i && ph(i, !0, u, h);
        continue;
      }
      i || (i = new yo(), r.setTextGuideLine(i), !f && (s || !o) && ph(i, !0, "normal", t.normal), r.stateProxy && (i.stateProxy = r.stateProxy)), ph(i, !1, u, h);
    }
  }
  if (i) {
    ht(i.style, e), i.style.fill = null;
    var p = a.get("showAbove"), g = r.textGuideLineConfig = r.textGuideLineConfig || {};
    g.showAbove = p || !1, i.buildPath = tI;
  }
}
function rI(r, t) {
  t = t || "labelLine";
  for (var e = {
    normal: r.getModel(t)
  }, i = 0; i < ae.length; i++) {
    var n = ae[i];
    e[n] = r.getModel([n, t]);
  }
  return e;
}
function tb(r) {
  for (var t = [], e = 0; e < r.length; e++) {
    var i = r[e];
    if (!i.defaultAttr.ignore) {
      var n = i.label, a = n.getComputedTransform(), o = n.getBoundingRect(), s = !a || a[1] < 1e-5 && a[2] < 1e-5, l = n.style.margin || 0, u = o.clone();
      u.applyTransform(a), u.x -= l / 2, u.y -= l / 2, u.width += l, u.height += l;
      var h = s ? new Qs(o, a) : null;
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
function eb(r, t, e, i, n, a) {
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
      var C = Math.min(w, -S);
      if (C > 0) {
        _(C * T, 0, o);
        var D = C + S;
        D < 0 && b(-D * T, 1);
      } else
        b(-S * T, 1);
    }
  }
  function _(S, w, T) {
    S !== 0 && (u = !0);
    for (var C = w; C < T; C++) {
      var D = r[C], M = D.rect;
      M[t] += S, D.label[t] += S;
    }
  }
  function b(S, w) {
    for (var T = [], C = 0, D = 1; D < o; D++) {
      var M = r[D - 1].rect, I = Math.max(r[D].rect[t] - M[t] - M[e], 0);
      T.push(I), C += I;
    }
    if (C) {
      var P = Math.min(Math.abs(S) / C, w);
      if (S > 0)
        for (var D = 0; D < o - 1; D++) {
          var R = T[D] * P;
          _(R, 0, D + 1);
        }
      else
        for (var D = o - 1; D > 0; D--) {
          var R = T[D - 1] * P;
          _(-R, D, o);
        }
    }
  }
  function x(S) {
    var w = S < 0 ? -1 : 1;
    S = Math.abs(S);
    for (var T = Math.ceil(S / (o - 1)), C = 0; C < o - 1; C++)
      if (w > 0 ? _(T, 0, C + 1) : _(-T, o - C - 1, o), S -= T, S <= 0)
        return;
  }
  return u;
}
function iI(r, t, e, i) {
  return eb(r, "x", "width", t, e);
}
function nI(r, t, e, i) {
  return eb(r, "y", "height", t, e);
}
function rb(r) {
  var t = [];
  r.sort(function(p, g) {
    return g.priority - p.priority;
  });
  var e = new ut(0, 0, 0, 0);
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
        if (d.obb || (d.obb = new Qs(d.localRect, d.transform)), f || (f = new Qs(s, l)), f.intersect(d.obb)) {
          v = !0;
          break;
        }
      }
    }
    v ? (i(u), h && i(h)) : (u.attr("ignore", a.defaultAttr.ignore), h && h.attr("ignore", a.defaultAttr.labelGuideIgnore), t.push(a));
  }
}
function aI(r) {
  if (r) {
    for (var t = [], e = 0; e < r.length; e++)
      t.push(r[e].slice());
    return t;
  }
}
function oI(r, t) {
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
    labelLinePoints: aI(i && i.shape.points)
  };
}
var Yg = ["align", "verticalAlign", "width", "height", "fontSize"], Xt = new xl(), gh = _t(), sI = _t();
function os(r, t, e) {
  for (var i = 0; i < e.length; i++) {
    var n = e[i];
    t[n] != null && (r[n] = t[n]);
  }
}
var ss = ["x", "y", "rotation"], lI = (
  /** @class */
  function() {
    function r() {
      this._labelList = [], this._chartViewList = [];
    }
    return r.prototype.clearLabels = function() {
      this._labelList = [], this._chartViewList = [];
    }, r.prototype._addLabel = function(t, e, i, n, a) {
      var o = n.style, s = n.__hostTarget, l = s.textConfig || {}, u = n.getComputedTransform(), h = n.getBoundingRect().plain();
      ut.applyTransform(h, h, u), u ? Xt.setLocalTransform(u) : (Xt.x = Xt.y = Xt.rotation = Xt.originX = Xt.originY = 0, Xt.scaleX = Xt.scaleY = 1), Xt.rotation = hr(Xt.rotation);
      var f = n.__hostTarget, v;
      if (f) {
        v = f.getBoundingRect().plain();
        var c = f.getComputedTransform();
        ut.applyTransform(v, v, c);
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
          x: Xt.x,
          y: Xt.y,
          scaleX: Xt.scaleX,
          scaleY: Xt.scaleY,
          rotation: Xt.rotation,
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
      (X(n) || mt(n).length) && t.group.traverse(function(a) {
        if (a.ignore)
          return !0;
        var o = a.getTextContent(), s = at(a);
        o && !o.disableLabelLayout && e._addLabel(s.dataIndex, s.dataType, i, o, n);
      });
    }, r.prototype.updateLayoutConfig = function(t) {
      var e = t.getWidth(), i = t.getHeight();
      function n(_, b) {
        return function() {
          Wg(_, b);
        };
      }
      for (var a = 0; a < this._labelList.length; a++) {
        var o = this._labelList[a], s = o.label, l = s.__hostTarget, u = o.defaultAttr, h = void 0;
        X(o.layoutOption) ? h = o.layoutOption(oI(o, l)) : h = o.layoutOption, h = h || {}, o.computedLayoutOption = h;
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
        if (h.x != null ? (s.x = wt(h.x, e), s.setStyle("x", 0), v = !0) : (s.x = u.x, s.setStyle("x", u.style.x)), h.y != null ? (s.y = wt(h.y, i), s.setStyle("y", 0), v = !0) : (s.y = u.y, s.setStyle("y", u.style.y)), h.labelLinePoints) {
          var c = l.getTextGuideLine();
          c && (c.setShape({
            points: h.labelLinePoints
          }), v = !1);
        }
        var d = gh(s);
        d.needsUpdateLabelLine = v, s.rotation = h.rotate != null ? h.rotate * f : u.rotation, s.scaleX = u.scaleX, s.scaleY = u.scaleY;
        for (var p = 0; p < Yg.length; p++) {
          var g = Yg[p];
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
      var e = t.getWidth(), i = t.getHeight(), n = tb(this._labelList), a = Mt(n, function(l) {
        return l.layoutOption.moveOverlap === "shiftX";
      }), o = Mt(n, function(l) {
        return l.layoutOption.moveOverlap === "shiftY";
      });
      iI(a, 0, e), nI(o, 0, i);
      var s = Mt(n, function(l) {
        return l.layoutOption.hideOverlap;
      });
      rb(s);
    }, r.prototype.processLabelsOverall = function() {
      var t = this;
      A(this._chartViewList, function(e) {
        var i = e.__model, n = e.ignoreLabelLineUpdate, a = i.isAnimationEnabled();
        e.group.traverse(function(o) {
          if (o.ignore && !o.forceLabelAnimation)
            return !0;
          var s = !n, l = o.getTextContent();
          !s && l && (s = gh(l).needsUpdateLabelLine), s && t._updateLabelLine(o, i), a && t._animateLabels(o, i);
        });
      });
    }, r.prototype._updateLabelLine = function(t, e) {
      var i = t.getTextContent(), n = at(t), a = n.dataIndex;
      if (i && a != null) {
        var o = e.getData(n.dataType), s = o.getItemModel(a), l = {}, u = o.getItemVisual(a, "style");
        if (u) {
          var h = o.getVisual("drawType");
          l.stroke = u[h];
        }
        var f = s.getModel("labelLine");
        eI(t, rI(s), l), Wg(t, f);
      }
    }, r.prototype._animateLabels = function(t, e) {
      var i = t.getTextContent(), n = t.getTextGuideLine();
      if (i && (t.forceLabelAnimation || !i.ignore && !i.invisible && !t.disableLabelAnimation && !wn(t))) {
        var a = gh(i), o = a.oldLayout, s = at(t), l = s.dataIndex, u = {
          x: i.x,
          y: i.y,
          rotation: i.rotation
        }, h = e.getData(s.dataType);
        if (o) {
          i.attr(o);
          var v = t.prevStates;
          v && (st(v, "select") >= 0 && i.attr(a.oldLayoutSelect), st(v, "emphasis") >= 0 && i.attr(a.oldLayoutEmphasis)), zt(i, u, e, l);
        } else if (i.attr(u), !Fn(i).valueAnimation) {
          var f = j(i.style.opacity, 1);
          i.style.opacity = 0, ce(i, {
            style: {
              opacity: f
            }
          }, e, l);
        }
        if (a.oldLayout = u, i.states.select) {
          var c = a.oldLayoutSelect = {};
          os(c, u, ss), os(c, i.states.select, ss);
        }
        if (i.states.emphasis) {
          var d = a.oldLayoutEmphasis = {};
          os(d, u, ss), os(d, i.states.emphasis, ss);
        }
        TC(i, l, h, e, e);
      }
      if (n && !n.ignore && !n.invisible) {
        var a = sI(n), o = a.oldLayout, p = {
          points: n.shape.points
        };
        o ? (n.attr({
          shape: o
        }), zt(n, {
          shape: p
        }, e)) : (n.setShape(p), n.style.strokePercent = 0, ce(n, {
          style: {
            strokePercent: 1
          }
        }, e)), a.oldLayout = p;
      }
    }, r;
  }()
), mh = _t();
function uI(r) {
  r.registerUpdateLifecycle("series:beforeupdate", function(t, e, i) {
    var n = mh(e).labelManager;
    n || (n = mh(e).labelManager = new lI()), n.clearLabels();
  }), r.registerUpdateLifecycle("series:layoutlabels", function(t, e, i) {
    var n = mh(e).labelManager;
    i.updatedSeries.forEach(function(a) {
      n.addLabelsOfSeries(e.getViewOfSeriesModel(a));
    }), n.updateLayoutConfig(e), n.layout(e), n.processLabelsOverall();
  });
}
var hI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.hasSymbolVisual = !0, e;
    }
    return t.prototype.getInitialData = function(e) {
      return _v(null, this, {
        useEncodeDefaulter: !0
      });
    }, t.prototype.getLegendIcon = function(e) {
      var i = new St(), n = De("line", 0, e.itemHeight / 2, e.itemWidth, 0, e.lineStyle.stroke, !1);
      i.add(n), n.setStyle(e.lineStyle);
      var a = this.getData().getVisual("symbol"), o = this.getData().getVisual("symbolRotate"), s = a === "none" ? "circle" : a, l = e.itemHeight * 0.8, u = De(s, (e.itemWidth - l) / 2, (e.itemHeight - l) / 2, l, l, e.itemStyle.fill);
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
  }(ir)
);
function Tv(r, t) {
  var e = r.mapDimensionsAll("defaultedLabel"), i = e.length;
  if (i === 1) {
    var n = Rn(r, t, e[0]);
    return n != null ? n + "" : null;
  } else if (i) {
    for (var a = [], o = 0; o < e.length; o++)
      a.push(Rn(r, t, e[o]));
    return a.join(" ");
  }
}
function ib(r, t) {
  var e = r.mapDimensionsAll("defaultedLabel");
  if (!B(t))
    return t + "";
  for (var i = [], n = 0; n < e.length; n++) {
    var a = r.getDimensionIndex(e[n]);
    a >= 0 && i.push(t[a]);
  }
  return i.join(" ");
}
var Cv = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n, a) {
      var o = r.call(this) || this;
      return o.updateData(e, i, n, a), o;
    }
    return t.prototype._createSymbol = function(e, i, n, a, o) {
      this.removeAll();
      var s = De(e, -1, -1, 2, 2, null, o);
      s.attr({
        z2: 100,
        culling: !0,
        scaleX: a[0] / 2,
        scaleY: a[1] / 2
      }), s.drift = fI, this._symbolType = e, this.add(s);
    }, t.prototype.stopSymbolAnimation = function(e) {
      this.childAt(0).stopAnimation(null, e);
    }, t.prototype.getSymbolType = function() {
      return this._symbolType;
    }, t.prototype.getSymbolPath = function() {
      return this.childAt(0);
    }, t.prototype.highlight = function() {
      Ja(this.childAt(0));
    }, t.prototype.downplay = function() {
      to(this.childAt(0));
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
        h ? v.attr(c) : zt(v, c, s, i), r_(v);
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
          v.scaleX = v.scaleY = 0, v.style.opacity = 0, ce(v, c, s, i);
        }
      }
      h && this.childAt(0).stopAnimation("leave");
    }, t.prototype._updateCommon = function(e, i, n, a, o) {
      var s = this.childAt(0), l = e.hostModel, u, h, f, v, c, d, p, g, m;
      if (a && (u = a.emphasisItemStyle, h = a.blurItemStyle, f = a.selectItemStyle, v = a.focus, c = a.blurScope, p = a.labelStatesModels, g = a.hoverScale, m = a.cursorStyle, d = a.emphasisDisabled), !a || e.hasItemOption) {
        var y = a && a.itemModel ? a.itemModel : e.getItemModel(i), _ = y.getModel("emphasis");
        u = _.getModel("itemStyle").getItemStyle(), f = y.getModel(["select", "itemStyle"]).getItemStyle(), h = y.getModel(["blur", "itemStyle"]).getItemStyle(), v = _.get("focus"), c = _.get("blurScope"), d = _.get("disabled"), p = zn(y), g = _.getShallow("scale"), m = y.getShallow("cursor");
      }
      var b = e.getItemVisual(i, "symbolRotate");
      s.attr("rotation", (b || 0) * Math.PI / 180 || 0);
      var x = Ul(e.getItemVisual(i, "symbolOffset"), n);
      x && (s.x = x[0], s.y = x[1]), m && s.attr("cursor", m);
      var S = e.getItemVisual(i, "style"), w = S.fill;
      if (s instanceof _r) {
        var T = s.style;
        s.useStyle(N({
          // TODO other properties like x, y ?
          image: T.image,
          x: T.x,
          y: T.y,
          width: T.width,
          height: T.height
        }, S));
      } else
        s.__isEmptyBrush ? s.useStyle(N({}, S)) : s.useStyle(S), s.style.decal = null, s.setColor(w, o && o.symbolInnerColor), s.style.strokeNoScale = !0;
      var C = e.getItemVisual(i, "liftZ"), D = this._z2;
      C != null ? D == null && (this._z2 = s.z2, s.z2 += C) : D != null && (s.z2 = D, this._z2 = null);
      var M = o && o.useNameLabel;
      bo(s, p, {
        labelFetcher: l,
        labelDataIndex: i,
        defaultText: I,
        inheritColor: w,
        defaultOpacity: S.opacity
      });
      function I(L) {
        return M ? e.getName(L) : Tv(e, L);
      }
      this._sizeX = n[0] / 2, this._sizeY = n[1] / 2;
      var P = s.ensureState("emphasis");
      P.style = u, s.ensureState("select").style = f, s.ensureState("blur").style = h;
      var R = g == null || g === !0 ? Math.max(1.1, 3 / this._sizeY) : isFinite(g) && g > 0 ? +g : 1;
      P.scaleX = this._sizeX * R, P.scaleY = this._sizeY * R, this.setSymbolScale(1), eo(this, v, c, d);
    }, t.prototype.setSymbolScale = function(e) {
      this.scaleX = this.scaleY = e;
    }, t.prototype.fadeOut = function(e, i, n) {
      var a = this.childAt(0), o = at(this).dataIndex, s = n && n.animation;
      if (this.silent = a.silent = !0, n && n.fadeLabel) {
        var l = a.getTextContent();
        l && js(l, {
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
      js(a, {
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
      return vv(e.getItemVisual(i, "symbolSize"));
    }, t;
  }(St)
);
function fI(r, t) {
  this.parent.drift(r, t);
}
function yh(r, t, e, i) {
  return t && !isNaN(t[0]) && !isNaN(t[1]) && !(i.isIgnore && i.isIgnore(e)) && !(i.clipShape && !i.clipShape.contain(t[0], t[1])) && r.getItemVisual(e, "symbol") !== "none";
}
function Xg(r) {
  return r != null && !Y(r) && (r = {
    isIgnore: r
  }), r || {};
}
function Zg(r) {
  var t = r.hostModel, e = t.getModel("emphasis");
  return {
    emphasisItemStyle: e.getModel("itemStyle").getItemStyle(),
    blurItemStyle: t.getModel(["blur", "itemStyle"]).getItemStyle(),
    selectItemStyle: t.getModel(["select", "itemStyle"]).getItemStyle(),
    focus: e.get("focus"),
    blurScope: e.get("blurScope"),
    emphasisDisabled: e.get("disabled"),
    hoverScale: e.get("scale"),
    labelStatesModels: zn(t),
    cursorStyle: t.get("cursor")
  };
}
var nb = (
  /** @class */
  function() {
    function r(t) {
      this.group = new St(), this._SymbolCtor = t || Cv;
    }
    return r.prototype.updateData = function(t, e) {
      this._progressiveEls = null, e = Xg(e);
      var i = this.group, n = t.hostModel, a = this._data, o = this._SymbolCtor, s = e.disableAnimation, l = Zg(t), u = {
        disableAnimation: s
      }, h = e.getSymbolPoint || function(f) {
        return t.getItemLayout(f);
      };
      a || i.removeAll(), t.diff(a).add(function(f) {
        var v = h(f);
        if (yh(t, v, f, e)) {
          var c = new o(t, f, l, u);
          c.setPosition(v), t.setItemGraphicEl(f, c), i.add(c);
        }
      }).update(function(f, v) {
        var c = a.getItemGraphicEl(v), d = h(f);
        if (!yh(t, d, f, e)) {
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
          s ? c.attr(m) : zt(c, m, n);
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
      this._seriesScope = Zg(t), this._data = null, this.group.removeAll();
    }, r.prototype.incrementalUpdate = function(t, e, i) {
      this._progressiveEls = [], i = Xg(i);
      function n(l) {
        l.isGroup || (l.incremental = !0, l.ensureState("emphasis").hoverLayer = !0);
      }
      for (var a = t.start; a < t.end; a++) {
        var o = e.getItemLayout(a);
        if (yh(e, o, a, i)) {
          var s = new this._SymbolCtor(e, a, this._seriesScope);
          s.traverse(n), s.setPosition(o), this.group.add(s), e.setItemGraphicEl(a, s), this._progressiveEls.push(s);
        }
      }
    }, r.prototype.eachRendered = function(t) {
      _o(this._progressiveEls || this.group, t);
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
function ab(r, t, e) {
  var i = r.getBaseAxis(), n = r.getOtherAxis(i), a = cI(n, e), o = i.dim, s = n.dim, l = t.mapDimension(s), u = t.mapDimension(o), h = s === "x" || s === "radius" ? 1 : 0, f = W(r.dimensions, function(d) {
    return t.mapDimension(d);
  }), v = !1, c = t.getCalculationInfo("stackResultDimension");
  return Vi(
    t,
    f[0]
    /* , dims[1] */
  ) && (v = !0, f[0] = c), Vi(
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
function cI(r, t) {
  var e = 0, i = r.scale.getExtent();
  return t === "start" ? e = i[0] : t === "end" ? e = i[1] : yt(t) && !isNaN(t) ? e = t : i[0] > 0 ? e = i[0] : i[1] < 0 && (e = i[1]), e;
}
function ob(r, t, e, i) {
  var n = NaN;
  r.stacked && (n = e.get(e.getCalculationInfo("stackedOverDimension"), i)), isNaN(n) && (n = r.valueStart);
  var a = r.baseDataOffset, o = [];
  return o[a] = e.get(r.baseDim, i), o[1 - a] = n, t.dataToPoint(o);
}
function vI(r, t) {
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
function dI(r, t, e, i, n, a, o, s) {
  for (var l = vI(r, t), u = [], h = [], f = [], v = [], c = [], d = [], p = [], g = ab(n, t, o), m = r.getLayout("points") || [], y = t.getLayout("points") || [], _ = 0; _ < l.length; _++) {
    var b = l[_], x = !0, S = void 0, w = void 0;
    switch (b.cmd) {
      case "=":
        S = b.idx * 2, w = b.idx1 * 2;
        var T = m[S], C = m[S + 1], D = y[w], M = y[w + 1];
        (isNaN(T) || isNaN(C)) && (T = D, C = M), u.push(T, C), h.push(D, M), f.push(e[S], e[S + 1]), v.push(i[w], i[w + 1]), p.push(t.getRawIndex(b.idx1));
        break;
      case "+":
        var I = b.idx, P = g.dataDimsForPoint, R = n.dataToPoint([t.get(P[0], I), t.get(P[1], I)]);
        w = I * 2, u.push(R[0], R[1]), h.push(y[w], y[w + 1]);
        var L = ob(g, n, t, I);
        f.push(L[0], L[1]), v.push(i[w], i[w + 1]), p.push(t.getRawIndex(I));
        break;
      case "-":
        x = !1;
    }
    x && (c.push(b), d.push(d.length));
  }
  d.sort(function(gt, Ft) {
    return p[gt] - p[Ft];
  });
  for (var k = u.length, z = fr(k), E = fr(k), F = fr(k), H = fr(k), $ = [], _ = 0; _ < d.length; _++) {
    var V = d[_], lt = _ * 2, ft = V * 2;
    z[lt] = u[ft], z[lt + 1] = u[ft + 1], E[lt] = h[ft], E[lt + 1] = h[ft + 1], F[lt] = f[ft], F[lt + 1] = f[ft + 1], H[lt] = v[ft], H[lt + 1] = v[ft + 1], $[_] = c[V];
  }
  return {
    current: z,
    next: E,
    stackedOnCurrent: F,
    stackedOnNext: H,
    status: $
  };
}
var Lr = Math.min, Ir = Math.max;
function Ii(r, t) {
  return isNaN(r) || isNaN(t);
}
function Zf(r, t, e, i, n, a, o, s, l) {
  for (var u, h, f, v, c, d, p = e, g = 0; g < i; g++) {
    var m = t[p * 2], y = t[p * 2 + 1];
    if (p >= n || p < 0)
      break;
    if (Ii(m, y)) {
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
          for (; Ii(S, w) && T < i; )
            T++, x += a, S = t[x * 2], w = t[x * 2 + 1];
        var C = 0.5, D = 0, M = 0, I = void 0, P = void 0;
        if (T >= i || Ii(S, w))
          c = m, d = y;
        else {
          D = S - u, M = w - h;
          var R = m - u, L = S - m, k = y - h, z = w - y, E = void 0, F = void 0;
          if (s === "x") {
            E = Math.abs(R), F = Math.abs(L);
            var H = D > 0 ? 1 : -1;
            c = m - H * E * o, d = y, I = m + H * F * o, P = y;
          } else if (s === "y") {
            E = Math.abs(k), F = Math.abs(z);
            var $ = M > 0 ? 1 : -1;
            c = m, d = y - $ * E * o, I = m, P = y + $ * F * o;
          } else
            E = Math.sqrt(R * R + k * k), F = Math.sqrt(L * L + z * z), C = F / (F + E), c = m - D * o * (1 - C), d = y - M * o * (1 - C), I = m + D * o * C, P = y + M * o * C, I = Lr(I, Ir(S, m)), P = Lr(P, Ir(w, y)), I = Ir(I, Lr(S, m)), P = Ir(P, Lr(w, y)), D = I - m, M = P - y, c = m - D * E / F, d = y - M * E / F, c = Lr(c, Ir(u, m)), d = Lr(d, Ir(h, y)), c = Ir(c, Lr(u, m)), d = Ir(d, Lr(h, y)), D = m - c, M = y - d, I = m + D * F / E, P = y + M * F / E;
        }
        r.bezierCurveTo(f, v, c, d, m, y), f = I, v = P;
      } else
        r.lineTo(m, y);
    }
    u = m, h = y, p += a;
  }
  return g;
}
var sb = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
      this.smooth = 0, this.smoothConstraint = !0;
    }
    return r;
  }()
), pI = (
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
      return new sb();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.points, a = 0, o = n.length / 2;
      if (i.connectNulls) {
        for (; o > 0 && Ii(n[o * 2 - 2], n[o * 2 - 1]); o--)
          ;
        for (; a < o && Ii(n[a * 2], n[a * 2 + 1]); a++)
          ;
      }
      for (; a < o; )
        a += Zf(e, n, a, o, o, 1, i.smooth, i.smoothMonotone, i.connectNulls) + 1;
    }, t.prototype.getPointOn = function(e, i) {
      this.path || (this.createPathProxy(), this.buildPath(this.path, this.shape));
      for (var n = this.path, a = n.data, o = Wr.CMD, s, l, u = i === "x", h = [], f = 0; f < a.length; ) {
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
            var x = u ? Vs(s, c, p, m, e, h) : Vs(l, d, g, y, e, h);
            if (x > 0)
              for (var S = 0; S < x; S++) {
                var w = h[S];
                if (w <= 1 && w >= 0) {
                  var b = u ? Rt(l, d, g, y, w) : Rt(s, c, p, m, w);
                  return u ? [e, b] : [b, e];
                }
              }
            s = m, l = y;
            break;
        }
      }
    }, t;
  }(vt)
), gI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t;
  }(sb)
), mI = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "ec-polygon", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new gI();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.points, a = i.stackedOnPoints, o = 0, s = n.length / 2, l = i.smoothMonotone;
      if (i.connectNulls) {
        for (; s > 0 && Ii(n[s * 2 - 2], n[s * 2 - 1]); s--)
          ;
        for (; o < s && Ii(n[o * 2], n[o * 2 + 1]); o++)
          ;
      }
      for (; o < s; ) {
        var u = Zf(e, n, o, s, s, 1, i.smooth, l, i.connectNulls);
        Zf(e, a, o + u - 1, u, s, -1, i.stackedOnSmooth, l, i.connectNulls), o += u + 1, e.closePath();
      }
    }, t;
  }(vt)
);
function lb(r, t, e, i, n) {
  var a = r.getArea(), o = a.x, s = a.y, l = a.width, u = a.height, h = e.get(["lineStyle", "width"]) || 0;
  o -= h / 2, s -= h / 2, l += h, u += h, l = Math.ceil(l), o !== Math.floor(o) && (o = Math.floor(o), l++);
  var f = new bt({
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
    ce(f, {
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
function ub(r, t, e) {
  var i = r.getArea(), n = Dt(i.r0, 1), a = Dt(i.r, 1), o = new Bn({
    shape: {
      cx: Dt(r.cx, 1),
      cy: Dt(r.cy, 1),
      r0: n,
      r: a,
      startAngle: i.startAngle,
      endAngle: i.endAngle,
      clockwise: i.clockwise
    }
  });
  if (t) {
    var s = r.getBaseAxis().dim === "angle";
    s ? o.shape.endAngle = i.startAngle : o.shape.r = n, ce(o, {
      shape: {
        endAngle: i.endAngle,
        r: a
      }
    }, e);
  }
  return o;
}
function yI(r, t, e, i, n) {
  if (r) {
    if (r.type === "polar")
      return ub(r, t, e);
    if (r.type === "cartesian2d")
      return lb(r, t, e, i, n);
  } else return null;
  return null;
}
function Kl(r, t) {
  return r.type === t;
}
function qg(r, t) {
  if (r.length === t.length) {
    for (var e = 0; e < r.length; e++)
      if (r[e] !== t[e])
        return;
    return !0;
  }
}
function Kg(r) {
  for (var t = 1 / 0, e = 1 / 0, i = -1 / 0, n = -1 / 0, a = 0; a < r.length; ) {
    var o = r[a++], s = r[a++];
    isNaN(o) || (t = Math.min(o, t), i = Math.max(o, i)), isNaN(s) || (e = Math.min(s, e), n = Math.max(s, n));
  }
  return [[t, e], [i, n]];
}
function Qg(r, t) {
  var e = Kg(r), i = e[0], n = e[1], a = Kg(t), o = a[0], s = a[1];
  return Math.max(Math.abs(i[0] - o[0]), Math.abs(i[1] - o[1]), Math.abs(n[0] - s[0]), Math.abs(n[1] - s[1]));
}
function jg(r) {
  return yt(r) ? r : r ? 0.5 : 0;
}
function _I(r, t, e) {
  if (!e.valueDim)
    return [];
  for (var i = t.count(), n = fr(i * 2), a = 0; a < i; a++) {
    var o = ob(e, r, t, a);
    n[a * 2] = o[0], n[a * 2 + 1] = o[1];
  }
  return n;
}
function Pr(r, t, e, i, n) {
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
function bI(r, t) {
  var e = [], i = r.length, n, a;
  function o(h, f, v) {
    var c = h.coord, d = (v - c) / (f.coord - c), p = mw(d, [h.color, f.color]);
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
function SI(r, t, e) {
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
      var l = t.getAxis(n), u = W(a.stops, function(_) {
        return {
          coord: l.toGlobalCoord(l.dataToCoord(_.value)),
          color: _.color
        };
      }), h = u.length, f = a.outerColors.slice();
      h && u[0].coord > u[h - 1].coord && (u.reverse(), f.reverse());
      var v = bI(u, n === "x" ? e.getWidth() : e.getHeight()), c = v.length;
      if (!c && h)
        return u[0].coord < 0 ? f[1] ? f[1] : u[h - 1].color : f[0] ? f[0] : u[0].color;
      var d = 10, p = v[0].coord - d, g = v[c - 1].coord + d, m = g - p;
      if (m < 1e-3)
        return "transparent";
      A(v, function(_) {
        _.offset = (_.coord - p) / m;
      }), v.push({
        // NOTE: inRangeStopLen may still be 0 if stoplen is zero.
        offset: c ? v[c - 1].offset : 0.5,
        color: f[1] || "transparent"
      }), v.unshift({
        offset: c ? v[0].offset : 0.5,
        color: f[0] || "transparent"
      });
      var y = new Xc(0, 0, 0, 0, v, !0);
      return y[n] = p, y[n + "2"] = g, y;
    }
  }
}
function xI(r, t, e) {
  var i = r.get("showAllSymbol"), n = i === "auto";
  if (!(i && !n)) {
    var a = e.getAxesByScale("ordinal")[0];
    if (a && !(n && wI(a, t))) {
      var o = t.mapDimension(a.dim), s = {};
      return A(a.getViewLabels(), function(l) {
        var u = a.scale.getRawOrdinalNumber(l.tickValue);
        s[u] = 1;
      }), function(l) {
        return !s.hasOwnProperty(t.get(o, l));
      };
    }
  }
}
function wI(r, t) {
  var e = r.getExtent(), i = Math.abs(e[1] - e[0]) / r.scale.count();
  isNaN(i) && (i = 0);
  for (var n = t.count(), a = Math.max(1, Math.round(n / 5)), o = 0; o < n; o += a)
    if (Cv.getSymbolSize(
      t,
      o
      // Only for cartesian, where `isHorizontal` exists.
    )[r.isHorizontal() ? 1 : 0] * 1.5 > i)
      return !1;
  return !0;
}
function MI(r, t) {
  return isNaN(r) || isNaN(t);
}
function TI(r) {
  for (var t = r.length / 2; t > 0 && MI(r[t * 2 - 2], r[t * 2 - 1]); t--)
    ;
  return t - 1;
}
function Jg(r, t) {
  return [r[t * 2], r[t * 2 + 1]];
}
function CI(r, t, e) {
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
function hb(r) {
  if (r.get(["endLabel", "show"]))
    return !0;
  for (var t = 0; t < ae.length; t++)
    if (r.get([ae[t], "endLabel", "show"]))
      return !0;
  return !1;
}
function _h(r, t, e, i) {
  if (Kl(t, "cartesian2d")) {
    var n = i.getModel("endLabel"), a = n.get("valueAnimation"), o = i.getData(), s = {
      lastFrameIndex: 0
    }, l = hb(i) ? function(c, d) {
      r._endLabelOnDuring(c, d, o, s, a, n, t);
    } : null, u = t.getBaseAxis().isHorizontal(), h = lb(t, e, i, function() {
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
    return ub(t, e, i);
}
function AI(r, t) {
  var e = t.getBaseAxis(), i = e.isHorizontal(), n = e.inverse, a = i ? n ? "right" : "left" : "center", o = i ? "middle" : n ? "top" : "bottom";
  return {
    normal: {
      align: r.get("align") || a,
      verticalAlign: r.get("verticalAlign") || o
    }
  };
}
var DI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.init = function() {
      var e = new St(), i = new nb();
      this.group.add(i.group), this._symbolDraw = i, this._lineGroup = e, this._changePolyState = U(this._changePolyState, this);
    }, t.prototype.render = function(e, i, n) {
      var a = e.coordinateSystem, o = this.group, s = e.getData(), l = e.getModel("lineStyle"), u = e.getModel("areaStyle"), h = s.getLayout("points") || [], f = a.type === "polar", v = this._coordSys, c = this._symbolDraw, d = this._polyline, p = this._polygon, g = this._lineGroup, m = !i.ssr && e.get("animation"), y = !u.isEmpty(), _ = u.get("origin"), b = ab(a, s, _), x = y && _I(a, s, b), S = e.get("showSymbol"), w = e.get("connectNulls"), T = S && !f && xI(e, s, a), C = this._data;
      C && C.eachItemGraphicEl(function(gt, Ft) {
        gt.__temp && (o.remove(gt), C.setItemGraphicEl(Ft, null));
      }), S || c.remove(), o.add(g);
      var D = f ? !1 : e.get("step"), M;
      a && a.getArea && e.get("clip", !0) && (M = a.getArea(), M.width != null ? (M.x -= 0.1, M.y -= 0.1, M.width += 0.2, M.height += 0.2) : M.r0 && (M.r0 -= 0.5, M.r += 0.5)), this._clipShapeForSymbol = M;
      var I = SI(s, a, n) || s.getVisual("style")[s.getVisual("drawType")];
      if (!(d && v.type === a.type && D === this._step))
        S && c.updateData(s, {
          isIgnore: T,
          clipShape: M,
          disableAnimation: !0,
          getSymbolPoint: function(gt) {
            return [h[gt * 2], h[gt * 2 + 1]];
          }
        }), m && this._initSymbolLabelAnimation(s, a, M), D && (x && (x = Pr(x, h, a, D, w)), h = Pr(h, null, a, D, w)), d = this._newPolyline(h), y ? p = this._newPolygon(h, x) : p && (g.remove(p), p = this._polygon = null), f || this._initOrUpdateEndLabel(e, a, Bi(I)), g.setClipPath(_h(this, a, !0, e));
      else {
        y && !p ? p = this._newPolygon(h, x) : p && !y && (g.remove(p), p = this._polygon = null), f || this._initOrUpdateEndLabel(e, a, Bi(I));
        var P = g.getClipPath();
        if (P) {
          var R = _h(this, a, !1, e);
          ce(P, {
            shape: R.shape
          }, e);
        } else
          g.setClipPath(_h(this, a, !0, e));
        S && c.updateData(s, {
          isIgnore: T,
          clipShape: M,
          disableAnimation: !0,
          getSymbolPoint: function(gt) {
            return [h[gt * 2], h[gt * 2 + 1]];
          }
        }), (!qg(this._stackedOnPoints, x) || !qg(this._points, h)) && (m ? this._doUpdateAnimation(s, x, a, n, D, _, w) : (D && (x && (x = Pr(x, h, a, D, w)), h = Pr(h, null, a, D, w)), d.setShape({
          points: h
        }), p && p.setShape({
          points: h,
          stackedOnPoints: x
        })));
      }
      var L = e.getModel("emphasis"), k = L.get("focus"), z = L.get("blurScope"), E = L.get("disabled");
      if (d.useStyle(ht(
        // Use color in lineStyle first
        l.getLineStyle(),
        {
          fill: "none",
          stroke: I,
          lineJoin: "bevel"
        }
      )), Tf(d, e, "lineStyle"), d.style.lineWidth > 0 && e.get(["emphasis", "lineStyle", "width"]) === "bolder") {
        var F = d.getState("emphasis").style;
        F.lineWidth = +d.style.lineWidth + 1;
      }
      at(d).seriesIndex = e.seriesIndex, eo(d, k, z, E);
      var H = jg(e.get("smooth")), $ = e.get("smoothMonotone");
      if (d.setShape({
        smooth: H,
        smoothMonotone: $,
        connectNulls: w
      }), p) {
        var V = s.getCalculationInfo("stackedOnSeries"), lt = 0;
        p.useStyle(ht(u.getAreaStyle(), {
          fill: I,
          opacity: 0.7,
          lineJoin: "bevel",
          decal: s.getVisual("style").decal
        })), V && (lt = jg(V.get("smooth"))), p.setShape({
          smooth: H,
          stackedOnSmooth: lt,
          smoothMonotone: $,
          connectNulls: w
        }), Tf(p, e, "areaStyle"), at(p).seriesIndex = e.seriesIndex, eo(p, k, z, E);
      }
      var ft = this._changePolyState;
      s.eachItemGraphicEl(function(gt) {
        gt && (gt.onHoverStateChange = ft);
      }), this._polyline.onHoverStateChange = ft, this._data = s, this._coordSys = a, this._stackedOnPoints = x, this._points = h, this._step = D, this._valueOrigin = _, e.get("triggerLineEvent") && (this.packEventData(e, d), p && this.packEventData(e, p));
    }, t.prototype.packEventData = function(e, i) {
      at(i).eventData = {
        componentType: "series",
        componentSubType: "line",
        componentIndex: e.componentIndex,
        seriesIndex: e.seriesIndex,
        seriesName: e.name,
        seriesType: "line"
      };
    }, t.prototype.highlight = function(e, i, n, a) {
      var o = e.getData(), s = Ni(o, a);
      if (this._changePolyState("emphasis"), !(s instanceof Array) && s != null && s >= 0) {
        var l = o.getLayout("points"), u = o.getItemGraphicEl(s);
        if (!u) {
          var h = l[s * 2], f = l[s * 2 + 1];
          if (isNaN(h) || isNaN(f) || this._clipShapeForSymbol && !this._clipShapeForSymbol.contain(h, f))
            return;
          var v = e.get("zlevel") || 0, c = e.get("z") || 0;
          u = new Cv(o, s), u.x = h, u.y = f, u.setZ(v, c);
          var d = u.getSymbolPath().getTextContent();
          d && (d.zlevel = v, d.z = c, d.z2 = this._polyline.z2 + 1), u.__temp = !0, o.setItemGraphicEl(s, u), u.stopSymbolAnimation(!0), this.group.add(u);
        }
        u.highlight();
      } else
        $e.prototype.highlight.call(this, e, i, n, a);
    }, t.prototype.downplay = function(e, i, n, a) {
      var o = e.getData(), s = Ni(o, a);
      if (this._changePolyState("normal"), s != null && s >= 0) {
        var l = o.getItemGraphicEl(s);
        l && (l.__temp ? (o.setItemGraphicEl(s, null), this.group.remove(l)) : l.downplay());
      } else
        $e.prototype.downplay.call(this, e, i, n, a);
    }, t.prototype._changePolyState = function(e) {
      var i = this._polygon;
      lp(this._polyline, e), i && lp(i, e);
    }, t.prototype._newPolyline = function(e) {
      var i = this._polyline;
      return i && this._lineGroup.remove(i), i = new pI({
        shape: {
          points: e
        },
        segmentIgnoreThreshold: 2,
        z2: 10
      }), this._lineGroup.add(i), this._polyline = i, i;
    }, t.prototype._newPolygon = function(e, i) {
      var n = this._polygon;
      return n && this._lineGroup.remove(n), n = new mI({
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
          var T = X(f) ? f(d) : h * w + v, C = p.getSymbolPath(), D = C.getTextContent();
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
          }), D && D.animateFrom({
            style: {
              opacity: 0
            }
          }, {
            duration: 300,
            delay: T
          }), C.disableLabelAnimation = !0;
        }
      });
    }, t.prototype._initOrUpdateEndLabel = function(e, i, n) {
      var a = e.getModel("endLabel");
      if (hb(e)) {
        var o = e.getData(), s = this._polyline, l = o.getLayout("points");
        if (!l) {
          s.removeTextContent(), this._endLabel = null;
          return;
        }
        var u = this._endLabel;
        u || (u = this._endLabel = new It({
          z2: 200
          // should be higher than item symbol
        }), u.ignoreClip = !0, s.setTextContent(this._endLabel), s.disableLabelAnimation = !0);
        var h = TI(l);
        h >= 0 && (bo(s, zn(e, "endLabel"), {
          inheritColor: n,
          labelFetcher: e,
          labelDataIndex: h,
          defaultText: function(f, v, c) {
            return c != null ? ib(o, c) : Tv(o, f);
          },
          enableTextSetter: !0
        }, AI(a, i)), s.textConfig.position = null);
      } else this._endLabel && (this._polyline.removeTextContent(), this._endLabel = null);
    }, t.prototype._endLabelOnDuring = function(e, i, n, a, o, s, l) {
      var u = this._endLabel, h = this._polyline;
      if (u) {
        e < 1 && a.originalX == null && (a.originalX = u.x, a.originalY = u.y);
        var f = n.getLayout("points"), v = n.hostModel, c = v.get("connectNulls"), d = s.get("precision"), p = s.get("distance") || 0, g = l.getBaseAxis(), m = g.isHorizontal(), y = g.inverse, _ = i.shape, b = y ? m ? _.x : _.y + _.height : m ? _.x + _.width : _.y, x = (m ? p : 0) * (y ? -1 : 1), S = (m ? 0 : -p) * (y ? -1 : 1), w = m ? "x" : "y", T = CI(f, b, w), C = T.range, D = C[1] - C[0], M = void 0;
        if (D >= 1) {
          if (D > 1 && !c) {
            var I = Jg(f, C[0]);
            u.attr({
              x: I[0] + x,
              y: I[1] + S
            }), o && (M = v.getRawValue(C[0]));
          } else {
            var I = h.getPointOn(b, w);
            I && u.attr({
              x: I[0] + x,
              y: I[1] + S
            });
            var P = v.getRawValue(C[0]), R = v.getRawValue(C[1]);
            o && (M = I0(n, d, P, R, T.t));
          }
          a.lastFrameIndex = C[0];
        } else {
          var L = e === 1 || a.lastFrameIndex > 0 ? C[0] : 0, I = Jg(f, L);
          o && (M = v.getRawValue(L)), u.attr({
            x: I[0] + x,
            y: I[1] + S
          });
        }
        if (o) {
          var k = Fn(u);
          typeof k.setLabelText == "function" && k.setLabelText(M);
        }
      }
    }, t.prototype._doUpdateAnimation = function(e, i, n, a, o, s, l) {
      var u = this._polyline, h = this._polygon, f = e.hostModel, v = dI(this._data, e, this._stackedOnPoints, i, this._coordSys, n, this._valueOrigin), c = v.current, d = v.stackedOnCurrent, p = v.next, g = v.stackedOnNext;
      if (o && (d = Pr(v.stackedOnCurrent, v.current, n, o, l), c = Pr(v.current, null, n, o, l), g = Pr(v.stackedOnNext, v.next, n, o, l), p = Pr(v.next, null, n, o, l)), Qg(c, p) > 3e3 || h && Qg(d, g) > 3e3) {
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
      v.current !== c && (m.shape.__points = v.next), u.stopAnimation(), zt(u, m, f), h && (h.setShape({
        // Reuse the points with polyline.
        points: c,
        stackedOnPoints: d
      }), h.stopAnimation(), zt(h, {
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
          var C = y[T].el, D = y[T].ptIdx * 2;
          C.x = w[D], C.y = w[D + 1], C.markRedraw();
        }
      });
    }, t.prototype.remove = function(e) {
      var i = this.group, n = this._data;
      this._lineGroup.removeAll(), this._symbolDraw.remove(!0), n && n.eachItemGraphicEl(function(a, o) {
        a.__temp && (i.remove(a), n.setItemGraphicEl(o, null));
      }), this._polyline = this._polygon = this._coordSys = this._points = this._stackedOnPoints = this._endLabel = this._data = null;
    }, t.type = "line", t;
  }($e)
);
function LI(r, t) {
  return {
    seriesType: r,
    plan: fv(),
    reset: function(e) {
      var i = e.getData(), n = e.coordinateSystem;
      if (e.pipelineContext, !!n) {
        var a = W(n.dimensions, function(f) {
          return i.mapDimension(f);
        }).slice(0, 2), o = a.length, s = i.getCalculationInfo("stackResultDimension");
        Vi(i, a[0]) && (a[0] = s), Vi(i, a[1]) && (a[1] = s);
        var l = i.getStore(), u = i.getDimensionIndex(a[0]), h = i.getDimensionIndex(a[1]);
        return o && {
          progress: function(f, v) {
            for (var c = f.end - f.start, d = fr(c * o), p = [], g = [], m = f.start, y = 0; m < f.end; m++) {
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
var II = {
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
}, PI = function(r) {
  return Math.round(r.length / 2);
};
function fb(r) {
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
          G(a) ? d = II[a] : X(a) && (d = a), d && t.setData(n.downSample(n.mapDimension(u.dim), 1 / c, d, PI));
        }
      }
    }
  };
}
function RI(r) {
  r.registerChartView(DI), r.registerSeriesModel(hI), r.registerLayout(LI("line")), r.registerVisual({
    seriesType: "line",
    reset: function(t) {
      var e = t.getData(), i = t.getModel("lineStyle").getLineStyle();
      i && !i.stroke && (i.stroke = e.getVisual("style").fill), e.setVisual("legendLineStyle", i);
    }
  }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, fb("line"));
}
var qf = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function(e, i) {
      return _v(null, this, {
        useEncodeDefaulter: !0
      });
    }, t.prototype.getMarkerPosition = function(e, i, n) {
      var a = this.coordinateSystem;
      if (a && a.clampData) {
        var o = a.clampData(e), s = a.dataToPoint(o);
        if (n)
          A(a.getAxes(), function(v, c) {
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
  }(ir)
);
ir.registerClass(qf);
var kI = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.getInitialData = function() {
      return _v(null, this, {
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
    }, t.type = "series.bar", t.dependencies = ["grid", "polar"], t.defaultOption = Vn(qf.defaultOption, {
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
  }(qf)
), EI = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
      this.cx = 0, this.cy = 0, this.r0 = 0, this.r = 0, this.startAngle = 0, this.endAngle = Math.PI * 2, this.clockwise = !0;
    }
    return r;
  }()
), tm = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "sausage", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new EI();
    }, t.prototype.buildPath = function(e, i) {
      var n = i.cx, a = i.cy, o = Math.max(i.r0 || 0, 0), s = Math.max(i.r, 0), l = (s - o) * 0.5, u = o + l, h = i.startAngle, f = i.endAngle, v = i.clockwise, c = Math.PI * 2, d = v ? f - h < c : h - f < c;
      d || (h = f - (v ? c : -c));
      var p = Math.cos(h), g = Math.sin(h), m = Math.cos(f), y = Math.sin(f);
      d ? (e.moveTo(p * o + n, g * o + a), e.arc(p * u + n, g * u + a, l, -Math.PI + h, h, !v)) : e.moveTo(p * s + n, g * s + a), e.arc(n, a, s, h, f, !v), e.arc(m * u + n, y * u + a, l, f - Math.PI * 2, f - Math.PI, !v), o !== 0 && e.arc(n, a, o, f, h, v);
    }, t;
  }(vt)
);
function OI(r, t) {
  t = t || {};
  var e = t.isRoundCap;
  return function(i, n, a) {
    var o = n.position;
    if (!o || o instanceof Array)
      return Us(i, n, a);
    var s = r(o), l = n.distance != null ? n.distance : 5, u = this.shape, h = u.cx, f = u.cy, v = u.r, c = u.r0, d = (v + c) / 2, p = u.startAngle, g = u.endAngle, m = (p + g) / 2, y = e ? Math.abs(v - c) / 2 : 0, _ = Math.cos, b = Math.sin, x = h + v * _(p), S = f + v * b(p), w = "left", T = "top";
    switch (s) {
      case "startArc":
        x = h + (c - l) * _(m), S = f + (c - l) * b(m), w = "center", T = "top";
        break;
      case "insideStartArc":
        x = h + (c + l) * _(m), S = f + (c + l) * b(m), w = "center", T = "bottom";
        break;
      case "startAngle":
        x = h + d * _(p) + ls(p, l + y, !1), S = f + d * b(p) + us(p, l + y, !1), w = "right", T = "middle";
        break;
      case "insideStartAngle":
        x = h + d * _(p) + ls(p, -l + y, !1), S = f + d * b(p) + us(p, -l + y, !1), w = "left", T = "middle";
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
        x = h + d * _(g) + ls(g, l + y, !0), S = f + d * b(g) + us(g, l + y, !0), w = "left", T = "middle";
        break;
      case "insideEndAngle":
        x = h + d * _(g) + ls(g, -l + y, !0), S = f + d * b(g) + us(g, -l + y, !0), w = "right", T = "middle";
        break;
      default:
        return Us(i, n, a);
    }
    return i = i || {}, i.x = x, i.y = S, i.align = w, i.verticalAlign = T, i;
  };
}
function NI(r, t, e, i) {
  if (yt(i)) {
    r.setTextConfig({
      rotation: i
    });
    return;
  } else if (B(t)) {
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
function ls(r, t, e) {
  return t * Math.sin(r) * (e ? -1 : 1);
}
function us(r, t, e) {
  return t * Math.cos(r) * (e ? 1 : -1);
}
function BI(r, t, e) {
  var i = r.get("borderRadius");
  if (i == null)
    return {
      cornerRadius: 0
    };
  B(i) || (i = [i, i, i, i]);
  var n = Math.abs(t.r || 0 - t.r0 || 0);
  return {
    cornerRadius: W(i, function(a) {
      return rr(a, n);
    })
  };
}
var bh = Math.max, Sh = Math.min;
function zI(r, t) {
  var e = r.getArea && r.getArea();
  if (Kl(r, "cartesian2d")) {
    var i = r.getBaseAxis();
    if (i.type !== "category" || !i.onBand) {
      var n = t.getLayout("bandWidth");
      i.isHorizontal() ? (e.x -= n, e.width += n * 2) : (e.y -= n, e.height += n * 2);
    }
  }
  return e;
}
var FI = (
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
      _o(this._progressiveEls || this.group, e);
    }, t.prototype._updateDrawMode = function(e) {
      var i = e.pipelineContext.large;
      (this._isLargeDraw == null || i !== this._isLargeDraw) && (this._isLargeDraw = i, this._clear());
    }, t.prototype._renderNormal = function(e, i, n, a) {
      var o = this.group, s = e.getData(), l = this._data, u = e.coordinateSystem, h = u.getBaseAxis(), f;
      u.type === "cartesian2d" ? f = h.isHorizontal() : u.type === "polar" && (f = h.dim === "angle");
      var v = e.isAnimationEnabled() ? e : null, c = VI(e, u);
      c && this._enableRealtimeSort(c, s, n);
      var d = e.get("clip", !0) || c, p = zI(u, s);
      o.removeClipPath();
      var g = e.get("roundCap", !0), m = e.get("showBackground", !0), y = e.getModel("backgroundStyle"), _ = y.get("borderRadius") || 0, b = [], x = this._backgroundEls, S = a && a.isInitSort, w = a && a.type === "changeAxisOrder";
      function T(M) {
        var I = hs[u.type](s, M), P = XI(u, f, I);
        return P.useStyle(y.getItemStyle()), u.type === "cartesian2d" ? P.setShape("r", _) : P.setShape("cornerRadius", _), b[M] = P, P;
      }
      s.diff(l).add(function(M) {
        var I = s.getItemModel(M), P = hs[u.type](s, M, I);
        if (m && T(M), !(!s.hasValue(M) || !am[u.type](P))) {
          var R = !1;
          d && (R = em[u.type](p, P));
          var L = rm[u.type](e, s, M, P, f, v, h.model, !1, g);
          c && (L.forceLabelAnimation = !0), om(L, s, M, I, P, e, f, u.type === "polar"), S ? L.attr({
            shape: P
          }) : c ? im(c, v, L, P, M, f, !1, !1) : ce(L, {
            shape: P
          }, e, M), s.setItemGraphicEl(M, L), o.add(L), L.ignore = R;
        }
      }).update(function(M, I) {
        var P = s.getItemModel(M), R = hs[u.type](s, M, P);
        if (m) {
          var L = void 0;
          x.length === 0 ? L = T(I) : (L = x[I], L.useStyle(y.getItemStyle()), u.type === "cartesian2d" ? L.setShape("r", _) : L.setShape("cornerRadius", _), b[M] = L);
          var k = hs[u.type](s, M), z = vb(f, k, u);
          zt(L, {
            shape: z
          }, v, M);
        }
        var E = l.getItemGraphicEl(I);
        if (!s.hasValue(M) || !am[u.type](R)) {
          o.remove(E);
          return;
        }
        var F = !1;
        if (d && (F = em[u.type](p, R), F && o.remove(E)), E ? r_(E) : E = rm[u.type](e, s, M, R, f, v, h.model, !!E, g), c && (E.forceLabelAnimation = !0), w) {
          var H = E.getTextContent();
          if (H) {
            var $ = Fn(H);
            $.prevValue != null && ($.prevValue = $.value);
          }
        } else
          om(E, s, M, P, R, e, f, u.type === "polar");
        S ? E.attr({
          shape: R
        }) : c ? im(c, v, E, R, M, f, !0, w) : zt(E, {
          shape: R
        }, e, M, null), s.setItemGraphicEl(M, E), E.ignore = F, o.add(E);
      }).remove(function(M) {
        var I = l.getItemGraphicEl(M);
        I && Lf(I, e, M);
      }).execute();
      var C = this._backgroundGroup || (this._backgroundGroup = new St());
      C.removeAll();
      for (var D = 0; D < b.length; ++D)
        C.add(b[D]);
      o.add(C), this._backgroundEls = b, this._data = s;
    }, t.prototype._renderLarge = function(e, i, n) {
      this._clear(), lm(e, this.group), this._updateLargeClip(e);
    }, t.prototype._incrementalRenderLarge = function(e, i) {
      this._removeBackground(), lm(i, this.group, this._progressiveEls, !0);
    }, t.prototype._updateLargeClip = function(e) {
      var i = e.get("clip", !0) && yI(e.coordinateSystem, !1, e), n = this.group;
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
        ordinalNumbers: W(a, function(o) {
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
        Lf(a, e, at(a).dataIndex);
      })) : i.removeAll(), this._data = null, this._isFirstFrame = !0;
    }, t.prototype._removeBackground = function() {
      this.group.remove(this._backgroundGroup), this._backgroundGroup = null;
    }, t.type = "bar", t;
  }($e)
), em = {
  cartesian2d: function(r, t) {
    var e = t.width < 0 ? -1 : 1, i = t.height < 0 ? -1 : 1;
    e < 0 && (t.x += t.width, t.width = -t.width), i < 0 && (t.y += t.height, t.height = -t.height);
    var n = r.x + r.width, a = r.y + r.height, o = bh(t.x, r.x), s = Sh(t.x + t.width, n), l = bh(t.y, r.y), u = Sh(t.y + t.height, a), h = s < o, f = u < l;
    return t.x = h && o > n ? s : o, t.y = f && l > a ? u : l, t.width = h ? 0 : s - o, t.height = f ? 0 : u - l, e < 0 && (t.x += t.width, t.width = -t.width), i < 0 && (t.y += t.height, t.height = -t.height), h || f;
  },
  polar: function(r, t) {
    var e = t.r0 <= t.r ? 1 : -1;
    if (e < 0) {
      var i = t.r;
      t.r = t.r0, t.r0 = i;
    }
    var n = Sh(t.r, r.r), a = bh(t.r0, r.r0);
    t.r = n, t.r0 = a;
    var o = n - a < 0;
    if (e < 0) {
      var i = t.r;
      t.r = t.r0, t.r0 = i;
    }
    return o;
  }
}, rm = {
  cartesian2d: function(r, t, e, i, n, a, o, s, l) {
    var u = new bt({
      shape: N({}, i),
      z2: 1
    });
    if (u.__dataIndex = e, u.name = "item", a) {
      var h = u.shape, f = n ? "height" : "width";
      h[f] = 0;
    }
    return u;
  },
  polar: function(r, t, e, i, n, a, o, s, l) {
    var u = !n && l ? tm : Bn, h = new u({
      shape: i,
      z2: 1
    });
    h.name = "item";
    var f = cb(n);
    if (h.calculateTextPosition = OI(f, {
      isRoundCap: u === tm
    }), a) {
      var v = h.shape, c = n ? "r" : "endAngle", d = {};
      v[c] = n ? i.r0 : i.startAngle, d[c] = i[c], (s ? zt : ce)(h, {
        shape: d
        // __value: typeof dataValue === 'string' ? parseInt(dataValue, 10) : dataValue
      }, a);
    }
    return h;
  }
};
function VI(r, t) {
  var e = r.get("realtimeSort", !0), i = t.getBaseAxis();
  if (e && i.type === "category" && t.type === "cartesian2d")
    return {
      baseAxis: i,
      otherAxis: t.getOtherAxis(i)
    };
}
function im(r, t, e, i, n, a, o, s) {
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
  }), s || (o ? zt : ce)(e, {
    shape: l
  }, t, n, null);
  var h = t ? r.baseAxis.model : null;
  (o ? zt : ce)(e, {
    shape: u
  }, h, n);
}
function nm(r, t) {
  for (var e = 0; e < t.length; e++)
    if (!isFinite(r[t[e]]))
      return !0;
  return !1;
}
var $I = ["x", "y", "width", "height"], HI = ["cx", "cy", "r", "startAngle", "endAngle"], am = {
  cartesian2d: function(r) {
    return !nm(r, $I);
  },
  polar: function(r) {
    return !nm(r, HI);
  }
}, hs = {
  // itemModel is only used to get borderWidth, which is not needed
  // when calculating bar background layout.
  cartesian2d: function(r, t, e) {
    var i = r.getItemLayout(t), n = e ? WI(e, i) : 0, a = i.width > 0 ? 1 : -1, o = i.height > 0 ? 1 : -1;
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
function GI(r) {
  return r.startAngle != null && r.endAngle != null && r.startAngle === r.endAngle;
}
function cb(r) {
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
function om(r, t, e, i, n, a, o, s) {
  var l = t.getItemVisual(e, "style");
  if (s) {
    if (!a.get("roundCap")) {
      var h = r.shape, f = BI(i.getModel("itemStyle"), h);
      N(h, f), r.setShape(h);
    }
  } else {
    var u = i.get(["itemStyle", "borderRadius"]) || 0;
    r.setShape("r", u);
  }
  r.useStyle(l);
  var v = i.getShallow("cursor");
  v && r.attr("cursor", v);
  var c = s ? o ? n.r >= n.r0 ? "endArc" : "startArc" : n.endAngle >= n.startAngle ? "endAngle" : "startAngle" : o ? n.height >= 0 ? "bottom" : "top" : n.width >= 0 ? "right" : "left", d = zn(i);
  bo(r, d, {
    labelFetcher: a,
    labelDataIndex: e,
    defaultText: Tv(a.getData(), e),
    inheritColor: l.fill,
    defaultOpacity: l.opacity,
    defaultOutsidePosition: c
  });
  var p = r.getTextContent();
  if (s && p) {
    var g = i.get(["label", "position"]);
    r.textConfig.inside = g === "middle" ? !0 : null, NI(r, g === "outside" ? c : g, cb(o), i.get(["label", "rotate"]));
  }
  MC(p, d, a.getRawValue(e), function(y) {
    return ib(t, y);
  });
  var m = i.getModel(["emphasis"]);
  eo(r, m.get("focus"), m.get("blurScope"), m.get("disabled")), Tf(r, i), GI(n) && (r.style.fill = "none", r.style.stroke = "none", A(r.states, function(y) {
    y.style && (y.style.fill = y.style.stroke = "none");
  }));
}
function WI(r, t) {
  var e = r.get(["itemStyle", "borderColor"]);
  if (!e || e === "none")
    return 0;
  var i = r.get(["itemStyle", "borderWidth"]) || 0, n = isNaN(t.width) ? Number.MAX_VALUE : Math.abs(t.width), a = isNaN(t.height) ? Number.MAX_VALUE : Math.abs(t.height);
  return Math.min(i, n, a);
}
var UI = (
  /** @class */
  /* @__PURE__ */ function() {
    function r() {
    }
    return r;
  }()
), sm = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this, e) || this;
      return i.type = "largeBar", i;
    }
    return t.prototype.getDefaultShape = function() {
      return new UI();
    }, t.prototype.buildPath = function(e, i) {
      for (var n = i.points, a = this.baseDimIdx, o = 1 - this.baseDimIdx, s = [], l = [], u = this.barWidth, h = 0; h < n.length; h += 3)
        l[a] = u, l[o] = n[h + 2], s[a] = n[h + a], s[o] = n[h + o], e.rect(s[0], s[1], l[0], l[1]);
    }, t;
  }(vt)
);
function lm(r, t, e, i) {
  var n = r.getData(), a = n.getLayout("valueAxisHorizontal") ? 1 : 0, o = n.getLayout("largeDataIndices"), s = n.getLayout("size"), l = r.getModel("backgroundStyle"), u = n.getLayout("largeBackgroundPoints");
  if (u) {
    var h = new sm({
      shape: {
        points: u
      },
      incremental: !!i,
      silent: !0,
      z2: 0
    });
    h.baseDimIdx = a, h.largeDataIndices = o, h.barWidth = s, h.useStyle(l.getItemStyle()), t.add(h), e && e.push(h);
  }
  var f = new sm({
    shape: {
      points: n.getLayout("largePoints")
    },
    incremental: !!i,
    ignoreCoarsePointer: !0,
    z2: 1
  });
  f.baseDimIdx = a, f.largeDataIndices = o, f.barWidth = s, t.add(f), f.useStyle(n.getVisual("style")), f.style.stroke = null, at(f).seriesIndex = r.seriesIndex, r.get("silent") || (f.on("mousedown", um), f.on("mousemove", um)), e && e.push(f);
}
var um = cv(function(r) {
  var t = this, e = YI(t, r.offsetX, r.offsetY);
  at(t).dataIndex = e >= 0 ? e : null;
}, 30, !1);
function YI(r, t, e) {
  for (var i = r.baseDimIdx, n = 1 - i, a = r.shape.points, o = r.largeDataIndices, s = [], l = [], u = r.barWidth, h = 0, f = a.length / 3; h < f; h++) {
    var v = h * 3;
    if (l[i] = u, l[n] = a[v + 2], s[i] = a[v + i], s[n] = a[v + n], l[n] < 0 && (s[n] += l[n], l[n] = -l[n]), t >= s[0] && t <= s[0] + l[0] && e >= s[1] && e <= s[1] + l[1])
      return o[h];
  }
  return -1;
}
function vb(r, t, e) {
  if (Kl(e, "cartesian2d")) {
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
function XI(r, t, e) {
  var i = r.type === "polar" ? Bn : bt;
  return new i({
    shape: vb(t, e, r),
    silent: !0,
    z2: 0
  });
}
function ZI(r) {
  r.registerChartView(FI), r.registerSeriesModel(kI), r.registerLayout(r.PRIORITY.VISUAL.LAYOUT, pt(v2, "bar")), r.registerLayout(r.PRIORITY.VISUAL.PROGRESSIVE_LAYOUT, d2("bar")), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, fb("bar")), r.registerAction({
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
var qI = (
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
  }(ct)
), Kf = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.getCoordSysModel = function() {
      return this.getReferringComponents("grid", re).models[0];
    }, t.type = "cartesian2dAxis", t;
  }(ct)
);
He(Kf, N2);
var db = {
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
}, KI = ot({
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
}, db), Av = ot({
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
}, db), QI = ot({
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
}, Av), jI = ht({
  logBase: 10
}, Av);
const JI = {
  category: KI,
  value: Av,
  time: QI,
  log: jI
};
var tP = {
  value: 1,
  category: 1,
  time: 1,
  log: 1
};
function hm(r, t, e, i) {
  A(tP, function(n, a) {
    var o = ot(ot({}, JI[a], !0), i, !0), s = (
      /** @class */
      function(l) {
        O(u, l);
        function u() {
          var h = l !== null && l.apply(this, arguments) || this;
          return h.type = t + "Axis." + a, h;
        }
        return u.prototype.mergeDefaultAndTheme = function(h, f) {
          var v = no(this), c = v ? xo(h) : {}, d = f.getTheme();
          ot(h, d.get(a + "Axis")), ot(h, this.getDefaultOption()), h.type = fm(h), v && Pn(h, c, v);
        }, u.prototype.optionUpdated = function() {
          var h = this.option;
          h.type === "category" && (this.__ordinalMeta = Uf.createByAxisModel(this));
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
  }), r.registerSubTypeDefaulter(t + "Axis", fm);
}
function fm(r) {
  return r.type || (r.data ? "category" : "value");
}
var eP = (
  /** @class */
  function() {
    function r(t) {
      this.type = "cartesian", this._dimList = [], this._axes = {}, this.name = t || "";
    }
    return r.prototype.getAxis = function(t) {
      return this._axes[t];
    }, r.prototype.getAxes = function() {
      return W(this._dimList, function(t) {
        return this._axes[t];
      }, this);
    }, r.prototype.getAxesByScale = function(t) {
      return t = t.toLowerCase(), Mt(this.getAxes(), function(e) {
        return e.scale.type === t;
      });
    }, r.prototype.addAxis = function(t) {
      var e = t.dim;
      this._axes[e] = t, this._dimList.push(e);
    }, r;
  }()
), Qf = ["x", "y"];
function cm(r) {
  return r.type === "interval" || r.type === "time";
}
var rP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "cartesian2d", e.dimensions = Qf, e;
    }
    return t.prototype.calcAffineTransform = function() {
      this._transform = this._invTransform = null;
      var e = this.getAxis("x").scale, i = this.getAxis("y").scale;
      if (!(!cm(e) || !cm(i))) {
        var n = e.getExtent(), a = i.getExtent(), o = this.dataToPoint([n[0], a[0]]), s = this.dataToPoint([n[1], a[1]]), l = n[1] - n[0], u = a[1] - a[0];
        if (!(!l || !u)) {
          var h = (s[0] - o[0]) / l, f = (s[1] - o[1]) / u, v = o[0] - n[0] * h, c = o[1] - a[0] * f, d = this._transform = [h, 0, 0, f, v, c];
          this._invTransform = Sl([], d);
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
      var n = this.dataToPoint(e), a = this.dataToPoint(i), o = this.getArea(), s = new ut(n[0], n[1], a[0] - n[0], a[1] - n[1]);
      return o.intersect(s);
    }, t.prototype.dataToPoint = function(e, i, n) {
      n = n || [];
      var a = e[0], o = e[1];
      if (this._transform && a != null && isFinite(a) && o != null && isFinite(o))
        return Ce(n, e, this._transform);
      var s = this.getAxis("x"), l = this.getAxis("y");
      return n[0] = s.toGlobalCoord(s.dataToCoord(a, i)), n[1] = l.toGlobalCoord(l.dataToCoord(o, i)), n;
    }, t.prototype.clampData = function(e, i) {
      var n = this.getAxis("x").scale, a = this.getAxis("y").scale, o = n.getExtent(), s = a.getExtent(), l = n.parse(e[0]), u = a.parse(e[1]);
      return i = i || [], i[0] = Math.min(Math.max(Math.min(o[0], o[1]), l), Math.max(o[0], o[1])), i[1] = Math.min(Math.max(Math.min(s[0], s[1]), u), Math.max(s[0], s[1])), i;
    }, t.prototype.pointToData = function(e, i) {
      var n = [];
      if (this._invTransform)
        return Ce(n, e, this._invTransform);
      var a = this.getAxis("x"), o = this.getAxis("y");
      return n[0] = a.coordToData(a.toLocalCoord(e[0]), i), n[1] = o.coordToData(o.toLocalCoord(e[1]), i), n;
    }, t.prototype.getOtherAxis = function(e) {
      return this.getAxis(e.dim === "x" ? "y" : "x");
    }, t.prototype.getArea = function(e) {
      e = e || 0;
      var i = this.getAxis("x").getGlobalExtent(), n = this.getAxis("y").getGlobalExtent(), a = Math.min(i[0], i[1]) - e, o = Math.min(n[0], n[1]) - e, s = Math.max(i[0], i[1]) - a + e, l = Math.max(n[0], n[1]) - o + e;
      return new ut(a, o, s, l);
    }, t;
  }(eP)
), iP = (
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
  }(Y2)
);
function jf(r, t, e) {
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
  a.labelDirection = a.tickDirection = a.nameDirection = g[s], a.labelOffset = o ? d[v[s]] - d[v.onZero] : 0, t.get(["axisTick", "inside"]) && (a.tickDirection = -a.tickDirection), Ei(e.labelInside, t.get(["axisLabel", "inside"])) && (a.labelDirection = -a.labelDirection);
  var m = t.get(["axisLabel", "rotate"]);
  return a.labelRotate = l === "top" ? -m : m, a.z2 = 1, a;
}
function vm(r) {
  return r.get("coordinateSystem") === "cartesian2d";
}
function dm(r) {
  var t = {
    xAxisModel: null,
    yAxisModel: null
  };
  return A(t, function(e, i) {
    var n = i.replace(/Model$/, ""), a = r.getReferringComponents(n, re).models[0];
    t[i] = a;
  }), t;
}
var xh = Math.log;
function nP(r, t, e) {
  var i = Hn.prototype, n = i.getTicks.call(e), a = i.getTicks.call(e, !0), o = n.length - 1, s = i.getInterval.call(e), l = G1(r, t), u = l.extent, h = l.fixMin, f = l.fixMax;
  if (r.type === "log") {
    var v = xh(r.base);
    u = [xh(u[0]) / v, xh(u[1]) / v];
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
      d = dh(d), g = u[0] + d * o;
  else if (f)
    for (p = u[1] - d * o; p > u[0] && isFinite(p) && isFinite(u[0]); )
      d = dh(d), p = u[1] - d * o;
  else {
    var m = r.getTicks().length - 1;
    m > o && (d = dh(d));
    var y = d * o;
    g = Math.ceil(u[1] / d) * d, p = Dt(g - y), p < 0 && u[0] >= 0 ? (p = 0, g = Dt(y)) : g > 0 && u[1] <= 0 && (g = 0, p = -Dt(y));
  }
  var _ = (n[0].value - a[0].value) / s, b = (n[o].value - a[o].value) / s;
  i.setExtent.call(r, p + d * _, g + d * b), i.setInterval.call(r, d), (_ || b) && i.setNiceExtent.call(r, p + d, g - d);
}
var aP = (
  /** @class */
  function() {
    function r(t, e, i) {
      this.type = "grid", this._coordsMap = {}, this._coordsList = [], this._axesMap = {}, this._axesList = [], this.axisPointerEnabled = !0, this.dimensions = Qf, this._initCartesian(t, e, i), this.model = t;
    }
    return r.prototype.getRect = function() {
      return this._rect;
    }, r.prototype.update = function(t, e) {
      var i = this._axesMap;
      this._updateScale(t, this.model);
      function n(o) {
        var s, l = mt(o), u = l.length;
        if (u) {
          for (var h = [], f = u - 1; f >= 0; f--) {
            var v = +l[f], c = o[v], d = c.model, p = c.scale;
            // Only value and log axis without interval support alignTicks.
            Yf(p) && d.get("alignTicks") && d.get("interval") == null ? h.push(c) : (Vg(p, d), Yf(p) && (s = c));
          }
          h.length && (s || (s = h.pop(), Vg(s.scale, s.model)), A(h, function(g) {
            nP(g.scale, g.model, s.scale);
          }));
        }
      }
      n(i.x), n(i.y);
      var a = {};
      A(i.x, function(o) {
        pm(i, "y", o, a);
      }), A(i.y, function(o) {
        pm(i, "x", o, a);
      }), this.resize(this.model, e);
    }, r.prototype.resize = function(t, e, i) {
      var n = t.getBoxLayoutParams(), a = !i && t.get("containLabel"), o = zi(n, {
        width: e.getWidth(),
        height: e.getHeight()
      });
      this._rect = o;
      var s = this._axesList;
      l(), a && (A(s, function(u) {
        if (!u.model.get(["axisLabel", "inside"])) {
          var h = k2(u);
          if (h) {
            var f = u.isHorizontal() ? "height" : "width", v = u.model.get(["axisLabel", "margin"]);
            o[f] -= h[f] + v, u.position === "top" ? o.y += h.height + v : u.position === "left" && (o.x += h.width + v);
          }
        }
      }), l()), A(this._coordsList, function(u) {
        u.calcAffineTransform();
      });
      function l() {
        A(s, function(u) {
          var h = u.isHorizontal(), f = h ? [0, o.width] : [0, o.height], v = u.inverse ? 1 : 0;
          u.setExtent(f[v], f[1 - v]), oP(u, h ? o.x : o.y);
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
      Y(t) && (e = t.yAxisIndex, t = t.xAxisIndex);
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
      var e = t.seriesModel, i = t.xAxisModel || e && e.getReferringComponents("xAxis", re).models[0], n = t.yAxisModel || e && e.getReferringComponents("yAxis", re).models[0], a = t.gridModel, o = this._coordsList, s, l;
      if (e)
        s = e.coordinateSystem, st(o, s) < 0 && (s = null);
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
      this._axesMap = s, A(s.x, function(h, f) {
        A(s.y, function(v, c) {
          var d = "x" + f + "y" + c, p = new rP(d);
          p.master = n, p.model = t, n._coordsMap[d] = p, n._coordsList.push(p), p.addAxis(h), p.addAxis(v);
        });
      });
      function u(h) {
        return function(f, v) {
          if (wh(f, t)) {
            var c = f.get("position");
            h === "x" ? c !== "top" && c !== "bottom" && (c = o.bottom ? "top" : "bottom") : c !== "left" && c !== "right" && (c = o.left ? "right" : "left"), o[c] = !0;
            var d = new iP(h, P2(f), [0, 0], f.get("type"), c), p = d.type === "category";
            d.onBand = p && f.get("boundaryGap"), d.inverse = f.get("inverse"), f.axis = d, d.model = f, d.grid = a, d.index = v, a._axesList.push(d), s[h][v] = d, l[h]++;
          }
        };
      }
    }, r.prototype._updateScale = function(t, e) {
      A(this._axesList, function(n) {
        if (n.scale.setExtent(1 / 0, -1 / 0), n.type === "category") {
          var a = n.model.get("categorySortInfo");
          n.scale.setSortInfo(a);
        }
      }), t.eachSeries(function(n) {
        if (vm(n)) {
          var a = dm(n), o = a.xAxisModel, s = a.yAxisModel;
          if (!wh(o, e) || !wh(s, e))
            return;
          var l = this.getCartesian(o.componentIndex, s.componentIndex), u = n.getData(), h = l.getAxis("x"), f = l.getAxis("y");
          i(u, h), i(u, f);
        }
      }, this);
      function i(n, a) {
        A(U1(n, a.dim), function(o) {
          a.scale.unionExtentFromData(n, o);
        });
      }
    }, r.prototype.getTooltipAxes = function(t) {
      var e = [], i = [];
      return A(this.getCartesians(), function(n) {
        var a = t != null && t !== "auto" ? n.getAxis(t) : n.getBaseAxis(), o = n.getOtherAxis(a);
        st(e, a) < 0 && e.push(a), st(i, o) < 0 && i.push(o);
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
        if (vm(n)) {
          var a = dm(n), o = a.xAxisModel, s = a.yAxisModel, l = o.getCoordSysModel(), u = l.coordinateSystem;
          n.coordinateSystem = u.getCartesian(o.componentIndex, s.componentIndex);
        }
      }), i;
    }, r.dimensions = Qf, r;
  }()
);
function wh(r, t) {
  return r.getCoordSysModel() === t;
}
function pm(r, t, e, i) {
  e.getAxesOnZeroOf = function() {
    return a ? [a] : [];
  };
  var n = r[t], a, o = e.model, s = o.get(["axisLine", "onZero"]), l = o.get(["axisLine", "onZeroAxisIndex"]);
  if (!s)
    return;
  if (l != null)
    gm(n[l]) && (a = n[l]);
  else
    for (var u in n)
      if (n.hasOwnProperty(u) && gm(n[u]) && !i[h(n[u])]) {
        a = n[u];
        break;
      }
  a && (i[h(a)] = !0);
  function h(f) {
    return f.dim + "_" + f.index;
  }
}
function gm(r) {
  return r && r.type !== "category" && r.type !== "time" && R2(r);
}
function oP(r, t) {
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
var Br = Math.PI, Gr = (
  /** @class */
  function() {
    function r(t, e) {
      this.group = new St(), this.opt = e, this.axisModel = t, ht(e, {
        labelOffset: 0,
        nameDirection: 1,
        tickDirection: 1,
        labelDirection: 1,
        silent: !0,
        handleAutoShown: function() {
          return !0;
        }
      });
      var i = new St({
        x: e.position[0],
        y: e.position[1],
        rotation: e.rotation
      });
      i.updateTransform(), this._transformGroup = i;
    }
    return r.prototype.hasBuilder = function(t) {
      return !!mm[t];
    }, r.prototype.add = function(t) {
      mm[t](this.opt, this.axisModel, this.group, this._transformGroup);
    }, r.prototype.getGroup = function() {
      return this.group;
    }, r.innerTextLayout = function(t, e, i) {
      var n = w0(e - t), a, o;
      return Ys(n) ? (o = i > 0 ? "top" : "bottom", a = "center") : Ys(n - Br) ? (o = i > 0 ? "bottom" : "top", a = "center") : (o = "middle", n > 0 && n < Br ? a = i > 0 ? "right" : "left" : a = i > 0 ? "left" : "right"), {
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
), mm = {
  axisLine: function(r, t, e, i) {
    var n = t.get(["axisLine", "show"]);
    if (n === "auto" && r.handleAutoShown && (n = r.handleAutoShown("axisLine")), !!n) {
      var a = t.axis.getExtent(), o = i.transform, s = [a[0], 0], l = [a[1], 0], u = s[0] > l[0];
      o && (Ce(s, s, o), Ce(l, l, o));
      var h = N({
        lineCap: "round"
      }, t.getModel(["axisLine", "lineStyle"]).getLineStyle()), f = new yr({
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
      ro(f.shape, f.style.lineWidth), f.anid = "line", e.add(f);
      var v = t.get(["axisLine", "symbol"]);
      if (v != null) {
        var c = t.get(["axisLine", "symbolSize"]);
        G(v) && (v = [v, v]), (G(c) || yt(c)) && (c = [c, c]);
        var d = Ul(t.get(["axisLine", "symbolOffset"]) || 0, c), p = c[0], g = c[1];
        A([{
          rotate: r.rotation + Math.PI / 2,
          offset: d[0],
          r: 0
        }, {
          rotate: r.rotation - Math.PI / 2,
          offset: d[1],
          r: Math.sqrt((s[0] - l[0]) * (s[0] - l[0]) + (s[1] - l[1]) * (s[1] - l[1]))
        }], function(m, y) {
          if (v[y] !== "none" && v[y] != null) {
            var _ = De(v[y], -p / 2, -g / 2, p, g, h.stroke, !0), b = m.r + m.offset, x = u ? l : s;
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
    var n = uP(e, i, t, r), a = fP(e, i, t, r);
    if (lP(t, a, n), hP(e, i, t, r.tickDirection), t.get(["axisLabel", "hideOverlap"])) {
      var o = tb(W(a, function(s) {
        return {
          label: s,
          priority: s.z2,
          defaultAttr: {
            ignore: s.ignore
          }
        };
      }));
      rb(o);
    }
  },
  axisName: function(r, t, e, i) {
    var n = Ei(r.axisName, t.get("name"));
    if (n) {
      var a = t.get("nameLocation"), o = r.nameDirection, s = t.getModel("nameTextStyle"), l = t.get("nameGap") || 0, u = t.axis.getExtent(), h = u[0] > u[1] ? -1 : 1, f = [
        a === "start" ? u[0] - h * l : a === "end" ? u[1] + h * l : (u[0] + u[1]) / 2,
        // Reuse labelOffset.
        _m(a) ? r.labelOffset + o * l : 0
      ], v, c = t.get("nameRotate");
      c != null && (c = c * Br / 180);
      var d;
      _m(a) ? v = Gr.innerTextLayout(
        r.rotation,
        c ?? r.rotation,
        // Adapt to axis.
        o
      ) : (v = sP(r.rotation, a, c || 0, u), d = r.axisNameAvailableWidth, d != null && (d = Math.abs(d / Math.sin(v.rotation)), !isFinite(d) && (d = null)));
      var p = s.getFont(), g = t.get("nameTruncate", !0) || {}, m = g.ellipsis, y = Ei(r.nameTruncateMaxWidth, g.maxWidth, d), _ = new It({
        x: f[0],
        y: f[1],
        rotation: v.rotation,
        silent: Gr.isLabelSilent(t),
        style: Ve(s, {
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
      if (kl({
        el: _,
        componentModel: t,
        itemName: n
      }), _.__fullText = n, _.anid = "name", t.get("triggerEvent")) {
        var b = Gr.makeAxisEventDataBase(t);
        b.targetType = "axisName", b.name = n, at(_).eventData = b;
      }
      i.add(_), _.updateTransform(), e.add(_), _.decomposeTransform();
    }
  }
};
function sP(r, t, e, i) {
  var n = w0(e - r), a, o, s = i[0] > i[1], l = t === "start" && !s || t !== "start" && s;
  return Ys(n - Br / 2) ? (o = l ? "bottom" : "top", a = "center") : Ys(n - Br * 1.5) ? (o = l ? "top" : "bottom", a = "center") : (o = "middle", n < Br * 1.5 && n > Br / 2 ? a = l ? "left" : "right" : a = l ? "right" : "left"), {
    rotation: n,
    textAlign: a,
    textVerticalAlign: o
  };
}
function lP(r, t, e) {
  if (!W1(r.axis)) {
    var i = r.get(["axisLabel", "showMinLabel"]), n = r.get(["axisLabel", "showMaxLabel"]);
    t = t || [], e = e || [];
    var a = t[0], o = t[1], s = t[t.length - 1], l = t[t.length - 2], u = e[0], h = e[1], f = e[e.length - 1], v = e[e.length - 2];
    i === !1 ? (ge(a), ge(u)) : ym(a, o) && (i ? (ge(o), ge(h)) : (ge(a), ge(u))), n === !1 ? (ge(s), ge(f)) : ym(l, s) && (n ? (ge(l), ge(v)) : (ge(s), ge(f)));
  }
}
function ge(r) {
  r && (r.ignore = !0);
}
function ym(r, t) {
  var e = r && r.getBoundingRect().clone(), i = t && t.getBoundingRect().clone();
  if (!(!e || !i)) {
    var n = Ic([]);
    return Pc(n, n, -r.rotation), e.applyTransform(Sn([], n, r.getLocalTransform())), i.applyTransform(Sn([], n, t.getLocalTransform())), e.intersect(i);
  }
}
function _m(r) {
  return r === "middle" || r === "center";
}
function pb(r, t, e, i, n) {
  for (var a = [], o = [], s = [], l = 0; l < r.length; l++) {
    var u = r[l].coord;
    o[0] = u, o[1] = 0, s[0] = u, s[1] = e, t && (Ce(o, o, t), Ce(s, s, t));
    var h = new yr({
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
    ro(h.shape, h.style.lineWidth), h.anid = n + "_" + r[l].tickValue, a.push(h);
  }
  return a;
}
function uP(r, t, e, i) {
  var n = e.axis, a = e.getModel("axisTick"), o = a.get("show");
  if (o === "auto" && i.handleAutoShown && (o = i.handleAutoShown("axisTick")), !(!o || n.scale.isBlank())) {
    for (var s = a.getModel("lineStyle"), l = i.tickDirection * a.get("length"), u = n.getTicksCoords(), h = pb(u, t.transform, l, ht(s.getLineStyle(), {
      stroke: e.get(["axisLine", "lineStyle", "color"])
    }), "ticks"), f = 0; f < h.length; f++)
      r.add(h[f]);
    return h;
  }
}
function hP(r, t, e, i) {
  var n = e.axis, a = e.getModel("minorTick");
  if (!(!a.get("show") || n.scale.isBlank())) {
    var o = n.getMinorTicksCoords();
    if (o.length)
      for (var s = a.getModel("lineStyle"), l = i * a.get("length"), u = ht(s.getLineStyle(), ht(e.getModel("axisTick").getLineStyle(), {
        stroke: e.get(["axisLine", "lineStyle", "color"])
      })), h = 0; h < o.length; h++)
        for (var f = pb(o[h], t.transform, l, u, "minorticks_" + h), v = 0; v < f.length; v++)
          r.add(f[v]);
  }
}
function fP(r, t, e, i) {
  var n = e.axis, a = Ei(i.axisLabelShow, e.get(["axisLabel", "show"]));
  if (!(!a || n.scale.isBlank())) {
    var o = e.getModel("axisLabel"), s = o.get("margin"), l = n.getViewLabels(), u = (Ei(i.labelRotate, o.get("rotate")) || 0) * Br / 180, h = Gr.innerTextLayout(i.rotation, u, i.labelDirection), f = e.getCategories && e.getCategories(!0), v = [], c = Gr.isLabelSilent(e), d = e.get("triggerEvent");
    return A(l, function(p, g) {
      var m = n.scale.type === "ordinal" ? n.scale.getRawOrdinalNumber(p.tickValue) : p.tickValue, y = p.formattedLabel, _ = p.rawLabel, b = o;
      if (f && f[m]) {
        var x = f[m];
        Y(x) && x.textStyle && (b = new Tt(x.textStyle, o, e.ecModel));
      }
      var S = b.getTextColor() || e.get(["axisLine", "lineStyle", "color"]), w = n.dataToCoord(m), T = b.getShallow("align", !0) || h.textAlign, C = j(b.getShallow("alignMinLabel", !0), T), D = j(b.getShallow("alignMaxLabel", !0), T), M = b.getShallow("verticalAlign", !0) || b.getShallow("baseline", !0) || h.textVerticalAlign, I = j(b.getShallow("verticalAlignMinLabel", !0), M), P = j(b.getShallow("verticalAlignMaxLabel", !0), M), R = new It({
        x: w,
        y: i.labelOffset + i.labelDirection * s,
        rotation: h.rotation,
        silent: c,
        z2: 10 + (p.level || 0),
        style: Ve(b, {
          text: y,
          align: g === 0 ? C : g === l.length - 1 ? D : T,
          verticalAlign: g === 0 ? I : g === l.length - 1 ? P : M,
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
      if (R.anid = "label_" + m, kl({
        el: R,
        componentModel: e,
        itemName: y,
        formatterParamsExtra: {
          isTruncated: function() {
            return R.isTruncated;
          },
          value: _,
          tickIndex: g
        }
      }), d) {
        var L = Gr.makeAxisEventDataBase(e);
        L.targetType = "axisLabel", L.value = _, L.tickIndex = g, n.type === "category" && (L.dataIndex = m), at(R).eventData = L;
      }
      t.add(R), R.updateTransform(), v.push(R), r.add(R), R.decomposeTransform();
    }), v;
  }
}
function cP(r, t) {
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
  return vP(e, r, t), e.seriesInvolved && pP(e, r), e;
}
function vP(r, t, e) {
  var i = t.getComponent("tooltip"), n = t.getComponent("axisPointer"), a = n.get("link", !0) || [], o = [];
  A(e.getCoordinateSystems(), function(s) {
    if (!s.axisPointerEnabled)
      return;
    var l = uo(s.model), u = r.coordSysAxesInfo[l] = {};
    r.coordSysMap[l] = s;
    var h = s.model, f = h.getModel("tooltip", i);
    if (A(s.getAxes(), pt(p, !1, null)), s.getTooltipAxes && i && f.get("show")) {
      var v = f.get("trigger") === "axis", c = f.get(["axisPointer", "type"]) === "cross", d = s.getTooltipAxes(f.get(["axisPointer", "axis"]));
      (v || c) && A(d.baseAxes, pt(p, c ? "cross" : !0, v)), c && A(d.otherAxes, pt(p, "cross", !1));
    }
    function p(g, m, y) {
      var _ = y.model.getModel("axisPointer", n), b = _.get("show");
      if (!(!b || b === "auto" && !g && !Jf(_))) {
        m == null && (m = _.get("triggerTooltip")), _ = g ? dP(y, f, n, t, g, m) : _;
        var x = _.get("snap"), S = _.get("triggerEmphasis"), w = uo(y.model), T = m || x || y.type === "category", C = r.axesInfo[w] = {
          key: w,
          axis: y,
          coordSys: s,
          axisPointerModel: _,
          triggerTooltip: m,
          triggerEmphasis: S,
          involveSeries: T,
          snap: x,
          useHandle: Jf(_),
          seriesModels: [],
          linkGroup: null
        };
        u[w] = C, r.seriesInvolved = r.seriesInvolved || T;
        var D = gP(a, y);
        if (D != null) {
          var M = o[D] || (o[D] = {
            axesInfo: {}
          });
          M.axesInfo[w] = C, M.mapper = a[D].mapper, C.linkGroup = M;
        }
      }
    }
  });
}
function dP(r, t, e, i, n, a) {
  var o = t.getModel("axisPointer"), s = ["type", "snap", "lineStyle", "shadowStyle", "label", "animation", "animationDurationUpdate", "animationEasingUpdate", "z"], l = {};
  A(s, function(v) {
    l[v] = q(o.get(v));
  }), l.snap = r.type !== "category" && !!a, o.get("type") === "cross" && (l.type = "line");
  var u = l.label || (l.label = {});
  if (u.show == null && (u.show = !1), n === "cross") {
    var h = o.get(["label", "show"]);
    if (u.show = h ?? !0, !a) {
      var f = l.lineStyle = o.get("crossStyle");
      f && ht(u, f.textStyle);
    }
  }
  return r.model.getModel("axisPointer", new Tt(l, e, i));
}
function pP(r, t) {
  t.eachSeries(function(e) {
    var i = e.coordinateSystem, n = e.get(["tooltip", "trigger"], !0), a = e.get(["tooltip", "show"], !0);
    !i || n === "none" || n === !1 || n === "item" || a === !1 || e.get(["axisPointer", "show"], !0) === !1 || A(r.coordSysAxesInfo[uo(i.model)], function(o) {
      var s = o.axis;
      i.getAxis(s.dim) === s && (o.seriesModels.push(e), o.seriesDataCount == null && (o.seriesDataCount = 0), o.seriesDataCount += e.getData().count());
    });
  });
}
function gP(r, t) {
  for (var e = t.model, i = t.dim, n = 0; n < r.length; n++) {
    var a = r[n] || {};
    if (Mh(a[i + "AxisId"], e.id) || Mh(a[i + "AxisIndex"], e.componentIndex) || Mh(a[i + "AxisName"], e.name))
      return n;
  }
}
function Mh(r, t) {
  return r === "all" || B(r) && st(r, t) >= 0 || r === t;
}
function mP(r) {
  var t = Dv(r);
  if (t) {
    var e = t.axisPointerModel, i = t.axis.scale, n = e.option, a = e.get("status"), o = e.get("value");
    o != null && (o = i.parse(o));
    var s = Jf(e);
    a == null && (n.status = s ? "show" : "hide");
    var l = i.getExtent().slice();
    l[0] > l[1] && l.reverse(), // Pick a value on axis when initializing.
    (o == null || o > l[1]) && (o = l[1]), o < l[0] && (o = l[0]), n.value = o, s && (n.status = t.axis.scale.isBlank() ? "hide" : "show");
  }
}
function Dv(r) {
  var t = (r.ecModel.getComponent("axisPointer") || {}).coordSysAxesInfo;
  return t && t.axesInfo[uo(r)];
}
function yP(r) {
  var t = Dv(r);
  return t && t.axisPointerModel;
}
function Jf(r) {
  return !!r.get(["handle", "show"]);
}
function uo(r) {
  return r.type + "||" + r.id;
}
var bm = {}, gb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n, a) {
      this.axisPointerClass && mP(e), r.prototype.render.apply(this, arguments), this._doUpdateAxisPointerClass(e, n, !0);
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
        var o = yP(e);
        o ? (this._axisPointer || (this._axisPointer = new a())).render(e, o, i, n) : this._disposeAxisPointer(i);
      }
    }, t.prototype._disposeAxisPointer = function(e) {
      this._axisPointer && this._axisPointer.dispose(e), this._axisPointer = null;
    }, t.registerAxisPointerClass = function(e, i) {
      bm[e] = i;
    }, t.getAxisPointerClass = function(e) {
      return e && bm[e];
    }, t.type = "axis", t;
  }(ve)
), tc = _t();
function _P(r, t, e, i) {
  var n = e.axis;
  if (!n.scale.isBlank()) {
    var a = e.getModel("splitArea"), o = a.getModel("areaStyle"), s = o.get("color"), l = i.coordinateSystem.getRect(), u = n.getTicksCoords({
      tickModel: a,
      clamp: !0
    });
    if (u.length) {
      var h = s.length, f = tc(r).splitAreaColors, v = Q(), c = 0;
      if (f)
        for (var d = 0; d < u.length; d++) {
          var p = f.get(u[d].tickValue);
          if (p != null) {
            c = (p + (h - 1) * d) % h;
            break;
          }
        }
      var g = n.toGlobalCoord(u[0].coord), m = o.getAreaStyle();
      s = B(s) ? s : [s];
      for (var d = 1; d < u.length; d++) {
        var y = n.toGlobalCoord(u[d].coord), _ = void 0, b = void 0, x = void 0, S = void 0;
        n.isHorizontal() ? (_ = g, b = l.y, x = y - _, S = l.height, g = _ + x) : (_ = l.x, b = g, x = l.width, S = y - b, g = b + S);
        var w = u[d - 1].tickValue;
        w != null && v.set(w, c), t.add(new bt({
          anid: w != null ? "area_" + w : null,
          shape: {
            x: _,
            y: b,
            width: x,
            height: S
          },
          style: ht({
            fill: s[c]
          }, m),
          autoBatch: !0,
          silent: !0
        })), c = (c + 1) % h;
      }
      tc(r).splitAreaColors = v;
    }
  }
}
function bP(r) {
  tc(r).splitAreaColors = null;
}
var SP = ["axisLine", "axisTickLabel", "axisName"], xP = ["splitArea", "splitLine", "minorSplitLine"], mb = (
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
      if (this._axisGroup = new St(), this.group.add(this._axisGroup), !!e.get("show")) {
        var s = e.getCoordSysModel(), l = jf(s, e), u = new Gr(e, N({
          handleAutoShown: function(f) {
            for (var v = s.coordinateSystem.getCartesians(), c = 0; c < v.length; c++)
              if (Yf(v[c].getOtherAxis(e.axis).scale))
                return !0;
            return !1;
          }
        }, l));
        A(SP, u.add, u), this._axisGroup.add(u.getGroup()), A(xP, function(f) {
          e.get([f, "show"]) && wP[f](this, this._axisGroup, e, s);
        }, this);
        var h = a && a.type === "changeAxisOrder" && a.isInitSort;
        h || o_(o, this._axisGroup, e), r.prototype.render.call(this, e, i, n, a);
      }
    }, t.prototype.remove = function() {
      bP(this);
    }, t.type = "cartesianAxis", t;
  }(gb)
), wP = {
  splitLine: function(r, t, e, i) {
    var n = e.axis;
    if (!n.scale.isBlank()) {
      var a = e.getModel("splitLine"), o = a.getModel("lineStyle"), s = o.get("color"), l = a.get("showMinLine") !== !1, u = a.get("showMaxLine") !== !1;
      s = B(s) ? s : [s];
      for (var h = i.coordinateSystem.getRect(), f = n.isHorizontal(), v = 0, c = n.getTicksCoords({
        tickModel: a
      }), d = [], p = [], g = o.getLineStyle(), m = 0; m < c.length; m++) {
        var y = n.toGlobalCoord(c[m].coord);
        if (!(m === 0 && !l || m === c.length - 1 && !u)) {
          var _ = c[m].tickValue;
          f ? (d[0] = y, d[1] = h.y, p[0] = y, p[1] = h.y + h.height) : (d[0] = h.x, d[1] = y, p[0] = h.x + h.width, p[1] = y);
          var b = v++ % s.length, x = new yr({
            anid: _ != null ? "line_" + _ : null,
            autoBatch: !0,
            shape: {
              x1: d[0],
              y1: d[1],
              x2: p[0],
              y2: p[1]
            },
            style: ht({
              stroke: s[b]
            }, g),
            silent: !0
          });
          ro(x.shape, g.lineWidth), t.add(x);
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
          var g = new yr({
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
          ro(g.shape, v.lineWidth), t.add(g);
        }
  },
  splitArea: function(r, t, e, i) {
    _P(r, t, e, i);
  }
}, yb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "xAxis", t;
  }(mb)
), MP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = yb.type, e;
    }
    return t.type = "yAxis", t;
  }(mb)
), TP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = "grid", e;
    }
    return t.prototype.render = function(e, i) {
      this.group.removeAll(), e.get("show") && this.group.add(new bt({
        shape: e.coordinateSystem.getRect(),
        style: ht({
          fill: e.get("backgroundColor")
        }, e.getItemStyle()),
        silent: !0,
        z2: -1
      }));
    }, t.type = "grid", t;
  }(ve)
), Sm = {
  // gridIndex: 0,
  // gridId: '',
  offset: 0
};
function CP(r) {
  r.registerComponentView(TP), r.registerComponentModel(qI), r.registerCoordinateSystem("cartesian2d", aP), hm(r, "x", Kf, Sm), hm(r, "y", Kf, Sm), r.registerComponentView(yb), r.registerComponentView(MP), r.registerPreprocessor(function(t) {
    t.xAxis && t.yAxis && !t.grid && (t.grid = {});
  });
}
var xm = "\0_ec_interaction_mutex";
function wm(r, t) {
  return !!AP(r)[t];
}
function AP(r) {
  return r[xm] || (r[xm] = {});
}
Hi({
  type: "takeGlobalCursor",
  event: "globalCursorTaken",
  update: "update"
}, Ut);
var DP = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e) {
      var i = r.call(this) || this;
      i._zr = e;
      var n = U(i._mousedownHandler, i), a = U(i._mousemoveHandler, i), o = U(i._mouseupHandler, i), s = U(i._mousewheelHandler, i), l = U(i._pinchHandler, i);
      return i.enable = function(u, h) {
        this.disable(), this._opt = ht(q(h) || {}, {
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
      if (!vd(e)) {
        for (var i = e.target; i; ) {
          if (i.draggable)
            return;
          i = i.__hostTarget || i.parent;
        }
        var n = e.offsetX, a = e.offsetY;
        this.pointerChecker && this.pointerChecker(e, n, a) && (this._x = n, this._y = a, this._dragging = !0);
      }
    }, t.prototype._mousemoveHandler = function(e) {
      if (!(!this._dragging || !Rs("moveOnMouseMove", e, this._opt) || e.gestureEvent === "pinch" || wm(this._zr, "globalPan"))) {
        var i = e.offsetX, n = e.offsetY, a = this._x, o = this._y, s = i - a, l = n - o;
        this._x = i, this._y = n, this._opt.preventDefaultMouseMove && gr(e.event), _b(this, "pan", "moveOnMouseMove", e, {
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
      vd(e) || (this._dragging = !1);
    }, t.prototype._mousewheelHandler = function(e) {
      var i = Rs("zoomOnMouseWheel", e, this._opt), n = Rs("moveOnMouseWheel", e, this._opt), a = e.wheelDelta, o = Math.abs(a), s = e.offsetX, l = e.offsetY;
      if (!(a === 0 || !i && !n)) {
        if (i) {
          var u = o > 3 ? 1.4 : o > 1 ? 1.2 : 1.1, h = a > 0 ? u : 1 / u;
          Th(this, "zoom", "zoomOnMouseWheel", e, {
            scale: h,
            originX: s,
            originY: l,
            isAvailableBehavior: null
          });
        }
        if (n) {
          var f = Math.abs(a), v = (a > 0 ? 1 : -1) * (f > 3 ? 0.4 : f > 1 ? 0.15 : 0.05);
          Th(this, "scrollMove", "moveOnMouseWheel", e, {
            scrollDelta: v,
            originX: s,
            originY: l,
            isAvailableBehavior: null
          });
        }
      }
    }, t.prototype._pinchHandler = function(e) {
      if (!wm(this._zr, "globalPan")) {
        var i = e.pinchScale > 1 ? 1.1 : 1 / 1.1;
        Th(this, "zoom", null, e, {
          scale: i,
          originX: e.pinchX,
          originY: e.pinchY,
          isAvailableBehavior: null
        });
      }
    }, t;
  }(Ge)
);
function Th(r, t, e, i, n) {
  r.pointerChecker && r.pointerChecker(i, n.originX, n.originY) && (gr(i.event), _b(r, t, e, i, n));
}
function _b(r, t, e, i, n) {
  n.isAvailableBehavior = U(Rs, null, e, i), r.trigger(t, n);
}
function Rs(r, t, e) {
  var i = e[r];
  return !r || i && (!G(i) || t.event[i + "Key"]);
}
var ho = A, LP = Y, hl = -1, Yt = (
  /** @class */
  function() {
    function r(t) {
      var e = t.mappingMethod, i = t.type, n = this.option = q(t);
      this.type = i, this.mappingMethod = e, this._normalizeData = RP[e];
      var a = r.visualHandlers[i];
      this.applyVisual = a.applyVisual, this.getColorMapper = a.getColorMapper, this._normalizedToVisual = a._normalizedToVisual[e], e === "piecewise" ? (Ch(n), IP(n)) : e === "category" ? n.categories ? PP(n) : Ch(n, !0) : (er(e !== "linear" || n.dataExtent), Ch(n));
    }
    return r.prototype.mapValueToVisual = function(t) {
      var e = this._normalizeData(t);
      return this._normalizedToVisual(e, t);
    }, r.prototype.getNormalizer = function() {
      return U(this._normalizeData, this);
    }, r.listVisualTypes = function() {
      return mt(r.visualHandlers);
    }, r.isValidType = function(t) {
      return r.visualHandlers.hasOwnProperty(t);
    }, r.eachVisual = function(t, e, i) {
      Y(t) ? A(t, e, i) : e.call(i, t);
    }, r.mapVisual = function(t, e, i) {
      var n, a = B(t) ? [] : Y(t) ? {} : (n = !0, null);
      return r.eachVisual(t, function(o, s) {
        var l = e.call(i, o, s);
        n ? a = l : a[s] = l;
      }), a;
    }, r.retrieveVisuals = function(t) {
      var e = {}, i;
      return t && ho(r.visualHandlers, function(n, a) {
        t.hasOwnProperty(a) && (e[a] = t[a], i = !0);
      }), i ? e : null;
    }, r.prepareVisualTypes = function(t) {
      if (B(t))
        t = t.slice();
      else if (LP(t)) {
        var e = [];
        ho(t, function(i, n) {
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
          if (l === t || G(l) && l === t + "")
            return o;
          i && v(l, o);
        }
      }
      for (var o = 0, s = e.length; o < s; o++) {
        var u = e[o], h = u.interval, f = u.close;
        if (h) {
          if (h[0] === -1 / 0) {
            if (cs(f[1], t, h[1]))
              return o;
          } else if (h[1] === 1 / 0) {
            if (cs(f[0], h[0], t))
              return o;
          } else if (cs(f[0], h[0], t) && cs(f[1], t, h[1]))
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
        applyVisual: pa("color"),
        getColorMapper: function() {
          var t = this.option;
          return U(t.mappingMethod === "category" ? function(e, i) {
            return !i && (e = this._normalizeData(e)), La.call(this, e);
          } : function(e, i, n) {
            var a = !!n;
            return !i && (e = this._normalizeData(e)), n = mu(e, t.parsedVisual, n), a ? n : vr(n, "rgba");
          }, this);
        },
        _normalizedToVisual: {
          linear: function(t) {
            return vr(mu(t, this.option.parsedVisual), "rgba");
          },
          category: La,
          piecewise: function(t, e) {
            var i = rc.call(this, e);
            return i == null && (i = vr(mu(t, this.option.parsedVisual), "rgba")), i;
          },
          fixed: mi
        }
      },
      colorHue: fs(function(t, e) {
        return yu(t, e);
      }),
      colorSaturation: fs(function(t, e) {
        return yu(t, null, e);
      }),
      colorLightness: fs(function(t, e) {
        return yu(t, null, null, e);
      }),
      colorAlpha: fs(function(t, e) {
        return yw(t, e);
      }),
      decal: {
        applyVisual: pa("decal"),
        _normalizedToVisual: {
          linear: null,
          category: La,
          piecewise: null,
          fixed: null
        }
      },
      opacity: {
        applyVisual: pa("opacity"),
        _normalizedToVisual: ec([0, 1])
      },
      liftZ: {
        applyVisual: pa("liftZ"),
        _normalizedToVisual: {
          linear: mi,
          category: mi,
          piecewise: mi,
          fixed: mi
        }
      },
      symbol: {
        applyVisual: function(t, e, i) {
          var n = this.mapValueToVisual(t);
          i("symbol", n);
        },
        _normalizedToVisual: {
          linear: Mm,
          category: La,
          piecewise: function(t, e) {
            var i = rc.call(this, e);
            return i == null && (i = Mm.call(this, t)), i;
          },
          fixed: mi
        }
      },
      symbolSize: {
        applyVisual: pa("symbolSize"),
        _normalizedToVisual: ec([0, 1])
      }
    }, r;
  }()
);
function IP(r) {
  var t = r.pieceList;
  r.hasSpecialVisual = !1, A(t, function(e, i) {
    e.originIndex = i, e.visual != null && (r.hasSpecialVisual = !0);
  });
}
function PP(r) {
  var t = r.categories, e = r.categoryMap = {}, i = r.visual;
  if (ho(t, function(o, s) {
    e[o] = s;
  }), !B(i)) {
    var n = [];
    Y(i) ? ho(i, function(o, s) {
      var l = e[s];
      n[l ?? hl] = o;
    }) : n[hl] = i, i = bb(r, n);
  }
  for (var a = t.length - 1; a >= 0; a--)
    i[a] == null && (delete e[t[a]], t.pop());
}
function Ch(r, t) {
  var e = r.visual, i = [];
  Y(e) ? ho(e, function(a) {
    i.push(a);
  }) : e != null && i.push(e);
  var n = {
    color: 1,
    symbol: 1
  };
  !t && i.length === 1 && !n.hasOwnProperty(r.type) && (i[1] = i[0]), bb(r, i);
}
function fs(r) {
  return {
    applyVisual: function(t, e, i) {
      var n = this.mapValueToVisual(t);
      i("color", r(e("color"), n));
    },
    _normalizedToVisual: ec([0, 1])
  };
}
function Mm(r) {
  var t = this.option.visual;
  return t[Math.round(xt(r, [0, 1], [0, t.length - 1], !0))] || {};
}
function pa(r) {
  return function(t, e, i) {
    i(r, this.mapValueToVisual(t));
  };
}
function La(r) {
  var t = this.option.visual;
  return t[this.option.loop && r !== hl ? r % t.length : r];
}
function mi() {
  return this.option.visual[0];
}
function ec(r) {
  return {
    linear: function(t) {
      return xt(t, r, this.option.visual, !0);
    },
    category: La,
    piecewise: function(t, e) {
      var i = rc.call(this, e);
      return i == null && (i = xt(t, r, this.option.visual, !0)), i;
    },
    fixed: mi
  };
}
function rc(r) {
  var t = this.option, e = t.pieceList;
  if (t.hasSpecialVisual) {
    var i = Yt.findPieceIndex(r, e), n = e[i];
    if (n && n.visual)
      return n.visual[this.type];
  }
}
function bb(r, t) {
  return r.visual = t, r.type === "color" && (r.parsedVisual = W(t, function(e) {
    var i = Ae(e);
    return i || [0, 0, 0, 1];
  })), t;
}
var RP = {
  linear: function(r) {
    return xt(r, this.option.dataExtent, [0, 1], !0);
  },
  piecewise: function(r) {
    var t = this.option.pieceList, e = Yt.findPieceIndex(r, t, !0);
    if (e != null)
      return xt(e, [0, t.length - 1], [0, 1], !0);
  },
  category: function(r) {
    var t = this.option.categories ? this.option.categoryMap[r] : r;
    return t ?? hl;
  },
  fixed: Ut
};
function cs(r, t, e) {
  return r ? t <= e : t < e;
}
var Tm = yr.prototype, Ah = Pl.prototype, Sb = (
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
})(Sb);
function Dh(r) {
  return isNaN(+r.cpx1) || isNaN(+r.cpy1);
}
var kP = (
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
      return new Sb();
    }, t.prototype.buildPath = function(e, i) {
      Dh(i) ? Tm.buildPath.call(this, e, i) : Ah.buildPath.call(this, e, i);
    }, t.prototype.pointAt = function(e) {
      return Dh(this.shape) ? Tm.pointAt.call(this, e) : Ah.pointAt.call(this, e);
    }, t.prototype.tangentAt = function(e) {
      var i = this.shape, n = Dh(i) ? [i.x2 - i.x1, i.y2 - i.y1] : Ah.tangentAt.call(this, e);
      return Dc(n, n);
    }, t;
  }(vt)
), Lh = ["fromSymbol", "toSymbol"];
function Cm(r) {
  return "_" + r + "Type";
}
function Am(r, t, e) {
  var i = t.getItemVisual(e, r);
  if (!i || i === "none")
    return i;
  var n = t.getItemVisual(e, r + "Size"), a = t.getItemVisual(e, r + "Rotate"), o = t.getItemVisual(e, r + "Offset"), s = t.getItemVisual(e, r + "KeepAspect"), l = vv(n), u = Ul(o || 0, l);
  return i + l + u + (a || "") + (s || "");
}
function Dm(r, t, e) {
  var i = t.getItemVisual(e, r);
  if (!(!i || i === "none")) {
    var n = t.getItemVisual(e, r + "Size"), a = t.getItemVisual(e, r + "Rotate"), o = t.getItemVisual(e, r + "Offset"), s = t.getItemVisual(e, r + "KeepAspect"), l = vv(n), u = Ul(o || 0, l), h = De(i, -l[0] / 2 + u[0], -l[1] / 2 + u[1], l[0], l[1], null, s);
    return h.__specifiedRotation = a == null || isNaN(a) ? void 0 : +a * Math.PI / 180 || 0, h.name = r, h;
  }
}
function EP(r) {
  var t = new kP({
    name: "line",
    subPixelOptimize: !0
  });
  return ic(t.shape, r), t;
}
function ic(r, t) {
  r.x1 = t[0][0], r.y1 = t[0][1], r.x2 = t[1][0], r.y2 = t[1][1], r.percent = 1;
  var e = t[2];
  e ? (r.cpx1 = e[0], r.cpy1 = e[1]) : (r.cpx1 = NaN, r.cpy1 = NaN);
}
var OP = (
  /** @class */
  function(r) {
    O(t, r);
    function t(e, i, n) {
      var a = r.call(this) || this;
      return a._createLine(e, i, n), a;
    }
    return t.prototype._createLine = function(e, i, n) {
      var a = e.hostModel, o = e.getItemLayout(i), s = EP(o);
      s.shape.percent = 0, ce(s, {
        shape: {
          percent: 1
        }
      }, a, i), this.add(s), A(Lh, function(l) {
        var u = Dm(l, e, i);
        this.add(u), this[Cm(l)] = Am(l, e, i);
      }, this), this._updateCommonStl(e, i, n);
    }, t.prototype.updateData = function(e, i, n) {
      var a = e.hostModel, o = this.childOfName("line"), s = e.getItemLayout(i), l = {
        shape: {}
      };
      ic(l.shape, s), zt(o, l, a, i), A(Lh, function(u) {
        var h = Am(u, e, i), f = Cm(u);
        if (this[f] !== h) {
          this.remove(this.childOfName(u));
          var v = Dm(u, e, i);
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
        s = p.getModel("lineStyle").getLineStyle(), l = d.getModel(["blur", "lineStyle"]).getLineStyle(), u = d.getModel(["select", "lineStyle"]).getLineStyle(), f = p.get("disabled"), v = p.get("focus"), c = p.get("blurScope"), h = zn(d);
      }
      var g = e.getItemVisual(i, "style"), m = g.stroke;
      o.useStyle(g), o.style.fill = null, o.style.strokeNoScale = !0, o.ensureState("emphasis").style = s, o.ensureState("blur").style = l, o.ensureState("select").style = u, A(Lh, function(S) {
        var w = this.childOfName(S);
        if (w) {
          w.setColor(m), w.style.opacity = g.opacity;
          for (var T = 0; T < ae.length; T++) {
            var C = ae[T], D = o.getState(C);
            if (D) {
              var M = D.style || {}, I = w.ensureState(C), P = I.style || (I.style = {});
              M.stroke != null && (P[w.__isEmptyBrush ? "stroke" : "fill"] = M.stroke), M.opacity != null && (P.opacity = M.opacity);
            }
          }
          w.markRedraw();
        }
      }, this);
      var y = a.getRawValue(i);
      bo(this, h, {
        labelDataIndex: i,
        labelFetcher: {
          getFormattedLabel: function(S, w) {
            return a.getFormattedLabel(S, w, e.dataType);
          }
        },
        inheritColor: m || "#000",
        defaultOpacity: g.opacity,
        defaultText: (y == null ? e.getName(i) : isFinite(y) ? Dt(y) : y) + ""
      });
      var _ = this.getTextContent();
      if (_) {
        var b = h.normal;
        _.__align = _.style.align, _.__verticalAlign = _.style.verticalAlign, _.__position = b.get("position") || "middle";
        var x = b.get("distance");
        B(x) || (x = [x, x]), _.__labelDistance = x;
      }
      this.setTextConfig({
        position: null,
        local: !0,
        inside: !1
        // Can't be inside for stroke element.
      }), eo(this, v, c, f);
    }, t.prototype.highlight = function() {
      Ja(this);
    }, t.prototype.downplay = function() {
      to(this);
    }, t.prototype.updateLayout = function(e, i) {
      this.setLinePoints(e.getItemLayout(i));
    }, t.prototype.setLinePoints = function(e) {
      var i = this.childOfName("line");
      ic(i.shape, e), i.dirty();
    }, t.prototype.beforeUpdate = function() {
      var e = this, i = e.childOfName("fromSymbol"), n = e.childOfName("toSymbol"), a = e.getTextContent();
      if (!i && !n && (!a || a.ignore))
        return;
      for (var o = 1, s = this.parent; s; )
        s.scaleX && (o /= s.scaleX), s = s.parent;
      var l = e.childOfName("line");
      if (!this.__dirty && !l.__dirty)
        return;
      var u = l.shape.percent, h = l.pointAt(0), f = l.pointAt(u), v = e0([], f, h);
      Dc(v, v);
      function c(D, M) {
        var I = D.__specifiedRotation;
        if (I == null) {
          var P = l.tangentAt(M);
          D.attr("rotation", (M === 1 ? -1 : 1) * Math.PI / 2 - Math.atan2(P[1], P[0]));
        } else
          D.attr("rotation", I);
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
        var C = void 0;
        switch (a.__position) {
          case "insideStartTop":
          case "insideMiddleTop":
          case "insideEndTop":
          case "middle":
            C = -y, p = "bottom";
            break;
          case "insideStartBottom":
          case "insideMiddleBottom":
          case "insideEndBottom":
            C = y, p = "top";
            break;
          default:
            C = 0, p = "middle";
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
            a.x = m * w + h[0], a.y = h[1] + C, d = b[0] < 0 ? "right" : "left", a.originX = -m * w, a.originY = -C;
            break;
          case "insideMiddleTop":
          case "insideMiddle":
          case "insideMiddleBottom":
          case "middle":
            a.x = S[0], a.y = S[1] + C, d = "center", a.originY = -C;
            break;
          case "insideEndTop":
          case "insideEnd":
          case "insideEndBottom":
            a.x = -m * w + f[0], a.y = f[1] + C, d = b[0] >= 0 ? "right" : "left", a.originX = m * w, a.originY = -C;
            break;
        }
        a.scaleX = a.scaleY = o, a.setStyle({
          // Use the user specified text align and baseline first
          verticalAlign: a.__verticalAlign || p,
          align: a.__align || d
        });
      }
    }, t;
  }(St)
), NP = (
  /** @class */
  function() {
    function r(t) {
      this.group = new St(), this._LineCtor = t || OP;
    }
    return r.prototype.updateData = function(t) {
      var e = this;
      this._progressiveEls = null;
      var i = this, n = i.group, a = i._lineData;
      i._lineData = t, a || n.removeAll();
      var o = Lm(t);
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
      this._seriesScope = Lm(t), this._lineData = null, this.group.removeAll();
    }, r.prototype.incrementalUpdate = function(t, e) {
      this._progressiveEls = [];
      function i(s) {
        !s.isGroup && !BP(s) && (s.incremental = !0, s.ensureState("emphasis").hoverLayer = !0);
      }
      for (var n = t.start; n < t.end; n++) {
        var a = e.getItemLayout(n);
        if (Ih(a)) {
          var o = new this._LineCtor(e, n, this._seriesScope);
          o.traverse(i), this.group.add(o), e.setItemGraphicEl(n, o), this._progressiveEls.push(o);
        }
      }
    }, r.prototype.remove = function() {
      this.group.removeAll();
    }, r.prototype.eachRendered = function(t) {
      _o(this._progressiveEls || this.group, t);
    }, r.prototype._doAdd = function(t, e, i) {
      var n = t.getItemLayout(e);
      if (Ih(n)) {
        var a = new this._LineCtor(t, e, i);
        t.setItemGraphicEl(e, a), this.group.add(a);
      }
    }, r.prototype._doUpdate = function(t, e, i, n, a) {
      var o = t.getItemGraphicEl(i);
      if (!Ih(e.getItemLayout(n))) {
        this.group.remove(o);
        return;
      }
      o ? o.updateData(e, n, a) : o = new this._LineCtor(e, n, a), e.setItemGraphicEl(n, o), this.group.add(o);
    }, r;
  }()
);
function BP(r) {
  return r.animators && r.animators.length > 0;
}
function Lm(r) {
  var t = r.hostModel, e = t.getModel("emphasis");
  return {
    lineStyle: t.getModel("lineStyle").getLineStyle(),
    emphasisLineStyle: e.getModel(["lineStyle"]).getLineStyle(),
    blurLineStyle: t.getModel(["blur", "lineStyle"]).getLineStyle(),
    selectLineStyle: t.getModel(["select", "lineStyle"]).getLineStyle(),
    emphasisDisabled: e.get("disabled"),
    blurScope: e.get("blurScope"),
    focus: e.get("focus"),
    labelStatesModels: zn(t)
  };
}
function Im(r) {
  return isNaN(r[0]) || isNaN(r[1]);
}
function Ih(r) {
  return r && !Im(r[0]) && !Im(r[1]);
}
function wo(r, t, e, i, n, a) {
  r = r || 0;
  var o = e[1] - e[0];
  if (n != null && (n = an(n, [0, o])), a != null && (a = Math.max(a, n ?? 0)), i === "all") {
    var s = Math.abs(t[1] - t[0]);
    s = an(s, [0, o]), n = a = an(s, [n, a]), i = 0;
  }
  t[0] = an(t[0], e), t[1] = an(t[1], e);
  var l = Ph(t, i);
  t[i] += r;
  var u = n || 0, h = e.slice();
  l.sign < 0 ? h[0] += u : h[1] -= u, t[i] = an(t[i], h);
  var f;
  return f = Ph(t, i), n != null && (f.sign !== l.sign || f.span < n) && (t[1 - i] = t[i] + l.sign * n), f = Ph(t, i), a != null && f.span > a && (t[1 - i] = t[i] + f.sign * a), t;
}
function Ph(r, t) {
  var e = r[t] - r[1 - t];
  return {
    span: Math.abs(e),
    sign: e > 0 ? -1 : e < 0 ? 1 : t ? -1 : 1
  };
}
function an(r, t) {
  return Math.min(t[1] != null ? t[1] : 1 / 0, Math.max(t[0] != null ? t[0] : -1 / 0, r));
}
var yi = _t(), Pm = q, Rh = U, zP = (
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
          s = this._group = new St(), this.createPointerEl(s, u, t, e), this.createLabelEl(s, u, t, e), i.getZr().add(s);
        else {
          var v = pt(Rm, e, f);
          this.updatePointerEl(s, u, v), this.updateLabelEl(s, u, v, e);
        }
        Em(s, e, !0), this._renderHandle(a);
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
          var l = Dv(t).seriesDataCount, u = n.getExtent();
          return Math.abs(u[0] - u[1]) / l > s;
        }
        return !1;
      }
      return i === !0;
    }, r.prototype.makeElOption = function(t, e, i, n, a) {
    }, r.prototype.createPointerEl = function(t, e, i, n) {
      var a = e.pointer;
      if (a) {
        var o = yi(t).pointerEl = new bC[a.type](Pm(e.pointer));
        t.add(o);
      }
    }, r.prototype.createLabelEl = function(t, e, i, n) {
      if (e.label) {
        var a = yi(t).labelEl = new It(Pm(e.label));
        t.add(a), km(a, n);
      }
    }, r.prototype.updatePointerEl = function(t, e, i) {
      var n = yi(t).pointerEl;
      n && e.pointer && (n.setStyle(e.pointer.style), i(n, {
        shape: e.pointer.shape
      }));
    }, r.prototype.updateLabelEl = function(t, e, i, n) {
      var a = yi(t).labelEl;
      a && (a.setStyle(e.label.style), i(a, {
        // Consider text length change in vertical axis, animation should
        // be used on shape, otherwise the effect will be weird.
        // TODOTODO
        // shape: elOption.label.shape,
        x: e.label.x,
        y: e.label.y
      }), km(a, n));
    }, r.prototype._renderHandle = function(t) {
      if (!(this._dragging || !this.updateHandleTransform)) {
        var e = this._axisPointerModel, i = this._api.getZr(), n = this._handle, a = e.getModel("handle"), o = e.get("status");
        if (!a.get("show") || !o || o === "hide") {
          n && i.remove(n), this._handle = null;
          return;
        }
        var s;
        this._handle || (s = !0, n = this._handle = Qc(a.get("icon"), {
          cursor: "move",
          draggable: !0,
          onmousemove: function(u) {
            gr(u.event);
          },
          onmousedown: Rh(this._onHandleDragMove, this, 0, 0),
          drift: Rh(this._onHandleDragMove, this),
          ondragend: Rh(this._onHandleDragEnd, this)
        }), i.add(n)), Em(n, e, !1), n.setStyle(a.getItemStyle(null, ["color", "borderColor", "borderWidth", "opacity", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"]));
        var l = a.get("size");
        B(l) || (l = [l, l]), n.scaleX = l[0] / 2, n.scaleY = l[1] / 2, Gl(this, "_doDispatchAxisPointer", a.get("throttle") || 0, "fixRate"), this._moveHandleToValue(t, s);
      }
    }, r.prototype._moveHandleToValue = function(t, e) {
      Rm(this._axisPointerModel, !e && this._moveAnimation, this._handle, kh(this.getHandleTransform(t, this._axisModel, this._axisPointerModel)));
    }, r.prototype._onHandleDragMove = function(t, e) {
      var i = this._handle;
      if (i) {
        this._dragging = !0;
        var n = this.updateHandleTransform(kh(i), [t, e], this._axisModel, this._axisPointerModel);
        this._payloadInfo = n, i.stopAnimation(), i.attr(kh(n)), yi(i).lastProp = null, this._doDispatchAxisPointer();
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
      e && i && (this._lastGraphicKey = null, i && e.remove(i), n && e.remove(n), this._group = null, this._handle = null, this._payloadInfo = null), il(this, "_doDispatchAxisPointer");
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
function Rm(r, t, e, i) {
  xb(yi(e).lastProp, i) || (yi(e).lastProp = i, t ? zt(e, i, r) : (e.stopAnimation(), e.attr(i)));
}
function xb(r, t) {
  if (Y(r) && Y(t)) {
    var e = !0;
    return A(t, function(i, n) {
      e = e && xb(r[n], i);
    }), !!e;
  } else
    return r === t;
}
function km(r, t) {
  r[t.get(["label", "show"]) ? "show" : "hide"]();
}
function kh(r) {
  return {
    x: r.x || 0,
    y: r.y || 0,
    rotation: r.rotation || 0
  };
}
function Em(r, t, e) {
  var i = t.get("z"), n = t.get("zlevel");
  r && r.traverse(function(a) {
    a.type !== "group" && (i != null && (a.z = i), n != null && (a.zlevel = n), a.silent = e);
  });
}
function FP(r) {
  var t = r.get("type"), e = r.getModel(t + "Style"), i;
  return t === "line" ? (i = e.getLineStyle(), i.fill = null) : t === "shadow" && (i = e.getAreaStyle(), i.stroke = null), i;
}
function VP(r, t, e, i, n) {
  var a = e.get("value"), o = wb(a, t.axis, t.ecModel, e.get("seriesDataIndices"), {
    precision: e.get(["label", "precision"]),
    formatter: e.get(["label", "formatter"])
  }), s = e.getModel("label"), l = So(s.get("padding") || 0), u = s.getFont(), h = kc(o, u), f = n.position, v = h.width + l[1] + l[3], c = h.height + l[0] + l[2], d = n.align;
  d === "right" && (f[0] -= v), d === "center" && (f[0] -= v / 2);
  var p = n.verticalAlign;
  p === "bottom" && (f[1] -= c), p === "middle" && (f[1] -= c / 2), $P(f, v, c, i);
  var g = s.get("backgroundColor");
  (!g || g === "auto") && (g = t.get(["axisLine", "lineStyle", "color"])), r.label = {
    // shape: {x: 0, y: 0, width: width, height: height, r: labelModel.get('borderRadius')},
    x: f[0],
    y: f[1],
    style: Ve(s, {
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
function $P(r, t, e, i) {
  var n = i.getWidth(), a = i.getHeight();
  r[0] = Math.min(r[0] + t, n) - t, r[1] = Math.min(r[1] + e, a) - e, r[0] = Math.max(r[0], 0), r[1] = Math.max(r[1], 0);
}
function wb(r, t, e, i, n) {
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
      value: wv(t, {
        value: r
      }),
      axisDimension: t.dim,
      axisIndex: t.index,
      seriesData: []
    };
    A(i, function(l) {
      var u = e.getSeriesByIndex(l.seriesIndex), h = l.dataIndexInside, f = u && u.getDataParams(h);
      f && s.seriesData.push(f);
    }), G(o) ? a = o.replace("{value}", a) : X(o) && (a = o(s));
  }
  return a;
}
function Mb(r, t, e) {
  var i = bn();
  return Pc(i, i, e.rotation), lf(i, i, e.position), $r([r.dataToCoord(t), (e.labelOffset || 0) + (e.labelDirection || 1) * (e.labelMargin || 0)], i);
}
function HP(r, t, e, i, n, a) {
  var o = Gr.innerTextLayout(e.rotation, 0, e.labelDirection);
  e.labelMargin = n.get(["label", "margin"]), VP(t, i, n, a, {
    position: Mb(i.axis, r, e),
    align: o.textAlign,
    verticalAlign: o.textVerticalAlign
  });
}
function GP(r, t, e) {
  return e = e || 0, {
    x1: r[e],
    y1: r[1 - e],
    x2: t[e],
    y2: t[1 - e]
  };
}
function WP(r, t, e) {
  return e = e || 0, {
    x: r[e],
    y: r[1 - e],
    width: t[e],
    height: t[1 - e]
  };
}
var UP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      return r !== null && r.apply(this, arguments) || this;
    }
    return t.prototype.makeElOption = function(e, i, n, a, o) {
      var s = n.axis, l = s.grid, u = a.get("type"), h = Om(l, s).getOtherAxis(s).getGlobalExtent(), f = s.toGlobalCoord(s.dataToCoord(i, !0));
      if (u && u !== "none") {
        var v = FP(a), c = YP[u](s, f, h);
        c.style = v, e.graphicKey = c.type, e.pointer = c;
      }
      var d = jf(l.model, n);
      HP(
        // @ts-ignore
        i,
        e,
        d,
        n,
        a,
        o
      );
    }, t.prototype.getHandleTransform = function(e, i, n) {
      var a = jf(i.axis.grid.model, i, {
        labelInside: !1
      });
      a.labelMargin = n.get(["handle", "margin"]);
      var o = Mb(i.axis, e, a);
      return {
        x: o[0],
        y: o[1],
        rotation: a.rotation + (a.labelDirection < 0 ? Math.PI : 0)
      };
    }, t.prototype.updateHandleTransform = function(e, i, n, a) {
      var o = n.axis, s = o.grid, l = o.getGlobalExtent(!0), u = Om(s, o).getOtherAxis(o).getGlobalExtent(), h = o.dim === "x" ? 0 : 1, f = [e.x, e.y];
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
  }(zP)
);
function Om(r, t) {
  var e = {};
  return e[t.dim + "AxisIndex"] = t.index, r.getCartesian(e);
}
var YP = {
  line: function(r, t, e) {
    var i = GP([t, e[0]], [t, e[1]], Nm(r));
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
      shape: WP([t - i / 2, e[0]], [i, n], Nm(r))
    };
  }
};
function Nm(r) {
  return r.dim === "x" ? 0 : 1;
}
var XP = (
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
  }(ct)
), cr = _t(), ZP = A;
function Tb(r, t, e) {
  if (!K.node) {
    var i = t.getZr();
    cr(i).records || (cr(i).records = {}), qP(i, t);
    var n = cr(i).records[r] || (cr(i).records[r] = {});
    n.handler = e;
  }
}
function qP(r, t) {
  if (cr(r).initialized)
    return;
  cr(r).initialized = !0, e("click", pt(Bm, "click")), e("mousemove", pt(Bm, "mousemove")), e("globalout", QP);
  function e(i, n) {
    r.on(i, function(a) {
      var o = jP(t);
      ZP(cr(r).records, function(s) {
        s && n(s, a, o.dispatchAction);
      }), KP(o.pendings, t);
    });
  }
}
function KP(r, t) {
  var e = r.showTip.length, i = r.hideTip.length, n;
  e ? n = r.showTip[e - 1] : i && (n = r.hideTip[i - 1]), n && (n.dispatchAction = null, t.dispatchAction(n));
}
function QP(r, t, e) {
  r.handler("leave", null, e);
}
function Bm(r, t, e, i) {
  t.handler(r, e, i);
}
function jP(r) {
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
function nc(r, t) {
  if (!K.node) {
    var e = t.getZr(), i = (cr(e).records || {})[r];
    i && (cr(e).records[r] = null);
  }
}
var JP = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.render = function(e, i, n) {
      var a = i.getComponent("tooltip"), o = e.get("triggerOn") || a && a.get("triggerOn") || "mousemove|click";
      Tb("axisPointer", n, function(s, l, u) {
        o !== "none" && (s === "leave" || o.indexOf(s) >= 0) && u({
          type: "updateAxisPointer",
          currTrigger: s,
          x: l && l.offsetX,
          y: l && l.offsetY
        });
      });
    }, t.prototype.remove = function(e, i) {
      nc("axisPointer", i);
    }, t.prototype.dispose = function(e, i) {
      nc("axisPointer", i);
    }, t.type = "axisPointer", t;
  }(ve)
);
function Cb(r, t) {
  var e = [], i = r.seriesIndex, n;
  if (i == null || !(n = t.getSeriesByIndex(i)))
    return {
      point: []
    };
  var a = n.getData(), o = Ni(a, r);
  if (o == null || o < 0 || B(o))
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
      e = l.dataToPoint(a.getValues(W(l.dimensions, function(m) {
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
var zm = _t();
function tR(r, t, e) {
  var i = r.currTrigger, n = [r.x, r.y], a = r, o = r.dispatchAction || U(e.dispatchAction, e), s = t.getComponent("axisPointer").coordSysAxesInfo;
  if (s) {
    ks(n) && (n = Cb({
      seriesIndex: a.seriesIndex,
      // Do not use dataIndexInside from other ec instance.
      // FIXME: auto detect it?
      dataIndex: a.dataIndex
    }, t).point);
    var l = ks(n), u = a.axesInfo, h = s.axesInfo, f = i === "leave" || ks(n), v = {}, c = {}, d = {
      list: [],
      map: {}
    }, p = {
      showPointer: pt(rR, c),
      showTooltip: pt(iR, d)
    };
    A(s.coordSysMap, function(m, y) {
      var _ = l || m.containPoint(n);
      A(s.coordSysAxesInfo[y], function(b, x) {
        var S = b.axis, w = sR(u, b);
        if (!f && _ && (!u || w)) {
          var T = w && w.value;
          T == null && !l && (T = S.pointToData(n)), T != null && Fm(b, T, p, !1, v);
        }
      });
    });
    var g = {};
    return A(h, function(m, y) {
      var _ = m.linkGroup;
      _ && !c[y] && A(_.axesInfo, function(b, x) {
        var S = c[x];
        if (b !== m && S) {
          var w = S.value;
          _.mapper && (w = m.axis.scale.parse(_.mapper(w, Vm(b), Vm(m)))), g[m.key] = w;
        }
      });
    }), A(g, function(m, y) {
      Fm(h[y], m, p, !0, v);
    }), nR(c, h, v), aR(d, n, r, o), oR(h, o, e), v;
  }
}
function Fm(r, t, e, i, n) {
  var a = r.axis;
  if (!(a.scale.isBlank() || !a.containData(t))) {
    if (!r.involveSeries) {
      e.showPointer(r, t);
      return;
    }
    var o = eR(t, r), s = o.payloadBatch, l = o.snapToValue;
    s[0] && n.seriesIndex == null && N(n, s[0]), !i && r.snap && a.containData(l) && l != null && (t = l), e.showPointer(r, t, s), e.showTooltip(r, o, l);
  }
}
function eR(r, t) {
  var e = t.axis, i = e.dim, n = r, a = [], o = Number.MAX_VALUE, s = -1;
  return A(t.seriesModels, function(l, u) {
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
      p <= o && ((p < o || d >= 0 && s < 0) && (o = p, s = d, n = f, a.length = 0), A(v, function(g) {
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
function rR(r, t, e, i) {
  r[t.key] = {
    value: e,
    payloadBatch: i
  };
}
function iR(r, t, e, i) {
  var n = e.payloadBatch, a = t.axis, o = a.model, s = t.axisPointerModel;
  if (!(!t.triggerTooltip || !n.length)) {
    var l = t.coordSys.model, u = uo(l), h = r.map[u];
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
function nR(r, t, e) {
  var i = e.axesInfo = [];
  A(t, function(n, a) {
    var o = n.axisPointerModel.option, s = r[a];
    s ? (!n.useHandle && (o.status = "show"), o.value = s.value, o.seriesDataIndices = (s.payloadBatch || []).slice()) : !n.useHandle && (o.status = "hide"), o.status === "show" && i.push({
      axisDim: n.axis.dim,
      axisIndex: n.axis.model.componentIndex,
      value: o.value
    });
  });
}
function aR(r, t, e, i) {
  if (ks(t) || !r.list.length) {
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
function oR(r, t, e) {
  var i = e.getZr(), n = "axisPointerLastHighlights", a = zm(i)[n] || {}, o = zm(i)[n] = {};
  A(r, function(u, h) {
    var f = u.axisPointerModel.option;
    f.status === "show" && u.triggerEmphasis && A(f.seriesDataIndices, function(v) {
      var c = v.seriesIndex + " | " + v.dataIndex;
      o[c] = v;
    });
  });
  var s = [], l = [];
  A(a, function(u, h) {
    !o[h] && l.push(u);
  }), A(o, function(u, h) {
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
function sR(r, t) {
  for (var e = 0; e < (r || []).length; e++) {
    var i = r[e];
    if (t.axis.dim === i.axisDim && t.axis.model.componentIndex === i.axisIndex)
      return i;
  }
}
function Vm(r) {
  var t = r.axis.model, e = {}, i = e.axisDim = r.axis.dim;
  return e.axisIndex = e[i + "AxisIndex"] = t.componentIndex, e.axisName = e[i + "AxisName"] = t.name, e.axisId = e[i + "AxisId"] = t.id, e;
}
function ks(r) {
  return !r || r[0] == null || isNaN(r[0]) || r[1] == null || isNaN(r[1]);
}
function Ab(r) {
  gb.registerAxisPointerClass("CartesianAxisPointer", UP), r.registerComponentModel(XP), r.registerComponentView(JP), r.registerPreprocessor(function(t) {
    if (t) {
      (!t.axisPointer || t.axisPointer.length === 0) && (t.axisPointer = {});
      var e = t.axisPointer.link;
      e && !B(e) && (t.axisPointer.link = [e]);
    }
  }), r.registerProcessor(r.PRIORITY.PROCESSOR.STATISTIC, function(t, e) {
    t.getComponent("axisPointer").coordSysAxesInfo = cP(t, e);
  }), r.registerAction({
    type: "updateAxisPointer",
    event: "updateAxisPointer",
    update: ":updateAxisPointer"
  }, tR);
}
function lR(r) {
  Le(CP), Le(Ab);
}
var $m = ["x", "y", "radius", "angle", "single"], uR = ["cartesian2d", "polar", "singleAxis"];
function hR(r) {
  var t = r.get("coordinateSystem");
  return st(uR, t) >= 0;
}
function zr(r) {
  return r + "Axis";
}
function fR(r, t) {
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
function Db(r) {
  var t = r.ecModel, e = {
    infoList: [],
    infoMap: Q()
  };
  return r.eachTargetAxis(function(i, n) {
    var a = t.getComponent(zr(i), n);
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
var Eh = (
  /** @class */
  function() {
    function r() {
      this.indexList = [], this.indexMap = [];
    }
    return r.prototype.add = function(t) {
      this.indexMap[t] || (this.indexList.push(t), this.indexMap[t] = !0);
    }, r;
  }()
), fl = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._autoThrottle = !0, e._noTarget = !0, e._rangePropMode = ["percent", "percent"], e;
    }
    return t.prototype.init = function(e, i, n) {
      var a = Hm(e);
      this.settledOption = a, this.mergeDefaultAndTheme(e, n), this._doInit(a);
    }, t.prototype.mergeOption = function(e) {
      var i = Hm(e);
      ot(this.option, e, !0), ot(this.settledOption, i, !0), this._doInit(i);
    }, t.prototype._doInit = function(e) {
      var i = this.option;
      this._setDefaultThrottle(e), this._updateRangeUse(e);
      var n = this.settledOption;
      A([["start", "startValue"], ["end", "endValue"]], function(a, o) {
        this._rangePropMode[o] === "value" && (i[a[0]] = n[a[0]] = null);
      }, this), this._resetTarget();
    }, t.prototype._resetTarget = function() {
      var e = this.get("orient", !0), i = this._targetAxisInfoMap = Q(), n = this._fillSpecifiedTargetAxis(i);
      n ? this._orient = e || this._makeAutoOrientByTargetAxis() : (this._orient = e || "horizontal", this._fillAutoTargetAxisByOrient(i, this._orient)), this._noTarget = !0, i.each(function(a) {
        a.indexList.length && (this._noTarget = !1);
      }, this);
    }, t.prototype._fillSpecifiedTargetAxis = function(e) {
      var i = !1;
      return A($m, function(n) {
        var a = this.getReferringComponents(zr(n), fM);
        if (a.specified) {
          i = !0;
          var o = new Eh();
          A(a.models, function(s) {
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
          var v = new Eh();
          if (v.add(f.componentIndex), e.set(h, v), a = !1, h === "x" || h === "y") {
            var c = f.getReferringComponents("grid", re).models[0];
            c && A(u, function(d) {
              f.componentIndex !== d.componentIndex && c === d.getReferringComponents("grid", re).models[0] && v.add(d.componentIndex);
            });
          }
        }
      }
      a && A($m, function(u) {
        if (a) {
          var h = n.findComponents({
            mainType: zr(u),
            filter: function(v) {
              return v.get("type", !0) === "category";
            }
          });
          if (h[0]) {
            var f = new Eh();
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
      A([["start", "startValue"], ["end", "endValue"]], function(a, o) {
        var s = e[a[0]] != null, l = e[a[1]] != null;
        s && !l ? i[o] = "percent" : !s && l ? i[o] = "value" : n ? i[o] = n[o] : s && (i[o] = "percent");
      });
    }, t.prototype.noTarget = function() {
      return this._noTarget;
    }, t.prototype.getFirstTargetAxisModel = function() {
      var e;
      return this.eachTargetAxis(function(i, n) {
        e == null && (e = this.ecModel.getComponent(zr(i), n));
      }, this), e;
    }, t.prototype.eachTargetAxis = function(e, i) {
      this._targetAxisInfoMap.each(function(n, a) {
        A(n.indexList, function(o) {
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
        return this.ecModel.getComponent(zr(e), i);
    }, t.prototype.setRawRange = function(e) {
      var i = this.option, n = this.settledOption;
      A([["start", "startValue"], ["end", "endValue"]], function(a) {
        (e[a[0]] != null || e[a[1]] != null) && (i[a[0]] = n[a[0]] = e[a[0]], i[a[1]] = n[a[1]] = e[a[1]]);
      }, this), this._updateRangeUse(e);
    }, t.prototype.setCalculatedRange = function(e) {
      var i = this.option;
      A(["start", "startValue", "end", "endValue"], function(n) {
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
  }(ct)
);
function Hm(r) {
  var t = {};
  return A(["start", "end", "startValue", "endValue", "throttle"], function(e) {
    r.hasOwnProperty(e) && (t[e] = r[e]);
  }), t;
}
var Lb = (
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
  }(ve)
), fn = A, Gm = bi, cR = (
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
        if (hR(e)) {
          var i = zr(this._dimName), n = e.getReferringComponents(i, re).models[0];
          n && this._axisIndex === n.componentIndex && t.push(e);
        }
      }, this), t;
    }, r.prototype.getAxisModel = function() {
      return this.ecModel.getComponent(this._dimName + "Axis", this._axisIndex);
    }, r.prototype.getMinMaxSpan = function() {
      return q(this._minMaxSpan);
    }, r.prototype.calculateDataWindow = function(t) {
      var e = this._dataExtent, i = this.getAxisModel(), n = i.axis.scale, a = this._dataZoomModel.getRangePropMode(), o = [0, 100], s = [], l = [], u;
      fn(["start", "end"], function(v, c) {
        var d = t[v], p = t[v + "Value"];
        a[c] === "percent" ? (d == null && (d = o[c]), p = n.parse(xt(d, o, e))) : (u = !0, p = p == null ? e[c] : n.parse(p), d = xt(p, e, o)), l[c] = p == null || isNaN(p) ? e[c] : p, s[c] = d == null || isNaN(d) ? o[c] : d;
      }), Gm(l), Gm(s);
      var h = this._minMaxSpan;
      u ? f(l, s, e, o, !1) : f(s, l, o, e, !0);
      function f(v, c, d, p, g) {
        var m = g ? "Span" : "ValueSpan";
        wo(0, v, d, "all", h["min" + m], h["max" + m]);
        for (var y = 0; y < 2; y++)
          c[y] = xt(v[y], d, p, !0), g && (c[y] = n.parse(c[y]));
      }
      return {
        valueWindow: l,
        percentWindow: s
      };
    }, r.prototype.reset = function(t) {
      if (t === this._dataZoomModel) {
        var e = this.getTargetSeriesModels();
        this._dataExtent = vR(this, this._dimName, e), this._updateMinMaxSpan();
        var i = this.calculateDataWindow(t.settledOption);
        this._valueWindow = i.valueWindow, this._percentWindow = i.percentWindow, this._setAxisModel();
      }
    }, r.prototype.filterData = function(t, e) {
      if (t !== this._dataZoomModel)
        return;
      var i = this._dimName, n = this.getTargetSeriesModels(), a = t.get("filterMode"), o = this._valueWindow;
      if (a === "none")
        return;
      fn(n, function(l) {
        var u = l.getData(), h = u.mapDimensionsAll(i);
        if (h.length) {
          if (a === "weakFilter") {
            var f = u.getStore(), v = W(h, function(c) {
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
            fn(h, function(c) {
              if (a === "empty")
                l.setData(u = u.map(c, function(p) {
                  return s(p) ? p : NaN;
                }));
              else {
                var d = {};
                d[c] = o, u.selectRange(d);
              }
            });
          fn(h, function(c) {
            u.setApproximateExtent(o, c);
          });
        }
      });
      function s(l) {
        return l >= o[0] && l <= o[1];
      }
    }, r.prototype._updateMinMaxSpan = function() {
      var t = this._minMaxSpan = {}, e = this._dataZoomModel, i = this._dataExtent;
      fn(["min", "max"], function(n) {
        var a = e.get(n + "Span"), o = e.get(n + "ValueSpan");
        o != null && (o = this.getAxisModel().axis.scale.parse(o)), o != null ? a = xt(i[0] + o, i, [0, 100], !0) : a != null && (o = xt(a, [0, 100], i, !0) - i[0]), t[n + "Span"] = a, t[n + "ValueSpan"] = o;
      }, this);
    }, r.prototype._setAxisModel = function() {
      var t = this.getAxisModel(), e = this._percentWindow, i = this._valueWindow;
      if (e) {
        var n = x0(i, [0, 500]);
        n = Math.min(n, 20);
        var a = t.axis.scale.rawExtentInfo;
        e[0] !== 0 && a.setDeterminedMinMax("min", +i[0].toFixed(n)), e[1] !== 100 && a.setDeterminedMinMax("max", +i[1].toFixed(n)), a.freeze();
      }
    }, r;
  }()
);
function vR(r, t, e) {
  var i = [1 / 0, -1 / 0];
  fn(e, function(o) {
    O2(i, o.getData(), t);
  });
  var n = r.getAxisModel(), a = H1(n.axis.scale, n, i).calculate();
  return [a.min, a.max];
}
var dR = {
  // `dataZoomProcessor` will only be performed in needed series. Consider if
  // there is a line series and a pie series, it is better not to update the
  // line series if only pie series is needed to be updated.
  getTargetSeries: function(r) {
    function t(n) {
      r.eachComponent("dataZoom", function(a) {
        a.eachTargetAxis(function(o, s) {
          var l = r.getComponent(zr(o), s);
          n(o, s, l, a);
        });
      });
    }
    t(function(n, a, o, s) {
      o.__dzAxisProxy = null;
    });
    var e = [];
    t(function(n, a, o, s) {
      o.__dzAxisProxy || (o.__dzAxisProxy = new cR(n, a, s, r), e.push(o.__dzAxisProxy));
    });
    var i = Q();
    return A(e, function(n) {
      A(n.getTargetSeriesModels(), function(a) {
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
function pR(r) {
  r.registerAction("dataZoom", function(t, e) {
    var i = fR(e, t);
    A(i, function(n) {
      n.setRawRange({
        start: t.start,
        end: t.end,
        startValue: t.startValue,
        endValue: t.endValue
      });
    });
  });
}
var Wm = !1;
function Ib(r) {
  Wm || (Wm = !0, r.registerProcessor(r.PRIORITY.PROCESSOR.FILTER, dR), pR(r), r.registerSubTypeDefaulter("dataZoom", function() {
    return "slider";
  }));
}
function gR(r, t) {
  var e = So(t.get("padding")), i = t.getItemStyle(["color", "opacity"]);
  return i.fill = t.get("backgroundColor"), r = new bt({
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
var mR = (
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
  }(ct)
);
function Pb(r) {
  var t = r.get("confine");
  return t != null ? !!t : r.get("renderMode") === "richText";
}
function Rb(r) {
  if (K.domSupported) {
    for (var t = document.documentElement.style, e = 0, i = r.length; e < i; e++)
      if (r[e] in t)
        return r[e];
  }
}
var kb = Rb(["transform", "webkitTransform", "OTransform", "MozTransform", "msTransform"]), yR = Rb(["webkitTransition", "transition", "OTransition", "MozTransition", "msTransition"]);
function Eb(r, t) {
  if (!r)
    return t;
  t = x_(t, !0);
  var e = r.indexOf(t);
  return r = e === -1 ? t : "-" + r.slice(0, e) + "-" + t, r.toLowerCase();
}
function _R(r, t) {
  var e = r.currentStyle || document.defaultView && document.defaultView.getComputedStyle(r);
  return e ? e[t] : null;
}
var bR = Eb(yR, "transition"), Lv = Eb(kb, "transform"), SR = "position:absolute;display:block;border-style:solid;white-space:nowrap;z-index:9999999;" + (K.transform3dSupported ? "will-change:transform;" : "");
function xR(r) {
  return r = r === "left" ? "right" : r === "right" ? "left" : r === "top" ? "bottom" : "top", r;
}
function wR(r, t, e) {
  if (!G(e) || e === "inside")
    return "";
  var i = r.get("backgroundColor"), n = r.get("borderWidth");
  t = Bi(t);
  var a = xR(e), o = Math.max(Math.round(n) * 1.5, 6), s = "", l = Lv + ":", u;
  st(["left", "right"], a) > -1 ? (s += "top:50%", l += "translateY(-50%) rotate(" + (u = a === "left" ? -225 : -45) + "deg)") : (s += "left:50%", l += "translateX(-50%) rotate(" + (u = a === "top" ? 225 : 45) + "deg)");
  var h = u * Math.PI / 180, f = o + n, v = f * Math.abs(Math.cos(h)) + f * Math.abs(Math.sin(h)), c = Math.round(((v - Math.SQRT2 * n) / 2 + Math.SQRT2 * n - (v - f) / 2) * 100) / 100;
  s += ";" + a + ":-" + c + "px";
  var d = t + " solid " + n + "px;", p = ["position:absolute;width:" + o + "px;height:" + o + "px;z-index:-1;", s + ";" + l + ";", "border-bottom:" + d, "border-right:" + d, "background-color:" + i + ";"];
  return '<div style="' + p.join("") + '"></div>';
}
function MR(r, t) {
  var e = "cubic-bezier(0.23,1,0.32,1)", i = " " + r / 2 + "s " + e, n = "opacity" + i + ",visibility" + i;
  return t || (i = " " + r + "s " + e, n += K.transformSupported ? "," + Lv + i : ",left" + i + ",top" + i), bR + ":" + n;
}
function Um(r, t, e) {
  var i = r.toFixed(0) + "px", n = t.toFixed(0) + "px";
  if (!K.transformSupported)
    return e ? "top:" + n + ";left:" + i + ";" : [["top", n], ["left", i]];
  var a = K.transform3dSupported, o = "translate" + (a ? "3d" : "") + "(" + i + "," + n + (a ? ",0" : "") + ")";
  return e ? "top:0;left:0;" + Lv + ":" + o + ";" : [["top", 0], ["left", 0], [kb, o]];
}
function TR(r) {
  var t = [], e = r.get("fontSize"), i = r.getTextColor();
  i && t.push("color:" + i), t.push("font:" + r.getFont());
  var n = j(r.get("lineHeight"), Math.round(e * 3 / 2));
  e && t.push("line-height:" + n + "px");
  var a = r.get("textShadowColor"), o = r.get("textShadowBlur") || 0, s = r.get("textShadowOffsetX") || 0, l = r.get("textShadowOffsetY") || 0;
  return a && o && t.push("text-shadow:" + s + "px " + l + "px " + o + "px " + a), A(["decoration", "align"], function(u) {
    var h = r.get(u);
    h && t.push("text-" + u + ":" + h);
  }), t.join(";");
}
function CR(r, t, e) {
  var i = [], n = r.get("transitionDuration"), a = r.get("backgroundColor"), o = r.get("shadowBlur"), s = r.get("shadowColor"), l = r.get("shadowOffsetX"), u = r.get("shadowOffsetY"), h = r.getModel("textStyle"), f = Z_(r, "html"), v = l + "px " + u + "px " + o + "px " + s;
  return i.push("box-shadow:" + v), t && n && i.push(MR(n, e)), a && i.push("background-color:" + a), A(["width", "color", "radius"], function(c) {
    var d = "border-" + c, p = x_(d), g = r.get(p);
    g != null && i.push(d + ":" + g + (c === "color" ? "" : "px"));
  }), i.push(TR(h)), f != null && i.push("padding:" + So(f).join("px ") + "px"), i.join(";") + ";";
}
function Ym(r, t, e, i, n) {
  var a = t && t.painter;
  if (e) {
    var o = a && a.getViewportRoot();
    o && Vx(r, o, e, i, n);
  } else {
    r[0] = i, r[1] = n;
    var s = a && a.getViewportRootOffset();
    s && (r[0] += s.offsetLeft, r[1] += s.offsetTop);
  }
  r[2] = r[0] / t.getWidth(), r[3] = r[1] / t.getHeight();
}
var AR = (
  /** @class */
  function() {
    function r(t, e) {
      if (this._show = !1, this._styleCoord = [0, 0, 0, 0], this._enterable = !0, this._alwaysShowContent = !1, this._firstShow = !0, this._longHide = !0, K.wxa)
        return null;
      var i = document.createElement("div");
      i.domBelongToZr = !0, this.el = i;
      var n = this._zr = t.getZr(), a = e.appendTo, o = a && (G(a) ? document.querySelector(a) : Za(a) ? a : X(a) && a(t.getDom()));
      Ym(this._styleCoord, n, o, t.getWidth() / 2, t.getHeight() / 2), (o || t.getDom()).appendChild(i), this._api = t, this._container = o;
      var s = this;
      i.onmouseenter = function() {
        s._enterable && (clearTimeout(s._hideTimeout), s._show = !0), s._inContent = !0;
      }, i.onmousemove = function(l) {
        if (l = l || window.event, !s._enterable) {
          var u = n.handler, h = n.painter.getViewportRoot();
          _e(h, l, !0), u.dispatch("mousemove", l);
        }
      }, i.onmouseleave = function() {
        s._inContent = !1, s._enterable && s._show && s.hideLater(s._hideDelay);
      };
    }
    return r.prototype.update = function(t) {
      if (!this._container) {
        var e = this._api.getDom(), i = _R(e, "position"), n = e.style;
        n.position !== "absolute" && i !== "absolute" && (n.position = "relative");
      }
      var a = t.get("alwaysShowContent");
      a && this._moveIfResized(), this._alwaysShowContent = a, this.el.className = t.get("className") || "";
    }, r.prototype.show = function(t, e) {
      clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
      var i = this.el, n = i.style, a = this._styleCoord;
      i.innerHTML ? n.cssText = SR + CR(t, !this._firstShow, this._longHide) + Um(a[0], a[1], !0) + ("border-color:" + Bi(e) + ";") + (t.get("extraCssText") || "") + (";pointer-events:" + (this._enterable ? "auto" : "none")) : n.display = "none", this._show = !0, this._firstShow = !1, this._longHide = !1;
    }, r.prototype.setContent = function(t, e, i, n, a) {
      var o = this.el;
      if (t == null) {
        o.innerHTML = "";
        return;
      }
      var s = "";
      if (G(a) && i.get("trigger") === "item" && !Pb(i) && (s = wR(i, n, a)), G(t))
        o.innerHTML = t + s;
      else if (t) {
        o.innerHTML = "", B(t) || (t = [t]);
        for (var l = 0; l < t.length; l++)
          Za(t[l]) && t[l].parentNode !== o && o.appendChild(t[l]);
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
        if (Ym(i, this._zr, this._container, t, e), i[0] != null && i[1] != null) {
          var n = this.el.style, a = Um(i[0], i[1]);
          A(a, function(o) {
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
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(U(this.hide, this), t)) : this.hide());
    }, r.prototype.isShow = function() {
      return this._show;
    }, r.prototype.dispose = function() {
      clearTimeout(this._hideTimeout), clearTimeout(this._longHideTimeout);
      var t = this.el.parentNode;
      t && t.removeChild(this.el), this.el = this._container = null;
    }, r;
  }()
), DR = (
  /** @class */
  function() {
    function r(t) {
      this._show = !1, this._styleCoord = [0, 0, 0, 0], this._alwaysShowContent = !1, this._enterable = !0, this._zr = t.getZr(), Zm(this._styleCoord, this._zr, t.getWidth() / 2, t.getHeight() / 2);
    }
    return r.prototype.update = function(t) {
      var e = t.get("alwaysShowContent");
      e && this._moveIfResized(), this._alwaysShowContent = e;
    }, r.prototype.show = function() {
      this._hideTimeout && clearTimeout(this._hideTimeout), this.el.show(), this._show = !0;
    }, r.prototype.setContent = function(t, e, i, n, a) {
      var o = this;
      Y(t) && Jt(""), this.el && this._zr.remove(this.el);
      var s = i.getModel("textStyle");
      this.el = new It({
        style: {
          rich: e.richTextStyles,
          text: t,
          lineHeight: 22,
          borderWidth: 1,
          borderColor: n,
          textShadowColor: s.get("textShadowColor"),
          fill: i.get(["textStyle", "color"]),
          padding: Z_(i, "richText"),
          verticalAlign: "top",
          align: "left"
        },
        z: i.get("z")
      }), A(["backgroundColor", "borderRadius", "shadowColor", "shadowBlur", "shadowOffsetX", "shadowOffsetY"], function(u) {
        o.el.style[u] = i.get(u);
      }), A(["textShadowBlur", "textShadowOffsetX", "textShadowOffsetY"], function(u) {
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
      var t = this.el, e = this.el.getBoundingRect(), i = Xm(t.style);
      return [e.width + i.left + i.right, e.height + i.top + i.bottom];
    }, r.prototype.moveTo = function(t, e) {
      var i = this.el;
      if (i) {
        var n = this._styleCoord;
        Zm(n, this._zr, t, e), t = n[0], e = n[1];
        var a = i.style, o = kr(a.borderWidth || 0), s = Xm(a);
        i.x = t + o + s.left, i.y = e + o + s.top, i.markRedraw();
      }
    }, r.prototype._moveIfResized = function() {
      var t = this._styleCoord[2], e = this._styleCoord[3];
      this.moveTo(t * this._zr.getWidth(), e * this._zr.getHeight());
    }, r.prototype.hide = function() {
      this.el && this.el.hide(), this._show = !1;
    }, r.prototype.hideLater = function(t) {
      this._show && !(this._inContent && this._enterable) && !this._alwaysShowContent && (t ? (this._hideDelay = t, this._show = !1, this._hideTimeout = setTimeout(U(this.hide, this), t)) : this.hide());
    }, r.prototype.isShow = function() {
      return this._show;
    }, r.prototype.dispose = function() {
      this._zr.remove(this.el);
    }, r;
  }()
);
function kr(r) {
  return Math.max(0, r);
}
function Xm(r) {
  var t = kr(r.shadowBlur || 0), e = kr(r.shadowOffsetX || 0), i = kr(r.shadowOffsetY || 0);
  return {
    left: kr(t - e),
    right: kr(t + e),
    top: kr(t - i),
    bottom: kr(t + i)
  };
}
function Zm(r, t, e, i) {
  r[0] = e, r[1] = i, r[2] = r[0] / t.getWidth(), r[3] = r[1] / t.getHeight();
}
var LR = new bt({
  shape: {
    x: -1,
    y: -1,
    width: 2,
    height: 2
  }
}), IR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.init = function(e, i) {
      if (!(K.node || !i.getDom())) {
        var n = e.getComponent("tooltip"), a = this._renderMode = vM(n.get("renderMode"));
        this._tooltipContent = a === "richText" ? new DR(i) : new AR(i, {
          appendTo: n.get("appendToBody", !0) ? "body" : n.get("appendTo", !0)
        });
      }
    }, t.prototype.render = function(e, i, n) {
      if (!(K.node || !n.getDom())) {
        this.group.removeAll(), this._tooltipModel = e, this._ecModel = i, this._api = n;
        var a = this._tooltipContent;
        a.update(e), a.setEnterable(e.get("enterable")), this._initGlobalListener(), this._keepShow(), this._renderMode !== "richText" && e.get("transitionDuration") ? Gl(this, "_updatePosition", 50, "fixRate") : il(this, "_updatePosition");
      }
    }, t.prototype._initGlobalListener = function() {
      var e = this._tooltipModel, i = e.get("triggerOn");
      Tb("itemTooltip", this._api, U(function(n, a, o) {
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
        var o = qm(a, n);
        this._ticket = "";
        var s = a.dataByCoordSys, l = ER(a, i, n);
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
          var h = LR;
          h.x = a.x, h.y = a.y, h.update(), at(h).tooltipConfig = {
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
          var f = Cb(a, i), v = f.point[0], c = f.point[1];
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
      this._tooltipModel && o.hideLater(this._tooltipModel.get("hideDelay")), this._lastX = this._lastY = this._lastDataByCoordSys = null, a.from !== this.uid && this._hide(qm(a, n));
    }, t.prototype._manuallyAxisShowTip = function(e, i, n, a) {
      var o = a.seriesIndex, s = a.dataIndex, l = i.getComponent("axisPointer").coordSysAxesInfo;
      if (!(o == null || s == null || l == null)) {
        var u = i.getSeriesByIndex(o);
        if (u) {
          var h = u.getData(), f = ga([h.getItemModel(s), u, (u.coordinateSystem || {}).model], this._tooltipModel);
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
          var s = at(n);
          if (s.ssrType === "legend")
            return;
          this._lastDataByCoordSys = null;
          var l, u;
          gn(n, function(h) {
            if (at(h).dataIndex != null)
              return l = h, !0;
            if (at(h).tooltipConfig != null)
              return u = h, !0;
          }, !0), l ? this._showSeriesItemTooltip(e, l, i) : u ? this._showComponentItemTooltip(e, u, i) : this._hide(i);
        } else
          this._lastDataByCoordSys = null, this._hide(i);
      }
    }, t.prototype._showOrMove = function(e, i) {
      var n = e.get("showDelay");
      i = U(i, this), clearTimeout(this._showTimout), n > 0 ? this._showTimout = setTimeout(i, n) : i();
    }, t.prototype._showAxisTooltip = function(e, i) {
      var n = this._ecModel, a = this._tooltipModel, o = [i.offsetX, i.offsetY], s = ga([i.tooltipOption], a), l = this._renderMode, u = [], h = Fi("section", {
        blocks: [],
        noHeader: !0
      }), f = [], v = new rh();
      A(e, function(y) {
        A(y.dataByAxis, function(_) {
          var b = n.getComponent(_.axisDim + "Axis", _.axisIndex), x = _.value;
          if (!(!b || x == null)) {
            var S = wb(x, b.axis, n, _.seriesDataIndices, _.valueLabelOpt), w = Fi("section", {
              header: S,
              noHeader: !je(S),
              sortBlocks: !0,
              blocks: []
            });
            h.blocks.push(w), A(_.seriesDataIndices, function(T) {
              var C = n.getSeriesByIndex(T.seriesIndex), D = T.dataIndexInside, M = C.getDataParams(D);
              if (!(M.dataIndex < 0)) {
                M.axisDim = _.axisDim, M.axisIndex = _.axisIndex, M.axisType = _.axisType, M.axisId = _.axisId, M.axisValue = wv(b.axis, {
                  value: x
                }), M.axisValueLabel = S, M.marker = v.makeTooltipMarker("item", Bi(M.color), l);
                var I = qp(C.formatTooltip(D, !0, null)), P = I.frag;
                if (P) {
                  var R = ga([C], a).get("valueFormatter");
                  w.blocks.push(R ? N({
                    valueFormatter: R
                  }, P) : P);
                }
                I.text && f.push(I.text), u.push(M);
              }
            });
          }
        });
      }), h.blocks.reverse(), f.reverse();
      var c = i.position, d = s.get("order"), p = tg(h, v, l, d, n.get("useUTC"), s.get("textStyle"));
      p && f.unshift(p);
      var g = l === "richText" ? `

` : "<br/>", m = f.join(g);
      this._showOrMove(s, function() {
        this._updateContentNotChangedOnAxis(e, u) ? this._updatePosition(s, c, o[0], o[1], this._tooltipContent, u) : this._showTooltipContent(s, m, u, Math.random() + "", o[0], o[1], c, null, v);
      });
    }, t.prototype._showSeriesItemTooltip = function(e, i, n) {
      var a = this._ecModel, o = at(i), s = o.seriesIndex, l = a.getSeriesByIndex(s), u = o.dataModel || l, h = o.dataIndex, f = o.dataType, v = u.getData(f), c = this._renderMode, d = e.positionDefault, p = ga([v.getItemModel(h), u, l && (l.coordinateSystem || {}).model], this._tooltipModel, d ? {
        position: d
      } : null), g = p.get("trigger");
      if (!(g != null && g !== "item")) {
        var m = u.getDataParams(h, f), y = new rh();
        m.marker = y.makeTooltipMarker("item", Bi(m.color), c);
        var _ = qp(u.formatTooltip(h, !1, f)), b = p.get("order"), x = p.get("valueFormatter"), S = _.frag, w = S ? tg(x ? N({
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
      var a = this._renderMode === "html", o = at(i), s = o.tooltipConfig, l = s.option || {}, u = l.encodeHTMLContent;
      if (G(l)) {
        var h = l;
        l = {
          content: h,
          // Fixed formatter
          formatter: h
        }, u = !0;
      }
      u && a && l.content && (l = q(l), l.content = jt(l.content));
      var f = [l], v = this._ecModel.getComponent(o.componentMainType, o.componentIndex);
      v && f.push(v), f.push({
        formatter: l.content
      });
      var c = e.positionDefault, d = ga(f, this._tooltipModel, c ? {
        position: c
      } : null), p = d.get("content"), g = Math.random() + "", m = new rh();
      this._showOrMove(d, function() {
        var y = q(d.get("formatterParams") || {});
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
          if (G(v)) {
            var g = e.ecModel.get("useUTC"), m = B(n) ? n[0] : n, y = m && m.axisType && m.axisType.indexOf("time") >= 0;
            c = v, y && (c = Nl(m.axisValue, c, g)), c = w_(c, n, !0);
          } else if (X(v)) {
            var _ = U(function(b, x) {
              b === this._ticket && (f.setContent(x, h, e, p, l), this._updatePosition(e, l, o, s, f, n, u));
            }, this);
            this._ticket = a, c = v(n, a, _);
          } else
            c = v;
        f.setContent(c, h, e, p, l), f.show(e, p), this._updatePosition(e, l, o, s, f, n, u);
      }
    }, t.prototype._getNearestPoint = function(e, i, n, a) {
      if (n === "axis" || B(i))
        return {
          color: a || (this._renderMode === "html" ? "#fff" : "none")
        };
      if (!B(i))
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
      })), B(i))
        n = wt(i[0], u), a = wt(i[1], h);
      else if (Y(i)) {
        var p = i;
        p.width = f[0], p.height = f[1];
        var g = zi(p, {
          width: u,
          height: h
        });
        n = g.x, a = g.y, v = null, c = null;
      } else if (G(i) && l) {
        var m = kR(i, d, f, e.get("borderWidth"));
        n = m[0], a = m[1];
      } else {
        var m = PR(n, a, o, u, h, v ? null : 20, c ? null : 20);
        n = m[0], a = m[1];
      }
      if (v && (n -= Km(v) ? f[0] / 2 : v === "right" ? f[0] : 0), c && (a -= Km(c) ? f[1] / 2 : c === "bottom" ? f[1] : 0), Pb(e)) {
        var m = RR(n, a, o, u, h);
        n = m[0], a = m[1];
      }
      o.moveTo(n, a);
    }, t.prototype._updateContentNotChangedOnAxis = function(e, i) {
      var n = this._lastDataByCoordSys, a = this._cbParamsList, o = !!n && n.length === e.length;
      return o && A(n, function(s, l) {
        var u = s.dataByAxis || [], h = e[l] || {}, f = h.dataByAxis || [];
        o = o && u.length === f.length, o && A(u, function(v, c) {
          var d = f[c] || {}, p = v.seriesDataIndices || [], g = d.seriesDataIndices || [];
          o = o && v.value === d.value && v.axisType === d.axisType && v.axisId === d.axisId && p.length === g.length, o && A(p, function(m, y) {
            var _ = g[y];
            o = o && m.seriesIndex === _.seriesIndex && m.dataIndex === _.dataIndex;
          }), a && A(v.seriesDataIndices, function(m) {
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
      K.node || !i.getDom() || (il(this, "_updatePosition"), this._tooltipContent.dispose(), nc("itemTooltip", i));
    }, t.type = "tooltip", t;
  }(ve)
);
function ga(r, t, e) {
  var i = t.ecModel, n;
  e ? (n = new Tt(e, i, i), n = new Tt(t.option, n, i)) : n = t;
  for (var a = r.length - 1; a >= 0; a--) {
    var o = r[a];
    o && (o instanceof Tt && (o = o.get("tooltip", !0)), G(o) && (o = {
      formatter: o
    }), o && (n = new Tt(o, n, i)));
  }
  return n;
}
function qm(r, t) {
  return r.dispatchAction || U(t.dispatchAction, t);
}
function PR(r, t, e, i, n, a, o) {
  var s = e.getSize(), l = s[0], u = s[1];
  return a != null && (r + l + a + 2 > i ? r -= l + a : r += a), o != null && (t + u + o > n ? t -= u + o : t += o), [r, t];
}
function RR(r, t, e, i, n) {
  var a = e.getSize(), o = a[0], s = a[1];
  return r = Math.min(r + o, i) - o, t = Math.min(t + s, n) - s, r = Math.max(r, 0), t = Math.max(t, 0), [r, t];
}
function kR(r, t, e, i) {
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
function Km(r) {
  return r === "center" || r === "middle";
}
function ER(r, t, e) {
  var i = Bc(r).queryOptionMap, n = i.keys()[0];
  if (!(!n || n === "series")) {
    var a = po(t, n, i.get(n), {
      useDefault: !1,
      enableAll: !1,
      enableNone: !1
    }), o = a.models[0];
    if (o) {
      var s = e.getViewOfComponentModel(o), l;
      if (s.group.traverse(function(u) {
        var h = at(u).tooltipConfig;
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
function OR(r) {
  Le(Ab), r.registerComponentModel(mR), r.registerComponentView(IR), r.registerAction({
    type: "showTip",
    event: "showTip",
    update: "tooltip:manuallyShowTip"
  }, Ut), r.registerAction({
    type: "hideTip",
    event: "hideTip",
    update: "tooltip:manuallyHideTip"
  }, Ut);
}
var Qm = A;
function jm(r) {
  if (r) {
    for (var t in r)
      if (r.hasOwnProperty(t))
        return !0;
  }
}
function Jm(r, t, e) {
  var i = {};
  return Qm(t, function(a) {
    var o = i[a] = n();
    Qm(r[a], function(s, l) {
      if (Yt.isValidType(l)) {
        var u = {
          type: l,
          visual: s
        };
        e && e(u, a), o[l] = new Yt(u), l === "opacity" && (u = q(u), u.type = "colorAlpha", o.__hidden.__alphaForOpacity = new Yt(u));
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
function NR(r, t, e) {
  var i;
  A(e, function(n) {
    t.hasOwnProperty(n) && jm(t[n]) && (i = !0);
  }), i && A(e, function(n) {
    t.hasOwnProperty(n) && jm(t[n]) ? r[n] = q(t[n]) : delete r[n];
  });
}
function BR(r, t, e, i) {
  var n = {};
  return A(r, function(a) {
    var o = Yt.prepareVisualTypes(t[a]);
    n[a] = o;
  }), {
    progress: function(o, s) {
      var l;
      i != null && (l = s.getDimensionIndex(i));
      function u(x) {
        return i1(s, f, x);
      }
      function h(x, S) {
        kD(s, f, x, S);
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
function Ob(r, t) {
  if (!r)
    return !1;
  for (var e = B(r) ? r : [r], i = 0; i < e.length; i++)
    if (e[i] && e[i][t])
      return !0;
  return !1;
}
function vs(r) {
  _f(r, "label", ["show"]);
}
var ds = _t(), $i = (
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
        var l = s.get(this.mainType, !0), u = ds(s)[o];
        if (!l || !l.data) {
          ds(s)[o] = null;
          return;
        }
        u ? u._mergeOption(l, i, !0) : (a && vs(l), A(l.data, function(h) {
          h instanceof Array ? (vs(h[0]), vs(h[1])) : vs(h);
        }), u = this.createMarkerModelFromSeries(l, this, i), N(u, {
          mainType: this.mainType,
          // Use the same series index and name
          seriesIndex: s.seriesIndex,
          name: s.name,
          createdBySelf: !0
        }), u.__hostSeries = s), ds(s)[o] = u;
      }, this);
    }, t.prototype.formatTooltip = function(e, i, n) {
      var a = this.getData(), o = this.getRawValue(e), s = a.getName(e);
      return Fi("section", {
        header: this.name,
        blocks: [Fi("nameValue", {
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
      var n = uv.prototype.getDataParams.call(this, e, i), a = this.__hostSeries;
      return a && (n.seriesId = a.id, n.seriesName = a.name, n.seriesType = a.subType), n;
    }, t.getMarkerModelFromSeries = function(e, i) {
      return ds(e)[i];
    }, t.type = "marker", t.dependencies = ["series", "grid", "polar", "geo"], t;
  }(ct)
);
He($i, uv.prototype);
var zR = (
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
  }($i)
);
function FR(r) {
  return !(isNaN(parseFloat(r.x)) && isNaN(parseFloat(r.y)));
}
function VR(r) {
  return !isNaN(parseFloat(r.x)) && !isNaN(parseFloat(r.y));
}
function ps(r, t, e, i, n, a) {
  var o = [], s = Vi(
    t,
    i
    /* , otherDataDim */
  ), l = s ? t.getCalculationInfo("stackResultDimension") : i, u = Iv(t, l, r), h = t.indicesOfNearest(l, u)[0];
  o[n] = t.get(e, h), o[a] = t.get(l, h);
  var f = t.get(i, h), v = Je(t.get(i, h));
  return v = Math.min(v, 20), v >= 0 && (o[a] = +o[a].toFixed(v)), [o, f];
}
var Oh = {
  min: pt(ps, "min"),
  max: pt(ps, "max"),
  average: pt(ps, "average"),
  median: pt(ps, "median")
};
function ac(r, t) {
  if (t) {
    var e = r.getData(), i = r.coordinateSystem, n = i && i.dimensions;
    if (!VR(t) && !B(t.coord) && B(n)) {
      var a = Nb(t, e, i, r);
      if (t = q(t), t.type && Oh[t.type] && a.baseAxis && a.valueAxis) {
        var o = st(n, a.baseAxis.dim), s = st(n, a.valueAxis.dim), l = Oh[t.type](e, a.baseDataDim, a.valueDataDim, o, s);
        t.coord = l[0], t.value = l[1];
      } else
        t.coord = [t.xAxis != null ? t.xAxis : t.radiusAxis, t.yAxis != null ? t.yAxis : t.angleAxis];
    }
    if (t.coord == null || !B(n))
      t.coord = [];
    else
      for (var u = t.coord, h = 0; h < 2; h++)
        Oh[u[h]] && (u[h] = Iv(e, e.mapDimension(n[h]), u[h]));
    return t;
  }
}
function Nb(r, t, e, i) {
  var n = {};
  return r.valueIndex != null || r.valueDim != null ? (n.valueDataDim = r.valueIndex != null ? t.getDimension(r.valueIndex) : r.valueDim, n.valueAxis = e.getAxis($R(i, n.valueDataDim)), n.baseAxis = e.getOtherAxis(n.valueAxis), n.baseDataDim = t.mapDimension(n.baseAxis.dim)) : (n.baseAxis = i.getBaseAxis(), n.valueAxis = e.getOtherAxis(n.baseAxis), n.baseDataDim = t.mapDimension(n.baseAxis.dim), n.valueDataDim = t.mapDimension(n.valueAxis.dim)), n;
}
function $R(r, t) {
  var e = r.getData().getDimensionInfo(t);
  return e && e.coordDim;
}
function oc(r, t) {
  return r && r.containData && t.coord && !FR(t) ? r.containData(t.coord) : !0;
}
function Bb(r, t) {
  return r ? function(e, i, n, a) {
    var o = a < 2 ? e.coord && e.coord[a] : e.value;
    return Dn(o, t[a]);
  } : function(e, i, n, a) {
    return Dn(e.value, t[a]);
  };
}
function Iv(r, t, e) {
  if (e === "average") {
    var i = 0, n = 0;
    return r.each(t, function(a, o) {
      isNaN(a) || (i += a, n++);
    }), i / n;
  } else return e === "median" ? r.getMedian(t) : r.getDataExtent(t)[e === "max" ? 1 : 0];
}
var Nh = _t(), zb = (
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
        Nh(s).keep = !1;
      }), i.eachSeries(function(s) {
        var l = $i.getMarkerModelFromSeries(s, a.type);
        l && a.renderSeries(s, l, i, n);
      }), o.each(function(s) {
        !Nh(s).keep && a.group.remove(s.group);
      });
    }, t.prototype.markKeep = function(e) {
      Nh(e).keep = !0;
    }, t.prototype.toggleBlurSeries = function(e, i) {
      var n = this;
      A(e, function(a) {
        var o = $i.getMarkerModelFromSeries(a, n.type);
        if (o) {
          var s = o.getData();
          s.eachItemGraphicEl(function(l) {
            l && (i ? U0(l) : Hc(l));
          });
        }
      });
    }, t.type = "marker", t;
  }(ve)
);
function ty(r, t, e) {
  var i = t.coordinateSystem;
  r.each(function(n) {
    var a = r.getItemModel(n), o, s = wt(a.get("x"), e.getWidth()), l = wt(a.get("y"), e.getHeight());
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
var HR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.updateTransform = function(e, i, n) {
      i.eachSeries(function(a) {
        var o = $i.getMarkerModelFromSeries(a, "markPoint");
        o && (ty(o.getData(), a, n), this.markerGroupMap.get(a.id).updateLayout());
      }, this);
    }, t.prototype.renderSeries = function(e, i, n, a) {
      var o = e.coordinateSystem, s = e.id, l = e.getData(), u = this.markerGroupMap, h = u.get(s) || u.set(s, new nb()), f = GR(o, e, i);
      i.setData(f), ty(i.getData(), e, a), f.each(function(v) {
        var c = f.getItemModel(v), d = c.getShallow("symbol"), p = c.getShallow("symbolSize"), g = c.getShallow("symbolRotate"), m = c.getShallow("symbolOffset"), y = c.getShallow("symbolKeepAspect");
        if (X(d) || X(p) || X(g) || X(m)) {
          var _ = i.getRawValue(v), b = i.getDataParams(v);
          X(d) && (d = d(_, b)), X(p) && (p = p(_, b)), X(g) && (g = g(_, b)), X(m) && (m = m(_, b));
        }
        var x = c.getModel("itemStyle").getItemStyle(), S = Wl(l, "color");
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
          at(c).dataModel = i;
        });
      }), this.markKeep(h), h.group.silent = i.get("silent") || e.get("silent");
    }, t.type = "markPoint", t;
  }(zb)
);
function GR(r, t, e) {
  var i;
  r ? i = W(r && r.dimensions, function(s) {
    var l = t.getData().getDimensionInfo(t.getData().mapDimension(s)) || {};
    return N(N({}, l), {
      name: s,
      // DON'T use ordinalMeta to parse and collect ordinal.
      ordinalMeta: null
    });
  }) : i = [{
    name: "value",
    type: "float"
  }];
  var n = new Ga(i, e), a = W(e.get("data"), pt(ac, t));
  r && (a = Mt(a, pt(oc, r)));
  var o = Bb(!!r, i);
  return n.initData(a, null, o), n;
}
function WR(r) {
  r.registerComponentModel(zR), r.registerComponentView(HR), r.registerPreprocessor(function(t) {
    Ob(t.series, "markPoint") && (t.markPoint = t.markPoint || {});
  });
}
var UR = (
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
  }($i)
), gs = _t(), YR = function(r, t, e, i) {
  var n = r.getData(), a;
  if (B(i))
    a = i;
  else {
    var o = i.type;
    if (o === "min" || o === "max" || o === "average" || o === "median" || i.xAxis != null || i.yAxis != null) {
      var s = void 0, l = void 0;
      if (i.yAxis != null || i.xAxis != null)
        s = t.getAxis(i.yAxis != null ? "y" : "x"), l = Ei(i.yAxis, i.xAxis);
      else {
        var u = Nb(i, n, t, r);
        s = u.valueAxis;
        var h = R1(n, u.valueDataDim);
        l = Iv(n, h, o);
      }
      var f = s.dim === "x" ? 0 : 1, v = 1 - f, c = q(i), d = {
        coord: []
      };
      c.type = null, c.coord = [], c.coord[v] = -1 / 0, d.coord[v] = 1 / 0;
      var p = e.get("precision");
      p >= 0 && yt(l) && (l = +l.toFixed(Math.min(p, 20))), c.coord[f] = d.coord[f] = l, a = [c, d, {
        type: o,
        valueIndex: i.valueIndex,
        // Force to use the value of calculated value.
        value: l
      }];
    } else
      a = [];
  }
  var g = [ac(r, a[0]), ac(r, a[1]), N({}, a[2])];
  return g[2].type = g[2].type || null, ot(g[2], g[0]), ot(g[2], g[1]), g;
};
function cl(r) {
  return !isNaN(r) && !isFinite(r);
}
function ey(r, t, e, i) {
  var n = 1 - r, a = i.dimensions[r];
  return cl(t[n]) && cl(e[n]) && t[r] === e[r] && i.getAxis(a).containData(t[r]);
}
function XR(r, t) {
  if (r.type === "cartesian2d") {
    var e = t[0].coord, i = t[1].coord;
    if (e && i && (ey(1, e, i, r) || ey(0, e, i, r)))
      return !0;
  }
  return oc(r, t[0]) && oc(r, t[1]);
}
function Bh(r, t, e, i, n) {
  var a = i.coordinateSystem, o = r.getItemModel(t), s, l = wt(o.get("x"), n.getWidth()), u = wt(o.get("y"), n.getHeight());
  if (!isNaN(l) && !isNaN(u))
    s = [l, u];
  else {
    if (i.getMarkerPosition)
      s = i.getMarkerPosition(r.getValues(r.dimensions, t));
    else {
      var h = a.dimensions, f = r.get(h[0], t), v = r.get(h[1], t);
      s = a.dataToPoint([f, v]);
    }
    if (Kl(a, "cartesian2d")) {
      var c = a.getAxis("x"), d = a.getAxis("y"), h = a.dimensions;
      cl(r.get(h[0], t)) ? s[0] = c.toGlobalCoord(c.getExtent()[e ? 0 : 1]) : cl(r.get(h[1], t)) && (s[1] = d.toGlobalCoord(d.getExtent()[e ? 0 : 1]));
    }
    isNaN(l) || (s[0] = l), isNaN(u) || (s[1] = u);
  }
  r.setItemLayout(t, s);
}
var ZR = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.prototype.updateTransform = function(e, i, n) {
      i.eachSeries(function(a) {
        var o = $i.getMarkerModelFromSeries(a, "markLine");
        if (o) {
          var s = o.getData(), l = gs(o).from, u = gs(o).to;
          l.each(function(h) {
            Bh(l, h, !0, a, n), Bh(u, h, !1, a, n);
          }), s.each(function(h) {
            s.setItemLayout(h, [l.getItemLayout(h), u.getItemLayout(h)]);
          }), this.markerGroupMap.get(a.id).updateLayout();
        }
      }, this);
    }, t.prototype.renderSeries = function(e, i, n, a) {
      var o = e.coordinateSystem, s = e.id, l = e.getData(), u = this.markerGroupMap, h = u.get(s) || u.set(s, new NP());
      this.group.add(h.group);
      var f = qR(o, e, i), v = f.from, c = f.to, d = f.line;
      gs(i).from = v, gs(i).to = c, i.setData(d);
      var p = i.get("symbol"), g = i.get("symbolSize"), m = i.get("symbolRotate"), y = i.get("symbolOffset");
      B(p) || (p = [p, p]), B(g) || (g = [g, g]), B(m) || (m = [m, m]), B(y) || (y = [y, y]), f.from.each(function(b) {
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
        at(b).dataModel = i, b.traverse(function(x) {
          at(x).dataModel = i;
        });
      });
      function _(b, x, S) {
        var w = b.getItemModel(x);
        Bh(b, x, S, e, a);
        var T = w.getModel("itemStyle").getItemStyle();
        T.fill == null && (T.fill = Wl(l, "color")), b.setItemVisual(x, {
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
  }(zb)
);
function qR(r, t, e) {
  var i;
  r ? i = W(r && r.dimensions, function(u) {
    var h = t.getData().getDimensionInfo(t.getData().mapDimension(u)) || {};
    return N(N({}, h), {
      name: u,
      // DON'T use ordinalMeta to parse and collect ordinal.
      ordinalMeta: null
    });
  }) : i = [{
    name: "value",
    type: "float"
  }];
  var n = new Ga(i, e), a = new Ga(i, e), o = new Ga([], e), s = W(e.get("data"), pt(YR, t, r, e));
  r && (s = Mt(s, pt(XR, r)));
  var l = Bb(!!r, i);
  return n.initData(W(s, function(u) {
    return u[0];
  }), null, l), a.initData(W(s, function(u) {
    return u[1];
  }), null, l), o.initData(W(s, function(u) {
    return u[2];
  })), o.hasItemOption = !0, {
    from: n,
    to: a,
    line: o
  };
}
function KR(r) {
  r.registerComponentModel(UR), r.registerComponentView(ZR), r.registerPreprocessor(function(t) {
    Ob(t.series, "markLine") && (t.markLine = t.markLine || {});
  });
}
var QR = function(r, t) {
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
}, sc = (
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
      i === !0 && (i = e.selector = ["all", "inverse"]), B(i) && A(i, function(a, o) {
        G(a) && (a = {
          type: a
        }), i[o] = ot(a, QR(n, a.type));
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
        h && Nc(l) && i.push(l.name);
      }), this._availableNames = n;
      var a = this.get("data") || i, o = Q(), s = W(a, function(l) {
        return (G(l) || yt(l)) && (l = {
          name: l
        }), o.get(l.name) ? null : (o.set(l.name, !0), new Tt(l, this, this.ecModel));
      }, this);
      this._data = Mt(s, function(l) {
        return !!l;
      });
    }, t.prototype.getData = function() {
      return this._data;
    }, t.prototype.select = function(e) {
      var i = this.option.selected, n = this.get("selectedMode");
      if (n === "single") {
        var a = this._data;
        A(a, function(o) {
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
      A(e, function(n) {
        i[n.get("name", !0)] = !0;
      });
    }, t.prototype.inverseSelect = function() {
      var e = this._data, i = this.option.selected;
      A(e, function(n) {
        var a = n.get("name", !0);
        i.hasOwnProperty(a) || (i[a] = !0), i[a] = !i[a];
      });
    }, t.prototype.isSelected = function(e) {
      var i = this.option.selected;
      return !(i.hasOwnProperty(e) && !i[e]) && st(this._availableNames, e) >= 0;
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
  }(ct)
), on = pt, lc = A, ms = St, Fb = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.newlineDisabled = !1, e;
    }
    return t.prototype.init = function() {
      this.group.add(this._contentGroup = new ms()), this.group.add(this._selectorGroup = new ms()), this._isFirstRender = !0;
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
        }, v = e.get("padding"), c = zi(h, f, v), d = this.layoutInner(e, o, c, a, l, u), p = zi(ht({
          width: d.width,
          height: d.height
        }, h), f, v);
        this.group.x = p.x - d.x, this.group.y = p.y - d.y, this.group.markRedraw(), this.group.add(this._backgroundEl = gR(d, e));
      }
    }, t.prototype.resetInner = function() {
      this.getContentGroup().removeAll(), this._backgroundEl && this.group.remove(this._backgroundEl), this.getSelectorGroup().removeAll();
    }, t.prototype.renderInner = function(e, i, n, a, o, s, l) {
      var u = this.getContentGroup(), h = Q(), f = i.get("selectedMode"), v = [];
      n.eachRawSeries(function(c) {
        !c.get("legendHoverLink") && v.push(c.id);
      }), lc(i.getData(), function(c, d) {
        var p = c.get("name");
        if (!this.newlineDisabled && (p === "" || p === `
`)) {
          var g = new ms();
          g.newline = !0, u.add(g);
          return;
        }
        var m = n.getSeriesByName(p)[0];
        if (!h.get(p))
          if (m) {
            var y = m.getData(), _ = y.getVisual("legendLineStyle") || {}, b = y.getVisual("legendIcon"), x = y.getVisual("style"), S = this._createItem(m, p, d, c, i, e, _, x, b, f, a);
            S.on("click", on(ry, p, null, a, v)).on("mouseover", on(uc, m.name, null, a, v)).on("mouseout", on(hc, m.name, null, a, v)), n.ssr && S.eachChild(function(w) {
              var T = at(w);
              T.seriesIndex = m.seriesIndex, T.dataIndex = d, T.ssrType = "legend";
            }), h.set(p, !0);
          } else
            n.eachRawSeries(function(w) {
              if (!h.get(p) && w.legendVisualProvider) {
                var T = w.legendVisualProvider;
                if (!T.containName(p))
                  return;
                var C = T.indexOfName(p), D = T.getItemVisual(C, "style"), M = T.getItemVisual(C, "legendIcon"), I = Ae(D.fill);
                I && I[3] === 0 && (I[3] = 0.2, D = N(N({}, D), {
                  fill: vr(I, "rgba")
                }));
                var P = this._createItem(w, p, d, c, i, e, {}, D, M, f, a);
                P.on("click", on(ry, null, p, a, v)).on("mouseover", on(uc, null, p, a, v)).on("mouseout", on(hc, null, p, a, v)), n.ssr && P.eachChild(function(R) {
                  var L = at(R);
                  L.seriesIndex = w.seriesIndex, L.dataIndex = d, L.ssrType = "legend";
                }), h.set(p, !0);
              }
            }, this);
      }, this), o && this._createSelector(o, i, a, s, l);
    }, t.prototype._createSelector = function(e, i, n, a, o) {
      var s = this.getSelectorGroup();
      lc(e, function(u) {
        var h = u.type, f = new It({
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
        bo(f, {
          normal: v,
          emphasis: c
        }, {
          defaultText: u.title
        }), Ks(f);
      });
    }, t.prototype._createItem = function(e, i, n, a, o, s, l, u, h, f, v) {
      var c = e.visualDrawType, d = o.get("itemWidth"), p = o.get("itemHeight"), g = o.isSelected(i), m = a.get("symbolRotate"), y = a.get("symbolKeepAspect"), _ = a.get("icon");
      h = _ || h || "roundRect";
      var b = jR(h, a, l, u, c, g, v), x = new ms(), S = a.getModel("textStyle");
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
        x.add(JR({
          itemWidth: d,
          itemHeight: p,
          icon: h,
          iconRotate: w,
          itemStyle: b.itemStyle,
          symbolKeepAspect: y
        }));
      }
      var T = s === "left" ? d + 5 : -5, C = s, D = o.get("formatter"), M = i;
      G(D) && D ? M = D.replace("{name}", i ?? "") : X(D) && (M = D(i));
      var I = g ? S.getTextColor() : a.get("inactiveColor");
      x.add(new It({
        style: Ve(S, {
          text: M,
          x: T,
          y: p / 2,
          fill: I,
          align: C,
          verticalAlign: "middle"
        }, {
          inheritColor: I
        })
      }));
      var P = new bt({
        shape: x.getBoundingRect(),
        style: {
          // Cannot use 'invisible' because SVG SSR will miss the node
          fill: "transparent"
        }
      }), R = a.getModel("tooltip");
      return R.get("show") && kl({
        el: P,
        componentModel: o,
        itemName: i,
        itemTooltipOption: R.option
      }), x.add(P), x.eachChild(function(L) {
        L.silent = !0;
      }), P.silent = !f, this.getContentGroup().add(x), Ks(x), x.__legendDataIndex = n, x;
    }, t.prototype.layoutInner = function(e, i, n, a, o, s) {
      var l = this.getContentGroup(), u = this.getSelectorGroup();
      An(e.get("orient"), l, e.get("itemGap"), n.width, n.height);
      var h = l.getBoundingRect(), f = [-h.x, -h.y];
      if (u.markRedraw(), l.markRedraw(), o) {
        An(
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
  }(ve)
);
function jR(r, t, e, i, n, a, o) {
  function s(g, m) {
    g.lineWidth === "auto" && (g.lineWidth = m.lineWidth > 0 ? 2 : 0), lc(g, function(y, _) {
      g[_] === "inherit" && (g[_] = m[_]);
    });
  }
  var l = t.getModel("itemStyle"), u = l.getItemStyle(), h = r.lastIndexOf("empty", 0) === 0 ? "fill" : "stroke", f = l.getShallow("decal");
  u.decal = !f || f === "inherit" ? i.decal : $f(f, o), u.fill === "inherit" && (u.fill = i[n]), u.stroke === "inherit" && (u.stroke = i[h]), u.opacity === "inherit" && (u.opacity = (n === "fill" ? i : e).opacity), s(u, i);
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
function JR(r) {
  var t = r.icon || "roundRect", e = De(t, 0, 0, r.itemWidth, r.itemHeight, r.itemStyle.fill, r.symbolKeepAspect);
  return e.setStyle(r.itemStyle), e.rotation = (r.iconRotate || 0) * Math.PI / 180, e.setOrigin([r.itemWidth / 2, r.itemHeight / 2]), t.indexOf("empty") > -1 && (e.style.stroke = e.style.fill, e.style.fill = "#fff", e.style.lineWidth = 2), e;
}
function ry(r, t, e, i) {
  hc(r, t, e, i), e.dispatchAction({
    type: "legendToggleSelect",
    name: r ?? t
  }), uc(r, t, e, i);
}
function Vb(r) {
  for (var t = r.getZr().storage.getDisplayList(), e, i = 0, n = t.length; i < n && !(e = t[i].states.emphasis); )
    i++;
  return e && e.hoverLayer;
}
function uc(r, t, e, i) {
  Vb(e) || e.dispatchAction({
    type: "highlight",
    seriesName: r,
    name: t,
    excludeSeriesId: i
  });
}
function hc(r, t, e, i) {
  Vb(e) || e.dispatchAction({
    type: "downplay",
    seriesName: r,
    name: t,
    excludeSeriesId: i
  });
}
function tk(r) {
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
function ma(r, t, e) {
  var i = r === "allSelect" || r === "inverseSelect", n = {}, a = [];
  e.eachComponent({
    mainType: "legend",
    query: t
  }, function(s) {
    i ? s[r]() : s[r](t.name), iy(s, n), a.push(s.componentIndex);
  });
  var o = {};
  return e.eachComponent("legend", function(s) {
    A(n, function(l, u) {
      s[l ? "select" : "unSelect"](u);
    }), iy(s, o);
  }), i ? {
    selected: o,
    // return legendIndex array to tell the developers which legends are allSelect / inverseSelect
    legendIndex: a
  } : {
    name: t.name,
    selected: o
  };
}
function iy(r, t) {
  var e = t || {};
  return A(r.getData(), function(i) {
    var n = i.get("name");
    if (!(n === `
` || n === "")) {
      var a = r.isSelected(n);
      Oi(e, n) ? e[n] = e[n] && a : e[n] = a;
    }
  }), e;
}
function ek(r) {
  r.registerAction("legendToggleSelect", "legendselectchanged", pt(ma, "toggleSelected")), r.registerAction("legendAllSelect", "legendselectall", pt(ma, "allSelect")), r.registerAction("legendInverseSelect", "legendinverseselect", pt(ma, "inverseSelect")), r.registerAction("legendSelect", "legendselected", pt(ma, "select")), r.registerAction("legendUnSelect", "legendunselected", pt(ma, "unSelect"));
}
function $b(r) {
  r.registerComponentModel(sc), r.registerComponentView(Fb), r.registerProcessor(r.PRIORITY.PROCESSOR.SERIES_FILTER, tk), r.registerSubTypeDefaulter("legend", function() {
    return "plain";
  }), ek(r);
}
var rk = (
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
      var a = xo(e);
      r.prototype.init.call(this, e, i, n), ny(this, e, a);
    }, t.prototype.mergeOption = function(e, i) {
      r.prototype.mergeOption.call(this, e, i), ny(this, this.option, e);
    }, t.type = "legend.scroll", t.defaultOption = Vn(sc.defaultOption, {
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
  }(sc)
);
function ny(r, t, e) {
  var i = r.getOrient(), n = [1, 1];
  n[i.index] = 0, Pn(t, e, {
    type: "box",
    ignoreSize: !!n
  });
}
var ay = St, zh = ["width", "height"], Fh = ["x", "y"], ik = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e.newlineDisabled = !0, e._currentIndex = 0, e;
    }
    return t.prototype.init = function() {
      r.prototype.init.call(this), this.group.add(this._containerGroup = new ay()), this._containerGroup.add(this.getContentGroup()), this.group.add(this._controllerGroup = new ay());
    }, t.prototype.resetInner = function() {
      r.prototype.resetInner.call(this), this._controllerGroup.removeAll(), this._containerGroup.removeClipPath(), this._containerGroup.__rectSize = null;
    }, t.prototype.renderInner = function(e, i, n, a, o, s, l) {
      var u = this;
      r.prototype.renderInner.call(this, e, i, n, a, o, s, l);
      var h = this._controllerGroup, f = i.get("pageIconSize", !0), v = B(f) ? f : [f, f];
      d("pagePrev", 0);
      var c = i.getModel("pageTextStyle");
      h.add(new It({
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
        var m = p + "DataIndex", y = Qc(i.get("pageIcons", !0)[i.getOrient().name][g], {
          // Buttons will be created in each render, so we do not need
          // to worry about avoiding using legendModel kept in scope.
          onclick: U(u._pageGo, u, m, i, a)
        }, {
          x: -v[0] / 2,
          y: -v[1] / 2,
          width: v[0],
          height: v[1]
        });
        y.name = p, h.add(y);
      }
    }, t.prototype.layoutInner = function(e, i, n, a, o, s) {
      var l = this.getSelectorGroup(), u = e.getOrient().index, h = zh[u], f = Fh[u], v = zh[1 - u], c = Fh[1 - u];
      o && An(
        // Buttons in selectorGroup always layout horizontally
        "horizontal",
        l,
        e.get("selectorItemGap", !0)
      );
      var d = e.get("selectorButtonGap", !0), p = l.getBoundingRect(), g = [-p.x, -p.y], m = q(n);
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
      An(e.get("orient"), h, e.get("itemGap"), a ? n.width : null, a ? null : n.height), An(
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
        S[o] = Math.max(n[o] - d[o] - _, 0), S[s] = x[s], f.setClipPath(new bt({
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
      return w.pageIndex != null && zt(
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
      A(["pagePrev", "pageNext"], function(h) {
        var f = h + "DataIndex", v = i[f] != null, c = n.childOfName(h);
        c && (c.setStyle("fill", v ? e.get("pageIconColor", !0) : e.get("pageIconInactiveColor", !0)), c.cursor = v ? "pointer" : "default");
      });
      var a = n.childOfName("pageText"), o = e.get("pageFormatter"), s = i.pageIndex, l = s != null ? s + 1 : 0, u = i.pageCount;
      a && o && a.setStyle("text", G(o) ? o.replace("{current}", l == null ? "" : l + "").replace("{total}", u == null ? "" : u + "") : o({
        current: l,
        total: u
      }));
    }, t.prototype._getPageInfo = function(e) {
      var i = e.get("scrollDataIndex", !0), n = this.getContentGroup(), a = this._containerGroup.__rectSize, o = e.getOrient().index, s = zh[o], l = Fh[o], u = this._findTargetItemIndex(i), h = n.children(), f = h[u], v = h.length, c = v ? 1 : 0, d = {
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
  }(Fb)
);
function nk(r) {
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
function ak(r) {
  Le($b), r.registerComponentModel(rk), r.registerComponentView(ik), nk(r);
}
function ok(r) {
  Le($b), Le(ak);
}
var sk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "dataZoom.inside", t.defaultOption = Vn(fl.defaultOption, {
      disabled: !1,
      zoomLock: !1,
      zoomOnMouseWheel: !0,
      moveOnMouseMove: !0,
      moveOnMouseWheel: !1,
      preventDefaultMouseMove: !0
    }), t;
  }(fl)
), Pv = _t();
function lk(r, t, e) {
  Pv(r).coordSysRecordMap.each(function(i) {
    var n = i.dataZoomInfoMap.get(t.uid);
    n && (n.getRange = e);
  });
}
function uk(r, t) {
  for (var e = Pv(r).coordSysRecordMap, i = e.keys(), n = 0; n < i.length; n++) {
    var a = i[n], o = e.get(a), s = o.dataZoomInfoMap;
    if (s) {
      var l = t.uid, u = s.get(l);
      u && (s.removeKey(l), s.keys().length || Hb(e, o));
    }
  }
}
function Hb(r, t) {
  if (t) {
    r.removeKey(t.model.uid);
    var e = t.controller;
    e && e.dispose();
  }
}
function hk(r, t) {
  var e = {
    model: t,
    containsPoint: pt(ck, t),
    dispatchAction: pt(fk, r),
    dataZoomInfoMap: null,
    controller: null
  }, i = e.controller = new DP(r.getZr());
  return A(["pan", "zoom", "scrollMove"], function(n) {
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
function fk(r, t) {
  r.isDisposed() || r.dispatchAction({
    type: "dataZoom",
    animation: {
      easing: "cubicOut",
      duration: 100
    },
    batch: t
  });
}
function ck(r, t, e, i) {
  return r.coordinateSystem.containPoint([e, i]);
}
function vk(r) {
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
function dk(r) {
  r.registerProcessor(r.PRIORITY.PROCESSOR.FILTER, function(t, e) {
    var i = Pv(e), n = i.coordSysRecordMap || (i.coordSysRecordMap = Q());
    n.each(function(a) {
      a.dataZoomInfoMap = null;
    }), t.eachComponent({
      mainType: "dataZoom",
      subType: "inside"
    }, function(a) {
      var o = Db(a);
      A(o.infoList, function(s) {
        var l = s.model.uid, u = n.get(l) || n.set(l, hk(e, s.model)), h = u.dataZoomInfoMap || (u.dataZoomInfoMap = Q());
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
        Hb(n, a);
        return;
      }
      var h = vk(l);
      o.enable(h.controlType, h.opt), o.setPointerChecker(a.containsPoint), Gl(a, "dispatchAction", s.model.get("throttle", !0), "fixRate");
    });
  });
}
var pk = (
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
      this.range = e.getPercentRange(), lk(n, e, {
        pan: U(Vh.pan, this),
        zoom: U(Vh.zoom, this),
        scrollMove: U(Vh.scrollMove, this)
      });
    }, t.prototype.dispose = function() {
      this._clear(), r.prototype.dispose.apply(this, arguments);
    }, t.prototype._clear = function() {
      uk(this.api, this.dataZoomModel), this.range = null;
    }, t.type = "dataZoom.inside", t;
  }(Lb)
), Vh = {
  zoom: function(r, t, e, i) {
    var n = this.range, a = n.slice(), o = r.axisModels[0];
    if (o) {
      var s = $h[t](null, [i.originX, i.originY], o, e, r), l = (s.signal > 0 ? s.pixelStart + s.pixelLength - s.pixel : s.pixel - s.pixelStart) / s.pixelLength * (a[1] - a[0]) + a[0], u = Math.max(1 / i.scale, 0);
      a[0] = (a[0] - l) * u + l, a[1] = (a[1] - l) * u + l;
      var h = this.dataZoomModel.findRepresentativeAxisProxy().getMinMaxSpan();
      if (wo(0, a, [0, 100], 0, h.minSpan, h.maxSpan), this.range = a, n[0] !== a[0] || n[1] !== a[1])
        return a;
    }
  },
  pan: oy(function(r, t, e, i, n, a) {
    var o = $h[i]([a.oldX, a.oldY], [a.newX, a.newY], t, n, e);
    return o.signal * (r[1] - r[0]) * o.pixel / o.pixelLength;
  }),
  scrollMove: oy(function(r, t, e, i, n, a) {
    var o = $h[i]([0, 0], [a.scrollDelta, a.scrollDelta], t, n, e);
    return o.signal * (r[1] - r[0]) * a.scrollDelta;
  })
};
function oy(r) {
  return function(t, e, i, n) {
    var a = this.range, o = a.slice(), s = t.axisModels[0];
    if (s) {
      var l = r(o, s, t, e, i, n);
      if (wo(l, o, [0, 100], "all"), this.range = o, a[0] !== o[0] || a[1] !== o[1])
        return o;
    }
  };
}
var $h = {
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
function gk(r) {
  Ib(r), r.registerComponentModel(sk), r.registerComponentView(pk), dk(r);
}
var mk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e;
    }
    return t.type = "dataZoom.slider", t.layoutMode = "box", t.defaultOption = Vn(fl.defaultOption, {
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
  }(fl)
), ya = bt, sy = 7, yk = 1, Hh = 30, _k = 7, _a = "horizontal", ly = "vertical", bk = 5, Sk = ["line", "bar", "candlestick", "scatter"], xk = {
  easing: "cubicOut",
  duration: 100,
  delay: 0
}, wk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._displayables = {}, e;
    }
    return t.prototype.init = function(e, i) {
      this.api = i, this._onBrush = U(this._onBrush, this), this._onBrushEnd = U(this._onBrushEnd, this);
    }, t.prototype.render = function(e, i, n, a) {
      if (r.prototype.render.apply(this, arguments), Gl(this, "_dispatchZoomAction", e.get("throttle"), "fixRate"), this._orient = e.getOrient(), e.get("show") === !1) {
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
      il(this, "_dispatchZoomAction");
      var e = this.api.getZr();
      e.off("mousemove", this._onBrush), e.off("mouseup", this._onBrushEnd);
    }, t.prototype._buildView = function() {
      var e = this.group;
      e.removeAll(), this._brushing = !1, this._displayables.brushRect = null, this._resetLocation(), this._resetInterval();
      var i = this._displayables.sliderGroup = new St();
      this._renderBackground(), this._renderHandle(), this._renderDataShadow(), e.add(i), this._positionGroup();
    }, t.prototype._resetLocation = function() {
      var e = this.dataZoomModel, i = this.api, n = e.get("brushSelect"), a = n ? _k : 0, o = this._findCoordRect(), s = {
        width: i.getWidth(),
        height: i.getHeight()
      }, l = this._orient === _a ? {
        // Why using 'right', because right should be used in vertical,
        // and it is better to be consistent for dealing with position param merge.
        right: s.width - o.x - o.width,
        top: s.height - Hh - sy - a,
        width: o.width,
        height: Hh
      } : {
        right: sy,
        top: o.y,
        width: Hh,
        height: o.height
      }, u = xo(e.option);
      A(["right", "top", "width", "height"], function(f) {
        u[f] === "ph" && (u[f] = l[f]);
      });
      var h = zi(u, s);
      this._location = {
        x: h.x,
        y: h.y
      }, this._size = [h.width, h.height], this._orient === ly && this._size.reverse();
    }, t.prototype._positionGroup = function() {
      var e = this.group, i = this._location, n = this._orient, a = this.dataZoomModel.getFirstTargetAxisModel(), o = a && a.get("inverse"), s = this._displayables.sliderGroup, l = (this._dataShadowInfo || {}).otherAxisInverse;
      s.attr(n === _a && !o ? {
        scaleY: l ? 1 : -1,
        scaleX: 1
      } : n === _a && o ? {
        scaleY: l ? 1 : -1,
        scaleX: -1
      } : n === ly && !o ? {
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
      n.add(new ya({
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
      var o = new ya({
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
        onclick: U(this._onClickPanel, this)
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
        o.each([l], function(C, D) {
          if (_ > 0 && D % _) {
            y += m;
            return;
          }
          var M = C == null || isNaN(C) || C === "", I = M ? 0 : xt(C, f, c, !0);
          M && !b && D ? (p.push([p[p.length - 1][0], 0]), g.push([g[g.length - 1][0], 0])) : !M && b && (p.push([y, 0]), g.push([y, 0])), p.push([y, I]), g.push([y, I]), y += m, b = M;
        }), u = this._shadowPolygonPts = p, h = this._shadowPolylinePts = g;
      }
      this._shadowData = o, this._shadowDim = l, this._shadowSize = [i[0], i[1]];
      var x = this.dataZoomModel;
      function S(C) {
        var D = x.getModel(C ? "selectedDataBackground" : "dataBackground"), M = new St(), I = new mo({
          shape: {
            points: u
          },
          segmentIgnoreThreshold: 1,
          style: D.getModel("areaStyle").getAreaStyle(),
          silent: !0,
          z2: -20
        }), P = new yo({
          shape: {
            points: h
          },
          segmentIgnoreThreshold: 1,
          style: D.getModel("lineStyle").getLineStyle(),
          silent: !0,
          z2: -19
        });
        return M.add(I), M.add(P), M;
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
          A(l, function(u) {
            if (!n && !(i !== !0 && st(Sk, u.get("type")) < 0)) {
              var h = a.getComponent(zr(o), s).axis, f = Mk(o), v, c = u.coordinateSystem;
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
      var e = this.group, i = this._displayables, n = i.handles = [null, null], a = i.handleLabels = [null, null], o = this._displayables.sliderGroup, s = this._size, l = this.dataZoomModel, u = this.api, h = l.get("borderRadius") || 0, f = l.get("brushSelect"), v = i.filler = new ya({
        silent: f,
        style: {
          fill: l.get("fillerColor")
        },
        textConfig: {
          position: "inside"
        }
      });
      o.add(v), o.add(new ya({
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
          lineWidth: yk,
          fill: "rgba(0,0,0,0)"
        }
      })), A([0, 1], function(_) {
        var b = l.get("handleIcon");
        !al[b] && b.indexOf("path://") < 0 && b.indexOf("image://") < 0 && (b = "path://" + b);
        var x = De(b, -1, 0, 2, 2, null, !0);
        x.attr({
          cursor: uy(this._orient),
          draggable: !0,
          drift: U(this._onDragMove, this, _),
          ondragend: U(this._onDragEnd, this),
          onmouseover: U(this._showDataInfo, this, !0),
          onmouseout: U(this._showDataInfo, this, !1),
          z2: 5
        });
        var S = x.getBoundingRect(), w = l.get("handleSize");
        this._handleHeight = wt(w, this._size[1]), this._handleWidth = S.width / S.height * this._handleHeight, x.setStyle(l.getModel("handleStyle").getItemStyle()), x.style.strokeNoScale = !0, x.rectHover = !0, x.ensureState("emphasis").style = l.getModel(["emphasis", "handleStyle"]).getItemStyle(), Ks(x);
        var T = l.get("handleColor");
        T != null && (x.style.fill = T), o.add(n[_] = x);
        var C = l.getModel("textStyle"), D = l.get("handleLabel") || {}, M = D.show || !1;
        e.add(a[_] = new It({
          silent: !0,
          invisible: !M,
          style: Ve(C, {
            x: 0,
            y: 0,
            text: "",
            verticalAlign: "middle",
            align: "center",
            fill: C.getTextColor(),
            font: C.getFont()
          }),
          z2: 10
        }));
      }, this);
      var c = v;
      if (f) {
        var d = wt(l.get("moveHandleSize"), s[1]), p = i.moveHandle = new bt({
          style: l.getModel("moveHandleStyle").getItemStyle(),
          silent: !0,
          shape: {
            r: [0, 0, 2, 2],
            y: s[1] - 0.5,
            height: d
          }
        }), g = d * 0.8, m = i.moveHandleIcon = De(l.get("moveHandleIcon"), -g / 2, -g / 2, g, g, "#fff", !0);
        m.silent = !0, m.y = s[1] + d / 2 - 0.5, p.ensureState("emphasis").style = l.getModel(["emphasis", "moveHandleStyle"]).getItemStyle();
        var y = Math.min(s[1] / 2, Math.max(d, 10));
        c = i.moveZone = new bt({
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
        cursor: uy(this._orient),
        drift: U(this._onDragMove, this, "all"),
        ondragstart: U(this._showDataInfo, this, !0),
        ondragend: U(this._onDragEnd, this),
        onmouseover: U(this._showDataInfo, this, !0),
        onmouseout: U(this._showDataInfo, this, !1)
      });
    }, t.prototype._resetInterval = function() {
      var e = this._range = this.dataZoomModel.getPercentRange(), i = this._getViewExtent();
      this._handleEnds = [xt(e[0], [0, 100], i, !0), xt(e[1], [0, 100], i, !0)];
    }, t.prototype._updateInterval = function(e, i) {
      var n = this.dataZoomModel, a = this._handleEnds, o = this._getViewExtent(), s = n.findRepresentativeAxisProxy().getMinMaxSpan(), l = [0, 100];
      wo(i, a, o, n.get("zoomLock") ? "all" : e, s.minSpan != null ? xt(s.minSpan, l, o, !0) : null, s.maxSpan != null ? xt(s.maxSpan, l, o, !0) : null);
      var u = this._range, h = this._range = bi([xt(a[0], o, l, !0), xt(a[1], o, l, !0)]);
      return !u || u[0] !== h[0] || u[1] !== h[1];
    }, t.prototype._updateView = function(e) {
      var i = this._displayables, n = this._handleEnds, a = bi(n.slice()), o = this._size;
      A([0, 1], function(c) {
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
        v || (v = new bt(), f.setClipPath(v)), v.setShape({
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
      var v = bi(this._handleEnds.slice());
      c.call(this, 0), c.call(this, 1);
      function c(d) {
        var p = za(n.handles[d].parent, this.group), g = Kc(d === 0 ? "right" : "left", p), m = this._handleWidth / 2 + bk, y = $r([v[d] + (d === 0 ? -m : m), this._size[1] / 2], p);
        a[d].setStyle({
          x: y[0],
          y: y[1],
          verticalAlign: o === _a ? "middle" : g,
          align: o === _a ? g : "center",
          text: s[d]
        });
      }
    }, t.prototype._formatLabel = function(e, i) {
      var n = this.dataZoomModel, a = n.get("labelFormatter"), o = n.get("labelPrecision");
      (o == null || o === "auto") && (o = i.getPixelPrecision());
      var s = e == null || isNaN(e) ? "" : i.type === "category" || i.type === "time" ? i.scale.getLabel({
        value: Math.round(e)
      }) : e.toFixed(Math.min(o, 20));
      return X(a) ? a(e, s) : G(a) ? a.replace("{value}", s) : s;
    }, t.prototype._showDataInfo = function(e) {
      var i = this.dataZoomModel.get("handleLabel") || {}, n = i.show || !1, a = this.dataZoomModel.getModel(["emphasis", "handleLabel"]), o = a.get("show") || !1, s = e || this._dragging ? o : n, l = this._displayables, u = l.handleLabels;
      u[0].attr("invisible", !s), u[1].attr("invisible", !s), l.moveHandle && this.api[s ? "enterEmphasis" : "leaveEmphasis"](l.moveHandle, 1);
    }, t.prototype._onDragMove = function(e, i, n, a) {
      this._dragging = !0, gr(a.event);
      var o = this._displayables.sliderGroup.getLocalTransform(), s = $r([i, n], o, !0), l = this._updateInterval(e, s[0]), u = this.dataZoomModel.get("realtime");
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
      this._brushStart = new it(i, n), this._brushing = !0, this._brushStartTime = +/* @__PURE__ */ new Date();
    }, t.prototype._onBrushEnd = function(e) {
      if (this._brushing) {
        var i = this._displayables.brushRect;
        if (this._brushing = !1, !!i) {
          i.attr("ignore", !0);
          var n = i.shape, a = +/* @__PURE__ */ new Date();
          if (!(a - this._brushStartTime < 200 && Math.abs(n.width) < 5)) {
            var o = this._getViewExtent(), s = [0, 100];
            this._range = bi([xt(n.x, o, s, !0), xt(n.x + n.width, o, s, !0)]), this._handleEnds = [n.x, n.x + n.width], this._updateView(), this._dispatchZoomAction(!1);
          }
        }
      }
    }, t.prototype._onBrush = function(e) {
      this._brushing && (gr(e.event), this._updateBrushRect(e.offsetX, e.offsetY));
    }, t.prototype._updateBrushRect = function(e, i) {
      var n = this._displayables, a = this.dataZoomModel, o = n.brushRect;
      o || (o = n.brushRect = new ya({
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
        animation: e ? xk : null,
        start: i[0],
        end: i[1]
      });
    }, t.prototype._findCoordRect = function() {
      var e, i = Db(this.dataZoomModel).infoList;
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
  }(Lb)
);
function Mk(r) {
  var t = {
    x: "y",
    y: "x",
    radius: "angle",
    angle: "radius"
  };
  return t[r];
}
function uy(r) {
  return r === "vertical" ? "ns-resize" : "ew-resize";
}
function Tk(r) {
  r.registerComponentModel(mk), r.registerComponentView(wk), Ib(r);
}
function Ck(r) {
  Le(gk), Le(Tk);
}
var Gb = {
  /**
   * @public
   */
  get: function(r, t, e) {
    var i = q((Ak[r] || {})[t]);
    return e && B(i) ? i[i.length - 1] : i;
  }
}, Ak = {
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
}, hy = Yt.mapVisual, Dk = Yt.eachVisual, Lk = B, fy = A, Ik = bi, Pk = xt, vl = (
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
      !i && NR(n, e, this.replacableOptionKeys), this.textStyleModel = this.getModel("textStyle"), this.resetItemSize(), this.completeVisualOption();
    }, t.prototype.resetVisual = function(e) {
      var i = this.stateList;
      e = U(e, this), this.controllerVisuals = Jm(this.option.controller, i, e), this.targetVisuals = Jm(this.option.target, i, e);
    }, t.prototype.getItemSymbol = function() {
      return null;
    }, t.prototype.getTargetSeriesIndices = function() {
      var e = this.option.seriesIndex, i = [];
      return e == null || e === "all" ? this.ecModel.eachSeries(function(n, a) {
        i.push(a);
      }) : i = Bt(e), i;
    }, t.prototype.eachTargetSeries = function(e, i) {
      A(this.getTargetSeriesIndices(), function(n) {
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
      n = n || ["<", ">"], B(e) && (e = e.slice(), u = !0);
      var h = i ? e : u ? [f(e[0]), f(e[1])] : f(e);
      if (G(l))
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
      var e = this.option, i = Ik([e.min, e.max]);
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
      ot(a, n), ot(o, n);
      var s = this.isCategory();
      l.call(this, a), l.call(this, o), u.call(this, a, "inRange", "outOfRange"), h.call(this, o);
      function l(f) {
        Lk(i.color) && !f.inRange && (f.inRange = {
          color: i.color.slice().reverse()
        }), f.inRange = f.inRange || {
          color: e.get("gradientColor")
        };
      }
      function u(f, v, c) {
        var d = f[v], p = f[c];
        d && !p && (p = f[c] = {}, fy(d, function(g, m) {
          if (Yt.isValidType(m)) {
            var y = Gb.get(m, "inactive", s);
            y != null && (p[m] = y, m === "color" && !p.hasOwnProperty("opacity") && !p.hasOwnProperty("colorAlpha") && (p.opacity = [0, 0]));
          }
        }));
      }
      function h(f) {
        var v = (f.inRange || {}).symbol || (f.outOfRange || {}).symbol, c = (f.inRange || {}).symbolSize || (f.outOfRange || {}).symbolSize, d = this.get("inactiveColor"), p = this.getItemSymbol(), g = p || "roundRect";
        fy(this.stateList, function(m) {
          var y = this.itemSize, _ = f[m];
          _ || (_ = f[m] = {
            color: s ? d : [d]
          }), _.symbol == null && (_.symbol = v && q(v) || (s ? g : [g])), _.symbolSize == null && (_.symbolSize = c && q(c) || (s ? y[0] : [y[0], y[0]])), _.symbol = hy(_.symbol, function(S) {
            return S === "none" ? g : S;
          });
          var b = _.symbolSize;
          if (b != null) {
            var x = -1 / 0;
            Dk(b, function(S) {
              S > x && (x = S);
            }), _.symbolSize = hy(b, function(S) {
              return Pk(S, [0, x], [0, y[0]], !0);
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
  }(ct)
), cy = [20, 140], Rk = (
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
      (e[0] == null || isNaN(e[0])) && (e[0] = cy[0]), (e[1] == null || isNaN(e[1])) && (e[1] = cy[1]);
    }, t.prototype._resetRange = function() {
      var e = this.getExtent(), i = this.option.range;
      !i || i.auto ? (e.auto = 1, this.option.range = e) : B(i) && (i[0] > i[1] && i.reverse(), i[0] = Math.max(i[0], e[0]), i[1] = Math.min(i[1], e[1]));
    }, t.prototype.completeVisualOption = function() {
      r.prototype.completeVisualOption.apply(this, arguments), A(this.stateList, function(e) {
        var i = this.option.controller[e].symbolSize;
        i && i[0] !== i[1] && (i[0] = i[1] / 3);
      }, this);
    }, t.prototype.setSelected = function(e) {
      this.option.range = e.slice(), this._resetRange();
    }, t.prototype.getSelected = function() {
      var e = this.getExtent(), i = bi((this.get("range") || []).slice());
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
      var i = vy(this, "outOfRange", this.getExtent()), n = vy(this, "inRange", this.option.range.slice()), a = [];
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
    }, t.type = "visualMap.continuous", t.defaultOption = Vn(vl.defaultOption, {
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
  }(vl)
);
function vy(r, t, e) {
  if (e[0] === e[1])
    return e.slice();
  for (var i = 200, n = (e[1] - e[0]) / i, a = e[0], o = [], s = 0; s <= i && a < e[1]; s++)
    o.push(a), a += n;
  return o.push(e[1]), o;
}
var Wb = (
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
      var i = this.visualMapModel, n = So(i.get("padding") || 0), a = e.getBoundingRect();
      e.add(new bt({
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
      var f = o.controllerVisuals[a || o.getValueState(e)], v = Yt.prepareVisualTypes(f);
      return A(v, function(c) {
        var d = f[c];
        n.convertOpacityToAlpha && c === "opacity" && (c = "colorAlpha", d = f.__alphaForOpacity), Yt.dependsOn(c, i) && d && d.applyVisual(e, u, h);
      }), s[i];
    }, t.prototype.positionGroup = function(e) {
      var i = this.visualMapModel, n = this.api;
      YC(e, i.getBoxLayoutParams(), {
        width: n.getWidth(),
        height: n.getHeight()
      });
    }, t.prototype.doRender = function(e, i, n, a) {
    }, t.type = "visualMap", t;
  }(ve)
), dy = [["left", "right", "width"], ["top", "bottom", "height"]];
function Ub(r, t, e) {
  var i = r.option, n = i.align;
  if (n != null && n !== "auto")
    return n;
  for (var a = {
    width: t.getWidth(),
    height: t.getHeight()
  }, o = i.orient === "horizontal" ? 1 : 0, s = dy[o], l = [0, null, 10], u = {}, h = 0; h < 3; h++)
    u[dy[1 - o][h]] = l[h], u[s[h]] = h === 2 ? e[0] : i[s[h]];
  var f = [["x", "width", 3], ["y", "height", 0]][o], v = zi(u, a, i.padding);
  return s[(v.margin[f[2]] || 0) + v[f[0]] + v[f[1]] * 0.5 < a[f[1]] * 0.5 ? 0 : 1];
}
function Es(r, t) {
  return A(r || [], function(e) {
    e.dataIndex != null && (e.dataIndexInside = e.dataIndex, e.dataIndex = null), e.highlightKey = "visualMap" + (t ? t.componentIndex : "");
  }), r;
}
var Ke = xt, kk = A, py = Math.min, Gh = Math.max, Ek = 12, Ok = 6, Nk = (
  /** @class */
  function(r) {
    O(t, r);
    function t() {
      var e = r !== null && r.apply(this, arguments) || this;
      return e.type = t.type, e._shapes = {}, e._dataInterval = [], e._handleEnds = [], e._hoverLinkDataIndices = [], e;
    }
    return t.prototype.init = function(e, i) {
      r.prototype.init.call(this, e, i), this._hoverLinkFromSeriesMouseOver = U(this._hoverLinkFromSeriesMouseOver, this), this._hideIndicator = U(this._hideIndicator, this);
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
        this.group.add(new It({
          style: Ve(c, {
            x: h[0],
            y: h[1],
            verticalAlign: v === "horizontal" ? "middle" : f,
            align: v === "horizontal" ? f : "center",
            text: a
          })
        }));
      }
    }, t.prototype._renderBar = function(e) {
      var i = this.visualMapModel, n = this._shapes, a = i.itemSize, o = this._orient, s = this._useHandle, l = Ub(i, this.api, a), u = n.mainGroup = this._createBarGroup(l), h = new St();
      u.add(h), h.add(n.outOfRange = gy()), h.add(n.inRange = gy(null, s ? yy(this._orient) : null, U(this._dragHandle, this, "all", !1), U(this._dragHandle, this, "all", !0))), h.setClipPath(new bt({
        shape: {
          x: 0,
          y: 0,
          width: a[0],
          height: a[1],
          r: 3
        }
      }));
      var f = i.textStyleModel.getTextRect("国"), v = Gh(f.width, f.height);
      s && (n.handleThumbs = [], n.handleLabels = [], n.handleLabelPoints = [], this._createHandle(i, u, 0, a, v, o), this._createHandle(i, u, 1, a, v, o)), this._createIndicator(i, u, a, v, o), e.add(u);
    }, t.prototype._createHandle = function(e, i, n, a, o, s) {
      var l = U(this._dragHandle, this, n, !1), u = U(this._dragHandle, this, n, !0), h = rr(e.get("handleSize"), a[0]), f = De(e.get("handleIcon"), -h / 2, -h / 2, h, h, null, !0), v = yy(this._orient);
      f.attr({
        cursor: v,
        draggable: !0,
        drift: l,
        ondragend: u,
        onmousemove: function(m) {
          gr(m.event);
        }
      }), f.x = a[0] / 2, f.useStyle(e.getModel("handleStyle").getItemStyle()), f.setStyle({
        strokeNoScale: !0,
        strokeFirst: !0
      }), f.style.lineWidth *= 2, f.ensureState("emphasis").style = e.getModel(["emphasis", "handleStyle"]).getItemStyle(), Wc(f, !0), i.add(f);
      var c = this.visualMapModel.textStyleModel, d = new It({
        cursor: v,
        draggable: !0,
        drift: l,
        onmousemove: function(m) {
          gr(m.event);
        },
        ondragend: u,
        style: Ve(c, {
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
      var s = rr(e.get("indicatorSize"), n[0]), l = De(e.get("indicatorIcon"), -s / 2, -s / 2, s, s, null, !0);
      l.attr({
        cursor: "move",
        invisible: !0,
        silent: !0,
        x: n[0] / 2
      });
      var u = e.getModel("indicatorStyle").getItemStyle();
      if (l instanceof _r) {
        var h = l.style;
        l.useStyle(N({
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
      var f = this.visualMapModel.textStyleModel, v = new It({
        silent: !0,
        invisible: !0,
        style: Ve(f, {
          x: 0,
          y: 0,
          text: ""
        })
      });
      this.group.add(v);
      var c = [(o === "horizontal" ? a / 2 : Ok) + n[0] / 2, 0], d = this._shapes;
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
        }), i ? !this._hovering && this._clearHoverLinkToSeries() : my(this.visualMapModel) && this._doHoverLinkToSeries(this._handleEnds[e], !1);
      }
    }, t.prototype._resetInterval = function() {
      var e = this.visualMapModel, i = this._dataInterval = e.getSelected(), n = e.getExtent(), a = [0, e.itemSize[1]];
      this._handleEnds = [Ke(i[0], n, a, !0), Ke(i[1], n, a, !0)];
    }, t.prototype._updateInterval = function(e, i) {
      i = i || 0;
      var n = this.visualMapModel, a = this._handleEnds, o = [0, n.itemSize[1]];
      wo(
        i,
        a,
        o,
        e,
        // cross is forbidden
        0
      );
      var s = n.getExtent();
      this._dataInterval = [Ke(a[0], o, s, !0), Ke(a[1], o, s, !0)];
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
        barColor: new Xc(0, 0, 0, 1, s),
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
      return new St(i === "horizontal" && !n ? {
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
        kk([0, 1], function(f) {
          var v = o[f];
          v.setStyle("fill", i.handlesColor[f]), v.y = e[f];
          var c = Ke(e[f], [0, l[1]], u, !0), d = this.getControllerVisual(c, "symbolSize");
          v.scaleX = v.scaleY = d / l[0], v.x = l[0] - d / 2;
          var p = $r(n.handleLabelPoints[f], za(v, this.group));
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
        }, c = this.getControllerVisual(e, "color", v), d = this.getControllerVisual(e, "symbolSize"), p = Ke(e, s, u, !0), g = l[0] - d / 2, m = {
          x: f.x,
          y: f.y
        };
        f.y = p, f.x = g;
        var y = $r(h.indicatorLabelPoint, za(f, this.group)), _ = h.indicatorLabel;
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
          var C = {
            duration: 100,
            easing: "cubicInOut",
            additive: !0
          };
          f.x = m.x, f.y = m.y, f.animateTo(w, C), _.animateTo(T, C);
        } else
          f.attr(w), _.attr(T);
        this._firstShowIndicator = !1;
        var D = this._shapes.handleLabels;
        if (D)
          for (var M = 0; M < D.length; M++)
            this.api.enterBlur(D[M]);
      }
    }, t.prototype._enableHoverLinkToSeries = function() {
      var e = this;
      this._shapes.mainGroup.on("mousemove", function(i) {
        if (e._hovering = !0, !e._dragging) {
          var n = e.visualMapModel.itemSize, a = e._applyTransform([i.offsetX, i.offsetY], e._shapes.mainGroup, !0, !0);
          a[1] = py(Gh(0, a[1]), n[1]), e._doHoverLinkToSeries(a[1], 0 <= a[0] && a[0] <= n[0]);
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
        e = py(Gh(o[0], e), o[1]);
        var l = Bk(n, s, o), u = [e - l, e + l], h = Ke(e, o, s, !0), f = [Ke(u[0], o, s, !0), Ke(u[1], o, s, !0)];
        u[0] < o[0] && (f[0] = -1 / 0), u[1] > o[1] && (f[1] = 1 / 0), i && (f[0] === -1 / 0 ? this._showIndicator(h, f[1], "< ", l) : f[1] === 1 / 0 ? this._showIndicator(h, f[0], "> ", l) : this._showIndicator(h, h, "≈ ", l));
        var v = this._hoverLinkDataIndices, c = [];
        (i || my(n)) && (c = this._hoverLinkDataIndices = n.findTargetDataIndices(f));
        var d = uM(v, c);
        this._dispatchHighDown("downplay", Es(d[0], n)), this._dispatchHighDown("highlight", Es(d[1], n));
      }
    }, t.prototype._hoverLinkFromSeriesMouseOver = function(e) {
      var i;
      if (gn(e.target, function(l) {
        var u = at(l);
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
      this._dispatchHighDown("downplay", Es(e, this.visualMapModel)), e.length = 0;
    }, t.prototype._clearHoverLinkFromSeries = function() {
      this._hideIndicator();
      var e = this.api.getZr();
      e.off("mouseover", this._hoverLinkFromSeriesMouseOver), e.off("mouseout", this._hideIndicator);
    }, t.prototype._applyTransform = function(e, i, n, a) {
      var o = za(i, a ? null : this.group);
      return B(e) ? $r(e, o, n) : Kc(e, o, n);
    }, t.prototype._dispatchHighDown = function(e, i) {
      i && i.length && this.api.dispatchAction({
        type: e,
        batch: i
      });
    }, t.prototype.dispose = function() {
      this._clearHoverLinkFromSeries(), this._clearHoverLinkToSeries();
    }, t.type = "visualMap.continuous", t;
  }(Wb)
);
function gy(r, t, e, i) {
  return new mo({
    shape: {
      points: r
    },
    draggable: !!e,
    cursor: t,
    drift: e,
    onmousemove: function(n) {
      gr(n.event);
    },
    ondragend: i
  });
}
function Bk(r, t, e) {
  var i = Ek / 2, n = r.get("hoverLinkDataSize");
  return n && (i = Ke(n, t, e, !0) / 2), i;
}
function my(r) {
  var t = r.get("hoverLinkOnHandle");
  return !!(t ?? r.get("realtime"));
}
function yy(r) {
  return r === "vertical" ? "ns-resize" : "ew-resize";
}
var zk = {
  type: "selectDataRange",
  event: "dataRangeSelected",
  // FIXME use updateView appears wrong
  update: "update"
}, Fk = function(r, t) {
  t.eachComponent({
    mainType: "visualMap",
    query: r
  }, function(e) {
    e.setSelected(r.selected);
  });
}, Vk = [
  {
    createOnAllSeries: !0,
    reset: function(r, t) {
      var e = [];
      return t.eachComponent("visualMap", function(i) {
        var n = r.pipelineContext;
        !i.isTargetSeries(r) || n && n.large || e.push(BR(i.stateList, i.targetVisuals, U(i.getValueState, i), i.getDataDimensionIndex(r.getData())));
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
          var a = n.getVisualMeta(U($k, null, r, n)) || {
            stops: [],
            outerColors: []
          }, o = n.getDataDimensionIndex(e);
          o >= 0 && (a.dimension = o, i.push(a));
        }
      }), r.getData().setVisual("visualMeta", i);
    }
  }
];
function $k(r, t, e, i) {
  for (var n = t.targetVisuals[i], a = Yt.prepareVisualTypes(n), o = {
    color: Wl(r.getData(), "color")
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
var _y = A;
function Hk(r) {
  var t = r && r.visualMap;
  B(t) || (t = t ? [t] : []), _y(t, function(e) {
    if (e) {
      sn(e, "splitList") && !sn(e, "pieces") && (e.pieces = e.splitList, delete e.splitList);
      var i = e.pieces;
      i && B(i) && _y(i, function(n) {
        Y(n) && (sn(n, "start") && !sn(n, "min") && (n.min = n.start), sn(n, "end") && !sn(n, "max") && (n.max = n.end));
      });
    }
  });
}
function sn(r, t) {
  return r && r.hasOwnProperty && r.hasOwnProperty(t);
}
var by = !1;
function Yb(r) {
  by || (by = !0, r.registerSubTypeDefaulter("visualMap", function(t) {
    return !t.categories && (!(t.pieces ? t.pieces.length > 0 : t.splitNumber > 0) || t.calculable) ? "continuous" : "piecewise";
  }), r.registerAction(zk, Fk), A(Vk, function(t) {
    r.registerVisual(r.PRIORITY.VISUAL.COMPONENT, t);
  }), r.registerPreprocessor(Hk));
}
function Gk(r) {
  r.registerComponentModel(Rk), r.registerComponentView(Nk), Yb(r);
}
var Wk = (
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
      this._pieceList = [], Uk[this._mode].call(this, this._pieceList), this._resetSelected(e, i);
      var a = this.option.categories;
      this.resetVisual(function(o, s) {
        n === "categories" ? (o.mappingMethod = "category", o.categories = q(a)) : (o.dataExtent = this.getExtent(), o.mappingMethod = "piecewise", o.pieceList = W(this._pieceList, function(l) {
          return l = q(l), s !== "inRange" && (l.visual = null), l;
        }));
      });
    }, t.prototype.completeVisualOption = function() {
      var e = this.option, i = {}, n = Yt.listVisualTypes(), a = this.isCategory();
      A(e.pieces, function(s) {
        A(n, function(l) {
          s.hasOwnProperty(l) && (i[l] = 1);
        });
      }), A(i, function(s, l) {
        var u = !1;
        A(this.stateList, function(h) {
          u = u || o(e, h, l) || o(e.target, h, l);
        }, this), !u && A(this.stateList, function(h) {
          (e[h] || (e[h] = {}))[l] = Gb.get(l, h === "inRange" ? "active" : "inactive", a);
        });
      }, this);
      function o(s, l, u) {
        return s && s[l] && s[l].hasOwnProperty(u);
      }
      r.prototype.completeVisualOption.apply(this, arguments);
    }, t.prototype._resetSelected = function(e, i) {
      var n = this.option, a = this._pieceList, o = (i ? n : e).selected || {};
      if (n.selected = o, A(a, function(l, u) {
        var h = this.getSelectedMapKey(l);
        o.hasOwnProperty(h) || (o[h] = !0);
      }, this), n.selectedMode === "single") {
        var s = !1;
        A(a, function(l, u) {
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
      this.option.selected = q(e);
    }, t.prototype.getValueState = function(e) {
      var i = Yt.findPieceIndex(e, this._pieceList);
      return i != null && this.option.selected[this.getSelectedMapKey(this._pieceList[i])] ? "inRange" : "outOfRange";
    }, t.prototype.findTargetDataIndices = function(e) {
      var i = [], n = this._pieceList;
      return this.eachTargetSeries(function(a) {
        var o = [], s = a.getData();
        s.each(this.getDataDimensionIndex(s), function(l, u) {
          var h = Yt.findPieceIndex(l, n);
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
      return A(s, function(h) {
        var f = h.interval;
        f && (f[0] > u && o([u, f[0]], "outOfRange"), o(f.slice()), u = f[1]);
      }, this), {
        stops: i,
        outerColors: n
      };
    }, t.type = "visualMap.piecewise", t.defaultOption = Vn(vl.defaultOption, {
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
  }(vl)
), Uk = {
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
    }), Fd(r), A(r, function(u, h) {
      u.index = h, u.text = this.formatValueText(u.interval);
    }, this);
  },
  categories: function(r) {
    var t = this.option;
    A(t.categories, function(e) {
      r.push({
        text: this.formatValueText(e, !0),
        value: e
      });
    }, this), Sy(t, r);
  },
  pieces: function(r) {
    var t = this.option;
    A(t.pieces, function(e, i) {
      Y(e) || (e = {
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
      n.visual = Yt.retrieveVisuals(e), r.push(n);
    }, this), Sy(t, r), Fd(r), A(r, function(e) {
      var i = e.close, n = [["<", "≤"][i[1]], [">", "≥"][i[0]]];
      e.text = e.text || this.formatValueText(e.value != null ? e.value : e.interval, !1, n);
    }, this);
  }
};
function Sy(r, t) {
  var e = r.inverse;
  (r.orient === "vertical" ? !e : e) && t.reverse();
}
var Yk = (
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
      var i = this.visualMapModel, n = i.get("textGap"), a = i.textStyleModel, o = a.getFont(), s = a.getTextColor(), l = this._getItemAlign(), u = i.itemSize, h = this._getViewData(), f = h.endsText, v = Ei(i.get("showLabel", !0), !f), c = !i.get("selectedMode");
      f && this._renderEndsText(e, f[0], u, v, l), A(h.viewPieceList, function(d) {
        var p = d.piece, g = new St();
        g.onclick = U(this._onItemClick, this, p), this._enableHoverLink(g, d.indexInModelPieceList);
        var m = i.getRepresentValue(p);
        if (this._createItemSymbol(g, m, [0, 0, u[0], u[1]], c), v) {
          var y = this.visualMapModel.getValueState(m);
          g.add(new It({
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
      }, this), f && this._renderEndsText(e, f[1], u, v, l), An(i.get("orient"), e, i.get("itemGap")), this.renderBackground(e), this.positionGroup(e);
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
          batch: Es(s.findTargetDataIndices(i), s)
        });
      };
    }, t.prototype._getItemAlign = function() {
      var e = this.visualMapModel, i = e.option;
      if (i.orient === "vertical")
        return Ub(e, this.api, e.itemSize);
      var n = i.align;
      return (!n || n === "auto") && (n = "left"), n;
    }, t.prototype._renderEndsText = function(e, i, n, a, o) {
      if (i) {
        var s = new St(), l = this.visualMapModel.textStyleModel;
        s.add(new It({
          style: Ve(l, {
            x: a ? o === "right" ? n[0] : 0 : n[0] / 2,
            y: n[1] / 2,
            verticalAlign: "middle",
            align: a ? o : "center",
            text: i
          })
        })), e.add(s);
      }
    }, t.prototype._getViewData = function() {
      var e = this.visualMapModel, i = W(e.getPieceList(), function(s, l) {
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
      var o = De(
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
        var o = q(n.selected), s = i.getSelectedMapKey(e);
        a === "single" || a === !0 ? (o[s] = !0, A(o, function(l, u) {
          o[u] = u === s;
        })) : o[s] = !o[s], this.api.dispatchAction({
          type: "selectDataRange",
          from: this.uid,
          visualMapId: this.visualMapModel.id,
          selected: o
        });
      }
    }, t.type = "visualMap.piecewise", t;
  }(Wb)
);
function Xk(r) {
  r.registerComponentModel(Wk), r.registerComponentView(Yk), Yb(r);
}
function Zk(r) {
  Le(Gk), Le(Xk);
}
function xy(r, t, e) {
  var i = En.createCanvas(), n = t.getWidth(), a = t.getHeight(), o = i.style;
  return o && (o.position = "absolute", o.left = "0", o.top = "0", o.width = n + "px", o.height = a + "px", i.setAttribute("data-zr-dom-id", r)), i.width = n * e, i.height = a * e, i;
}
var Wh = function(r) {
  O(t, r);
  function t(e, i, n) {
    var a = r.call(this) || this;
    a.motionBlur = !1, a.lastFrameAlpha = 0.7, a.dpr = 1, a.virtual = !1, a.config = {}, a.incremental = !1, a.zlevel = 0, a.maxRepaintRectCount = 5, a.__dirty = !0, a.__firstTimePaint = !0, a.__used = !1, a.__drawIndex = 0, a.__startIndex = 0, a.__endIndex = 0, a.__prevStartIndex = null, a.__prevEndIndex = null;
    var o;
    n = n || Ws, typeof e == "string" ? o = xy(e, i, n) : Y(e) && (o = e, e = o.id), a.id = e, a.dom = o;
    var s = o.style;
    return s && (t0(o), o.onselectstart = function() {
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
    this.domBack = xy("back-" + this.id, this.painter, e), this.ctxBack = this.domBack.getContext("2d"), e !== 1 && this.ctxBack.scale(e, e);
  }, t.prototype.createRepaintRects = function(e, i, n, a) {
    if (this.__firstTimePaint)
      return this.__firstTimePaint = !1, null;
    var o = [], s = this.maxRepaintRectCount, l = !1, u = new ut(0, 0, 0, 0);
    function h(y) {
      if (!(!y.isFinite() || y.isZero()))
        if (o.length === 0) {
          var _ = new ut(0, 0, 0, 0);
          _.copy(y), o.push(_);
        } else {
          for (var b = !1, x = 1 / 0, S = 0, w = 0; w < o.length; ++w) {
            var T = o[w];
            if (T.intersect(y)) {
              var C = new ut(0, 0, 0, 0);
              C.copy(T), C.union(y), o[w] = C, b = !0;
              break;
            } else if (l) {
              u.copy(y), u.union(T);
              var D = y.width * y.height, M = T.width * T.height, I = u.width * u.height, P = I - D - M;
              P < x && (x = P, S = w);
            }
          }
          if (l && (o[S].union(y), b = !0), !b) {
            var _ = new ut(0, 0, 0, 0);
            _.copy(y), o.push(_);
          }
          l || (l = o.length >= s);
        }
    }
    for (var f = this.__startIndex; f < this.__endIndex; ++f) {
      var v = e[f];
      if (v) {
        var c = v.shouldBePainted(n, a, !0, !0), d = v.__isRendered && (v.__dirty & he || !c) ? v.getPrevPaintRect() : null;
        d && h(d);
        var p = c && (v.__dirty & he || !v.__isRendered) ? v.getPaintRect() : null;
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
        if (_l(i)) {
          var b = i.global || i.__width === m && i.__height === y;
          _ = b && i.__canvasGradient || Ff(o, i, {
            x: 0,
            y: 0,
            width: m,
            height: y
          }), i.__canvasGradient = _, i.__width = m, i.__height = y;
        } else Dx(i) && (i.scaleX = i.scaleX || f, i.scaleY = i.scaleY || f, _ = Vf(o, i, {
          dirty: function() {
            v.setUnpainted(), v.painter.refresh();
          }
        }));
        o.save(), o.fillStyle = _ || i, o.fillRect(p, g, m, y), o.restore();
      }
      u && (o.save(), o.globalAlpha = h, o.drawImage(c, p, g, m, y), o.restore());
    }
    !n || u ? d(0, 0, s, l) : n.length && A(n, function(p) {
      d(p.x * f, p.y * f, p.width * f, p.height * f);
    });
  }, t;
}(Ge), wy = 1e5, pi = 314159, ys = 0.01, qk = 1e-3;
function Kk(r) {
  return r ? r.__builtin__ ? !0 : !(typeof r.resize != "function" || typeof r.refresh != "function") : !1;
}
function Qk(r, t) {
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
var jk = function() {
  function r(t, e, i, n) {
    this.type = "canvas", this._zlevelList = [], this._prevDisplayList = [], this._layers = {}, this._layerConfig = {}, this._needsManuallyCompositing = !1, this.type = "canvas";
    var a = !t.nodeName || t.nodeName.toUpperCase() === "CANVAS";
    this._opts = i = N({}, i || {}), this.dpr = i.devicePixelRatio || Ws, this._singleCanvas = a, this.root = t;
    var o = t.style;
    o && (t0(t), t.innerHTML = ""), this.storage = e;
    var s = this._zlevelList;
    this._prevDisplayList = [];
    var l = this._layers;
    if (a) {
      var h = t, f = h.width, v = h.height;
      i.width != null && (f = i.width), i.height != null && (v = i.height), this.dpr = i.devicePixelRatio || 1, h.width = f * this.dpr, h.height = v * this.dpr, this._width = f, this._height = v;
      var c = new Wh(h, this, this.dpr);
      c.__builtin__ = !0, c.initContext(), l[pi] = c, c.zlevel = pi, s.push(pi), this._domRoot = t;
    } else {
      this._width = jo(t, 0, i), this._height = jo(t, 1, i);
      var u = this._domRoot = Qk(this._width, this._height);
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
        s.__inHover && (i || (i = this._hoverlayer = this.getLayer(wy)), a || (a = i.ctx, a.save()), wi(a, s, n, o === e - 1));
      }
      a && a.restore();
    }
  }, r.prototype.getHoverLayer = function() {
    return this.getLayer(wy);
  }, r.prototype.paintOne = function(t, e) {
    s1(t, e);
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
        zs(function() {
          l._paintList(t, e, i, n);
        });
      }
    }
  }, r.prototype._compositeManually = function() {
    var t = this.getLayer(pi).ctx, e = this._domRoot.width, i = this._domRoot.height;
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
      var T, C = function(P) {
        var R = {
          inHover: !1,
          allClipped: !1,
          prevEl: null,
          viewWidth: n._width,
          viewHeight: n._height
        };
        for (T = _; T < g.__endIndex; T++) {
          var L = t[T];
          if (L.__inHover && (f = !0), n._doPaintEl(L, g, o, P, R, T === g.__endIndex - 1), b) {
            var k = Date.now() - x;
            if (k > 15)
              break;
          }
        }
        R.prevElClipPaths && m.restore();
      };
      if (y)
        if (y.length === 0)
          T = g.__endIndex;
        else
          for (var D = c.dpr, M = 0; M < y.length; ++M) {
            var I = y[M];
            m.save(), m.beginPath(), m.rect(I.x * D, I.y * D, I.width * D, I.height * D), m.clip(), C(I), m.restore();
          }
      else
        m.save(), C(), m.restore();
      g.__drawIndex = T, g.__drawIndex < g.__endIndex && (h = !1);
    }, c = this, d = 0; d < a.length; d++)
      v(d);
    return K.wxa && A(this._layers, function(p) {
      p && p.ctx && p.ctx.draw && p.ctx.draw();
    }), {
      finished: h,
      needsRefreshHover: f
    };
  }, r.prototype._doPaintEl = function(t, e, i, n, a, o) {
    var s = e.ctx;
    if (i) {
      var l = t.getPaintRect();
      (!n || l && l.intersect(n)) && (wi(s, t, a, o), t.setPrevPaintRect(l));
    } else
      wi(s, t, a, o);
  }, r.prototype.getLayer = function(t, e) {
    this._singleCanvas && !this._needsManuallyCompositing && (t = pi);
    var i = this._layers[t];
    return i || (i = new Wh("zr_" + t, this, this.dpr), i.zlevel = t, i.__builtin__ = !0, this._layerConfig[t] ? ot(i, this._layerConfig[t], !0) : this._layerConfig[t - ys] && ot(i, this._layerConfig[t - ys], !0), e && (i.virtual = e), this.insertLayer(t, i), i.initContext()), i;
  }, r.prototype.insertLayer = function(t, e) {
    var i = this._layers, n = this._zlevelList, a = n.length, o = this._domRoot, s = null, l = -1;
    if (!i[t] && Kk(e)) {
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
      s !== u && (s = u, o = 0), n.incremental ? (h = this.getLayer(u + qk, this._needsManuallyCompositing), h.incremental = !0, o = 1) : h = this.getLayer(u + (o > 0 ? ys : 0), this._needsManuallyCompositing), h.__builtin__ || Cc("ZLevel " + u + " has been used by unkown layer " + h.id), h !== a && (h.__used = !0, h.__startIndex !== l && (h.__dirty = !0), h.__startIndex = l, h.incremental ? h.__drawIndex = -1 : h.__drawIndex = l, e(l), a = h), n.__dirty & he && !n.__inHover && (h.__dirty = !0, h.incremental && h.__drawIndex < 0 && (h.__drawIndex = l));
    }
    e(l), this.eachBuiltinLayer(function(f, v) {
      !f.__used && f.getElementCount() > 0 && (f.__dirty = !0, f.__startIndex = f.__endIndex = f.__drawIndex = 0), f.__dirty && f.__drawIndex < 0 && (f.__drawIndex = f.__startIndex);
    });
  }, r.prototype.clear = function() {
    return this.eachBuiltinLayer(this._clearLayer), this;
  }, r.prototype._clearLayer = function(t) {
    t.clear();
  }, r.prototype.setBackgroundColor = function(t) {
    this._backgroundColor = t, A(this._layers, function(e) {
      e.setUnpainted();
    });
  }, r.prototype.configLayer = function(t, e) {
    if (e) {
      var i = this._layerConfig;
      i[t] ? ot(i[t], e, !0) : i[t] = e;
      for (var n = 0; n < this._zlevelList.length; n++) {
        var a = this._zlevelList[n];
        if (a === t || a === t + ys) {
          var o = this._layers[a];
          ot(o, i[t], !0);
        }
      }
    }
  }, r.prototype.delLayer = function(t) {
    var e = this._layers, i = this._zlevelList, n = e[t];
    n && (n.dom.parentNode.removeChild(n.dom), delete e[t], i.splice(st(i, t), 1));
  }, r.prototype.resize = function(t, e) {
    if (this._domRoot.style) {
      var i = this._domRoot;
      i.style.display = "none";
      var n = this._opts, a = this.root;
      if (t != null && (n.width = t), e != null && (n.height = e), t = jo(a, 0, n), e = jo(a, 1, n), i.style.display = "", this._width !== t || e !== this._height) {
        i.style.width = t + "px", i.style.height = e + "px";
        for (var o in this._layers)
          this._layers.hasOwnProperty(o) && this._layers[o].resize(t, e);
        this.refresh(!0);
      }
      this._width = t, this._height = e;
    } else {
      if (t == null || e == null)
        return;
      this._width = t, this._height = e, this.getLayer(pi).resize(t, e);
    }
    return this;
  }, r.prototype.clearLayer = function(t) {
    var e = this._layers[t];
    e && e.clear();
  }, r.prototype.dispose = function() {
    this.root.innerHTML = "", this.root = this.storage = this._domRoot = this._layers = null;
  }, r.prototype.getRenderedCanvas = function(t) {
    if (t = t || {}, this._singleCanvas && !this._compositeManually)
      return this._layers[pi].dom;
    var e = new Wh("image", this, t.pixelRatio || this.dpr);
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
        wi(i, h, o, l === u - 1);
      }
    return e.dom;
  }, r.prototype.getWidth = function() {
    return this._width;
  }, r.prototype.getHeight = function() {
    return this._height;
  }, r;
}();
function Jk(r) {
  r.registerPainter("canvas", jk);
}
Le([
  RI,
  ZI,
  lR,
  OR,
  ok,
  Zk,
  KR,
  WR,
  Ck,
  Jk,
  uI
  // needed for labelLayout.hideOverlap
]);
const tE = 10, eE = 350, rE = 500, iE = 1e3, My = ["mousemove", "mousedown", "mouseup", "click", "mouseover", "mouseout", "dblclick"];
function nE(r, t, e = () => !1) {
  let i = "idle", n = 0, a = 0, o = 0, s = -1 / 0, l, u = !1;
  const h = (T) => {
    const C = r.getBoundingClientRect();
    return { x: T.clientX - C.left, y: T.clientY - C.top };
  }, f = (T, C, D) => {
    var I;
    const M = (I = t()) == null ? void 0 : I.getZr();
    M && M.handler.dispatch(T, {
      zrX: C,
      zrY: D,
      offsetX: C,
      offsetY: D,
      zrByTouch: !0,
      which: 1,
      preventDefault() {
      },
      stopPropagation() {
      }
    });
  }, v = (T, C) => {
    f("mousemove", T, C), u = !0;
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
    const C = h(T.touches[0]);
    n = C.x, a = C.y, o = Date.now(), i = "pending", l = setTimeout(() => {
      l = void 0, i === "pending" && (i = "scrub", v(n, a));
    }, eE);
  }, g = (T) => {
    if (T.stopPropagation(), s = Date.now(), i === "scrub") {
      T.cancelable && T.preventDefault();
      const C = h(T.touches[0]);
      e() ? v(n, C.y) : v(C.x, a);
    } else if (i === "pending") {
      const C = h(T.touches[0]);
      Math.hypot(C.x - n, C.y - a) > tE && (i = "scroll", d(), c());
    }
  }, m = (T) => {
    T.stopPropagation(), s = Date.now(), d(), i === "pending" && Date.now() - o <= rE && (v(n, a), f("mousedown", n, a), f("mouseup", n, a), f("click", n, a)), T.touches.length === 0 && (i = "idle");
  }, y = (T) => {
    T.stopPropagation(), s = Date.now(), d(), i === "scrub" && c(), i = "idle";
  }, _ = (T) => {
    Date.now() - s < iE && T.stopPropagation();
  }, b = (T) => {
    T.composedPath().includes(r) || c();
  }, x = { capture: !0 }, S = { capture: !0, passive: !1 }, w = { capture: !0, passive: !0 };
  r.addEventListener("touchstart", p, w), r.addEventListener("touchmove", g, S), r.addEventListener("touchend", m, w), r.addEventListener("touchcancel", y, w);
  for (const T of My) r.addEventListener(T, _, x);
  return document.addEventListener("touchstart", b, w), () => {
    d(), r.removeEventListener("touchstart", p, x), r.removeEventListener("touchmove", g, x), r.removeEventListener("touchend", m, x), r.removeEventListener("touchcancel", y, x);
    for (const T of My) r.removeEventListener(T, _, x);
    document.removeEventListener("touchstart", b, x);
  };
}
const aE = 56, Ty = 8;
function Xb(r) {
  var a, o;
  const t = (r == null ? void 0 : r.height) ?? 220;
  if (r != null && r.compact) return t;
  const e = (a = r == null ? void 0 : r.tabs) != null && a.length ? 36 : r != null && r.title ? 30 : 0, i = r != null && r.series.some((s) => s.in_header || s.header_stats) ? 50 : 0, n = (o = r == null ? void 0 : r.cheapest) != null && o.footer ? 24 : 0;
  return 20 + e + i + t + n;
}
function oE(r) {
  return Math.max(1, Math.ceil((Xb(r) + Ty) / (aE + Ty)));
}
function sE(r, t, e, i = "lowest", n) {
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
const Cy = {
  da: { lowest: "Billigste", highest: "Dyreste", hours: (r) => `${r} ${r === 1 ? "time" : "timer"}`, today: "i dag", tomorrow: "i morgen", at: "kl. ", avg: "gns." },
  en: { lowest: "Cheapest", highest: "Most expensive", hours: (r) => `${r} ${r === 1 ? "hour" : "hours"}`, today: "today", tomorrow: "tomorrow", at: "", avg: "avg" }
}, Ay = (r) => String(r).padStart(2, "0"), Dy = (r) => {
  const t = new Date(r);
  return new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime();
};
function lE(r, t, e, i, n, a, o) {
  const s = (i ?? "en").split("-")[0], l = Cy[s] ?? Cy.en, u = Math.round((Dy(r.start) - Dy(n)) / 864e5), h = u === 0 ? l.today : u === 1 ? l.tomorrow : new Date(r.start).toLocaleDateString(s === "da" ? "da-DK" : "en-GB", { weekday: "long" }), f = new Date(r.start), v = new Date(r.end);
  return `${l[e]} ${l.hours(t)}: ${h} ${l.at}${Ay(f.getHours())}–${Ay(v.getHours())} · ${l.avg} ${a(r.avg)}${o ? ` ${o}` : ""}`;
}
const uE = {
  "5minute": 3e5,
  hour: 36e5,
  day: 864e5,
  week: 6048e5,
  month: 2592e6
}, hE = 12e4, fE = 36e5;
function Ly(r) {
  const t = typeof r == "number" ? r : typeof r == "string" && r.trim() !== "" ? Number(r) : NaN;
  return Number.isFinite(t) ? t : null;
}
function lr(r, t) {
  return {
    source: t.source || r.source,
    stat_type: t.stat_type || r.stat_type,
    stat_period: t.stat_period || r.stat_period,
    group_by: t.group_by && t.group_by.minutes > 0 ? t.group_by : r.group_by && r.group_by.minutes > 0 ? r.group_by : void 0
  };
}
const fc = (r, t) => `${r}|${t}`;
function cE(r, t) {
  const e = lr(r, t);
  return e.source === "statistics" ? `stat|${fc(e.stat_type, e.stat_period)}|${t.entity}` : t.entity;
}
const vE = (r) => String(new Date(r).getHours()).padStart(2, "0"), Iy = {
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
}, pl = class pl extends yn {
  constructor() {
    super(), this._themeKey = "", this._visible = !1, this._builtWidth = 0, this._dataKey = "", this._points = {}, this._raf = 0, this._seen = [], this._warnings = [], this._empty = !1, this._header = [], this._tab = 0;
  }
  // ---- Lovelace API ----
  setConfig(t) {
    this._config = Kh(t);
    const e = Number(Iy.get(this._tabKey()));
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
    t !== this._tab && (this._tab = t, Iy.set(this._tabKey(), String(t)), this._restartDataIfNeeded(), this._scheduleRender());
  }
  _fmt() {
    var i, n, a;
    const t = ((i = this._hass) == null ? void 0 : i.locale) ?? { language: ((n = this._hass) == null ? void 0 : n.language) ?? "en" }, e = JSON.stringify(t);
    return ((a = this._fmtCache) == null ? void 0 : a.key) !== e && (this._fmtCache = { key: e, fmt: Xy(t) }), this._fmtCache.fmt;
  }
  set hass(t) {
    var a;
    const e = !this._hass;
    this._hass = t, e && this._restartDataIfNeeded();
    const i = ((a = this._config) == null ? void 0 : a.series.map((o) => t.states[o.entity])) ?? [], n = fx(t);
    (e || n !== this._themeKey || i.length !== this._seen.length || i.some((o, s) => o !== this._seen[s])) && (this._seen = i, this._themeKey = n, this._scheduleRender());
  }
  get hass() {
    return this._hass;
  }
  getCardSize() {
    return Math.ceil(Xb(this._config) / 50);
  }
  getGridOptions() {
    const t = this._config;
    return { rows: oE(t), columns: 12, min_rows: 1 };
  }
  static getStubConfig(t) {
    const e = Object.values((t == null ? void 0 : t.states) ?? {}).filter((i) => i.entity_id.startsWith("sensor.") && Ly(i.state) !== null).map((i) => i.entity_id);
    return wS(e);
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
        const i = lr(t, e);
        return [e.entity, e.attribute ?? "", i.source, i.source === "statistics" ? fc(i.stat_type, i.stat_period) : ""];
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
    const i = new Set(t.series.map((n) => lr(t, n).source));
    i.has("statistics") && this._loadStatistics(), i.has("history") && this._subscribeHistory();
  }
  _stopData() {
    this._unsub && (this._unsub().catch(() => {
    }), this._unsub = void 0), clearTimeout(this._statsTimer);
  }
  _entityIds(t) {
    const e = this._config;
    return [...new Set(e.series.filter((i) => lr(e, i).source === t).map((i) => i.entity).filter(Boolean))];
  }
  async _subscribeHistory() {
    const t = this._config, e = this._dataKey, { start: i, end: n } = eu(this._span(), /* @__PURE__ */ new Date()), a = n.getTime() < Date.now() ? n : void 0, o = {};
    for (const s of t.series) s.attribute && lr(t, s).source === "history" && (o[s.entity] = s.attribute);
    try {
      const s = await IS(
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
    const t = this._config, e = this._dataKey, { start: i, end: n } = eu(this._span(), /* @__PURE__ */ new Date()), a = /* @__PURE__ */ new Map();
    for (const u of t.series) {
      const h = lr(t, u);
      if (h.source !== "statistics" || !u.entity) continue;
      const f = fc(h.stat_type, h.stat_period);
      a.has(f) || a.set(f, { type: h.stat_type, period: h.stat_period, ids: /* @__PURE__ */ new Set() }), a.get(f).ids.add(u.entity);
    }
    try {
      const u = await Promise.all([...a.entries()].map(async ([h, f]) => {
        const v = await PS(this._hass.connection, [...f.ids], i, n, f.period, f.type);
        return Object.entries(v).map(([c, d]) => [`stat|${h}|${c}`, d]);
      }));
      if (e !== this._dataKey) return;
      this._dataError = void 0, this._points = { ...this._points, ...Object.fromEntries(u.flat()) }, this._scheduleRender();
    } catch (u) {
      this._dataError = `Statistics: ${u.message ?? u}`, this._warnings = [this._dataError];
    }
    const o = Math.min(...[...a.values()].map((u) => uE[u.period])), s = Date.now(), l = Math.min(o - s % o + hE, fE);
    clearTimeout(this._statsTimer), this._statsTimer = setTimeout(() => {
      e === this._dataKey && this._loadStatistics();
    }, l);
  }
  /** Current value of a series' entity (or its attribute). */
  _stateValue(t) {
    var i;
    const e = (i = this._hass) == null ? void 0 : i.states[t.entity];
    return e ? Ly(t.attribute ? e.attributes[t.attribute] : e.state) : null;
  }
  /** Points for sources read straight from the current state (live, attribute list). */
  _statePoints(t, e) {
    var n;
    const i = (n = this._hass) == null ? void 0 : n.states[t.entity];
    return i ? e === "attribute_list" ? NS(i.attributes, t.list_attributes || t.attribute || "", t.time_key, t.value_key) : [[Date.now(), this._stateValue(t)]] : [];
  }
  _isBar(t) {
    return this._config.horizontal || t.type === "bar";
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
    const o = (h) => (h ?? []).map((f) => f[1]).filter((f) => f !== null), s = t.series.findIndex((h) => h.in_chart && !this._isMissing(h.entity) && (h.thresholds ?? t.thresholds)), l = s < 0 ? void 0 : xc(t.series[s].thresholds ?? t.thresholds, o(i[s])), u = [];
    for (const { s: h, pts: f, sName: v, sColor: c, fmtH: d } of e) {
      const p = XS(h, o(f), t.thresholds, l), g = (m) => YS(m, h.header_color, p, c);
      if (h.in_header) {
        const m = h.header_value === "state" ? this._stateValue(h) : null, y = h.header_value === "state" && m !== null ? m * h.multiply + h.offset : FS(f, h.header_value);
        u.push({ name: v, value: y === null ? "–" : d(y), unit: h.unit || a(h.entity), color: g(y) });
      }
      if (h.header_stats) {
        const m = $S(f), y = (_, b, x) => ({
          value: b === void 0 ? "–" : d(b),
          time: x && _ && h.header_stat_times ? vE(_[0]) : void 0,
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
    var T, C, D;
    if (!this._config || !this._hass || !this._visible || this._config.series.length === 0) return;
    const t = this.renderRoot.querySelector("#chart");
    if (!t || t.clientWidth === 0 || t.clientHeight === 0) return;
    const e = hx(this.renderRoot);
    let i, n;
    try {
      i = jh(this._config, e), n = GS(this), n = { ...n, palette: n.palette.map(e) };
    } finally {
      e.dispose();
    }
    this._chart || (this._chart = CL(t, void 0, { renderer: "canvas" }), this._untouch = nE(t, () => this._chart, () => {
      var M;
      return !!((M = this._config) != null && M.horizontal);
    }));
    const a = Date.now(), { start: o, end: s } = eu(this._span(), new Date(a)), l = this._fmt(), u = i.series.map((M, I) => [M, I]).filter(([M]) => M.in_chart && !this._isMissing(M.entity)), h = i.cheapest ? (T = u[Math.min(i.cheapest.series, u.length - 1)]) == null ? void 0 : T[1] : void 0;
    let f = null;
    const v = (M) => M.unit || i.y_axes[M.y_axis].unit || m(M.entity), d = i.series.every((M) => lr(i, M).source === "live") ? void 0 : { start: o.getTime(), end: s.getTime() }, p = [], g = [], m = (M) => {
      var I;
      return (I = this._hass.states[M]) == null ? void 0 : I.attributes.unit_of_measurement;
    }, y = i.series.map((M, I) => {
      var H;
      if (this._isMissing(M.entity)) return { entity: M.entity, points: [], missing: !0 };
      const P = lr(i, M);
      let R = P.source === "live" || P.source === "attribute_list" ? this._statePoints(M, P.source) : this._points[cE(i, M)] ?? [];
      if (I === h && i.cheapest) {
        const $ = jv(P.group_by ? Qv(R, P.group_by.minutes, P.group_by.func, d == null ? void 0 : d.start) : R, M.multiply, M.offset);
        f = sE($, i.cheapest.hours, a, i.cheapest.find, d);
      }
      P.source === "history" ? R = AS(R, d.start, d.end) : d && P.source !== "live" && (R = R.filter(([$]) => $ >= d.start && $ < d.end)), P.group_by && (R = Qv(R, P.group_by.minutes, P.group_by.func, d == null ? void 0 : d.start)), R = jv(R, M.multiply, M.offset);
      const L = P.group_by ? { minutes: P.group_by.minutes } : P.source === "statistics" ? { period: P.stat_period } : P.source === "attribute_list" ? BS(R) : void 0;
      if (M.average_line) {
        const $ = VS(R, a, L);
        R = $ === null || !d ? [] : [[d.start, $], [d.end, $]];
      }
      const k = M.name || ((H = this._hass.states[M.entity]) == null ? void 0 : H.attributes.friendly_name) || M.entity, z = M.color ?? n.palette[I % 8], E = ($) => l($, M.decimals ?? qS($));
      g[I] = R, (M.in_header || M.header_stats) && p.push({ s: M, i: I, pts: R, sName: k, sColor: z, fmtH: E });
      const F = i.series.some(($) => $.type === "bar");
      if (L && !M.average_line && HS(i.chart, M.type, F)) {
        const $ = R.map((V) => V[0]);
        return { entity: M.entity, points: zS(R, L), starts: $ };
      }
      return { entity: M.entity, points: R };
    }), _ = this._buildHeader(i, p, g, v, m);
    JSON.stringify(_) !== JSON.stringify(this._header) && (this._header = _);
    let b;
    if ((C = i.cheapest) != null && C.footer && f && h !== void 0) {
      const M = i.series[h], I = M.thresholds ?? i.thresholds, P = I != null && I.stops.length ? [...I.stops].sort((L, k) => L.value - k.value)[0].color : M.color ?? n.palette[h % 8];
      b = {
        text: lE(
          f,
          i.cheapest.hours,
          i.cheapest.find,
          ((D = this._hass.locale) == null ? void 0 : D.language) ?? this._hass.language,
          a,
          (L) => l(L, M.decimals ?? 2),
          v(M)
        ),
        color: P
      };
    }
    JSON.stringify(b) !== JSON.stringify(this._footer) && (this._footer = b);
    const x = {
      ...i,
      series: i.series.map((M) => {
        var I;
        return {
          ...M,
          name: M.name || ((I = this._hass.states[M.entity]) == null ? void 0 : I.attributes.friendly_name) || M.entity
        };
      })
    }, S = ux(x, y, n, m, d, a, { fmt: l, window: f, width: t.clientWidth });
    this._builtWidth = t.clientWidth, this._chart.setOption(S.option, { notMerge: !0 });
    const w = Object.keys(this._points).length > 0 || i.series.every((M) => ["live", "attribute_list"].includes(lr(i, M).source));
    this._empty = S.empty && w && i.series.some((M) => M.in_chart), this._warnings = this._dataError ? [this._dataError, ...S.warnings] : S.warnings;
  }
  render() {
    const t = this._config;
    if (!t) return rt;
    const e = t.series.length === 0;
    return J`
      <ha-card class=${t.compact ? "compact" : ""}>
        ${t.title || t.tabs.length ? J`<div class="top">
          ${t.title ? J`<div class="title">${t.title}</div>` : rt}
          ${t.tabs.length ? J`<div class="tabs" role="tablist">${t.tabs.map((i, n) => J`<button role="tab"
            class=${n === this._tab ? "on" : ""} aria-selected=${n === this._tab} @click=${() => this._selectTab(n)}>${i.label}</button>`)}</div>` : rt}
        </div>` : rt}
        ${this._header.length ? J`<div class="header">${this._header.map((i) => J`<div class="hv">
          ${i.stats ? J`<div class="num stats">
              <span style="color:${i.stats.min.color}">▼ ${i.stats.min.value}${i.stats.min.time ? J`<small>${i.stats.min.time}</small>` : rt}</span>
              <span style="color:${i.stats.avg.color}">Ø ${i.stats.avg.value}</span>
              <span style="color:${i.stats.max.color}">▲ ${i.stats.max.value}${i.stats.max.time ? J`<small>${i.stats.max.time}</small>` : rt}</span>
              ${i.unit ? J`<span class="unit">${i.unit}</span>` : rt}</div>` : J`<div class="num" style="color:${i.color}">${i.value}${i.unit ? J`<span class="unit">${i.unit}</span>` : rt}</div>`}
          <div class="hname">${i.name}</div></div>`)}</div>` : rt}
        <div class="wrap" style="flex-basis:${t.height}px">
          <div id="chart"></div>
          ${e ? J`<div class="overlay">Add a series in the editor</div>` : rt}
          ${!e && this._empty ? J`<div class="overlay">No data</div>` : rt}
        </div>
        ${this._footer ? J`<div class="footer"><span class="fdot" style="background:${this._footer.color}"></span>${this._footer.text}</div>` : rt}
        ${this._warnings.length ? J`<div class="warnings">${this._warnings.map((i) => J`<span class="chip">⚠ ${i}</span>`)}</div>` : rt}
      </ha-card>
    `;
  }
};
pl.properties = {
  _config: { state: !0 },
  _warnings: { state: !0 },
  _empty: { state: !0 },
  _header: { state: !0 },
  _tab: { state: !0 },
  _footer: { state: !0 }
}, pl.styles = zy`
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
let cc = pl;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const dE = { CHILD: 2 }, pE = (r) => (...t) => ({ _$litDirective$: r, values: t });
let gE = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, i) {
    this._$Ct = t, this._$AM = e, this._$Ci = i;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
};
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { I: mE } = gS, Py = (r) => r, Ry = () => document.createComment(""), ba = (r, t, e) => {
  var a;
  const i = r._$AA.parentNode, n = t === void 0 ? r._$AB : t._$AA;
  if (e === void 0) {
    const o = i.insertBefore(Ry(), n), s = i.insertBefore(Ry(), n);
    e = new mE(o, s, r, r.options);
  } else {
    const o = e._$AB.nextSibling, s = e._$AM, l = s !== r;
    if (l) {
      let u;
      (a = e._$AQ) == null || a.call(e, r), e._$AM = r, e._$AP !== void 0 && (u = r._$AU) !== s._$AU && e._$AP(u);
    }
    if (o !== n || l) {
      let u = e._$AA;
      for (; u !== o; ) {
        const h = Py(u).nextSibling;
        Py(i).insertBefore(u, n), u = h;
      }
    }
  }
  return e;
}, gi = (r, t, e = r) => (r._$AI(t, e), r), yE = {}, _E = (r, t = yE) => r._$AH = t, bE = (r) => r._$AH, Uh = (r) => {
  r._$AR(), r._$AA.remove();
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ky = (r, t, e) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = t; n <= e; n++) i.set(r[n], n);
  return i;
}, SE = pE(class extends gE {
  constructor(r) {
    if (super(r), r.type !== dE.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(r, t, e) {
    let i;
    e === void 0 ? e = t : t !== void 0 && (i = t);
    const n = [], a = [];
    let o = 0;
    for (const s of r) n[o] = i ? i(s, o) : o, a[o] = e(s, o), o++;
    return { values: a, keys: n };
  }
  render(r, t, e) {
    return this.dt(r, t, e).values;
  }
  update(r, [t, e, i]) {
    const n = bE(r), { values: a, keys: o } = this.dt(t, e, i);
    if (!Array.isArray(n)) return this.ut = o, a;
    const s = this.ut ?? (this.ut = []), l = [];
    let u, h, f = 0, v = n.length - 1, c = 0, d = a.length - 1;
    for (; f <= v && c <= d; ) if (n[f] === null) f++;
    else if (n[v] === null) v--;
    else if (s[f] === o[c]) l[c] = gi(n[f], a[c]), f++, c++;
    else if (s[v] === o[d]) l[d] = gi(n[v], a[d]), v--, d--;
    else if (s[f] === o[d]) l[d] = gi(n[f], a[d]), ba(r, l[d + 1], n[f]), f++, d--;
    else if (s[v] === o[c]) l[c] = gi(n[v], a[c]), ba(r, n[f], n[v]), v--, c++;
    else if (u === void 0 && (u = ky(o, c, d), h = ky(s, f, v)), u.has(s[f])) if (u.has(s[v])) {
      const p = h.get(o[c]), g = p !== void 0 ? n[p] : null;
      if (g === null) {
        const m = ba(r, n[f]);
        gi(m, a[c]), l[c] = m;
      } else l[c] = gi(g, a[c]), ba(r, n[f], g), n[p] = null;
      c++;
    } else Uh(n[v]), v--;
    else Uh(n[f]), f++;
    for (; c <= d; ) {
      const p = ba(r, l[d + 1]);
      gi(p, a[c]), l[c++] = p;
    }
    for (; f <= v; ) {
      const p = n[f++];
      p !== null && Uh(p);
    }
    return this.ut = o, _E(r, l), Ri;
  }
}), qt = (r, t = "dropdown") => ({
  select: { mode: t, options: r.map(([e, i]) => ({ value: e, label: i })) }
}), Ti = (r, t, e, i = "slider", n) => ({
  number: { min: r, max: t, step: e, mode: i, ...n ? { unit_of_measurement: n } : {} }
}), te = (r = "any") => ({ number: { mode: "box", step: r } }), Os = { text: { type: "color" } }, Pt = { boolean: {} }, pr = { text: {} }, xE = [
  ["history", "History"],
  ["statistics", "Long-term statistics"],
  ["live", "Live state"],
  ["attribute_list", "Attribute list (forecast/price lists)"]
], wE = [["mean", "Mean"], ["min", "Min"], ["max", "Max"], ["sum", "Sum"], ["state", "State"], ["change", "Change"]], ME = [["5minute", "5 minutes"], ["hour", "Hour"], ["day", "Day"], ["week", "Week"], ["month", "Month"]], TE = [["avg", "Average"], ["min", "Min"], ["max", "Max"], ["sum", "Sum"], ["first", "First"], ["last", "Last"], ["delta", "Change (delta)"]], CE = [["minute", "Minutes"], ["hour", "Hours"], ["day", "Days"]], vc = { minute: 1, hour: 60, day: 1440 }, AE = () => ({
  name: "group_by",
  type: "expandable",
  title: "Group by",
  schema: [
    {
      name: "",
      type: "grid",
      schema: [
        { name: "every", selector: te(1) },
        { name: "unit", selector: qt(CE) }
      ]
    },
    { name: "func", selector: qt(TE) }
  ]
});
function DE(r) {
  const t = (r == null ? void 0 : r.minutes) ?? 0, e = r != null && r.unit && t % vc[r.unit] === 0 ? r.unit : t > 0 && t % 1440 === 0 ? "day" : t > 0 && t % 60 === 0 ? "hour" : (r == null ? void 0 : r.unit) ?? "minute", i = t > 0 ? t / vc[e] : void 0;
  return { ...i ? { every: i } : {}, unit: e, ...r != null && r.func ? { func: r.func } : {} };
}
function LE(r) {
  if (!r) return;
  if (r.every === void 0 && r.unit === void 0 && r.minutes !== void 0) return r;
  if (r.every === void 0 && r.unit === void 0 && r.func === void 0) return;
  const t = r.unit ?? "minute";
  return { minutes: (r.every && r.every > 0 ? r.every : 0) * vc[t], unit: t, func: r.func ?? "avg" };
}
function Zb() {
  return [
    {
      name: "",
      type: "grid",
      schema: [
        { name: "hours", selector: te(1) },
        { name: "days", selector: te(1) },
        { name: "months", selector: te(1) }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "start", selector: qt([["", "Rolling window"], ["hour", "Start of this hour"], ["day", "Start of day"], ["week", "Start of week"], ["month", "Start of month"], ["year", "Start of year"]]) },
        { name: "end", selector: qt([["", "Now"], ["hour", "End of this hour"], ["day", "End of today"], ["month", "End of this month"]]) }
      ]
    },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "offset_hours", selector: te(1) },
        { name: "offset_days", selector: te(1) },
        { name: "offset_months", selector: te(1) }
      ]
    }
  ];
}
function IE() {
  const r = (i, n) => ({ name: "", type: "expandable", title: i, schema: n }), t = (...i) => ({ name: "", type: "grid", schema: i }), e = [
    { name: "title", selector: pr },
    // How each series is drawn lives on the series (Draw as); only the axis orientation is chart-wide.
    { name: "horizontal", selector: Pt },
    r("Size and layout", [
      t(
        { name: "height", selector: Ti(100, 600, 10, "slider", "px") },
        { name: "bar_gap", selector: Ti(0, 80, 5, "slider", "%") }
      ),
      t(
        { name: "legend", selector: qt([["bottom", "Bottom"], ["top", "Top"], ["none", "Hidden"]]) },
        { name: "tooltip", selector: Pt }
      ),
      { name: "compact", selector: Pt }
    ]),
    { name: "span", type: "expandable", title: "Time span", schema: Zb() }
  ];
  return e.push(
    r("Now and midnight", [
      t({ name: "now_line", selector: Pt }, { name: "now_label", selector: pr }),
      t({ name: "now_badge", selector: Pt }, { name: "day_lines", selector: Pt })
    ]),
    {
      name: "markers",
      type: "expandable",
      title: "Min / max / average",
      schema: [t(
        { name: "max", title: "Max bubble (pin)", selector: Pt },
        { name: "min", title: "Min bubble (pin)", selector: Pt },
        { name: "values", title: "Min/max values (text)", selector: Pt },
        { name: "avg", title: "Average line", selector: Pt }
      ), { name: "avg_color", title: "Average line colour", selector: Os }]
    },
    {
      name: "cheapest",
      type: "expandable",
      title: "Cheapest window",
      schema: [
        t(
          { name: "hours", selector: te(1) },
          { name: "series", selector: te(1) },
          { name: "find", selector: qt([["lowest", "Lowest average"], ["highest", "Highest average"]]) }
        ),
        t({ name: "marker", selector: Pt }, { name: "footer", selector: Pt })
      ]
    }
  ), e;
}
const PE = {
  curve: ["line", "area"],
  width: ["line", "area"],
  dash: ["line", "area"],
  fill: ["area"],
  label_direction: ["bar"],
  glow: ["line", "area", "bar"],
  gradient: ["line", "area", "bar"],
  show_legend: ["line", "area", "bar"],
  show_tooltip: ["line", "area", "bar"],
  labels: ["line", "area", "bar"],
  average_line: ["line", "area", "bar"]
};
function qb(r, t) {
  return r.flatMap((e) => {
    if (e.schema) {
      const n = qb(e.schema, t);
      return n.length ? [{ ...e, schema: n }] : [];
    }
    const i = PE[e.name];
    return !i || i.includes(t) ? [e] : [];
  });
}
function RE(r = !1, t = "history", e) {
  const i = kE(r, t);
  return e ? qb(i, r && e !== "none" ? "bar" : e) : i;
}
function kE(r, t) {
  const e = (n, a) => ({ name: "", type: "expandable", title: n, schema: a }), i = (...n) => ({ name: "", type: "grid", schema: n });
  return [
    { name: "entity", selector: { entity: {} }, required: !0 },
    { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
    { name: "name", selector: pr },
    // 'draw' is an editor-only field over in_chart + type (seriesFormData / seriesFromForm).
    {
      name: "draw",
      selector: qt(r ? [["bar", "Bar"], ["none", "Header only"]] : [["line", "Line"], ["area", "Area"], ["bar", "Bar"], ["none", "Header only"]])
    },
    EE(t),
    e("Style", [
      i({ name: "color", selector: Os }, { name: "gradient", selector: Os }),
      { name: "curve", selector: qt([["smooth", "Smooth"], ["straight", "Straight"], ["step", "Step"]]) },
      { name: "width", selector: Ti(0, 8, 0.5) },
      { name: "glow", selector: Ti(0, 20, 1) },
      { name: "fill", selector: Ti(0, 1, 0.05) },
      { name: "dash", selector: te(1) }
    ]),
    e("Labels and tooltip", [
      i(
        { name: "labels", selector: qt([["none", "None"], ["all", "All points"], ["minmax", "Min and max only"]]) },
        { name: "label_direction", selector: qt([["auto", "Auto (vertical when narrow)"], ["horizontal", "Horizontal"], ["vertical", "Vertical"]]) }
      ),
      i({ name: "decimals", selector: Ti(0, 4, 1, "box") }, { name: "unit", selector: pr }),
      i({ name: "show_legend", selector: Pt }, { name: "show_tooltip", selector: Pt }),
      { name: "average_line", selector: Pt }
    ]),
    e("Header", [
      { name: "in_header", selector: Pt },
      {
        name: "header_value",
        selector: qt([
          ["state", "Current state"],
          ["last", "Last point"],
          ["sum", "Sum"],
          ["avg", "Average"],
          ["min", "Min"],
          ["max", "Max"],
          ["delta", "Change (last - first)"]
        ])
      },
      i({ name: "header_stats", selector: Pt }, { name: "header_stat_times", selector: Pt }),
      { name: "header_color", selector: Os }
    ])
  ];
}
function EE(r) {
  const t = [{ name: "source", selector: qt(xE) }];
  return r === "statistics" && t.push({
    name: "",
    type: "grid",
    schema: [
      { name: "stat_type", selector: qt(wE) },
      { name: "stat_period", selector: qt(ME) }
    ]
  }), r === "attribute_list" && t.push(
    { name: "list_attributes", selector: pr },
    {
      name: "",
      type: "grid",
      schema: [
        { name: "time_key", selector: pr },
        { name: "value_key", selector: pr }
      ]
    }
  ), t.push(AE()), { name: "", type: "expandable", title: "Data source", schema: t };
}
function Yh(r) {
  return {
    // Open by default: the Axes tab holds nothing else, so a closed fold only hides min/max/unit/decimals.
    name: r,
    type: "expandable",
    expanded: !0,
    title: r === "left" ? "Left y-axis" : "Right y-axis",
    schema: [
      {
        name: "",
        type: "grid",
        schema: [
          { name: "min", selector: te() },
          { name: "max", selector: te() },
          { name: "unit", selector: pr },
          { name: "decimals", selector: Ti(0, 4, 1, "box") }
        ]
      },
      { name: "show", selector: Pt }
    ]
  };
}
function OE(r) {
  const t = {
    name: "",
    type: "grid",
    schema: [
      { name: "multiply", selector: te() },
      { name: "offset", selector: te() }
    ]
  };
  return r ? [{
    name: "",
    type: "grid",
    schema: [
      { name: "y_axis", selector: qt([["left", "Left"], ["right", "Right"]]) },
      { name: "stack", selector: pr }
    ]
  }, t] : [t];
}
function NE(r) {
  return r ? [Yh("left"), Yh("right")] : [Yh("left")];
}
function BE(r, t) {
  return { ...r, tabs: t };
}
const zE = (r) => !!r && r.minutes > 0;
function Rv(r, t) {
  const e = {
    source: r.source || t.source,
    stat_type: r.stat_type || t.stat_type,
    stat_period: r.stat_period || t.stat_period
  }, i = r.group_by ? r.group_by : zE(t.group_by) ? t.group_by : void 0;
  return i && (e.group_by = i), e;
}
function Ey(r, t = {}) {
  const e = r.in_chart ? r.type ?? "area" : "none", i = Rv(r, t), n = { ...r, ...i, draw: e };
  return i.group_by ? n.group_by = DE(i.group_by) : delete n.group_by, n;
}
function Xh(r) {
  const t = r.series.map((i) => {
    const n = Rv(i, r), a = { ...i, source: n.source, stat_type: n.stat_type, stat_period: n.stat_period };
    return n.group_by ? a.group_by = n.group_by : delete a.group_by, a;
  }), e = { ...r, series: t };
  return delete e.group_by, e;
}
const FE = ["color", "gradient", "header_color"];
function VE(r) {
  const { draw: t, group_by: e, ...i } = r, n = { ...i, in_chart: t !== "none", group_by: LE(e) };
  for (const a of FE) n[a] || (n[a] = void 0);
  return (t === "line" || t === "area" || t === "bar") && (n.type = t), n;
}
function Sa(r, t, e) {
  const i = r.series.map((a, o) => o === t ? { ...a, ...e } : a), n = e.y_axis;
  return !n || r.series.some((a) => (a.y_axis ?? "left") === n) ? { ...r, series: i } : { ...r, series: i, y_axes: { ...r.y_axes, [n]: { ...r.y_axes[n], show: !0 } } };
}
function $E(r, t) {
  var n;
  const e = Rv(r.series[0] ?? {}, r), i = ((n = r.series[0]) == null ? void 0 : n.type) ?? "area";
  return { ...r, series: [...r.series, qh({ entity: t, type: i, source: e.source, stat_type: e.stat_type, stat_period: e.stat_period })] };
}
function HE(r, t) {
  return { ...r, series: r.series.filter((e, i) => i !== t) };
}
function GE(r, t, e) {
  if (e < 0 || e >= r.series.length || t === e) return r;
  const i = [...r.series], [n] = i.splice(t, 1);
  return i.splice(e, 0, n), { ...r, series: i };
}
function WE(r, t) {
  if (t.length !== 0)
    return { mode: (r == null ? void 0 : r.mode) ?? "step", stops: t, ...r != null && r.relative ? { relative: !0 } : {} };
}
function dc(r) {
  if (Array.isArray(r)) return r.map((e) => dc(e));
  if (r === null || typeof r != "object") return r;
  const t = {};
  for (const [e, i] of Object.entries(r)) {
    if (i === "" || i === void 0 || i === null) continue;
    const n = dc(i);
    n && typeof n == "object" && !Array.isArray(n) && Object.keys(n).length === 0 || (t[e] = n);
  }
  return t;
}
const UE = [["chart", "Chart"], ["series", "Series"], ["axes", "Axes"], ["colours", "Colours"]], YE = { color: "colour", gradient: "gradient", header_color: "header colour" }, XE = {
  title: "Title",
  horizontal: "Horizontal bars",
  source: "Source",
  height: "Height",
  hours: "Hours",
  days: "Days",
  start: "Start at",
  offset_hours: "Offset (hours, -24 = yesterday)",
  stat_type: "Statistic",
  stat_period: "Period",
  minutes: "Bucket (minutes, 0 = off)",
  every: "Bucket size (0 = off)",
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
  header_color: "Header colour",
  series: "Series (0 = first in chart)",
  find: "Find",
  marker: "Dashes under the bars",
  footer: "Footer sentence"
};
let Oy;
function ZE() {
  return customElements.get("ha-form") && customElements.get("ha-entity-picker") ? Promise.resolve() : (Oy ?? (Oy = (async () => {
    var i, n;
    const r = window;
    if (!r.loadCardHelpers) return;
    const e = await (await r.loadCardHelpers()).createCardElement({ type: "entities", entities: [] });
    await ((n = (i = e == null ? void 0 : e.constructor) == null ? void 0 : i.getConfigElement) == null ? void 0 : n.call(i)), await customElements.whenDefined("ha-form");
  })().catch(() => {
  })), Oy);
}
const gl = class gl extends yn {
  constructor() {
    super(), this._label = (t) => t.title ?? XE[t.name] ?? t.name, this._tab = "chart", this._open = -1, this._ready = !!customElements.get("ha-form");
  }
  setConfig(t) {
    this._config = Kh(t);
  }
  connectedCallback() {
    super.connectedCallback(), this._ready || ZE().then(() => {
      this._ready = !!customElements.get("ha-form");
    });
  }
  _emit(t) {
    const e = Kh(dc(t));
    this._config = e;
    const { chart: i, ...n } = e;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: n }, bubbles: !0, composed: !0 }));
  }
  _form(t, e, i) {
    return J`<ha-form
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
    return t ? J`
      <div class="tabs" role="tablist">
        ${UE.map(([e, i]) => J`<button
          role="tab" class=${this._tab === e ? "active" : ""} aria-selected=${this._tab === e}
          @click=${() => this._tab = e}>${i}</button>`)}
      </div>
      <div class="body">
        ${this._ready ? this._renderTab(t) : J`<div class="hint">Loading editor…</div>`}
      </div>
    ` : rt;
  }
  _renderTab(t) {
    switch (this._tab) {
      case "chart":
        return J`${this._foldedForm(t, IE(), (e) => this._emit({ ...t, ...e }), {
          "Min / max / average": this._resetButtons([[
            "average line colour",
            t.markers.avg_color,
            () => this._emit({ ...t, markers: { ...t.markers, avg_color: void 0 } })
          ]])
        })}
          <ha-expansion-panel outlined .header=${t.tabs.length ? `Range tabs (${t.tabs.length})` : "Range tabs"}>
            <div class="fold">
              <p class="hint">Buttons above the chart that switch the time span. The first tab is used until one is picked.</p>
              ${this._tabsEditor(t)}
            </div>
          </ha-expansion-panel>`;
      case "series":
        return this._renderSeries(t);
      case "axes":
        return J`${this._form(
          t.y_axes,
          NE(t.series.some((e) => e.y_axis === "right")),
          (e) => this._emit({ ...t, y_axes: { ...t.y_axes, ...e } })
        )}
          ${t.series.length ? J`<p class="hint">Per series: which axis it uses, stacking, and value scaling.</p>` : rt}
          ${t.series.map((e, i) => {
          var n, a;
          return J`
            <ha-expansion-panel outlined .header=${e.name || ((a = (n = this.hass) == null ? void 0 : n.states[e.entity]) == null ? void 0 : a.attributes.friendly_name) || e.entity || "(no entity)"}>
              <div class="fold">
                ${this._form(e, OE(e.in_chart), (o) => this._emit(Sa(Xh(t), i, o)))}
              </div>
            </ha-expansion-panel>`;
        })}`;
      case "colours":
        return this._renderColours(t);
    }
  }
  _renderSeries(t) {
    return J`
      ${t.series.length === 0 ? J`<div class="hint">No series yet. Pick an entity below.</div>` : rt}
      ${t.series.map((e, i) => {
      var o, s;
      const n = e.color ?? xa[i % xa.length], a = this._open === i;
      return J`
          <div class="row ${a ? "open" : ""}">
            <button class="row-head" @click=${() => this._open = a ? -1 : i} aria-expanded=${a}>
              <span class="dot" style="background:${n}"></span>
              <span class="row-name">${e.name || ((s = (o = this.hass) == null ? void 0 : o.states[e.entity]) == null ? void 0 : s.attributes.friendly_name) || e.entity || "(no entity)"}</span>
              <span class="row-sub">${e.entity}</span>
            </button>
            <button class="icon" title="Move up" ?disabled=${i === 0} @click=${() => this._move(i, i - 1)}>↑</button>
            <button class="icon" title="Move down" ?disabled=${i === t.series.length - 1} @click=${() => this._move(i, i + 1)}>↓</button>
            <button class="icon" title="Remove" @click=${() => {
        this._open = -1, this._emit(HE(t, i));
      }}>✕</button>
          </div>
          ${a ? J`<div class="panel">
            ${this._foldedForm(
        Ey(e, t),
        RE(t.horizontal, e.source || t.source, Ey(e, t).draw),
        (l) => this._emit(Sa(Xh(t), i, VE(l))),
        {
          Style: this._colourResets(e, ["color", "gradient"], (l) => this._emit(Sa(t, i, { [l]: void 0 }))),
          Header: this._colourResets(e, ["header_color"], (l) => this._emit(Sa(t, i, { [l]: void 0 })))
        }
      )}
            <h4>Series thresholds</h4>
            ${this._stopsEditor(e.thresholds, (l) => this._emit(Sa(t, i, { thresholds: l })))}
          </div>` : rt}
        `;
    })}
      <div class="add">
        ${this._form({ add: "" }, [{ name: "add", selector: { entity: {} } }], (e) => {
      e.add && (this._open = t.series.length, this._emit($E(Xh(t), e.add)));
    })}
      </div>
    `;
  }
  /**
   * ha-form with its top-level folds drawn here instead of by ha-form, so a fold can hold more than form fields
   * (the colour reset buttons, keyed by fold title). Unnamed folds edit `data` itself; named ones edit `data[name]`.
   */
  _foldedForm(t, e, i, n = {}) {
    const a = [];
    for (const o of e)
      o.type === "expandable" ? a.push(o) : Array.isArray(a[a.length - 1]) ? a[a.length - 1].push(o) : a.push([o]);
    return J`${SE(a, (o, s) => Array.isArray(o) ? `form-${s}` : `fold-${o.title ?? o.name}`, (o) => {
      if (Array.isArray(o)) return this._form(t, o, i);
      const s = !!o.name;
      return J`<ha-expansion-panel outlined .header=${o.title ?? o.name} .expanded=${!!o.expanded}>
        <div class="fold">
          ${this._form(
        s ? t[o.name] ?? {} : t,
        o.schema ?? [],
        (l) => i(s ? { ...t, [o.name]: l } : l)
      )}
          ${n[o.title ?? ""] ?? rt}
        </div>
      </ha-expansion-panel>`;
    })}`;
  }
  /** The colour picker cannot be emptied, so each colour that is set gets a button to go back to the default. */
  _colourResets(t, e, i) {
    return this._resetButtons(e.map((n) => [YE[n], t[n], () => i(n)]));
  }
  _resetButtons(t) {
    const e = t.filter(([, i]) => i);
    return e.length ? J`<div class="resets">
      ${e.map(([i, n, a]) => J`<button class="add-btn reset" title="Back to the default" @click=${a}>
        <span class="swatch" style="background:${n}"></span>↺ Reset ${i}</button>`)}
    </div>` : rt;
  }
  _move(t, e) {
    const i = this._config;
    this._open === t && (this._open = e), this._emit(GE(i, t, e));
  }
  _renderColours(t) {
    return J`
      <h4>Thresholds (all series)</h4>
      <p class="hint">Colour by value. Series thresholds (Series tab) override these.</p>
      ${this._stopsEditor(t.thresholds, (e) => this._emit({ ...t, thresholds: e }))}
      <h4>Reference lines</h4>
      ${this._annotationsEditor(t)}
    `;
  }
  _stopsEditor(t, e) {
    const i = (t == null ? void 0 : t.stops) ?? [], n = (a) => e(WE(t, a));
    return J`
      <div class="list">
        ${i.length ? J`<label class="inline">Mode
          <select .value=${(t == null ? void 0 : t.mode) ?? "step"} @change=${(a) => e({ mode: a.target.value, stops: i })}>
            <option value="step">Step (hard colour bands)</option>
            <option value="gradient">Gradient (blend between stops)</option>
          </select></label>
          <label class="inline"><input type="checkbox" .checked=${!!(t != null && t.relative)} @change=${(a) => e({ mode: (t == null ? void 0 : t.mode) ?? "step", stops: i, ...a.target.checked ? { relative: !0 } : {} })}>
            Relative to the data's range (values are %, 0 = lowest, 100 = highest)</label>` : rt}
        ${i.map((a, o) => J`<div class="line">
          <label>${t != null && t.relative ? "From %" : "From value"} <input type="number" step="any" .value=${String(a.value)}
            @change=${(s) => n(i.map((l, u) => u === o ? { ...l, value: Number(s.target.value) } : l))}></label>
          <label>Colour <input type="color" .value=${a.color}
            @change=${(s) => n(i.map((l, u) => u === o ? { ...l, color: s.target.value } : l))}></label>
          <button class="icon" title="Remove stop" @click=${() => n(i.filter((s, l) => l !== o))}>✕</button>
        </div>`)}
        <button class="add-btn" @click=${() => {
      const a = i[i.length - 1];
      n([...i, { value: a ? a.value + 10 : 0, color: xa[i.length % xa.length] }]);
    }}>+ Add colour stop</button>
      </div>
    `;
  }
  _tabsEditor(t) {
    const e = t.tabs, i = (o) => this._emit(BE(t, o)), n = (o, s) => i(e.map((l, u) => u === o ? { ...l, ...s } : l)), a = (o, s) => {
      if (s < 0 || s >= e.length) return;
      const l = [...e], [u] = l.splice(o, 1);
      l.splice(s, 0, u), i(l);
    };
    return J`<div class="list">
      ${e.map((o, s) => J`<div class="tab-item">
        <div class="line">
          <label>Label <input type="text" .value=${o.label}
            @change=${(l) => n(s, { label: l.target.value })}></label>
          <button class="icon" title="Move up" ?disabled=${s === 0} @click=${() => a(s, s - 1)}>↑</button>
          <button class="icon" title="Move down" ?disabled=${s === e.length - 1} @click=${() => a(s, s + 1)}>↓</button>
          <button class="icon" title="Remove tab" @click=${() => i(e.filter((l, u) => u !== s))}>✕</button>
        </div>
        ${this._form(o.span, Zb(), (l) => n(s, { span: l }))}
      </div>`)}
      <button class="add-btn" @click=${() => i([...e, { label: `Tab ${e.length + 1}`, span: { ...t.span } }])}>+ Add tab</button>
    </div>`;
  }
  _annotationsEditor(t) {
    const e = t.annotations, i = (a) => this._emit({ ...t, annotations: a }), n = (a, o) => i(e.map((s, l) => l === a ? { ...s, ...o } : s));
    return J`<div class="list">
      ${e.map((a, o) => J`<div class="line">
        <label>Value <input type="number" step="any" .value=${String(a.y)}
          @change=${(s) => n(o, { y: Number(s.target.value) })}></label>
        <label>Label <input type="text" .value=${a.label ?? ""}
          @change=${(s) => n(o, { label: s.target.value || void 0 })}></label>
        <label>Colour <input type="color" .value=${a.color ?? "#a6a6a6"}
          @change=${(s) => n(o, { color: s.target.value })}></label>
        ${a.color ? J`<button class="icon" title="Reset colour to the default" @click=${() => n(o, { color: void 0 })}>↺</button>` : rt}
        <label>Axis <select .value=${a.axis ?? "left"}
          @change=${(s) => n(o, { axis: s.target.value })}>
          <option value="left">Left</option><option value="right">Right</option></select></label>
        <button class="icon" title="Remove line" @click=${() => i(e.filter((s, l) => l !== o))}>✕</button>
      </div>`)}
      <button class="add-btn" @click=${() => i([...e, { y: 0, axis: "left" }])}>+ Add reference line</button>
    </div>`;
  }
};
gl.properties = {
  hass: { attribute: !1 },
  _config: { state: !0 },
  _tab: { state: !0 },
  _open: { state: !0 },
  _ready: { state: !0 }
}, gl.styles = zy`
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
    .resets { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px; }
    .reset { display: inline-flex; align-items: center; gap: 6px; }
    .swatch { width: 12px; height: 12px; border-radius: 3px; border: 1px solid var(--divider-color, #444); }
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
let pc = gl;
const qE = "0.9.1", KE = {
  version: qE
}, QE = KE.version;
customElements.get("charmex-card") || customElements.define("charmex-card", cc);
customElements.get("charmex-card-editor") || customElements.define("charmex-card-editor", pc);
const dl = window;
dl.customCards = dl.customCards ?? [];
dl.customCards.some((r) => r.type === "charmex-card") || dl.customCards.push({
  type: "charmex-card",
  name: "CharMeX",
  description: "Charts with a UI editor",
  preview: !0
});
console.info(
  `%c CharMeX %c ${QE} `,
  "color:#171717;background:#ff9800;font-weight:700",
  "color:#ff9800;background:#202124"
);
export {
  QE as VERSION
};
