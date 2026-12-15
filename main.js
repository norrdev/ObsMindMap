var eh = Object.create;
var {
    getPrototypeOf: th,
    defineProperty: Ft,
    getOwnPropertyNames: va,
    getOwnPropertyDescriptor: nh,
  } = Object,
  Zr = Object.prototype.hasOwnProperty;
function xa(e) {
  return this[e];
}
var rh,
  ih,
  fe = (e, t, n) => {
    var r = e != null && typeof e === "object";
    if (r) {
      var i = t ? (rh ??= new WeakMap()) : (ih ??= new WeakMap()),
        o = i.get(e);
      if (o) return o;
    }
    n = e != null ? eh(th(e)) : {};
    let a =
      t || !e || !e.__esModule || !Zr.call(e, "default")
        ? Ft(n, "default", { value: e, enumerable: !0 })
        : n;
    if ((e && typeof e === "object") || typeof e === "function") {
      for (let s of va(e))
        if (!Zr.call(a, s)) Ft(a, s, { get: xa.bind(e, s), enumerable: !0 });
    }
    if (r) i.set(e, a);
    return a;
  },
  oh = (e) => {
    var t = (Ea ??= new WeakMap()).get(e),
      n;
    if (t) return t;
    if (
      ((t = Ft({}, "__esModule", { value: !0 })),
      (e && typeof e === "object") || typeof e === "function")
    ) {
      for (var r of va(e))
        if (!Zr.call(t, r))
          Ft(t, r, {
            get: xa.bind(e, r),
            enumerable: !(n = nh(e, r)) || n.enumerable,
          });
    }
    return (Ea.set(e, t), t);
  },
  Ea,
  ah = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports);
var sh = (e) => e;
function lh(e, t) {
  this[e] = sh.bind(null, t);
}
var wa = (e, t) => {
  for (var n in t)
    Ft(e, n, {
      get: t[n],
      enumerable: !0,
      configurable: !0,
      set: lh.bind(t, n),
    });
};
var v = (e, t, n) => () => {
  if (e)
    try {
      t = e((e = 0));
    } catch (r) {
      n = [r];
    }
  if (n) throw n[0];
  return t;
};
var ir = -1,
  It = 0,
  ct = 1,
  Ot = 2,
  ln = 3,
  cn = 4,
  un = 5,
  dn = 6,
  or = 7,
  ar = 8;
var k_,
  Kl,
  Gl = (e, t) => {
    switch (e) {
      case "Function":
      case "SharedWorker":
      case "Worker":
      case "eval":
      case "setInterval":
      case "setTimeout":
        throw TypeError("unable to deserialize " + e);
    }
    return new Kl[e](t);
  },
  S_ = (e, t) => {
    let n = (i, o) => (e.set(o, i), i),
      r = (i) => {
        if (e.has(i)) return e.get(i);
        let [o, a] = t[i];
        switch (o) {
          case It:
          case ir:
            return n(a, i);
          case ct: {
            let s = n([], i);
            for (let l of a) s.push(r(l));
            return s;
          }
          case Ot: {
            let s = n({}, i);
            for (let [l, c] of a) {
              let u = r(l),
                d = r(c);
              if (u === "__proto__")
                k_(s, u, {
                  value: d,
                  configurable: !0,
                  enumerable: !0,
                  writable: !0,
                });
              else s[u] = d;
            }
            return s;
          }
          case ln:
            return n(new Date(a), i);
          case cn: {
            let { source: s, flags: l } = a;
            return n(new RegExp(s, l), i);
          }
          case un: {
            let s = n(new Map(), i);
            for (let [l, c] of a) s.set(r(l), r(c));
            return s;
          }
          case dn: {
            let s = n(new Set(), i);
            for (let l of a) s.add(r(l));
            return s;
          }
          case or: {
            let { name: s, message: l } = a;
            return n(typeof Kl[s] === "function" ? Gl(s, l) : Error(l), i);
          }
          case ar:
            return n(BigInt(a), i);
          case "BigInt":
            return n(Object(BigInt(a)), i);
          case "ArrayBuffer":
            return n(new Uint8Array(a).buffer, a);
          case "DataView": {
            let { buffer: s } = new Uint8Array(a);
            return n(new DataView(s), a);
          }
          case "-0":
            return -0;
        }
        return n(Gl(o, a), i);
      };
    return r;
  },
  yo = (e) => S_(new Map(), e)(0);
var ql = v(() => {
  (({ defineProperty: k_ } = Object),
    (Kl = typeof self === "object" ? self : globalThis));
});
var ut = "",
  M_,
  T_,
  A_,
  pn = (e) => {
    let t = typeof e;
    if (t !== "object" || !e) return [It, t];
    let n = M_.call(e).slice(8, -1);
    switch (n) {
      case "Array":
        return [ct, ut];
      case "Object":
        return [Ot, ut];
      case "Date":
        return [ln, ut];
      case "RegExp":
        return [cn, ut];
      case "Map":
        return [un, ut];
      case "Set":
        return [dn, ut];
      case "DataView":
        return [ct, n];
    }
    if (n.includes("Array")) return [ct, n];
    if (e instanceof Error) return [or, e.name || "Error"];
    return [Ot, n];
  },
  sr = ([e, t]) => e === It && (t === "function" || t === "symbol"),
  C_ = (e, t, n, r) => {
    let i = (a, s) => {
        let l = r.push(a) - 1;
        return (n.set(s, l), l);
      },
      o = (a) => {
        if (n.has(a)) return n.get(a);
        let [s, l] = pn(a);
        switch (s) {
          case It: {
            let u = a;
            switch (l) {
              case "bigint":
                ((s = ar), (u = a.toString()));
                break;
              case "number":
                if (!a && A_(a, -0)) return r.push(["-0"]) - 1;
                break;
              case "function":
              case "symbol":
                if (e) throw TypeError("unable to serialize " + l);
                u = null;
                break;
              case "undefined":
                return i([ir], a);
            }
            return i([s, u], a);
          }
          case ct: {
            if (l) {
              let f = a;
              if (l === "DataView") f = new Uint8Array(a.buffer);
              else if (l === "ArrayBuffer") f = new Uint8Array(a);
              return i([l, [...f]], a);
            }
            let u = [],
              d = i([s, u], a);
            for (let f of a) u.push(o(f));
            return d;
          }
          case Ot: {
            if (l)
              switch (l) {
                case "BigInt":
                  return i([l, a.toString()], a);
                case "Boolean":
                case "Number":
                case "String":
                  return i([l, a.valueOf()], a);
              }
            if (t && "toJSON" in a) return o(a.toJSON());
            let u = [],
              d = i([s, u], a);
            for (let f of T_(a))
              if (e || !sr(pn(a[f]))) u.push([o(f), o(a[f])]);
            return d;
          }
          case ln:
            return i([s, isNaN(a.getTime()) ? ut : a.toISOString()], a);
          case cn: {
            let { source: u, flags: d } = a;
            return i([s, { source: u, flags: d }], a);
          }
          case un: {
            let u = [],
              d = i([s, u], a);
            for (let [f, p] of a)
              if (e || !(sr(pn(f)) || sr(pn(p)))) u.push([o(f), o(p)]);
            return d;
          }
          case dn: {
            let u = [],
              d = i([s, u], a);
            for (let f of a) if (e || !sr(pn(f))) u.push(o(f));
            return d;
          }
        }
        let { message: c } = a;
        return i([s, { name: l, message: c }], a);
      };
    return o;
  },
  _o = (e, { json: t, lossy: n } = {}) => {
    let r = [];
    return (C_(!(t || n), !!t, new Map(), r)(e), r);
  };
var Wl = v(() => {
  (({ toString: M_ } = {}), ({ keys: T_, is: A_ } = Object));
});
var qe;
var lr = v(() => {
  ql();
  Wl();
  qe =
    typeof structuredClone === "function"
      ? (e, t) =>
          t && ("json" in t || "lossy" in t) ? yo(_o(e, t)) : structuredClone(e)
      : (e, t) => yo(_o(e, t));
});
function Vl(e) {
  return t;
  function t(n) {
    let r = (n && n.position && n.position[e]) || {};
    if (
      typeof r.line === "number" &&
      r.line > 0 &&
      typeof r.column === "number" &&
      r.column > 0
    )
      return {
        line: r.line,
        column: r.column,
        offset:
          typeof r.offset === "number" && r.offset > -1 ? r.offset : void 0,
      };
  }
}
function fn(e) {
  let t = ur(e),
    n = cr(e);
  if (t && n) return { start: t, end: n };
}
var cr, ur;
var Yl = v(() => {
  ((cr = Vl("end")), (ur = Vl("start")));
});
var dr = v(() => {
  Yl();
});
var dt, ze;
var Eo = v(() => {
  ((dt = ["ariaDescribedBy", "ariaLabel", "ariaLabelledBy"]),
    (ze = {
      ancestors: {
        tbody: ["table"],
        td: ["table"],
        th: ["table"],
        thead: ["table"],
        tfoot: ["table"],
        tr: ["table"],
      },
      attributes: {
        a: [
          ...dt,
          "dataFootnoteBackref",
          "dataFootnoteRef",
          ["className", "data-footnote-backref"],
          "href",
        ],
        blockquote: ["cite"],
        code: [["className", /^language-./]],
        del: ["cite"],
        div: ["itemScope", "itemType"],
        dl: [...dt],
        h2: [["className", "sr-only"]],
        img: [...dt, "longDesc", "src"],
        input: [
          ["disabled", !0],
          ["type", "checkbox"],
        ],
        ins: ["cite"],
        li: [["className", "task-list-item"]],
        ol: [...dt, ["className", "contains-task-list"]],
        q: ["cite"],
        section: ["dataFootnotes", ["className", "footnotes"]],
        source: ["srcSet"],
        summary: [...dt],
        table: [...dt],
        ul: [...dt, ["className", "contains-task-list"]],
        "*": [
          "abbr",
          "accept",
          "acceptCharset",
          "accessKey",
          "action",
          "align",
          "alt",
          "axis",
          "border",
          "cellPadding",
          "cellSpacing",
          "char",
          "charOff",
          "charSet",
          "checked",
          "clear",
          "colSpan",
          "color",
          "cols",
          "compact",
          "coords",
          "dateTime",
          "dir",
          "encType",
          "frame",
          "hSpace",
          "headers",
          "height",
          "hrefLang",
          "htmlFor",
          "id",
          "isMap",
          "itemProp",
          "label",
          "lang",
          "maxLength",
          "media",
          "method",
          "multiple",
          "name",
          "noHref",
          "noShade",
          "noWrap",
          "open",
          "prompt",
          "readOnly",
          "rev",
          "rowSpan",
          "rows",
          "rules",
          "scope",
          "selected",
          "shape",
          "size",
          "span",
          "start",
          "summary",
          "tabIndex",
          "title",
          "useMap",
          "vAlign",
          "value",
          "width",
        ],
      },
      clobber: ["ariaDescribedBy", "ariaLabelledBy", "id", "name"],
      clobberPrefix: "user-content-",
      protocols: {
        cite: ["http", "https"],
        href: ["http", "https", "irc", "ircs", "mailto", "xmpp"],
        longDesc: ["http", "https"],
        src: ["http", "https"],
      },
      required: { input: { disabled: !0, type: "checkbox" } },
      strip: ["script"],
      tagNames: [
        "a",
        "b",
        "blockquote",
        "br",
        "code",
        "dd",
        "del",
        "details",
        "div",
        "dl",
        "dt",
        "em",
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "hr",
        "i",
        "img",
        "input",
        "ins",
        "kbd",
        "li",
        "ol",
        "p",
        "picture",
        "pre",
        "q",
        "rp",
        "rt",
        "ruby",
        "s",
        "samp",
        "section",
        "source",
        "span",
        "strike",
        "strong",
        "sub",
        "summary",
        "sup",
        "table",
        "tbody",
        "td",
        "tfoot",
        "th",
        "thead",
        "tr",
        "tt",
        "ul",
        "var",
      ],
    }));
});
function vo(e, t) {
  let n = { type: "root", children: [] },
    r = { schema: t ? { ...ze, ...t } : ze, stack: [] },
    i = Ql(r, e);
  if (i)
    if (Array.isArray(i))
      if (i.length === 1) n = i[0];
      else n.children = i;
    else n = i;
  return n;
}
function Ql(e, t) {
  if (t && typeof t === "object") {
    let n = t;
    switch (typeof n.type === "string" ? n.type : "") {
      case "comment":
        return I_(e, n);
      case "doctype":
        return O_(e, n);
      case "element":
        return R_(e, n);
      case "root":
        return D_(e, n);
      case "text":
        return L_(e, n);
      default:
    }
  }
}
function I_(e, t) {
  if (e.schema.allowComments) {
    let n = typeof t.value === "string" ? t.value : "",
      r = n.indexOf("-->"),
      o = { type: "comment", value: r < 0 ? n : n.slice(0, r) };
    return (hn(o, t), o);
  }
}
function O_(e, t) {
  if (e.schema.allowDoctypes) {
    let n = { type: "doctype" };
    return (hn(n, t), n);
  }
}
function R_(e, t) {
  let n = typeof t.tagName === "string" ? t.tagName : "";
  e.stack.push(n);
  let r = Jl(e, t.children),
    i = P_(e, t.properties);
  e.stack.pop();
  let o = !1;
  if (n && n !== "*" && (!e.schema.tagNames || e.schema.tagNames.includes(n))) {
    if (((o = !0), e.schema.ancestors && We.call(e.schema.ancestors, n))) {
      let s = e.schema.ancestors[n],
        l = -1;
      o = !1;
      while (++l < s.length) if (e.stack.includes(s[l])) o = !0;
    }
  }
  if (!o) return e.schema.strip && !e.schema.strip.includes(n) ? r : void 0;
  let a = { type: "element", tagName: n, properties: i, children: r };
  return (hn(a, t), a);
}
function D_(e, t) {
  let r = { type: "root", children: Jl(e, t.children) };
  return (hn(r, t), r);
}
function L_(e, t) {
  let r = { type: "text", value: typeof t.value === "string" ? t.value : "" };
  return (hn(r, t), r);
}
function Jl(e, t) {
  let n = [];
  if (Array.isArray(t)) {
    let r = t,
      i = -1;
    while (++i < r.length) {
      let o = Ql(e, r[i]);
      if (o)
        if (Array.isArray(o)) n.push(...o);
        else n.push(o);
    }
  }
  return n;
}
function P_(e, t) {
  let n = e.stack[e.stack.length - 1],
    r = e.schema.attributes,
    i = e.schema.required,
    o = r && We.call(r, n) ? r[n] : void 0,
    a = r && We.call(r, "*") ? r["*"] : void 0,
    s = t && typeof t === "object" ? t : {},
    l = {},
    c;
  for (c in s)
    if (We.call(s, c)) {
      let u = s[c],
        d = Xl(e, Zl(o, c), c, u);
      if (d === null || d === void 0) d = Xl(e, Zl(a, c), c, u);
      if (d !== null && d !== void 0) l[c] = d;
    }
  if (i && We.call(i, n)) {
    let u = i[n];
    for (c in u) if (We.call(u, c) && !We.call(l, c)) l[c] = u[c];
  }
  return l;
}
function Xl(e, t, n, r) {
  return t ? (Array.isArray(r) ? B_(e, t, n, r) : jl(e, t, n, r)) : void 0;
}
function B_(e, t, n, r) {
  let i = -1,
    o = [];
  while (++i < r.length) {
    let a = jl(e, t, n, r[i]);
    if (typeof a === "number" || typeof a === "string") o.push(a);
  }
  return o;
}
function jl(e, t, n, r) {
  if (typeof r !== "boolean" && typeof r !== "number" && typeof r !== "string")
    return;
  if (!U_(e, n, r)) return;
  if (typeof t === "object" && t.length > 1) {
    let i = !1,
      o = 0;
    while (++o < t.length) {
      let a = t[o];
      if (a && typeof a === "object" && "flags" in a) {
        if (a.test(String(r))) {
          i = !0;
          break;
        }
      } else if (a === r) {
        i = !0;
        break;
      }
    }
    if (!i) return;
  }
  return e.schema.clobber &&
    e.schema.clobberPrefix &&
    e.schema.clobber.includes(n)
    ? e.schema.clobberPrefix + r
    : r;
}
function U_(e, t, n) {
  let r =
    e.schema.protocols && We.call(e.schema.protocols, t)
      ? e.schema.protocols[t]
      : void 0;
  if (!r || r.length === 0) return !0;
  let i = String(n),
    o = i.indexOf(":"),
    a = i.indexOf("?"),
    s = i.indexOf("#"),
    l = i.indexOf("/");
  if (o < 0 || (l > -1 && o > l) || (a > -1 && o > a) || (s > -1 && o > s))
    return !0;
  let c = -1;
  while (++c < r.length) {
    let u = r[c];
    if (o === u.length && i.slice(0, u.length) === u) return !0;
  }
  return !1;
}
function hn(e, t) {
  let n = fn(t);
  if (t.data) e.data = qe(t.data);
  if (n) e.position = n;
}
function Zl(e, t) {
  let n,
    r = -1;
  if (e)
    while (++r < e.length) {
      let i = e[r],
        o = typeof i === "string" ? i : i[0];
      if (o === t) return i;
      if (o === "data*") n = i;
    }
  if (t.length > 4 && t.slice(0, 4).toLowerCase() === "data") return n;
}
var We;
var ec = v(() => {
  lr();
  dr();
  Eo();
  We = {}.hasOwnProperty;
});
var tc = v(() => {
  ec();
  Eo();
});
var nc;
var rc = v(() => {
  nc = [
    "area",
    "base",
    "basefont",
    "bgsound",
    "br",
    "col",
    "command",
    "embed",
    "frame",
    "hr",
    "image",
    "img",
    "input",
    "keygen",
    "link",
    "meta",
    "param",
    "source",
    "track",
    "wbr",
  ];
});
class Ve {
  constructor(e, t, n) {
    if (((this.normal = t), (this.property = e), n)) this.space = n;
  }
}
var xo = v(() => {
  Ve.prototype.normal = {};
  Ve.prototype.property = {};
  Ve.prototype.space = void 0;
});
function wo(e, t) {
  let n = {},
    r = {};
  for (let i of e) (Object.assign(n, i.property), Object.assign(r, i.normal));
  return new Ve(n, r, t);
}
var ic = v(() => {
  xo();
});
function mn(e) {
  return e.toLowerCase();
}
class le {
  constructor(e, t) {
    ((this.attribute = t), (this.property = e));
  }
}
var No = v(() => {
  le.prototype.attribute = "";
  le.prototype.booleanish = !1;
  le.prototype.boolean = !1;
  le.prototype.commaOrSpaceSeparated = !1;
  le.prototype.commaSeparated = !1;
  le.prototype.defined = !1;
  le.prototype.mustUseProperty = !1;
  le.prototype.number = !1;
  le.prototype.overloadedBoolean = !1;
  le.prototype.property = "";
  le.prototype.spaceSeparated = !1;
  le.prototype.space = void 0;
});
var gn = {};
wa(gn, {
  boolean: () => U,
  booleanish: () => re,
  commaOrSpaceSeparated: () => be,
  commaSeparated: () => $e,
  number: () => k,
  overloadedBoolean: () => pr,
  spaceSeparated: () => V,
});
function pt() {
  return 2 ** ++F_;
}
var F_ = 0,
  U,
  re,
  pr,
  k,
  V,
  $e,
  be;
var bn = v(() => {
  ((U = pt()),
    (re = pt()),
    (pr = pt()),
    (k = pt()),
    (V = pt()),
    ($e = pt()),
    (be = pt()));
});
function oc(e, t, n) {
  if (n) e[t] = n;
}
var ko, Rt;
var So = v(() => {
  No();
  bn();
  ko = Object.keys(gn);
  Rt = class Rt extends le {
    constructor(e, t, n, r) {
      let i = -1;
      super(e, t);
      if ((oc(this, "space", r), typeof n === "number"))
        while (++i < ko.length) {
          let o = ko[i];
          oc(this, ko[i], (n & gn[o]) === gn[o]);
        }
    }
  };
  Rt.prototype.defined = !0;
});
function xe(e) {
  let t = {},
    n = {};
  for (let [r, i] of Object.entries(e.properties)) {
    let o = new Rt(r, e.transform(e.attributes || {}, r), i, e.space);
    if (e.mustUseProperty && e.mustUseProperty.includes(r))
      o.mustUseProperty = !0;
    ((t[r] = o), (n[mn(r)] = r), (n[mn(o.attribute)] = r));
  }
  return new Ve(t, n, e.space);
}
var ft = v(() => {
  So();
  xo();
});
var Mo;
var ac = v(() => {
  ft();
  bn();
  Mo = xe({
    properties: {
      ariaActiveDescendant: null,
      ariaAtomic: re,
      ariaAutoComplete: null,
      ariaBusy: re,
      ariaChecked: re,
      ariaColCount: k,
      ariaColIndex: k,
      ariaColSpan: k,
      ariaControls: V,
      ariaCurrent: null,
      ariaDescribedBy: V,
      ariaDetails: null,
      ariaDisabled: re,
      ariaDropEffect: V,
      ariaErrorMessage: null,
      ariaExpanded: re,
      ariaFlowTo: V,
      ariaGrabbed: re,
      ariaHasPopup: null,
      ariaHidden: re,
      ariaInvalid: null,
      ariaKeyShortcuts: null,
      ariaLabel: null,
      ariaLabelledBy: V,
      ariaLevel: k,
      ariaLive: null,
      ariaModal: re,
      ariaMultiLine: re,
      ariaMultiSelectable: re,
      ariaOrientation: null,
      ariaOwns: V,
      ariaPlaceholder: null,
      ariaPosInSet: k,
      ariaPressed: re,
      ariaReadOnly: re,
      ariaRelevant: null,
      ariaRequired: re,
      ariaRoleDescription: V,
      ariaRowCount: k,
      ariaRowIndex: k,
      ariaRowSpan: k,
      ariaSelected: re,
      ariaSetSize: k,
      ariaSort: null,
      ariaValueMax: k,
      ariaValueMin: k,
      ariaValueNow: k,
      ariaValueText: null,
      role: null,
    },
    transform(e, t) {
      return t === "role" ? t : "aria-" + t.slice(4).toLowerCase();
    },
  });
});
function fr(e, t) {
  return t in e ? e[t] : t;
}
function hr(e, t) {
  return fr(e, t.toLowerCase());
}
var To = () => {};
var sc;
var lc = v(() => {
  To();
  ft();
  bn();
  sc = xe({
    attributes: {
      acceptcharset: "accept-charset",
      classname: "class",
      htmlfor: "for",
      httpequiv: "http-equiv",
    },
    mustUseProperty: ["checked", "multiple", "muted", "selected"],
    properties: {
      abbr: null,
      accept: $e,
      acceptCharset: V,
      accessKey: V,
      action: null,
      allow: null,
      allowFullScreen: U,
      allowPaymentRequest: U,
      allowUserMedia: U,
      alpha: U,
      alt: null,
      as: null,
      async: U,
      autoCapitalize: null,
      autoComplete: V,
      autoFocus: U,
      autoPlay: U,
      blocking: V,
      capture: null,
      charSet: null,
      checked: U,
      cite: null,
      className: V,
      closedBy: null,
      colorSpace: null,
      cols: k,
      colSpan: k,
      command: null,
      commandFor: null,
      content: null,
      contentEditable: re,
      controls: U,
      controlsList: V,
      coords: k | $e,
      crossOrigin: null,
      data: null,
      dateTime: null,
      decoding: null,
      default: U,
      defer: U,
      dir: null,
      dirName: null,
      disabled: U,
      download: pr,
      draggable: re,
      encType: null,
      enterKeyHint: null,
      fetchPriority: null,
      form: null,
      formAction: null,
      formEncType: null,
      formMethod: null,
      formNoValidate: U,
      formTarget: null,
      headers: V,
      height: k,
      hidden: pr,
      high: k,
      href: null,
      hrefLang: null,
      htmlFor: V,
      httpEquiv: V,
      id: null,
      imageSizes: null,
      imageSrcSet: null,
      inert: U,
      inputMode: null,
      integrity: null,
      is: null,
      isMap: U,
      itemId: null,
      itemProp: V,
      itemRef: V,
      itemScope: U,
      itemType: V,
      kind: null,
      label: null,
      lang: null,
      language: null,
      list: null,
      loading: null,
      loop: U,
      low: k,
      manifest: null,
      max: null,
      maxLength: k,
      media: null,
      method: null,
      min: null,
      minLength: k,
      multiple: U,
      muted: U,
      name: null,
      nonce: null,
      noModule: U,
      noValidate: U,
      onAbort: null,
      onAfterPrint: null,
      onAuxClick: null,
      onBeforeMatch: null,
      onBeforePrint: null,
      onBeforeToggle: null,
      onBeforeUnload: null,
      onBlur: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onContextLost: null,
      onContextMenu: null,
      onContextRestored: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFormData: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLanguageChange: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadEnd: null,
      onLoadStart: null,
      onMessage: null,
      onMessageError: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRejectionHandled: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onScrollEnd: null,
      onSecurityPolicyViolation: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onSlotChange: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnhandledRejection: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onWheel: null,
      open: U,
      optimum: k,
      pattern: null,
      ping: V,
      placeholder: null,
      playsInline: U,
      popover: null,
      popoverTarget: null,
      popoverTargetAction: null,
      poster: null,
      preload: null,
      readOnly: U,
      referrerPolicy: null,
      rel: V,
      required: U,
      reversed: U,
      rows: k,
      rowSpan: k,
      sandbox: V,
      scope: null,
      scoped: U,
      seamless: U,
      selected: U,
      shadowRootClonable: U,
      shadowRootCustomElementRegistry: U,
      shadowRootDelegatesFocus: U,
      shadowRootMode: null,
      shadowRootSerializable: U,
      shape: null,
      size: k,
      sizes: null,
      slot: null,
      span: k,
      spellCheck: re,
      src: null,
      srcDoc: null,
      srcLang: null,
      srcSet: null,
      start: k,
      step: null,
      style: null,
      tabIndex: k,
      target: null,
      title: null,
      translate: null,
      type: null,
      typeMustMatch: U,
      useMap: null,
      value: re,
      width: k,
      wrap: null,
      writingSuggestions: null,
      align: null,
      aLink: null,
      archive: V,
      axis: null,
      background: null,
      bgColor: null,
      border: k,
      borderColor: null,
      bottomMargin: k,
      cellPadding: null,
      cellSpacing: null,
      char: null,
      charOff: null,
      classId: null,
      clear: null,
      code: null,
      codeBase: null,
      codeType: null,
      color: null,
      compact: U,
      declare: U,
      event: null,
      face: null,
      frame: null,
      frameBorder: null,
      hSpace: k,
      leftMargin: k,
      link: null,
      longDesc: null,
      lowSrc: null,
      marginHeight: k,
      marginWidth: k,
      noResize: U,
      noHref: U,
      noShade: U,
      noWrap: U,
      object: null,
      profile: null,
      prompt: null,
      rev: null,
      rightMargin: k,
      rules: null,
      scheme: null,
      scrolling: re,
      standby: null,
      summary: null,
      text: null,
      topMargin: k,
      valueType: null,
      version: null,
      vAlign: null,
      vLink: null,
      vSpace: k,
      allowTransparency: null,
      autoCorrect: null,
      autoSave: null,
      credentialless: U,
      disablePictureInPicture: U,
      disableRemotePlayback: U,
      exportParts: $e,
      part: V,
      prefix: null,
      property: null,
      results: k,
      security: null,
      unselectable: null,
    },
    space: "html",
    transform: hr,
  });
});
var cc;
var uc = v(() => {
  ft();
  bn();
  cc = xe({
    attributes: {
      accentHeight: "accent-height",
      alignmentBaseline: "alignment-baseline",
      arabicForm: "arabic-form",
      baselineShift: "baseline-shift",
      capHeight: "cap-height",
      className: "class",
      clipPath: "clip-path",
      clipRule: "clip-rule",
      colorInterpolation: "color-interpolation",
      colorInterpolationFilters: "color-interpolation-filters",
      colorProfile: "color-profile",
      colorRendering: "color-rendering",
      crossOrigin: "crossorigin",
      dataType: "datatype",
      dominantBaseline: "dominant-baseline",
      enableBackground: "enable-background",
      fillOpacity: "fill-opacity",
      fillRule: "fill-rule",
      floodColor: "flood-color",
      floodOpacity: "flood-opacity",
      fontFamily: "font-family",
      fontSize: "font-size",
      fontSizeAdjust: "font-size-adjust",
      fontStretch: "font-stretch",
      fontStyle: "font-style",
      fontVariant: "font-variant",
      fontWeight: "font-weight",
      glyphName: "glyph-name",
      glyphOrientationHorizontal: "glyph-orientation-horizontal",
      glyphOrientationVertical: "glyph-orientation-vertical",
      hrefLang: "hreflang",
      horizAdvX: "horiz-adv-x",
      horizOriginX: "horiz-origin-x",
      horizOriginY: "horiz-origin-y",
      imageRendering: "image-rendering",
      letterSpacing: "letter-spacing",
      lightingColor: "lighting-color",
      markerEnd: "marker-end",
      markerMid: "marker-mid",
      markerStart: "marker-start",
      maskType: "mask-type",
      navDown: "nav-down",
      navDownLeft: "nav-down-left",
      navDownRight: "nav-down-right",
      navLeft: "nav-left",
      navNext: "nav-next",
      navPrev: "nav-prev",
      navRight: "nav-right",
      navUp: "nav-up",
      navUpLeft: "nav-up-left",
      navUpRight: "nav-up-right",
      onAbort: "onabort",
      onActivate: "onactivate",
      onAfterPrint: "onafterprint",
      onBeforePrint: "onbeforeprint",
      onBegin: "onbegin",
      onCancel: "oncancel",
      onCanPlay: "oncanplay",
      onCanPlayThrough: "oncanplaythrough",
      onChange: "onchange",
      onClick: "onclick",
      onClose: "onclose",
      onCopy: "oncopy",
      onCueChange: "oncuechange",
      onCut: "oncut",
      onDblClick: "ondblclick",
      onDrag: "ondrag",
      onDragEnd: "ondragend",
      onDragEnter: "ondragenter",
      onDragExit: "ondragexit",
      onDragLeave: "ondragleave",
      onDragOver: "ondragover",
      onDragStart: "ondragstart",
      onDrop: "ondrop",
      onDurationChange: "ondurationchange",
      onEmptied: "onemptied",
      onEnd: "onend",
      onEnded: "onended",
      onError: "onerror",
      onFocus: "onfocus",
      onFocusIn: "onfocusin",
      onFocusOut: "onfocusout",
      onHashChange: "onhashchange",
      onInput: "oninput",
      onInvalid: "oninvalid",
      onKeyDown: "onkeydown",
      onKeyPress: "onkeypress",
      onKeyUp: "onkeyup",
      onLoad: "onload",
      onLoadedData: "onloadeddata",
      onLoadedMetadata: "onloadedmetadata",
      onLoadStart: "onloadstart",
      onMessage: "onmessage",
      onMouseDown: "onmousedown",
      onMouseEnter: "onmouseenter",
      onMouseLeave: "onmouseleave",
      onMouseMove: "onmousemove",
      onMouseOut: "onmouseout",
      onMouseOver: "onmouseover",
      onMouseUp: "onmouseup",
      onMouseWheel: "onmousewheel",
      onOffline: "onoffline",
      onOnline: "ononline",
      onPageHide: "onpagehide",
      onPageShow: "onpageshow",
      onPaste: "onpaste",
      onPause: "onpause",
      onPlay: "onplay",
      onPlaying: "onplaying",
      onPopState: "onpopstate",
      onProgress: "onprogress",
      onRateChange: "onratechange",
      onRepeat: "onrepeat",
      onReset: "onreset",
      onResize: "onresize",
      onScroll: "onscroll",
      onSeeked: "onseeked",
      onSeeking: "onseeking",
      onSelect: "onselect",
      onShow: "onshow",
      onStalled: "onstalled",
      onStorage: "onstorage",
      onSubmit: "onsubmit",
      onSuspend: "onsuspend",
      onTimeUpdate: "ontimeupdate",
      onToggle: "ontoggle",
      onUnload: "onunload",
      onVolumeChange: "onvolumechange",
      onWaiting: "onwaiting",
      onZoom: "onzoom",
      overlinePosition: "overline-position",
      overlineThickness: "overline-thickness",
      paintOrder: "paint-order",
      panose1: "panose-1",
      pointerEvents: "pointer-events",
      referrerPolicy: "referrerpolicy",
      renderingIntent: "rendering-intent",
      shapeRendering: "shape-rendering",
      stopColor: "stop-color",
      stopOpacity: "stop-opacity",
      strikethroughPosition: "strikethrough-position",
      strikethroughThickness: "strikethrough-thickness",
      strokeDashArray: "stroke-dasharray",
      strokeDashOffset: "stroke-dashoffset",
      strokeLineCap: "stroke-linecap",
      strokeLineJoin: "stroke-linejoin",
      strokeMiterLimit: "stroke-miterlimit",
      strokeOpacity: "stroke-opacity",
      strokeWidth: "stroke-width",
      tabIndex: "tabindex",
      textAnchor: "text-anchor",
      textDecoration: "text-decoration",
      textRendering: "text-rendering",
      transformOrigin: "transform-origin",
      typeOf: "typeof",
      underlinePosition: "underline-position",
      underlineThickness: "underline-thickness",
      unicodeBidi: "unicode-bidi",
      unicodeRange: "unicode-range",
      unitsPerEm: "units-per-em",
      vAlphabetic: "v-alphabetic",
      vHanging: "v-hanging",
      vIdeographic: "v-ideographic",
      vMathematical: "v-mathematical",
      vectorEffect: "vector-effect",
      vertAdvY: "vert-adv-y",
      vertOriginX: "vert-origin-x",
      vertOriginY: "vert-origin-y",
      wordSpacing: "word-spacing",
      writingMode: "writing-mode",
      xHeight: "x-height",
      playbackOrder: "playbackorder",
      timelineBegin: "timelinebegin",
    },
    properties: {
      about: be,
      accentHeight: k,
      accumulate: null,
      additive: null,
      alignmentBaseline: null,
      alphabetic: k,
      amplitude: k,
      arabicForm: null,
      ascent: k,
      attributeName: null,
      attributeType: null,
      azimuth: k,
      bandwidth: null,
      baselineShift: null,
      baseFrequency: null,
      baseProfile: null,
      bbox: null,
      begin: null,
      bias: k,
      by: null,
      calcMode: null,
      capHeight: k,
      className: V,
      clip: null,
      clipPath: null,
      clipPathUnits: null,
      clipRule: null,
      color: null,
      colorInterpolation: null,
      colorInterpolationFilters: null,
      colorProfile: null,
      colorRendering: null,
      content: null,
      contentScriptType: null,
      contentStyleType: null,
      crossOrigin: null,
      cursor: null,
      cx: null,
      cy: null,
      d: null,
      dataType: null,
      defaultAction: null,
      descent: k,
      diffuseConstant: k,
      direction: null,
      display: null,
      dur: null,
      divisor: k,
      dominantBaseline: null,
      download: U,
      dx: null,
      dy: null,
      edgeMode: null,
      editable: null,
      elevation: k,
      enableBackground: null,
      end: null,
      event: null,
      exponent: k,
      externalResourcesRequired: null,
      fill: null,
      fillOpacity: k,
      fillRule: null,
      filter: null,
      filterRes: null,
      filterUnits: null,
      floodColor: null,
      floodOpacity: null,
      focusable: null,
      focusHighlight: null,
      fontFamily: null,
      fontSize: null,
      fontSizeAdjust: null,
      fontStretch: null,
      fontStyle: null,
      fontVariant: null,
      fontWeight: null,
      format: null,
      fr: null,
      from: null,
      fx: null,
      fy: null,
      g1: $e,
      g2: $e,
      glyphName: $e,
      glyphOrientationHorizontal: null,
      glyphOrientationVertical: null,
      glyphRef: null,
      gradientTransform: null,
      gradientUnits: null,
      handler: null,
      hanging: k,
      hatchContentUnits: null,
      hatchUnits: null,
      height: null,
      href: null,
      hrefLang: null,
      horizAdvX: k,
      horizOriginX: k,
      horizOriginY: k,
      id: null,
      ideographic: k,
      imageRendering: null,
      initialVisibility: null,
      in: null,
      in2: null,
      intercept: k,
      k,
      k1: k,
      k2: k,
      k3: k,
      k4: k,
      kernelMatrix: be,
      kernelUnitLength: null,
      keyPoints: null,
      keySplines: null,
      keyTimes: null,
      kerning: null,
      lang: null,
      lengthAdjust: null,
      letterSpacing: null,
      lightingColor: null,
      limitingConeAngle: k,
      local: null,
      markerEnd: null,
      markerMid: null,
      markerStart: null,
      markerHeight: null,
      markerUnits: null,
      markerWidth: null,
      mask: null,
      maskContentUnits: null,
      maskType: null,
      maskUnits: null,
      mathematical: null,
      max: null,
      media: null,
      mediaCharacterEncoding: null,
      mediaContentEncodings: null,
      mediaSize: k,
      mediaTime: null,
      method: null,
      min: null,
      mode: null,
      name: null,
      navDown: null,
      navDownLeft: null,
      navDownRight: null,
      navLeft: null,
      navNext: null,
      navPrev: null,
      navRight: null,
      navUp: null,
      navUpLeft: null,
      navUpRight: null,
      numOctaves: null,
      observer: null,
      offset: null,
      onAbort: null,
      onActivate: null,
      onAfterPrint: null,
      onBeforePrint: null,
      onBegin: null,
      onCancel: null,
      onCanPlay: null,
      onCanPlayThrough: null,
      onChange: null,
      onClick: null,
      onClose: null,
      onCopy: null,
      onCueChange: null,
      onCut: null,
      onDblClick: null,
      onDrag: null,
      onDragEnd: null,
      onDragEnter: null,
      onDragExit: null,
      onDragLeave: null,
      onDragOver: null,
      onDragStart: null,
      onDrop: null,
      onDurationChange: null,
      onEmptied: null,
      onEnd: null,
      onEnded: null,
      onError: null,
      onFocus: null,
      onFocusIn: null,
      onFocusOut: null,
      onHashChange: null,
      onInput: null,
      onInvalid: null,
      onKeyDown: null,
      onKeyPress: null,
      onKeyUp: null,
      onLoad: null,
      onLoadedData: null,
      onLoadedMetadata: null,
      onLoadStart: null,
      onMessage: null,
      onMouseDown: null,
      onMouseEnter: null,
      onMouseLeave: null,
      onMouseMove: null,
      onMouseOut: null,
      onMouseOver: null,
      onMouseUp: null,
      onMouseWheel: null,
      onOffline: null,
      onOnline: null,
      onPageHide: null,
      onPageShow: null,
      onPaste: null,
      onPause: null,
      onPlay: null,
      onPlaying: null,
      onPopState: null,
      onProgress: null,
      onRateChange: null,
      onRepeat: null,
      onReset: null,
      onResize: null,
      onScroll: null,
      onSeeked: null,
      onSeeking: null,
      onSelect: null,
      onShow: null,
      onStalled: null,
      onStorage: null,
      onSubmit: null,
      onSuspend: null,
      onTimeUpdate: null,
      onToggle: null,
      onUnload: null,
      onVolumeChange: null,
      onWaiting: null,
      onZoom: null,
      opacity: null,
      operator: null,
      order: null,
      orient: null,
      orientation: null,
      origin: null,
      overflow: null,
      overlay: null,
      overlinePosition: k,
      overlineThickness: k,
      paintOrder: null,
      panose1: null,
      path: null,
      pathLength: k,
      patternContentUnits: null,
      patternTransform: null,
      patternUnits: null,
      phase: null,
      ping: V,
      pitch: null,
      playbackOrder: null,
      pointerEvents: null,
      points: null,
      pointsAtX: k,
      pointsAtY: k,
      pointsAtZ: k,
      preserveAlpha: null,
      preserveAspectRatio: null,
      primitiveUnits: null,
      propagate: null,
      property: be,
      r: null,
      radius: null,
      referrerPolicy: null,
      refX: null,
      refY: null,
      rel: be,
      rev: be,
      renderingIntent: null,
      repeatCount: null,
      repeatDur: null,
      requiredExtensions: be,
      requiredFeatures: be,
      requiredFonts: be,
      requiredFormats: be,
      resource: null,
      restart: null,
      result: null,
      rotate: null,
      rx: null,
      ry: null,
      scale: null,
      seed: null,
      shapeRendering: null,
      side: null,
      slope: null,
      snapshotTime: null,
      specularConstant: k,
      specularExponent: k,
      spreadMethod: null,
      spacing: null,
      startOffset: null,
      stdDeviation: null,
      stemh: null,
      stemv: null,
      stitchTiles: null,
      stopColor: null,
      stopOpacity: null,
      strikethroughPosition: k,
      strikethroughThickness: k,
      string: null,
      stroke: null,
      strokeDashArray: be,
      strokeDashOffset: null,
      strokeLineCap: null,
      strokeLineJoin: null,
      strokeMiterLimit: k,
      strokeOpacity: k,
      strokeWidth: null,
      style: null,
      surfaceScale: k,
      syncBehavior: null,
      syncBehaviorDefault: null,
      syncMaster: null,
      syncTolerance: null,
      syncToleranceDefault: null,
      systemLanguage: be,
      tabIndex: k,
      tableValues: null,
      target: null,
      targetX: k,
      targetY: k,
      textAnchor: null,
      textDecoration: null,
      textRendering: null,
      textLength: null,
      timelineBegin: null,
      title: null,
      transformBehavior: null,
      type: null,
      typeOf: be,
      to: null,
      transform: null,
      transformOrigin: null,
      u1: null,
      u2: null,
      underlinePosition: k,
      underlineThickness: k,
      unicode: null,
      unicodeBidi: null,
      unicodeRange: null,
      unitsPerEm: k,
      values: null,
      vAlphabetic: k,
      vMathematical: k,
      vectorEffect: null,
      vHanging: k,
      vIdeographic: k,
      version: null,
      vertAdvY: k,
      vertOriginX: k,
      vertOriginY: k,
      viewBox: null,
      viewTarget: null,
      visibility: null,
      width: null,
      widths: null,
      wordSpacing: null,
      writingMode: null,
      x: null,
      x1: null,
      x2: null,
      xChannelSelector: null,
      xHeight: k,
      y: null,
      y1: null,
      y2: null,
      yChannelSelector: null,
      z: null,
      zoomAndPan: null,
    },
    space: "svg",
    transform: fr,
  });
});
var Ao;
var dc = v(() => {
  ft();
  Ao = xe({
    properties: {
      xLinkActuate: null,
      xLinkArcRole: null,
      xLinkHref: null,
      xLinkRole: null,
      xLinkShow: null,
      xLinkTitle: null,
      xLinkType: null,
    },
    space: "xlink",
    transform(e, t) {
      return "xlink:" + t.slice(5).toLowerCase();
    },
  });
});
var Co;
var pc = v(() => {
  ft();
  To();
  Co = xe({
    attributes: { xmlnsxlink: "xmlns:xlink" },
    properties: { xmlnsXLink: null, xmlns: null },
    space: "xmlns",
    transform: hr,
  });
});
var Io;
var fc = v(() => {
  ft();
  Io = xe({
    properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
    space: "xml",
    transform(e, t) {
      return "xml:" + t.slice(3).toLowerCase();
    },
  });
});
function Oo(e, t) {
  let n = mn(t),
    r = t,
    i = le;
  if (n in e.normal) return e.property[e.normal[n]];
  if (n.length > 4 && n.slice(0, 4) === "data" && $_.test(t)) {
    if (t.charAt(4) === "-") {
      let o = t.slice(5).replace(hc, G_);
      r = "data" + o.charAt(0).toUpperCase() + o.slice(1);
    } else {
      let o = t.slice(4);
      if (!hc.test(o)) {
        let a = o.replace(z_, H_);
        if (a.charAt(0) !== "-") a = "-" + a;
        t = "data" + a;
      }
    }
    i = Rt;
  }
  return new i(r, t);
}
function H_(e) {
  return "-" + e.toLowerCase();
}
function G_(e) {
  return e.charAt(1).toUpperCase();
}
var z_, hc, $_;
var mc = v(() => {
  So();
  No();
  ((z_ = /[A-Z]/g), (hc = /-[a-z]/g), ($_ = /^data[-\w.:]+$/i));
});
var mr, gr;
var Ro = v(() => {
  ic();
  ac();
  lc();
  uc();
  dc();
  pc();
  fc();
  mc();
  ((mr = wo([Mo, sc, Ao, Co, Io], "html")),
    (gr = wo([Mo, cc, Ao, Co, Io], "svg")));
});
function bc(e, t) {
  let n = t || {};
  function r(i, ...o) {
    let { invalid: a, handlers: s } = r;
    if (i && gc.call(i, e)) {
      let l = String(i[e]);
      a = gc.call(s, l) ? s[l] : r.unknown;
    }
    if (a) return a.call(this, i, ...o);
  }
  return (
    (r.handlers = n.handlers || {}),
    (r.invalid = n.invalid),
    (r.unknown = n.unknown),
    r
  );
}
var gc;
var yc = v(() => {
  gc = {}.hasOwnProperty;
});
function Ec(e, t) {
  if (
    ((e = e.replace(t.subset ? Y_(t.subset) : K_, r)), t.subset || t.escapeOnly)
  )
    return e;
  return e.replace(q_, n).replace(W_, r);
  function n(i, o, a) {
    return t.format(
      (i.charCodeAt(0) - 55296) * 1024 + i.charCodeAt(1) - 56320 + 65536,
      a.charCodeAt(o + 2),
      t,
    );
  }
  function r(i, o, a) {
    return t.format(i.charCodeAt(0), a.charCodeAt(o + 1), t);
  }
}
function Y_(e) {
  let t = _c.get(e);
  if (!t) ((t = X_(e)), _c.set(e, t));
  return t;
}
function X_(e) {
  let t = [],
    n = -1;
  while (++n < e.length) t.push(e[n].replace(V_, "\\$&"));
  return new RegExp("(?:" + t.join("|") + ")", "g");
}
var K_, q_, W_, V_, _c;
var vc = v(() => {
  ((K_ = /["&'<>`]/g),
    (q_ = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g),
    (W_ = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g),
    (V_ = /[|\\{}()[\]^$+*?.]/g),
    (_c = new WeakMap()));
});
function xc(e, t, n) {
  let r = "&#x" + e.toString(16).toUpperCase();
  return n && t && !Z_.test(String.fromCharCode(t)) ? r : r + ";";
}
var Z_;
var wc = v(() => {
  Z_ = /[\dA-Fa-f]/;
});
function Nc(e, t, n) {
  let r = "&#" + String(e);
  return n && t && !Q_.test(String.fromCharCode(t)) ? r : r + ";";
}
var Q_;
var kc = v(() => {
  Q_ = /\d/;
});
var Sc;
var Mc = v(() => {
  Sc = [
    "AElig",
    "AMP",
    "Aacute",
    "Acirc",
    "Agrave",
    "Aring",
    "Atilde",
    "Auml",
    "COPY",
    "Ccedil",
    "ETH",
    "Eacute",
    "Ecirc",
    "Egrave",
    "Euml",
    "GT",
    "Iacute",
    "Icirc",
    "Igrave",
    "Iuml",
    "LT",
    "Ntilde",
    "Oacute",
    "Ocirc",
    "Ograve",
    "Oslash",
    "Otilde",
    "Ouml",
    "QUOT",
    "REG",
    "THORN",
    "Uacute",
    "Ucirc",
    "Ugrave",
    "Uuml",
    "Yacute",
    "aacute",
    "acirc",
    "acute",
    "aelig",
    "agrave",
    "amp",
    "aring",
    "atilde",
    "auml",
    "brvbar",
    "ccedil",
    "cedil",
    "cent",
    "copy",
    "curren",
    "deg",
    "divide",
    "eacute",
    "ecirc",
    "egrave",
    "eth",
    "euml",
    "frac12",
    "frac14",
    "frac34",
    "gt",
    "iacute",
    "icirc",
    "iexcl",
    "igrave",
    "iquest",
    "iuml",
    "laquo",
    "lt",
    "macr",
    "micro",
    "middot",
    "nbsp",
    "not",
    "ntilde",
    "oacute",
    "ocirc",
    "ograve",
    "ordf",
    "ordm",
    "oslash",
    "otilde",
    "ouml",
    "para",
    "plusmn",
    "pound",
    "quot",
    "raquo",
    "reg",
    "sect",
    "shy",
    "sup1",
    "sup2",
    "sup3",
    "szlig",
    "thorn",
    "times",
    "uacute",
    "ucirc",
    "ugrave",
    "uml",
    "uuml",
    "yacute",
    "yen",
    "yuml",
  ];
});
var br;
var Tc = v(() => {
  br = {
    nbsp: " ",
    iexcl: "¡",
    cent: "¢",
    pound: "£",
    curren: "¤",
    yen: "¥",
    brvbar: "¦",
    sect: "§",
    uml: "¨",
    copy: "©",
    ordf: "ª",
    laquo: "«",
    not: "¬",
    shy: "­",
    reg: "®",
    macr: "¯",
    deg: "°",
    plusmn: "±",
    sup2: "²",
    sup3: "³",
    acute: "´",
    micro: "µ",
    para: "¶",
    middot: "·",
    cedil: "¸",
    sup1: "¹",
    ordm: "º",
    raquo: "»",
    frac14: "¼",
    frac12: "½",
    frac34: "¾",
    iquest: "¿",
    Agrave: "À",
    Aacute: "Á",
    Acirc: "Â",
    Atilde: "Ã",
    Auml: "Ä",
    Aring: "Å",
    AElig: "Æ",
    Ccedil: "Ç",
    Egrave: "È",
    Eacute: "É",
    Ecirc: "Ê",
    Euml: "Ë",
    Igrave: "Ì",
    Iacute: "Í",
    Icirc: "Î",
    Iuml: "Ï",
    ETH: "Ð",
    Ntilde: "Ñ",
    Ograve: "Ò",
    Oacute: "Ó",
    Ocirc: "Ô",
    Otilde: "Õ",
    Ouml: "Ö",
    times: "×",
    Oslash: "Ø",
    Ugrave: "Ù",
    Uacute: "Ú",
    Ucirc: "Û",
    Uuml: "Ü",
    Yacute: "Ý",
    THORN: "Þ",
    szlig: "ß",
    agrave: "à",
    aacute: "á",
    acirc: "â",
    atilde: "ã",
    auml: "ä",
    aring: "å",
    aelig: "æ",
    ccedil: "ç",
    egrave: "è",
    eacute: "é",
    ecirc: "ê",
    euml: "ë",
    igrave: "ì",
    iacute: "í",
    icirc: "î",
    iuml: "ï",
    eth: "ð",
    ntilde: "ñ",
    ograve: "ò",
    oacute: "ó",
    ocirc: "ô",
    otilde: "õ",
    ouml: "ö",
    divide: "÷",
    oslash: "ø",
    ugrave: "ù",
    uacute: "ú",
    ucirc: "û",
    uuml: "ü",
    yacute: "ý",
    thorn: "þ",
    yuml: "ÿ",
    fnof: "ƒ",
    Alpha: "Α",
    Beta: "Β",
    Gamma: "Γ",
    Delta: "Δ",
    Epsilon: "Ε",
    Zeta: "Ζ",
    Eta: "Η",
    Theta: "Θ",
    Iota: "Ι",
    Kappa: "Κ",
    Lambda: "Λ",
    Mu: "Μ",
    Nu: "Ν",
    Xi: "Ξ",
    Omicron: "Ο",
    Pi: "Π",
    Rho: "Ρ",
    Sigma: "Σ",
    Tau: "Τ",
    Upsilon: "Υ",
    Phi: "Φ",
    Chi: "Χ",
    Psi: "Ψ",
    Omega: "Ω",
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    epsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    iota: "ι",
    kappa: "κ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    xi: "ξ",
    omicron: "ο",
    pi: "π",
    rho: "ρ",
    sigmaf: "ς",
    sigma: "σ",
    tau: "τ",
    upsilon: "υ",
    phi: "φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    thetasym: "ϑ",
    upsih: "ϒ",
    piv: "ϖ",
    bull: "•",
    hellip: "…",
    prime: "′",
    Prime: "″",
    oline: "‾",
    frasl: "⁄",
    weierp: "℘",
    image: "ℑ",
    real: "ℜ",
    trade: "™",
    alefsym: "ℵ",
    larr: "←",
    uarr: "↑",
    rarr: "→",
    darr: "↓",
    harr: "↔",
    crarr: "↵",
    lArr: "⇐",
    uArr: "⇑",
    rArr: "⇒",
    dArr: "⇓",
    hArr: "⇔",
    forall: "∀",
    part: "∂",
    exist: "∃",
    empty: "∅",
    nabla: "∇",
    isin: "∈",
    notin: "∉",
    ni: "∋",
    prod: "∏",
    sum: "∑",
    minus: "−",
    lowast: "∗",
    radic: "√",
    prop: "∝",
    infin: "∞",
    ang: "∠",
    and: "∧",
    or: "∨",
    cap: "∩",
    cup: "∪",
    int: "∫",
    there4: "∴",
    sim: "∼",
    cong: "≅",
    asymp: "≈",
    ne: "≠",
    equiv: "≡",
    le: "≤",
    ge: "≥",
    sub: "⊂",
    sup: "⊃",
    nsub: "⊄",
    sube: "⊆",
    supe: "⊇",
    oplus: "⊕",
    otimes: "⊗",
    perp: "⊥",
    sdot: "⋅",
    lceil: "⌈",
    rceil: "⌉",
    lfloor: "⌊",
    rfloor: "⌋",
    lang: "〈",
    rang: "〉",
    loz: "◊",
    spades: "♠",
    clubs: "♣",
    hearts: "♥",
    diams: "♦",
    quot: '"',
    amp: "&",
    lt: "<",
    gt: ">",
    OElig: "Œ",
    oelig: "œ",
    Scaron: "Š",
    scaron: "š",
    Yuml: "Ÿ",
    circ: "ˆ",
    tilde: "˜",
    ensp: " ",
    emsp: " ",
    thinsp: " ",
    zwnj: "‌",
    zwj: "‍",
    lrm: "‎",
    rlm: "‏",
    ndash: "–",
    mdash: "—",
    lsquo: "‘",
    rsquo: "’",
    sbquo: "‚",
    ldquo: "“",
    rdquo: "”",
    bdquo: "„",
    dagger: "†",
    Dagger: "‡",
    permil: "‰",
    lsaquo: "‹",
    rsaquo: "›",
    euro: "€",
  };
});
var Ac;
var Cc = v(() => {
  Ac = ["cent", "copy", "divide", "gt", "lt", "not", "para", "times"];
});
function Oc(e, t, n, r) {
  let i = String.fromCharCode(e);
  if (Ic.call(Do, i)) {
    let o = Do[i],
      a = "&" + o;
    if (
      n &&
      Sc.includes(o) &&
      !Ac.includes(o) &&
      (!r || (t && t !== 61 && J_.test(String.fromCharCode(t))))
    )
      return a;
    return a + ";";
  }
  return "";
}
var Ic, Do, yr, J_;
var Rc = v(() => {
  Mc();
  Tc();
  Cc();
  ((Ic = {}.hasOwnProperty), (Do = {}));
  for (yr in br) if (Ic.call(br, yr)) Do[br[yr]] = yr;
  J_ = /[^\dA-Za-z]/;
});
function Dc(e, t, n) {
  let r = n.omitOptionalSemicolons && t !== 59,
    i = xc(e, t, r),
    o;
  if (n.useNamedReferences || n.useShortestReferences)
    o = Oc(e, t, r, n.attribute);
  if ((n.useShortestReferences || !o) && n.useShortestReferences) {
    let a = Nc(e, t, r);
    if (a.length < i.length) i = a;
  }
  return o && (!n.useShortestReferences || o.length < i.length) ? o : i;
}
var Lc = v(() => {
  wc();
  kc();
  Rc();
});
function Ce(e, t) {
  return Ec(e, Object.assign({ format: Dc }, t));
}
var Pc = v(() => {
  vc();
  Lc();
});
var _r = v(() => {
  Pc();
});
function Bc(e, t, n, r) {
  return r.settings.bogusComments
    ? "<?" +
        Ce(
          e.value,
          Object.assign({}, r.settings.characterReferences, { subset: eE }),
        ) +
        ">"
    : "<!--" + e.value.replace(j_, i) + "-->";
  function i(o) {
    return Ce(
      o,
      Object.assign({}, r.settings.characterReferences, { subset: tE }),
    );
  }
}
var j_, eE, tE;
var Uc = v(() => {
  _r();
  ((j_ = /^>|^->|<!--|-->|--!>|<!-$/g), (eE = [">"]), (tE = ["<", ">"]));
});
function Fc(e, t, n, r) {
  return (
    "<!" +
    (r.settings.upperDoctype ? "DOCTYPE" : "doctype") +
    (r.settings.tightDoctype ? "" : " ") +
    "html>"
  );
}
function Lo(e, t) {
  let n = String(e);
  if (typeof t !== "string") throw TypeError("Expected character");
  let r = 0,
    i = n.indexOf(t);
  while (i !== -1) (r++, (i = n.indexOf(t, i + t.length)));
  return r;
}
function zc(e, t) {
  let n = t || {};
  return (e[e.length - 1] === "" ? [...e, ""] : e)
    .join((n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " "))
    .trim();
}
function $c(e) {
  return e.join(" ").trim();
}
function ht(e) {
  return typeof e === "object" ? (e.type === "text" ? Hc(e.value) : !1) : Hc(e);
}
function Hc(e) {
  return e.replace(nE, "") === "";
}
var nE;
var Gc = v(() => {
  nE = /[ \t\n\f\r]/g;
});
var Er = v(() => {
  Gc();
});
function Kc(e) {
  return t;
  function t(n, r, i) {
    let o = n ? n.children : rE,
      a = (r || 0) + e,
      s = o[a];
    if (!i) while (s && ht(s)) ((a += e), (s = o[a]));
    return s;
  }
}
var ie, Po, rE;
var Bo = v(() => {
  Er();
  ((ie = Kc(1)), (Po = Kc(-1)), (rE = []));
});
function vr(e) {
  return t;
  function t(n, r, i) {
    return iE.call(e, n.tagName) && e[n.tagName](n, r, i);
  }
}
var iE;
var Uo = v(() => {
  iE = {}.hasOwnProperty;
});
function Fo(e, t, n) {
  let r = ie(n, t, !0);
  return (
    !r ||
    (r.type !== "comment" && !(r.type === "text" && ht(r.value.charAt(0))))
  );
}
function oE(e, t, n) {
  let r = ie(n, t);
  return !r || r.type !== "comment";
}
function aE(e, t, n) {
  let r = ie(n, t);
  return !r || r.type !== "comment";
}
function sE(e, t, n) {
  let r = ie(n, t);
  return r
    ? r.type === "element" &&
        (r.tagName === "address" ||
          r.tagName === "article" ||
          r.tagName === "aside" ||
          r.tagName === "blockquote" ||
          r.tagName === "details" ||
          r.tagName === "div" ||
          r.tagName === "dl" ||
          r.tagName === "fieldset" ||
          r.tagName === "figcaption" ||
          r.tagName === "figure" ||
          r.tagName === "footer" ||
          r.tagName === "form" ||
          r.tagName === "h1" ||
          r.tagName === "h2" ||
          r.tagName === "h3" ||
          r.tagName === "h4" ||
          r.tagName === "h5" ||
          r.tagName === "h6" ||
          r.tagName === "header" ||
          r.tagName === "hgroup" ||
          r.tagName === "hr" ||
          r.tagName === "main" ||
          r.tagName === "menu" ||
          r.tagName === "nav" ||
          r.tagName === "ol" ||
          r.tagName === "p" ||
          r.tagName === "pre" ||
          r.tagName === "section" ||
          r.tagName === "table" ||
          r.tagName === "ul")
    : !n ||
        !(
          n.type === "element" &&
          (n.tagName === "a" ||
            n.tagName === "audio" ||
            n.tagName === "del" ||
            n.tagName === "ins" ||
            n.tagName === "map" ||
            n.tagName === "noscript" ||
            n.tagName === "video" ||
            n.tagName.includes("-"))
        );
}
function lE(e, t, n) {
  let r = ie(n, t);
  return !r || (r.type === "element" && r.tagName === "li");
}
function cE(e, t, n) {
  let r = ie(n, t);
  return Boolean(
    r && r.type === "element" && (r.tagName === "dt" || r.tagName === "dd"),
  );
}
function uE(e, t, n) {
  let r = ie(n, t);
  return (
    !r || (r.type === "element" && (r.tagName === "dt" || r.tagName === "dd"))
  );
}
function qc(e, t, n) {
  let r = ie(n, t);
  return (
    !r || (r.type === "element" && (r.tagName === "rp" || r.tagName === "rt"))
  );
}
function dE(e, t, n) {
  let r = ie(n, t);
  return !r || (r.type === "element" && r.tagName === "optgroup");
}
function pE(e, t, n) {
  let r = ie(n, t);
  return (
    !r ||
    (r.type === "element" &&
      (r.tagName === "option" || r.tagName === "optgroup"))
  );
}
function fE(e, t, n) {
  let r = ie(n, t);
  return Boolean(
    r &&
    r.type === "element" &&
    (r.tagName === "tbody" || r.tagName === "tfoot"),
  );
}
function hE(e, t, n) {
  let r = ie(n, t);
  return (
    !r ||
    (r.type === "element" && (r.tagName === "tbody" || r.tagName === "tfoot"))
  );
}
function mE(e, t, n) {
  return !ie(n, t);
}
function gE(e, t, n) {
  let r = ie(n, t);
  return !r || (r.type === "element" && r.tagName === "tr");
}
function Wc(e, t, n) {
  let r = ie(n, t);
  return (
    !r || (r.type === "element" && (r.tagName === "td" || r.tagName === "th"))
  );
}
var yn;
var zo = v(() => {
  Er();
  Bo();
  Uo();
  yn = vr({
    body: aE,
    caption: Fo,
    colgroup: Fo,
    dd: uE,
    dt: cE,
    head: Fo,
    html: oE,
    li: lE,
    optgroup: dE,
    option: pE,
    p: sE,
    rp: qc,
    rt: qc,
    tbody: hE,
    td: Wc,
    tfoot: mE,
    th: Wc,
    thead: fE,
    tr: gE,
  });
});
function bE(e) {
  let t = ie(e, -1);
  return !t || t.type !== "comment";
}
function yE(e) {
  let t = new Set();
  for (let r of e.children)
    if (
      r.type === "element" &&
      (r.tagName === "base" || r.tagName === "title")
    ) {
      if (t.has(r.tagName)) return !1;
      t.add(r.tagName);
    }
  let n = e.children[0];
  return !n || n.type === "element";
}
function _E(e) {
  let t = ie(e, -1, !0);
  return (
    !t ||
    (t.type !== "comment" &&
      !(t.type === "text" && ht(t.value.charAt(0))) &&
      !(
        t.type === "element" &&
        (t.tagName === "meta" ||
          t.tagName === "link" ||
          t.tagName === "script" ||
          t.tagName === "style" ||
          t.tagName === "template")
      ))
  );
}
function EE(e, t, n) {
  let r = Po(n, t);
  if (
    n &&
    r &&
    r.type === "element" &&
    r.tagName === "colgroup" &&
    yn(r, n.children.indexOf(r), n)
  )
    return !1;
  let i = ie(e, -1, !0);
  return Boolean(i && i.type === "element" && i.tagName === "col");
}
function vE(e, t, n) {
  let r = Po(n, t);
  if (
    n &&
    r &&
    r.type === "element" &&
    (r.tagName === "thead" || r.tagName === "tbody") &&
    yn(r, n.children.indexOf(r), n)
  )
    return !1;
  let i = ie(e, -1);
  return Boolean(i && i.type === "element" && i.tagName === "tr");
}
var Vc;
var Yc = v(() => {
  Er();
  Bo();
  zo();
  Uo();
  Vc = vr({ body: _E, colgroup: EE, head: yE, html: bE, tbody: vE });
});
function Xc(e, t, n, r) {
  let { schema: i } = r,
    o = i.space === "svg" ? !1 : r.settings.omitOptionalTags,
    a =
      i.space === "svg"
        ? r.settings.closeEmptyElements
        : r.settings.voids.includes(e.tagName.toLowerCase()),
    s = [];
  if (i.space === "html" && e.tagName === "svg") r.schema = gr;
  let l = wE(r, e.properties);
  if (r.schema.space === "svg" && xE.has(e.tagName)) r.schema = mr;
  let c = r.all(i.space === "html" && e.tagName === "template" ? e.content : e);
  if (((r.schema = i), c)) a = !1;
  if (l || !o || !Vc(e, t, n)) {
    if (
      (s.push("<", e.tagName, l ? " " + l : ""),
      a && (i.space === "svg" || r.settings.closeSelfClosing))
    ) {
      let u = l.charAt(l.length - 1);
      if (
        !r.settings.tightSelfClosing ||
        u === "/" ||
        (u && u !== '"' && u !== "'")
      )
        s.push(" ");
      s.push("/");
    }
    s.push(">");
  }
  if ((s.push(c), !a && (!o || !yn(e, t, n)))) s.push("</" + e.tagName + ">");
  return s.join("");
}
function wE(e, t) {
  let n = [],
    r = -1,
    i;
  if (t) {
    for (i in t)
      if (t[i] !== null && t[i] !== void 0) {
        let o = NE(e, i, t[i]);
        if (o) n.push(o);
      }
  }
  while (++r < n.length) {
    let o = e.settings.tightAttributes ? n[r].charAt(n[r].length - 1) : void 0;
    if (r !== n.length - 1 && o !== '"' && o !== "'") n[r] += " ";
  }
  return n.join("");
}
function NE(e, t, n) {
  let r = Oo(e.schema, t),
    i = e.settings.allowParseErrors && e.schema.space === "html" ? 0 : 1,
    o = e.settings.allowDangerousCharacters ? 0 : 1;
  if (r.overloadedBoolean && (n === r.attribute || n === "")) n = !0;
  else if (
    (r.boolean || r.overloadedBoolean) &&
    (typeof n !== "string" || n === r.attribute || n === "")
  )
    n = Boolean(n);
  if (
    n === null ||
    n === void 0 ||
    n === !1 ||
    (typeof n === "number" && Number.isNaN(n))
  )
    return "";
  let a = Ce(
    r.attribute,
    Object.assign({}, e.settings.characterReferences, {
      subset: xr.name[i][o],
    }),
  );
  if (n === !0) return a;
  if (
    ((n = Array.isArray(n)
      ? (r.commaSeparated ? zc : $c)(n, {
          padLeft: !e.settings.tightCommaSeparatedLists,
        })
      : String(n)),
    e.settings.collapseEmptyAttributes && !n)
  )
    return a;
  let s;
  if (e.settings.preferUnquoted)
    s = Ce(
      n,
      Object.assign({}, e.settings.characterReferences, {
        attribute: !0,
        subset: xr.unquoted[i][o],
      }),
    );
  if (s !== n) {
    let { quote: l } = e;
    if (e.settings.quoteSmart && Lo(n, l) > Lo(n, e.alternative))
      l = e.alternative;
    s =
      l +
      Ce(
        n,
        Object.assign({}, e.settings.characterReferences, {
          subset: (l === "'" ? xr.single : xr.double)[i][o],
          attribute: !0,
        }),
      ) +
      l;
  }
  return a + (s ? "=" + s : s);
}
var xr, xE;
var Zc = v(() => {
  Ro();
  _r();
  zo();
  Yc();
  ((xr = {
    name: [
      [
        `	
\f\r &/=>`.split(""),
        `	
\f\r "&'/=>\``.split(""),
      ],
      [
        `\x00	
\f\r "&'/<=>`.split(""),
        `\x00	
\f\r "&'/<=>\``.split(""),
      ],
    ],
    unquoted: [
      [
        `	
\f\r &>`.split(""),
        `\x00	
\f\r "&'<=>\``.split(""),
      ],
      [
        `\x00	
\f\r "&'<=>\``.split(""),
        `\x00	
\f\r "&'<=>\``.split(""),
      ],
    ],
    single: [
      ["&'".split(""), "\"&'`".split("")],
      ["\x00&'".split(""), "\x00\"&'`".split("")],
    ],
    double: [
      ['"&'.split(""), "\"&'`".split("")],
      ['\x00"&'.split(""), "\x00\"&'`".split("")],
    ],
  }),
    (xE = new Set(["desc", "foreignObject", "title"])));
});
function wr(e, t, n, r) {
  return n &&
    n.type === "element" &&
    r.schema.space === "html" &&
    SE.has(n.tagName)
    ? e.value
    : Ce(
        e.value,
        Object.assign({}, r.settings.characterReferences, { subset: kE }),
      );
}
var kE, SE;
var $o = v(() => {
  _r();
  ((kE = ["<", "&"]),
    (SE = new Set([
      "iframe",
      "noembed",
      "noframes",
      "plaintext",
      "script",
      "style",
      "xmp",
    ])));
});
function Qc(e, t, n, r) {
  return r.settings.allowDangerousHtml ? e.value : wr(e, t, n, r);
}
var Jc = v(() => {
  $o();
});
function jc(e, t, n, r) {
  return r.all(e);
}
function ME(e) {
  throw Error("Expected node, not `" + e + "`");
}
function TE(e) {
  throw Error("Cannot compile unknown node `" + e.type + "`");
}
var eu;
var tu = v(() => {
  yc();
  Uc();
  Zc();
  Jc();
  $o();
  eu = bc("type", {
    invalid: ME,
    unknown: TE,
    handlers: {
      comment: Bc,
      doctype: Fc,
      element: Xc,
      raw: Qc,
      root: jc,
      text: wr,
    },
  });
});
function Ho(e, t) {
  let n = t || AE,
    r = n.quote || '"';
  if (r !== '"' && r !== "'")
    throw Error("Invalid quote `" + r + "`, expected `'` or `\"`");
  let i = r === '"' ? "'" : '"';
  return {
    one: OE,
    all: RE,
    settings: {
      omitOptionalTags: n.omitOptionalTags || !1,
      allowParseErrors: n.allowParseErrors || !1,
      allowDangerousCharacters: n.allowDangerousCharacters || !1,
      quoteSmart: n.quoteSmart || !1,
      preferUnquoted: n.preferUnquoted || !1,
      tightAttributes: n.tightAttributes || !1,
      upperDoctype: n.upperDoctype || !1,
      tightDoctype: n.tightDoctype || !1,
      bogusComments: n.bogusComments || !1,
      tightCommaSeparatedLists: n.tightCommaSeparatedLists || !1,
      tightSelfClosing: n.tightSelfClosing || !1,
      collapseEmptyAttributes: n.collapseEmptyAttributes || !1,
      allowDangerousHtml: n.allowDangerousHtml || !1,
      voids: n.voids || nc,
      characterReferences: n.characterReferences || CE,
      closeSelfClosing: n.closeSelfClosing || !1,
      closeEmptyElements: n.closeEmptyElements || !1,
    },
    schema: n.space === "svg" ? gr : mr,
    quote: r,
    alternative: i,
  }.one(Array.isArray(e) ? { type: "root", children: e } : e, void 0, void 0);
}
function OE(e, t, n) {
  return eu(e, t, n, this);
}
function RE(e) {
  let t = [],
    n = (e && e.children) || IE,
    r = -1;
  while (++r < n.length) t[r] = this.one(n[r], r, e);
  return t.join("");
}
var AE, CE, IE;
var nu = v(() => {
  rc();
  Ro();
  tu();
  ((AE = {}), (CE = {}), (IE = []));
});
var ru = v(() => {
  nu();
});
var iu = () => {};
function Ye(e, t) {
  DE(Boolean(e), !1, !0, "ok", "Expected value to be truthy", t);
}
function DE(e, t, n, r, i, o) {
  if (!e) throw o instanceof Error ? o : new ou(o || i, t, n, r, !o);
}
var ou;
var Go = v(() => {
  iu();
  ou = class ou extends Error {
    name = "Assertion";
    code = "ERR_ASSERTION";
    constructor(e, t, n, r, i) {
      super(e);
      if (Error.captureStackTrace)
        Error.captureStackTrace(this, this.constructor);
      ((this.actual = t),
        (this.expected = n),
        (this.generated = i),
        (this.operator = r));
    }
  };
});
var Ko;
var au = v(() => {
  Ko = {
    carriageReturn: -5,
    lineFeed: -4,
    carriageReturnLineFeed: -3,
    horizontalTab: -2,
    virtualSpace: -1,
    eof: null,
    nul: 0,
    soh: 1,
    stx: 2,
    etx: 3,
    eot: 4,
    enq: 5,
    ack: 6,
    bel: 7,
    bs: 8,
    ht: 9,
    lf: 10,
    vt: 11,
    ff: 12,
    cr: 13,
    so: 14,
    si: 15,
    dle: 16,
    dc1: 17,
    dc2: 18,
    dc3: 19,
    dc4: 20,
    nak: 21,
    syn: 22,
    etb: 23,
    can: 24,
    em: 25,
    sub: 26,
    esc: 27,
    fs: 28,
    gs: 29,
    rs: 30,
    us: 31,
    space: 32,
    exclamationMark: 33,
    quotationMark: 34,
    numberSign: 35,
    dollarSign: 36,
    percentSign: 37,
    ampersand: 38,
    apostrophe: 39,
    leftParenthesis: 40,
    rightParenthesis: 41,
    asterisk: 42,
    plusSign: 43,
    comma: 44,
    dash: 45,
    dot: 46,
    slash: 47,
    digit0: 48,
    digit1: 49,
    digit2: 50,
    digit3: 51,
    digit4: 52,
    digit5: 53,
    digit6: 54,
    digit7: 55,
    digit8: 56,
    digit9: 57,
    colon: 58,
    semicolon: 59,
    lessThan: 60,
    equalsTo: 61,
    greaterThan: 62,
    questionMark: 63,
    atSign: 64,
    uppercaseA: 65,
    uppercaseB: 66,
    uppercaseC: 67,
    uppercaseD: 68,
    uppercaseE: 69,
    uppercaseF: 70,
    uppercaseG: 71,
    uppercaseH: 72,
    uppercaseI: 73,
    uppercaseJ: 74,
    uppercaseK: 75,
    uppercaseL: 76,
    uppercaseM: 77,
    uppercaseN: 78,
    uppercaseO: 79,
    uppercaseP: 80,
    uppercaseQ: 81,
    uppercaseR: 82,
    uppercaseS: 83,
    uppercaseT: 84,
    uppercaseU: 85,
    uppercaseV: 86,
    uppercaseW: 87,
    uppercaseX: 88,
    uppercaseY: 89,
    uppercaseZ: 90,
    leftSquareBracket: 91,
    backslash: 92,
    rightSquareBracket: 93,
    caret: 94,
    underscore: 95,
    graveAccent: 96,
    lowercaseA: 97,
    lowercaseB: 98,
    lowercaseC: 99,
    lowercaseD: 100,
    lowercaseE: 101,
    lowercaseF: 102,
    lowercaseG: 103,
    lowercaseH: 104,
    lowercaseI: 105,
    lowercaseJ: 106,
    lowercaseK: 107,
    lowercaseL: 108,
    lowercaseM: 109,
    lowercaseN: 110,
    lowercaseO: 111,
    lowercaseP: 112,
    lowercaseQ: 113,
    lowercaseR: 114,
    lowercaseS: 115,
    lowercaseT: 116,
    lowercaseU: 117,
    lowercaseV: 118,
    lowercaseW: 119,
    lowercaseX: 120,
    lowercaseY: 121,
    lowercaseZ: 122,
    leftCurlyBrace: 123,
    verticalBar: 124,
    rightCurlyBrace: 125,
    tilde: 126,
    del: 127,
    byteOrderMarker: 65279,
    replacementCharacter: 65533,
  };
});
var qo;
var su = v(() => {
  qo = {
    ht: "\t",
    lf: `
`,
    cr: "\r",
    space: " ",
    exclamationMark: "!",
    quotationMark: '"',
    numberSign: "#",
    dollarSign: "$",
    percentSign: "%",
    ampersand: "&",
    apostrophe: "'",
    leftParenthesis: "(",
    rightParenthesis: ")",
    asterisk: "*",
    plusSign: "+",
    comma: ",",
    dash: "-",
    dot: ".",
    slash: "/",
    digit0: "0",
    digit1: "1",
    digit2: "2",
    digit3: "3",
    digit4: "4",
    digit5: "5",
    digit6: "6",
    digit7: "7",
    digit8: "8",
    digit9: "9",
    colon: ":",
    semicolon: ";",
    lessThan: "<",
    equalsTo: "=",
    greaterThan: ">",
    questionMark: "?",
    atSign: "@",
    uppercaseA: "A",
    uppercaseB: "B",
    uppercaseC: "C",
    uppercaseD: "D",
    uppercaseE: "E",
    uppercaseF: "F",
    uppercaseG: "G",
    uppercaseH: "H",
    uppercaseI: "I",
    uppercaseJ: "J",
    uppercaseK: "K",
    uppercaseL: "L",
    uppercaseM: "M",
    uppercaseN: "N",
    uppercaseO: "O",
    uppercaseP: "P",
    uppercaseQ: "Q",
    uppercaseR: "R",
    uppercaseS: "S",
    uppercaseT: "T",
    uppercaseU: "U",
    uppercaseV: "V",
    uppercaseW: "W",
    uppercaseX: "X",
    uppercaseY: "Y",
    uppercaseZ: "Z",
    leftSquareBracket: "[",
    backslash: "\\",
    rightSquareBracket: "]",
    caret: "^",
    underscore: "_",
    graveAccent: "`",
    lowercaseA: "a",
    lowercaseB: "b",
    lowercaseC: "c",
    lowercaseD: "d",
    lowercaseE: "e",
    lowercaseF: "f",
    lowercaseG: "g",
    lowercaseH: "h",
    lowercaseI: "i",
    lowercaseJ: "j",
    lowercaseK: "k",
    lowercaseL: "l",
    lowercaseM: "m",
    lowercaseN: "n",
    lowercaseO: "o",
    lowercaseP: "p",
    lowercaseQ: "q",
    lowercaseR: "r",
    lowercaseS: "s",
    lowercaseT: "t",
    lowercaseU: "u",
    lowercaseV: "v",
    lowercaseW: "w",
    lowercaseX: "x",
    lowercaseY: "y",
    lowercaseZ: "z",
    leftCurlyBrace: "{",
    verticalBar: "|",
    rightCurlyBrace: "}",
    tilde: "~",
    replacementCharacter: "�",
  };
});
var lu = v(() => {
  au();
  su();
});
function Xe(e) {
  return t;
  function t(n) {
    return n !== null && n > -1 && e.test(String.fromCharCode(n));
  }
}
var OS, Wo, RS, DS, LS, PS, BS, US;
var cu = v(() => {
  ((OS = Xe(/[A-Za-z]/)),
    (Wo = Xe(/[\dA-Za-z]/)),
    (RS = Xe(/[#-'*+\--9=?A-Z^-~]/)),
    (DS = Xe(/\d/)),
    (LS = Xe(/[\dA-Fa-f]/)),
    (PS = Xe(/[!-/:-@[-`{-~]/)),
    (BS = Xe(/\p{P}|\p{S}/u)),
    (US = Xe(/\s/)));
});
function we(e) {
  let t = [],
    n = -1,
    r = 0,
    i = 0;
  while (++n < e.length) {
    let o = e.charCodeAt(n),
      a = "";
    if (
      o === Ko.percentSign &&
      Wo(e.charCodeAt(n + 1)) &&
      Wo(e.charCodeAt(n + 2))
    )
      i = 2;
    else if (o < 128) {
      if (!/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)))
        a = String.fromCharCode(o);
    } else if (o > 55295 && o < 57344) {
      let s = e.charCodeAt(n + 1);
      if (o < 56320 && s > 56319 && s < 57344)
        ((a = String.fromCharCode(o, s)), (i = 1));
      else a = qo.replacementCharacter;
    } else a = String.fromCharCode(o);
    if (a)
      (t.push(e.slice(r, n), encodeURIComponent(a)), (r = n + i + 1), (a = ""));
    if (i) ((n += i), (i = 0));
  }
  return t.join("") + e.slice(r);
}
var mt = v(() => {
  cu();
  lu();
});
function BE(e, t) {
  let n = [{ type: "text", value: "↩" }];
  if (t > 1)
    n.push({
      type: "element",
      tagName: "sup",
      properties: {},
      children: [{ type: "text", value: String(t) }],
    });
  return n;
}
function UE(e, t) {
  return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
}
function uu(e) {
  let t =
      typeof e.options.clobberPrefix === "string"
        ? e.options.clobberPrefix
        : "user-content-",
    n = e.options.footnoteBackContent || BE,
    r = e.options.footnoteBackLabel || UE,
    i = e.options.footnoteLabel || "Footnotes",
    o = e.options.footnoteLabelTagName || "h2",
    a = e.options.footnoteLabelProperties || { className: ["sr-only"] },
    s = [],
    l = [],
    c = -1;
  while (++c < e.footnoteOrder.length) {
    let u = e.footnoteById.get(e.footnoteOrder[c]);
    if (u) s[c] = e.all(u);
  }
  c = -1;
  while (++c < e.footnoteOrder.length) {
    let u = e.footnoteById.get(e.footnoteOrder[c]);
    if (!u) continue;
    let d = s[c],
      f = String(u.identifier).toUpperCase(),
      p = we(f.toLowerCase()),
      h = 0,
      g = [],
      b = e.footnoteCounts.get(f);
    while (b !== void 0 && ++h <= b) {
      if (g.length > 0) g.push({ type: "text", value: " " });
      let N = typeof n === "string" ? n : n(c, h);
      if (typeof N === "string") N = { type: "text", value: N };
      g.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + t + "fnref-" + p + (h > 1 ? "-" + h : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof r === "string" ? r : r(c, h),
          className: ["data-footnote-backref"],
        },
        children: Array.isArray(N) ? N : [N],
      });
    }
    let y = d[d.length - 1];
    if (y && y.type === "element" && y.tagName === "p") {
      let N = y.children[y.children.length - 1];
      if (N && N.type === "text") N.value += " ";
      else y.children.push({ type: "text", value: " " });
      y.children.push(...g);
    } else d.push(...g);
    let w = {
      type: "element",
      tagName: "li",
      properties: { id: t + "fn-" + p },
      children: e.wrap(d, !0),
    };
    (e.patch(u, w), l.push(w));
  }
  if (l.length === 0) return;
  return {
    type: "element",
    tagName: "section",
    properties: { dataFootnotes: !0, className: ["footnotes"] },
    children: [
      {
        type: "element",
        tagName: o,
        properties: { ...qe(a), id: "footnote-label" },
        children: [{ type: "text", value: i }],
      },
      {
        type: "text",
        value: `
`,
      },
      {
        type: "element",
        tagName: "ol",
        properties: {},
        children: e.wrap(l, !0),
      },
      {
        type: "text",
        value: `
`,
      },
    ],
  };
}
var du = v(() => {
  lr();
  mt();
});
function FE(e) {
  let t = [],
    n = -1;
  while (++n < e.length) t[n] = Nr(e[n]);
  return kr(r);
  function r(...i) {
    let o = -1;
    while (++o < t.length) if (t[o].apply(this, i)) return !0;
    return !1;
  }
}
function zE(e) {
  let t = e;
  return kr(n);
  function n(r) {
    let i = r,
      o;
    for (o in e) if (i[o] !== t[o]) return !1;
    return !0;
  }
}
function $E(e) {
  return kr(t);
  function t(n) {
    return n && n.type === e;
  }
}
function kr(e) {
  return t;
  function t(n, r, i) {
    return Boolean(
      GE(n) && e.call(this, n, typeof r === "number" ? r : void 0, i || void 0),
    );
  }
}
function HE() {
  return !0;
}
function GE(e) {
  return e !== null && typeof e === "object" && "type" in e;
}
var Nr = function (e) {
  if (e === null || e === void 0) return HE;
  if (typeof e === "function") return kr(e);
  if (typeof e === "object") return Array.isArray(e) ? FE(e) : zE(e);
  if (typeof e === "string") return $E(e);
  throw Error("Expected function, string, or object as test");
};
var pu = () => {};
function fu(e) {
  return e;
}
function Mr(e, t, n, r) {
  if (!e || typeof e !== "object")
    throw Error("Unexpected value `" + e + "` for `tree`, expected node");
  let i = !0,
    o,
    a,
    s,
    l;
  if (typeof n === "function" || (n && typeof n === "object")) {
    if (((o = t), (a = n), r)) i = !1;
  } else if (((a = t), n)) i = !1;
  if (typeof a === "function") s = a;
  else if (a && typeof a === "object") {
    if (a.enter === null || a.enter === void 0);
    else if (typeof a.enter === "function") s = a.enter;
    else
      throw Error(
        "Unexpected value `" +
          a.enter +
          "` for `visitors.enter`, expected optional visitor",
      );
    if (typeof a.exit === "function") l = a.exit;
    else
      throw Error(
        "Unexpected value `" +
          a.exit +
          "` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)",
      );
  } else
    throw Error(
      "Unexpected value `" +
        a +
        "` for `enter` or `visitors`, expected visitor or object with visitors",
    );
  let c = Nr(o),
    u = i ? 1 : -1;
  d(e, void 0, [])();
  function d(f, p, h) {
    let g = f && typeof f === "object" ? f : {};
    if (typeof g.type === "string") {
      let y =
        typeof g.tagName === "string"
          ? g.tagName
          : typeof g.name === "string"
            ? g.name
            : void 0;
      Object.defineProperty(b, "name", {
        value: "node (" + fu(f.type + (y ? "<" + y + ">" : "")) + ")",
      });
    }
    return b;
    function b() {
      let y = !o || c(f, p, h[h.length - 1] || void 0),
        w = mu;
      if (s && y) {
        if (((w = hu(s(f, h, p))), w[0] === _n)) return w;
      }
      if ("children" in f && f.children) {
        let N = f;
        if (N.children && w[0] !== Sr) {
          let S = (i ? -1 : N.children.length) + u,
            O = [...h, N];
          while (S > -1 && S < N.children.length) {
            let I = N.children[S],
              z = d(I, S, O)();
            if (z[0] === _n) return z;
            S = typeof z[1] === "number" ? z[1] : S + u;
          }
        }
      }
      if (l && y) {
        let N = hu(l(f, h, p));
        if (N[0] === Sr)
          throw Error(
            "Unexpected value `" +
              N[0] +
              "` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing",
          );
        if (N[0] === _n || typeof N[1] === "number") return N;
      }
      return w;
    }
  }
}
function hu(e) {
  if (Array.isArray(e)) return e;
  if (typeof e === "number") return [Vo, e];
  return e === null || e === void 0 ? mu : [e];
}
var mu,
  Vo = !0,
  _n = !1,
  Sr = "skip";
var gu = v(() => {
  pu();
  mu = [];
});
var bu = v(() => {
  gu();
});
function Xo(e, t, n, r) {
  let i, o, a;
  if (typeof n === "function" || (n && typeof n === "object"))
    ((i = t), (o = n), (a = r));
  else ((o = t), (a = n));
  if (typeof o === "function") Mr(e, i, Yo(o), a);
  else Mr(e, i, KE(o), a);
}
function KE(e) {
  if (!e || typeof e !== "object") return e;
  return {
    enter: typeof e.enter === "function" ? Yo(e.enter) : e.enter,
    exit: typeof e.exit === "function" ? Yo(e.exit) : e.exit,
  };
}
function Yo(e) {
  return t;
  function t(n, r, i) {
    return e(n, i, r[r.length - 1]);
  }
}
var yu = v(() => {
  bu();
});
var _u = v(() => {
  yu();
});
function Eu(e, t) {
  let n = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(t), !0),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function vu(e, t) {
  let n = { type: "element", tagName: "br", properties: {}, children: [] };
  return (
    e.patch(t, n),
    [
      e.applyData(t, n),
      {
        type: "text",
        value: `
`,
      },
    ]
  );
}
function xu(e, t) {
  let n = t.value
      ? t.value +
        `
`
      : "",
    r = {},
    i = t.lang ? t.lang.split(/\s+/) : [];
  if (i.length > 0) r.className = ["language-" + i[0]];
  let o = {
    type: "element",
    tagName: "code",
    properties: r,
    children: [{ type: "text", value: n }],
  };
  if (t.meta) o.data = { meta: t.meta };
  return (
    e.patch(t, o),
    (o = e.applyData(t, o)),
    (o = { type: "element", tagName: "pre", properties: {}, children: [o] }),
    e.patch(t, o),
    o
  );
}
function wu(e, t) {
  let n = {
    type: "element",
    tagName: "del",
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Nu(e, t) {
  let n = {
    type: "element",
    tagName: "em",
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function ku(e, t) {
  let n =
      typeof e.options.clobberPrefix === "string"
        ? e.options.clobberPrefix
        : "user-content-",
    r = String(t.identifier).toUpperCase(),
    i = we(r.toLowerCase()),
    o = e.footnoteOrder.indexOf(r),
    a,
    s = e.footnoteCounts.get(r);
  if (s === void 0)
    ((s = 0), e.footnoteOrder.push(r), (a = e.footnoteOrder.length));
  else a = o + 1;
  ((s += 1), e.footnoteCounts.set(r, s));
  let l = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + n + "fn-" + i,
      id: n + "fnref-" + i + (s > 1 ? "-" + s : ""),
      dataFootnoteRef: !0,
      ariaDescribedBy: ["footnote-label"],
    },
    children: [{ type: "text", value: String(a) }],
  };
  e.patch(t, l);
  let c = { type: "element", tagName: "sup", properties: {}, children: [l] };
  return (e.patch(t, c), e.applyData(t, c));
}
var Su = v(() => {
  mt();
});
function Mu(e, t) {
  let n = {
    type: "element",
    tagName: "h" + t.depth,
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Tu(e, t) {
  if (e.options.allowDangerousHtml) {
    let n = { type: "raw", value: t.value };
    return (e.patch(t, n), e.applyData(t, n));
  }
  return;
}
function Tr(e, t) {
  let n = t.referenceType,
    r = "]";
  if (n === "collapsed") r += "[]";
  else if (n === "full") r += "[" + (t.label || t.identifier) + "]";
  if (t.type === "imageReference")
    return [{ type: "text", value: "![" + t.alt + r }];
  let i = e.all(t),
    o = i[0];
  if (o && o.type === "text") o.value = "[" + o.value;
  else i.unshift({ type: "text", value: "[" });
  let a = i[i.length - 1];
  if (a && a.type === "text") a.value += r;
  else i.push({ type: "text", value: r });
  return i;
}
function Au(e, t) {
  let n = String(t.identifier).toUpperCase(),
    r = e.definitionById.get(n);
  if (!r) return Tr(e, t);
  let i = { src: we(r.url || "") };
  if (t.alt !== null && t.alt !== void 0) i.alt = t.alt;
  if (r.title !== null && r.title !== void 0) i.title = r.title;
  let o = { type: "element", tagName: "img", properties: i, children: [] };
  return (e.patch(t, o), e.applyData(t, o));
}
var Cu = v(() => {
  mt();
});
function Iu(e, t) {
  let n = { src: we(t.url) };
  if (t.alt !== null && t.alt !== void 0) n.alt = t.alt;
  if (t.title !== null && t.title !== void 0) n.title = t.title;
  let r = { type: "element", tagName: "img", properties: n, children: [] };
  return (e.patch(t, r), e.applyData(t, r));
}
var Ou = v(() => {
  mt();
});
function Ru(e, t) {
  let n = { type: "text", value: t.value.replace(/\r?\n|\r/g, " ") };
  e.patch(t, n);
  let r = { type: "element", tagName: "code", properties: {}, children: [n] };
  return (e.patch(t, r), e.applyData(t, r));
}
function Du(e, t) {
  let n = String(t.identifier).toUpperCase(),
    r = e.definitionById.get(n);
  if (!r) return Tr(e, t);
  let i = { href: we(r.url || "") };
  if (r.title !== null && r.title !== void 0) i.title = r.title;
  let o = { type: "element", tagName: "a", properties: i, children: e.all(t) };
  return (e.patch(t, o), e.applyData(t, o));
}
var Lu = v(() => {
  mt();
});
function Pu(e, t) {
  let n = { href: we(t.url) };
  if (t.title !== null && t.title !== void 0) n.title = t.title;
  let r = { type: "element", tagName: "a", properties: n, children: e.all(t) };
  return (e.patch(t, r), e.applyData(t, r));
}
var Bu = v(() => {
  mt();
});
function Uu(e, t, n) {
  let r = e.all(t),
    i = n ? qE(n) : Fu(t),
    o = {},
    a = [];
  if (typeof t.checked === "boolean") {
    let u = r[0],
      d;
    if (u && u.type === "element" && u.tagName === "p") d = u;
    else
      ((d = { type: "element", tagName: "p", properties: {}, children: [] }),
        r.unshift(d));
    if (d.children.length > 0) d.children.unshift({ type: "text", value: " " });
    (d.children.unshift({
      type: "element",
      tagName: "input",
      properties: { type: "checkbox", checked: t.checked, disabled: !0 },
      children: [],
    }),
      (o.className = ["task-list-item"]));
  }
  let s = -1;
  while (++s < r.length) {
    let u = r[s];
    if (i || s !== 0 || u.type !== "element" || u.tagName !== "p")
      a.push({
        type: "text",
        value: `
`,
      });
    if (u.type === "element" && u.tagName === "p" && !i) a.push(...u.children);
    else a.push(u);
  }
  let l = r[r.length - 1];
  if (l && (i || l.type !== "element" || l.tagName !== "p"))
    a.push({
      type: "text",
      value: `
`,
    });
  let c = { type: "element", tagName: "li", properties: o, children: a };
  return (e.patch(t, c), e.applyData(t, c));
}
function qE(e) {
  let t = !1;
  if (e.type === "list") {
    t = e.spread || !1;
    let { children: n } = e,
      r = -1;
    while (!t && ++r < n.length) t = Fu(n[r]);
  }
  return t;
}
function Fu(e) {
  let { spread: t } = e;
  return t === null || t === void 0 ? e.children.length > 1 : t;
}
function zu(e, t) {
  let n = {},
    r = e.all(t),
    i = -1;
  if (typeof t.start === "number" && t.start !== 1) n.start = t.start;
  while (++i < r.length) {
    let a = r[i];
    if (
      a.type === "element" &&
      a.tagName === "li" &&
      a.properties &&
      Array.isArray(a.properties.className) &&
      a.properties.className.includes("task-list-item")
    ) {
      n.className = ["contains-task-list"];
      break;
    }
  }
  let o = {
    type: "element",
    tagName: t.ordered ? "ol" : "ul",
    properties: n,
    children: e.wrap(r, !0),
  };
  return (e.patch(t, o), e.applyData(t, o));
}
function $u(e, t) {
  let n = { type: "element", tagName: "p", properties: {}, children: e.all(t) };
  return (e.patch(t, n), e.applyData(t, n));
}
function Hu(e, t) {
  let n = { type: "root", children: e.wrap(e.all(t)) };
  return (e.patch(t, n), e.applyData(t, n));
}
function Gu(e, t) {
  let n = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Ku(e, t) {
  let n = e.all(t),
    r = n.shift(),
    i = [];
  if (r) {
    let a = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: e.wrap([r], !0),
    };
    (e.patch(t.children[0], a), i.push(a));
  }
  if (n.length > 0) {
    let a = {
        type: "element",
        tagName: "tbody",
        properties: {},
        children: e.wrap(n, !0),
      },
      s = ur(t.children[1]),
      l = cr(t.children[t.children.length - 1]);
    if (s && l) a.position = { start: s, end: l };
    i.push(a);
  }
  let o = {
    type: "element",
    tagName: "table",
    properties: {},
    children: e.wrap(i, !0),
  };
  return (e.patch(t, o), e.applyData(t, o));
}
var qu = v(() => {
  dr();
});
function Wu(e, t, n) {
  let r = n ? n.children : void 0,
    o = (r ? r.indexOf(t) : 1) === 0 ? "th" : "td",
    a = n && n.type === "table" ? n.align : void 0,
    s = a ? a.length : t.children.length,
    l = -1,
    c = [];
  while (++l < s) {
    let d = t.children[l],
      f = {},
      p = a ? a[l] : void 0;
    if (p) f.align = p;
    let h = { type: "element", tagName: o, properties: f, children: [] };
    if (d) ((h.children = e.all(d)), e.patch(d, h), (h = e.applyData(d, h)));
    c.push(h);
  }
  let u = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: e.wrap(c, !0),
  };
  return (e.patch(t, u), e.applyData(t, u));
}
function Vu(e, t) {
  let n = {
    type: "element",
    tagName: "td",
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Xu(e) {
  let t = String(e),
    n = /\r?\n|\r/g,
    r = n.exec(t),
    i = 0,
    o = [];
  while (r)
    (o.push(Yu(t.slice(i, r.index), i > 0, !0), r[0]),
      (i = r.index + r[0].length),
      (r = n.exec(t)));
  return (o.push(Yu(t.slice(i), i > 0, !1)), o.join(""));
}
function Yu(e, t, n) {
  let r = 0,
    i = e.length;
  if (t) {
    let o = e.codePointAt(r);
    while (o === 9 || o === 32) (r++, (o = e.codePointAt(r)));
  }
  if (n) {
    let o = e.codePointAt(i - 1);
    while (o === 9 || o === 32) (i--, (o = e.codePointAt(i - 1)));
  }
  return i > r ? e.slice(r, i) : "";
}
function Zu(e, t) {
  let n = { type: "text", value: Xu(String(t.value)) };
  return (e.patch(t, n), e.applyData(t, n));
}
var Qu = () => {};
function Ju(e, t) {
  let n = { type: "element", tagName: "hr", properties: {}, children: [] };
  return (e.patch(t, n), e.applyData(t, n));
}
function Ar() {
  return;
}
var ju;
var ed = v(() => {
  Su();
  Cu();
  Ou();
  Lu();
  Bu();
  qu();
  Qu();
  ju = {
    blockquote: Eu,
    break: vu,
    code: xu,
    delete: wu,
    emphasis: Nu,
    footnoteReference: ku,
    heading: Mu,
    html: Tu,
    imageReference: Au,
    image: Iu,
    inlineCode: Ru,
    linkReference: Du,
    link: Pu,
    listItem: Uu,
    list: zu,
    paragraph: $u,
    root: Hu,
    strong: Gu,
    table: Ku,
    tableCell: Vu,
    tableRow: Wu,
    text: Zu,
    thematicBreak: Ju,
    toml: Ar,
    yaml: Ar,
    definition: Ar,
    footnoteDefinition: Ar,
  };
});
function nd(e, t) {
  let n = t || WE,
    r = new Map(),
    i = new Map(),
    o = new Map(),
    a = { ...ju, ...n.handlers },
    s = {
      all: c,
      applyData: YE,
      definitionById: r,
      footnoteById: i,
      footnoteCounts: o,
      footnoteOrder: [],
      handlers: a,
      one: l,
      options: n,
      patch: VE,
      wrap: ZE,
    };
  return (
    Xo(e, function (u) {
      if (u.type === "definition" || u.type === "footnoteDefinition") {
        let d = String(u.identifier).toUpperCase();
        if (u.type === "definition") {
          if (!r.has(d)) r.set(d, u);
        } else if (!i.has(d)) i.set(d, u);
      }
    }),
    s
  );
  function l(u, d) {
    let { type: f } = u,
      p = s.handlers[f];
    if (Zo.call(s.handlers, f) && p) return p(s, u, d);
    if (s.options.passThrough && s.options.passThrough.includes(f)) {
      if ("children" in u) {
        let { children: g, ...b } = u;
        return { ...qe(b), children: s.all(u) };
      }
      return qe(u);
    }
    return (s.options.unknownHandler || XE)(s, u, d);
  }
  function c(u) {
    let d = [];
    if ("children" in u) {
      let f = u.children,
        p = -1;
      while (++p < f.length) {
        let h = s.one(f[p], u);
        if (h) {
          if (p && f[p - 1].type === "break") {
            if (!Array.isArray(h) && h.type === "text") h.value = td(h.value);
            if (!Array.isArray(h) && h.type === "element") {
              let g = h.children[0];
              if (g && g.type === "text") g.value = td(g.value);
            }
          }
          if (Array.isArray(h)) d.push(...h);
          else d.push(h);
        }
      }
    }
    return d;
  }
}
function VE(e, t) {
  if (e.position) t.position = fn(e);
}
function YE(e, t) {
  let n = t;
  if (e && e.data) {
    let { hChildren: r, hName: i, hProperties: o } = e.data;
    if (typeof i === "string")
      if (n.type === "element") n.tagName = i;
      else {
        let a = "children" in n ? n.children : [n];
        n = { type: "element", tagName: i, properties: {}, children: a };
      }
    if (n.type === "element" && o) Object.assign(n.properties, qe(o));
    if ("children" in n && n.children && r !== null && r !== void 0)
      n.children = r;
  }
  return n;
}
function XE(e, t) {
  let n = t.data || {},
    r =
      "value" in t && !(Zo.call(n, "hProperties") || Zo.call(n, "hChildren"))
        ? { type: "text", value: t.value }
        : {
            type: "element",
            tagName: "div",
            properties: {},
            children: e.all(t),
          };
  return (e.patch(t, r), e.applyData(t, r));
}
function ZE(e, t) {
  let n = [],
    r = -1;
  if (t)
    n.push({
      type: "text",
      value: `
`,
    });
  while (++r < e.length) {
    if (r)
      n.push({
        type: "text",
        value: `
`,
      });
    n.push(e[r]);
  }
  if (t && e.length > 0)
    n.push({
      type: "text",
      value: `
`,
    });
  return n;
}
function td(e) {
  let t = 0,
    n = e.charCodeAt(t);
  while (n === 9 || n === 32) (t++, (n = e.charCodeAt(t)));
  return e.slice(t);
}
var Zo, WE;
var rd = v(() => {
  lr();
  _u();
  dr();
  ed();
  ((Zo = {}.hasOwnProperty), (WE = {}));
});
function Qo(e, t) {
  let n = nd(e, t),
    r = n.one(e, void 0),
    i = uu(n),
    o = Array.isArray(r)
      ? { type: "root", children: r }
      : r || { type: "root", children: [] };
  if (i)
    (Ye("children" in o),
      o.children.push(
        {
          type: "text",
          value: `
`,
        },
        i,
      ));
  return o;
}
var id = v(() => {
  Go();
  du();
  rd();
});
var ad = v(() => {
  id();
});
function ta(e, t) {
  let n = t || {},
    r = "children" in e ? e.children : [],
    i =
      e.type === "element" &&
      e.tagName !== "p" &&
      e.tagName !== "table" &&
      !ud.has(e.tagName) &&
      !Jo.has(e.tagName),
    o = !1;
  if (e.type === "element") o = e.tagName === "table" || Ir(e);
  let a = fd(e, { whitespace: n.whitespace || "normal" }),
    s = [];
  if (e.type === "text" || e.type === "comment") ea(s, pd(e));
  let l = -1;
  while (++l < r.length)
    ea(
      s,
      dd(r[l], l, e, {
        rowAfter: o ? hd(e, l, void 0) : void 0,
        whitespace: a,
      }),
    );
  let c = !1,
    u = [],
    d = i ? -1 : void 0;
  l = -1;
  while (++l < s.length) {
    let f = s[l];
    if (typeof f === "number") {
      if (d !== void 0 && f > d) d = f;
    } else if (f) {
      let p = c;
      if (
        ((c = typeof f === "object"),
        d !== void 0 && d > (c || p ? 0 : -1) && (u.length > 0 || d === 0))
      )
        u.push(
          `
`.repeat(d) || " ",
        );
      ((d = -1), u.push(typeof f === "object" ? f.value : f));
    }
  }
  if (i && d === 0 && !c) u.push(" ");
  return u.join("");
}
function dd(e, t, n, r) {
  if (e.type === "element") return ov(e, t, n, r);
  if (e.type === "text") {
    if (
      rv.test(e.value) &&
      n.type === "element" &&
      (n.tagName === "table" || n.tagName === "tr" || Ir(n))
    ) {
      let i = n.children[t - 1],
        o = n.children[t + 1];
      if (
        (!i || (i.type === "element" && Jo.has(i.tagName))) &&
        (!o || (o.type === "element" && Jo.has(o.tagName)))
      )
        return [];
    }
    return r.whitespace === "normal" ? pd(e) : av(e);
  }
  return [];
}
function ov(e, t, n, r) {
  let i = fd(e, r),
    o = e.children || [],
    a = e.tagName === "table" || Ir(e),
    s = -1,
    l = [];
  if (
    iv.has(e.tagName) ||
    e.properties?.hidden ||
    (e.tagName === "dialog" && !e.properties?.open)
  )
    return l;
  let c, u;
  if (e.tagName === "br") u = sd;
  else if (Cr(e) && (r.rowAfter || jo(n, t, Cr))) u = sd;
  else if (e.tagName === "p") ((c = 2), (u = 2));
  else if (ud.has(e.tagName)) ((c = 1), (u = 1));
  while (++s < o.length)
    ea(
      l,
      dd(o[s], s, e, {
        rowAfter: a ? hd(e, s, r.rowAfter) : void 0,
        whitespace: i,
      }),
    );
  if (cd(e) && jo(n, t, cd)) l.push(JE);
  if (c) l.unshift(c);
  if (u) l.push(u);
  return l;
}
function pd(e) {
  let t = String(e.value).replace(
      /[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g,
      "",
    ),
    n = [],
    r = [],
    i = 0;
  if (ev.test(t)) r.push(0);
  while (i <= t.length) {
    ld.lastIndex = i;
    let s = ld.exec(t),
      l = s && "index" in s ? s.index : t.length;
    (n.push(sv(t.slice(i, l))), (i = l + 1));
  }
  let o = -1,
    a;
  while (++o < n.length)
    if (
      n[o].charCodeAt(n[o].length - 1) === 8203 ||
      (o < n.length - 1 && n[o + 1].charCodeAt(0) === 8203)
    )
      (r.push(n[o]), (a = void 0));
    else if (n[o]) {
      if (typeof a === "number") r.push(a);
      (r.push(n[o]), (a = 0));
    } else if (o === 0 || o === n.length - 1) r.push(0);
  if (tv.test(t)) r.push(0);
  return r;
}
function av(e) {
  return [String(e.value)];
}
function sv(e) {
  return e.replace(nv, "").replace(jE, " ");
}
function fd(e, t) {
  if (e.type === "element")
    switch (e.tagName) {
      case "listing":
      case "plaintext":
      case "xmp":
        return "pre";
      case "nobr":
        return "nowrap";
      case "pre":
        return e.properties?.wrap ? "pre-wrap" : "pre";
      case "td":
      case "th":
        return e.properties?.noWrap ? "nowrap" : t.whitespace;
      case "textarea":
        return "pre-wrap";
      default:
    }
  return t.whitespace;
}
function hd(e, t, n) {
  return e.type === "element" && e.tagName === "table" ? jo(e, t, lv) : n;
}
function jo(e, t, n) {
  while (++t < e.children.length) {
    let r = e.children[t];
    if (r.type === "element" && n(r)) return !0;
  }
  return !1;
}
function ea(e, t) {
  let n = -1;
  while (++n < t.length) e.push(t[n]);
}
function cd(e) {
  return e.tagName === "td" || e.tagName === "th";
}
function Ir(e) {
  return (
    e.tagName === "tbody" || e.tagName === "tfoot" || e.tagName === "thead"
  );
}
function lv(e) {
  if (Cr(e)) return !0;
  if (Ir(e)) {
    let t = -1;
    while (++t < e.children.length) {
      let n = e.children[t];
      if (n.type === "element" && Cr(n)) return !0;
    }
  }
  return !1;
}
function Cr(e) {
  return e.tagName === "tr";
}
var sd, JE, ld, jE, ev, tv, nv, rv, Jo, iv, ud;
var md = v(() => {
  ((sd = {
    value: `
`,
  }),
    (JE = { value: "\t" }),
    (ld = /\n/g),
    (jE = /[\t ]+/g),
    (ev = /^[\t ]/),
    (tv = /[\t ]$/),
    (nv = /^[\t ]+|[\t ]+$/g),
    (rv = /^[\t\n\f\r ]+$/),
    (Jo = new Set([
      "caption",
      "col",
      "colgroup",
      "tbody",
      "td",
      "tfoot",
      "th",
      "thead",
      "tr",
    ])),
    (iv = new Set([
      "datalist",
      "head",
      "noembed",
      "noframes",
      "noscript",
      "rp",
      "script",
      "style",
      "template",
      "title",
    ])),
    (ud = new Set([
      "address",
      "article",
      "aside",
      "blockquote",
      "body",
      "caption",
      "center",
      "dd",
      "dialog",
      "dir",
      "dl",
      "dt",
      "div",
      "figure",
      "figcaption",
      "footer",
      "form",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "header",
      "hgroup",
      "hr",
      "html",
      "legend",
      "li",
      "listing",
      "main",
      "menu",
      "nav",
      "ol",
      "p",
      "plaintext",
      "pre",
      "section",
      "ul",
      "xmp",
    ])));
});
var gd = v(() => {
  md();
});
function cv(e) {
  let t = e.regex,
    n = e.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] }),
    r = "decltype\\(auto\\)",
    i = "[a-zA-Z_]\\w*::",
    o = "<[^<>]+>",
    a =
      "(?!struct)(decltype\\(auto\\)|" +
      t.optional("[a-zA-Z_]\\w*::") +
      "[a-zA-Z_]\\w*" +
      t.optional("<[^<>]+>") +
      ")",
    s = { className: "type", begin: "\\b[a-z\\d_]*_t\\b" },
    l = "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)",
    c = {
      className: "string",
      variants: [
        {
          begin: '(u8?|U|L)?"',
          end: '"',
          illegal: "\\n",
          contains: [e.BACKSLASH_ESCAPE],
        },
        {
          begin:
            "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
          end: "'",
          illegal: ".",
        },
        e.END_SAME_AS_BEGIN({
          begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
          end: /\)([^()\\ ]{0,16})"/,
        }),
      ],
    },
    u = {
      className: "number",
      variants: [
        {
          begin:
            "[+-]?(?:(?:[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)",
        },
        {
          begin:
            "[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)",
        },
      ],
      relevance: 0,
    },
    d = {
      className: "meta",
      begin: /#\s*[a-z]+\b/,
      end: /$/,
      keywords: {
        keyword:
          "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include",
      },
      contains: [
        { begin: /\\\n/, relevance: 0 },
        e.inherit(c, { className: "string" }),
        { className: "string", begin: /<.*?>/ },
        n,
        e.C_BLOCK_COMMENT_MODE,
      ],
    },
    f = {
      className: "title",
      begin: t.optional("[a-zA-Z_]\\w*::") + e.IDENT_RE,
      relevance: 0,
    },
    p = t.optional("[a-zA-Z_]\\w*::") + e.IDENT_RE + "\\s*\\(",
    h = [
      "alignas",
      "alignof",
      "and",
      "and_eq",
      "asm",
      "atomic_cancel",
      "atomic_commit",
      "atomic_noexcept",
      "auto",
      "bitand",
      "bitor",
      "break",
      "case",
      "catch",
      "class",
      "co_await",
      "co_return",
      "co_yield",
      "compl",
      "concept",
      "const_cast|10",
      "consteval",
      "constexpr",
      "constinit",
      "continue",
      "decltype",
      "default",
      "delete",
      "do",
      "dynamic_cast|10",
      "else",
      "enum",
      "explicit",
      "export",
      "extern",
      "false",
      "final",
      "for",
      "friend",
      "goto",
      "if",
      "import",
      "inline",
      "module",
      "mutable",
      "namespace",
      "new",
      "noexcept",
      "not",
      "not_eq",
      "nullptr",
      "operator",
      "or",
      "or_eq",
      "override",
      "private",
      "protected",
      "public",
      "reflexpr",
      "register",
      "reinterpret_cast|10",
      "requires",
      "return",
      "sizeof",
      "static_assert",
      "static_cast|10",
      "struct",
      "switch",
      "synchronized",
      "template",
      "this",
      "thread_local",
      "throw",
      "transaction_safe",
      "transaction_safe_dynamic",
      "true",
      "try",
      "typedef",
      "typeid",
      "typename",
      "union",
      "using",
      "virtual",
      "volatile",
      "while",
      "xor",
      "xor_eq",
    ],
    g = [
      "bool",
      "char",
      "char16_t",
      "char32_t",
      "char8_t",
      "double",
      "float",
      "int",
      "long",
      "short",
      "void",
      "wchar_t",
      "unsigned",
      "signed",
      "const",
      "static",
    ],
    b = [
      "any",
      "auto_ptr",
      "barrier",
      "binary_semaphore",
      "bitset",
      "complex",
      "condition_variable",
      "condition_variable_any",
      "counting_semaphore",
      "deque",
      "false_type",
      "flat_map",
      "flat_set",
      "future",
      "imaginary",
      "initializer_list",
      "istringstream",
      "jthread",
      "latch",
      "lock_guard",
      "multimap",
      "multiset",
      "mutex",
      "optional",
      "ostringstream",
      "packaged_task",
      "pair",
      "promise",
      "priority_queue",
      "queue",
      "recursive_mutex",
      "recursive_timed_mutex",
      "scoped_lock",
      "set",
      "shared_future",
      "shared_lock",
      "shared_mutex",
      "shared_timed_mutex",
      "shared_ptr",
      "stack",
      "string_view",
      "stringstream",
      "timed_mutex",
      "thread",
      "true_type",
      "tuple",
      "unique_lock",
      "unique_ptr",
      "unordered_map",
      "unordered_multimap",
      "unordered_multiset",
      "unordered_set",
      "variant",
      "vector",
      "weak_ptr",
      "wstring",
      "wstring_view",
    ],
    y = [
      "abort",
      "abs",
      "acos",
      "apply",
      "as_const",
      "asin",
      "atan",
      "atan2",
      "calloc",
      "ceil",
      "cerr",
      "cin",
      "clog",
      "cos",
      "cosh",
      "cout",
      "declval",
      "endl",
      "exchange",
      "exit",
      "exp",
      "fabs",
      "floor",
      "fmod",
      "forward",
      "fprintf",
      "fputs",
      "free",
      "frexp",
      "fscanf",
      "future",
      "invoke",
      "isalnum",
      "isalpha",
      "iscntrl",
      "isdigit",
      "isgraph",
      "islower",
      "isprint",
      "ispunct",
      "isspace",
      "isupper",
      "isxdigit",
      "labs",
      "launder",
      "ldexp",
      "log",
      "log10",
      "make_pair",
      "make_shared",
      "make_shared_for_overwrite",
      "make_tuple",
      "make_unique",
      "malloc",
      "memchr",
      "memcmp",
      "memcpy",
      "memset",
      "modf",
      "move",
      "pow",
      "printf",
      "putchar",
      "puts",
      "realloc",
      "scanf",
      "sin",
      "sinh",
      "snprintf",
      "sprintf",
      "sqrt",
      "sscanf",
      "std",
      "stderr",
      "stdin",
      "stdout",
      "strcat",
      "strchr",
      "strcmp",
      "strcpy",
      "strcspn",
      "strlen",
      "strncat",
      "strncmp",
      "strncpy",
      "strpbrk",
      "strrchr",
      "strspn",
      "strstr",
      "swap",
      "tan",
      "tanh",
      "terminate",
      "to_underlying",
      "tolower",
      "toupper",
      "vfprintf",
      "visit",
      "vprintf",
      "vsprintf",
    ],
    S = {
      type: g,
      keyword: h,
      literal: ["NULL", "false", "nullopt", "nullptr", "true"],
      built_in: ["_Pragma"],
      _type_hints: b,
    },
    O = {
      className: "function.dispatch",
      relevance: 0,
      keywords: { _hint: y },
      begin: t.concat(
        /\b/,
        `(?!${h.join("|")})`,
        e.IDENT_RE,
        t.lookahead(/(<[^<>]+>|)\s*\(/),
      ),
    },
    I = [O, d, s, n, e.C_BLOCK_COMMENT_MODE, u, c],
    z = {
      variants: [
        { begin: /=/, end: /;/ },
        { begin: /\(/, end: /\)/ },
        { beginKeywords: "new throw return else", end: /;/ },
      ],
      keywords: S,
      contains: I.concat([
        {
          begin: /\(/,
          end: /\)/,
          keywords: S,
          contains: I.concat(["self"]),
          relevance: 0,
        },
      ]),
      relevance: 0,
    },
    H = {
      className: "function",
      begin: "(" + a + "[\\*&\\s]+)+" + p,
      returnBegin: !0,
      end: /[{;=]/,
      excludeEnd: !0,
      keywords: S,
      illegal: /[^\w\s\*&:<>.]/,
      contains: [
        { begin: "decltype\\(auto\\)", keywords: S, relevance: 0 },
        { begin: p, returnBegin: !0, contains: [f], relevance: 0 },
        { begin: /::/, relevance: 0 },
        { begin: /:/, endsWithParent: !0, contains: [c, u] },
        { relevance: 0, match: /,/ },
        {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: S,
          relevance: 0,
          contains: [
            n,
            e.C_BLOCK_COMMENT_MODE,
            c,
            u,
            s,
            {
              begin: /\(/,
              end: /\)/,
              keywords: S,
              relevance: 0,
              contains: ["self", n, e.C_BLOCK_COMMENT_MODE, c, u, s],
            },
          ],
        },
        s,
        n,
        e.C_BLOCK_COMMENT_MODE,
        d,
      ],
    };
  return {
    name: "C++",
    aliases: ["cc", "c++", "h++", "hpp", "hh", "hxx", "cxx"],
    keywords: S,
    illegal: "</",
    classNameAliases: { "function.dispatch": "built_in" },
    contains: [].concat(z, H, O, I, [
      d,
      {
        begin:
          "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",
        end: ">",
        keywords: S,
        contains: ["self", s],
      },
      { begin: e.IDENT_RE + "::", keywords: S },
      {
        match: [
          /\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,
          /\s+/,
          /\w+/,
        ],
        className: { 1: "keyword", 3: "title.class" },
      },
    ]),
  };
}
function bd(e) {
  let t = {
      type: ["boolean", "byte", "word", "String"],
      built_in: [
        "KeyboardController",
        "MouseController",
        "SoftwareSerial",
        "EthernetServer",
        "EthernetClient",
        "LiquidCrystal",
        "RobotControl",
        "GSMVoiceCall",
        "EthernetUDP",
        "EsploraTFT",
        "HttpClient",
        "RobotMotor",
        "WiFiClient",
        "GSMScanner",
        "FileSystem",
        "Scheduler",
        "GSMServer",
        "YunClient",
        "YunServer",
        "IPAddress",
        "GSMClient",
        "GSMModem",
        "Keyboard",
        "Ethernet",
        "Console",
        "GSMBand",
        "Esplora",
        "Stepper",
        "Process",
        "WiFiUDP",
        "GSM_SMS",
        "Mailbox",
        "USBHost",
        "Firmata",
        "PImage",
        "Client",
        "Server",
        "GSMPIN",
        "FileIO",
        "Bridge",
        "Serial",
        "EEPROM",
        "Stream",
        "Mouse",
        "Audio",
        "Servo",
        "File",
        "Task",
        "GPRS",
        "WiFi",
        "Wire",
        "TFT",
        "GSM",
        "SPI",
        "SD",
      ],
      _hints: [
        "setup",
        "loop",
        "runShellCommandAsynchronously",
        "analogWriteResolution",
        "retrieveCallingNumber",
        "printFirmwareVersion",
        "analogReadResolution",
        "sendDigitalPortPair",
        "noListenOnLocalhost",
        "readJoystickButton",
        "setFirmwareVersion",
        "readJoystickSwitch",
        "scrollDisplayRight",
        "getVoiceCallStatus",
        "scrollDisplayLeft",
        "writeMicroseconds",
        "delayMicroseconds",
        "beginTransmission",
        "getSignalStrength",
        "runAsynchronously",
        "getAsynchronously",
        "listenOnLocalhost",
        "getCurrentCarrier",
        "readAccelerometer",
        "messageAvailable",
        "sendDigitalPorts",
        "lineFollowConfig",
        "countryNameWrite",
        "runShellCommand",
        "readStringUntil",
        "rewindDirectory",
        "readTemperature",
        "setClockDivider",
        "readLightSensor",
        "endTransmission",
        "analogReference",
        "detachInterrupt",
        "countryNameRead",
        "attachInterrupt",
        "encryptionType",
        "readBytesUntil",
        "robotNameWrite",
        "readMicrophone",
        "robotNameRead",
        "cityNameWrite",
        "userNameWrite",
        "readJoystickY",
        "readJoystickX",
        "mouseReleased",
        "openNextFile",
        "scanNetworks",
        "noInterrupts",
        "digitalWrite",
        "beginSpeaker",
        "mousePressed",
        "isActionDone",
        "mouseDragged",
        "displayLogos",
        "noAutoscroll",
        "addParameter",
        "remoteNumber",
        "getModifiers",
        "keyboardRead",
        "userNameRead",
        "waitContinue",
        "processInput",
        "parseCommand",
        "printVersion",
        "readNetworks",
        "writeMessage",
        "blinkVersion",
        "cityNameRead",
        "readMessage",
        "setDataMode",
        "parsePacket",
        "isListening",
        "setBitOrder",
        "beginPacket",
        "isDirectory",
        "motorsWrite",
        "drawCompass",
        "digitalRead",
        "clearScreen",
        "serialEvent",
        "rightToLeft",
        "setTextSize",
        "leftToRight",
        "requestFrom",
        "keyReleased",
        "compassRead",
        "analogWrite",
        "interrupts",
        "WiFiServer",
        "disconnect",
        "playMelody",
        "parseFloat",
        "autoscroll",
        "getPINUsed",
        "setPINUsed",
        "setTimeout",
        "sendAnalog",
        "readSlider",
        "analogRead",
        "beginWrite",
        "createChar",
        "motorsStop",
        "keyPressed",
        "tempoWrite",
        "readButton",
        "subnetMask",
        "debugPrint",
        "macAddress",
        "writeGreen",
        "randomSeed",
        "attachGPRS",
        "readString",
        "sendString",
        "remotePort",
        "releaseAll",
        "mouseMoved",
        "background",
        "getXChange",
        "getYChange",
        "answerCall",
        "getResult",
        "voiceCall",
        "endPacket",
        "constrain",
        "getSocket",
        "writeJSON",
        "getButton",
        "available",
        "connected",
        "findUntil",
        "readBytes",
        "exitValue",
        "readGreen",
        "writeBlue",
        "startLoop",
        "IPAddress",
        "isPressed",
        "sendSysex",
        "pauseMode",
        "gatewayIP",
        "setCursor",
        "getOemKey",
        "tuneWrite",
        "noDisplay",
        "loadImage",
        "switchPIN",
        "onRequest",
        "onReceive",
        "changePIN",
        "playFile",
        "noBuffer",
        "parseInt",
        "overflow",
        "checkPIN",
        "knobRead",
        "beginTFT",
        "bitClear",
        "updateIR",
        "bitWrite",
        "position",
        "writeRGB",
        "highByte",
        "writeRed",
        "setSpeed",
        "readBlue",
        "noStroke",
        "remoteIP",
        "transfer",
        "shutdown",
        "hangCall",
        "beginSMS",
        "endWrite",
        "attached",
        "maintain",
        "noCursor",
        "checkReg",
        "checkPUK",
        "shiftOut",
        "isValid",
        "shiftIn",
        "pulseIn",
        "connect",
        "println",
        "localIP",
        "pinMode",
        "getIMEI",
        "display",
        "noBlink",
        "process",
        "getBand",
        "running",
        "beginSD",
        "drawBMP",
        "lowByte",
        "setBand",
        "release",
        "bitRead",
        "prepare",
        "pointTo",
        "readRed",
        "setMode",
        "noFill",
        "remove",
        "listen",
        "stroke",
        "detach",
        "attach",
        "noTone",
        "exists",
        "buffer",
        "height",
        "bitSet",
        "circle",
        "config",
        "cursor",
        "random",
        "IRread",
        "setDNS",
        "endSMS",
        "getKey",
        "micros",
        "millis",
        "begin",
        "print",
        "write",
        "ready",
        "flush",
        "width",
        "isPIN",
        "blink",
        "clear",
        "press",
        "mkdir",
        "rmdir",
        "close",
        "point",
        "yield",
        "image",
        "BSSID",
        "click",
        "delay",
        "read",
        "text",
        "move",
        "peek",
        "beep",
        "rect",
        "line",
        "open",
        "seek",
        "fill",
        "size",
        "turn",
        "stop",
        "home",
        "find",
        "step",
        "tone",
        "sqrt",
        "RSSI",
        "SSID",
        "end",
        "bit",
        "tan",
        "cos",
        "sin",
        "pow",
        "map",
        "abs",
        "max",
        "min",
        "get",
        "run",
        "put",
      ],
      literal: [
        "DIGITAL_MESSAGE",
        "FIRMATA_STRING",
        "ANALOG_MESSAGE",
        "REPORT_DIGITAL",
        "REPORT_ANALOG",
        "INPUT_PULLUP",
        "SET_PIN_MODE",
        "INTERNAL2V56",
        "SYSTEM_RESET",
        "LED_BUILTIN",
        "INTERNAL1V1",
        "SYSEX_START",
        "INTERNAL",
        "EXTERNAL",
        "DEFAULT",
        "OUTPUT",
        "INPUT",
        "HIGH",
        "LOW",
      ],
    },
    n = cv(e),
    r = n.keywords;
  return (
    (r.type = [...r.type, ...t.type]),
    (r.literal = [...r.literal, ...t.literal]),
    (r.built_in = [...r.built_in, ...t.built_in]),
    (r._hints = t._hints),
    (n.name = "Arduino"),
    (n.aliases = ["ino"]),
    (n.supersetOf = "cpp"),
    n
  );
}
var yd = () => {};
function _d(e) {
  let t = e.regex,
    n = {},
    r = {
      begin: /\$\{/,
      end: /\}/,
      contains: ["self", { begin: /:-/, contains: [n] }],
    };
  Object.assign(n, {
    className: "variable",
    variants: [
      { begin: t.concat(/\$[\w\d#@][\w\d_]*/, "(?![\\w\\d])(?![$])") },
      r,
    ],
  });
  let i = {
      className: "subst",
      begin: /\$\(/,
      end: /\)/,
      contains: [e.BACKSLASH_ESCAPE],
    },
    o = e.inherit(e.COMMENT(), {
      match: [/(^|\s)/, /#.*$/],
      scope: { 2: "comment" },
    }),
    a = {
      begin: /<<-?\s*(?=\w+)/,
      starts: {
        contains: [
          e.END_SAME_AS_BEGIN({
            begin: /(\w+)/,
            end: /(\w+)/,
            className: "string",
          }),
        ],
      },
    },
    s = {
      className: "string",
      begin: /"/,
      end: /"/,
      contains: [e.BACKSLASH_ESCAPE, n, i],
    };
  i.contains.push(s);
  let l = { match: /\\"/ },
    c = { className: "string", begin: /'/, end: /'/ },
    u = { match: /\\'/ },
    d = {
      begin: /\$?\(\(/,
      end: /\)\)/,
      contains: [
        { begin: /\d+#[0-9a-f]+/, className: "number" },
        e.NUMBER_MODE,
        n,
      ],
    },
    f = ["fish", "bash", "zsh", "sh", "csh", "ksh", "tcsh", "dash", "scsh"],
    p = e.SHEBANG({ binary: `(${f.join("|")})`, relevance: 10 }),
    h = {
      className: "function",
      begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
      returnBegin: !0,
      contains: [e.inherit(e.TITLE_MODE, { begin: /\w[\w\d_]*/ })],
      relevance: 0,
    },
    g = [
      "if",
      "then",
      "else",
      "elif",
      "fi",
      "time",
      "for",
      "while",
      "until",
      "in",
      "do",
      "done",
      "case",
      "esac",
      "coproc",
      "function",
      "select",
    ],
    b = ["true", "false"],
    y = { match: /(\/[a-z._-]+)+/ },
    w = [
      "break",
      "cd",
      "continue",
      "eval",
      "exec",
      "exit",
      "export",
      "getopts",
      "hash",
      "pwd",
      "readonly",
      "return",
      "shift",
      "test",
      "times",
      "trap",
      "umask",
      "unset",
    ],
    N = [
      "alias",
      "bind",
      "builtin",
      "caller",
      "command",
      "declare",
      "echo",
      "enable",
      "help",
      "let",
      "local",
      "logout",
      "mapfile",
      "printf",
      "read",
      "readarray",
      "source",
      "sudo",
      "type",
      "typeset",
      "ulimit",
      "unalias",
    ],
    S = [
      "autoload",
      "bg",
      "bindkey",
      "bye",
      "cap",
      "chdir",
      "clone",
      "comparguments",
      "compcall",
      "compctl",
      "compdescribe",
      "compfiles",
      "compgroups",
      "compquote",
      "comptags",
      "comptry",
      "compvalues",
      "dirs",
      "disable",
      "disown",
      "echotc",
      "echoti",
      "emulate",
      "fc",
      "fg",
      "float",
      "functions",
      "getcap",
      "getln",
      "history",
      "integer",
      "jobs",
      "kill",
      "limit",
      "log",
      "noglob",
      "popd",
      "print",
      "pushd",
      "pushln",
      "rehash",
      "sched",
      "setcap",
      "setopt",
      "stat",
      "suspend",
      "ttyctl",
      "unfunction",
      "unhash",
      "unlimit",
      "unsetopt",
      "vared",
      "wait",
      "whence",
      "where",
      "which",
      "zcompile",
      "zformat",
      "zftp",
      "zle",
      "zmodload",
      "zparseopts",
      "zprof",
      "zpty",
      "zregexparse",
      "zsocket",
      "zstyle",
      "ztcp",
    ],
    O = [
      "chcon",
      "chgrp",
      "chown",
      "chmod",
      "cp",
      "dd",
      "df",
      "dir",
      "dircolors",
      "ln",
      "ls",
      "mkdir",
      "mkfifo",
      "mknod",
      "mktemp",
      "mv",
      "realpath",
      "rm",
      "rmdir",
      "shred",
      "sync",
      "touch",
      "truncate",
      "vdir",
      "b2sum",
      "base32",
      "base64",
      "cat",
      "cksum",
      "comm",
      "csplit",
      "cut",
      "expand",
      "fmt",
      "fold",
      "head",
      "join",
      "md5sum",
      "nl",
      "numfmt",
      "od",
      "paste",
      "ptx",
      "pr",
      "sha1sum",
      "sha224sum",
      "sha256sum",
      "sha384sum",
      "sha512sum",
      "shuf",
      "sort",
      "split",
      "sum",
      "tac",
      "tail",
      "tr",
      "tsort",
      "unexpand",
      "uniq",
      "wc",
      "arch",
      "basename",
      "chroot",
      "date",
      "dirname",
      "du",
      "echo",
      "env",
      "expr",
      "factor",
      "groups",
      "hostid",
      "id",
      "link",
      "logname",
      "nice",
      "nohup",
      "nproc",
      "pathchk",
      "pinky",
      "printenv",
      "printf",
      "pwd",
      "readlink",
      "runcon",
      "seq",
      "sleep",
      "stat",
      "stdbuf",
      "stty",
      "tee",
      "test",
      "timeout",
      "tty",
      "uname",
      "unlink",
      "uptime",
      "users",
      "who",
      "whoami",
      "yes",
    ];
  return {
    name: "Bash",
    aliases: ["sh", "zsh"],
    keywords: {
      $pattern: /\b[a-z][a-z0-9._-]+\b/,
      keyword: g,
      literal: b,
      built_in: [...w, ...N, "set", "shopt", ...S, ...O],
    },
    contains: [p, e.SHEBANG(), h, d, o, a, y, s, l, c, u, n],
  };
}
var Ed = () => {};
function vd(e) {
  let t = e.regex,
    n = e.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] }),
    r = "decltype\\(auto\\)",
    i = "[a-zA-Z_]\\w*::",
    o = "<[^<>]+>",
    a =
      "(decltype\\(auto\\)|" +
      t.optional("[a-zA-Z_]\\w*::") +
      "[a-zA-Z_]\\w*" +
      t.optional("<[^<>]+>") +
      ")",
    s = {
      className: "type",
      variants: [
        { begin: "\\b[a-z\\d_]*_t\\b" },
        { match: /\batomic_[a-z]{3,6}\b/ },
      ],
    },
    l = "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)",
    c = {
      className: "string",
      variants: [
        {
          begin: '(u8?|U|L)?"',
          end: '"',
          illegal: "\\n",
          contains: [e.BACKSLASH_ESCAPE],
        },
        {
          begin:
            "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
          end: "'",
          illegal: ".",
        },
        e.END_SAME_AS_BEGIN({
          begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
          end: /\)([^()\\ ]{0,16})"/,
        }),
      ],
    },
    u = {
      className: "number",
      variants: [
        { match: /\b(0b[01']+)/ },
        {
          match:
            /(-?)\b([\d']+(\.[\d']*)?|\.[\d']+)((ll|LL|l|L)(u|U)?|(u|U)(ll|LL|l|L)?|f|F|b|B)/,
        },
        {
          match:
            /(-?)\b(0[xX][a-fA-F0-9]+(?:'[a-fA-F0-9]+)*(?:\.[a-fA-F0-9]*(?:'[a-fA-F0-9]*)*)?(?:[pP][-+]?[0-9]+)?(l|L)?(u|U)?)/,
        },
        { match: /(-?)\b\d+(?:'\d+)*(?:\.\d*(?:'\d*)*)?(?:[eE][-+]?\d+)?/ },
      ],
      relevance: 0,
    },
    d = {
      className: "meta",
      begin: /#\s*[a-z]+\b/,
      end: /$/,
      keywords: {
        keyword:
          "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef elifdef elifndef include",
      },
      contains: [
        { begin: /\\\n/, relevance: 0 },
        e.inherit(c, { className: "string" }),
        { className: "string", begin: /<.*?>/ },
        n,
        e.C_BLOCK_COMMENT_MODE,
      ],
    },
    f = {
      className: "title",
      begin: t.optional("[a-zA-Z_]\\w*::") + e.IDENT_RE,
      relevance: 0,
    },
    p = t.optional("[a-zA-Z_]\\w*::") + e.IDENT_RE + "\\s*\\(",
    b = {
      keyword: [
        "asm",
        "auto",
        "break",
        "case",
        "continue",
        "default",
        "do",
        "else",
        "enum",
        "extern",
        "for",
        "fortran",
        "goto",
        "if",
        "inline",
        "register",
        "restrict",
        "return",
        "sizeof",
        "typeof",
        "typeof_unqual",
        "struct",
        "switch",
        "typedef",
        "union",
        "volatile",
        "while",
        "_Alignas",
        "_Alignof",
        "_Atomic",
        "_Generic",
        "_Noreturn",
        "_Static_assert",
        "_Thread_local",
        "alignas",
        "alignof",
        "noreturn",
        "static_assert",
        "thread_local",
        "_Pragma",
      ],
      type: [
        "float",
        "double",
        "signed",
        "unsigned",
        "int",
        "short",
        "long",
        "char",
        "void",
        "_Bool",
        "_BitInt",
        "_Complex",
        "_Imaginary",
        "_Decimal32",
        "_Decimal64",
        "_Decimal96",
        "_Decimal128",
        "_Decimal64x",
        "_Decimal128x",
        "_Float16",
        "_Float32",
        "_Float64",
        "_Float128",
        "_Float32x",
        "_Float64x",
        "_Float128x",
        "const",
        "static",
        "constexpr",
        "complex",
        "bool",
        "imaginary",
      ],
      literal: "true false NULL",
      built_in:
        "std string wstring cin cout cerr clog stdin stdout stderr stringstream istringstream ostringstream auto_ptr deque list queue stack vector map set pair bitset multiset multimap unordered_set unordered_map unordered_multiset unordered_multimap priority_queue make_pair array shared_ptr abort terminate abs acos asin atan2 atan calloc ceil cosh cos exit exp fabs floor fmod fprintf fputs free frexp fscanf future isalnum isalpha iscntrl isdigit isgraph islower isprint ispunct isspace isupper isxdigit tolower toupper labs ldexp log10 log malloc realloc memchr memcmp memcpy memset modf pow printf putchar puts scanf sinh sin snprintf sprintf sqrt sscanf strcat strchr strcmp strcpy strcspn strlen strncat strncmp strncpy strpbrk strrchr strspn strstr tanh tan vfprintf vprintf vsprintf endl initializer_list unique_ptr",
    },
    y = [d, s, n, e.C_BLOCK_COMMENT_MODE, u, c],
    w = {
      variants: [
        { begin: /=/, end: /;/ },
        { begin: /\(/, end: /\)/ },
        { beginKeywords: "new throw return else", end: /;/ },
      ],
      keywords: b,
      contains: y.concat([
        {
          begin: /\(/,
          end: /\)/,
          keywords: b,
          contains: y.concat(["self"]),
          relevance: 0,
        },
      ]),
      relevance: 0,
    },
    N = {
      begin: "(" + a + "[\\*&\\s]+)+" + p,
      returnBegin: !0,
      end: /[{;=]/,
      excludeEnd: !0,
      keywords: b,
      illegal: /[^\w\s\*&:<>.]/,
      contains: [
        { begin: "decltype\\(auto\\)", keywords: b, relevance: 0 },
        {
          begin: p,
          returnBegin: !0,
          contains: [e.inherit(f, { className: "title.function" })],
          relevance: 0,
        },
        { relevance: 0, match: /,/ },
        {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: b,
          relevance: 0,
          contains: [
            n,
            e.C_BLOCK_COMMENT_MODE,
            c,
            u,
            s,
            {
              begin: /\(/,
              end: /\)/,
              keywords: b,
              relevance: 0,
              contains: ["self", n, e.C_BLOCK_COMMENT_MODE, c, u, s],
            },
          ],
        },
        s,
        n,
        e.C_BLOCK_COMMENT_MODE,
        d,
      ],
    };
  return {
    name: "C",
    aliases: ["h"],
    keywords: b,
    disableAutodetect: !0,
    illegal: "</",
    contains: [].concat(w, N, y, [
      d,
      { begin: e.IDENT_RE + "::", keywords: b },
      {
        className: "class",
        beginKeywords: "enum class struct union",
        end: /[{;:<>=]/,
        contains: [{ beginKeywords: "final class struct" }, e.TITLE_MODE],
      },
    ]),
    exports: { preprocessor: d, strings: c, keywords: b },
  };
}
var xd = () => {};
function wd(e) {
  let t = e.regex,
    n = e.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] }),
    r = "decltype\\(auto\\)",
    i = "[a-zA-Z_]\\w*::",
    o = "<[^<>]+>",
    a =
      "(?!struct)(decltype\\(auto\\)|" +
      t.optional("[a-zA-Z_]\\w*::") +
      "[a-zA-Z_]\\w*" +
      t.optional("<[^<>]+>") +
      ")",
    s = { className: "type", begin: "\\b[a-z\\d_]*_t\\b" },
    l = "\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)",
    c = {
      className: "string",
      variants: [
        {
          begin: '(u8?|U|L)?"',
          end: '"',
          illegal: "\\n",
          contains: [e.BACKSLASH_ESCAPE],
        },
        {
          begin:
            "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
          end: "'",
          illegal: ".",
        },
        e.END_SAME_AS_BEGIN({
          begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
          end: /\)([^()\\ ]{0,16})"/,
        }),
      ],
    },
    u = {
      className: "number",
      variants: [
        {
          begin:
            "[+-]?(?:(?:[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)",
        },
        {
          begin:
            "[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)",
        },
      ],
      relevance: 0,
    },
    d = {
      className: "meta",
      begin: /#\s*[a-z]+\b/,
      end: /$/,
      keywords: {
        keyword:
          "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include",
      },
      contains: [
        { begin: /\\\n/, relevance: 0 },
        e.inherit(c, { className: "string" }),
        { className: "string", begin: /<.*?>/ },
        n,
        e.C_BLOCK_COMMENT_MODE,
      ],
    },
    f = {
      className: "title",
      begin: t.optional("[a-zA-Z_]\\w*::") + e.IDENT_RE,
      relevance: 0,
    },
    p = t.optional("[a-zA-Z_]\\w*::") + e.IDENT_RE + "\\s*\\(",
    h = [
      "alignas",
      "alignof",
      "and",
      "and_eq",
      "asm",
      "atomic_cancel",
      "atomic_commit",
      "atomic_noexcept",
      "auto",
      "bitand",
      "bitor",
      "break",
      "case",
      "catch",
      "class",
      "co_await",
      "co_return",
      "co_yield",
      "compl",
      "concept",
      "const_cast|10",
      "consteval",
      "constexpr",
      "constinit",
      "continue",
      "decltype",
      "default",
      "delete",
      "do",
      "dynamic_cast|10",
      "else",
      "enum",
      "explicit",
      "export",
      "extern",
      "false",
      "final",
      "for",
      "friend",
      "goto",
      "if",
      "import",
      "inline",
      "module",
      "mutable",
      "namespace",
      "new",
      "noexcept",
      "not",
      "not_eq",
      "nullptr",
      "operator",
      "or",
      "or_eq",
      "override",
      "private",
      "protected",
      "public",
      "reflexpr",
      "register",
      "reinterpret_cast|10",
      "requires",
      "return",
      "sizeof",
      "static_assert",
      "static_cast|10",
      "struct",
      "switch",
      "synchronized",
      "template",
      "this",
      "thread_local",
      "throw",
      "transaction_safe",
      "transaction_safe_dynamic",
      "true",
      "try",
      "typedef",
      "typeid",
      "typename",
      "union",
      "using",
      "virtual",
      "volatile",
      "while",
      "xor",
      "xor_eq",
    ],
    g = [
      "bool",
      "char",
      "char16_t",
      "char32_t",
      "char8_t",
      "double",
      "float",
      "int",
      "long",
      "short",
      "void",
      "wchar_t",
      "unsigned",
      "signed",
      "const",
      "static",
    ],
    b = [
      "any",
      "auto_ptr",
      "barrier",
      "binary_semaphore",
      "bitset",
      "complex",
      "condition_variable",
      "condition_variable_any",
      "counting_semaphore",
      "deque",
      "false_type",
      "flat_map",
      "flat_set",
      "future",
      "imaginary",
      "initializer_list",
      "istringstream",
      "jthread",
      "latch",
      "lock_guard",
      "multimap",
      "multiset",
      "mutex",
      "optional",
      "ostringstream",
      "packaged_task",
      "pair",
      "promise",
      "priority_queue",
      "queue",
      "recursive_mutex",
      "recursive_timed_mutex",
      "scoped_lock",
      "set",
      "shared_future",
      "shared_lock",
      "shared_mutex",
      "shared_timed_mutex",
      "shared_ptr",
      "stack",
      "string_view",
      "stringstream",
      "timed_mutex",
      "thread",
      "true_type",
      "tuple",
      "unique_lock",
      "unique_ptr",
      "unordered_map",
      "unordered_multimap",
      "unordered_multiset",
      "unordered_set",
      "variant",
      "vector",
      "weak_ptr",
      "wstring",
      "wstring_view",
    ],
    y = [
      "abort",
      "abs",
      "acos",
      "apply",
      "as_const",
      "asin",
      "atan",
      "atan2",
      "calloc",
      "ceil",
      "cerr",
      "cin",
      "clog",
      "cos",
      "cosh",
      "cout",
      "declval",
      "endl",
      "exchange",
      "exit",
      "exp",
      "fabs",
      "floor",
      "fmod",
      "forward",
      "fprintf",
      "fputs",
      "free",
      "frexp",
      "fscanf",
      "future",
      "invoke",
      "isalnum",
      "isalpha",
      "iscntrl",
      "isdigit",
      "isgraph",
      "islower",
      "isprint",
      "ispunct",
      "isspace",
      "isupper",
      "isxdigit",
      "labs",
      "launder",
      "ldexp",
      "log",
      "log10",
      "make_pair",
      "make_shared",
      "make_shared_for_overwrite",
      "make_tuple",
      "make_unique",
      "malloc",
      "memchr",
      "memcmp",
      "memcpy",
      "memset",
      "modf",
      "move",
      "pow",
      "printf",
      "putchar",
      "puts",
      "realloc",
      "scanf",
      "sin",
      "sinh",
      "snprintf",
      "sprintf",
      "sqrt",
      "sscanf",
      "std",
      "stderr",
      "stdin",
      "stdout",
      "strcat",
      "strchr",
      "strcmp",
      "strcpy",
      "strcspn",
      "strlen",
      "strncat",
      "strncmp",
      "strncpy",
      "strpbrk",
      "strrchr",
      "strspn",
      "strstr",
      "swap",
      "tan",
      "tanh",
      "terminate",
      "to_underlying",
      "tolower",
      "toupper",
      "vfprintf",
      "visit",
      "vprintf",
      "vsprintf",
    ],
    S = {
      type: g,
      keyword: h,
      literal: ["NULL", "false", "nullopt", "nullptr", "true"],
      built_in: ["_Pragma"],
      _type_hints: b,
    },
    O = {
      className: "function.dispatch",
      relevance: 0,
      keywords: { _hint: y },
      begin: t.concat(
        /\b/,
        `(?!${h.join("|")})`,
        e.IDENT_RE,
        t.lookahead(/(<[^<>]+>|)\s*\(/),
      ),
    },
    I = [O, d, s, n, e.C_BLOCK_COMMENT_MODE, u, c],
    z = {
      variants: [
        { begin: /=/, end: /;/ },
        { begin: /\(/, end: /\)/ },
        { beginKeywords: "new throw return else", end: /;/ },
      ],
      keywords: S,
      contains: I.concat([
        {
          begin: /\(/,
          end: /\)/,
          keywords: S,
          contains: I.concat(["self"]),
          relevance: 0,
        },
      ]),
      relevance: 0,
    },
    H = {
      className: "function",
      begin: "(" + a + "[\\*&\\s]+)+" + p,
      returnBegin: !0,
      end: /[{;=]/,
      excludeEnd: !0,
      keywords: S,
      illegal: /[^\w\s\*&:<>.]/,
      contains: [
        { begin: "decltype\\(auto\\)", keywords: S, relevance: 0 },
        { begin: p, returnBegin: !0, contains: [f], relevance: 0 },
        { begin: /::/, relevance: 0 },
        { begin: /:/, endsWithParent: !0, contains: [c, u] },
        { relevance: 0, match: /,/ },
        {
          className: "params",
          begin: /\(/,
          end: /\)/,
          keywords: S,
          relevance: 0,
          contains: [
            n,
            e.C_BLOCK_COMMENT_MODE,
            c,
            u,
            s,
            {
              begin: /\(/,
              end: /\)/,
              keywords: S,
              relevance: 0,
              contains: ["self", n, e.C_BLOCK_COMMENT_MODE, c, u, s],
            },
          ],
        },
        s,
        n,
        e.C_BLOCK_COMMENT_MODE,
        d,
      ],
    };
  return {
    name: "C++",
    aliases: ["cc", "c++", "h++", "hpp", "hh", "hxx", "cxx"],
    keywords: S,
    illegal: "</",
    classNameAliases: { "function.dispatch": "built_in" },
    contains: [].concat(z, H, O, I, [
      d,
      {
        begin:
          "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",
        end: ">",
        keywords: S,
        contains: ["self", s],
      },
      { begin: e.IDENT_RE + "::", keywords: S },
      {
        match: [
          /\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,
          /\s+/,
          /\w+/,
        ],
        className: { 1: "keyword", 3: "title.class" },
      },
    ]),
  };
}
var Nd = () => {};
function kd(e) {
  let t = [
      "bool",
      "byte",
      "char",
      "decimal",
      "delegate",
      "double",
      "dynamic",
      "enum",
      "float",
      "int",
      "long",
      "nint",
      "nuint",
      "object",
      "sbyte",
      "short",
      "string",
      "ulong",
      "uint",
      "ushort",
    ],
    n = [
      "public",
      "private",
      "protected",
      "static",
      "internal",
      "protected",
      "abstract",
      "async",
      "extern",
      "override",
      "unsafe",
      "virtual",
      "new",
      "sealed",
      "partial",
    ],
    r = ["default", "false", "null", "true"],
    i = [
      "abstract",
      "as",
      "base",
      "break",
      "case",
      "catch",
      "class",
      "const",
      "continue",
      "do",
      "else",
      "event",
      "explicit",
      "extern",
      "finally",
      "fixed",
      "for",
      "foreach",
      "goto",
      "if",
      "implicit",
      "in",
      "interface",
      "internal",
      "is",
      "lock",
      "namespace",
      "new",
      "operator",
      "out",
      "override",
      "params",
      "private",
      "protected",
      "public",
      "readonly",
      "record",
      "ref",
      "return",
      "scoped",
      "sealed",
      "sizeof",
      "stackalloc",
      "static",
      "struct",
      "switch",
      "this",
      "throw",
      "try",
      "typeof",
      "unchecked",
      "unsafe",
      "using",
      "virtual",
      "void",
      "volatile",
      "while",
    ],
    o = [
      "add",
      "alias",
      "and",
      "ascending",
      "args",
      "async",
      "await",
      "by",
      "descending",
      "dynamic",
      "equals",
      "file",
      "from",
      "get",
      "global",
      "group",
      "init",
      "into",
      "join",
      "let",
      "nameof",
      "not",
      "notnull",
      "on",
      "or",
      "orderby",
      "partial",
      "record",
      "remove",
      "required",
      "scoped",
      "select",
      "set",
      "unmanaged",
      "value|0",
      "var",
      "when",
      "where",
      "with",
      "yield",
    ],
    a = { keyword: i.concat(o), built_in: t, literal: r },
    s = e.inherit(e.TITLE_MODE, { begin: "[a-zA-Z](\\.?\\w)*" }),
    l = {
      className: "number",
      variants: [
        { begin: "\\b(0b[01']+)" },
        {
          begin:
            "(-?)\\b([\\d']+(\\.[\\d']*)?|\\.[\\d']+)(u|U|l|L|ul|UL|f|F|b|B)",
        },
        {
          begin:
            "(-?)(\\b0[xX][a-fA-F0-9'_]+|(\\b[\\d'_]+(\\.[\\d'_]*)?|\\.[\\d'_]+)([eE][-+]?[\\d'_]+)?)",
        },
      ],
      relevance: 0,
    },
    c = {
      className: "string",
      begin: /"""("*)(?!")(.|\n)*?"""\1/,
      relevance: 1,
    },
    u = {
      className: "string",
      begin: '@"',
      end: '"',
      contains: [{ begin: '""' }],
    },
    d = e.inherit(u, { illegal: /\n/ }),
    f = { className: "subst", begin: /\{/, end: /\}/, keywords: a },
    p = e.inherit(f, { illegal: /\n/ }),
    h = {
      className: "string",
      begin: /\$"/,
      end: '"',
      illegal: /\n/,
      contains: [{ begin: /\{\{/ }, { begin: /\}\}/ }, e.BACKSLASH_ESCAPE, p],
    },
    g = {
      className: "string",
      begin: /\$@"/,
      end: '"',
      contains: [{ begin: /\{\{/ }, { begin: /\}\}/ }, { begin: '""' }, f],
    },
    b = e.inherit(g, {
      illegal: /\n/,
      contains: [{ begin: /\{\{/ }, { begin: /\}\}/ }, { begin: '""' }, p],
    });
  ((f.contains = [
    g,
    h,
    u,
    e.APOS_STRING_MODE,
    e.QUOTE_STRING_MODE,
    l,
    e.C_BLOCK_COMMENT_MODE,
  ]),
    (p.contains = [
      b,
      h,
      d,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      l,
      e.inherit(e.C_BLOCK_COMMENT_MODE, { illegal: /\n/ }),
    ]));
  let y = { variants: [c, g, h, u, e.APOS_STRING_MODE, e.QUOTE_STRING_MODE] },
    w = { begin: "<", end: ">", contains: [{ beginKeywords: "in out" }, s] },
    N =
      e.IDENT_RE +
      "(<" +
      e.IDENT_RE +
      "(\\s*,\\s*" +
      e.IDENT_RE +
      ")*>)?(\\[\\])?",
    S = { begin: "@" + e.IDENT_RE, relevance: 0 };
  return {
    name: "C#",
    aliases: ["cs", "c#"],
    keywords: a,
    illegal: /::/,
    contains: [
      e.COMMENT("///", "$", {
        returnBegin: !0,
        contains: [
          {
            className: "doctag",
            variants: [
              { begin: "///", relevance: 0 },
              { begin: "<!--|-->" },
              { begin: "</?", end: ">" },
            ],
          },
        ],
      }),
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      {
        className: "meta",
        begin: "#",
        end: "$",
        keywords: {
          keyword:
            "if else elif endif define undef warning error line region endregion pragma checksum",
        },
      },
      y,
      l,
      {
        beginKeywords: "class interface",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:,]/,
        contains: [
          { beginKeywords: "where class" },
          s,
          w,
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE,
        ],
      },
      {
        beginKeywords: "namespace",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:]/,
        contains: [s, e.C_LINE_COMMENT_MODE, e.C_BLOCK_COMMENT_MODE],
      },
      {
        beginKeywords: "record",
        relevance: 0,
        end: /[{;=]/,
        illegal: /[^\s:]/,
        contains: [s, w, e.C_LINE_COMMENT_MODE, e.C_BLOCK_COMMENT_MODE],
      },
      {
        className: "meta",
        begin: "^\\s*\\[(?=[\\w])",
        excludeBegin: !0,
        end: "\\]",
        excludeEnd: !0,
        contains: [{ className: "string", begin: /"/, end: /"/ }],
      },
      { beginKeywords: "new return throw await else", relevance: 0 },
      {
        className: "function",
        begin: "(" + N + "\\s+)+" + e.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
        returnBegin: !0,
        end: /\s*[{;=]/,
        excludeEnd: !0,
        keywords: a,
        contains: [
          { beginKeywords: n.join(" "), relevance: 0 },
          {
            begin: e.IDENT_RE + "\\s*(<[^=]+>\\s*)?\\(",
            returnBegin: !0,
            contains: [e.TITLE_MODE, w],
            relevance: 0,
          },
          { match: /\(\)/ },
          {
            className: "params",
            begin: /\(/,
            end: /\)/,
            excludeBegin: !0,
            excludeEnd: !0,
            keywords: a,
            relevance: 0,
            contains: [y, l, e.C_BLOCK_COMMENT_MODE],
          },
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE,
        ],
      },
      S,
    ],
  };
}
var Sd = () => {};
function Md(e) {
  let t = e.regex,
    n = uv(e),
    r = { begin: /-(webkit|moz|ms|o)-(?=[a-z])/ },
    i = "and or not only",
    o = /@-?\w[\w]*(-\w+)*/,
    a = "[a-zA-Z-][a-zA-Z0-9_-]*",
    s = [e.APOS_STRING_MODE, e.QUOTE_STRING_MODE];
  return {
    name: "CSS",
    case_insensitive: !0,
    illegal: /[=|'\$]/,
    keywords: { keyframePosition: "from to" },
    classNameAliases: { keyframePosition: "selector-tag" },
    contains: [
      n.BLOCK_COMMENT,
      r,
      n.CSS_NUMBER_MODE,
      { className: "selector-id", begin: /#[A-Za-z0-9_-]+/, relevance: 0 },
      {
        className: "selector-class",
        begin: "\\.[a-zA-Z-][a-zA-Z0-9_-]*",
        relevance: 0,
      },
      n.ATTRIBUTE_SELECTOR_MODE,
      {
        className: "selector-pseudo",
        variants: [
          { begin: ":(" + mv.join("|") + ")" },
          { begin: ":(:)?(" + gv.join("|") + ")" },
        ],
      },
      n.CSS_VARIABLE,
      { className: "attribute", begin: "\\b(" + bv.join("|") + ")\\b" },
      {
        begin: /:/,
        end: /[;}{]/,
        contains: [
          n.BLOCK_COMMENT,
          n.HEXCOLOR,
          n.IMPORTANT,
          n.CSS_NUMBER_MODE,
          n.UNICODE_RANGE,
          ...s,
          {
            begin: /(url|data-uri)\(/,
            end: /\)/,
            relevance: 0,
            keywords: { built_in: "url data-uri" },
            contains: [
              ...s,
              {
                className: "string",
                begin: /[^)]/,
                endsWithParent: !0,
                excludeEnd: !0,
              },
            ],
          },
          n.FUNCTION_DISPATCH,
        ],
      },
      {
        begin: t.lookahead(/@/),
        end: "[{;]",
        relevance: 0,
        illegal: /:/,
        contains: [
          { className: "keyword", begin: o },
          {
            begin: /\s/,
            endsWithParent: !0,
            excludeEnd: !0,
            relevance: 0,
            keywords: {
              $pattern: /[a-z-]+/,
              keyword: "and or not only",
              attribute: hv.join(" "),
            },
            contains: [
              { begin: /[a-z-]+(?=:)/, className: "attribute" },
              ...s,
              n.CSS_NUMBER_MODE,
            ],
          },
        ],
      },
      { className: "selector-tag", begin: "\\b(" + fv.join("|") + ")\\b" },
    ],
  };
}
var uv = (e) => ({
    IMPORTANT: { scope: "meta", begin: "!important" },
    BLOCK_COMMENT: e.C_BLOCK_COMMENT_MODE,
    HEXCOLOR: {
      scope: "number",
      begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/,
    },
    UNICODE_RANGE: {
      scope: "number",
      begin:
        /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,4}(-[0-9A-Fa-f][0-9A-Fa-f]{0,4})?/,
    },
    FUNCTION_DISPATCH: { className: "built_in", begin: /[\w-]+(?=\()/ },
    ATTRIBUTE_SELECTOR_MODE: {
      scope: "selector-attr",
      begin: /\[/,
      end: /\]/,
      illegal: "$",
      contains: [e.APOS_STRING_MODE, e.QUOTE_STRING_MODE],
    },
    CSS_NUMBER_MODE: {
      scope: "number",
      begin:
        e.NUMBER_RE +
        "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
      relevance: 0,
    },
    CSS_VARIABLE: { className: "attr", begin: /--[A-Za-z_][A-Za-z0-9_-]*/ },
  }),
  dv,
  pv,
  fv,
  hv,
  mv,
  gv,
  bv;
var Td = v(() => {
  ((dv = [
    "a",
    "abbr",
    "address",
    "article",
    "aside",
    "audio",
    "b",
    "blockquote",
    "body",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "dd",
    "del",
    "details",
    "dfn",
    "div",
    "dl",
    "dt",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "mark",
    "menu",
    "nav",
    "object",
    "ol",
    "optgroup",
    "option",
    "p",
    "picture",
    "q",
    "quote",
    "samp",
    "section",
    "select",
    "source",
    "span",
    "strong",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "ul",
    "var",
    "video",
  ]),
    (pv = [
      "defs",
      "g",
      "marker",
      "mask",
      "pattern",
      "svg",
      "switch",
      "symbol",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feFlood",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMorphology",
      "feOffset",
      "feSpecularLighting",
      "feTile",
      "feTurbulence",
      "linearGradient",
      "radialGradient",
      "stop",
      "circle",
      "ellipse",
      "image",
      "line",
      "path",
      "polygon",
      "polyline",
      "rect",
      "text",
      "use",
      "textPath",
      "tspan",
      "foreignObject",
      "clipPath",
    ]),
    (fv = [...dv, ...pv]),
    (hv = [
      "any-hover",
      "any-pointer",
      "aspect-ratio",
      "color",
      "color-gamut",
      "color-index",
      "device-aspect-ratio",
      "device-height",
      "device-width",
      "display-mode",
      "forced-colors",
      "grid",
      "height",
      "hover",
      "inverted-colors",
      "monochrome",
      "orientation",
      "overflow-block",
      "overflow-inline",
      "pointer",
      "prefers-color-scheme",
      "prefers-contrast",
      "prefers-reduced-motion",
      "prefers-reduced-transparency",
      "resolution",
      "scan",
      "scripting",
      "update",
      "width",
      "min-width",
      "max-width",
      "min-height",
      "max-height",
    ]
      .sort()
      .reverse()),
    (mv = [
      "active",
      "any-link",
      "blank",
      "checked",
      "current",
      "default",
      "defined",
      "dir",
      "disabled",
      "drop",
      "empty",
      "enabled",
      "first",
      "first-child",
      "first-of-type",
      "fullscreen",
      "future",
      "focus",
      "focus-visible",
      "focus-within",
      "has",
      "host",
      "host-context",
      "hover",
      "indeterminate",
      "in-range",
      "invalid",
      "is",
      "lang",
      "last-child",
      "last-of-type",
      "left",
      "link",
      "local-link",
      "not",
      "nth-child",
      "nth-col",
      "nth-last-child",
      "nth-last-col",
      "nth-last-of-type",
      "nth-of-type",
      "only-child",
      "only-of-type",
      "optional",
      "out-of-range",
      "past",
      "placeholder-shown",
      "read-only",
      "read-write",
      "required",
      "right",
      "root",
      "scope",
      "target",
      "target-within",
      "user-invalid",
      "valid",
      "visited",
      "where",
    ]
      .sort()
      .reverse()),
    (gv = [
      "after",
      "backdrop",
      "before",
      "cue",
      "cue-region",
      "first-letter",
      "first-line",
      "grammar-error",
      "marker",
      "part",
      "placeholder",
      "selection",
      "slotted",
      "spelling-error",
    ]
      .sort()
      .reverse()),
    (bv = [
      "accent-color",
      "align-content",
      "align-items",
      "align-self",
      "alignment-baseline",
      "all",
      "anchor-name",
      "animation",
      "animation-composition",
      "animation-delay",
      "animation-direction",
      "animation-duration",
      "animation-fill-mode",
      "animation-iteration-count",
      "animation-name",
      "animation-play-state",
      "animation-range",
      "animation-range-end",
      "animation-range-start",
      "animation-timeline",
      "animation-timing-function",
      "appearance",
      "aspect-ratio",
      "backdrop-filter",
      "backface-visibility",
      "background",
      "background-attachment",
      "background-blend-mode",
      "background-clip",
      "background-color",
      "background-image",
      "background-origin",
      "background-position",
      "background-position-x",
      "background-position-y",
      "background-repeat",
      "background-size",
      "baseline-shift",
      "block-size",
      "border",
      "border-block",
      "border-block-color",
      "border-block-end",
      "border-block-end-color",
      "border-block-end-style",
      "border-block-end-width",
      "border-block-start",
      "border-block-start-color",
      "border-block-start-style",
      "border-block-start-width",
      "border-block-style",
      "border-block-width",
      "border-bottom",
      "border-bottom-color",
      "border-bottom-left-radius",
      "border-bottom-right-radius",
      "border-bottom-style",
      "border-bottom-width",
      "border-collapse",
      "border-color",
      "border-end-end-radius",
      "border-end-start-radius",
      "border-image",
      "border-image-outset",
      "border-image-repeat",
      "border-image-slice",
      "border-image-source",
      "border-image-width",
      "border-inline",
      "border-inline-color",
      "border-inline-end",
      "border-inline-end-color",
      "border-inline-end-style",
      "border-inline-end-width",
      "border-inline-start",
      "border-inline-start-color",
      "border-inline-start-style",
      "border-inline-start-width",
      "border-inline-style",
      "border-inline-width",
      "border-left",
      "border-left-color",
      "border-left-style",
      "border-left-width",
      "border-radius",
      "border-right",
      "border-right-color",
      "border-right-style",
      "border-right-width",
      "border-spacing",
      "border-start-end-radius",
      "border-start-start-radius",
      "border-style",
      "border-top",
      "border-top-color",
      "border-top-left-radius",
      "border-top-right-radius",
      "border-top-style",
      "border-top-width",
      "border-width",
      "bottom",
      "box-align",
      "box-decoration-break",
      "box-direction",
      "box-flex",
      "box-flex-group",
      "box-lines",
      "box-ordinal-group",
      "box-orient",
      "box-pack",
      "box-shadow",
      "box-sizing",
      "break-after",
      "break-before",
      "break-inside",
      "caption-side",
      "caret-color",
      "clear",
      "clip",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "color-scheme",
      "column-count",
      "column-fill",
      "column-gap",
      "column-rule",
      "column-rule-color",
      "column-rule-style",
      "column-rule-width",
      "column-span",
      "column-width",
      "columns",
      "contain",
      "contain-intrinsic-block-size",
      "contain-intrinsic-height",
      "contain-intrinsic-inline-size",
      "contain-intrinsic-size",
      "contain-intrinsic-width",
      "container",
      "container-name",
      "container-type",
      "content",
      "content-visibility",
      "counter-increment",
      "counter-reset",
      "counter-set",
      "cue",
      "cue-after",
      "cue-before",
      "cursor",
      "cx",
      "cy",
      "direction",
      "display",
      "dominant-baseline",
      "empty-cells",
      "enable-background",
      "field-sizing",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "flex",
      "flex-basis",
      "flex-direction",
      "flex-flow",
      "flex-grow",
      "flex-shrink",
      "flex-wrap",
      "float",
      "flood-color",
      "flood-opacity",
      "flow",
      "font",
      "font-display",
      "font-family",
      "font-feature-settings",
      "font-kerning",
      "font-language-override",
      "font-optical-sizing",
      "font-palette",
      "font-size",
      "font-size-adjust",
      "font-smooth",
      "font-smoothing",
      "font-stretch",
      "font-style",
      "font-synthesis",
      "font-synthesis-position",
      "font-synthesis-small-caps",
      "font-synthesis-style",
      "font-synthesis-weight",
      "font-variant",
      "font-variant-alternates",
      "font-variant-caps",
      "font-variant-east-asian",
      "font-variant-emoji",
      "font-variant-ligatures",
      "font-variant-numeric",
      "font-variant-position",
      "font-variation-settings",
      "font-weight",
      "forced-color-adjust",
      "gap",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "grid",
      "grid-area",
      "grid-auto-columns",
      "grid-auto-flow",
      "grid-auto-rows",
      "grid-column",
      "grid-column-end",
      "grid-column-start",
      "grid-gap",
      "grid-row",
      "grid-row-end",
      "grid-row-start",
      "grid-template",
      "grid-template-areas",
      "grid-template-columns",
      "grid-template-rows",
      "hanging-punctuation",
      "height",
      "hyphenate-character",
      "hyphenate-limit-chars",
      "hyphens",
      "icon",
      "image-orientation",
      "image-rendering",
      "image-resolution",
      "ime-mode",
      "initial-letter",
      "initial-letter-align",
      "inline-size",
      "inset",
      "inset-area",
      "inset-block",
      "inset-block-end",
      "inset-block-start",
      "inset-inline",
      "inset-inline-end",
      "inset-inline-start",
      "isolation",
      "justify-content",
      "justify-items",
      "justify-self",
      "kerning",
      "left",
      "letter-spacing",
      "lighting-color",
      "line-break",
      "line-height",
      "line-height-step",
      "list-style",
      "list-style-image",
      "list-style-position",
      "list-style-type",
      "margin",
      "margin-block",
      "margin-block-end",
      "margin-block-start",
      "margin-bottom",
      "margin-inline",
      "margin-inline-end",
      "margin-inline-start",
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-trim",
      "marker",
      "marker-end",
      "marker-mid",
      "marker-start",
      "marks",
      "mask",
      "mask-border",
      "mask-border-mode",
      "mask-border-outset",
      "mask-border-repeat",
      "mask-border-slice",
      "mask-border-source",
      "mask-border-width",
      "mask-clip",
      "mask-composite",
      "mask-image",
      "mask-mode",
      "mask-origin",
      "mask-position",
      "mask-repeat",
      "mask-size",
      "mask-type",
      "masonry-auto-flow",
      "math-depth",
      "math-shift",
      "math-style",
      "max-block-size",
      "max-height",
      "max-inline-size",
      "max-width",
      "min-block-size",
      "min-height",
      "min-inline-size",
      "min-width",
      "mix-blend-mode",
      "nav-down",
      "nav-index",
      "nav-left",
      "nav-right",
      "nav-up",
      "none",
      "normal",
      "object-fit",
      "object-position",
      "offset",
      "offset-anchor",
      "offset-distance",
      "offset-path",
      "offset-position",
      "offset-rotate",
      "opacity",
      "order",
      "orphans",
      "outline",
      "outline-color",
      "outline-offset",
      "outline-style",
      "outline-width",
      "overflow",
      "overflow-anchor",
      "overflow-block",
      "overflow-clip-margin",
      "overflow-inline",
      "overflow-wrap",
      "overflow-x",
      "overflow-y",
      "overlay",
      "overscroll-behavior",
      "overscroll-behavior-block",
      "overscroll-behavior-inline",
      "overscroll-behavior-x",
      "overscroll-behavior-y",
      "padding",
      "padding-block",
      "padding-block-end",
      "padding-block-start",
      "padding-bottom",
      "padding-inline",
      "padding-inline-end",
      "padding-inline-start",
      "padding-left",
      "padding-right",
      "padding-top",
      "page",
      "page-break-after",
      "page-break-before",
      "page-break-inside",
      "paint-order",
      "pause",
      "pause-after",
      "pause-before",
      "perspective",
      "perspective-origin",
      "place-content",
      "place-items",
      "place-self",
      "pointer-events",
      "position",
      "position-anchor",
      "position-visibility",
      "print-color-adjust",
      "quotes",
      "r",
      "resize",
      "rest",
      "rest-after",
      "rest-before",
      "right",
      "rotate",
      "row-gap",
      "ruby-align",
      "ruby-position",
      "scale",
      "scroll-behavior",
      "scroll-margin",
      "scroll-margin-block",
      "scroll-margin-block-end",
      "scroll-margin-block-start",
      "scroll-margin-bottom",
      "scroll-margin-inline",
      "scroll-margin-inline-end",
      "scroll-margin-inline-start",
      "scroll-margin-left",
      "scroll-margin-right",
      "scroll-margin-top",
      "scroll-padding",
      "scroll-padding-block",
      "scroll-padding-block-end",
      "scroll-padding-block-start",
      "scroll-padding-bottom",
      "scroll-padding-inline",
      "scroll-padding-inline-end",
      "scroll-padding-inline-start",
      "scroll-padding-left",
      "scroll-padding-right",
      "scroll-padding-top",
      "scroll-snap-align",
      "scroll-snap-stop",
      "scroll-snap-type",
      "scroll-timeline",
      "scroll-timeline-axis",
      "scroll-timeline-name",
      "scrollbar-color",
      "scrollbar-gutter",
      "scrollbar-width",
      "shape-image-threshold",
      "shape-margin",
      "shape-outside",
      "shape-rendering",
      "speak",
      "speak-as",
      "src",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "tab-size",
      "table-layout",
      "text-align",
      "text-align-all",
      "text-align-last",
      "text-anchor",
      "text-combine-upright",
      "text-decoration",
      "text-decoration-color",
      "text-decoration-line",
      "text-decoration-skip",
      "text-decoration-skip-ink",
      "text-decoration-style",
      "text-decoration-thickness",
      "text-emphasis",
      "text-emphasis-color",
      "text-emphasis-position",
      "text-emphasis-style",
      "text-indent",
      "text-justify",
      "text-orientation",
      "text-overflow",
      "text-rendering",
      "text-shadow",
      "text-size-adjust",
      "text-transform",
      "text-underline-offset",
      "text-underline-position",
      "text-wrap",
      "text-wrap-mode",
      "text-wrap-style",
      "timeline-scope",
      "top",
      "touch-action",
      "transform",
      "transform-box",
      "transform-origin",
      "transform-style",
      "transition",
      "transition-behavior",
      "transition-delay",
      "transition-duration",
      "transition-property",
      "transition-timing-function",
      "translate",
      "unicode-bidi",
      "unicode-range",
      "user-modify",
      "user-select",
      "vector-effect",
      "vertical-align",
      "view-timeline",
      "view-timeline-axis",
      "view-timeline-inset",
      "view-timeline-name",
      "view-transition-name",
      "visibility",
      "voice-balance",
      "voice-duration",
      "voice-family",
      "voice-pitch",
      "voice-range",
      "voice-rate",
      "voice-stress",
      "voice-volume",
      "white-space",
      "white-space-collapse",
      "widows",
      "width",
      "will-change",
      "word-break",
      "word-spacing",
      "word-wrap",
      "writing-mode",
      "x",
      "y",
      "z-index",
      "zoom",
    ]
      .sort()
      .reverse()));
});
function Ad(e) {
  let t = e.regex;
  return {
    name: "Diff",
    aliases: ["patch"],
    contains: [
      {
        className: "meta",
        relevance: 10,
        match: t.either(
          /^@@ +-\d+,\d+ +\+\d+,\d+ +@@/,
          /^@@ +-\d+ +\+\d+,\d+ +@@/,
          /^@@ +-\d+,\d+ +\+\d+ +@@/,
          /^@@ +-\d+ +\+\d+ +@@/,
          /^\*\*\* +\d+,\d+ +\*\*\*\*$/,
          /^--- +\d+,\d+ +----$/,
        ),
      },
      {
        className: "comment",
        variants: [
          {
            begin: t.either(
              /Index: /,
              /^index/,
              /={3,}/,
              /^-{3}/,
              /^\*{3} /,
              /^\+{3}/,
              /^diff --git/,
            ),
            end: /$/,
          },
          { match: /^\*{15}$/ },
        ],
      },
      { className: "addition", begin: /^\+/, end: /$/ },
      { className: "deletion", begin: /^-/, end: /$/ },
      { className: "addition", begin: /^!/, end: /$/ },
    ],
  };
}
var Cd = () => {};
function Id(e) {
  let o = {
    keyword: [
      "break",
      "case",
      "chan",
      "const",
      "continue",
      "default",
      "defer",
      "else",
      "fallthrough",
      "for",
      "func",
      "go",
      "goto",
      "if",
      "import",
      "interface",
      "map",
      "package",
      "range",
      "return",
      "select",
      "struct",
      "switch",
      "type",
      "var",
    ],
    type: [
      "bool",
      "byte",
      "complex64",
      "complex128",
      "error",
      "float32",
      "float64",
      "int8",
      "int16",
      "int32",
      "int64",
      "string",
      "uint8",
      "uint16",
      "uint32",
      "uint64",
      "int",
      "uint",
      "uintptr",
      "rune",
    ],
    literal: ["true", "false", "iota", "nil"],
    built_in: [
      "append",
      "cap",
      "close",
      "complex",
      "copy",
      "imag",
      "len",
      "make",
      "new",
      "panic",
      "print",
      "println",
      "real",
      "recover",
      "delete",
    ],
  };
  return {
    name: "Go",
    aliases: ["golang"],
    keywords: o,
    illegal: "</",
    contains: [
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      {
        className: "string",
        variants: [
          e.QUOTE_STRING_MODE,
          e.APOS_STRING_MODE,
          { begin: "`", end: "`" },
        ],
      },
      {
        className: "number",
        variants: [
          {
            match: /-?\b0[xX]\.[a-fA-F0-9](_?[a-fA-F0-9])*[pP][+-]?\d(_?\d)*i?/,
            relevance: 0,
          },
          {
            match:
              /-?\b0[xX](_?[a-fA-F0-9])+((\.([a-fA-F0-9](_?[a-fA-F0-9])*)?)?[pP][+-]?\d(_?\d)*)?i?/,
            relevance: 0,
          },
          { match: /-?\b0[oO](_?[0-7])*i?/, relevance: 0 },
          { match: /-?\.\d(_?\d)*([eE][+-]?\d(_?\d)*)?i?/, relevance: 0 },
          {
            match: /-?\b\d(_?\d)*(\.(\d(_?\d)*)?)?([eE][+-]?\d(_?\d)*)?i?/,
            relevance: 0,
          },
        ],
      },
      { begin: /:=/ },
      {
        className: "function",
        beginKeywords: "func",
        end: "\\s*(\\{|$)",
        excludeEnd: !0,
        contains: [
          e.TITLE_MODE,
          {
            className: "params",
            begin: /\(/,
            end: /\)/,
            endsParent: !0,
            keywords: o,
            illegal: /["']/,
          },
        ],
      },
    ],
  };
}
var Od = () => {};
function Rd(e) {
  let t = e.regex,
    n = /[_A-Za-z][_0-9A-Za-z]*/;
  return {
    name: "GraphQL",
    aliases: ["gql"],
    case_insensitive: !0,
    disableAutodetect: !1,
    keywords: {
      keyword: [
        "query",
        "mutation",
        "subscription",
        "type",
        "input",
        "schema",
        "directive",
        "interface",
        "union",
        "scalar",
        "fragment",
        "enum",
        "on",
      ],
      literal: ["true", "false", "null"],
    },
    contains: [
      e.HASH_COMMENT_MODE,
      e.QUOTE_STRING_MODE,
      e.NUMBER_MODE,
      { scope: "punctuation", match: /[.]{3}/, relevance: 0 },
      {
        scope: "punctuation",
        begin: /[\!\(\)\:\=\[\]\{\|\}]{1}/,
        relevance: 0,
      },
      {
        scope: "variable",
        begin: /\$/,
        end: /\W/,
        excludeEnd: !0,
        relevance: 0,
      },
      { scope: "meta", match: /@\w+/, excludeEnd: !0 },
      {
        scope: "symbol",
        begin: t.concat(n, t.lookahead(/\s*:/)),
        relevance: 0,
      },
    ],
    illegal: [/[;<']/, /BEGIN/],
  };
}
var Dd = () => {};
function Ld(e) {
  let t = e.regex,
    n = {
      className: "number",
      relevance: 0,
      variants: [{ begin: /([+-]+)?[\d]+_[\d_]+/ }, { begin: e.NUMBER_RE }],
    },
    r = e.COMMENT();
  r.variants = [
    { begin: /;/, end: /$/ },
    { begin: /#/, end: /$/ },
  ];
  let i = {
      className: "variable",
      variants: [{ begin: /\$[\w\d"][\w\d_]*/ }, { begin: /\$\{(.*?)\}/ }],
    },
    o = { className: "literal", begin: /\bon|off|true|false|yes|no\b/ },
    a = {
      className: "string",
      contains: [e.BACKSLASH_ESCAPE],
      variants: [
        { begin: "'''", end: "'''", relevance: 10 },
        { begin: '"""', end: '"""', relevance: 10 },
        { begin: '"', end: '"' },
        { begin: "'", end: "'" },
      ],
    },
    s = {
      begin: /\[/,
      end: /\]/,
      contains: [r, o, i, a, n, "self"],
      relevance: 0,
    },
    l = /[A-Za-z0-9_-]+/,
    c = /"(\\"|[^"])*"/,
    u = /'[^']*'/,
    d = t.either(l, c, u),
    f = t.concat(d, "(\\s*\\.\\s*", d, ")*", t.lookahead(/\s*=\s*[^#\s]/));
  return {
    name: "TOML, also INI",
    aliases: ["toml"],
    case_insensitive: !0,
    illegal: /\S/,
    contains: [
      r,
      { className: "section", begin: /\[+/, end: /\]+/ },
      {
        begin: f,
        className: "attr",
        starts: { end: /$/, contains: [r, s, o, i, a, n] },
      },
    ],
  };
}
var Pd = () => {};
function Ud(e, t, n) {
  if (n === -1) return "";
  return e.replace(t, (r) => Ud(e, t, n - 1));
}
function Fd(e) {
  let t = e.regex,
    n = "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",
    r =
      "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*" +
      Ud(
        "(?:<" +
          "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*" +
          "~~~(?:\\s*,\\s*" +
          "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*" +
          "~~~)*>)?",
        /~~~/g,
        2,
      ),
    l = {
      keyword: [
        "synchronized",
        "abstract",
        "private",
        "var",
        "static",
        "if",
        "const ",
        "for",
        "while",
        "strictfp",
        "finally",
        "protected",
        "import",
        "native",
        "final",
        "void",
        "enum",
        "else",
        "break",
        "transient",
        "catch",
        "instanceof",
        "volatile",
        "case",
        "assert",
        "package",
        "default",
        "public",
        "try",
        "switch",
        "continue",
        "throws",
        "protected",
        "public",
        "private",
        "module",
        "requires",
        "exports",
        "do",
        "sealed",
        "yield",
        "permits",
        "goto",
        "when",
      ],
      literal: ["false", "true", "null"],
      type: [
        "char",
        "boolean",
        "long",
        "float",
        "int",
        "byte",
        "short",
        "double",
      ],
      built_in: ["super", "this"],
    },
    c = {
      className: "meta",
      begin: "@" + "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",
      contains: [{ begin: /\(/, end: /\)/, contains: ["self"] }],
    },
    u = {
      className: "params",
      begin: /\(/,
      end: /\)/,
      keywords: l,
      relevance: 0,
      contains: [e.C_BLOCK_COMMENT_MODE],
      endsParent: !0,
    };
  return {
    name: "Java",
    aliases: ["jsp"],
    keywords: l,
    illegal: /<\/|#/,
    contains: [
      e.COMMENT("/\\*\\*", "\\*/", {
        relevance: 0,
        contains: [
          { begin: /\w+@/, relevance: 0 },
          { className: "doctag", begin: "@[A-Za-z]+" },
        ],
      }),
      { begin: /import java\.[a-z]+\./, keywords: "import", relevance: 2 },
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      {
        begin: /"""/,
        end: /"""/,
        className: "string",
        contains: [e.BACKSLASH_ESCAPE],
      },
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      {
        match: [
          /\b(?:class|interface|enum|extends|implements|new)/,
          /\s+/,
          "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",
        ],
        className: { 1: "keyword", 3: "title.class" },
      },
      { match: /non-sealed/, scope: "keyword" },
      {
        begin: [
          t.concat(/(?!else)/, "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*"),
          /\s+/,
          "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",
          /\s+/,
          /=(?!=)/,
        ],
        className: { 1: "type", 3: "variable", 5: "operator" },
      },
      {
        begin: [/record/, /\s+/, "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*"],
        className: { 1: "keyword", 3: "title.class" },
        contains: [u, e.C_LINE_COMMENT_MODE, e.C_BLOCK_COMMENT_MODE],
      },
      { beginKeywords: "new throw return else", relevance: 0 },
      {
        begin: ["(?:" + r + "\\s+)", e.UNDERSCORE_IDENT_RE, /\s*(?=\()/],
        className: { 2: "title.function" },
        keywords: l,
        contains: [
          {
            className: "params",
            begin: /\(/,
            end: /\)/,
            keywords: l,
            relevance: 0,
            contains: [
              c,
              e.APOS_STRING_MODE,
              e.QUOTE_STRING_MODE,
              Bd,
              e.C_BLOCK_COMMENT_MODE,
            ],
          },
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE,
        ],
      },
      Bd,
      c,
    ],
  };
}
var Dt = "[0-9](_*[0-9])*",
  Or,
  Rr = "[0-9a-fA-F](_*[0-9a-fA-F])*",
  Bd;
var zd = v(() => {
  ((Or = `\\.(${Dt})`),
    (Bd = {
      className: "number",
      variants: [
        {
          begin: `(\\b(${Dt})((${Or})|\\.)?|(${Or}))[eE][+-]?(${Dt})[fFdD]?\\b`,
        },
        { begin: `\\b(${Dt})((${Or})[fFdD]?\\b|\\.([fFdD]\\b)?)` },
        { begin: `(${Or})[fFdD]?\\b` },
        { begin: `\\b(${Dt})[fFdD]\\b` },
        {
          begin: `\\b0[xX]((${Rr})\\.?|(${Rr})?\\.(${Rr}))[pP][+-]?(${Dt})[fFdD]?\\b`,
        },
        { begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b" },
        { begin: `\\b0[xX](${Rr})[lL]?\\b` },
        { begin: "\\b0(_*[0-7])*[lL]?\\b" },
        { begin: "\\b0[bB][01](_*[01])*[lL]?\\b" },
      ],
      relevance: 0,
    }));
});
function Kd(e) {
  let t = e.regex,
    n = (x, { after: M }) => {
      let C = "</" + x[0].slice(1);
      return x.input.indexOf(C, M) !== -1;
    },
    r = "[A-Za-z$_][0-9A-Za-z$_]*",
    i = { begin: "<>", end: "</>" },
    o = /<[A-Za-z0-9\\._:-]+\s*\/>/,
    a = {
      begin: /<[A-Za-z0-9\\._:-]+/,
      end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
      isTrulyOpeningTag: (x, M) => {
        let C = x[0].length + x.index,
          P = x.input[C];
        if (P === "<" || P === ",") {
          M.ignoreMatch();
          return;
        }
        if (P === ">") {
          if (!n(x, { after: C })) M.ignoreMatch();
        }
        let F,
          te = x.input.substring(C);
        if ((F = te.match(/^\s*=/))) {
          M.ignoreMatch();
          return;
        }
        if ((F = te.match(/^\s+extends\s+/))) {
          if (F.index === 0) {
            M.ignoreMatch();
            return;
          }
        }
      },
    },
    s = {
      $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
      keyword: yv,
      literal: _v,
      built_in: vv,
      "variable.language": Ev,
    },
    l = "[0-9](_?[0-9])*",
    c = "\\.([0-9](_?[0-9])*)",
    u = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
    d = {
      className: "number",
      variants: [
        {
          begin:
            "(\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)((\\.([0-9](_?[0-9])*))|\\.)?|(\\.([0-9](_?[0-9])*)))[eE][+-]?([0-9](_?[0-9])*)\\b",
        },
        {
          begin:
            "\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)\\b((\\.([0-9](_?[0-9])*))\\b|\\.)?|(\\.([0-9](_?[0-9])*))\\b",
        },
        { begin: "\\b(0|[1-9](_?[0-9])*)n\\b" },
        { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
        { begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
        { begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
        { begin: "\\b0[0-7]+n?\\b" },
      ],
      relevance: 0,
    },
    f = {
      className: "subst",
      begin: "\\$\\{",
      end: "\\}",
      keywords: s,
      contains: [],
    },
    p = {
      begin: ".?html`",
      end: "",
      starts: {
        end: "`",
        returnEnd: !1,
        contains: [e.BACKSLASH_ESCAPE, f],
        subLanguage: "xml",
      },
    },
    h = {
      begin: ".?css`",
      end: "",
      starts: {
        end: "`",
        returnEnd: !1,
        contains: [e.BACKSLASH_ESCAPE, f],
        subLanguage: "css",
      },
    },
    g = {
      begin: ".?gql`",
      end: "",
      starts: {
        end: "`",
        returnEnd: !1,
        contains: [e.BACKSLASH_ESCAPE, f],
        subLanguage: "graphql",
      },
    },
    b = {
      className: "string",
      begin: "`",
      end: "`",
      contains: [e.BACKSLASH_ESCAPE, f],
    },
    w = {
      className: "comment",
      variants: [
        e.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
          relevance: 0,
          contains: [
            {
              begin: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [
                { className: "doctag", begin: "@[A-Za-z]+" },
                {
                  className: "type",
                  begin: "\\{",
                  end: "\\}",
                  excludeEnd: !0,
                  excludeBegin: !0,
                  relevance: 0,
                },
                {
                  className: "variable",
                  begin: "[A-Za-z$_][0-9A-Za-z$_]*(?=\\s*(-)|$)",
                  endsParent: !0,
                  relevance: 0,
                },
                { begin: /(?=[^\n])\s/, relevance: 0 },
              ],
            },
          ],
        }),
        e.C_BLOCK_COMMENT_MODE,
        e.C_LINE_COMMENT_MODE,
      ],
    },
    N = [
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      p,
      h,
      g,
      b,
      { match: /\$\d+/ },
      d,
    ];
  f.contains = N.concat({
    begin: /\{/,
    end: /\}/,
    keywords: s,
    contains: ["self"].concat(N),
  });
  let S = [].concat(w, f.contains),
    O = S.concat([
      {
        begin: /(\s*)\(/,
        end: /\)/,
        keywords: s,
        contains: ["self"].concat(S),
      },
    ]),
    I = {
      className: "params",
      begin: /(\s*)\(/,
      end: /\)/,
      excludeBegin: !0,
      excludeEnd: !0,
      keywords: s,
      contains: O,
    },
    z = {
      variants: [
        {
          match: [
            /class/,
            /\s+/,
            "[A-Za-z$_][0-9A-Za-z$_]*",
            /\s+/,
            /extends/,
            /\s+/,
            t.concat(
              "[A-Za-z$_][0-9A-Za-z$_]*",
              "(",
              t.concat(/\./, "[A-Za-z$_][0-9A-Za-z$_]*"),
              ")*",
            ),
          ],
          scope: {
            1: "keyword",
            3: "title.class",
            5: "keyword",
            7: "title.class.inherited",
          },
        },
        {
          match: [/class/, /\s+/, "[A-Za-z$_][0-9A-Za-z$_]*"],
          scope: { 1: "keyword", 3: "title.class" },
        },
      ],
    },
    H = {
      relevance: 0,
      match: t.either(
        /\bJSON/,
        /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,
        /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,
        /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/,
      ),
      className: "title.class",
      keywords: { _: [...$d, ...Hd] },
    },
    G = {
      label: "use_strict",
      className: "meta",
      relevance: 10,
      begin: /^\s*['"]use (strict|asm)['"]/,
    },
    D = {
      variants: [
        { match: [/function/, /\s+/, "[A-Za-z$_][0-9A-Za-z$_]*", /(?=\s*\()/] },
        { match: [/function/, /\s*(?=\()/] },
      ],
      className: { 1: "keyword", 3: "title.function" },
      label: "func.def",
      contains: [I],
      illegal: /%/,
    },
    X = {
      relevance: 0,
      match: /\b[A-Z][A-Z_0-9]+\b/,
      className: "variable.constant",
    };
  function q(x) {
    return t.concat("(?!", x.join("|"), ")");
  }
  let J = {
      match: t.concat(
        /\b/,
        q([...Gd, "super", "import", "await"].map((x) => `${x}\\s*\\(`)),
        "[A-Za-z$_][0-9A-Za-z$_]*",
        t.lookahead(/\s*\(/),
      ),
      className: "title.function",
      relevance: 0,
    },
    _ = {
      begin: t.concat(
        /\./,
        t.lookahead(t.concat("[A-Za-z$_][0-9A-Za-z$_]*", /(?![0-9A-Za-z$_(])/)),
      ),
      end: "[A-Za-z$_][0-9A-Za-z$_]*",
      excludeBegin: !0,
      keywords: "prototype",
      className: "property",
      relevance: 0,
    },
    T = {
      match: [/get|set/, /\s+/, "[A-Za-z$_][0-9A-Za-z$_]*", /(?=\()/],
      className: { 1: "keyword", 3: "title.function" },
      contains: [{ begin: /\(\)/ }, I],
    },
    m =
      "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" +
      e.UNDERSCORE_IDENT_RE +
      ")\\s*=>",
    E = {
      match: [
        /const|var|let/,
        /\s+/,
        "[A-Za-z$_][0-9A-Za-z$_]*",
        /\s*/,
        /=\s*/,
        /(async\s*)?/,
        t.lookahead(m),
      ],
      keywords: "async",
      className: { 1: "keyword", 3: "title.function" },
      contains: [I],
    };
  return {
    name: "JavaScript",
    aliases: ["js", "jsx", "mjs", "cjs"],
    keywords: s,
    exports: { PARAMS_CONTAINS: O, CLASS_REFERENCE: H },
    illegal: /#(?![$_A-Za-z])/,
    contains: [
      e.SHEBANG({ label: "shebang", binary: "node", relevance: 5 }),
      G,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      p,
      h,
      g,
      b,
      w,
      { match: /\$\d+/ },
      d,
      H,
      {
        scope: "attr",
        match: "[A-Za-z$_][0-9A-Za-z$_]*" + t.lookahead(":"),
        relevance: 0,
      },
      E,
      {
        begin: "(" + e.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
        keywords: "return throw case",
        relevance: 0,
        contains: [
          w,
          e.REGEXP_MODE,
          {
            className: "function",
            begin: m,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [
              {
                className: "params",
                variants: [
                  { begin: e.UNDERSCORE_IDENT_RE, relevance: 0 },
                  { className: null, begin: /\(\s*\)/, skip: !0 },
                  {
                    begin: /(\s*)\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    keywords: s,
                    contains: O,
                  },
                ],
              },
            ],
          },
          { begin: /,/, relevance: 0 },
          { match: /\s+/, relevance: 0 },
          {
            variants: [
              { begin: i.begin, end: i.end },
              { match: o },
              { begin: a.begin, "on:begin": a.isTrulyOpeningTag, end: a.end },
            ],
            subLanguage: "xml",
            contains: [
              { begin: a.begin, end: a.end, skip: !0, contains: ["self"] },
            ],
          },
        ],
      },
      D,
      { beginKeywords: "while if switch catch for" },
      {
        begin:
          "\\b(?!function)" +
          e.UNDERSCORE_IDENT_RE +
          "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
        returnBegin: !0,
        label: "func.def",
        contains: [
          I,
          e.inherit(e.TITLE_MODE, {
            begin: "[A-Za-z$_][0-9A-Za-z$_]*",
            className: "title.function",
          }),
        ],
      },
      { match: /\.\.\./, relevance: 0 },
      _,
      { match: "\\$[A-Za-z$_][0-9A-Za-z$_]*", relevance: 0 },
      {
        match: [/\bconstructor(?=\s*\()/],
        className: { 1: "title.function" },
        contains: [I],
      },
      J,
      X,
      z,
      T,
      { match: /\$[(.]/ },
    ],
  };
}
var yv, _v, $d, Hd, Gd, Ev, vv;
var qd = v(() => {
  ((yv = [
    "as",
    "in",
    "of",
    "if",
    "for",
    "while",
    "finally",
    "var",
    "new",
    "function",
    "do",
    "return",
    "void",
    "else",
    "break",
    "catch",
    "instanceof",
    "with",
    "throw",
    "case",
    "default",
    "try",
    "switch",
    "continue",
    "typeof",
    "delete",
    "let",
    "yield",
    "const",
    "class",
    "debugger",
    "async",
    "await",
    "static",
    "import",
    "from",
    "export",
    "extends",
    "using",
  ]),
    (_v = ["true", "false", "null", "undefined", "NaN", "Infinity"]),
    ($d = [
      "Object",
      "Function",
      "Boolean",
      "Symbol",
      "Math",
      "Date",
      "Number",
      "BigInt",
      "String",
      "RegExp",
      "Array",
      "Float32Array",
      "Float64Array",
      "Int8Array",
      "Uint8Array",
      "Uint8ClampedArray",
      "Int16Array",
      "Int32Array",
      "Uint16Array",
      "Uint32Array",
      "BigInt64Array",
      "BigUint64Array",
      "Set",
      "Map",
      "WeakSet",
      "WeakMap",
      "ArrayBuffer",
      "SharedArrayBuffer",
      "Atomics",
      "DataView",
      "JSON",
      "Promise",
      "Generator",
      "GeneratorFunction",
      "AsyncFunction",
      "Reflect",
      "Proxy",
      "Intl",
      "WebAssembly",
    ]),
    (Hd = [
      "Error",
      "EvalError",
      "InternalError",
      "RangeError",
      "ReferenceError",
      "SyntaxError",
      "TypeError",
      "URIError",
    ]),
    (Gd = [
      "setInterval",
      "setTimeout",
      "clearInterval",
      "clearTimeout",
      "require",
      "exports",
      "eval",
      "isFinite",
      "isNaN",
      "parseFloat",
      "parseInt",
      "decodeURI",
      "decodeURIComponent",
      "encodeURI",
      "encodeURIComponent",
      "escape",
      "unescape",
    ]),
    (Ev = [
      "arguments",
      "this",
      "super",
      "console",
      "window",
      "document",
      "localStorage",
      "sessionStorage",
      "module",
      "global",
    ]),
    (vv = [].concat(Gd, $d, Hd)));
});
function Wd(e) {
  let t = {
      className: "attr",
      begin: /(("(\\.|[^\\"\r\n])*")|('(\\.|[^\\'\r\n])*'))(?=\s*:)/,
      relevance: 1.01,
    },
    n = { match: /[{}[\],:]/, className: "punctuation", relevance: 0 },
    r = ["true", "false", "null"],
    i = { scope: "literal", beginKeywords: r.join(" ") };
  return {
    name: "JSON",
    aliases: ["jsonc", "json5"],
    keywords: { literal: r },
    contains: [
      t,
      n,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      i,
      xv,
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
    ],
    illegal: "\\S",
  };
}
var xv;
var Vd = v(() => {
  xv = {
    scope: "number",
    match:
      "([-+]?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)|NaN|[-+]?Infinity",
    relevance: 0,
  };
});
function Yd(e) {
  let t = {
      keyword:
        "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
      built_in:
        "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
      literal: "true false null",
    },
    n = {
      className: "keyword",
      begin: /\b(break|continue|return|this)\b/,
      starts: { contains: [{ className: "symbol", begin: /@\w+/ }] },
    },
    r = { className: "symbol", begin: e.UNDERSCORE_IDENT_RE + "@" },
    i = {
      className: "subst",
      begin: /\$\{/,
      end: /\}/,
      contains: [e.C_NUMBER_MODE],
    },
    o = { className: "variable", begin: "\\$" + e.UNDERSCORE_IDENT_RE },
    a = {
      className: "string",
      variants: [
        { begin: '"""', end: '"""(?=[^"])', contains: [o, i] },
        { begin: "'", end: "'", illegal: /\n/, contains: [e.BACKSLASH_ESCAPE] },
        {
          begin: '"',
          end: '"',
          illegal: /\n/,
          contains: [e.BACKSLASH_ESCAPE, o, i],
        },
      ],
    };
  i.contains.push(a);
  let s = {
      className: "meta",
      begin:
        "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" +
        e.UNDERSCORE_IDENT_RE +
        ")?",
    },
    l = {
      className: "meta",
      begin: "@" + e.UNDERSCORE_IDENT_RE,
      contains: [
        {
          begin: /\(/,
          end: /\)/,
          contains: [e.inherit(a, { className: "string" }), "self"],
        },
      ],
    },
    c = wv,
    u = e.COMMENT("/\\*", "\\*/", { contains: [e.C_BLOCK_COMMENT_MODE] }),
    d = {
      variants: [
        { className: "type", begin: e.UNDERSCORE_IDENT_RE },
        { begin: /\(/, end: /\)/, contains: [] },
      ],
    },
    f = d;
  return (
    (f.variants[1].contains = [d]),
    (d.variants[1].contains = [f]),
    {
      name: "Kotlin",
      aliases: ["kt", "kts"],
      keywords: t,
      contains: [
        e.COMMENT("/\\*\\*", "\\*/", {
          relevance: 0,
          contains: [{ className: "doctag", begin: "@[A-Za-z]+" }],
        }),
        e.C_LINE_COMMENT_MODE,
        u,
        n,
        r,
        s,
        l,
        {
          className: "function",
          beginKeywords: "fun",
          end: "[(]|$",
          returnBegin: !0,
          excludeEnd: !0,
          keywords: t,
          relevance: 5,
          contains: [
            {
              begin: e.UNDERSCORE_IDENT_RE + "\\s*\\(",
              returnBegin: !0,
              relevance: 0,
              contains: [e.UNDERSCORE_TITLE_MODE],
            },
            {
              className: "type",
              begin: /</,
              end: />/,
              keywords: "reified",
              relevance: 0,
            },
            {
              className: "params",
              begin: /\(/,
              end: /\)/,
              endsParent: !0,
              keywords: t,
              relevance: 0,
              contains: [
                {
                  begin: /:/,
                  end: /[=,\/]/,
                  endsWithParent: !0,
                  contains: [d, e.C_LINE_COMMENT_MODE, u],
                  relevance: 0,
                },
                e.C_LINE_COMMENT_MODE,
                u,
                s,
                l,
                a,
                e.C_NUMBER_MODE,
              ],
            },
            u,
          ],
        },
        {
          begin: [/class|interface|trait/, /\s+/, e.UNDERSCORE_IDENT_RE],
          beginScope: { 3: "title.class" },
          keywords: "class interface trait",
          end: /[:\{(]|$/,
          excludeEnd: !0,
          illegal: "extends implements",
          contains: [
            { beginKeywords: "public protected internal private constructor" },
            e.UNDERSCORE_TITLE_MODE,
            {
              className: "type",
              begin: /</,
              end: />/,
              excludeBegin: !0,
              excludeEnd: !0,
              relevance: 0,
            },
            {
              className: "type",
              begin: /[,:]\s*/,
              end: /[<\(,){\s]|$/,
              excludeBegin: !0,
              returnEnd: !0,
            },
            s,
            l,
          ],
        },
        a,
        {
          className: "meta",
          begin: "^#!/usr/bin/env",
          end: "$",
          illegal: `
`,
        },
        c,
      ],
    }
  );
}
var Lt = "[0-9](_*[0-9])*",
  Dr,
  Lr = "[0-9a-fA-F](_*[0-9a-fA-F])*",
  wv;
var Xd = v(() => {
  ((Dr = `\\.(${Lt})`),
    (wv = {
      className: "number",
      variants: [
        {
          begin: `(\\b(${Lt})((${Dr})|\\.)?|(${Dr}))[eE][+-]?(${Lt})[fFdD]?\\b`,
        },
        { begin: `\\b(${Lt})((${Dr})[fFdD]?\\b|\\.([fFdD]\\b)?)` },
        { begin: `(${Dr})[fFdD]?\\b` },
        { begin: `\\b(${Lt})[fFdD]\\b` },
        {
          begin: `\\b0[xX]((${Lr})\\.?|(${Lr})?\\.(${Lr}))[pP][+-]?(${Lt})[fFdD]?\\b`,
        },
        { begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b" },
        { begin: `\\b0[xX](${Lr})[lL]?\\b` },
        { begin: "\\b0(_*[0-7])*[lL]?\\b" },
        { begin: "\\b0[bB][01](_*[01])*[lL]?\\b" },
      ],
      relevance: 0,
    }));
});
function Jd(e) {
  let t = Nv(e),
    n = Cv,
    r = "and or not only",
    i = "[\\w-]+",
    o = "([\\w-]+|@\\{[\\w-]+\\})",
    a = [],
    s = [],
    l = function (N) {
      return { className: "string", begin: "~?" + N + ".*?" + N };
    },
    c = function (N, S, O) {
      return { className: N, begin: S, relevance: O };
    },
    u = {
      $pattern: /[a-z-]+/,
      keyword: "and or not only",
      attribute: Tv.join(" "),
    },
    d = { begin: "\\(", end: "\\)", contains: s, keywords: u, relevance: 0 };
  s.push(
    e.C_LINE_COMMENT_MODE,
    e.C_BLOCK_COMMENT_MODE,
    l("'"),
    l('"'),
    t.CSS_NUMBER_MODE,
    {
      begin: "(url|data-uri)\\(",
      starts: { className: "string", end: "[\\)\\n]", excludeEnd: !0 },
    },
    t.UNICODE_RANGE,
    t.HEXCOLOR,
    d,
    c("variable", "@@?[\\w-]+", 10),
    c("variable", "@\\{[\\w-]+\\}"),
    c("built_in", "~?`[^`]*?`"),
    {
      className: "attribute",
      begin: "[\\w-]+\\s*:",
      end: ":",
      returnBegin: !0,
      excludeEnd: !0,
    },
    t.IMPORTANT,
    { beginKeywords: "and not" },
    t.FUNCTION_DISPATCH,
  );
  let f = s.concat({ begin: /\{/, end: /\}/, contains: a }),
    p = {
      beginKeywords: "when",
      endsWithParent: !0,
      contains: [{ beginKeywords: "and not" }].concat(s),
    },
    h = {
      begin: o + "\\s*:",
      returnBegin: !0,
      end: /[;}]/,
      relevance: 0,
      contains: [
        { begin: /-(webkit|moz|ms|o)-/ },
        t.CSS_VARIABLE,
        {
          className: "attribute",
          begin: "\\b(" + Av.join("|") + ")\\b",
          end: /(?=:)/,
          starts: {
            endsWithParent: !0,
            illegal: "[<=$]",
            relevance: 0,
            contains: s,
          },
        },
      ],
    },
    g = {
      className: "keyword",
      begin:
        "@(import|media|charset|font-face|(-[a-z]+-)?keyframes|supports|document|namespace|page|viewport|host)\\b",
      starts: {
        end: "[;{}]",
        keywords: u,
        returnEnd: !0,
        contains: s,
        relevance: 0,
      },
    },
    b = {
      className: "variable",
      variants: [
        { begin: "@[\\w-]+\\s*:", relevance: 15 },
        { begin: "@[\\w-]+" },
      ],
      starts: { end: "[;}]", returnEnd: !0, contains: f },
    },
    y = {
      variants: [
        { begin: "[\\.#:&\\[>]", end: "[;{}]" },
        { begin: o, end: /\{/ },
      ],
      returnBegin: !0,
      returnEnd: !0,
      illegal: `[<='$"]`,
      relevance: 0,
      contains: [
        e.C_LINE_COMMENT_MODE,
        e.C_BLOCK_COMMENT_MODE,
        p,
        c("keyword", "all\\b"),
        c("variable", "@\\{[\\w-]+\\}"),
        { begin: "\\b(" + Mv.join("|") + ")\\b", className: "selector-tag" },
        t.CSS_NUMBER_MODE,
        c("selector-tag", o, 0),
        c("selector-id", "#" + o),
        c("selector-class", "\\." + o, 0),
        c("selector-tag", "&", 0),
        t.ATTRIBUTE_SELECTOR_MODE,
        { className: "selector-pseudo", begin: ":(" + Zd.join("|") + ")" },
        { className: "selector-pseudo", begin: ":(:)?(" + Qd.join("|") + ")" },
        { begin: /\(/, end: /\)/, relevance: 0, contains: f },
        { begin: "!important" },
        t.FUNCTION_DISPATCH,
      ],
    },
    w = {
      begin: `[\\w-]+:(:)?(${n.join("|")})`,
      returnBegin: !0,
      contains: [y],
    };
  return (
    a.push(
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      g,
      b,
      w,
      h,
      y,
      p,
      t.FUNCTION_DISPATCH,
    ),
    { name: "Less", case_insensitive: !0, illegal: `[=>'/<($"]`, contains: a }
  );
}
var Nv = (e) => ({
    IMPORTANT: { scope: "meta", begin: "!important" },
    BLOCK_COMMENT: e.C_BLOCK_COMMENT_MODE,
    HEXCOLOR: {
      scope: "number",
      begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/,
    },
    UNICODE_RANGE: {
      scope: "number",
      begin:
        /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,4}(-[0-9A-Fa-f][0-9A-Fa-f]{0,4})?/,
    },
    FUNCTION_DISPATCH: { className: "built_in", begin: /[\w-]+(?=\()/ },
    ATTRIBUTE_SELECTOR_MODE: {
      scope: "selector-attr",
      begin: /\[/,
      end: /\]/,
      illegal: "$",
      contains: [e.APOS_STRING_MODE, e.QUOTE_STRING_MODE],
    },
    CSS_NUMBER_MODE: {
      scope: "number",
      begin:
        e.NUMBER_RE +
        "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
      relevance: 0,
    },
    CSS_VARIABLE: { className: "attr", begin: /--[A-Za-z_][A-Za-z0-9_-]*/ },
  }),
  kv,
  Sv,
  Mv,
  Tv,
  Zd,
  Qd,
  Av,
  Cv;
var jd = v(() => {
  ((kv = [
    "a",
    "abbr",
    "address",
    "article",
    "aside",
    "audio",
    "b",
    "blockquote",
    "body",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "dd",
    "del",
    "details",
    "dfn",
    "div",
    "dl",
    "dt",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "mark",
    "menu",
    "nav",
    "object",
    "ol",
    "optgroup",
    "option",
    "p",
    "picture",
    "q",
    "quote",
    "samp",
    "section",
    "select",
    "source",
    "span",
    "strong",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "ul",
    "var",
    "video",
  ]),
    (Sv = [
      "defs",
      "g",
      "marker",
      "mask",
      "pattern",
      "svg",
      "switch",
      "symbol",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feFlood",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMorphology",
      "feOffset",
      "feSpecularLighting",
      "feTile",
      "feTurbulence",
      "linearGradient",
      "radialGradient",
      "stop",
      "circle",
      "ellipse",
      "image",
      "line",
      "path",
      "polygon",
      "polyline",
      "rect",
      "text",
      "use",
      "textPath",
      "tspan",
      "foreignObject",
      "clipPath",
    ]),
    (Mv = [...kv, ...Sv]),
    (Tv = [
      "any-hover",
      "any-pointer",
      "aspect-ratio",
      "color",
      "color-gamut",
      "color-index",
      "device-aspect-ratio",
      "device-height",
      "device-width",
      "display-mode",
      "forced-colors",
      "grid",
      "height",
      "hover",
      "inverted-colors",
      "monochrome",
      "orientation",
      "overflow-block",
      "overflow-inline",
      "pointer",
      "prefers-color-scheme",
      "prefers-contrast",
      "prefers-reduced-motion",
      "prefers-reduced-transparency",
      "resolution",
      "scan",
      "scripting",
      "update",
      "width",
      "min-width",
      "max-width",
      "min-height",
      "max-height",
    ]
      .sort()
      .reverse()),
    (Zd = [
      "active",
      "any-link",
      "blank",
      "checked",
      "current",
      "default",
      "defined",
      "dir",
      "disabled",
      "drop",
      "empty",
      "enabled",
      "first",
      "first-child",
      "first-of-type",
      "fullscreen",
      "future",
      "focus",
      "focus-visible",
      "focus-within",
      "has",
      "host",
      "host-context",
      "hover",
      "indeterminate",
      "in-range",
      "invalid",
      "is",
      "lang",
      "last-child",
      "last-of-type",
      "left",
      "link",
      "local-link",
      "not",
      "nth-child",
      "nth-col",
      "nth-last-child",
      "nth-last-col",
      "nth-last-of-type",
      "nth-of-type",
      "only-child",
      "only-of-type",
      "optional",
      "out-of-range",
      "past",
      "placeholder-shown",
      "read-only",
      "read-write",
      "required",
      "right",
      "root",
      "scope",
      "target",
      "target-within",
      "user-invalid",
      "valid",
      "visited",
      "where",
    ]
      .sort()
      .reverse()),
    (Qd = [
      "after",
      "backdrop",
      "before",
      "cue",
      "cue-region",
      "first-letter",
      "first-line",
      "grammar-error",
      "marker",
      "part",
      "placeholder",
      "selection",
      "slotted",
      "spelling-error",
    ]
      .sort()
      .reverse()),
    (Av = [
      "accent-color",
      "align-content",
      "align-items",
      "align-self",
      "alignment-baseline",
      "all",
      "anchor-name",
      "animation",
      "animation-composition",
      "animation-delay",
      "animation-direction",
      "animation-duration",
      "animation-fill-mode",
      "animation-iteration-count",
      "animation-name",
      "animation-play-state",
      "animation-range",
      "animation-range-end",
      "animation-range-start",
      "animation-timeline",
      "animation-timing-function",
      "appearance",
      "aspect-ratio",
      "backdrop-filter",
      "backface-visibility",
      "background",
      "background-attachment",
      "background-blend-mode",
      "background-clip",
      "background-color",
      "background-image",
      "background-origin",
      "background-position",
      "background-position-x",
      "background-position-y",
      "background-repeat",
      "background-size",
      "baseline-shift",
      "block-size",
      "border",
      "border-block",
      "border-block-color",
      "border-block-end",
      "border-block-end-color",
      "border-block-end-style",
      "border-block-end-width",
      "border-block-start",
      "border-block-start-color",
      "border-block-start-style",
      "border-block-start-width",
      "border-block-style",
      "border-block-width",
      "border-bottom",
      "border-bottom-color",
      "border-bottom-left-radius",
      "border-bottom-right-radius",
      "border-bottom-style",
      "border-bottom-width",
      "border-collapse",
      "border-color",
      "border-end-end-radius",
      "border-end-start-radius",
      "border-image",
      "border-image-outset",
      "border-image-repeat",
      "border-image-slice",
      "border-image-source",
      "border-image-width",
      "border-inline",
      "border-inline-color",
      "border-inline-end",
      "border-inline-end-color",
      "border-inline-end-style",
      "border-inline-end-width",
      "border-inline-start",
      "border-inline-start-color",
      "border-inline-start-style",
      "border-inline-start-width",
      "border-inline-style",
      "border-inline-width",
      "border-left",
      "border-left-color",
      "border-left-style",
      "border-left-width",
      "border-radius",
      "border-right",
      "border-right-color",
      "border-right-style",
      "border-right-width",
      "border-spacing",
      "border-start-end-radius",
      "border-start-start-radius",
      "border-style",
      "border-top",
      "border-top-color",
      "border-top-left-radius",
      "border-top-right-radius",
      "border-top-style",
      "border-top-width",
      "border-width",
      "bottom",
      "box-align",
      "box-decoration-break",
      "box-direction",
      "box-flex",
      "box-flex-group",
      "box-lines",
      "box-ordinal-group",
      "box-orient",
      "box-pack",
      "box-shadow",
      "box-sizing",
      "break-after",
      "break-before",
      "break-inside",
      "caption-side",
      "caret-color",
      "clear",
      "clip",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "color-scheme",
      "column-count",
      "column-fill",
      "column-gap",
      "column-rule",
      "column-rule-color",
      "column-rule-style",
      "column-rule-width",
      "column-span",
      "column-width",
      "columns",
      "contain",
      "contain-intrinsic-block-size",
      "contain-intrinsic-height",
      "contain-intrinsic-inline-size",
      "contain-intrinsic-size",
      "contain-intrinsic-width",
      "container",
      "container-name",
      "container-type",
      "content",
      "content-visibility",
      "counter-increment",
      "counter-reset",
      "counter-set",
      "cue",
      "cue-after",
      "cue-before",
      "cursor",
      "cx",
      "cy",
      "direction",
      "display",
      "dominant-baseline",
      "empty-cells",
      "enable-background",
      "field-sizing",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "flex",
      "flex-basis",
      "flex-direction",
      "flex-flow",
      "flex-grow",
      "flex-shrink",
      "flex-wrap",
      "float",
      "flood-color",
      "flood-opacity",
      "flow",
      "font",
      "font-display",
      "font-family",
      "font-feature-settings",
      "font-kerning",
      "font-language-override",
      "font-optical-sizing",
      "font-palette",
      "font-size",
      "font-size-adjust",
      "font-smooth",
      "font-smoothing",
      "font-stretch",
      "font-style",
      "font-synthesis",
      "font-synthesis-position",
      "font-synthesis-small-caps",
      "font-synthesis-style",
      "font-synthesis-weight",
      "font-variant",
      "font-variant-alternates",
      "font-variant-caps",
      "font-variant-east-asian",
      "font-variant-emoji",
      "font-variant-ligatures",
      "font-variant-numeric",
      "font-variant-position",
      "font-variation-settings",
      "font-weight",
      "forced-color-adjust",
      "gap",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "grid",
      "grid-area",
      "grid-auto-columns",
      "grid-auto-flow",
      "grid-auto-rows",
      "grid-column",
      "grid-column-end",
      "grid-column-start",
      "grid-gap",
      "grid-row",
      "grid-row-end",
      "grid-row-start",
      "grid-template",
      "grid-template-areas",
      "grid-template-columns",
      "grid-template-rows",
      "hanging-punctuation",
      "height",
      "hyphenate-character",
      "hyphenate-limit-chars",
      "hyphens",
      "icon",
      "image-orientation",
      "image-rendering",
      "image-resolution",
      "ime-mode",
      "initial-letter",
      "initial-letter-align",
      "inline-size",
      "inset",
      "inset-area",
      "inset-block",
      "inset-block-end",
      "inset-block-start",
      "inset-inline",
      "inset-inline-end",
      "inset-inline-start",
      "isolation",
      "justify-content",
      "justify-items",
      "justify-self",
      "kerning",
      "left",
      "letter-spacing",
      "lighting-color",
      "line-break",
      "line-height",
      "line-height-step",
      "list-style",
      "list-style-image",
      "list-style-position",
      "list-style-type",
      "margin",
      "margin-block",
      "margin-block-end",
      "margin-block-start",
      "margin-bottom",
      "margin-inline",
      "margin-inline-end",
      "margin-inline-start",
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-trim",
      "marker",
      "marker-end",
      "marker-mid",
      "marker-start",
      "marks",
      "mask",
      "mask-border",
      "mask-border-mode",
      "mask-border-outset",
      "mask-border-repeat",
      "mask-border-slice",
      "mask-border-source",
      "mask-border-width",
      "mask-clip",
      "mask-composite",
      "mask-image",
      "mask-mode",
      "mask-origin",
      "mask-position",
      "mask-repeat",
      "mask-size",
      "mask-type",
      "masonry-auto-flow",
      "math-depth",
      "math-shift",
      "math-style",
      "max-block-size",
      "max-height",
      "max-inline-size",
      "max-width",
      "min-block-size",
      "min-height",
      "min-inline-size",
      "min-width",
      "mix-blend-mode",
      "nav-down",
      "nav-index",
      "nav-left",
      "nav-right",
      "nav-up",
      "none",
      "normal",
      "object-fit",
      "object-position",
      "offset",
      "offset-anchor",
      "offset-distance",
      "offset-path",
      "offset-position",
      "offset-rotate",
      "opacity",
      "order",
      "orphans",
      "outline",
      "outline-color",
      "outline-offset",
      "outline-style",
      "outline-width",
      "overflow",
      "overflow-anchor",
      "overflow-block",
      "overflow-clip-margin",
      "overflow-inline",
      "overflow-wrap",
      "overflow-x",
      "overflow-y",
      "overlay",
      "overscroll-behavior",
      "overscroll-behavior-block",
      "overscroll-behavior-inline",
      "overscroll-behavior-x",
      "overscroll-behavior-y",
      "padding",
      "padding-block",
      "padding-block-end",
      "padding-block-start",
      "padding-bottom",
      "padding-inline",
      "padding-inline-end",
      "padding-inline-start",
      "padding-left",
      "padding-right",
      "padding-top",
      "page",
      "page-break-after",
      "page-break-before",
      "page-break-inside",
      "paint-order",
      "pause",
      "pause-after",
      "pause-before",
      "perspective",
      "perspective-origin",
      "place-content",
      "place-items",
      "place-self",
      "pointer-events",
      "position",
      "position-anchor",
      "position-visibility",
      "print-color-adjust",
      "quotes",
      "r",
      "resize",
      "rest",
      "rest-after",
      "rest-before",
      "right",
      "rotate",
      "row-gap",
      "ruby-align",
      "ruby-position",
      "scale",
      "scroll-behavior",
      "scroll-margin",
      "scroll-margin-block",
      "scroll-margin-block-end",
      "scroll-margin-block-start",
      "scroll-margin-bottom",
      "scroll-margin-inline",
      "scroll-margin-inline-end",
      "scroll-margin-inline-start",
      "scroll-margin-left",
      "scroll-margin-right",
      "scroll-margin-top",
      "scroll-padding",
      "scroll-padding-block",
      "scroll-padding-block-end",
      "scroll-padding-block-start",
      "scroll-padding-bottom",
      "scroll-padding-inline",
      "scroll-padding-inline-end",
      "scroll-padding-inline-start",
      "scroll-padding-left",
      "scroll-padding-right",
      "scroll-padding-top",
      "scroll-snap-align",
      "scroll-snap-stop",
      "scroll-snap-type",
      "scroll-timeline",
      "scroll-timeline-axis",
      "scroll-timeline-name",
      "scrollbar-color",
      "scrollbar-gutter",
      "scrollbar-width",
      "shape-image-threshold",
      "shape-margin",
      "shape-outside",
      "shape-rendering",
      "speak",
      "speak-as",
      "src",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "tab-size",
      "table-layout",
      "text-align",
      "text-align-all",
      "text-align-last",
      "text-anchor",
      "text-combine-upright",
      "text-decoration",
      "text-decoration-color",
      "text-decoration-line",
      "text-decoration-skip",
      "text-decoration-skip-ink",
      "text-decoration-style",
      "text-decoration-thickness",
      "text-emphasis",
      "text-emphasis-color",
      "text-emphasis-position",
      "text-emphasis-style",
      "text-indent",
      "text-justify",
      "text-orientation",
      "text-overflow",
      "text-rendering",
      "text-shadow",
      "text-size-adjust",
      "text-transform",
      "text-underline-offset",
      "text-underline-position",
      "text-wrap",
      "text-wrap-mode",
      "text-wrap-style",
      "timeline-scope",
      "top",
      "touch-action",
      "transform",
      "transform-box",
      "transform-origin",
      "transform-style",
      "transition",
      "transition-behavior",
      "transition-delay",
      "transition-duration",
      "transition-property",
      "transition-timing-function",
      "translate",
      "unicode-bidi",
      "unicode-range",
      "user-modify",
      "user-select",
      "vector-effect",
      "vertical-align",
      "view-timeline",
      "view-timeline-axis",
      "view-timeline-inset",
      "view-timeline-name",
      "view-transition-name",
      "visibility",
      "voice-balance",
      "voice-duration",
      "voice-family",
      "voice-pitch",
      "voice-range",
      "voice-rate",
      "voice-stress",
      "voice-volume",
      "white-space",
      "white-space-collapse",
      "widows",
      "width",
      "will-change",
      "word-break",
      "word-spacing",
      "word-wrap",
      "writing-mode",
      "x",
      "y",
      "z-index",
      "zoom",
    ]
      .sort()
      .reverse()),
    (Cv = Zd.concat(Qd).sort().reverse()));
});
function ep(e) {
  let r = { begin: "\\[=*\\[", end: "\\]=*\\]", contains: ["self"] },
    i = [
      e.COMMENT("--(?!\\[=*\\[)", "$"),
      e.COMMENT("--\\[=*\\[", "\\]=*\\]", { contains: [r], relevance: 10 }),
    ];
  return {
    name: "Lua",
    aliases: ["pluto"],
    keywords: {
      $pattern: e.UNDERSCORE_IDENT_RE,
      literal: "true false nil",
      keyword:
        "and break do else elseif end for goto if in local not or repeat return then until while",
      built_in:
        "_G _ENV _VERSION __index __newindex __mode __call __metatable __tostring __len __gc __add __sub __mul __div __mod __pow __concat __unm __eq __lt __le assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall arg self coroutine resume yield status wrap create running debug getupvalue debug sethook getmetatable gethook setmetatable setlocal traceback setfenv getinfo setupvalue getlocal getregistry getfenv io lines write close flush open output type read stderr stdin input stdout popen tmpfile math log max acos huge ldexp pi cos tanh pow deg tan cosh sinh random randomseed frexp ceil floor rad abs sqrt modf asin min mod fmod log10 atan2 exp sin atan os exit setlocale date getenv difftime remove time clock tmpname rename execute package preload loadlib loaded loaders cpath config path seeall string sub upper len gfind rep find match char dump gmatch reverse byte format gsub lower table setn insert getn foreachi maxn foreach concat sort remove",
    },
    contains: i.concat([
      {
        className: "function",
        beginKeywords: "function",
        end: "\\)",
        contains: [
          e.inherit(e.TITLE_MODE, {
            begin: "([_a-zA-Z]\\w*\\.)*([_a-zA-Z]\\w*:)?[_a-zA-Z]\\w*",
          }),
          {
            className: "params",
            begin: "\\(",
            endsWithParent: !0,
            contains: i,
          },
        ].concat(i),
      },
      e.C_NUMBER_MODE,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      {
        className: "string",
        begin: "\\[=*\\[",
        end: "\\]=*\\]",
        contains: [r],
        relevance: 5,
      },
    ]),
  };
}
var tp = () => {};
function np(e) {
  let t = {
      className: "variable",
      variants: [
        {
          begin: "\\$\\(" + e.UNDERSCORE_IDENT_RE + "\\)",
          contains: [e.BACKSLASH_ESCAPE],
        },
        { begin: /\$[@%<?\^\+\*]/ },
      ],
    },
    n = {
      className: "string",
      begin: /"/,
      end: /"/,
      contains: [e.BACKSLASH_ESCAPE, t],
    },
    r = {
      className: "variable",
      begin: /\$\([\w-]+\s/,
      end: /\)/,
      keywords: {
        built_in:
          "subst patsubst strip findstring filter filter-out sort word wordlist firstword lastword dir notdir suffix basename addsuffix addprefix join wildcard realpath abspath error warning shell origin flavor foreach if or and call eval file value",
      },
      contains: [t, n],
    },
    i = { begin: "^" + e.UNDERSCORE_IDENT_RE + "\\s*(?=[:+?]?=)" },
    o = {
      className: "meta",
      begin: /^\.PHONY:/,
      end: /$/,
      keywords: { $pattern: /[\.\w]+/, keyword: ".PHONY" },
    },
    a = { className: "section", begin: /^[^\s]+:/, end: /$/, contains: [t] };
  return {
    name: "Makefile",
    aliases: ["mk", "mak", "make"],
    keywords: {
      $pattern: /[\w-]+/,
      keyword:
        "define endef undefine ifdef ifndef ifeq ifneq else endif include -include sinclude override export unexport private vpath",
    },
    contains: [e.HASH_COMMENT_MODE, t, n, r, i, o, a],
  };
}
var rp = () => {};
function ip(e) {
  let t = e.regex,
    n = { begin: /<\/?[A-Za-z_]/, end: ">", subLanguage: "xml", relevance: 0 },
    r = { begin: "^[-\\*]{3,}", end: "$" },
    i = {
      className: "code",
      variants: [
        { begin: "(`{3,})[^`](.|\\n)*?\\1`*[ ]*" },
        { begin: "(~{3,})[^~](.|\\n)*?\\1~*[ ]*" },
        { begin: "```", end: "```+[ ]*$" },
        { begin: "~~~", end: "~~~+[ ]*$" },
        { begin: "`.+?`" },
        {
          begin: "(?=^( {4}|\\t))",
          contains: [{ begin: "^( {4}|\\t)", end: "(\\n)$" }],
          relevance: 0,
        },
      ],
    },
    o = {
      className: "bullet",
      begin: "^[ \t]*([*+-]|(\\d+\\.))(?=\\s+)",
      end: "\\s+",
      excludeEnd: !0,
    },
    a = {
      begin: /^\[[^\n]+\]:/,
      returnBegin: !0,
      contains: [
        {
          className: "symbol",
          begin: /\[/,
          end: /\]/,
          excludeBegin: !0,
          excludeEnd: !0,
        },
        { className: "link", begin: /:\s*/, end: /$/, excludeBegin: !0 },
      ],
    },
    s = /[A-Za-z][A-Za-z0-9+.-]*/,
    l = {
      variants: [
        { begin: /\[.+?\]\[.*?\]/, relevance: 0 },
        {
          begin:
            /\[.+?\]\(((data|javascript|mailto):|(?:http|ftp)s?:\/\/).*?\)/,
          relevance: 2,
        },
        { begin: t.concat(/\[.+?\]\(/, s, /:\/\/.*?\)/), relevance: 2 },
        { begin: /\[.+?\]\([./?&#].*?\)/, relevance: 1 },
        { begin: /\[.*?\]\(.*?\)/, relevance: 0 },
      ],
      returnBegin: !0,
      contains: [
        { match: /\[(?=\])/ },
        {
          className: "string",
          relevance: 0,
          begin: "\\[",
          end: "\\]",
          excludeBegin: !0,
          returnEnd: !0,
        },
        {
          className: "link",
          relevance: 0,
          begin: "\\]\\(",
          end: "\\)",
          excludeBegin: !0,
          excludeEnd: !0,
        },
        {
          className: "symbol",
          relevance: 0,
          begin: "\\]\\[",
          end: "\\]",
          excludeBegin: !0,
          excludeEnd: !0,
        },
      ],
    },
    c = {
      className: "strong",
      contains: [],
      variants: [
        { begin: /_{2}(?!\s)/, end: /_{2}/ },
        { begin: /\*{2}(?!\s)/, end: /\*{2}/ },
      ],
    },
    u = {
      className: "emphasis",
      contains: [],
      variants: [
        { begin: /\*(?![*\s])/, end: /\*/ },
        { begin: /_(?![_\s])/, end: /_/, relevance: 0 },
      ],
    },
    d = e.inherit(c, { contains: [] }),
    f = e.inherit(u, { contains: [] });
  (c.contains.push(f), u.contains.push(d));
  let p = [n, l];
  return (
    [c, u, d, f].forEach((y) => {
      y.contains = y.contains.concat(p);
    }),
    (p = p.concat(c, u)),
    {
      name: "Markdown",
      aliases: ["md", "mkdown", "mkd"],
      contains: [
        {
          className: "section",
          variants: [
            { begin: "^#{1,6}", end: "$", contains: p },
            {
              begin: "(?=^.+?\\n[=-]{2,}$)",
              contains: [
                { begin: "^[=-]*$" },
                { begin: "^", end: "\\n", contains: p },
              ],
            },
          ],
        },
        n,
        o,
        c,
        u,
        { className: "quote", begin: "^>\\s+", contains: p, end: "$" },
        i,
        r,
        l,
        a,
        {
          scope: "literal",
          match: /&([a-zA-Z0-9]+|#[0-9]{1,7}|#[Xx][0-9a-fA-F]{1,6});/,
        },
      ],
    }
  );
}
var op = () => {};
function ap(e) {
  let t = {
      className: "built_in",
      begin:
        "\\b(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)\\w+",
    },
    n = /[a-zA-Z@][a-zA-Z0-9_]*/,
    s = {
      "variable.language": ["this", "super"],
      $pattern: n,
      keyword: [
        "while",
        "export",
        "sizeof",
        "typedef",
        "const",
        "struct",
        "for",
        "union",
        "volatile",
        "static",
        "mutable",
        "if",
        "do",
        "return",
        "goto",
        "enum",
        "else",
        "break",
        "extern",
        "asm",
        "case",
        "default",
        "register",
        "explicit",
        "typename",
        "switch",
        "continue",
        "inline",
        "readonly",
        "assign",
        "readwrite",
        "self",
        "@synchronized",
        "id",
        "typeof",
        "nonatomic",
        "IBOutlet",
        "IBAction",
        "strong",
        "weak",
        "copy",
        "in",
        "out",
        "inout",
        "bycopy",
        "byref",
        "oneway",
        "__strong",
        "__weak",
        "__block",
        "__autoreleasing",
        "@private",
        "@protected",
        "@public",
        "@try",
        "@property",
        "@end",
        "@throw",
        "@catch",
        "@finally",
        "@autoreleasepool",
        "@synthesize",
        "@dynamic",
        "@selector",
        "@optional",
        "@required",
        "@encode",
        "@package",
        "@import",
        "@defs",
        "@compatibility_alias",
        "__bridge",
        "__bridge_transfer",
        "__bridge_retained",
        "__bridge_retain",
        "__covariant",
        "__contravariant",
        "__kindof",
        "_Nonnull",
        "_Nullable",
        "_Null_unspecified",
        "__FUNCTION__",
        "__PRETTY_FUNCTION__",
        "__attribute__",
        "getter",
        "setter",
        "retain",
        "unsafe_unretained",
        "nonnull",
        "nullable",
        "null_unspecified",
        "null_resettable",
        "class",
        "instancetype",
        "NS_DESIGNATED_INITIALIZER",
        "NS_UNAVAILABLE",
        "NS_REQUIRES_SUPER",
        "NS_RETURNS_INNER_POINTER",
        "NS_INLINE",
        "NS_AVAILABLE",
        "NS_DEPRECATED",
        "NS_ENUM",
        "NS_OPTIONS",
        "NS_SWIFT_UNAVAILABLE",
        "NS_ASSUME_NONNULL_BEGIN",
        "NS_ASSUME_NONNULL_END",
        "NS_REFINED_FOR_SWIFT",
        "NS_SWIFT_NAME",
        "NS_SWIFT_NOTHROW",
        "NS_DURING",
        "NS_HANDLER",
        "NS_ENDHANDLER",
        "NS_VALUERETURN",
        "NS_VOIDRETURN",
      ],
      literal: ["false", "true", "FALSE", "TRUE", "nil", "YES", "NO", "NULL"],
      built_in: [
        "dispatch_once_t",
        "dispatch_queue_t",
        "dispatch_sync",
        "dispatch_async",
        "dispatch_once",
      ],
      type: [
        "int",
        "float",
        "char",
        "unsigned",
        "signed",
        "short",
        "long",
        "double",
        "wchar_t",
        "unichar",
        "void",
        "bool",
        "BOOL",
        "id|0",
        "_Bool",
      ],
    },
    l = {
      $pattern: n,
      keyword: ["@interface", "@class", "@protocol", "@implementation"],
    };
  return {
    name: "Objective-C",
    aliases: ["mm", "objc", "obj-c", "obj-c++", "objective-c++"],
    keywords: s,
    illegal: "</",
    contains: [
      t,
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      e.C_NUMBER_MODE,
      e.QUOTE_STRING_MODE,
      e.APOS_STRING_MODE,
      {
        className: "string",
        variants: [
          {
            begin: '@"',
            end: '"',
            illegal: "\\n",
            contains: [e.BACKSLASH_ESCAPE],
          },
        ],
      },
      {
        className: "meta",
        begin: /#\s*[a-z]+\b/,
        end: /$/,
        keywords: {
          keyword:
            "if else elif endif define undef warning error line pragma ifdef ifndef include",
        },
        contains: [
          { begin: /\\\n/, relevance: 0 },
          e.inherit(e.QUOTE_STRING_MODE, { className: "string" }),
          { className: "string", begin: /<.*?>/, end: /$/, illegal: "\\n" },
          e.C_LINE_COMMENT_MODE,
          e.C_BLOCK_COMMENT_MODE,
        ],
      },
      {
        className: "class",
        begin: "(" + l.keyword.join("|") + ")\\b",
        end: /(\{|$)/,
        excludeEnd: !0,
        keywords: l,
        contains: [e.UNDERSCORE_TITLE_MODE],
      },
      { begin: "\\." + e.UNDERSCORE_IDENT_RE, relevance: 0 },
    ],
  };
}
var sp = () => {};
function lp(e) {
  let t = e.regex,
    n = [
      "abs",
      "accept",
      "alarm",
      "and",
      "atan2",
      "bind",
      "binmode",
      "bless",
      "break",
      "caller",
      "chdir",
      "chmod",
      "chomp",
      "chop",
      "chown",
      "chr",
      "chroot",
      "class",
      "close",
      "closedir",
      "connect",
      "continue",
      "cos",
      "crypt",
      "dbmclose",
      "dbmopen",
      "defined",
      "delete",
      "die",
      "do",
      "dump",
      "each",
      "else",
      "elsif",
      "endgrent",
      "endhostent",
      "endnetent",
      "endprotoent",
      "endpwent",
      "endservent",
      "eof",
      "eval",
      "exec",
      "exists",
      "exit",
      "exp",
      "fcntl",
      "field",
      "fileno",
      "flock",
      "for",
      "foreach",
      "fork",
      "format",
      "formline",
      "getc",
      "getgrent",
      "getgrgid",
      "getgrnam",
      "gethostbyaddr",
      "gethostbyname",
      "gethostent",
      "getlogin",
      "getnetbyaddr",
      "getnetbyname",
      "getnetent",
      "getpeername",
      "getpgrp",
      "getpriority",
      "getprotobyname",
      "getprotobynumber",
      "getprotoent",
      "getpwent",
      "getpwnam",
      "getpwuid",
      "getservbyname",
      "getservbyport",
      "getservent",
      "getsockname",
      "getsockopt",
      "given",
      "glob",
      "gmtime",
      "goto",
      "grep",
      "gt",
      "hex",
      "if",
      "index",
      "int",
      "ioctl",
      "join",
      "keys",
      "kill",
      "last",
      "lc",
      "lcfirst",
      "length",
      "link",
      "listen",
      "local",
      "localtime",
      "log",
      "lstat",
      "lt",
      "ma",
      "map",
      "method",
      "mkdir",
      "msgctl",
      "msgget",
      "msgrcv",
      "msgsnd",
      "my",
      "ne",
      "next",
      "no",
      "not",
      "oct",
      "open",
      "opendir",
      "or",
      "ord",
      "our",
      "pack",
      "package",
      "pipe",
      "pop",
      "pos",
      "print",
      "printf",
      "prototype",
      "push",
      "q|0",
      "qq",
      "quotemeta",
      "qw",
      "qx",
      "rand",
      "read",
      "readdir",
      "readline",
      "readlink",
      "readpipe",
      "recv",
      "redo",
      "ref",
      "rename",
      "require",
      "reset",
      "return",
      "reverse",
      "rewinddir",
      "rindex",
      "rmdir",
      "say",
      "scalar",
      "seek",
      "seekdir",
      "select",
      "semctl",
      "semget",
      "semop",
      "send",
      "setgrent",
      "sethostent",
      "setnetent",
      "setpgrp",
      "setpriority",
      "setprotoent",
      "setpwent",
      "setservent",
      "setsockopt",
      "shift",
      "shmctl",
      "shmget",
      "shmread",
      "shmwrite",
      "shutdown",
      "sin",
      "sleep",
      "socket",
      "socketpair",
      "sort",
      "splice",
      "split",
      "sprintf",
      "sqrt",
      "srand",
      "stat",
      "state",
      "study",
      "sub",
      "substr",
      "symlink",
      "syscall",
      "sysopen",
      "sysread",
      "sysseek",
      "system",
      "syswrite",
      "tell",
      "telldir",
      "tie",
      "tied",
      "time",
      "times",
      "tr",
      "truncate",
      "uc",
      "ucfirst",
      "umask",
      "undef",
      "unless",
      "unlink",
      "unpack",
      "unshift",
      "untie",
      "until",
      "use",
      "utime",
      "values",
      "vec",
      "wait",
      "waitpid",
      "wantarray",
      "warn",
      "when",
      "while",
      "write",
      "x|0",
      "xor",
      "y|0",
    ],
    r = /[dualxmsipngr]{0,12}/,
    i = { $pattern: /[\w.]+/, keyword: n.join(" ") },
    o = { className: "subst", begin: "[$@]\\{", end: "\\}", keywords: i },
    a = { begin: /->\{/, end: /\}/ },
    s = { scope: "attr", match: /\s+:\s*\w+(\s*\(.*?\))?/ },
    l = {
      scope: "variable",
      variants: [
        { begin: /\$\d/ },
        {
          begin: t.concat(
            /[$%@](?!")(\^\w\b|#\w+(::\w+)*|\{\w+\}|\w+(::\w*)*)/,
            "(?![A-Za-z])(?![@$%])",
          ),
        },
        { begin: /[$%@](?!")[^\s\w{=]|\$=/, relevance: 0 },
      ],
      contains: [s],
    },
    c = {
      className: "number",
      variants: [
        { match: /0?\.[0-9][0-9_]+\b/ },
        { match: /\bv?(0|[1-9][0-9_]*(\.[0-9_]+)?|[1-9][0-9_]*)\b/ },
        { match: /\b0[0-7][0-7_]*\b/ },
        { match: /\b0x[0-9a-fA-F][0-9a-fA-F_]*\b/ },
        { match: /\b0b[0-1][0-1_]*\b/ },
      ],
      relevance: 0,
    },
    u = [e.BACKSLASH_ESCAPE, o, l],
    d = [/!/, /\//, /\|/, /\?/, /'/, /"/, /#/],
    f = (g, b, y = "\\1") => {
      let w = y === "\\1" ? y : t.concat(y, b);
      return t.concat(
        t.concat("(?:", g, ")"),
        b,
        /(?:\\.|[^\\\/])*?/,
        w,
        /(?:\\.|[^\\\/])*?/,
        y,
        r,
      );
    },
    p = (g, b, y) =>
      t.concat(t.concat("(?:", g, ")"), b, /(?:\\.|[^\\\/])*?/, y, r),
    h = [
      l,
      e.HASH_COMMENT_MODE,
      e.COMMENT(/^=\w/, /=cut/, { endsWithParent: !0 }),
      a,
      {
        className: "string",
        contains: u,
        variants: [
          { begin: "q[qwxr]?\\s*\\(", end: "\\)", relevance: 5 },
          { begin: "q[qwxr]?\\s*\\[", end: "\\]", relevance: 5 },
          { begin: "q[qwxr]?\\s*\\{", end: "\\}", relevance: 5 },
          { begin: "q[qwxr]?\\s*\\|", end: "\\|", relevance: 5 },
          { begin: "q[qwxr]?\\s*<", end: ">", relevance: 5 },
          { begin: "qw\\s+q", end: "q", relevance: 5 },
          { begin: "'", end: "'", contains: [e.BACKSLASH_ESCAPE] },
          { begin: '"', end: '"' },
          { begin: "`", end: "`", contains: [e.BACKSLASH_ESCAPE] },
          { begin: /\{\w+\}/, relevance: 0 },
          { begin: "-?\\w+\\s*=>", relevance: 0 },
        ],
      },
      c,
      {
        begin:
          "(\\/\\/|" +
          e.RE_STARTERS_RE +
          "|\\b(split|return|print|reverse|grep)\\b)\\s*",
        keywords: "split return print reverse grep",
        relevance: 0,
        contains: [
          e.HASH_COMMENT_MODE,
          {
            className: "regexp",
            variants: [
              { begin: f("s|tr|y", t.either(...d, { capture: !0 })) },
              { begin: f("s|tr|y", "\\(", "\\)") },
              { begin: f("s|tr|y", "\\[", "\\]") },
              { begin: f("s|tr|y", "\\{", "\\}") },
            ],
            relevance: 2,
          },
          {
            className: "regexp",
            variants: [
              { begin: /(m|qr)\/\//, relevance: 0 },
              { begin: p("(?:m|qr)?", /\//, /\//) },
              { begin: p("m|qr", t.either(...d, { capture: !0 }), /\1/) },
              { begin: p("m|qr", /\(/, /\)/) },
              { begin: p("m|qr", /\[/, /\]/) },
              { begin: p("m|qr", /\{/, /\}/) },
            ],
          },
        ],
      },
      {
        className: "function",
        beginKeywords: "sub method",
        end: "(\\s*\\(.*?\\))?[;{]",
        excludeEnd: !0,
        relevance: 5,
        contains: [e.TITLE_MODE, s],
      },
      {
        className: "class",
        beginKeywords: "class",
        end: "[;{]",
        excludeEnd: !0,
        relevance: 5,
        contains: [e.TITLE_MODE, s, c],
      },
      { begin: "-\\w\\b", relevance: 0 },
      {
        begin: "^__DATA__$",
        end: "^__END__$",
        subLanguage: "mojolicious",
        contains: [{ begin: "^@@.*", end: "$", className: "comment" }],
      },
    ];
  return (
    (o.contains = h),
    (a.contains = h),
    { name: "Perl", aliases: ["pl", "pm"], keywords: i, contains: h }
  );
}
var cp = () => {};
function up(e) {
  let t = e.regex,
    n = /(?![A-Za-z0-9])(?![$])/,
    r = t.concat(/[a-zA-Z_\x7f-\xff][a-zA-Z0-9_\x7f-\xff]*/, n),
    i = t.concat(
      /(\\?[A-Z][a-z0-9_\x7f-\xff]+|\\?[A-Z]+(?=[A-Z][a-z0-9_\x7f-\xff])){1,}/,
      n,
    ),
    o = t.concat(/[A-Z]+/, n),
    a = { scope: "variable", match: "\\$+" + r },
    s = {
      scope: "meta",
      variants: [
        { begin: /<\?php/, relevance: 10 },
        { begin: /<\?=/ },
        { begin: /<\?/, relevance: 0.1 },
        { begin: /\?>/ },
      ],
    },
    l = {
      scope: "subst",
      variants: [{ begin: /\$\w+/ }, { begin: /\{\$/, end: /\}/ }],
    },
    c = e.inherit(e.APOS_STRING_MODE, { illegal: null }),
    u = e.inherit(e.QUOTE_STRING_MODE, {
      illegal: null,
      contains: e.QUOTE_STRING_MODE.contains.concat(l),
    }),
    d = {
      begin: /<<<[ \t]*(?:(\w+)|"(\w+)")\n/,
      end: /[ \t]*(\w+)\b/,
      contains: e.QUOTE_STRING_MODE.contains.concat(l),
      "on:begin": (_, T) => {
        T.data._beginMatch = _[1] || _[2];
      },
      "on:end": (_, T) => {
        if (T.data._beginMatch !== _[1]) T.ignoreMatch();
      },
    },
    f = e.END_SAME_AS_BEGIN({
      begin: /<<<[ \t]*'(\w+)'\n/,
      end: /[ \t]*(\w+)\b/,
    }),
    p = `[ 	
]`,
    h = { scope: "string", variants: [u, c, d, f] },
    g = {
      scope: "number",
      variants: [
        { begin: "\\b0[bB][01]+(?:_[01]+)*\\b" },
        { begin: "\\b0[oO][0-7]+(?:_[0-7]+)*\\b" },
        { begin: "\\b0[xX][\\da-fA-F]+(?:_[\\da-fA-F]+)*\\b" },
        {
          begin:
            "(?:\\b\\d+(?:_\\d+)*(\\.(?:\\d+(?:_\\d+)*))?|\\B\\.\\d+)(?:[eE][+-]?\\d+)?",
        },
      ],
      relevance: 0,
    },
    b = ["false", "null", "true"],
    y = [
      "__CLASS__",
      "__DIR__",
      "__FILE__",
      "__FUNCTION__",
      "__COMPILER_HALT_OFFSET__",
      "__LINE__",
      "__METHOD__",
      "__NAMESPACE__",
      "__TRAIT__",
      "die",
      "echo",
      "exit",
      "include",
      "include_once",
      "print",
      "require",
      "require_once",
      "array",
      "abstract",
      "and",
      "as",
      "binary",
      "bool",
      "boolean",
      "break",
      "callable",
      "case",
      "catch",
      "class",
      "clone",
      "const",
      "continue",
      "declare",
      "default",
      "do",
      "double",
      "else",
      "elseif",
      "empty",
      "enddeclare",
      "endfor",
      "endforeach",
      "endif",
      "endswitch",
      "endwhile",
      "enum",
      "eval",
      "extends",
      "final",
      "finally",
      "float",
      "for",
      "foreach",
      "from",
      "global",
      "goto",
      "if",
      "implements",
      "instanceof",
      "insteadof",
      "int",
      "integer",
      "interface",
      "isset",
      "iterable",
      "list",
      "match|0",
      "mixed",
      "new",
      "never",
      "object",
      "or",
      "private",
      "protected",
      "public",
      "readonly",
      "real",
      "return",
      "string",
      "switch",
      "throw",
      "trait",
      "try",
      "unset",
      "use",
      "var",
      "void",
      "while",
      "xor",
      "yield",
    ],
    w = [
      "Error|0",
      "AppendIterator",
      "ArgumentCountError",
      "ArithmeticError",
      "ArrayIterator",
      "ArrayObject",
      "AssertionError",
      "BadFunctionCallException",
      "BadMethodCallException",
      "CachingIterator",
      "CallbackFilterIterator",
      "CompileError",
      "Countable",
      "DirectoryIterator",
      "DivisionByZeroError",
      "DomainException",
      "EmptyIterator",
      "ErrorException",
      "Exception",
      "FilesystemIterator",
      "FilterIterator",
      "GlobIterator",
      "InfiniteIterator",
      "InvalidArgumentException",
      "IteratorIterator",
      "LengthException",
      "LimitIterator",
      "LogicException",
      "MultipleIterator",
      "NoRewindIterator",
      "OutOfBoundsException",
      "OutOfRangeException",
      "OuterIterator",
      "OverflowException",
      "ParentIterator",
      "ParseError",
      "RangeException",
      "RecursiveArrayIterator",
      "RecursiveCachingIterator",
      "RecursiveCallbackFilterIterator",
      "RecursiveDirectoryIterator",
      "RecursiveFilterIterator",
      "RecursiveIterator",
      "RecursiveIteratorIterator",
      "RecursiveRegexIterator",
      "RecursiveTreeIterator",
      "RegexIterator",
      "RuntimeException",
      "SeekableIterator",
      "SplDoublyLinkedList",
      "SplFileInfo",
      "SplFileObject",
      "SplFixedArray",
      "SplHeap",
      "SplMaxHeap",
      "SplMinHeap",
      "SplObjectStorage",
      "SplObserver",
      "SplPriorityQueue",
      "SplQueue",
      "SplStack",
      "SplSubject",
      "SplTempFileObject",
      "TypeError",
      "UnderflowException",
      "UnexpectedValueException",
      "UnhandledMatchError",
      "ArrayAccess",
      "BackedEnum",
      "Closure",
      "Fiber",
      "Generator",
      "Iterator",
      "IteratorAggregate",
      "Serializable",
      "Stringable",
      "Throwable",
      "Traversable",
      "UnitEnum",
      "WeakReference",
      "WeakMap",
      "Directory",
      "__PHP_Incomplete_Class",
      "parent",
      "php_user_filter",
      "self",
      "static",
      "stdClass",
    ],
    S = {
      keyword: y,
      literal: ((_) => {
        let T = [];
        return (
          _.forEach((m) => {
            if ((T.push(m), m.toLowerCase() === m)) T.push(m.toUpperCase());
            else T.push(m.toLowerCase());
          }),
          T
        );
      })(b),
      built_in: w,
    },
    O = (_) => _.map((T) => T.replace(/\|\d+$/, "")),
    I = {
      variants: [
        {
          match: [
            /new/,
            t.concat(
              `[ 	
]`,
              "+",
            ),
            t.concat("(?!", O(w).join("\\b|"), "\\b)"),
            i,
          ],
          scope: { 1: "keyword", 4: "title.class" },
        },
      ],
    },
    z = t.concat(r, "\\b(?!\\()"),
    H = {
      variants: [
        {
          match: [t.concat(/::/, t.lookahead(/(?!class\b)/)), z],
          scope: { 2: "variable.constant" },
        },
        { match: [/::/, /class/], scope: { 2: "variable.language" } },
        {
          match: [i, t.concat(/::/, t.lookahead(/(?!class\b)/)), z],
          scope: { 1: "title.class", 3: "variable.constant" },
        },
        {
          match: [i, t.concat("::", t.lookahead(/(?!class\b)/))],
          scope: { 1: "title.class" },
        },
        {
          match: [i, /::/, /class/],
          scope: { 1: "title.class", 3: "variable.language" },
        },
      ],
    },
    G = {
      scope: "attr",
      match: t.concat(r, t.lookahead(":"), t.lookahead(/(?!::)/)),
    },
    D = {
      relevance: 0,
      begin: /\(/,
      end: /\)/,
      keywords: S,
      contains: [
        G,
        a,
        H,
        e.C_BLOCK_COMMENT_MODE,
        e.C_LINE_COMMENT_MODE,
        e.HASH_COMMENT_MODE,
        h,
        g,
        I,
      ],
    },
    X = {
      relevance: 0,
      match: [
        /\b/,
        t.concat(
          "(?!fn\\b|function\\b|",
          O(y).join("\\b|"),
          "|",
          O(w).join("\\b|"),
          "\\b)",
        ),
        r,
        t.concat(
          `[ 	
]`,
          "*",
        ),
        t.lookahead(/(?=\()/),
      ],
      scope: { 3: "title.function.invoke" },
      contains: [D],
    };
  D.contains.push(X);
  let q = [
      G,
      H,
      e.C_BLOCK_COMMENT_MODE,
      e.C_LINE_COMMENT_MODE,
      e.HASH_COMMENT_MODE,
      h,
      g,
      I,
    ],
    J = {
      begin: t.concat(/#\[\s*\\?/, t.either(i, o)),
      beginScope: "meta",
      end: /]/,
      endScope: "meta",
      keywords: { literal: b, keyword: ["new", "array"] },
      contains: [
        {
          begin: /\[/,
          end: /]/,
          keywords: { literal: b, keyword: ["new", "array"] },
          contains: ["self", ...q],
        },
        ...q,
        { scope: "meta", variants: [{ match: i }, { match: o }] },
      ],
    };
  return {
    case_insensitive: !1,
    keywords: S,
    contains: [
      J,
      e.HASH_COMMENT_MODE,
      e.COMMENT("//", "$"),
      e.COMMENT("/\\*", "\\*/", {
        contains: [{ scope: "doctag", match: "@[A-Za-z]+" }],
      }),
      {
        match: /__halt_compiler\(\);/,
        keywords: "__halt_compiler",
        starts: {
          scope: "comment",
          end: e.MATCH_NOTHING_RE,
          contains: [{ match: /\?>/, scope: "meta", endsParent: !0 }],
        },
      },
      s,
      { scope: "variable.language", match: /\$this\b/ },
      a,
      X,
      H,
      {
        match: [/const/, /\s/, r],
        scope: { 1: "keyword", 3: "variable.constant" },
      },
      I,
      {
        scope: "function",
        relevance: 0,
        beginKeywords: "fn function",
        end: /[;{]/,
        excludeEnd: !0,
        illegal: "[$%\\[]",
        contains: [
          { beginKeywords: "use" },
          e.UNDERSCORE_TITLE_MODE,
          { begin: "=>", endsParent: !0 },
          {
            scope: "params",
            begin: "\\(",
            end: "\\)",
            excludeBegin: !0,
            excludeEnd: !0,
            keywords: S,
            contains: [
              "self",
              J,
              a,
              H,
              e.C_BLOCK_COMMENT_MODE,
              e.C_LINE_COMMENT_MODE,
              e.HASH_COMMENT_MODE,
              h,
              g,
            ],
          },
        ],
      },
      {
        scope: "class",
        variants: [
          { beginKeywords: "enum", illegal: /[($"]/ },
          { beginKeywords: "class interface trait", illegal: /[:($"]/ },
        ],
        relevance: 0,
        end: /\{/,
        excludeEnd: !0,
        contains: [
          { beginKeywords: "extends implements" },
          e.UNDERSCORE_TITLE_MODE,
        ],
      },
      {
        beginKeywords: "namespace",
        relevance: 0,
        end: ";",
        illegal: /[.']/,
        contains: [
          e.inherit(e.UNDERSCORE_TITLE_MODE, { scope: "title.class" }),
        ],
      },
      {
        beginKeywords: "use",
        relevance: 0,
        end: ";",
        contains: [
          { match: /\b(as|const|function)\b/, scope: "keyword" },
          e.UNDERSCORE_TITLE_MODE,
        ],
      },
      h,
      g,
    ],
  };
}
var dp = () => {};
function pp(e) {
  return {
    name: "PHP template",
    subLanguage: "xml",
    contains: [
      {
        begin: /<\?(php|=)?/,
        end: /\?>/,
        subLanguage: "php",
        contains: [
          { begin: "/\\*", end: "\\*/", skip: !0 },
          { begin: 'b"', end: '"', skip: !0 },
          { begin: "b'", end: "'", skip: !0 },
          e.inherit(e.APOS_STRING_MODE, {
            illegal: null,
            className: null,
            contains: null,
            skip: !0,
          }),
          e.inherit(e.QUOTE_STRING_MODE, {
            illegal: null,
            className: null,
            contains: null,
            skip: !0,
          }),
        ],
      },
    ],
  };
}
var fp = () => {};
function hp(e) {
  return {
    name: "Plain text",
    aliases: ["text", "txt"],
    disableAutodetect: !0,
  };
}
var mp = () => {};
function gp(e) {
  let t = e.regex,
    n = /[\p{XID_Start}_]\p{XID_Continue}*/u,
    r = [
      "and",
      "as",
      "assert",
      "async",
      "await",
      "break",
      "case",
      "class",
      "continue",
      "def",
      "del",
      "elif",
      "else",
      "except",
      "finally",
      "for",
      "from",
      "global",
      "if",
      "import",
      "in",
      "is",
      "lambda",
      "match",
      "nonlocal|10",
      "not",
      "or",
      "pass",
      "raise",
      "return",
      "try",
      "while",
      "with",
      "yield",
    ],
    s = {
      $pattern: /[A-Za-z]\w+|__\w+__/,
      keyword: r,
      built_in: [
        "__import__",
        "abs",
        "all",
        "any",
        "ascii",
        "bin",
        "bool",
        "breakpoint",
        "bytearray",
        "bytes",
        "callable",
        "chr",
        "classmethod",
        "compile",
        "complex",
        "delattr",
        "dict",
        "dir",
        "divmod",
        "enumerate",
        "eval",
        "exec",
        "filter",
        "float",
        "format",
        "frozenset",
        "getattr",
        "globals",
        "hasattr",
        "hash",
        "help",
        "hex",
        "id",
        "input",
        "int",
        "isinstance",
        "issubclass",
        "iter",
        "len",
        "list",
        "locals",
        "map",
        "max",
        "memoryview",
        "min",
        "next",
        "object",
        "oct",
        "open",
        "ord",
        "pow",
        "print",
        "property",
        "range",
        "repr",
        "reversed",
        "round",
        "set",
        "setattr",
        "slice",
        "sorted",
        "staticmethod",
        "str",
        "sum",
        "super",
        "tuple",
        "type",
        "vars",
        "zip",
      ],
      literal: [
        "__debug__",
        "Ellipsis",
        "False",
        "None",
        "NotImplemented",
        "True",
      ],
      type: [
        "Any",
        "Callable",
        "Coroutine",
        "Dict",
        "List",
        "Literal",
        "Generic",
        "Optional",
        "Sequence",
        "Set",
        "Tuple",
        "Type",
        "Union",
      ],
    },
    l = { className: "meta", begin: /^(>>>|\.\.\.) / },
    c = {
      className: "subst",
      begin: /\{/,
      end: /\}/,
      keywords: s,
      illegal: /#/,
    },
    u = { begin: /\{\{/, relevance: 0 },
    d = {
      className: "string",
      contains: [e.BACKSLASH_ESCAPE],
      variants: [
        {
          begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,
          end: /'''/,
          contains: [e.BACKSLASH_ESCAPE, l],
          relevance: 10,
        },
        {
          begin: /([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,
          end: /"""/,
          contains: [e.BACKSLASH_ESCAPE, l],
          relevance: 10,
        },
        {
          begin: /([fF][rR]|[rR][fF]|[fF])'''/,
          end: /'''/,
          contains: [e.BACKSLASH_ESCAPE, l, u, c],
        },
        {
          begin: /([fF][rR]|[rR][fF]|[fF])"""/,
          end: /"""/,
          contains: [e.BACKSLASH_ESCAPE, l, u, c],
        },
        { begin: /([uU]|[rR])'/, end: /'/, relevance: 10 },
        { begin: /([uU]|[rR])"/, end: /"/, relevance: 10 },
        { begin: /([bB]|[bB][rR]|[rR][bB])'/, end: /'/ },
        { begin: /([bB]|[bB][rR]|[rR][bB])"/, end: /"/ },
        {
          begin: /([fF][rR]|[rR][fF]|[fF])'/,
          end: /'/,
          contains: [e.BACKSLASH_ESCAPE, u, c],
        },
        {
          begin: /([fF][rR]|[rR][fF]|[fF])"/,
          end: /"/,
          contains: [e.BACKSLASH_ESCAPE, u, c],
        },
        e.APOS_STRING_MODE,
        e.QUOTE_STRING_MODE,
      ],
    },
    f = "[0-9](_?[0-9])*",
    p = "(\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.",
    h = `\\b|${r.join("|")}`,
    g = {
      className: "number",
      relevance: 0,
      variants: [
        {
          begin: `(\\b([0-9](_?[0-9])*)|((\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.))[eE][+-]?([0-9](_?[0-9])*)[jJ]?(?=${h})`,
        },
        {
          begin:
            "((\\b([0-9](_?[0-9])*))?\\.([0-9](_?[0-9])*)|\\b([0-9](_?[0-9])*)\\.)[jJ]?",
        },
        { begin: `\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${h})` },
        { begin: `\\b0[bB](_?[01])+[lL]?(?=${h})` },
        { begin: `\\b0[oO](_?[0-7])+[lL]?(?=${h})` },
        { begin: `\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${h})` },
        { begin: `\\b([0-9](_?[0-9])*)[jJ](?=${h})` },
      ],
    },
    b = {
      className: "comment",
      begin: t.lookahead(/# type:/),
      end: /$/,
      keywords: s,
      contains: [
        { begin: /# type:/ },
        { begin: /#/, end: /\b\B/, endsWithParent: !0 },
      ],
    },
    y = {
      className: "params",
      variants: [
        { className: "", begin: /\(\s*\)/, skip: !0 },
        {
          begin: /\(/,
          end: /\)/,
          excludeBegin: !0,
          excludeEnd: !0,
          keywords: s,
          contains: ["self", l, g, d, e.HASH_COMMENT_MODE],
        },
      ],
    };
  return (
    (c.contains = [d, g, l]),
    {
      name: "Python",
      aliases: ["py", "gyp", "ipython"],
      unicodeRegex: !0,
      keywords: s,
      illegal: /(<\/|\?)|=>/,
      contains: [
        l,
        g,
        { scope: "variable.language", match: /\bself\b/ },
        { beginKeywords: "if", relevance: 0 },
        { match: /\bor\b/, scope: "keyword" },
        d,
        b,
        e.HASH_COMMENT_MODE,
        {
          match: [/\bdef/, /\s+/, n],
          scope: { 1: "keyword", 3: "title.function" },
          contains: [y],
        },
        {
          variants: [
            { match: [/\bclass/, /\s+/, n, /\s*/, /\(\s*/, n, /\s*\)/] },
            { match: [/\bclass/, /\s+/, n] },
          ],
          scope: { 1: "keyword", 3: "title.class", 6: "title.class.inherited" },
        },
        {
          className: "meta",
          begin: /^[\t ]*@/,
          end: /(?=#)|$/,
          contains: [g, y, d],
        },
      ],
    }
  );
}
var bp = () => {};
function yp(e) {
  return {
    aliases: ["pycon"],
    contains: [
      {
        className: "meta.prompt",
        starts: { end: / |$/, starts: { end: "$", subLanguage: "python" } },
        variants: [{ begin: /^>>>(?=[ ]|$)/ }, { begin: /^\.\.\.(?=[ ]|$)/ }],
      },
    ],
  };
}
var _p = () => {};
function Ep(e) {
  let t = e.regex,
    n = /(?:(?:[a-zA-Z]|\.[._a-zA-Z])[._a-zA-Z0-9]*)|\.(?!\d)/,
    r = t.either(
      /0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*[pP][+-]?\d+i?/,
      /0[xX][0-9a-fA-F]+(?:[pP][+-]?\d+)?[Li]?/,
      /(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?[Li]?/,
    ),
    i = /[=!<>:]=|\|\||&&|:::?|<-|<<-|->>|->|\|>|[-+*\/?!$&|:<=>@^~]|\*\*/,
    o = t.either(/[()]/, /[{}]/, /\[\[/, /[[\]]/, /\\/, /,/);
  return {
    name: "R",
    keywords: {
      $pattern: n,
      keyword: "function if in break next repeat else for while",
      literal:
        "NULL NA TRUE FALSE Inf NaN NA_integer_|10 NA_real_|10 NA_character_|10 NA_complex_|10",
      built_in:
        "LETTERS letters month.abb month.name pi T F abs acos acosh all any anyNA Arg as.call as.character as.complex as.double as.environment as.integer as.logical as.null.default as.numeric as.raw asin asinh atan atanh attr attributes baseenv browser c call ceiling class Conj cos cosh cospi cummax cummin cumprod cumsum digamma dim dimnames emptyenv exp expression floor forceAndCall gamma gc.time globalenv Im interactive invisible is.array is.atomic is.call is.character is.complex is.double is.environment is.expression is.finite is.function is.infinite is.integer is.language is.list is.logical is.matrix is.na is.name is.nan is.null is.numeric is.object is.pairlist is.raw is.recursive is.single is.symbol lazyLoadDBfetch length lgamma list log max min missing Mod names nargs nzchar oldClass on.exit pos.to.env proc.time prod quote range Re rep retracemem return round seq_along seq_len seq.int sign signif sin sinh sinpi sqrt standardGeneric substitute sum switch tan tanh tanpi tracemem trigamma trunc unclass untracemem UseMethod xtfrm",
    },
    contains: [
      e.COMMENT(/#'/, /$/, {
        contains: [
          {
            scope: "doctag",
            match: /@examples/,
            starts: {
              end: t.lookahead(t.either(/\n^#'\s*(?=@[a-zA-Z]+)/, /\n^(?!#')/)),
              endsParent: !0,
            },
          },
          {
            scope: "doctag",
            begin: "@param",
            end: /$/,
            contains: [
              {
                scope: "variable",
                variants: [{ match: n }, { match: /`(?:\\.|[^`\\])+`/ }],
                endsParent: !0,
              },
            ],
          },
          { scope: "doctag", match: /@[a-zA-Z]+/ },
          { scope: "keyword", match: /\\[a-zA-Z]+/ },
        ],
      }),
      e.HASH_COMMENT_MODE,
      {
        scope: "string",
        contains: [e.BACKSLASH_ESCAPE],
        variants: [
          e.END_SAME_AS_BEGIN({ begin: /[rR]"(-*)\(/, end: /\)(-*)"/ }),
          e.END_SAME_AS_BEGIN({ begin: /[rR]"(-*)\{/, end: /\}(-*)"/ }),
          e.END_SAME_AS_BEGIN({ begin: /[rR]"(-*)\[/, end: /\](-*)"/ }),
          e.END_SAME_AS_BEGIN({ begin: /[rR]'(-*)\(/, end: /\)(-*)'/ }),
          e.END_SAME_AS_BEGIN({ begin: /[rR]'(-*)\{/, end: /\}(-*)'/ }),
          e.END_SAME_AS_BEGIN({ begin: /[rR]'(-*)\[/, end: /\](-*)'/ }),
          { begin: '"', end: '"', relevance: 0 },
          { begin: "'", end: "'", relevance: 0 },
        ],
      },
      {
        relevance: 0,
        variants: [
          { scope: { 1: "operator", 2: "number" }, match: [i, r] },
          { scope: { 1: "operator", 2: "number" }, match: [/%[^%]*%/, r] },
          { scope: { 1: "punctuation", 2: "number" }, match: [o, r] },
          { scope: { 2: "number" }, match: [/[^a-zA-Z0-9._]|^/, r] },
        ],
      },
      { scope: { 3: "operator" }, match: [n, /\s+/, /<-/, /\s+/] },
      {
        scope: "operator",
        relevance: 0,
        variants: [{ match: i }, { match: /%[^%]*%/ }],
      },
      { scope: "punctuation", relevance: 0, match: o },
      { begin: "`", end: "`", contains: [{ begin: /\\./ }] },
    ],
  };
}
var vp = () => {};
function xp(e) {
  let t = e.regex,
    n =
      "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",
    r = t.either(/\b([A-Z]+[a-z0-9]+)+/, /\b([A-Z]+[a-z0-9]+)+[A-Z]+/),
    i = t.concat(r, /(::\w+)*/),
    a = {
      "variable.constant": ["__FILE__", "__LINE__", "__ENCODING__"],
      "variable.language": ["self", "super"],
      keyword: [
        "alias",
        "and",
        "begin",
        "BEGIN",
        "break",
        "case",
        "class",
        "defined",
        "do",
        "else",
        "elsif",
        "end",
        "END",
        "ensure",
        "for",
        "if",
        "in",
        "module",
        "next",
        "not",
        "or",
        "redo",
        "require",
        "rescue",
        "retry",
        "return",
        "then",
        "undef",
        "unless",
        "until",
        "when",
        "while",
        "yield",
        ...[
          "include",
          "extend",
          "prepend",
          "public",
          "private",
          "protected",
          "raise",
          "throw",
        ],
      ],
      built_in: [
        "proc",
        "lambda",
        "attr_accessor",
        "attr_reader",
        "attr_writer",
        "define_method",
        "private_constant",
        "module_function",
      ],
      literal: ["true", "false", "nil"],
    },
    s = { className: "doctag", begin: "@[A-Za-z]+" },
    l = { begin: "#<", end: ">" },
    c = [
      e.COMMENT("#", "$", { contains: [s] }),
      e.COMMENT("^=begin", "^=end", { contains: [s], relevance: 10 }),
      e.COMMENT("^__END__", e.MATCH_NOTHING_RE),
    ],
    u = { className: "subst", begin: /#\{/, end: /\}/, keywords: a },
    d = {
      className: "string",
      contains: [e.BACKSLASH_ESCAPE, u],
      variants: [
        { begin: /'/, end: /'/ },
        { begin: /"/, end: /"/ },
        { begin: /`/, end: /`/ },
        { begin: /%[qQwWx]?\(/, end: /\)/ },
        { begin: /%[qQwWx]?\[/, end: /\]/ },
        { begin: /%[qQwWx]?\{/, end: /\}/ },
        { begin: /%[qQwWx]?</, end: />/ },
        { begin: /%[qQwWx]?\//, end: /\// },
        { begin: /%[qQwWx]?%/, end: /%/ },
        { begin: /%[qQwWx]?-/, end: /-/ },
        { begin: /%[qQwWx]?\|/, end: /\|/ },
        { begin: /\B\?(\\\d{1,3})/ },
        { begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/ },
        { begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/ },
        { begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/ },
        { begin: /\B\?\\(c|C-)[\x20-\x7e]/ },
        { begin: /\B\?\\?\S/ },
        {
          begin: t.concat(
            /<<[-~]?'?/,
            t.lookahead(/(\w+)(?=\W)[^\n]*\n(?:[^\n]*\n)*?\s*\1\b/),
          ),
          contains: [
            e.END_SAME_AS_BEGIN({
              begin: /(\w+)/,
              end: /(\w+)/,
              contains: [e.BACKSLASH_ESCAPE, u],
            }),
          ],
        },
      ],
    },
    f = "[1-9](_?[0-9])*|0",
    p = "[0-9](_?[0-9])*",
    h = {
      className: "number",
      relevance: 0,
      variants: [
        {
          begin:
            "\\b([1-9](_?[0-9])*|0)(\\.([0-9](_?[0-9])*))?([eE][+-]?([0-9](_?[0-9])*)|r)?i?\\b",
        },
        { begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b" },
        { begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b" },
        { begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b" },
        { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b" },
        { begin: "\\b0(_?[0-7])+r?i?\\b" },
      ],
    },
    g = {
      variants: [
        { match: /\(\)/ },
        {
          className: "params",
          begin: /\(/,
          end: /(?=\))/,
          excludeBegin: !0,
          endsParent: !0,
          keywords: a,
        },
      ],
    },
    I = [
      d,
      {
        variants: [
          { match: [/class\s+/, i, /\s+<\s+/, i] },
          { match: [/\b(class|module)\s+/, i] },
        ],
        scope: { 2: "title.class", 4: "title.class.inherited" },
        keywords: a,
      },
      {
        match: [/(include|extend)\s+/, i],
        scope: { 2: "title.class" },
        keywords: a,
      },
      { relevance: 0, match: [i, /\.new[. (]/], scope: { 1: "title.class" } },
      {
        relevance: 0,
        match: /\b[A-Z][A-Z_0-9]+\b/,
        className: "variable.constant",
      },
      { relevance: 0, match: r, scope: "title.class" },
      {
        match: [
          /def/,
          /\s+/,
          "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",
        ],
        scope: { 1: "keyword", 3: "title.function" },
        contains: [g],
      },
      { begin: e.IDENT_RE + "::" },
      {
        className: "symbol",
        begin: e.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
        relevance: 0,
      },
      {
        className: "symbol",
        begin: ":(?!\\s)",
        contains: [
          d,
          {
            begin:
              "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)",
          },
        ],
        relevance: 0,
      },
      h,
      {
        className: "variable",
        begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])",
      },
      {
        className: "params",
        begin: /\|(?!=)/,
        end: /\|/,
        excludeBegin: !0,
        excludeEnd: !0,
        relevance: 0,
        keywords: a,
      },
      {
        begin: "(" + e.RE_STARTERS_RE + "|unless)\\s*",
        keywords: "unless",
        contains: [
          {
            className: "regexp",
            contains: [e.BACKSLASH_ESCAPE, u],
            illegal: /\n/,
            variants: [
              { begin: "/", end: "/[a-z]*" },
              { begin: /%r\{/, end: /\}[a-z]*/ },
              { begin: "%r\\(", end: "\\)[a-z]*" },
              { begin: "%r!", end: "![a-z]*" },
              { begin: "%r\\[", end: "\\][a-z]*" },
            ],
          },
        ].concat(l, c),
        relevance: 0,
      },
    ].concat(l, c);
  ((u.contains = I), (g.contains = I));
  let z = "[>?]>",
    H = "[\\w#]+\\(\\w+\\):\\d+:\\d+[>*]",
    G = "(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>",
    D = [
      { begin: /^\s*=>/, starts: { end: "$", contains: I } },
      {
        className: "meta.prompt",
        begin: "^(" + z + "|" + H + "|" + G + ")(?=[ ])",
        starts: { end: "$", keywords: a, contains: I },
      },
    ];
  return (
    c.unshift(l),
    {
      name: "Ruby",
      aliases: ["rb", "gemspec", "podspec", "thor", "irb"],
      keywords: a,
      illegal: /\/\*/,
      contains: [e.SHEBANG({ binary: "ruby" })].concat(D).concat(c).concat(I),
    }
  );
}
var wp = () => {};
function Np(e) {
  let t = e.regex,
    n = /(r#)?/,
    r = t.concat(n, e.UNDERSCORE_IDENT_RE),
    i = t.concat(n, e.IDENT_RE),
    o = {
      className: "title.function.invoke",
      relevance: 0,
      begin: t.concat(
        /\b/,
        /(?!let|for|while|if|else|match\b)/,
        i,
        t.lookahead(/\s*\(/),
      ),
    },
    a = "([ui](8|16|32|64|128|size)|f(32|64))?",
    s = [
      "abstract",
      "as",
      "async",
      "await",
      "become",
      "box",
      "break",
      "const",
      "continue",
      "crate",
      "do",
      "dyn",
      "else",
      "enum",
      "extern",
      "false",
      "final",
      "fn",
      "for",
      "if",
      "impl",
      "in",
      "let",
      "loop",
      "macro",
      "match",
      "mod",
      "move",
      "mut",
      "override",
      "priv",
      "pub",
      "ref",
      "return",
      "self",
      "Self",
      "static",
      "struct",
      "super",
      "trait",
      "true",
      "try",
      "type",
      "typeof",
      "union",
      "unsafe",
      "unsized",
      "use",
      "virtual",
      "where",
      "while",
      "yield",
    ],
    l = ["true", "false", "Some", "None", "Ok", "Err"],
    c = [
      "drop ",
      "Copy",
      "Send",
      "Sized",
      "Sync",
      "Drop",
      "Fn",
      "FnMut",
      "FnOnce",
      "ToOwned",
      "Clone",
      "Debug",
      "PartialEq",
      "PartialOrd",
      "Eq",
      "Ord",
      "AsRef",
      "AsMut",
      "Into",
      "From",
      "Default",
      "Iterator",
      "Extend",
      "IntoIterator",
      "DoubleEndedIterator",
      "ExactSizeIterator",
      "SliceConcatExt",
      "ToString",
      "assert!",
      "assert_eq!",
      "bitflags!",
      "bytes!",
      "cfg!",
      "col!",
      "concat!",
      "concat_idents!",
      "debug_assert!",
      "debug_assert_eq!",
      "env!",
      "eprintln!",
      "panic!",
      "file!",
      "format!",
      "format_args!",
      "include_bytes!",
      "include_str!",
      "line!",
      "local_data_key!",
      "module_path!",
      "option_env!",
      "print!",
      "println!",
      "select!",
      "stringify!",
      "try!",
      "unimplemented!",
      "unreachable!",
      "vec!",
      "write!",
      "writeln!",
      "macro_rules!",
      "assert_ne!",
      "debug_assert_ne!",
    ],
    u = [
      "i8",
      "i16",
      "i32",
      "i64",
      "i128",
      "isize",
      "u8",
      "u16",
      "u32",
      "u64",
      "u128",
      "usize",
      "f32",
      "f64",
      "str",
      "char",
      "bool",
      "Box",
      "Option",
      "Result",
      "String",
      "Vec",
    ];
  return {
    name: "Rust",
    aliases: ["rs"],
    keywords: {
      $pattern: e.IDENT_RE + "!?",
      type: u,
      keyword: s,
      literal: l,
      built_in: c,
    },
    illegal: "</",
    contains: [
      e.C_LINE_COMMENT_MODE,
      e.COMMENT("/\\*", "\\*/", { contains: ["self"] }),
      e.inherit(e.QUOTE_STRING_MODE, { begin: /b?"/, illegal: null }),
      { className: "symbol", begin: /'[a-zA-Z_][a-zA-Z0-9_]*(?!')/ },
      {
        scope: "string",
        variants: [
          { begin: /b?r(#*)"(.|\n)*?"\1(?!#)/ },
          {
            begin: /b?'/,
            end: /'/,
            contains: [
              { scope: "char.escape", match: /\\('|\w|x\w{2}|u\w{4}|U\w{8})/ },
            ],
          },
        ],
      },
      {
        className: "number",
        variants: [
          { begin: "\\b0b([01_]+)([ui](8|16|32|64|128|size)|f(32|64))?" },
          { begin: "\\b0o([0-7_]+)([ui](8|16|32|64|128|size)|f(32|64))?" },
          {
            begin: "\\b0x([A-Fa-f0-9_]+)([ui](8|16|32|64|128|size)|f(32|64))?",
          },
          {
            begin:
              "\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)([ui](8|16|32|64|128|size)|f(32|64))?",
          },
        ],
        relevance: 0,
      },
      {
        begin: [/fn/, /\s+/, r],
        className: { 1: "keyword", 3: "title.function" },
      },
      {
        className: "meta",
        begin: "#!?\\[",
        end: "\\]",
        contains: [
          {
            className: "string",
            begin: /"/,
            end: /"/,
            contains: [e.BACKSLASH_ESCAPE],
          },
        ],
      },
      {
        begin: [/let/, /\s+/, /(?:mut\s+)?/, r],
        className: { 1: "keyword", 3: "keyword", 4: "variable" },
      },
      {
        begin: [/for/, /\s+/, r, /\s+/, /in/],
        className: { 1: "keyword", 3: "variable", 5: "keyword" },
      },
      {
        begin: [/type/, /\s+/, r],
        className: { 1: "keyword", 3: "title.class" },
      },
      {
        begin: [/(?:trait|enum|struct|union|impl|for)/, /\s+/, r],
        className: { 1: "keyword", 3: "title.class" },
      },
      {
        begin: e.IDENT_RE + "::",
        keywords: { keyword: "Self", built_in: c, type: u },
      },
      { className: "punctuation", begin: "->" },
      o,
    ],
  };
}
var kp = () => {};
function Sp(e) {
  let t = Iv(e),
    n = Bv,
    r = Pv,
    i = "@[a-z-]+",
    o = "and or not only",
    a = "[a-zA-Z-][a-zA-Z0-9_-]*",
    s = {
      className: "variable",
      begin: "(\\$[a-zA-Z-][a-zA-Z0-9_-]*)\\b",
      relevance: 0,
    };
  return {
    name: "SCSS",
    case_insensitive: !0,
    illegal: "[=/|']",
    contains: [
      e.C_LINE_COMMENT_MODE,
      e.C_BLOCK_COMMENT_MODE,
      t.CSS_NUMBER_MODE,
      { className: "selector-id", begin: "#[A-Za-z0-9_-]+", relevance: 0 },
      { className: "selector-class", begin: "\\.[A-Za-z0-9_-]+", relevance: 0 },
      t.ATTRIBUTE_SELECTOR_MODE,
      {
        className: "selector-tag",
        begin: "\\b(" + Dv.join("|") + ")\\b",
        relevance: 0,
      },
      { className: "selector-pseudo", begin: ":(" + r.join("|") + ")" },
      { className: "selector-pseudo", begin: ":(:)?(" + n.join("|") + ")" },
      s,
      { begin: /\(/, end: /\)/, contains: [t.CSS_NUMBER_MODE] },
      t.CSS_VARIABLE,
      { className: "attribute", begin: "\\b(" + Uv.join("|") + ")\\b" },
      {
        begin:
          "\\b(whitespace|wait|w-resize|visible|vertical-text|vertical-ideographic|uppercase|upper-roman|upper-alpha|underline|transparent|top|thin|thick|text|text-top|text-bottom|tb-rl|table-header-group|table-footer-group|sw-resize|super|strict|static|square|solid|small-caps|separate|se-resize|scroll|s-resize|rtl|row-resize|ridge|right|repeat|repeat-y|repeat-x|relative|progress|pointer|overline|outside|outset|oblique|nowrap|not-allowed|normal|none|nw-resize|no-repeat|no-drop|newspaper|ne-resize|n-resize|move|middle|medium|ltr|lr-tb|lowercase|lower-roman|lower-alpha|loose|list-item|line|line-through|line-edge|lighter|left|keep-all|justify|italic|inter-word|inter-ideograph|inside|inset|inline|inline-block|inherit|inactive|ideograph-space|ideograph-parenthesis|ideograph-numeric|ideograph-alpha|horizontal|hidden|help|hand|groove|fixed|ellipsis|e-resize|double|dotted|distribute|distribute-space|distribute-letter|distribute-all-lines|disc|disabled|default|decimal|dashed|crosshair|collapse|col-resize|circle|char|center|capitalize|break-word|break-all|bottom|both|bolder|bold|block|bidi-override|below|baseline|auto|always|all-scroll|absolute|table|table-cell)\\b",
      },
      {
        begin: /:/,
        end: /[;}{]/,
        relevance: 0,
        contains: [
          t.BLOCK_COMMENT,
          s,
          t.HEXCOLOR,
          t.CSS_NUMBER_MODE,
          t.UNICODE_RANGE,
          e.QUOTE_STRING_MODE,
          e.APOS_STRING_MODE,
          t.IMPORTANT,
          t.FUNCTION_DISPATCH,
        ],
      },
      {
        begin: "@(page|font-face)",
        keywords: { $pattern: "@[a-z-]+", keyword: "@page @font-face" },
      },
      {
        begin: "@",
        end: "[{;]",
        returnBegin: !0,
        keywords: {
          $pattern: /[a-z-]+/,
          keyword: "and or not only",
          attribute: Lv.join(" "),
        },
        contains: [
          { begin: "@[a-z-]+", className: "keyword" },
          { begin: /[a-z-]+(?=:)/, className: "attribute" },
          s,
          e.QUOTE_STRING_MODE,
          e.APOS_STRING_MODE,
          t.HEXCOLOR,
          t.CSS_NUMBER_MODE,
        ],
      },
      t.FUNCTION_DISPATCH,
    ],
  };
}
var Iv = (e) => ({
    IMPORTANT: { scope: "meta", begin: "!important" },
    BLOCK_COMMENT: e.C_BLOCK_COMMENT_MODE,
    HEXCOLOR: {
      scope: "number",
      begin: /#(([0-9a-fA-F]{3,4})|(([0-9a-fA-F]{2}){3,4}))\b/,
    },
    UNICODE_RANGE: {
      scope: "number",
      begin:
        /\b[Uu]\+[0-9A-Fa-f][0-9A-Fa-f?]{0,4}(-[0-9A-Fa-f][0-9A-Fa-f]{0,4})?/,
    },
    FUNCTION_DISPATCH: { className: "built_in", begin: /[\w-]+(?=\()/ },
    ATTRIBUTE_SELECTOR_MODE: {
      scope: "selector-attr",
      begin: /\[/,
      end: /\]/,
      illegal: "$",
      contains: [e.APOS_STRING_MODE, e.QUOTE_STRING_MODE],
    },
    CSS_NUMBER_MODE: {
      scope: "number",
      begin:
        e.NUMBER_RE +
        "(%|em|ex|ch|rem|vw|vh|vmin|vmax|cm|mm|in|pt|pc|px|deg|grad|rad|turn|s|ms|Hz|kHz|dpi|dpcm|dppx)?",
      relevance: 0,
    },
    CSS_VARIABLE: { className: "attr", begin: /--[A-Za-z_][A-Za-z0-9_-]*/ },
  }),
  Ov,
  Rv,
  Dv,
  Lv,
  Pv,
  Bv,
  Uv;
var Mp = v(() => {
  ((Ov = [
    "a",
    "abbr",
    "address",
    "article",
    "aside",
    "audio",
    "b",
    "blockquote",
    "body",
    "button",
    "canvas",
    "caption",
    "cite",
    "code",
    "dd",
    "del",
    "details",
    "dfn",
    "div",
    "dl",
    "dt",
    "em",
    "fieldset",
    "figcaption",
    "figure",
    "footer",
    "form",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "header",
    "hgroup",
    "html",
    "i",
    "iframe",
    "img",
    "input",
    "ins",
    "kbd",
    "label",
    "legend",
    "li",
    "main",
    "mark",
    "menu",
    "nav",
    "object",
    "ol",
    "optgroup",
    "option",
    "p",
    "picture",
    "q",
    "quote",
    "samp",
    "section",
    "select",
    "source",
    "span",
    "strong",
    "summary",
    "sup",
    "table",
    "tbody",
    "td",
    "textarea",
    "tfoot",
    "th",
    "thead",
    "time",
    "tr",
    "ul",
    "var",
    "video",
  ]),
    (Rv = [
      "defs",
      "g",
      "marker",
      "mask",
      "pattern",
      "svg",
      "switch",
      "symbol",
      "feBlend",
      "feColorMatrix",
      "feComponentTransfer",
      "feComposite",
      "feConvolveMatrix",
      "feDiffuseLighting",
      "feDisplacementMap",
      "feFlood",
      "feGaussianBlur",
      "feImage",
      "feMerge",
      "feMorphology",
      "feOffset",
      "feSpecularLighting",
      "feTile",
      "feTurbulence",
      "linearGradient",
      "radialGradient",
      "stop",
      "circle",
      "ellipse",
      "image",
      "line",
      "path",
      "polygon",
      "polyline",
      "rect",
      "text",
      "use",
      "textPath",
      "tspan",
      "foreignObject",
      "clipPath",
    ]),
    (Dv = [...Ov, ...Rv]),
    (Lv = [
      "any-hover",
      "any-pointer",
      "aspect-ratio",
      "color",
      "color-gamut",
      "color-index",
      "device-aspect-ratio",
      "device-height",
      "device-width",
      "display-mode",
      "forced-colors",
      "grid",
      "height",
      "hover",
      "inverted-colors",
      "monochrome",
      "orientation",
      "overflow-block",
      "overflow-inline",
      "pointer",
      "prefers-color-scheme",
      "prefers-contrast",
      "prefers-reduced-motion",
      "prefers-reduced-transparency",
      "resolution",
      "scan",
      "scripting",
      "update",
      "width",
      "min-width",
      "max-width",
      "min-height",
      "max-height",
    ]
      .sort()
      .reverse()),
    (Pv = [
      "active",
      "any-link",
      "blank",
      "checked",
      "current",
      "default",
      "defined",
      "dir",
      "disabled",
      "drop",
      "empty",
      "enabled",
      "first",
      "first-child",
      "first-of-type",
      "fullscreen",
      "future",
      "focus",
      "focus-visible",
      "focus-within",
      "has",
      "host",
      "host-context",
      "hover",
      "indeterminate",
      "in-range",
      "invalid",
      "is",
      "lang",
      "last-child",
      "last-of-type",
      "left",
      "link",
      "local-link",
      "not",
      "nth-child",
      "nth-col",
      "nth-last-child",
      "nth-last-col",
      "nth-last-of-type",
      "nth-of-type",
      "only-child",
      "only-of-type",
      "optional",
      "out-of-range",
      "past",
      "placeholder-shown",
      "read-only",
      "read-write",
      "required",
      "right",
      "root",
      "scope",
      "target",
      "target-within",
      "user-invalid",
      "valid",
      "visited",
      "where",
    ]
      .sort()
      .reverse()),
    (Bv = [
      "after",
      "backdrop",
      "before",
      "cue",
      "cue-region",
      "first-letter",
      "first-line",
      "grammar-error",
      "marker",
      "part",
      "placeholder",
      "selection",
      "slotted",
      "spelling-error",
    ]
      .sort()
      .reverse()),
    (Uv = [
      "accent-color",
      "align-content",
      "align-items",
      "align-self",
      "alignment-baseline",
      "all",
      "anchor-name",
      "animation",
      "animation-composition",
      "animation-delay",
      "animation-direction",
      "animation-duration",
      "animation-fill-mode",
      "animation-iteration-count",
      "animation-name",
      "animation-play-state",
      "animation-range",
      "animation-range-end",
      "animation-range-start",
      "animation-timeline",
      "animation-timing-function",
      "appearance",
      "aspect-ratio",
      "backdrop-filter",
      "backface-visibility",
      "background",
      "background-attachment",
      "background-blend-mode",
      "background-clip",
      "background-color",
      "background-image",
      "background-origin",
      "background-position",
      "background-position-x",
      "background-position-y",
      "background-repeat",
      "background-size",
      "baseline-shift",
      "block-size",
      "border",
      "border-block",
      "border-block-color",
      "border-block-end",
      "border-block-end-color",
      "border-block-end-style",
      "border-block-end-width",
      "border-block-start",
      "border-block-start-color",
      "border-block-start-style",
      "border-block-start-width",
      "border-block-style",
      "border-block-width",
      "border-bottom",
      "border-bottom-color",
      "border-bottom-left-radius",
      "border-bottom-right-radius",
      "border-bottom-style",
      "border-bottom-width",
      "border-collapse",
      "border-color",
      "border-end-end-radius",
      "border-end-start-radius",
      "border-image",
      "border-image-outset",
      "border-image-repeat",
      "border-image-slice",
      "border-image-source",
      "border-image-width",
      "border-inline",
      "border-inline-color",
      "border-inline-end",
      "border-inline-end-color",
      "border-inline-end-style",
      "border-inline-end-width",
      "border-inline-start",
      "border-inline-start-color",
      "border-inline-start-style",
      "border-inline-start-width",
      "border-inline-style",
      "border-inline-width",
      "border-left",
      "border-left-color",
      "border-left-style",
      "border-left-width",
      "border-radius",
      "border-right",
      "border-right-color",
      "border-right-style",
      "border-right-width",
      "border-spacing",
      "border-start-end-radius",
      "border-start-start-radius",
      "border-style",
      "border-top",
      "border-top-color",
      "border-top-left-radius",
      "border-top-right-radius",
      "border-top-style",
      "border-top-width",
      "border-width",
      "bottom",
      "box-align",
      "box-decoration-break",
      "box-direction",
      "box-flex",
      "box-flex-group",
      "box-lines",
      "box-ordinal-group",
      "box-orient",
      "box-pack",
      "box-shadow",
      "box-sizing",
      "break-after",
      "break-before",
      "break-inside",
      "caption-side",
      "caret-color",
      "clear",
      "clip",
      "clip-path",
      "clip-rule",
      "color",
      "color-interpolation",
      "color-interpolation-filters",
      "color-profile",
      "color-rendering",
      "color-scheme",
      "column-count",
      "column-fill",
      "column-gap",
      "column-rule",
      "column-rule-color",
      "column-rule-style",
      "column-rule-width",
      "column-span",
      "column-width",
      "columns",
      "contain",
      "contain-intrinsic-block-size",
      "contain-intrinsic-height",
      "contain-intrinsic-inline-size",
      "contain-intrinsic-size",
      "contain-intrinsic-width",
      "container",
      "container-name",
      "container-type",
      "content",
      "content-visibility",
      "counter-increment",
      "counter-reset",
      "counter-set",
      "cue",
      "cue-after",
      "cue-before",
      "cursor",
      "cx",
      "cy",
      "direction",
      "display",
      "dominant-baseline",
      "empty-cells",
      "enable-background",
      "field-sizing",
      "fill",
      "fill-opacity",
      "fill-rule",
      "filter",
      "flex",
      "flex-basis",
      "flex-direction",
      "flex-flow",
      "flex-grow",
      "flex-shrink",
      "flex-wrap",
      "float",
      "flood-color",
      "flood-opacity",
      "flow",
      "font",
      "font-display",
      "font-family",
      "font-feature-settings",
      "font-kerning",
      "font-language-override",
      "font-optical-sizing",
      "font-palette",
      "font-size",
      "font-size-adjust",
      "font-smooth",
      "font-smoothing",
      "font-stretch",
      "font-style",
      "font-synthesis",
      "font-synthesis-position",
      "font-synthesis-small-caps",
      "font-synthesis-style",
      "font-synthesis-weight",
      "font-variant",
      "font-variant-alternates",
      "font-variant-caps",
      "font-variant-east-asian",
      "font-variant-emoji",
      "font-variant-ligatures",
      "font-variant-numeric",
      "font-variant-position",
      "font-variation-settings",
      "font-weight",
      "forced-color-adjust",
      "gap",
      "glyph-orientation-horizontal",
      "glyph-orientation-vertical",
      "grid",
      "grid-area",
      "grid-auto-columns",
      "grid-auto-flow",
      "grid-auto-rows",
      "grid-column",
      "grid-column-end",
      "grid-column-start",
      "grid-gap",
      "grid-row",
      "grid-row-end",
      "grid-row-start",
      "grid-template",
      "grid-template-areas",
      "grid-template-columns",
      "grid-template-rows",
      "hanging-punctuation",
      "height",
      "hyphenate-character",
      "hyphenate-limit-chars",
      "hyphens",
      "icon",
      "image-orientation",
      "image-rendering",
      "image-resolution",
      "ime-mode",
      "initial-letter",
      "initial-letter-align",
      "inline-size",
      "inset",
      "inset-area",
      "inset-block",
      "inset-block-end",
      "inset-block-start",
      "inset-inline",
      "inset-inline-end",
      "inset-inline-start",
      "isolation",
      "justify-content",
      "justify-items",
      "justify-self",
      "kerning",
      "left",
      "letter-spacing",
      "lighting-color",
      "line-break",
      "line-height",
      "line-height-step",
      "list-style",
      "list-style-image",
      "list-style-position",
      "list-style-type",
      "margin",
      "margin-block",
      "margin-block-end",
      "margin-block-start",
      "margin-bottom",
      "margin-inline",
      "margin-inline-end",
      "margin-inline-start",
      "margin-left",
      "margin-right",
      "margin-top",
      "margin-trim",
      "marker",
      "marker-end",
      "marker-mid",
      "marker-start",
      "marks",
      "mask",
      "mask-border",
      "mask-border-mode",
      "mask-border-outset",
      "mask-border-repeat",
      "mask-border-slice",
      "mask-border-source",
      "mask-border-width",
      "mask-clip",
      "mask-composite",
      "mask-image",
      "mask-mode",
      "mask-origin",
      "mask-position",
      "mask-repeat",
      "mask-size",
      "mask-type",
      "masonry-auto-flow",
      "math-depth",
      "math-shift",
      "math-style",
      "max-block-size",
      "max-height",
      "max-inline-size",
      "max-width",
      "min-block-size",
      "min-height",
      "min-inline-size",
      "min-width",
      "mix-blend-mode",
      "nav-down",
      "nav-index",
      "nav-left",
      "nav-right",
      "nav-up",
      "none",
      "normal",
      "object-fit",
      "object-position",
      "offset",
      "offset-anchor",
      "offset-distance",
      "offset-path",
      "offset-position",
      "offset-rotate",
      "opacity",
      "order",
      "orphans",
      "outline",
      "outline-color",
      "outline-offset",
      "outline-style",
      "outline-width",
      "overflow",
      "overflow-anchor",
      "overflow-block",
      "overflow-clip-margin",
      "overflow-inline",
      "overflow-wrap",
      "overflow-x",
      "overflow-y",
      "overlay",
      "overscroll-behavior",
      "overscroll-behavior-block",
      "overscroll-behavior-inline",
      "overscroll-behavior-x",
      "overscroll-behavior-y",
      "padding",
      "padding-block",
      "padding-block-end",
      "padding-block-start",
      "padding-bottom",
      "padding-inline",
      "padding-inline-end",
      "padding-inline-start",
      "padding-left",
      "padding-right",
      "padding-top",
      "page",
      "page-break-after",
      "page-break-before",
      "page-break-inside",
      "paint-order",
      "pause",
      "pause-after",
      "pause-before",
      "perspective",
      "perspective-origin",
      "place-content",
      "place-items",
      "place-self",
      "pointer-events",
      "position",
      "position-anchor",
      "position-visibility",
      "print-color-adjust",
      "quotes",
      "r",
      "resize",
      "rest",
      "rest-after",
      "rest-before",
      "right",
      "rotate",
      "row-gap",
      "ruby-align",
      "ruby-position",
      "scale",
      "scroll-behavior",
      "scroll-margin",
      "scroll-margin-block",
      "scroll-margin-block-end",
      "scroll-margin-block-start",
      "scroll-margin-bottom",
      "scroll-margin-inline",
      "scroll-margin-inline-end",
      "scroll-margin-inline-start",
      "scroll-margin-left",
      "scroll-margin-right",
      "scroll-margin-top",
      "scroll-padding",
      "scroll-padding-block",
      "scroll-padding-block-end",
      "scroll-padding-block-start",
      "scroll-padding-bottom",
      "scroll-padding-inline",
      "scroll-padding-inline-end",
      "scroll-padding-inline-start",
      "scroll-padding-left",
      "scroll-padding-right",
      "scroll-padding-top",
      "scroll-snap-align",
      "scroll-snap-stop",
      "scroll-snap-type",
      "scroll-timeline",
      "scroll-timeline-axis",
      "scroll-timeline-name",
      "scrollbar-color",
      "scrollbar-gutter",
      "scrollbar-width",
      "shape-image-threshold",
      "shape-margin",
      "shape-outside",
      "shape-rendering",
      "speak",
      "speak-as",
      "src",
      "stop-color",
      "stop-opacity",
      "stroke",
      "stroke-dasharray",
      "stroke-dashoffset",
      "stroke-linecap",
      "stroke-linejoin",
      "stroke-miterlimit",
      "stroke-opacity",
      "stroke-width",
      "tab-size",
      "table-layout",
      "text-align",
      "text-align-all",
      "text-align-last",
      "text-anchor",
      "text-combine-upright",
      "text-decoration",
      "text-decoration-color",
      "text-decoration-line",
      "text-decoration-skip",
      "text-decoration-skip-ink",
      "text-decoration-style",
      "text-decoration-thickness",
      "text-emphasis",
      "text-emphasis-color",
      "text-emphasis-position",
      "text-emphasis-style",
      "text-indent",
      "text-justify",
      "text-orientation",
      "text-overflow",
      "text-rendering",
      "text-shadow",
      "text-size-adjust",
      "text-transform",
      "text-underline-offset",
      "text-underline-position",
      "text-wrap",
      "text-wrap-mode",
      "text-wrap-style",
      "timeline-scope",
      "top",
      "touch-action",
      "transform",
      "transform-box",
      "transform-origin",
      "transform-style",
      "transition",
      "transition-behavior",
      "transition-delay",
      "transition-duration",
      "transition-property",
      "transition-timing-function",
      "translate",
      "unicode-bidi",
      "unicode-range",
      "user-modify",
      "user-select",
      "vector-effect",
      "vertical-align",
      "view-timeline",
      "view-timeline-axis",
      "view-timeline-inset",
      "view-timeline-name",
      "view-transition-name",
      "visibility",
      "voice-balance",
      "voice-duration",
      "voice-family",
      "voice-pitch",
      "voice-range",
      "voice-rate",
      "voice-stress",
      "voice-volume",
      "white-space",
      "white-space-collapse",
      "widows",
      "width",
      "will-change",
      "word-break",
      "word-spacing",
      "word-wrap",
      "writing-mode",
      "x",
      "y",
      "z-index",
      "zoom",
    ]
      .sort()
      .reverse()));
});
function Tp(e) {
  return {
    name: "Shell Session",
    aliases: ["console", "shellsession"],
    contains: [
      {
        className: "meta.prompt",
        begin: /^\s{0,3}[/~\w\d[\]()@-]*[>%$#][ ]?/,
        starts: { end: /[^\\](?=\s*$)/, subLanguage: "bash" },
      },
    ],
  };
}
var Ap = () => {};
function Cp(e) {
  let t = e.regex,
    n = e.COMMENT("--", "$"),
    r = {
      scope: "string",
      variants: [{ begin: /'/, end: /'/, contains: [{ match: /''/ }] }],
    },
    i = { begin: /"/, end: /"/, contains: [{ match: /""/ }] },
    o = ["true", "false", "unknown"],
    a = [
      "double precision",
      "large object",
      "with timezone",
      "without timezone",
    ],
    s = [
      "bigint",
      "binary",
      "blob",
      "boolean",
      "char",
      "character",
      "clob",
      "date",
      "dec",
      "decfloat",
      "decimal",
      "float",
      "int",
      "integer",
      "interval",
      "nchar",
      "nclob",
      "national",
      "numeric",
      "real",
      "row",
      "smallint",
      "time",
      "timestamp",
      "varchar",
      "varying",
      "varbinary",
    ],
    l = ["add", "asc", "collation", "desc", "final", "first", "last", "view"],
    c = [
      "abs",
      "acos",
      "all",
      "allocate",
      "alter",
      "and",
      "any",
      "are",
      "array",
      "array_agg",
      "array_max_cardinality",
      "as",
      "asensitive",
      "asin",
      "asymmetric",
      "at",
      "atan",
      "atomic",
      "authorization",
      "avg",
      "begin",
      "begin_frame",
      "begin_partition",
      "between",
      "bigint",
      "binary",
      "blob",
      "boolean",
      "both",
      "by",
      "call",
      "called",
      "cardinality",
      "cascaded",
      "case",
      "cast",
      "ceil",
      "ceiling",
      "char",
      "char_length",
      "character",
      "character_length",
      "check",
      "classifier",
      "clob",
      "close",
      "coalesce",
      "collate",
      "collect",
      "column",
      "commit",
      "condition",
      "connect",
      "constraint",
      "contains",
      "convert",
      "copy",
      "corr",
      "corresponding",
      "cos",
      "cosh",
      "count",
      "covar_pop",
      "covar_samp",
      "create",
      "cross",
      "cube",
      "cume_dist",
      "current",
      "current_catalog",
      "current_date",
      "current_default_transform_group",
      "current_path",
      "current_role",
      "current_row",
      "current_schema",
      "current_time",
      "current_timestamp",
      "current_path",
      "current_role",
      "current_transform_group_for_type",
      "current_user",
      "cursor",
      "cycle",
      "date",
      "day",
      "deallocate",
      "dec",
      "decimal",
      "decfloat",
      "declare",
      "default",
      "define",
      "delete",
      "dense_rank",
      "deref",
      "describe",
      "deterministic",
      "disconnect",
      "distinct",
      "double",
      "drop",
      "dynamic",
      "each",
      "element",
      "else",
      "empty",
      "end",
      "end_frame",
      "end_partition",
      "end-exec",
      "equals",
      "escape",
      "every",
      "except",
      "exec",
      "execute",
      "exists",
      "exp",
      "external",
      "extract",
      "false",
      "fetch",
      "filter",
      "first_value",
      "float",
      "floor",
      "for",
      "foreign",
      "frame_row",
      "free",
      "from",
      "full",
      "function",
      "fusion",
      "get",
      "global",
      "grant",
      "group",
      "grouping",
      "groups",
      "having",
      "hold",
      "hour",
      "identity",
      "in",
      "indicator",
      "initial",
      "inner",
      "inout",
      "insensitive",
      "insert",
      "int",
      "integer",
      "intersect",
      "intersection",
      "interval",
      "into",
      "is",
      "join",
      "json_array",
      "json_arrayagg",
      "json_exists",
      "json_object",
      "json_objectagg",
      "json_query",
      "json_table",
      "json_table_primitive",
      "json_value",
      "lag",
      "language",
      "large",
      "last_value",
      "lateral",
      "lead",
      "leading",
      "left",
      "like",
      "like_regex",
      "listagg",
      "ln",
      "local",
      "localtime",
      "localtimestamp",
      "log",
      "log10",
      "lower",
      "match",
      "match_number",
      "match_recognize",
      "matches",
      "max",
      "member",
      "merge",
      "method",
      "min",
      "minute",
      "mod",
      "modifies",
      "module",
      "month",
      "multiset",
      "national",
      "natural",
      "nchar",
      "nclob",
      "new",
      "no",
      "none",
      "normalize",
      "not",
      "nth_value",
      "ntile",
      "null",
      "nullif",
      "numeric",
      "octet_length",
      "occurrences_regex",
      "of",
      "offset",
      "old",
      "omit",
      "on",
      "one",
      "only",
      "open",
      "or",
      "order",
      "out",
      "outer",
      "over",
      "overlaps",
      "overlay",
      "parameter",
      "partition",
      "pattern",
      "per",
      "percent",
      "percent_rank",
      "percentile_cont",
      "percentile_disc",
      "period",
      "portion",
      "position",
      "position_regex",
      "power",
      "precedes",
      "precision",
      "prepare",
      "primary",
      "procedure",
      "ptf",
      "range",
      "rank",
      "reads",
      "real",
      "recursive",
      "ref",
      "references",
      "referencing",
      "regr_avgx",
      "regr_avgy",
      "regr_count",
      "regr_intercept",
      "regr_r2",
      "regr_slope",
      "regr_sxx",
      "regr_sxy",
      "regr_syy",
      "release",
      "result",
      "return",
      "returns",
      "revoke",
      "right",
      "rollback",
      "rollup",
      "row",
      "row_number",
      "rows",
      "running",
      "savepoint",
      "scope",
      "scroll",
      "search",
      "second",
      "seek",
      "select",
      "sensitive",
      "session_user",
      "set",
      "show",
      "similar",
      "sin",
      "sinh",
      "skip",
      "smallint",
      "some",
      "specific",
      "specifictype",
      "sql",
      "sqlexception",
      "sqlstate",
      "sqlwarning",
      "sqrt",
      "start",
      "static",
      "stddev_pop",
      "stddev_samp",
      "submultiset",
      "subset",
      "substring",
      "substring_regex",
      "succeeds",
      "sum",
      "symmetric",
      "system",
      "system_time",
      "system_user",
      "table",
      "tablesample",
      "tan",
      "tanh",
      "then",
      "time",
      "timestamp",
      "timezone_hour",
      "timezone_minute",
      "to",
      "trailing",
      "translate",
      "translate_regex",
      "translation",
      "treat",
      "trigger",
      "trim",
      "trim_array",
      "true",
      "truncate",
      "uescape",
      "union",
      "unique",
      "unknown",
      "unnest",
      "update",
      "upper",
      "user",
      "using",
      "value",
      "values",
      "value_of",
      "var_pop",
      "var_samp",
      "varbinary",
      "varchar",
      "varying",
      "versioning",
      "when",
      "whenever",
      "where",
      "width_bucket",
      "window",
      "with",
      "within",
      "without",
      "year",
    ],
    u = [
      "abs",
      "acos",
      "array_agg",
      "asin",
      "atan",
      "avg",
      "cast",
      "ceil",
      "ceiling",
      "coalesce",
      "corr",
      "cos",
      "cosh",
      "count",
      "covar_pop",
      "covar_samp",
      "cume_dist",
      "dense_rank",
      "deref",
      "element",
      "exp",
      "extract",
      "first_value",
      "floor",
      "json_array",
      "json_arrayagg",
      "json_exists",
      "json_object",
      "json_objectagg",
      "json_query",
      "json_table",
      "json_table_primitive",
      "json_value",
      "lag",
      "last_value",
      "lead",
      "listagg",
      "ln",
      "log",
      "log10",
      "lower",
      "max",
      "min",
      "mod",
      "nth_value",
      "ntile",
      "nullif",
      "percent_rank",
      "percentile_cont",
      "percentile_disc",
      "position",
      "position_regex",
      "power",
      "rank",
      "regr_avgx",
      "regr_avgy",
      "regr_count",
      "regr_intercept",
      "regr_r2",
      "regr_slope",
      "regr_sxx",
      "regr_sxy",
      "regr_syy",
      "row_number",
      "sin",
      "sinh",
      "sqrt",
      "stddev_pop",
      "stddev_samp",
      "substring",
      "substring_regex",
      "sum",
      "tan",
      "tanh",
      "translate",
      "translate_regex",
      "treat",
      "trim",
      "trim_array",
      "unnest",
      "upper",
      "value_of",
      "var_pop",
      "var_samp",
      "width_bucket",
    ],
    d = [
      "current_catalog",
      "current_date",
      "current_default_transform_group",
      "current_path",
      "current_role",
      "current_schema",
      "current_transform_group_for_type",
      "current_user",
      "session_user",
      "system_time",
      "system_user",
      "current_time",
      "localtime",
      "current_timestamp",
      "localtimestamp",
    ],
    f = [
      "create table",
      "insert into",
      "primary key",
      "foreign key",
      "not null",
      "alter table",
      "add constraint",
      "grouping sets",
      "on overflow",
      "character set",
      "respect nulls",
      "ignore nulls",
      "nulls first",
      "nulls last",
      "depth first",
      "breadth first",
    ],
    p = u,
    h = [...c, ...l].filter((O) => !u.includes(O)),
    g = { scope: "variable", match: /@[a-z0-9][a-z0-9_]*/ },
    b = {
      scope: "operator",
      match: /[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?/,
      relevance: 0,
    },
    y = {
      match: t.concat(/\b/, t.either(...p), /\s*\(/),
      relevance: 0,
      keywords: { built_in: p },
    };
  function w(O) {
    return t.concat(
      /\b/,
      t.either(...O.map((I) => I.replace(/\s+/, "\\s+"))),
      /\b/,
    );
  }
  let N = { scope: "keyword", match: w(f), relevance: 0 };
  function S(O, { exceptions: I, when: z } = {}) {
    let H = z;
    return (
      (I = I || []),
      O.map((G) => {
        if (G.match(/\|\d+$/) || I.includes(G)) return G;
        else if (H(G)) return `${G}|0`;
        else return G;
      })
    );
  }
  return {
    name: "SQL",
    case_insensitive: !0,
    illegal: /[{}]|<\//,
    keywords: {
      $pattern: /\b[\w\.]+/,
      keyword: S(h, { when: (O) => O.length < 3 }),
      literal: o,
      type: s,
      built_in: d,
    },
    contains: [
      { scope: "type", match: w(a) },
      N,
      y,
      g,
      r,
      i,
      e.C_NUMBER_MODE,
      e.C_BLOCK_COMMENT_MODE,
      n,
      b,
    ],
  };
}
var Ip = () => {};
function Lp(e) {
  if (!e) return null;
  if (typeof e === "string") return e;
  return e.source;
}
function En(e) {
  return Q("(?=", e, ")");
}
function Q(...e) {
  let t = e.map((n) => Lp(n)).join("");
  return t;
}
function Fv(e) {
  let t = e[e.length - 1];
  if (typeof t === "object" && t.constructor === Object)
    return (e.splice(e.length - 1, 1), t);
  else return {};
}
function he(...e) {
  return (
    "(" + (Fv(e).capture ? "" : "?:") + e.map((r) => Lp(r)).join("|") + ")"
  );
}
function Fp(e) {
  let t = { match: /\s+/, relevance: 0 },
    n = e.COMMENT("/\\*", "\\*/", { contains: ["self"] }),
    r = [e.C_LINE_COMMENT_MODE, n],
    i = { match: [/\./, he(...zv, ...Op)], className: { 2: "keyword" } },
    o = { match: Q(/\./, he(...na)), relevance: 0 },
    a = na.filter((Z) => typeof Z === "string").concat(["_|0"]),
    s = na
      .filter((Z) => typeof Z !== "string")
      .concat($v)
      .map(ia),
    l = { variants: [{ className: "keyword", match: he(...s, ...Op) }] },
    c = { $pattern: he(/\b\w+/, /#\w+/), keyword: a.concat(Gv), literal: Rp },
    u = [i, o, l],
    d = { match: Q(/\./, he(...Dp)), relevance: 0 },
    f = { className: "built_in", match: Q(/\b/, he(...Dp), /(?=\()/) },
    p = [d, f],
    h = { match: /->/, relevance: 0 },
    g = {
      className: "operator",
      relevance: 0,
      variants: [{ match: ra }, { match: `\\.(\\.|${Bp})+` }],
    },
    b = [h, g],
    y = "([0-9]_*)+",
    w = "([0-9a-fA-F]_*)+",
    N = {
      className: "number",
      relevance: 0,
      variants: [
        {
          match: "\\b(([0-9]_*)+)(\\.(([0-9]_*)+))?([eE][+-]?(([0-9]_*)+))?\\b",
        },
        {
          match:
            "\\b0x(([0-9a-fA-F]_*)+)(\\.(([0-9a-fA-F]_*)+))?([pP][+-]?(([0-9]_*)+))?\\b",
        },
        { match: /\b0o([0-7]_*)+\b/ },
        { match: /\b0b([01]_*)+\b/ },
      ],
    },
    S = (Z = "") => ({
      className: "subst",
      variants: [
        { match: Q(/\\/, Z, /[0\\tnr"']/) },
        { match: Q(/\\/, Z, /u\{[0-9a-fA-F]{1,8}\}/) },
      ],
    }),
    O = (Z = "") => ({
      className: "subst",
      match: Q(/\\/, Z, /[\t ]*(?:[\r\n]|\r\n)/),
    }),
    I = (Z = "") => ({
      className: "subst",
      label: "interpol",
      begin: Q(/\\/, Z, /\(/),
      end: /\)/,
    }),
    z = (Z = "") => ({
      begin: Q(Z, /"""/),
      end: Q(/"""/, Z),
      contains: [S(Z), O(Z), I(Z)],
    }),
    H = (Z = "") => ({
      begin: Q(Z, /"/),
      end: Q(/"/, Z),
      contains: [S(Z), I(Z)],
    }),
    G = {
      className: "string",
      variants: [
        z(),
        z("#"),
        z("##"),
        z("###"),
        H(),
        H("#"),
        H("##"),
        H("###"),
      ],
    },
    D = [
      e.BACKSLASH_ESCAPE,
      { begin: /\[/, end: /\]/, relevance: 0, contains: [e.BACKSLASH_ESCAPE] },
    ],
    X = { begin: /\/[^\s](?=[^/\n]*\/)/, end: /\//, contains: D },
    q = (Z) => {
      let He = Q(Z, /\//),
        B = Q(/\//, Z);
      return {
        begin: He,
        end: B,
        contains: [...D, { scope: "comment", begin: `#(?!.*${B})`, end: /$/ }],
      };
    },
    J = { scope: "regexp", variants: [q("###"), q("##"), q("#"), X] },
    _ = { match: Q(/`/, Ie, /`/) },
    T = { className: "variable", match: /\$\d+/ },
    m = { className: "variable", match: `\\$${Br}+` },
    E = [_, T, m],
    x = {
      match: /(@|#(un)?)available/,
      scope: "keyword",
      starts: {
        contains: [
          { begin: /\(/, end: /\)/, keywords: qv, contains: [...b, N, G] },
        ],
      },
    },
    M = { scope: "keyword", match: Q(/@/, he(...Kv), En(he(/\(/, /\s+/))) },
    C = { scope: "meta", match: Q(/@/, Ie) },
    P = [x, M, C],
    F = {
      match: En(/\b[A-Z]/),
      relevance: 0,
      contains: [
        {
          className: "type",
          match: Q(
            /(AV|CA|CF|CG|CI|CL|CM|CN|CT|MK|MP|MTK|MTL|NS|SCN|SK|UI|WK|XC)/,
            Br,
            "+",
          ),
        },
        { className: "type", match: Pr, relevance: 0 },
        { match: /[?!]+/, relevance: 0 },
        { match: /\.\.\./, relevance: 0 },
        { match: Q(/\s+&\s+/, En(Pr)), relevance: 0 },
      ],
    },
    te = {
      begin: /</,
      end: />/,
      keywords: c,
      contains: [...r, ...u, ...P, h, F],
    };
  F.contains.push(te);
  let W = { match: Q(Ie, /\s*:/), keywords: "_|0", relevance: 0 },
    ee = {
      begin: /\(/,
      end: /\)/,
      relevance: 0,
      keywords: c,
      contains: ["self", W, ...r, J, ...u, ...p, ...b, N, G, ...E, ...P, F],
    },
    ce = { begin: /</, end: />/, keywords: "repeat each", contains: [...r, F] },
    ue = {
      begin: he(En(Q(Ie, /\s*:/)), En(Q(Ie, /\s+/, Ie, /\s*:/))),
      end: /:/,
      relevance: 0,
      contains: [
        { className: "keyword", match: /\b_\b/ },
        { className: "params", match: Ie },
      ],
    },
    pe = {
      begin: /\(/,
      end: /\)/,
      keywords: c,
      contains: [ue, ...r, ...u, ...b, N, G, ...P, F, ee],
      endsParent: !0,
      illegal: /["']/,
    },
    Qe = {
      match: [/(func|macro)/, /\s+/, he(_.match, Ie, ra)],
      className: { 1: "keyword", 3: "title.function" },
      contains: [ce, pe, t],
      illegal: [/\[/, /%/],
    },
    qr = {
      match: [/\b(?:subscript|init[?!]?)/, /\s*(?=[<(])/],
      className: { 1: "keyword" },
      contains: [ce, pe, t],
      illegal: /\[|%/,
    },
    Wr = {
      match: [/operator/, /\s+/, ra],
      className: { 1: "keyword", 3: "title" },
    },
    Vr = {
      begin: [/precedencegroup/, /\s+/, Pr],
      className: { 1: "keyword", 3: "title" },
      contains: [F],
      keywords: [...Hv, ...Rp],
      end: /}/,
    },
    yt = {
      match: [/class\b/, /\s+/, /func\b/, /\s+/, /\b[A-Za-z_][A-Za-z0-9_]*\b/],
      scope: { 1: "keyword", 3: "keyword", 5: "title.function" },
    },
    Mn = {
      match: [/class\b/, /\s+/, /var\b/],
      scope: { 1: "keyword", 3: "keyword" },
    },
    Ee = {
      begin: [/(struct|protocol|class|extension|enum|actor)/, /\s+/, Ie, /\s*/],
      beginScope: { 1: "keyword", 3: "title.class" },
      keywords: c,
      contains: [
        ce,
        ...u,
        {
          begin: /:/,
          end: /\{/,
          keywords: c,
          contains: [{ scope: "title.class.inherited", match: Pr }, ...u],
          relevance: 0,
        },
      ],
    };
  for (let Z of G.variants) {
    let He = Z.contains.find((Tn) => Tn.label === "interpol");
    He.keywords = c;
    let B = [...u, ...p, ...b, N, G, ...E];
    He.contains = [...B, { begin: /\(/, end: /\)/, contains: ["self", ...B] }];
  }
  return {
    name: "Swift",
    keywords: c,
    contains: [
      ...r,
      Qe,
      qr,
      yt,
      Mn,
      Ee,
      Wr,
      Vr,
      { beginKeywords: "import", end: /$/, contains: [...r], relevance: 0 },
      J,
      ...u,
      ...p,
      ...b,
      N,
      G,
      ...E,
      ...P,
      F,
      ee,
    ],
  };
}
var ia = (e) => Q(/\b/, e, /\w$/.test(e) ? /\b/ : /\B/),
  zv,
  Op,
  $v,
  na,
  Rp,
  Hv,
  Gv,
  Dp,
  Pp,
  Bp,
  ra,
  Up,
  Br,
  Ie,
  Pr,
  Kv,
  qv;
var zp = v(() => {
  ((zv = ["Protocol", "Type"].map(ia)),
    (Op = ["init", "self"].map(ia)),
    ($v = ["Any", "Self"]),
    (na = [
      "actor",
      "any",
      "associatedtype",
      "async",
      "await",
      /as\?/,
      /as!/,
      "as",
      "borrowing",
      "break",
      "case",
      "catch",
      "class",
      "consume",
      "consuming",
      "continue",
      "convenience",
      "copy",
      "default",
      "defer",
      "deinit",
      "didSet",
      "distributed",
      "do",
      "dynamic",
      "each",
      "else",
      "enum",
      "extension",
      "fallthrough",
      /fileprivate\(set\)/,
      "fileprivate",
      "final",
      "for",
      "func",
      "get",
      "guard",
      "if",
      "import",
      "indirect",
      "infix",
      /init\?/,
      /init!/,
      "inout",
      /internal\(set\)/,
      "internal",
      "in",
      "is",
      "isolated",
      "nonisolated",
      "lazy",
      "let",
      "macro",
      "mutating",
      "nonmutating",
      /open\(set\)/,
      "open",
      "operator",
      "optional",
      "override",
      "package",
      "postfix",
      "precedencegroup",
      "prefix",
      /private\(set\)/,
      "private",
      "protocol",
      /public\(set\)/,
      "public",
      "repeat",
      "required",
      "rethrows",
      "return",
      "set",
      "some",
      "static",
      "struct",
      "subscript",
      "super",
      "switch",
      "throws",
      "throw",
      /try\?/,
      /try!/,
      "try",
      "typealias",
      /unowned\(safe\)/,
      /unowned\(unsafe\)/,
      "unowned",
      "var",
      "weak",
      "where",
      "while",
      "willSet",
    ]),
    (Rp = ["false", "nil", "true"]),
    (Hv = [
      "assignment",
      "associativity",
      "higherThan",
      "left",
      "lowerThan",
      "none",
      "right",
    ]),
    (Gv = [
      "#colorLiteral",
      "#column",
      "#dsohandle",
      "#else",
      "#elseif",
      "#endif",
      "#error",
      "#file",
      "#fileID",
      "#fileLiteral",
      "#filePath",
      "#function",
      "#if",
      "#imageLiteral",
      "#keyPath",
      "#line",
      "#selector",
      "#sourceLocation",
      "#warning",
    ]),
    (Dp = [
      "abs",
      "all",
      "any",
      "assert",
      "assertionFailure",
      "debugPrint",
      "dump",
      "fatalError",
      "getVaList",
      "isKnownUniquelyReferenced",
      "max",
      "min",
      "numericCast",
      "pointwiseMax",
      "pointwiseMin",
      "precondition",
      "preconditionFailure",
      "print",
      "readLine",
      "repeatElement",
      "sequence",
      "stride",
      "swap",
      "swift_unboxFromSwiftValueWithType",
      "transcode",
      "type",
      "unsafeBitCast",
      "unsafeDowncast",
      "withExtendedLifetime",
      "withUnsafeMutablePointer",
      "withUnsafePointer",
      "withVaList",
      "withoutActuallyEscaping",
      "zip",
    ]),
    (Pp = he(
      /[/=\-+!*%<>&|^~?]/,
      /[\u00A1-\u00A7]/,
      /[\u00A9\u00AB]/,
      /[\u00AC\u00AE]/,
      /[\u00B0\u00B1]/,
      /[\u00B6\u00BB\u00BF\u00D7\u00F7]/,
      /[\u2016-\u2017]/,
      /[\u2020-\u2027]/,
      /[\u2030-\u203E]/,
      /[\u2041-\u2053]/,
      /[\u2055-\u205E]/,
      /[\u2190-\u23FF]/,
      /[\u2500-\u2775]/,
      /[\u2794-\u2BFF]/,
      /[\u2E00-\u2E7F]/,
      /[\u3001-\u3003]/,
      /[\u3008-\u3020]/,
      /[\u3030]/,
    )),
    (Bp = he(
      Pp,
      /[\u0300-\u036F]/,
      /[\u1DC0-\u1DFF]/,
      /[\u20D0-\u20FF]/,
      /[\uFE00-\uFE0F]/,
      /[\uFE20-\uFE2F]/,
    )),
    (ra = Q(Pp, Bp, "*")),
    (Up = he(
      /[a-zA-Z_]/,
      /[\u00A8\u00AA\u00AD\u00AF\u00B2-\u00B5\u00B7-\u00BA]/,
      /[\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF]/,
      /[\u0100-\u02FF\u0370-\u167F\u1681-\u180D\u180F-\u1DBF]/,
      /[\u1E00-\u1FFF]/,
      /[\u200B-\u200D\u202A-\u202E\u203F-\u2040\u2054\u2060-\u206F]/,
      /[\u2070-\u20CF\u2100-\u218F\u2460-\u24FF\u2776-\u2793]/,
      /[\u2C00-\u2DFF\u2E80-\u2FFF]/,
      /[\u3004-\u3007\u3021-\u302F\u3031-\u303F\u3040-\uD7FF]/,
      /[\uF900-\uFD3D\uFD40-\uFDCF\uFDF0-\uFE1F\uFE30-\uFE44]/,
      /[\uFE47-\uFEFE\uFF00-\uFFFD]/,
    )),
    (Br = he(
      Up,
      /\d/,
      /[\u0300-\u036F\u1DC0-\u1DFF\u20D0-\u20FF\uFE20-\uFE2F]/,
    )),
    (Ie = Q(Up, Br, "*")),
    (Pr = Q(/[A-Z]/, Br, "*")),
    (Kv = [
      "attached",
      "autoclosure",
      Q(/convention\(/, he("swift", "block", "c"), /\)/),
      "discardableResult",
      "dynamicCallable",
      "dynamicMemberLookup",
      "escaping",
      "freestanding",
      "frozen",
      "GKInspectable",
      "IBAction",
      "IBDesignable",
      "IBInspectable",
      "IBOutlet",
      "IBSegueAction",
      "inlinable",
      "main",
      "nonobjc",
      "NSApplicationMain",
      "NSCopying",
      "NSManaged",
      Q(/objc\(/, Ie, /\)/),
      "objc",
      "objcMembers",
      "propertyWrapper",
      "requires_stored_property_inits",
      "resultBuilder",
      "Sendable",
      "testable",
      "UIApplicationMain",
      "unchecked",
      "unknown",
      "usableFromInline",
      "warn_unqualified_access",
    ]),
    (qv = [
      "iOS",
      "iOSApplicationExtension",
      "macOS",
      "macOSApplicationExtension",
      "macCatalyst",
      "macCatalystApplicationExtension",
      "watchOS",
      "watchOSApplicationExtension",
      "tvOS",
      "tvOSApplicationExtension",
      "swift",
    ]));
});
function Wv(e) {
  let t = e.regex,
    n = (x, { after: M }) => {
      let C = "</" + x[0].slice(1);
      return x.input.indexOf(C, M) !== -1;
    },
    r = "[A-Za-z$_][0-9A-Za-z$_]*",
    i = { begin: "<>", end: "</>" },
    o = /<[A-Za-z0-9\\._:-]+\s*\/>/,
    a = {
      begin: /<[A-Za-z0-9\\._:-]+/,
      end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
      isTrulyOpeningTag: (x, M) => {
        let C = x[0].length + x.index,
          P = x.input[C];
        if (P === "<" || P === ",") {
          M.ignoreMatch();
          return;
        }
        if (P === ">") {
          if (!n(x, { after: C })) M.ignoreMatch();
        }
        let F,
          te = x.input.substring(C);
        if ((F = te.match(/^\s*=/))) {
          M.ignoreMatch();
          return;
        }
        if ((F = te.match(/^\s+extends\s+/))) {
          if (F.index === 0) {
            M.ignoreMatch();
            return;
          }
        }
      },
    },
    s = {
      $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
      keyword: $p,
      literal: Hp,
      built_in: Vp,
      "variable.language": Wp,
    },
    l = "[0-9](_?[0-9])*",
    c = "\\.([0-9](_?[0-9])*)",
    u = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
    d = {
      className: "number",
      variants: [
        {
          begin:
            "(\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)((\\.([0-9](_?[0-9])*))|\\.)?|(\\.([0-9](_?[0-9])*)))[eE][+-]?([0-9](_?[0-9])*)\\b",
        },
        {
          begin:
            "\\b(0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*)\\b((\\.([0-9](_?[0-9])*))\\b|\\.)?|(\\.([0-9](_?[0-9])*))\\b",
        },
        { begin: "\\b(0|[1-9](_?[0-9])*)n\\b" },
        { begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b" },
        { begin: "\\b0[bB][0-1](_?[0-1])*n?\\b" },
        { begin: "\\b0[oO][0-7](_?[0-7])*n?\\b" },
        { begin: "\\b0[0-7]+n?\\b" },
      ],
      relevance: 0,
    },
    f = {
      className: "subst",
      begin: "\\$\\{",
      end: "\\}",
      keywords: s,
      contains: [],
    },
    p = {
      begin: ".?html`",
      end: "",
      starts: {
        end: "`",
        returnEnd: !1,
        contains: [e.BACKSLASH_ESCAPE, f],
        subLanguage: "xml",
      },
    },
    h = {
      begin: ".?css`",
      end: "",
      starts: {
        end: "`",
        returnEnd: !1,
        contains: [e.BACKSLASH_ESCAPE, f],
        subLanguage: "css",
      },
    },
    g = {
      begin: ".?gql`",
      end: "",
      starts: {
        end: "`",
        returnEnd: !1,
        contains: [e.BACKSLASH_ESCAPE, f],
        subLanguage: "graphql",
      },
    },
    b = {
      className: "string",
      begin: "`",
      end: "`",
      contains: [e.BACKSLASH_ESCAPE, f],
    },
    w = {
      className: "comment",
      variants: [
        e.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
          relevance: 0,
          contains: [
            {
              begin: "(?=@[A-Za-z]+)",
              relevance: 0,
              contains: [
                { className: "doctag", begin: "@[A-Za-z]+" },
                {
                  className: "type",
                  begin: "\\{",
                  end: "\\}",
                  excludeEnd: !0,
                  excludeBegin: !0,
                  relevance: 0,
                },
                {
                  className: "variable",
                  begin: "[A-Za-z$_][0-9A-Za-z$_]*(?=\\s*(-)|$)",
                  endsParent: !0,
                  relevance: 0,
                },
                { begin: /(?=[^\n])\s/, relevance: 0 },
              ],
            },
          ],
        }),
        e.C_BLOCK_COMMENT_MODE,
        e.C_LINE_COMMENT_MODE,
      ],
    },
    N = [
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      p,
      h,
      g,
      b,
      { match: /\$\d+/ },
      d,
    ];
  f.contains = N.concat({
    begin: /\{/,
    end: /\}/,
    keywords: s,
    contains: ["self"].concat(N),
  });
  let S = [].concat(w, f.contains),
    O = S.concat([
      {
        begin: /(\s*)\(/,
        end: /\)/,
        keywords: s,
        contains: ["self"].concat(S),
      },
    ]),
    I = {
      className: "params",
      begin: /(\s*)\(/,
      end: /\)/,
      excludeBegin: !0,
      excludeEnd: !0,
      keywords: s,
      contains: O,
    },
    z = {
      variants: [
        {
          match: [
            /class/,
            /\s+/,
            "[A-Za-z$_][0-9A-Za-z$_]*",
            /\s+/,
            /extends/,
            /\s+/,
            t.concat(
              "[A-Za-z$_][0-9A-Za-z$_]*",
              "(",
              t.concat(/\./, "[A-Za-z$_][0-9A-Za-z$_]*"),
              ")*",
            ),
          ],
          scope: {
            1: "keyword",
            3: "title.class",
            5: "keyword",
            7: "title.class.inherited",
          },
        },
        {
          match: [/class/, /\s+/, "[A-Za-z$_][0-9A-Za-z$_]*"],
          scope: { 1: "keyword", 3: "title.class" },
        },
      ],
    },
    H = {
      relevance: 0,
      match: t.either(
        /\bJSON/,
        /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,
        /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,
        /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/,
      ),
      className: "title.class",
      keywords: { _: [...Gp, ...Kp] },
    },
    G = {
      label: "use_strict",
      className: "meta",
      relevance: 10,
      begin: /^\s*['"]use (strict|asm)['"]/,
    },
    D = {
      variants: [
        { match: [/function/, /\s+/, "[A-Za-z$_][0-9A-Za-z$_]*", /(?=\s*\()/] },
        { match: [/function/, /\s*(?=\()/] },
      ],
      className: { 1: "keyword", 3: "title.function" },
      label: "func.def",
      contains: [I],
      illegal: /%/,
    },
    X = {
      relevance: 0,
      match: /\b[A-Z][A-Z_0-9]+\b/,
      className: "variable.constant",
    };
  function q(x) {
    return t.concat("(?!", x.join("|"), ")");
  }
  let J = {
      match: t.concat(
        /\b/,
        q([...qp, "super", "import", "await"].map((x) => `${x}\\s*\\(`)),
        "[A-Za-z$_][0-9A-Za-z$_]*",
        t.lookahead(/\s*\(/),
      ),
      className: "title.function",
      relevance: 0,
    },
    _ = {
      begin: t.concat(
        /\./,
        t.lookahead(t.concat("[A-Za-z$_][0-9A-Za-z$_]*", /(?![0-9A-Za-z$_(])/)),
      ),
      end: "[A-Za-z$_][0-9A-Za-z$_]*",
      excludeBegin: !0,
      keywords: "prototype",
      className: "property",
      relevance: 0,
    },
    T = {
      match: [/get|set/, /\s+/, "[A-Za-z$_][0-9A-Za-z$_]*", /(?=\()/],
      className: { 1: "keyword", 3: "title.function" },
      contains: [{ begin: /\(\)/ }, I],
    },
    m =
      "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" +
      e.UNDERSCORE_IDENT_RE +
      ")\\s*=>",
    E = {
      match: [
        /const|var|let/,
        /\s+/,
        "[A-Za-z$_][0-9A-Za-z$_]*",
        /\s*/,
        /=\s*/,
        /(async\s*)?/,
        t.lookahead(m),
      ],
      keywords: "async",
      className: { 1: "keyword", 3: "title.function" },
      contains: [I],
    };
  return {
    name: "JavaScript",
    aliases: ["js", "jsx", "mjs", "cjs"],
    keywords: s,
    exports: { PARAMS_CONTAINS: O, CLASS_REFERENCE: H },
    illegal: /#(?![$_A-Za-z])/,
    contains: [
      e.SHEBANG({ label: "shebang", binary: "node", relevance: 5 }),
      G,
      e.APOS_STRING_MODE,
      e.QUOTE_STRING_MODE,
      p,
      h,
      g,
      b,
      w,
      { match: /\$\d+/ },
      d,
      H,
      {
        scope: "attr",
        match: "[A-Za-z$_][0-9A-Za-z$_]*" + t.lookahead(":"),
        relevance: 0,
      },
      E,
      {
        begin: "(" + e.RE_STARTERS_RE + "|\\b(case|return|throw)\\b)\\s*",
        keywords: "return throw case",
        relevance: 0,
        contains: [
          w,
          e.REGEXP_MODE,
          {
            className: "function",
            begin: m,
            returnBegin: !0,
            end: "\\s*=>",
            contains: [
              {
                className: "params",
                variants: [
                  { begin: e.UNDERSCORE_IDENT_RE, relevance: 0 },
                  { className: null, begin: /\(\s*\)/, skip: !0 },
                  {
                    begin: /(\s*)\(/,
                    end: /\)/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    keywords: s,
                    contains: O,
                  },
                ],
              },
            ],
          },
          { begin: /,/, relevance: 0 },
          { match: /\s+/, relevance: 0 },
          {
            variants: [
              { begin: i.begin, end: i.end },
              { match: o },
              { begin: a.begin, "on:begin": a.isTrulyOpeningTag, end: a.end },
            ],
            subLanguage: "xml",
            contains: [
              { begin: a.begin, end: a.end, skip: !0, contains: ["self"] },
            ],
          },
        ],
      },
      D,
      { beginKeywords: "while if switch catch for" },
      {
        begin:
          "\\b(?!function)" +
          e.UNDERSCORE_IDENT_RE +
          "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
        returnBegin: !0,
        label: "func.def",
        contains: [
          I,
          e.inherit(e.TITLE_MODE, {
            begin: "[A-Za-z$_][0-9A-Za-z$_]*",
            className: "title.function",
          }),
        ],
      },
      { match: /\.\.\./, relevance: 0 },
      _,
      { match: "\\$[A-Za-z$_][0-9A-Za-z$_]*", relevance: 0 },
      {
        match: [/\bconstructor(?=\s*\()/],
        className: { 1: "title.function" },
        contains: [I],
      },
      J,
      X,
      z,
      T,
      { match: /\$[(.]/ },
    ],
  };
}
function Yp(e) {
  let t = e.regex,
    n = Wv(e),
    r = "[A-Za-z$_][0-9A-Za-z$_]*",
    i = [
      "any",
      "void",
      "number",
      "boolean",
      "string",
      "object",
      "never",
      "symbol",
      "bigint",
      "unknown",
    ],
    o = {
      begin: [/namespace/, /\s+/, e.IDENT_RE],
      beginScope: { 1: "keyword", 3: "title.class" },
    },
    a = {
      beginKeywords: "interface",
      end: /\{/,
      excludeEnd: !0,
      keywords: { keyword: "interface extends", built_in: i },
      contains: [n.exports.CLASS_REFERENCE],
    },
    s = { className: "meta", relevance: 10, begin: /^\s*['"]use strict['"]/ },
    l = [
      "type",
      "interface",
      "public",
      "private",
      "protected",
      "implements",
      "declare",
      "abstract",
      "readonly",
      "enum",
      "override",
      "satisfies",
    ],
    c = {
      $pattern: "[A-Za-z$_][0-9A-Za-z$_]*",
      keyword: $p.concat(l),
      literal: Hp,
      built_in: Vp.concat(i),
      "variable.language": Wp,
    },
    u = { className: "meta", begin: "@[A-Za-z$_][0-9A-Za-z$_]*" },
    d = (g, b, y) => {
      let w = g.contains.findIndex((N) => N.label === b);
      if (w === -1) throw Error("can not find mode to replace");
      g.contains.splice(w, 1, y);
    };
  (Object.assign(n.keywords, c), n.exports.PARAMS_CONTAINS.push(u));
  let f = n.contains.find((g) => g.scope === "attr"),
    p = Object.assign({}, f, {
      match: t.concat("[A-Za-z$_][0-9A-Za-z$_]*", t.lookahead(/\s*\?:/)),
    });
  (n.exports.PARAMS_CONTAINS.push([n.exports.CLASS_REFERENCE, f, p]),
    (n.contains = n.contains.concat([u, o, a, p])),
    d(n, "shebang", e.SHEBANG()),
    d(n, "use_strict", s));
  let h = n.contains.find((g) => g.label === "func.def");
  return (
    (h.relevance = 0),
    Object.assign(n, {
      name: "TypeScript",
      aliases: ["ts", "tsx", "mts", "cts"],
    }),
    n
  );
}
var $p, Hp, Gp, Kp, qp, Wp, Vp;
var Xp = v(() => {
  (($p = [
    "as",
    "in",
    "of",
    "if",
    "for",
    "while",
    "finally",
    "var",
    "new",
    "function",
    "do",
    "return",
    "void",
    "else",
    "break",
    "catch",
    "instanceof",
    "with",
    "throw",
    "case",
    "default",
    "try",
    "switch",
    "continue",
    "typeof",
    "delete",
    "let",
    "yield",
    "const",
    "class",
    "debugger",
    "async",
    "await",
    "static",
    "import",
    "from",
    "export",
    "extends",
    "using",
  ]),
    (Hp = ["true", "false", "null", "undefined", "NaN", "Infinity"]),
    (Gp = [
      "Object",
      "Function",
      "Boolean",
      "Symbol",
      "Math",
      "Date",
      "Number",
      "BigInt",
      "String",
      "RegExp",
      "Array",
      "Float32Array",
      "Float64Array",
      "Int8Array",
      "Uint8Array",
      "Uint8ClampedArray",
      "Int16Array",
      "Int32Array",
      "Uint16Array",
      "Uint32Array",
      "BigInt64Array",
      "BigUint64Array",
      "Set",
      "Map",
      "WeakSet",
      "WeakMap",
      "ArrayBuffer",
      "SharedArrayBuffer",
      "Atomics",
      "DataView",
      "JSON",
      "Promise",
      "Generator",
      "GeneratorFunction",
      "AsyncFunction",
      "Reflect",
      "Proxy",
      "Intl",
      "WebAssembly",
    ]),
    (Kp = [
      "Error",
      "EvalError",
      "InternalError",
      "RangeError",
      "ReferenceError",
      "SyntaxError",
      "TypeError",
      "URIError",
    ]),
    (qp = [
      "setInterval",
      "setTimeout",
      "clearInterval",
      "clearTimeout",
      "require",
      "exports",
      "eval",
      "isFinite",
      "isNaN",
      "parseFloat",
      "parseInt",
      "decodeURI",
      "decodeURIComponent",
      "encodeURI",
      "encodeURIComponent",
      "escape",
      "unescape",
    ]),
    (Wp = [
      "arguments",
      "this",
      "super",
      "console",
      "window",
      "document",
      "localStorage",
      "sessionStorage",
      "module",
      "global",
    ]),
    (Vp = [].concat(qp, Gp, Kp)));
});
function Zp(e) {
  let t = e.regex,
    n = { className: "string", begin: /"(""|[^/n])"C\b/ },
    r = {
      className: "string",
      begin: /"/,
      end: /"/,
      illegal: /\n/,
      contains: [{ begin: /""/ }],
    },
    i = /\d{1,2}\/\d{1,2}\/\d{4}/,
    o = /\d{4}-\d{1,2}-\d{1,2}/,
    a = /(\d|1[012])(:\d+){0,2} *(AM|PM)/,
    s = /\d{1,2}(:\d{1,2}){1,2}/,
    l = {
      className: "literal",
      variants: [
        { begin: t.concat(/# */, t.either(o, i), / *#/) },
        { begin: t.concat(/# */, s, / *#/) },
        { begin: t.concat(/# */, a, / *#/) },
        { begin: t.concat(/# */, t.either(o, i), / +/, t.either(a, s), / *#/) },
      ],
    },
    c = {
      className: "number",
      relevance: 0,
      variants: [
        {
          begin:
            /\b\d[\d_]*((\.[\d_]+(E[+-]?[\d_]+)?)|(E[+-]?[\d_]+))[RFD@!#]?/,
        },
        { begin: /\b\d[\d_]*((U?[SIL])|[%&])?/ },
        { begin: /&H[\dA-F_]+((U?[SIL])|[%&])?/ },
        { begin: /&O[0-7_]+((U?[SIL])|[%&])?/ },
        { begin: /&B[01_]+((U?[SIL])|[%&])?/ },
      ],
    },
    u = { className: "label", begin: /^\w+:/ },
    d = e.COMMENT(/'''/, /$/, {
      contains: [{ className: "doctag", begin: /<\/?/, end: />/ }],
    }),
    f = e.COMMENT(null, /$/, {
      variants: [{ begin: /'/ }, { begin: /([\t ]|^)REM(?=\s)/ }],
    });
  return {
    name: "Visual Basic .NET",
    aliases: ["vb"],
    case_insensitive: !0,
    classNameAliases: { label: "symbol" },
    keywords: {
      keyword:
        "addhandler alias aggregate ansi as async assembly auto binary by byref byval call case catch class compare const continue custom declare default delegate dim distinct do each equals else elseif end enum erase error event exit explicit finally for friend from function get global goto group handles if implements imports in inherits interface into iterator join key let lib loop me mid module mustinherit mustoverride mybase myclass namespace narrowing new next notinheritable notoverridable of off on operator option optional order overloads overridable overrides paramarray partial preserve private property protected public raiseevent readonly redim removehandler resume return select set shadows shared skip static step stop structure strict sub synclock take text then throw to try unicode until using when where while widening with withevents writeonly yield",
      built_in:
        "addressof and andalso await directcast gettype getxmlnamespace is isfalse isnot istrue like mod nameof new not or orelse trycast typeof xor cbool cbyte cchar cdate cdbl cdec cint clng cobj csbyte cshort csng cstr cuint culng cushort",
      type: "boolean byte char date decimal double integer long object sbyte short single string uinteger ulong ushort",
      literal: "true false nothing",
    },
    illegal: "//|\\{|\\}|endif|gosub|variant|wend|^\\$ ",
    contains: [
      n,
      r,
      l,
      c,
      u,
      d,
      f,
      {
        className: "meta",
        begin:
          /[\t ]*#(const|disable|else|elseif|enable|end|externalsource|if|region)\b/,
        end: /$/,
        keywords: {
          keyword:
            "const disable else elseif enable end externalsource if region then",
        },
        contains: [f],
      },
    ],
  };
}
var Qp = () => {};
function Jp(e) {
  e.regex;
  let t = e.COMMENT(/\(;/, /;\)/);
  t.contains.push("self");
  let n = e.COMMENT(/;;/, /$/),
    r = [
      "anyfunc",
      "block",
      "br",
      "br_if",
      "br_table",
      "call",
      "call_indirect",
      "data",
      "drop",
      "elem",
      "else",
      "end",
      "export",
      "func",
      "global.get",
      "global.set",
      "local.get",
      "local.set",
      "local.tee",
      "get_global",
      "get_local",
      "global",
      "if",
      "import",
      "local",
      "loop",
      "memory",
      "memory.grow",
      "memory.size",
      "module",
      "mut",
      "nop",
      "offset",
      "param",
      "result",
      "return",
      "select",
      "set_global",
      "set_local",
      "start",
      "table",
      "tee_local",
      "then",
      "type",
      "unreachable",
    ],
    i = {
      begin: [/(?:func|call|call_indirect)/, /\s+/, /\$[^\s)]+/],
      className: { 1: "keyword", 3: "title.function" },
    },
    o = { className: "variable", begin: /\$[\w_]+/ },
    a = { match: /(\((?!;)|\))+/, className: "punctuation", relevance: 0 },
    s = {
      className: "number",
      relevance: 0,
      match:
        /[+-]?\b(?:\d(?:_?\d)*(?:\.\d(?:_?\d)*)?(?:[eE][+-]?\d(?:_?\d)*)?|0x[\da-fA-F](?:_?[\da-fA-F])*(?:\.[\da-fA-F](?:_?[\da-fA-D])*)?(?:[pP][+-]?\d(?:_?\d)*)?)\b|\binf\b|\bnan(?::0x[\da-fA-F](?:_?[\da-fA-D])*)?\b/,
    },
    l = { match: /(i32|i64|f32|f64)(?!\.)/, className: "type" },
    c = {
      className: "keyword",
      match:
        /\b(f32|f64|i32|i64)(?:\.(?:abs|add|and|ceil|clz|const|convert_[su]\/i(?:32|64)|copysign|ctz|demote\/f64|div(?:_[su])?|eqz?|extend_[su]\/i32|floor|ge(?:_[su])?|gt(?:_[su])?|le(?:_[su])?|load(?:(?:8|16|32)_[su])?|lt(?:_[su])?|max|min|mul|nearest|neg?|or|popcnt|promote\/f32|reinterpret\/[fi](?:32|64)|rem_[su]|rot[lr]|shl|shr_[su]|store(?:8|16|32)?|sqrt|sub|trunc(?:_[su]\/f(?:32|64))?|wrap\/i64|xor))\b/,
    };
  return {
    name: "WebAssembly",
    keywords: { $pattern: /[\w.]+/, keyword: r },
    contains: [
      n,
      t,
      {
        match: [/(?:offset|align)/, /\s*/, /=/],
        className: { 1: "keyword", 3: "operator" },
      },
      o,
      a,
      i,
      e.QUOTE_STRING_MODE,
      l,
      c,
      s,
    ],
  };
}
var jp = () => {};
function ef(e) {
  let t = e.regex,
    n = t.concat(
      /[\p{L}_]/u,
      t.optional(/[\p{L}0-9_.-]*:/u),
      /[\p{L}0-9_.-]*/u,
    ),
    r = /[\p{L}0-9._:-]+/u,
    i = { className: "symbol", begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/ },
    o = {
      begin: /\s/,
      contains: [
        { className: "keyword", begin: /#?[a-z_][a-z1-9_-]+/, illegal: /\n/ },
      ],
    },
    a = e.inherit(o, { begin: /\(/, end: /\)/ }),
    s = e.inherit(e.APOS_STRING_MODE, { className: "string" }),
    l = e.inherit(e.QUOTE_STRING_MODE, { className: "string" }),
    c = {
      endsWithParent: !0,
      illegal: /</,
      relevance: 0,
      contains: [
        { className: "attr", begin: r, relevance: 0 },
        {
          begin: /=\s*/,
          relevance: 0,
          contains: [
            {
              className: "string",
              endsParent: !0,
              variants: [
                { begin: /"/, end: /"/, contains: [i] },
                { begin: /'/, end: /'/, contains: [i] },
                { begin: /[^\s"'=<>`]+/ },
              ],
            },
          ],
        },
      ],
    };
  return {
    name: "HTML, XML",
    aliases: [
      "html",
      "xhtml",
      "rss",
      "atom",
      "xjb",
      "xsd",
      "xsl",
      "plist",
      "wsf",
      "svg",
    ],
    case_insensitive: !0,
    unicodeRegex: !0,
    contains: [
      {
        className: "meta",
        begin: /<![a-z]/,
        end: />/,
        relevance: 10,
        contains: [
          o,
          l,
          s,
          a,
          {
            begin: /\[/,
            end: /\]/,
            contains: [
              {
                className: "meta",
                begin: /<![a-z]/,
                end: />/,
                contains: [o, a, l, s],
              },
            ],
          },
        ],
      },
      e.COMMENT(/<!--/, /-->/, { relevance: 10 }),
      { begin: /<!\[CDATA\[/, end: /\]\]>/, relevance: 10 },
      i,
      {
        className: "meta",
        end: /\?>/,
        variants: [
          { begin: /<\?xml/, relevance: 10, contains: [l] },
          { begin: /<\?[a-z][a-z0-9]+/ },
        ],
      },
      {
        className: "tag",
        begin: /<style(?=\s|>)/,
        end: />/,
        keywords: { name: "style" },
        contains: [c],
        starts: {
          end: /<\/style>/,
          returnEnd: !0,
          subLanguage: ["css", "xml"],
        },
      },
      {
        className: "tag",
        begin: /<script(?=\s|>)/,
        end: />/,
        keywords: { name: "script" },
        contains: [c],
        starts: {
          end: /<\/script>/,
          returnEnd: !0,
          subLanguage: ["javascript", "handlebars", "xml"],
        },
      },
      { className: "tag", begin: /<>|<\/>/ },
      {
        className: "tag",
        begin: t.concat(
          /</,
          t.lookahead(t.concat(n, t.either(/\/>/, />/, /\s/))),
        ),
        end: /\/?>/,
        contains: [{ className: "name", begin: n, relevance: 0, starts: c }],
      },
      {
        className: "tag",
        begin: t.concat(/<\//, t.lookahead(t.concat(n, />/))),
        contains: [
          { className: "name", begin: n, relevance: 0 },
          { begin: />/, relevance: 0, endsParent: !0 },
        ],
      },
    ],
  };
}
var tf = () => {};
function nf(e) {
  let r = {
      className: "attr",
      variants: [
        { begin: /[\w*@][\w*@ :()\./-]*:(?=[ \t]|$)/ },
        { begin: /"[\w*@][\w*@ :()\./-]*":(?=[ \t]|$)/ },
        { begin: /'[\w*@][\w*@ :()\./-]*':(?=[ \t]|$)/ },
      ],
    },
    i = {
      className: "template-variable",
      variants: [
        { begin: /\{\{/, end: /\}\}/ },
        { begin: /%\{/, end: /\}/ },
      ],
    },
    o = {
      className: "string",
      relevance: 0,
      begin: /'/,
      end: /'/,
      contains: [{ match: /''/, scope: "char.escape", relevance: 0 }],
    },
    a = {
      className: "string",
      relevance: 0,
      variants: [{ begin: /"/, end: /"/ }, { begin: /\S+/ }],
      contains: [e.BACKSLASH_ESCAPE, i],
    },
    s = e.inherit(a, {
      variants: [
        { begin: /'/, end: /'/, contains: [{ begin: /''/, relevance: 0 }] },
        { begin: /"/, end: /"/ },
        { begin: /[^\s,{}[\]]+/ },
      ],
    }),
    l = "[0-9]{4}(-[0-9][0-9]){0,2}",
    c = "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?",
    u = "(\\.[0-9]*)?",
    d = "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?",
    f = {
      className: "number",
      begin:
        "\\b[0-9]{4}(-[0-9][0-9]){0,2}([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?(\\.[0-9]*)?([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?\\b",
    },
    p = {
      end: ",",
      endsWithParent: !0,
      excludeEnd: !0,
      keywords: "true false yes no null",
      relevance: 0,
    },
    h = { begin: /\{/, end: /\}/, contains: [p], illegal: "\\n", relevance: 0 },
    g = {
      begin: "\\[",
      end: "\\]",
      contains: [p],
      illegal: "\\n",
      relevance: 0,
    },
    b = [
      r,
      { className: "meta", begin: "^---\\s*$", relevance: 10 },
      {
        className: "string",
        begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*",
      },
      {
        begin: "<%[%=-]?",
        end: "[%-]?%>",
        subLanguage: "ruby",
        excludeBegin: !0,
        excludeEnd: !0,
        relevance: 0,
      },
      { className: "type", begin: "!\\w+![\\w#;/?:@&=+$,.~*'()[\\]]+" },
      { className: "type", begin: "!<[\\w#;/?:@&=+$,.~*'()[\\]]+>" },
      { className: "type", begin: "![\\w#;/?:@&=+$,.~*'()[\\]]+" },
      { className: "type", begin: "!![\\w#;/?:@&=+$,.~*'()[\\]]+" },
      { className: "meta", begin: "&" + e.UNDERSCORE_IDENT_RE + "$" },
      { className: "meta", begin: "\\*" + e.UNDERSCORE_IDENT_RE + "$" },
      { className: "bullet", begin: "-(?=[ ]|$)", relevance: 0 },
      e.HASH_COMMENT_MODE,
      {
        beginKeywords: "true false yes no null",
        keywords: { literal: "true false yes no null" },
      },
      f,
      { className: "number", begin: e.C_NUMBER_RE + "\\b", relevance: 0 },
      h,
      g,
      o,
      a,
    ],
    y = [...b];
  return (
    y.pop(),
    y.push(s),
    (p.contains = y),
    { name: "YAML", case_insensitive: !0, aliases: ["yml"], contains: b }
  );
}
var rf = () => {};
var oa;
var of = v(() => {
  yd();
  Ed();
  xd();
  Nd();
  Sd();
  Td();
  Cd();
  Od();
  Dd();
  Pd();
  zd();
  qd();
  Vd();
  Xd();
  jd();
  tp();
  rp();
  op();
  sp();
  cp();
  dp();
  fp();
  mp();
  bp();
  _p();
  vp();
  wp();
  kp();
  Mp();
  Ap();
  Ip();
  zp();
  Xp();
  Qp();
  jp();
  tf();
  rf();
  oa = {
    arduino: bd,
    bash: _d,
    c: vd,
    cpp: wd,
    csharp: kd,
    css: Md,
    diff: Ad,
    go: Id,
    graphql: Rd,
    ini: Ld,
    java: Fd,
    javascript: Kd,
    json: Wd,
    kotlin: Yd,
    less: Jd,
    lua: ep,
    makefile: np,
    markdown: ip,
    objectivec: ap,
    perl: lp,
    php: up,
    "php-template": pp,
    plaintext: hp,
    python: gp,
    "python-repl": yp,
    r: Ep,
    ruby: xp,
    rust: Np,
    scss: Sp,
    shell: Tp,
    sql: Cp,
    swift: Fp,
    typescript: Yp,
    vbnet: Zp,
    wasm: Jp,
    xml: ef,
    yaml: nf,
  };
});
var Tf = ah(function (qA, Mf) {
  function pf(e) {
    if (e instanceof Map)
      e.clear =
        e.delete =
        e.set =
          function () {
            throw Error("map is read-only");
          };
    else if (e instanceof Set)
      e.add =
        e.clear =
        e.delete =
          function () {
            throw Error("set is read-only");
          };
    return (
      Object.freeze(e),
      Object.getOwnPropertyNames(e).forEach((t) => {
        let n = e[t],
          r = typeof n;
        if ((r === "object" || r === "function") && !Object.isFrozen(n)) pf(n);
      }),
      e
    );
  }
  class sa {
    constructor(e) {
      if (e.data === void 0) e.data = {};
      ((this.data = e.data), (this.isMatchIgnored = !1));
    }
    ignoreMatch() {
      this.isMatchIgnored = !0;
    }
  }
  function ff(e) {
    return e
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");
  }
  function Ze(e, ...t) {
    let n = Object.create(null);
    for (let r in e) n[r] = e[r];
    return (
      t.forEach(function (r) {
        for (let i in r) n[i] = r[i];
      }),
      n
    );
  }
  var Vv = "</span>",
    af = (e) => !!e.scope,
    Yv = (e, { prefix: t }) => {
      if (e.startsWith("language:")) return e.replace("language:", "language-");
      if (e.includes(".")) {
        let n = e.split(".");
        return [
          `${t}${n.shift()}`,
          ...n.map((r, i) => `${r}${"_".repeat(i + 1)}`),
        ].join(" ");
      }
      return `${t}${e}`;
    };
  class hf {
    constructor(e, t) {
      ((this.buffer = ""), (this.classPrefix = t.classPrefix), e.walk(this));
    }
    addText(e) {
      this.buffer += ff(e);
    }
    openNode(e) {
      if (!af(e)) return;
      let t = Yv(e.scope, { prefix: this.classPrefix });
      this.span(t);
    }
    closeNode(e) {
      if (!af(e)) return;
      this.buffer += Vv;
    }
    value() {
      return this.buffer;
    }
    span(e) {
      this.buffer += `<span class="${e}">`;
    }
  }
  var sf = (e = {}) => {
    let t = { children: [] };
    return (Object.assign(t, e), t);
  };
  class la {
    constructor() {
      ((this.rootNode = sf()), (this.stack = [this.rootNode]));
    }
    get top() {
      return this.stack[this.stack.length - 1];
    }
    get root() {
      return this.rootNode;
    }
    add(e) {
      this.top.children.push(e);
    }
    openNode(e) {
      let t = sf({ scope: e });
      (this.add(t), this.stack.push(t));
    }
    closeNode() {
      if (this.stack.length > 1) return this.stack.pop();
      return;
    }
    closeAllNodes() {
      while (this.closeNode());
    }
    toJSON() {
      return JSON.stringify(this.rootNode, null, 4);
    }
    walk(e) {
      return this.constructor._walk(e, this.rootNode);
    }
    static _walk(e, t) {
      if (typeof t === "string") e.addText(t);
      else if (t.children)
        (e.openNode(t),
          t.children.forEach((n) => this._walk(e, n)),
          e.closeNode(t));
      return e;
    }
    static _collapse(e) {
      if (typeof e === "string") return;
      if (!e.children) return;
      if (e.children.every((t) => typeof t === "string"))
        e.children = [e.children.join("")];
      else
        e.children.forEach((t) => {
          la._collapse(t);
        });
    }
  }
  class mf extends la {
    constructor(e) {
      super();
      this.options = e;
    }
    addText(e) {
      if (e === "") return;
      this.add(e);
    }
    startScope(e) {
      this.openNode(e);
    }
    endScope() {
      this.closeNode();
    }
    __addSublanguage(e, t) {
      let n = e.root;
      if (t) n.scope = `language:${t}`;
      this.add(n);
    }
    toHTML() {
      return new hf(this, this.options).value();
    }
    finalize() {
      return (this.closeAllNodes(), !0);
    }
  }
  function vn(e) {
    if (!e) return null;
    if (typeof e === "string") return e;
    return e.source;
  }
  function gf(e) {
    return bt("(?=", e, ")");
  }
  function Xv(e) {
    return bt("(?:", e, ")*");
  }
  function Zv(e) {
    return bt("(?:", e, ")?");
  }
  function bt(...e) {
    let t = e.map((n) => vn(n)).join("");
    return t;
  }
  function Qv(e) {
    let t = e[e.length - 1];
    if (typeof t === "object" && t.constructor === Object)
      return (e.splice(e.length - 1, 1), t);
    else return {};
  }
  function ca(...e) {
    return (
      "(" + (Qv(e).capture ? "" : "?:") + e.map((r) => vn(r)).join("|") + ")"
    );
  }
  function bf(e) {
    return new RegExp(e.toString() + "|").exec("").length - 1;
  }
  function Jv(e, t) {
    let n = e && e.exec(t);
    return n && n.index === 0;
  }
  var jv = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
  function ua(e, { joinWith: t }) {
    let n = 0;
    return e
      .map((r) => {
        n += 1;
        let i = n,
          o = vn(r),
          a = "";
        while (o.length > 0) {
          let s = jv.exec(o);
          if (!s) {
            a += o;
            break;
          }
          if (
            ((a += o.substring(0, s.index)),
            (o = o.substring(s.index + s[0].length)),
            s[0][0] === "\\" && s[1])
          )
            a += "\\" + String(Number(s[1]) + i);
          else if (((a += s[0]), s[0] === "(")) n++;
        }
        return a;
      })
      .map((r) => `(${r})`)
      .join(t);
  }
  var ex = /\b\B/,
    yf = "[a-zA-Z]\\w*",
    da = "[a-zA-Z_]\\w*",
    _f = "\\b\\d+(\\.\\d+)?",
    Ef =
      "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
    vf = "\\b(0b[01]+)",
    tx =
      "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
    nx = (e = {}) => {
      let t = /^#![ ]*\//;
      if (e.binary) e.begin = bt(t, /.*\b/, e.binary, /\b.*/);
      return Ze(
        {
          scope: "meta",
          begin: t,
          end: /$/,
          relevance: 0,
          "on:begin": (n, r) => {
            if (n.index !== 0) r.ignoreMatch();
          },
        },
        e,
      );
    },
    xn = { begin: "\\\\[\\s\\S]", relevance: 0 },
    rx = {
      scope: "string",
      begin: "'",
      end: "'",
      illegal: "\\n",
      contains: [xn],
    },
    ix = {
      scope: "string",
      begin: '"',
      end: '"',
      illegal: "\\n",
      contains: [xn],
    },
    ox = {
      begin:
        /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/,
    },
    zr = function (e, t, n = {}) {
      let r = Ze({ scope: "comment", begin: e, end: t, contains: [] }, n);
      r.contains.push({
        scope: "doctag",
        begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
        end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
        excludeBegin: !0,
        relevance: 0,
      });
      let i = ca(
        "I",
        "a",
        "is",
        "so",
        "us",
        "to",
        "at",
        "if",
        "in",
        "it",
        "on",
        /[A-Za-z]+['](d|ve|re|ll|t|s|n)/,
        /[A-Za-z]+[-][a-z]+/,
        /[A-Za-z][a-z]{2,}/,
      );
      return (
        r.contains.push({
          begin: bt(/[ ]+/, "(", i, /[.]?[:]?([.][ ]|[ ])/, "){3}"),
        }),
        r
      );
    },
    ax = zr("//", "$"),
    sx = zr("/\\*", "\\*/"),
    lx = zr("#", "$"),
    cx = { scope: "number", begin: _f, relevance: 0 },
    ux = { scope: "number", begin: Ef, relevance: 0 },
    dx = { scope: "number", begin: vf, relevance: 0 },
    px = {
      scope: "regexp",
      begin: /\/(?=[^/\n]*\/)/,
      end: /\/[gimuy]*/,
      contains: [xn, { begin: /\[/, end: /\]/, relevance: 0, contains: [xn] }],
    },
    fx = { scope: "title", begin: yf, relevance: 0 },
    hx = { scope: "title", begin: da, relevance: 0 },
    mx = { begin: "\\.\\s*" + da, relevance: 0 },
    gx = function (e) {
      return Object.assign(e, {
        "on:begin": (t, n) => {
          n.data._beginMatch = t[1];
        },
        "on:end": (t, n) => {
          if (n.data._beginMatch !== t[1]) n.ignoreMatch();
        },
      });
    },
    Ur = Object.freeze({
      __proto__: null,
      APOS_STRING_MODE: rx,
      BACKSLASH_ESCAPE: xn,
      BINARY_NUMBER_MODE: dx,
      BINARY_NUMBER_RE: vf,
      COMMENT: zr,
      C_BLOCK_COMMENT_MODE: sx,
      C_LINE_COMMENT_MODE: ax,
      C_NUMBER_MODE: ux,
      C_NUMBER_RE: Ef,
      END_SAME_AS_BEGIN: gx,
      HASH_COMMENT_MODE: lx,
      IDENT_RE: yf,
      MATCH_NOTHING_RE: ex,
      METHOD_GUARD: mx,
      NUMBER_MODE: cx,
      NUMBER_RE: _f,
      PHRASAL_WORDS_MODE: ox,
      QUOTE_STRING_MODE: ix,
      REGEXP_MODE: px,
      RE_STARTERS_RE: tx,
      SHEBANG: nx,
      TITLE_MODE: fx,
      UNDERSCORE_IDENT_RE: da,
      UNDERSCORE_TITLE_MODE: hx,
    });
  function bx(e, t) {
    if (e.input[e.index - 1] === ".") t.ignoreMatch();
  }
  function yx(e, t) {
    if (e.className !== void 0) ((e.scope = e.className), delete e.className);
  }
  function _x(e, t) {
    if (!t) return;
    if (!e.beginKeywords) return;
    if (
      ((e.begin =
        "\\b(" + e.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)"),
      (e.__beforeBegin = bx),
      (e.keywords = e.keywords || e.beginKeywords),
      delete e.beginKeywords,
      e.relevance === void 0)
    )
      e.relevance = 0;
  }
  function Ex(e, t) {
    if (!Array.isArray(e.illegal)) return;
    e.illegal = ca(...e.illegal);
  }
  function vx(e, t) {
    if (!e.match) return;
    if (e.begin || e.end)
      throw Error("begin & end are not supported with match");
    ((e.begin = e.match), delete e.match);
  }
  function xx(e, t) {
    if (e.relevance === void 0) e.relevance = 1;
  }
  var wx = (e, t) => {
      if (!e.beforeMatch) return;
      if (e.starts) throw Error("beforeMatch cannot be used with starts");
      let n = Object.assign({}, e);
      (Object.keys(e).forEach((r) => {
        delete e[r];
      }),
        (e.keywords = n.keywords),
        (e.begin = bt(n.beforeMatch, gf(n.begin))),
        (e.starts = {
          relevance: 0,
          contains: [Object.assign(n, { endsParent: !0 })],
        }),
        (e.relevance = 0),
        delete n.beforeMatch);
    },
    Nx = [
      "of",
      "and",
      "for",
      "in",
      "not",
      "or",
      "if",
      "then",
      "parent",
      "list",
      "value",
    ],
    kx = "keyword";
  function xf(e, t, n = kx) {
    let r = Object.create(null);
    if (typeof e === "string") i(n, e.split(" "));
    else if (Array.isArray(e)) i(n, e);
    else
      Object.keys(e).forEach(function (o) {
        Object.assign(r, xf(e[o], t, o));
      });
    return r;
    function i(o, a) {
      if (t) a = a.map((s) => s.toLowerCase());
      a.forEach(function (s) {
        let l = s.split("|");
        r[l[0]] = [o, Sx(l[0], l[1])];
      });
    }
  }
  function Sx(e, t) {
    if (t) return Number(t);
    return Mx(e) ? 0 : 1;
  }
  function Mx(e) {
    return Nx.includes(e.toLowerCase());
  }
  var lf = {},
    gt = (e) => {
      console.error(e);
    },
    cf = (e, ...t) => {
      console.log(`WARN: ${e}`, ...t);
    },
    Pt = (e, t) => {
      if (lf[`${e}/${t}`]) return;
      (console.log(`Deprecated as of ${e}. ${t}`), (lf[`${e}/${t}`] = !0));
    },
    Fr = Error();
  function wf(e, t, { key: n }) {
    let r = 0,
      i = e[n],
      o = {},
      a = {};
    for (let s = 1; s <= t.length; s++)
      ((a[s + r] = i[s]), (o[s + r] = !0), (r += bf(t[s - 1])));
    ((e[n] = a), (e[n]._emit = o), (e[n]._multi = !0));
  }
  function Tx(e) {
    if (!Array.isArray(e.begin)) return;
    if (e.skip || e.excludeBegin || e.returnBegin)
      throw (
        gt(
          "skip, excludeBegin, returnBegin not compatible with beginScope: {}",
        ),
        Fr
      );
    if (typeof e.beginScope !== "object" || e.beginScope === null)
      throw (gt("beginScope must be object"), Fr);
    (wf(e, e.begin, { key: "beginScope" }),
      (e.begin = ua(e.begin, { joinWith: "" })));
  }
  function Ax(e) {
    if (!Array.isArray(e.end)) return;
    if (e.skip || e.excludeEnd || e.returnEnd)
      throw (
        gt("skip, excludeEnd, returnEnd not compatible with endScope: {}"),
        Fr
      );
    if (typeof e.endScope !== "object" || e.endScope === null)
      throw (gt("endScope must be object"), Fr);
    (wf(e, e.end, { key: "endScope" }), (e.end = ua(e.end, { joinWith: "" })));
  }
  function Cx(e) {
    if (e.scope && typeof e.scope === "object" && e.scope !== null)
      ((e.beginScope = e.scope), delete e.scope);
  }
  function Ix(e) {
    if ((Cx(e), typeof e.beginScope === "string"))
      e.beginScope = { _wrap: e.beginScope };
    if (typeof e.endScope === "string") e.endScope = { _wrap: e.endScope };
    (Tx(e), Ax(e));
  }
  function Ox(e) {
    function t(a, s) {
      return new RegExp(
        vn(a),
        "m" +
          (e.case_insensitive ? "i" : "") +
          (e.unicodeRegex ? "u" : "") +
          (s ? "g" : ""),
      );
    }
    class n {
      constructor() {
        ((this.matchIndexes = {}),
          (this.regexes = []),
          (this.matchAt = 1),
          (this.position = 0));
      }
      addRule(a, s) {
        ((s.position = this.position++),
          (this.matchIndexes[this.matchAt] = s),
          this.regexes.push([s, a]),
          (this.matchAt += bf(a) + 1));
      }
      compile() {
        if (this.regexes.length === 0) this.exec = () => null;
        let a = this.regexes.map((s) => s[1]);
        ((this.matcherRe = t(ua(a, { joinWith: "|" }), !0)),
          (this.lastIndex = 0));
      }
      exec(a) {
        this.matcherRe.lastIndex = this.lastIndex;
        let s = this.matcherRe.exec(a);
        if (!s) return null;
        let l = s.findIndex((u, d) => d > 0 && u !== void 0),
          c = this.matchIndexes[l];
        return (s.splice(0, l), Object.assign(s, c));
      }
    }
    class r {
      constructor() {
        ((this.rules = []),
          (this.multiRegexes = []),
          (this.count = 0),
          (this.lastIndex = 0),
          (this.regexIndex = 0));
      }
      getMatcher(a) {
        if (this.multiRegexes[a]) return this.multiRegexes[a];
        let s = new n();
        return (
          this.rules.slice(a).forEach(([l, c]) => s.addRule(l, c)),
          s.compile(),
          (this.multiRegexes[a] = s),
          s
        );
      }
      resumingScanAtSamePosition() {
        return this.regexIndex !== 0;
      }
      considerAll() {
        this.regexIndex = 0;
      }
      addRule(a, s) {
        if ((this.rules.push([a, s]), s.type === "begin")) this.count++;
      }
      exec(a) {
        let s = this.getMatcher(this.regexIndex);
        s.lastIndex = this.lastIndex;
        let l = s.exec(a);
        if (this.resumingScanAtSamePosition())
          if (l && l.index === this.lastIndex);
          else {
            let c = this.getMatcher(0);
            ((c.lastIndex = this.lastIndex + 1), (l = c.exec(a)));
          }
        if (l) {
          if (
            ((this.regexIndex += l.position + 1),
            this.regexIndex === this.count)
          )
            this.considerAll();
        }
        return l;
      }
    }
    function i(a) {
      let s = new r();
      if (
        (a.contains.forEach((l) =>
          s.addRule(l.begin, { rule: l, type: "begin" }),
        ),
        a.terminatorEnd)
      )
        s.addRule(a.terminatorEnd, { type: "end" });
      if (a.illegal) s.addRule(a.illegal, { type: "illegal" });
      return s;
    }
    function o(a, s) {
      let l = a;
      if (a.isCompiled) return l;
      ([yx, vx, Ix, wx].forEach((u) => u(a, s)),
        e.compilerExtensions.forEach((u) => u(a, s)),
        (a.__beforeBegin = null),
        [_x, Ex, xx].forEach((u) => u(a, s)),
        (a.isCompiled = !0));
      let c = null;
      if (typeof a.keywords === "object" && a.keywords.$pattern)
        ((a.keywords = Object.assign({}, a.keywords)),
          (c = a.keywords.$pattern),
          delete a.keywords.$pattern);
      if (((c = c || /\w+/), a.keywords))
        a.keywords = xf(a.keywords, e.case_insensitive);
      if (((l.keywordPatternRe = t(c, !0)), s)) {
        if (!a.begin) a.begin = /\B|\b/;
        if (((l.beginRe = t(l.begin)), !a.end && !a.endsWithParent))
          a.end = /\B|\b/;
        if (a.end) l.endRe = t(l.end);
        if (
          ((l.terminatorEnd = vn(l.end) || ""),
          a.endsWithParent && s.terminatorEnd)
        )
          l.terminatorEnd += (a.end ? "|" : "") + s.terminatorEnd;
      }
      if (a.illegal) l.illegalRe = t(a.illegal);
      if (!a.contains) a.contains = [];
      if (
        ((a.contains = [].concat(
          ...a.contains.map(function (u) {
            return Rx(u === "self" ? a : u);
          }),
        )),
        a.contains.forEach(function (u) {
          o(u, l);
        }),
        a.starts)
      )
        o(a.starts, s);
      return ((l.matcher = i(l)), l);
    }
    if (!e.compilerExtensions) e.compilerExtensions = [];
    if (e.contains && e.contains.includes("self"))
      throw Error(
        "ERR: contains `self` is not supported at the top-level of a language.  See documentation.",
      );
    return ((e.classNameAliases = Ze(e.classNameAliases || {})), o(e));
  }
  function Nf(e) {
    if (!e) return !1;
    return e.endsWithParent || Nf(e.starts);
  }
  function Rx(e) {
    if (e.variants && !e.cachedVariants)
      e.cachedVariants = e.variants.map(function (t) {
        return Ze(e, { variants: null }, t);
      });
    if (e.cachedVariants) return e.cachedVariants;
    if (Nf(e)) return Ze(e, { starts: e.starts ? Ze(e.starts) : null });
    if (Object.isFrozen(e)) return Ze(e);
    return e;
  }
  var Dx = "11.11.2";
  class kf extends Error {
    constructor(e, t) {
      super(e);
      ((this.name = "HTMLInjectionError"), (this.html = t));
    }
  }
  var aa = ff,
    uf = Ze,
    df = Symbol("nomatch"),
    Lx = 7,
    Sf = function (e) {
      let t = Object.create(null),
        n = Object.create(null),
        r = [],
        i = !0,
        o =
          "Could not find the language '{}', did you forget to load/include a language module?",
        a = { disableAutodetect: !0, name: "Plain text", contains: [] },
        s = {
          ignoreUnescapedHTML: !1,
          throwUnescapedHTML: !1,
          noHighlightRe: /^(no-?highlight)$/i,
          languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
          classPrefix: "hljs-",
          cssSelector: "pre code",
          languages: null,
          __emitter: mf,
        };
      function l(m) {
        return s.noHighlightRe.test(m);
      }
      function c(m) {
        let E = m.className + " ";
        E += m.parentNode ? m.parentNode.className : "";
        let x = s.languageDetectRe.exec(E);
        if (x) {
          let M = H(x[1]);
          if (!M)
            (cf(o.replace("{}", x[1])),
              cf("Falling back to no-highlight mode for this block.", m));
          return M ? x[1] : "no-highlight";
        }
        return E.split(/\s+/).find((M) => l(M) || H(M));
      }
      function u(m, E, x) {
        let M = "",
          C = "";
        if (typeof E === "object")
          ((M = m), (x = E.ignoreIllegals), (C = E.language));
        else
          (Pt("10.7.0", "highlight(lang, code, ...args) has been deprecated."),
            Pt(
              "10.7.0",
              `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`,
            ),
            (C = m),
            (M = E));
        if (x === void 0) x = !0;
        let P = { code: M, language: C };
        _("before:highlight", P);
        let F = P.result ? P.result : d(P.language, P.code, x);
        return ((F.code = P.code), _("after:highlight", F), F);
      }
      function d(m, E, x, M) {
        let C = Object.create(null);
        function P(A, R) {
          return A.keywords[R];
        }
        function F() {
          if (!B.keywords) {
            se.addText(j);
            return;
          }
          let A = 0;
          B.keywordPatternRe.lastIndex = 0;
          let R = B.keywordPatternRe.exec(j),
            K = "";
          while (R) {
            K += j.substring(A, R.index);
            let Y = Ee.case_insensitive ? R[0].toLowerCase() : R[0],
              de = P(B, Y);
            if (de) {
              let [Oe, Jf] = de;
              if (
                (se.addText(K), (K = ""), (C[Y] = (C[Y] || 0) + 1), C[Y] <= Lx)
              )
                An += Jf;
              if (Oe.startsWith("_")) K += R[0];
              else {
                let jf = Ee.classNameAliases[Oe] || Oe;
                ee(R[0], jf);
              }
            } else K += R[0];
            ((A = B.keywordPatternRe.lastIndex),
              (R = B.keywordPatternRe.exec(j)));
          }
          ((K += j.substring(A)), se.addText(K));
        }
        function te() {
          if (j === "") return;
          let A = null;
          if (typeof B.subLanguage === "string") {
            if (!t[B.subLanguage]) {
              se.addText(j);
              return;
            }
            ((A = d(B.subLanguage, j, !0, Tn[B.subLanguage])),
              (Tn[B.subLanguage] = A._top));
          } else A = p(j, B.subLanguage.length ? B.subLanguage : null);
          if (B.relevance > 0) An += A.relevance;
          se.__addSublanguage(A._emitter, A.language);
        }
        function W() {
          if (B.subLanguage != null) te();
          else F();
          j = "";
        }
        function ee(A, R) {
          if (A === "") return;
          (se.startScope(R), se.addText(A), se.endScope());
        }
        function ce(A, R) {
          let K = 1,
            Y = R.length - 1;
          while (K <= Y) {
            if (!A._emit[K]) {
              K++;
              continue;
            }
            let de = Ee.classNameAliases[A[K]] || A[K],
              Oe = R[K];
            if (de) ee(Oe, de);
            else ((j = Oe), F(), (j = ""));
            K++;
          }
        }
        function ue(A, R) {
          if (A.scope && typeof A.scope === "string")
            se.openNode(Ee.classNameAliases[A.scope] || A.scope);
          if (A.beginScope) {
            if (A.beginScope._wrap)
              (ee(
                j,
                Ee.classNameAliases[A.beginScope._wrap] || A.beginScope._wrap,
              ),
                (j = ""));
            else if (A.beginScope._multi) (ce(A.beginScope, R), (j = ""));
          }
          return ((B = Object.create(A, { parent: { value: B } })), B);
        }
        function pe(A, R, K) {
          let Y = Jv(A.endRe, K);
          if (Y) {
            if (A["on:end"]) {
              let de = new sa(A);
              if ((A["on:end"](R, de), de.isMatchIgnored)) Y = !1;
            }
            if (Y) {
              while (A.endsParent && A.parent) A = A.parent;
              return A;
            }
          }
          if (A.endsWithParent) return pe(A.parent, R, K);
        }
        function Qe(A) {
          if (B.matcher.regexIndex === 0) return ((j += A[0]), 1);
          else return ((Xr = !0), 0);
        }
        function qr(A) {
          let R = A[0],
            K = A.rule,
            Y = new sa(K),
            de = [K.__beforeBegin, K["on:begin"]];
          for (let Oe of de) {
            if (!Oe) continue;
            if ((Oe(A, Y), Y.isMatchIgnored)) return Qe(R);
          }
          if (K.skip) j += R;
          else {
            if (K.excludeBegin) j += R;
            if ((W(), !K.returnBegin && !K.excludeBegin)) j = R;
          }
          return (ue(K, A), K.returnBegin ? 0 : R.length);
        }
        function Wr(A) {
          let R = A[0],
            K = E.substring(A.index),
            Y = pe(B, A, K);
          if (!Y) return df;
          let de = B;
          if (B.endScope && B.endScope._wrap) (W(), ee(R, B.endScope._wrap));
          else if (B.endScope && B.endScope._multi) (W(), ce(B.endScope, A));
          else if (de.skip) j += R;
          else {
            if (!(de.returnEnd || de.excludeEnd)) j += R;
            if ((W(), de.excludeEnd)) j = R;
          }
          do {
            if (B.scope) se.closeNode();
            if (!B.skip && !B.subLanguage) An += B.relevance;
            B = B.parent;
          } while (B !== Y.parent);
          if (Y.starts) ue(Y.starts, A);
          return de.returnEnd ? 0 : R.length;
        }
        function Vr() {
          let A = [];
          for (let R = B; R !== Ee; R = R.parent)
            if (R.scope) A.unshift(R.scope);
          A.forEach((R) => se.openNode(R));
        }
        let yt = {};
        function Mn(A, R) {
          let K = R && R[0];
          if (((j += A), K == null)) return (W(), 0);
          if (
            yt.type === "begin" &&
            R.type === "end" &&
            yt.index === R.index &&
            K === ""
          ) {
            if (((j += E.slice(R.index, R.index + 1)), !i)) {
              let Y = Error(`0 width match regex (${m})`);
              throw ((Y.languageName = m), (Y.badRule = yt.rule), Y);
            }
            return 1;
          }
          if (((yt = R), R.type === "begin")) return qr(R);
          else if (R.type === "illegal" && !x) {
            let Y = Error(
              'Illegal lexeme "' +
                K +
                '" for mode "' +
                (B.scope || "<unnamed>") +
                '"',
            );
            throw ((Y.mode = B), Y);
          } else if (R.type === "end") {
            let Y = Wr(R);
            if (Y !== df) return Y;
          }
          if (R.type === "illegal" && K === "") {
            if (R.index === E.length);
            else
              j += `
`;
            return 1;
          }
          if (Yr > 1e5 && Yr > R.index * 3)
            throw Error(
              "potential infinite loop, way more iterations than matches",
            );
          return ((j += K), K.length);
        }
        let Ee = H(m);
        if (!Ee)
          throw (
            gt(o.replace("{}", m)),
            Error('Unknown language: "' + m + '"')
          );
        let Z = Ox(Ee),
          He = "",
          B = M || Z,
          Tn = {},
          se = new s.__emitter(s);
        Vr();
        let j = "",
          An = 0,
          Je = 0,
          Yr = 0,
          Xr = !1;
        try {
          if (!Ee.__emitTokens) {
            B.matcher.considerAll();
            for (;;) {
              if ((Yr++, Xr)) Xr = !1;
              else B.matcher.considerAll();
              B.matcher.lastIndex = Je;
              let A = B.matcher.exec(E);
              if (!A) break;
              let R = E.substring(Je, A.index),
                K = Mn(R, A);
              Je = A.index + K;
            }
            Mn(E.substring(Je));
          } else Ee.__emitTokens(E, se);
          return (
            se.finalize(),
            (He = se.toHTML()),
            {
              language: m,
              value: He,
              relevance: An,
              illegal: !1,
              _emitter: se,
              _top: B,
            }
          );
        } catch (A) {
          if (A.message && A.message.includes("Illegal"))
            return {
              language: m,
              value: aa(E),
              illegal: !0,
              relevance: 0,
              _illegalBy: {
                message: A.message,
                index: Je,
                context: E.slice(Je - 100, Je + 100),
                mode: A.mode,
                resultSoFar: He,
              },
              _emitter: se,
            };
          else if (i)
            return {
              language: m,
              value: aa(E),
              illegal: !1,
              relevance: 0,
              errorRaised: A,
              _emitter: se,
              _top: B,
            };
          else throw A;
        }
      }
      function f(m) {
        let E = {
          value: aa(m),
          illegal: !1,
          relevance: 0,
          _top: a,
          _emitter: new s.__emitter(s),
        };
        return (E._emitter.addText(m), E);
      }
      function p(m, E) {
        E = E || s.languages || Object.keys(t);
        let x = f(m),
          M = E.filter(H)
            .filter(D)
            .map((W) => d(W, m, !1));
        M.unshift(x);
        let C = M.sort((W, ee) => {
            if (W.relevance !== ee.relevance) return ee.relevance - W.relevance;
            if (W.language && ee.language) {
              if (H(W.language).supersetOf === ee.language) return 1;
              else if (H(ee.language).supersetOf === W.language) return -1;
            }
            return 0;
          }),
          [P, F] = C,
          te = P;
        return ((te.secondBest = F), te);
      }
      function h(m, E, x) {
        let M = (E && n[E]) || x;
        (m.classList.add("hljs"), m.classList.add(`language-${M}`));
      }
      function g(m) {
        let E = null,
          x = c(m);
        if (l(x)) return;
        if (
          (_("before:highlightElement", { el: m, language: x }),
          m.dataset.highlighted)
        ) {
          console.log(
            "Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",
            m,
          );
          return;
        }
        if (m.children.length > 0) {
          if (!s.ignoreUnescapedHTML)
            (console.warn(
              "One of your code blocks includes unescaped HTML. This is a potentially serious security risk.",
            ),
              console.warn(
                "https://github.com/highlightjs/highlight.js/wiki/security",
              ),
              console.warn("The element with unescaped HTML:"),
              console.warn(m));
          if (s.throwUnescapedHTML)
            throw new kf(
              "One of your code blocks includes unescaped HTML.",
              m.innerHTML,
            );
        }
        E = m;
        let M = E.textContent,
          C = x ? u(M, { language: x, ignoreIllegals: !0 }) : p(M);
        if (
          ((m.innerHTML = C.value),
          (m.dataset.highlighted = "yes"),
          h(m, x, C.language),
          (m.result = {
            language: C.language,
            re: C.relevance,
            relevance: C.relevance,
          }),
          C.secondBest)
        )
          m.secondBest = {
            language: C.secondBest.language,
            relevance: C.secondBest.relevance,
          };
        _("after:highlightElement", { el: m, result: C, text: M });
      }
      function b(m) {
        s = uf(s, m);
      }
      let y = () => {
        (S(),
          Pt(
            "10.6.0",
            "initHighlighting() deprecated.  Use highlightAll() now.",
          ));
      };
      function w() {
        (S(),
          Pt(
            "10.6.0",
            "initHighlightingOnLoad() deprecated.  Use highlightAll() now.",
          ));
      }
      let N = !1;
      function S() {
        function m() {
          S();
        }
        if (document.readyState === "loading") {
          if (!N) window.addEventListener("DOMContentLoaded", m, !1);
          N = !0;
          return;
        }
        document.querySelectorAll(s.cssSelector).forEach(g);
      }
      function O(m, E) {
        let x = null;
        try {
          x = E(e);
        } catch (M) {
          if (
            (gt(
              "Language definition for '{}' could not be registered.".replace(
                "{}",
                m,
              ),
            ),
            !i)
          )
            throw M;
          else gt(M);
          x = a;
        }
        if (!x.name) x.name = m;
        if (((t[m] = x), (x.rawDefinition = E.bind(null, e)), x.aliases))
          G(x.aliases, { languageName: m });
      }
      function I(m) {
        delete t[m];
        for (let E of Object.keys(n)) if (n[E] === m) delete n[E];
      }
      function z() {
        return Object.keys(t);
      }
      function H(m) {
        return ((m = (m || "").toLowerCase()), t[m] || t[n[m]]);
      }
      function G(m, { languageName: E }) {
        if (typeof m === "string") m = [m];
        m.forEach((x) => {
          n[x.toLowerCase()] = E;
        });
      }
      function D(m) {
        let E = H(m);
        return E && !E.disableAutodetect;
      }
      function X(m) {
        if (m["before:highlightBlock"] && !m["before:highlightElement"])
          m["before:highlightElement"] = (E) => {
            m["before:highlightBlock"](Object.assign({ block: E.el }, E));
          };
        if (m["after:highlightBlock"] && !m["after:highlightElement"])
          m["after:highlightElement"] = (E) => {
            m["after:highlightBlock"](Object.assign({ block: E.el }, E));
          };
      }
      function q(m) {
        (X(m), r.push(m));
      }
      function J(m) {
        let E = r.indexOf(m);
        if (E !== -1) r.splice(E, 1);
      }
      function _(m, E) {
        let x = m;
        r.forEach(function (M) {
          if (M[x]) M[x](E);
        });
      }
      function T(m) {
        return (
          Pt("10.7.0", "highlightBlock will be removed entirely in v12.0"),
          Pt("10.7.0", "Please use highlightElement now."),
          g(m)
        );
      }
      (Object.assign(e, {
        highlight: u,
        highlightAuto: p,
        highlightAll: S,
        highlightElement: g,
        highlightBlock: T,
        configure: b,
        initHighlighting: y,
        initHighlightingOnLoad: w,
        registerLanguage: O,
        unregisterLanguage: I,
        listLanguages: z,
        getLanguage: H,
        registerAliases: G,
        autoDetection: D,
        inherit: uf,
        addPlugin: q,
        removePlugin: J,
      }),
        (e.debugMode = function () {
          i = !1;
        }),
        (e.safeMode = function () {
          i = !0;
        }),
        (e.versionString = Dx),
        (e.regex = {
          concat: bt,
          lookahead: gf,
          either: ca,
          optional: Zv,
          anyNumberOfTimes: Xv,
        }));
      for (let m in Ur) if (typeof Ur[m] === "object") pf(Ur[m]);
      return (Object.assign(e, Ur), e);
    },
    Bt = Sf({});
  Bt.newInstance = () => Sf({});
  Mf.exports = Bt;
  Bt.HighlightJS = Bt;
  Bt.default = Bt;
});
var Af, Cf;
var If = v(() => {
  ((Af = fe(Tf(), 1)), (Cf = Af.default));
});
function pa(e) {
  let t = Cf.newInstance();
  if (e) o(e);
  return {
    highlight: n,
    highlightAuto: r,
    listLanguages: i,
    register: o,
    registerAlias: a,
    registered: s,
  };
  function n(l, c, u) {
    (Ye(typeof l === "string", "expected `string` as `name`"),
      Ye(typeof c === "string", "expected `string` as `value`"));
    let d = u || Of,
      f = typeof d.prefix === "string" ? d.prefix : Px;
    if (!t.getLanguage(l))
      throw Error("Unknown language: `" + l + "` is not registered");
    t.configure({ __emitter: Rf, classPrefix: f });
    let p = t.highlight(c, { ignoreIllegals: !0, language: l });
    if (p.errorRaised)
      throw Error("Could not highlight with `Highlight.js`", {
        cause: p.errorRaised,
      });
    let h = p._emitter.root,
      g = h.data;
    return ((g.language = p.language), (g.relevance = p.relevance), h);
  }
  function r(l, c) {
    Ye(typeof l === "string", "expected `string` as `value`");
    let d = (c || Of).subset || i(),
      f = -1,
      p = 0,
      h;
    while (++f < d.length) {
      let g = d[f];
      if (!t.getLanguage(g)) continue;
      let b = n(g, l, c);
      if (b.data && b.data.relevance !== void 0 && b.data.relevance > p)
        ((p = b.data.relevance), (h = b));
    }
    return (
      h || {
        type: "root",
        children: [],
        data: { language: void 0, relevance: p },
      }
    );
  }
  function i() {
    return t.listLanguages();
  }
  function o(l, c) {
    if (typeof l === "string")
      (Ye(c !== void 0, "expected `grammar`"), t.registerLanguage(l, c));
    else {
      let u;
      for (u in l) if (Object.hasOwn(l, u)) t.registerLanguage(u, l[u]);
    }
  }
  function a(l, c) {
    if (typeof l === "string")
      (Ye(c !== void 0),
        t.registerAliases(typeof c === "string" ? c : [...c], {
          languageName: l,
        }));
    else {
      let u;
      for (u in l)
        if (Object.hasOwn(l, u)) {
          let d = l[u];
          t.registerAliases(typeof d === "string" ? d : [...d], {
            languageName: u,
          });
        }
    }
  }
  function s(l) {
    return Boolean(t.getLanguage(l));
  }
}
class Rf {
  constructor(e) {
    ((this.options = e),
      (this.root = {
        type: "root",
        children: [],
        data: { language: void 0, relevance: 0 },
      }),
      (this.stack = [this.root]));
  }
  addText(e) {
    if (e === "") return;
    let t = this.stack[this.stack.length - 1],
      n = t.children[t.children.length - 1];
    if (n && n.type === "text") n.value += e;
    else t.children.push({ type: "text", value: e });
  }
  startScope(e) {
    this.openNode(String(e));
  }
  endScope() {
    this.closeNode();
  }
  __addSublanguage(e, t) {
    let n = this.stack[this.stack.length - 1],
      r = e.root.children;
    if (t)
      n.children.push({
        type: "element",
        tagName: "span",
        properties: { className: [t] },
        children: r,
      });
    else n.children.push(...r);
  }
  openNode(e) {
    let t = this,
      n = e.split(".").map(function (o, a) {
        return a ? o + "_".repeat(a) : t.options.classPrefix + o;
      }),
      r = this.stack[this.stack.length - 1],
      i = {
        type: "element",
        tagName: "span",
        properties: { className: n },
        children: [],
      };
    (r.children.push(i), this.stack.push(i));
  }
  closeNode() {
    this.stack.pop();
  }
  finalize() {}
  toHTML() {
    return "";
  }
}
var Of,
  Px = "hljs-";
var Df = v(() => {
  Go();
  If();
  Of = {};
});
var Lf = v(() => {
  of();
  Df();
});
function Bf(e) {
  for (let t of wn(e, "pre")) {
    let n = t.children.find((i) => i.type === "element"),
      r = fa(n);
    if (!n || !r || !Pf.registered(r)) continue;
    ((n.children = Pf.highlight(r, ta(n, { whitespace: "pre" })).children),
      (n.properties.className = [...n.properties.className, "hljs"]));
  }
}
var Pf;
var Uf = v(() => {
  ha();
  gd();
  Lf();
  Pf = pa(oa);
});
function Ux(e) {
  let t = [];
  for (let n of wn(e, "pre")) {
    let r = fa(n.children.find((i) => i.type === "element"));
    if (r) t.push(r);
  }
  return t;
}
function fa(e) {
  if (e?.tagName !== "code") return;
  let t = e.properties.className,
    n = (Array.isArray(t) ? t : []).find(
      (r) => typeof r === "string" && r.startsWith("language-"),
    );
  return typeof n === "string" ? n.slice(9) : void 0;
}
function* wn(e, t) {
  for (let n of e.children) {
    if (n.type !== "element") continue;
    if (n.tagName === t) yield n;
    yield* wn(n, t);
  }
}
async function Ff(e, t = {}) {
  let n = { type: "root", children: e.map((o) => o.block) },
    r = Qo(n, {
      handlers: {
        mark: (o, a) => ({
          type: "element",
          tagName: "mark",
          properties: {},
          children: o.all(a),
        }),
      },
    }),
    i = vo(r, Fx);
  for (let o of wn(i, "a"))
    ((o.properties.target = "_blank"),
      (o.properties.rel = ["noopener", "noreferrer"]));
  if (t.highlight !== !1 && Ux(i).length) {
    await Promise.resolve().then(() => Uf());
    Bf(i);
  }
  for (let o of t.plugins ?? []) await o.popover?.(i);
  return Ho(i, { allowDangerousHtml: !0 });
}
var Fx;
var ha = v(() => {
  tc();
  ru();
  ad();
  Fx = {
    ...ze,
    tagNames: [...(ze.tagNames ?? []), "mark"],
    protocols: { ...ze.protocols, src: [...(ze.protocols?.src ?? []), "data"] },
    clobberPrefix: "mm-",
  };
});
var uw = {};
wa(uw, { default: () => _a });
module.exports = oh(uw);
var ye = require("obsidian");
var ch = 1;
function uh() {
  return `mm-${ch++}`;
}
function me(e) {
  return {
    id: e.id ?? uh(),
    kind: e.kind,
    headingLevel: e.headingLevel ?? 0,
    listMarker: e.listMarker ?? (e.kind === "list" ? "-" : ""),
    text: e.text,
    extraLines: e.extraLines ? [...e.extraLines] : [],
    checkbox: e.checkbox ?? "none",
    foldMode: e.foldMode ?? "none",
    children: e.children ? [...e.children] : [],
  };
}
function Na(e) {
  if (e === "fold") return "<!-- markmap: fold -->";
  if (e === "foldAll") return "<!-- markmap: foldAll -->";
  return null;
}
function dh(e) {
  if (e.checkbox === "checked") return "[x] ";
  if (e.checkbox === "unchecked") return "[ ] ";
  return "";
}
function _t(e, t, n) {
  if (e.kind === "heading") {
    let r = Math.min(6, Math.max(1, e.headingLevel || 1));
    n.push(`${"#".repeat(r)} ${e.text}`);
    let i = Na(e.foldMode);
    if (i) n.push(i);
    for (let o of e.extraLines) n.push(o);
    for (let o of e.children) _t(o, 0, n);
    return;
  }
  if (e.kind === "list") {
    let r = "  ".repeat(t),
      i = e.listMarker || "-";
    n.push(`${r}${i} ${dh(e)}${e.text}`);
    let o = Na(e.foldMode);
    if (o) n.push(`${r}  ${o}`);
    for (let a of e.extraLines) n.push(a);
    for (let a of e.children) _t(a, t + 1, n);
    return;
  }
  for (let r of e.children) _t(r, 0, n);
}
function Qr(e) {
  let t = [];
  if (e.frontmatter) (t.push(e.frontmatter), t.push(""));
  if (e.isVirtualRoot) for (let n of e.root.children) _t(n, 0, t);
  else _t(e.root, 0, t);
  return (
    t.join(`
`) +
    `
`
  );
}
function ka(e) {
  let t = [];
  return (
    _t(e, 0, t),
    t.join(`
`)
  );
}
function Sa(e) {
  let t = {
    frontmatter: `---
markmap:
  colorFreezeLevel: 2
---`,
    isVirtualRoot: !1,
    root: me({
      kind: "heading",
      headingLevel: 1,
      text: e,
      children: [me({ kind: "list", listMarker: "-", text: "Idea 1" })],
    }),
  };
  return Qr(t);
}
var Ut = require("obsidian");
var ph =
    /^\s*<!--\s*(?:markmap:\s*foldAll|fold\s+(?:all|recursively))\s*-->\s*$/i,
  fh = /^\s*<!--\s*(?:markmap:\s*)?fold\s*-->\s*$/i,
  Ma = /\s*<!--\s*(?:markmap:\s*foldAll|fold\s+(?:all|recursively))\s*-->\s*$/i,
  Ta = /\s*<!--\s*(?:markmap:\s*)?fold\s*-->\s*$/i,
  hh = /^(#{1,6})\s+(.*)$/,
  mh = /^([ \t]*)([-*+]|\d+\.)\s+(.*)$/,
  gh = /^\[([ xX])\]\s*(.*)$/,
  bh = /^\s*(```+|~~~+)/;
function yh(e) {
  let t = 0;
  for (let n of e) t += n === "\t" ? 2 : 1;
  return t;
}
function _h(e) {
  let t = e.replace(
    /\r\n/g,
    `
`,
  );
  if (
    !t.startsWith(`---
`) &&
    t !== "---"
  )
    return { frontmatter: null, body: t };
  let n = t.indexOf(
    `
---`,
    3,
  );
  if (n === -1) return { frontmatter: null, body: t };
  let r = n + 4;
  if (
    r < t.length &&
    t[r] !==
      `
` &&
    t[r] !== "\r"
  )
    return { frontmatter: null, body: t };
  let i = t.slice(0, r),
    o = t.slice(r).replace(/^\n/, "");
  return { frontmatter: i, body: o };
}
function Aa(e) {
  if (Ma.test(e)) return { text: e.replace(Ma, ""), foldMode: "foldAll" };
  if (Ta.test(e)) return { text: e.replace(Ta, ""), foldMode: "fold" };
  return { text: e, foldMode: "none" };
}
function Eh(e) {
  let { text: t, foldMode: n } = Aa(e),
    r = "none",
    i = t.match(gh);
  if (i)
    ((r = i[1]?.toLowerCase() === "x" ? "checked" : "unchecked"),
      (t = i[2] ?? ""));
  return { text: t, checkbox: r, foldMode: n };
}
function je(e, t = "MindMap") {
  let { frontmatter: n, body: r } = _h(e),
    i = r.split(`
`),
    o = me({ kind: "root", text: t }),
    a = [{ node: o, indent: -1 }],
    s = null,
    l = null;
  for (let c of i) {
    let u = c.match(bh);
    if (u) {
      let p = u[1] ?? "```";
      if (l === null) l = p[0] ?? "`";
      else if (p[0] === l) l = null;
      if (!s) {
        let h = me({ kind: "list", listMarker: "-", text: "" });
        (o.children.push(h), (s = h));
      }
      s.extraLines.push(c);
      continue;
    }
    if (l !== null) {
      if (s) s.extraLines.push(c);
      continue;
    }
    if (c.trim() === "") continue;
    if (ph.test(c)) {
      if (s) s.foldMode = "foldAll";
      continue;
    }
    if (fh.test(c)) {
      if (s) s.foldMode = "fold";
      continue;
    }
    let d = c.match(hh);
    if (d) {
      let p = d[1].length,
        { text: h, foldMode: g } = Aa(d[2] ?? "");
      while (a.length > 1) {
        let y = a[a.length - 1].node;
        if (y.kind === "list" || (y.kind === "heading" && y.headingLevel >= p))
          a.pop();
        else break;
      }
      let b = me({ kind: "heading", headingLevel: p, text: h, foldMode: g });
      (a[a.length - 1].node.children.push(b),
        a.push({ node: b, indent: -1 }),
        (s = b));
      continue;
    }
    let f = c.match(mh);
    if (f) {
      let p = yh(f[1] ?? ""),
        h = f[2] ?? "-",
        { text: g, checkbox: b, foldMode: y } = Eh(f[3] ?? "");
      while (a.length > 1) {
        let N = a[a.length - 1];
        if (N.node.kind === "list" && N.indent >= p) a.pop();
        else break;
      }
      let w = me({
        kind: "list",
        listMarker: h,
        text: g,
        checkbox: b,
        foldMode: y,
      });
      (a[a.length - 1].node.children.push(w),
        a.push({ node: w, indent: p }),
        (s = w));
      continue;
    }
    if (s) s.extraLines.push(c);
    else {
      let p = me({ kind: "list", listMarker: "-", text: c.trim() });
      (o.children.push(p), (s = p));
    }
  }
  if (
    o.children.length === 1 &&
    o.children[0].kind === "heading" &&
    o.children[0].headingLevel === 1
  )
    return { frontmatter: n, root: o.children[0], isVirtualRoot: !1 };
  return { frontmatter: n, root: o, isVirtualRoot: !0 };
}
function ne(e, t, n = null, r = -1) {
  if (e.id === t) return { node: e, parent: n, index: r };
  for (let i = 0; i < e.children.length; i++) {
    let o = ne(e.children[i], t, e, i);
    if (o) return o;
  }
  return null;
}
function In(e, t) {
  for (let n of e.children) if (n.id === t || In(n, t)) return !0;
  return !1;
}
function zt(e) {
  if (e.kind === "heading")
    ((e.kind = "list"), (e.headingLevel = 0), (e.listMarker = "-"));
  for (let t of e.children) zt(t);
}
function Cn(e, t) {
  if (t.kind === "list") {
    zt(e);
    return;
  }
  if (t.kind === "heading") {
    if (e.kind === "heading") {
      let n = t.headingLevel + 1;
      if (n > 6) {
        zt(e);
        return;
      }
      let r = n - e.headingLevel;
      Ia(e, r);
    }
    return;
  }
}
function Ia(e, t) {
  if (e.kind !== "heading") return;
  let n = e.headingLevel + t;
  if (n > 6) {
    zt(e);
    return;
  }
  e.headingLevel = Math.max(1, n);
  for (let r of e.children) Ia(r, t);
}
function $t(e) {
  if (e.kind !== "heading") return;
  let t = !1,
    n = [];
  for (let r = 0; r < e.children.length; r++) {
    let i = e.children[r];
    if (i.kind === "heading") {
      t = !0;
      continue;
    }
    if (!t || i.kind !== "list") continue;
    if (i.checkbox === "none" && e.headingLevel < 6)
      ((i.kind = "heading"),
        (i.headingLevel = e.headingLevel + 1),
        (i.listMarker = ""));
    else (n.push(i), e.children.splice(r, 1), r--);
  }
  if (n.length > 0) {
    let r = e.children.findIndex((o) => o.kind === "heading"),
      i = r === -1 ? e.children.length : r;
    e.children.splice(i, 0, ...n);
  }
}
function Oa(e, t, n = "New node") {
  let r = ne(e.root, t);
  if (!r) return null;
  let o =
    r.node.kind === "heading" &&
    r.node.headingLevel < 6 &&
    r.node.children.some((a) => a.kind === "heading")
      ? me({ kind: "heading", headingLevel: r.node.headingLevel + 1, text: n })
      : me({ kind: "list", listMarker: "-", text: n });
  return ((r.node.foldMode = "none"), r.node.children.push(o), o);
}
function Ra(e, t, n = "New node") {
  let r = ne(e.root, t);
  if (!r || !r.parent) return null;
  let i =
    r.node.kind === "heading"
      ? me({ kind: "heading", headingLevel: r.node.headingLevel, text: n })
      : me({ kind: "list", listMarker: r.node.listMarker || "-", text: n });
  return (r.parent.children.splice(r.index + 1, 0, i), i);
}
function Da(e, t, n) {
  let r = ne(e.root, t);
  if (!r) return !1;
  if (((r.node.text = n), e.isVirtualRoot && t === e.root.id)) {
    ((e.root.kind = "heading"),
      (e.root.headingLevel = 1),
      (e.isVirtualRoot = !1));
    for (let i of e.root.children)
      if (i.kind === "heading" && i.headingLevel <= 1) Cn(i, e.root);
    $t(e.root);
  }
  return !0;
}
function Jr(e, t) {
  if (e.root.id === t) return null;
  let n = ne(e.root, t);
  if (!n || !n.parent) return null;
  let [r] = n.parent.children.splice(n.index, 1);
  if (!r) return null;
  let i = n.parent.children,
    o = i[n.index]?.id ?? i[n.index - 1]?.id ?? n.parent.id;
  return { deleted: r, fallbackSelectionId: o };
}
function La(e, t, n, r) {
  if (t === n || t === e.root.id) return !1;
  let i = ne(e.root, t),
    o = ne(e.root, n);
  if (!i || !i.parent || !o) return !1;
  if (In(i.node, n)) return !1;
  if (r !== "child" && !o.parent) return !1;
  i.parent.children.splice(i.index, 1);
  let a = ne(e.root, n);
  if (!a) return !1;
  if (r === "child")
    return (
      (a.node.foldMode = "none"),
      Cn(i.node, a.node),
      a.node.children.push(i.node),
      $t(a.node),
      !0
    );
  let s = a.parent;
  Cn(i.node, s);
  let l = r === "before" ? a.index : a.index + 1;
  return (s.children.splice(l, 0, i.node), $t(s), !0);
}
function jr(e, t) {
  let n = ne(e.root, t);
  if (!n) return !1;
  let r = n.node;
  if (r.id === e.root.id && !e.isVirtualRoot) return !1;
  if (r.checkbox === "none") {
    if (r.kind === "heading") zt(r);
    if (((r.checkbox = "unchecked"), n.parent)) $t(n.parent);
  } else r.checkbox = r.checkbox === "checked" ? "unchecked" : "checked";
  return !0;
}
function Pa(e, t) {
  let n = ne(e.root, t);
  if (!n || n.node.checkbox === "none") return !1;
  return ((n.node.checkbox = "none"), !0);
}
function ei(e, t) {
  let n = ne(e.root, t);
  if (!n) return null;
  return ka(n.node);
}
function Ba(e, t, n) {
  let r = n.trim();
  if (!r) return [];
  let i = ne(e.root, t);
  if (!i) return [];
  let o = je(r),
    a = o.isVirtualRoot ? o.root.children : [o.root];
  if (a.length === 0) return [];
  i.node.foldMode = "none";
  for (let s of a) (Cn(s, i.node), i.node.children.push(s));
  return ($t(i.node), a);
}
function Ca(e, t, n) {
  let r = ne(e.root, t);
  if (!r) return !1;
  if (r.node.foldMode === n) return !1;
  if (r.node.foldMode === "foldAll" && n === "none") {
    for (let i of r.node.children)
      if (i.children.length > 0 && i.foldMode === "none")
        i.foldMode = "foldAll";
  }
  return ((r.node.foldMode = n), !0);
}
function Ua(e) {
  let t = !1,
    n = (r, i) => {
      if (i >= 1 && r.children.length > 0 && r.foldMode === "none")
        ((r.foldMode = "fold"), (t = !0));
      for (let o of r.children) n(o, i + 1);
    };
  return (n(e.root, 0), t);
}
function Fa(e) {
  let t = !1,
    n = (r) => {
      if (r.foldMode !== "none") ((r.foldMode = "none"), (t = !0));
      for (let i of r.children) n(i);
    };
  return (n(e.root), t);
}
function za(e, t) {
  let n = !1,
    r = (i, o) => {
      if (i.children.length > 0) {
        if (t.has(i.id)) {
          if (!o && i.foldMode === "none") {
            if (Ca(e, i.id, "fold")) n = !0;
          }
        } else if (i.foldMode !== "none") {
          if (Ca(e, i.id, "none")) n = !0;
        }
      }
      let a = o || i.foldMode === "foldAll";
      for (let s of i.children) r(s, a);
    };
  return (r(e.root, !1), n);
}
function On(e) {
  let t = [],
    n = 0,
    r = 0,
    i = null;
  for (let o = 0; o < e.length; o++) {
    let a = e[o];
    if (i) {
      if (a === i && e[o - 1] !== "\\") i = null;
      continue;
    }
    if (a === '"' || a === "'") i = a;
    else if (a === "[" || a === "{") r++;
    else if (a === "]" || a === "}") r = Math.max(0, r - 1);
    else if (a === "," && r === 0) (t.push(e.slice(n, o)), (n = o + 1));
  }
  return (t.push(e.slice(n)), t);
}
function ti(e, t, n) {
  let r = e.frontmatter;
  if (!r)
    return (
      (e.frontmatter = `---
markmap:
  ${t}: ${n}
---`),
      !0
    );
  let i = r.split(`
`);
  if (i.length < 2 || i[0]?.trim() !== "---")
    return (
      (e.frontmatter = `---
markmap:
  ${t}: ${n}
---`),
      e.frontmatter !== r
    );
  let o = i.length - 1,
    a = i.findIndex((p, h) => h > 0 && h < o && /^markmap\s*:/.test(p));
  if (a === -1)
    return (
      i.splice(o, 0, "markmap:", `  ${t}: ${n}`),
      (e.frontmatter = i.join(`
`)),
      e.frontmatter !== r
    );
  let l = i[a].replace(/^markmap\s*:/, "").trim();
  if (l.length > 0) {
    let p = [];
    if (l.startsWith("{") && l.endsWith("}")) {
      let b = l.slice(1, -1).trim();
      if (b.length > 0)
        for (let y of On(b)) {
          let w = y.indexOf(":");
          if (w === -1) continue;
          let N = y.slice(0, w).trim(),
            S = y.slice(w + 1).trim();
          if (N) p.push([N, S]);
        }
    }
    let h = p.findIndex(([b]) => b === t);
    if (h >= 0) p[h] = [t, n];
    else p.push([t, n]);
    let g = ["markmap:", ...p.map(([b, y]) => `  ${b}: ${y}`)];
    return (
      i.splice(a, 1, ...g),
      (e.frontmatter = i.join(`
`)),
      e.frontmatter !== r
    );
  }
  let c = a + 1,
    u = "  ",
    d = -1,
    f = new RegExp(`^(\\s+)${t}\\s*:`);
  while (c < o) {
    let p = i[c];
    if (p.trim() === "" || p.trim().startsWith("#")) {
      c++;
      continue;
    }
    let h = p.match(/^(\s+)/);
    if (!h) break;
    if (u === "  ") u = h[1];
    let g = p.match(f);
    if (g) ((d = c), (u = g[1]));
    c++;
  }
  if (d >= 0) i[d] = `${u}${t}: ${n}`;
  else {
    let p = c;
    while (p > a + 1 && i[p - 1].trim() === "") p--;
    i.splice(p, 0, `${u}${t}: ${n}`);
  }
  return (
    (e.frontmatter = i.join(`
`)),
    e.frontmatter !== r
  );
}
function Et(e, t) {
  if (e.id === t) return [];
  for (let n = 0; n < e.children.length; n++) {
    let r = Et(e.children[n], t);
    if (r !== null) return [n, ...r];
  }
  return null;
}
function ni(e, t) {
  let n = e;
  for (let r of t) {
    let i = n.children[r];
    if (!i) break;
    n = i;
  }
  return n;
}
class ri {
  entries = [];
  cursor = -1;
  maxEntries;
  constructor(e = 100) {
    this.maxEntries = e;
  }
  reset(e, t = []) {
    ((this.entries = [{ markdown: e, selectedPath: [...t] }]),
      (this.cursor = 0));
  }
  push(e, t = []) {
    let n = this.entries[this.cursor];
    if (n && n.markdown === e) {
      n.selectedPath = [...t];
      return;
    }
    if (
      ((this.entries = this.entries.slice(0, this.cursor + 1)),
      this.entries.push({ markdown: e, selectedPath: [...t] }),
      this.entries.length > this.maxEntries)
    )
      this.entries.shift();
    this.cursor = this.entries.length - 1;
  }
  canUndo() {
    return this.cursor > 0;
  }
  canRedo() {
    return this.cursor >= 0 && this.cursor < this.entries.length - 1;
  }
  undo() {
    if (!this.canUndo()) return null;
    return (this.cursor--, this.entries[this.cursor] ?? null);
  }
  redo() {
    if (!this.canRedo()) return null;
    return (this.cursor++, this.entries[this.cursor] ?? null);
  }
}
var Ga = require("obsidian");
function $a(e, t, n, r = "tree") {
  if (n) return "child";
  let i = r === "org-chart" ? e : t;
  if (i < 0.25) return "before";
  if (i > 0.75) return "after";
  return "child";
}
function Ha(e, t, n) {
  let r = e.metaKey || e.ctrlKey,
    i = e.key;
  if (r && i.toLowerCase() === "z")
    return e.shiftKey ? { type: "redo" } : { type: "undo" };
  if (r && i.toLowerCase() === "y") return { type: "redo" };
  let o = n ?? t.root.id,
    a = ne(t.root, o);
  if (!a) return null;
  if (r && i === "Enter") return { type: "toggle-checkbox", nodeId: o };
  if (r && i.toLowerCase() === "c") return { type: "copy", nodeId: o };
  if (r && i.toLowerCase() === "x") return { type: "cut", nodeId: o };
  if (r && i.toLowerCase() === "v") return { type: "paste", nodeId: o };
  switch (i) {
    case "Tab":
    case "Insert":
      return { type: "add-child", nodeId: o };
    case "Enter":
      return o === t.root.id
        ? { type: "add-child", nodeId: o }
        : { type: "add-sibling", nodeId: o };
    case "F2":
      return { type: "edit", nodeId: o };
    case "Delete":
    case "Backspace":
      return o !== t.root.id ? { type: "delete", nodeId: o } : null;
    case "ArrowLeft":
      return a.parent ? { type: "select", nodeId: a.parent.id } : null;
    case "ArrowRight":
      return a.node.foldMode === "none" && a.node.children.length > 0
        ? { type: "select", nodeId: a.node.children[0].id }
        : null;
    case "ArrowUp":
      return a.parent && a.index > 0
        ? { type: "select", nodeId: a.parent.children[a.index - 1].id }
        : null;
    case "ArrowDown":
      return a.parent && a.index < a.parent.children.length - 1
        ? { type: "select", nodeId: a.parent.children[a.index + 1].id }
        : null;
    default:
      return null;
  }
}
var vh = 5;
class ii {
  container;
  svgEl;
  renderer;
  cb;
  editorEl = null;
  editingNodeId = null;
  cancelActiveEditor = null;
  drag = null;
  ghostEl = null;
  dropIndicatorEl;
  constructor(e, t, n, r) {
    ((this.container = e),
      (this.svgEl = t),
      (this.renderer = n),
      (this.cb = r),
      (this.dropIndicatorEl = document.createElement("div")),
      (this.dropIndicatorEl.className = "obsmindmap-drop-indicator"),
      this.container.appendChild(this.dropIndicatorEl),
      this.svgEl.addEventListener("click", this.handleSvgClick),
      this.svgEl.addEventListener("dblclick", this.handleSvgDblClick, !0),
      this.svgEl.addEventListener("contextmenu", this.handleContextMenu),
      this.svgEl.addEventListener("pointerdown", this.handlePointerDown, !0),
      window.addEventListener("pointermove", this.handlePointerMove),
      window.addEventListener("pointerup", this.handlePointerUp),
      this.container.addEventListener("keydown", this.handleKeyDown));
  }
  getNodeIdFromEvent(e) {
    let t = this.renderer.hitAtClient(e.clientX, e.clientY);
    if (t?.nodeId) return t.nodeId;
    return e.target?.closest?.("g[data-node-id]")?.dataset.nodeId ?? null;
  }
  isInteractiveTarget(e) {
    let t = this.renderer.hitAtClient(e.clientX, e.clientY);
    return t?.kind === "toggle" || t?.kind === "link" || t?.kind === "action";
  }
  handleSvgClick = (e) => {
    if (this.isInteractiveTarget(e)) return;
    let t = this.getNodeIdFromEvent(e);
    if (t) (this.cb.onSelect(t), this.container.focus({ preventScroll: !0 }));
  };
  handleSvgDblClick = (e) => {
    if (this.isInteractiveTarget(e)) return;
    let t = this.getNodeIdFromEvent(e);
    if (t)
      (e.preventDefault(),
        e.stopPropagation(),
        e.stopImmediatePropagation(),
        this.cb.onSelect(t),
        this.startInlineEdit(t));
  };
  handleContextMenu = (e) => {
    let t = this.getNodeIdFromEvent(e);
    if (!t) return;
    (e.preventDefault(), e.stopPropagation(), this.cb.onSelect(t));
    let n = this.cb.getDoc(),
      r = ne(n.root, t);
    if (!r) return;
    let i = t === n.root.id,
      o = new Ga.Menu();
    if (
      (o.addItem((a) =>
        a
          .setTitle("Add child")
          .setIcon("plus")
          .onClick(() => this.cb.onAddChild(t)),
      ),
      !i)
    )
      o.addItem((a) =>
        a
          .setTitle("Add sibling")
          .setIcon("corner-down-right")
          .onClick(() => this.cb.onAddSibling(t)),
      );
    if (
      (o.addItem((a) =>
        a
          .setTitle("Edit")
          .setIcon("pencil")
          .onClick(() => this.startInlineEdit(t)),
      ),
      o.addSeparator(),
      !i)
    ) {
      if (
        (o.addItem((a) =>
          a
            .setTitle(
              r.node.checkbox === "none" ? "Add checkbox" : "Toggle checkbox",
            )
            .setIcon("check-square")
            .onClick(() => this.cb.onToggleCheckbox(t)),
        ),
        r.node.checkbox !== "none")
      )
        o.addItem((a) =>
          a
            .setTitle("Remove checkbox")
            .setIcon("square")
            .onClick(() => this.cb.onRemoveCheckbox(t)),
        );
      o.addSeparator();
    }
    if (
      (o.addItem((a) =>
        a
          .setTitle("Copy")
          .setIcon("copy")
          .onClick(() => void this.cb.onCopy(t)),
      ),
      !i)
    )
      o.addItem((a) =>
        a
          .setTitle("Cut")
          .setIcon("scissors")
          .onClick(() => void this.cb.onCut(t)),
      );
    if (
      (o.addItem((a) =>
        a
          .setTitle("Paste as child")
          .setIcon("clipboard")
          .onClick(() => void this.cb.onPaste(t)),
      ),
      !i)
    )
      (o.addSeparator(),
        o.addItem((a) =>
          a
            .setTitle("Delete")
            .setIcon("trash")
            .onClick(() => this.cb.onDelete(t)),
        ));
    o.showAtMouseEvent(e);
  };
  startInlineEdit(e) {
    this.cancelInlineEdit();
    let t = this.cb.getDoc(),
      n = ne(t.root, e);
    if (!n) return;
    let r = this.renderer.getNodeScreenRect(e),
      i = this.renderer.getNodeElement(e);
    if (!r && !i) return;
    let o = r
        ? { left: r.x, top: r.y, width: r.width, height: r.height }
        : i.getBoundingClientRect(),
      a = this.container.getBoundingClientRect(),
      s = document.createElement("textarea");
    ((s.className = "obsmindmap-inline-editor"),
      (s.value = n.node.text),
      (s.rows = 1));
    let l = Math.max(240, a.width - 16),
      c = Math.max(
        260,
        o.width + 48,
        Math.min(520, n.node.text.length * 8 + 32),
      ),
      u = Math.min(l, c),
      d = Math.max(8, Math.min(o.left - a.left, a.width - u - 8));
    ((s.style.left = `${d}px`), (s.style.width = `${u}px`));
    let f = () => {
        s.style.height = "auto";
        let b = Math.min(240, Math.max(32, s.scrollHeight));
        s.style.height = `${b}px`;
        let y = Math.max(8, a.height - b - 8),
          w = o.top - a.top;
        s.style.top = `${Math.max(8, Math.min(w, y))}px`;
      },
      p = !1,
      h = () => {
        if (p) return;
        p = !0;
        let b = s.value.replace(/\r?\n/g, " ").trim();
        if ((this.cleanupEditor(), b !== n.node.text)) this.cb.onEditText(e, b);
        this.container.focus({ preventScroll: !0 });
      },
      g = () => {
        if (p) return;
        ((p = !0),
          this.cleanupEditor(),
          this.container.focus({ preventScroll: !0 }));
      };
    (s.addEventListener("input", f),
      s.addEventListener("keydown", (b) => {
        if ((b.stopPropagation(), b.key === "Enter" && !b.shiftKey))
          (b.preventDefault(), h());
        else if (b.key === "Escape") (b.preventDefault(), g());
      }),
      s.addEventListener("blur", h),
      (this.editorEl = s),
      (this.editingNodeId = e),
      (this.cancelActiveEditor = g),
      this.container.appendChild(s),
      f(),
      s.focus(),
      s.select(),
      (s.scrollTop = 0));
  }
  cancelInlineEdit() {
    if (this.cancelActiveEditor) this.cancelActiveEditor();
    else if (this.editorEl) this.cleanupEditor();
  }
  cleanupEditor() {
    (this.editorEl?.remove(),
      (this.editorEl = null),
      (this.editingNodeId = null),
      (this.cancelActiveEditor = null));
  }
  handleKeyDown = (e) => {
    if (this.editingNodeId !== null) return;
    let t = Ha(e, this.cb.getDoc(), this.cb.getSelectedId());
    if (!t) return;
    switch ((e.preventDefault(), t.type)) {
      case "undo":
        this.cb.onUndo();
        return;
      case "redo":
        this.cb.onRedo();
        return;
      case "toggle-checkbox":
        this.cb.onToggleCheckbox(t.nodeId);
        return;
      case "copy":
        this.cb.onCopy(t.nodeId);
        return;
      case "cut":
        this.cb.onCut(t.nodeId);
        return;
      case "paste":
        this.cb.onPaste(t.nodeId);
        return;
      case "add-child":
        this.cb.onAddChild(t.nodeId);
        return;
      case "add-sibling":
        this.cb.onAddSibling(t.nodeId);
        return;
      case "edit":
        this.startInlineEdit(t.nodeId);
        return;
      case "delete":
        this.cb.onDelete(t.nodeId);
        return;
      case "select":
        this.cb.onSelect(t.nodeId);
        return;
    }
  };
  handlePointerDown = (e) => {
    if (e.button !== 0 || this.editingNodeId !== null) return;
    if (this.isInteractiveTarget(e)) return;
    let t = this.getNodeIdFromEvent(e);
    if (!t) return;
    let n = this.cb.getDoc();
    if (t === n.root.id) return;
    (e.stopPropagation(),
      (this.drag = {
        sourceId: t,
        startX: e.clientX,
        startY: e.clientY,
        active: !1,
        targetId: null,
        position: null,
      }));
  };
  handlePointerMove = (e) => {
    if (!this.drag) return;
    let t = e.clientX - this.drag.startX,
      n = e.clientY - this.drag.startY;
    if (!this.drag.active) {
      if (Math.hypot(t, n) < vh) return;
      ((this.drag.active = !0), this.startDragVisuals(this.drag.sourceId));
    }
    let r = this.container.getBoundingClientRect();
    if (this.ghostEl)
      ((this.ghostEl.style.left = `${e.clientX - r.left + 12}px`),
        (this.ghostEl.style.top = `${e.clientY - r.top + 12}px`));
    let i = this.getNodeIdFromEvent(e);
    if (!i) {
      this.clearDropTarget();
      return;
    }
    let o = this.cb.getDoc(),
      a = ne(o.root, this.drag.sourceId);
    if (!a || i === this.drag.sourceId || In(a.node, i)) {
      this.clearDropTarget();
      return;
    }
    let s = this.renderer.getNodeScreenRect(i),
      l = this.renderer.getNodeElement(i);
    if (!s && !l) {
      this.clearDropTarget();
      return;
    }
    let c = s
        ? { left: s.x, top: s.y, width: s.width, height: s.height }
        : l.getBoundingClientRect(),
      u = this.renderer.getLayoutName(),
      d = c.width > 0 ? (e.clientX - c.left) / c.width : 0.5,
      f = c.height > 0 ? (e.clientY - c.top) / c.height : 0.5,
      p = $a(d, f, i === o.root.id, u);
    ((this.drag.targetId = i),
      (this.drag.position = p),
      this.showDropIndicator(c, r, p, u));
  };
  handlePointerUp = () => {
    if (!this.drag) return;
    let { active: e, sourceId: t, targetId: n, position: r } = this.drag;
    if ((this.endDragVisuals(), (this.drag = null), e && n && r))
      this.cb.onMove(t, n, r);
  };
  startDragVisuals(e) {
    let t = this.cb.getDoc(),
      n = ne(t.root, e);
    this.renderer.getNodeElement(e)?.classList.add("is-drag-source");
    let i = document.createElement("div");
    ((i.className = "obsmindmap-drag-ghost"),
      (i.textContent = n?.node.text || "Moving node"),
      (this.ghostEl = i),
      this.container.appendChild(i));
  }
  showDropIndicator(e, t, n, r) {
    let i = this.dropIndicatorEl;
    ((i.className = `obsmindmap-drop-indicator mode-${n}`),
      (i.style.display = "block"));
    let o = e.left - t.left,
      a = e.top - t.top,
      s = Math.max(40, e.width),
      l = Math.max(20, e.height);
    if (n === "before")
      if (r === "org-chart")
        ((i.style.left = `${o - 3}px`),
          (i.style.top = `${a}px`),
          (i.style.width = "3px"),
          (i.style.height = `${l}px`));
      else
        ((i.style.left = `${o}px`),
          (i.style.top = `${a - 3}px`),
          (i.style.width = `${s}px`),
          (i.style.height = "3px"));
    else if (n === "after")
      if (r === "org-chart")
        ((i.style.left = `${o + e.width + 1}px`),
          (i.style.top = `${a}px`),
          (i.style.width = "3px"),
          (i.style.height = `${l}px`));
      else
        ((i.style.left = `${o}px`),
          (i.style.top = `${a + e.height + 1}px`),
          (i.style.width = `${s}px`),
          (i.style.height = "3px"));
    else
      ((i.style.left = `${o - 3}px`),
        (i.style.top = `${a - 3}px`),
        (i.style.width = `${s + 6}px`),
        (i.style.height = `${l + 6}px`));
  }
  clearDropTarget() {
    if (this.drag) ((this.drag.targetId = null), (this.drag.position = null));
    this.dropIndicatorEl.style.display = "none";
  }
  endDragVisuals() {
    if (this.drag)
      this.renderer
        .getNodeElement(this.drag.sourceId)
        ?.classList.remove("is-drag-source");
    (this.ghostEl?.remove(),
      (this.ghostEl = null),
      (this.dropIndicatorEl.style.display = "none"));
  }
  destroy() {
    (this.cancelInlineEdit(),
      this.endDragVisuals(),
      this.dropIndicatorEl.remove(),
      this.svgEl.removeEventListener("click", this.handleSvgClick),
      this.svgEl.removeEventListener("dblclick", this.handleSvgDblClick, !0),
      this.svgEl.removeEventListener("contextmenu", this.handleContextMenu),
      this.svgEl.removeEventListener("pointerdown", this.handlePointerDown, !0),
      window.removeEventListener("pointermove", this.handlePointerMove),
      window.removeEventListener("pointerup", this.handlePointerUp),
      this.container.removeEventListener("keydown", this.handleKeyDown));
  }
}
function Ht(e, t) {
  return [1, 0, 0, 1, e, t];
}
function Ka(e, t, n) {
  return [e, 0, 0, e, t * (1 - e), n * (1 - e)];
}
function Gt(e, t) {
  let [n, r, i, o, a, s] = e,
    [l, c, u, d, f, p] = t;
  return [
    n * l + i * c,
    r * l + o * c,
    n * u + i * d,
    r * u + o * d,
    n * f + i * p + a,
    r * f + o * p + s,
  ];
}
function vt(e) {
  let [t, n, r, i] = [1 / 0, 1 / 0, -1 / 0, -1 / 0];
  for (let o of e)
    ((t = Math.min(t, o.x)),
      (n = Math.min(n, o.y)),
      (r = Math.max(r, o.x + o.width)),
      (i = Math.max(i, o.y + o.height)));
  if (t > r) return { x: 0, y: 0, width: 0, height: 0 };
  return { x: t, y: n, width: r - t, height: i - n };
}
function oi(e, t) {
  return {
    x: e.x - t,
    y: e.y - t,
    width: e.width + t * 2,
    height: e.height + t * 2,
  };
}
var xh = { left: "right", right: "left", top: "bottom", bottom: "top" };
function ai(e) {
  return xh[e];
}
function qa(e, t) {
  if (e.id === t) return [e];
  for (let n of e.children) {
    let r = qa(n, t);
    if (r) return [e, ...r];
  }
}
function Wa(e, t) {
  return qa(e, t)?.at(-1);
}
function Va(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n += 1)
    ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
  return (t >>> 0).toString(36).padStart(7, "0");
}
function si(e) {
  return e.length > 0 && e.length <= 100 && !/[;{}<>\\'"]|\/\*/.test(e);
}
var oe = {
    number(e, t = !1) {
      return (n, r) => {
        if (typeof n !== "number" || !Number.isFinite(n))
          return { warning: `\`${r}\` must be a number` };
        if (n < e || (t && !Number.isInteger(n)))
          return {
            warning: `\`${r}\` must be ${t ? "an integer " : ""}>= ${e}`,
          };
        return { value: n };
      };
    },
    string() {
      return (e, t) =>
        typeof e === "string" && e.trim() && e.length <= 100
          ? { value: e.trim() }
          : { warning: `\`${t}\` must be a non-empty string` };
    },
    oneOf(e) {
      return (t, n) =>
        e.includes(t)
          ? { value: t }
          : {
              warning: `\`${n}\` must be one of ${e.map((r) => `\`${r}\``).join(", ")}`,
            };
    },
    boolean() {
      return (e, t) =>
        typeof e === "boolean"
          ? { value: e }
          : { warning: `\`${t}\` must be true or false` };
    },
    colors() {
      return (e, t) => {
        let n = typeof e === "string" ? [e] : e;
        if (!Array.isArray(n) || !n.length)
          return { warning: `\`${t}\` must be a color or a list of colors` };
        let r = n
          .filter((i) => typeof i === "string" && si(i.trim()))
          .map((i) => i.trim());
        return {
          value: r.length ? r : void 0,
          warning:
            r.length < n.length
              ? `\`${t}\` has invalid colors, which were ignored`
              : void 0,
        };
      };
    },
  },
  wh = {
    foldLevel: oe.number(0, !0),
    wrapWidth: oe.number(0),
    levelGap: oe.number(0),
    siblingGap: oe.number(0),
    zoom: oe.boolean(),
    pan: oe.boolean(),
    fitPadding: oe.number(0),
    fitMaxScale: oe.number(0.01),
    minScale: oe.number(0.001),
    maxScale: oe.number(0.01),
    duration: oe.number(0),
    layout: oe.string(),
    theme: oe.string(),
    colorScheme: oe.oneOf(["light", "dark", "auto"]),
  };
function li(e, t) {
  let n = {},
    r = {},
    i = [];
  if (e == null) return { options: n, rest: r, warnings: i };
  if (typeof e !== "object" || Array.isArray(e))
    return {
      options: n,
      rest: r,
      warnings: ["`markmap` options must be an object"],
    };
  for (let [o, a] of Object.entries(e)) {
    let s = Object.hasOwn(t, o) ? t[o] : void 0;
    if (!s) {
      r[o] = a;
      continue;
    }
    let { value: l, warning: c } = s(a, o);
    if (c) i.push(c);
    if (l !== void 0) n[o] = l;
  }
  return { options: n, rest: r, warnings: i };
}
function Ya(e) {
  return li(e, wh);
}
function Xa(e) {
  return Object.keys(e).map((t) => `Unknown option \`${t}\``);
}
function Nh(e) {
  var t = 0,
    n = e.children,
    r = n && n.length;
  if (!r) t = 1;
  else while (--r >= 0) t += n[r].value;
  e.value = t;
}
function ci() {
  return this.eachAfter(Nh);
}
function ui(e) {
  var t = this,
    n,
    r = [t],
    i,
    o,
    a;
  do {
    ((n = r.reverse()), (r = []));
    while ((t = n.pop()))
      if ((e(t), (i = t.children), i))
        for (o = 0, a = i.length; o < a; ++o) r.push(i[o]);
  } while (r.length);
  return this;
}
function di(e) {
  var t = this,
    n = [t],
    r,
    i;
  while ((t = n.pop()))
    if ((e(t), (r = t.children), r))
      for (i = r.length - 1; i >= 0; --i) n.push(r[i]);
  return this;
}
function pi(e) {
  var t = this,
    n = [t],
    r = [],
    i,
    o,
    a;
  while ((t = n.pop()))
    if ((r.push(t), (i = t.children), i))
      for (o = 0, a = i.length; o < a; ++o) n.push(i[o]);
  while ((t = r.pop())) e(t);
  return this;
}
function fi(e) {
  return this.eachAfter(function (t) {
    var n = +e(t.data) || 0,
      r = t.children,
      i = r && r.length;
    while (--i >= 0) n += r[i].value;
    t.value = n;
  });
}
function hi(e) {
  return this.eachBefore(function (t) {
    if (t.children) t.children.sort(e);
  });
}
function mi(e) {
  var t = this,
    n = kh(t, e),
    r = [t];
  while (t !== n) ((t = t.parent), r.push(t));
  var i = r.length;
  while (e !== n) (r.splice(i, 0, e), (e = e.parent));
  return r;
}
function kh(e, t) {
  if (e === t) return e;
  var n = e.ancestors(),
    r = t.ancestors(),
    i = null;
  ((e = n.pop()), (t = r.pop()));
  while (e === t) ((i = e), (e = n.pop()), (t = r.pop()));
  return i;
}
function gi() {
  var e = this,
    t = [e];
  while ((e = e.parent)) t.push(e);
  return t;
}
function bi() {
  var e = [];
  return (
    this.each(function (t) {
      e.push(t);
    }),
    e
  );
}
function yi() {
  var e = [];
  return (
    this.eachBefore(function (t) {
      if (!t.children) e.push(t);
    }),
    e
  );
}
function _i() {
  var e = this,
    t = [];
  return (
    e.each(function (n) {
      if (n !== e) t.push({ source: n.parent, target: n });
    }),
    t
  );
}
function xt(e, t) {
  var n = new Rn(e),
    r = +e.value && (n.value = e.value),
    i,
    o = [n],
    a,
    s,
    l,
    c;
  if (t == null) t = Mh;
  while ((i = o.pop())) {
    if (r) i.value = +i.data.value;
    if ((s = t(i.data)) && (c = s.length)) {
      i.children = Array(c);
      for (l = c - 1; l >= 0; --l)
        (o.push((a = i.children[l] = new Rn(s[l]))),
          (a.parent = i),
          (a.depth = i.depth + 1));
    }
  }
  return n.eachBefore(Ah);
}
function Sh() {
  return xt(this).eachBefore(Th);
}
function Mh(e) {
  return e.children;
}
function Th(e) {
  e.data = e.data.data;
}
function Ah(e) {
  var t = 0;
  do e.height = t;
  while ((e = e.parent) && e.height < ++t);
}
function Rn(e) {
  ((this.data = e), (this.depth = this.height = 0), (this.parent = null));
}
Rn.prototype = xt.prototype = {
  constructor: Rn,
  count: ci,
  each: ui,
  eachAfter: pi,
  eachBefore: di,
  sum: fi,
  sort: hi,
  path: mi,
  ancestors: gi,
  descendants: bi,
  leaves: yi,
  links: _i,
  copy: Sh,
};
var Za = {
  name: "d3-flextree",
  version: "2.1.2",
  main: "build/d3-flextree.js",
  module: "index",
  "jsnext:main": "index",
  author: { name: "Chris Maloney", url: "http://chrismaloney.org" },
  description:
    "Flexible tree layout algorithm that allows for variable node sizes.",
  keywords: [
    "d3",
    "d3-module",
    "layout",
    "tree",
    "hierarchy",
    "d3-hierarchy",
    "plugin",
    "d3-plugin",
    "infovis",
    "visualization",
    "2d",
  ],
  homepage: "https://github.com/klortho/d3-flextree",
  license: "WTFPL",
  repository: {
    type: "git",
    url: "https://github.com/klortho/d3-flextree.git",
  },
  scripts: {
    clean: "rm -rf build demo test",
    "build:demo": "rollup -c --environment BUILD:demo",
    "build:dev": "rollup -c --environment BUILD:dev",
    "build:prod": "rollup -c --environment BUILD:prod",
    "build:test": "rollup -c --environment BUILD:test",
    build: "rollup -c",
    lint: "eslint index.js src",
    "test:main": "node test/bundle.js",
    "test:browser": "node test/browser-tests.js",
    test: "npm-run-all test:*",
    prepare: "npm-run-all clean build lint test",
  },
  dependencies: { "d3-hierarchy": "^1.1.5" },
  devDependencies: {
    "babel-plugin-external-helpers": "^6.22.0",
    "babel-preset-es2015-rollup": "^3.0.0",
    d3: "^4.13.0",
    "d3-selection-multi": "^1.0.1",
    eslint: "^4.19.1",
    jsdom: "^11.6.2",
    "npm-run-all": "^4.1.2",
    rollup: "^0.55.3",
    "rollup-plugin-babel": "^2.7.1",
    "rollup-plugin-commonjs": "^8.0.2",
    "rollup-plugin-copy": "^0.2.3",
    "rollup-plugin-json": "^2.3.0",
    "rollup-plugin-node-resolve": "^3.0.2",
    "rollup-plugin-uglify": "^3.0.0",
    "uglify-es": "^3.3.9",
  },
};
var { version: qh } = Za,
  Wh = Object.freeze({
    children: (e) => e.children,
    nodeSize: (e) => e.data.size,
    spacing: 0,
  });
function wt(e) {
  let t = Object.assign({}, Wh, e);
  function n(s) {
    let l = t[s];
    return typeof l === "function" ? l : () => l;
  }
  function r(s) {
    let l = a(o(), s, (c) => c.children);
    return (l.update(), l.data);
  }
  function i() {
    let s = n("nodeSize"),
      l = n("spacing");
    return class c extends xt.prototype.constructor {
      constructor(u) {
        super(u);
      }
      copy() {
        let u = a(this.constructor, this, (d) => d.children);
        return (u.each((d) => (d.data = d.data.data)), u);
      }
      get size() {
        return s(this);
      }
      spacing(u) {
        return l(this, u);
      }
      get nodes() {
        return this.descendants();
      }
      get xSize() {
        return this.size[0];
      }
      get ySize() {
        return this.size[1];
      }
      get top() {
        return this.y;
      }
      get bottom() {
        return this.y + this.ySize;
      }
      get left() {
        return this.x - this.xSize / 2;
      }
      get right() {
        return this.x + this.xSize / 2;
      }
      get root() {
        let u = this.ancestors();
        return u[u.length - 1];
      }
      get numChildren() {
        return this.hasChildren ? this.children.length : 0;
      }
      get hasChildren() {
        return !this.noChildren;
      }
      get noChildren() {
        return this.children === null;
      }
      get firstChild() {
        return this.hasChildren ? this.children[0] : null;
      }
      get lastChild() {
        return this.hasChildren ? this.children[this.numChildren - 1] : null;
      }
      get extents() {
        return (this.children || []).reduce(
          (u, d) => c.maxExtents(u, d.extents),
          this.nodeExtents,
        );
      }
      get nodeExtents() {
        return {
          top: this.top,
          bottom: this.bottom,
          left: this.left,
          right: this.right,
        };
      }
      static maxExtents(u, d) {
        return {
          top: Math.min(u.top, d.top),
          bottom: Math.max(u.bottom, d.bottom),
          left: Math.min(u.left, d.left),
          right: Math.max(u.right, d.right),
        };
      }
    };
  }
  function o() {
    let s = i(),
      l = n("nodeSize"),
      c = n("spacing");
    return class extends s {
      constructor(u) {
        super(u);
        Object.assign(this, {
          x: 0,
          y: 0,
          relX: 0,
          prelim: 0,
          shift: 0,
          change: 0,
          lExt: this,
          lExtRelX: 0,
          lThr: null,
          rExt: this,
          rExtRelX: 0,
          rThr: null,
        });
      }
      get size() {
        return l(this.data);
      }
      spacing(u) {
        return c(this.data, u.data);
      }
      get x() {
        return this.data.x;
      }
      set x(u) {
        this.data.x = u;
      }
      get y() {
        return this.data.y;
      }
      set y(u) {
        this.data.y = u;
      }
      update() {
        return (Qa(this), Ja(this), this);
      }
    };
  }
  function a(s, l, c) {
    let u = (d, f) => {
      let p = new s(d);
      Object.assign(p, {
        parent: f,
        depth: f === null ? 0 : f.depth + 1,
        height: 0,
        length: 1,
      });
      let h = c(d) || [];
      if (
        ((p.children = h.length === 0 ? null : h.map((g) => u(g, p))),
        p.children)
      )
        Object.assign(
          p,
          p.children.reduce(
            (g, b) => ({
              height: Math.max(g.height, b.height + 1),
              length: g.length + b.length,
            }),
            p,
          ),
        );
      return p;
    };
    return u(l, null);
  }
  return (
    Object.assign(r, {
      nodeSize(s) {
        return arguments.length ? ((t.nodeSize = s), r) : t.nodeSize;
      },
      spacing(s) {
        return arguments.length ? ((t.spacing = s), r) : t.spacing;
      },
      children(s) {
        return arguments.length ? ((t.children = s), r) : t.children;
      },
      hierarchy(s, l) {
        let c = typeof l > "u" ? t.children : l;
        return a(i(), s, c);
      },
      dump(s) {
        let l = n("nodeSize"),
          c = (u) => (d) => {
            let f = u + "  ",
              p = u + "    ",
              { x: h, y: g } = d,
              b = l(d),
              y = d.children || [],
              w =
                y.length === 0
                  ? " "
                  : `,${f}children: [${p}${y.map(c(p)).join(p)}${f}],${u}`;
            return `{ size: [${b.join(", ")}],${f}x: ${h}, y: ${g}${w}},`;
          };
        return c(`
`)(s);
      },
    }),
    r
  );
}
wt.version = qh;
var Qa = (e, t = 0) => (
    (e.y = t),
    (e.children || []).reduce(
      (n, r) => {
        let [i, o] = n;
        Qa(r, e.y + e.ySize);
        let a = (i === 0 ? r.lExt : r.rExt).bottom;
        if (i !== 0) Yh(e, i, o);
        let s = nm(a, i, o);
        return [i + 1, s];
      },
      [0, null],
    ),
    Vh(e),
    tm(e),
    e
  ),
  Ja = (e, t, n) => {
    if (typeof t > "u") ((t = -e.relX - e.prelim), (n = 0));
    let r = t + e.relX;
    return (
      (e.relX = r + e.prelim - n),
      (e.prelim = 0),
      (e.x = n + e.relX),
      (e.children || []).forEach((i) => Ja(i, r, e.x)),
      e
    );
  },
  Vh = (e) => {
    (e.children || []).reduce(
      (t, n) => {
        let [r, i] = t,
          o = r + n.shift,
          a = i + o + n.change;
        return ((n.relX += a), [o, a]);
      },
      [0, 0],
    );
  },
  Yh = (e, t, n) => {
    let r = e.children[t - 1],
      i = e.children[t],
      o = r,
      a = r.relX,
      s = i,
      l = i.relX,
      c = !0;
    while (o && s) {
      if (o.bottom > n.lowY) n = n.next;
      let u =
        a +
        o.prelim -
        (l + s.prelim) +
        o.xSize / 2 +
        s.xSize / 2 +
        o.spacing(s);
      if (u > 0 || (u < 0 && c)) ((l += u), Xh(i, u), Zh(e, t, n.index, u));
      c = !1;
      let d = o.bottom,
        f = s.bottom;
      if (d <= f) {
        if (((o = Jh(o)), o)) a += o.relX;
      }
      if (d >= f) {
        if (((s = Qh(s)), s)) l += s.relX;
      }
    }
    if (!o && s) jh(e, t, s, l);
    else if (o && !s) em(e, t, o, a);
  },
  Xh = (e, t) => {
    ((e.relX += t), (e.lExtRelX += t), (e.rExtRelX += t));
  },
  Zh = (e, t, n, r) => {
    let i = e.children[t],
      o = t - n;
    if (o > 1) {
      let a = r / o;
      ((e.children[n + 1].shift += a), (i.shift -= a), (i.change -= r - a));
    }
  },
  Qh = (e) => (e.hasChildren ? e.firstChild : e.lThr),
  Jh = (e) => (e.hasChildren ? e.lastChild : e.rThr),
  jh = (e, t, n, r) => {
    let i = e.firstChild,
      o = i.lExt,
      a = e.children[t];
    o.lThr = n;
    let s = r - n.relX - i.lExtRelX;
    ((o.relX += s),
      (o.prelim -= s),
      (i.lExt = a.lExt),
      (i.lExtRelX = a.lExtRelX));
  },
  em = (e, t, n, r) => {
    let i = e.children[t],
      o = i.rExt,
      a = e.children[t - 1];
    o.rThr = n;
    let s = r - n.relX - i.rExtRelX;
    ((o.relX += s),
      (o.prelim -= s),
      (i.rExt = a.rExt),
      (i.rExtRelX = a.rExtRelX));
  },
  tm = (e) => {
    if (e.hasChildren) {
      let { firstChild: t, lastChild: n } = e,
        r =
          (t.prelim + t.relX - t.xSize / 2 + n.relX + n.prelim + n.xSize / 2) /
          2;
      Object.assign(e, {
        prelim: r,
        lExt: t.lExt,
        lExtRelX: t.lExtRelX,
        rExt: n.rExt,
        rExtRelX: n.rExtRelX,
      });
    }
  },
  nm = (e, t, n) => {
    while (n !== null && e >= n.lowY) n = n.next;
    return { lowY: e, index: t, next: n };
  };
var rm = /^(?:https?:|mailto:|tel:|#|\/|\.{1,2}\/|[^:/?#]*(?:[/?#]|$))/i;
function hs(e) {
  let t = e.trim();
  return rm.test(t) ? t : void 0;
}
var im = {
    name: "basic",
    transform(e, t) {
      let { checked: n } = t.data;
      if (typeof n !== "boolean") return e;
      return [{ type: "checkbox", checked: n }, ...e];
    },
    styles: {
      strong: () => ({ font: { weight: 700 } }),
      emphasis: () => ({ font: { style: "italic" } }),
      delete: (e, t) => ({ decoration: { strike: t.fill } }),
      mark: () => ({
        decoration: { background: "var(--mm-mark-bg)", radius: 2 },
      }),
      inlineCode: (e, t, n) => ({
        font: {
          family: n.theme.codeFontFamily,
          size: t.font.size * 0.875,
          weight: 400,
          style: "normal",
        },
        fill: "var(--mm-code-text)",
        decoration: {
          background: "var(--mm-code-bg)",
          radius: 3,
          padding: t.font.size * 0.2,
        },
      }),
      link: (e) => {
        let t = hs(e.url);
        return { fill: "var(--mm-link)", decoration: t ? { href: t } : void 0 };
      },
    },
    atoms: {
      checkbox: {
        measure(e, t) {
          let n = Math.round(t.font.size * 0.8);
          return { width: n + t.font.size * 0.35, height: n, baseline: n };
        },
        render(e, t, n) {
          let r = t.height,
            i = Math.max(1, n.font.size / 12),
            o = {
              kind: "rect",
              x: t.x + i / 2,
              y: t.y + i / 2,
              w: r - i,
              h: r - i,
              r: r * 0.2,
              stroke: "var(--mm-checkbox)",
              strokeWidth: i,
              fill: e.checked ? "var(--mm-checkbox)" : "none",
            };
          if (!e.checked) return [o];
          let [a, s] = [t.x, t.y];
          return [
            o,
            {
              kind: "path",
              d: `M${a + r * 0.25},${s + r * 0.52}L${a + r * 0.43},${s + r * 0.7}L${a + r * 0.76},${s + r * 0.32}`,
              stroke: "var(--mm-bg)",
              strokeWidth: i * 1.5,
            },
          ];
        },
      },
    },
  },
  om = {
    name: "notes",
    transform(e, t) {
      let n = t.notes.length;
      if (!n) return e;
      return [...e, { type: "noteMarker", count: n }];
    },
    atoms: {
      noteMarker: {
        measure(e, t) {
          let n = Math.round(t.font.size * 0.4);
          return {
            width: t.font.size * 0.35 + n,
            height: n,
            baseline: n / 2 + t.font.size * 0.27,
          };
        },
        render(e, t) {
          let n = t.height,
            r = t.x + t.width - n,
            i = Math.max(16, n * 2.5);
          return [
            {
              kind: "rect",
              x: r,
              y: t.y,
              w: n,
              h: n,
              r: n / 2,
              fill: "var(--mm-note-dot)",
            },
            {
              kind: "hit",
              action: "notes",
              rect: {
                x: r + n / 2 - i / 2,
                y: t.y + n / 2 - i / 2,
                width: i,
                height: i,
              },
            },
          ];
        },
      },
    },
  },
  am = { width: 40, height: 30 },
  sm = 320,
  lm = /^data:image\/(?:png|jpe?g|gif|webp|avif);base64,[a-z0-9+/=\s]+$/i;
function ja(e) {
  let t = e.trim();
  return lm.test(t) ? t : hs(t);
}
function cm() {
  if (typeof Image > "u") return;
  return (e) =>
    new Promise((t, n) => {
      let r = new Image();
      (r.addEventListener("load", () =>
        t({ width: r.naturalWidth, height: r.naturalHeight }),
      ),
        r.addEventListener("error", () => n(Error(`Could not load ${e}`))),
        (r.src = e));
    });
}
function um(e, t) {
  let { width: n, height: r } = e;
  if (n && r) return { width: n, height: r };
  if (!t?.width || !t.height) return;
  let i = t.width / t.height;
  if (n) return { width: n, height: n / i };
  if (r) return { width: r * i, height: r };
  return t;
}
var dm = ({ width: e, height: t }) =>
  e || t ? { width: e ?? t, height: t ?? e } : am;
function ms(e, t, n) {
  let { font: r } = t;
  return {
    width: n.measurer.measure(e, r),
    height: r.lineHeight,
    baseline: (r.lineHeight + r.size * 0.7) / 2,
  };
}
function pm(e, t, n, r) {
  if (!e) return [];
  let { baseline: i } = ms(e, n, r),
    o = { text: e, x: 0, y: i, font: n.font, fill: n.fill };
  return [{ kind: "text", x: t.x, y: t.y, runs: [o] }];
}
function fm(e = {}) {
  let t = e.loadSize ?? cm(),
    n = e.allow ?? (() => !0),
    r = new Map(),
    i = new Map(),
    o = (s, l) => {
      if (!t || r.has(s)) return;
      let c = i.get(s);
      if (!c)
        ((c = t(s)
          .then(
            (u) => r.set(s, u),
            () => r.set(s, null),
          )
          .finally(() => i.delete(s))),
          i.set(s, c));
      l.defer?.(c);
    },
    a = (s, l) => {
      let c = ja(s.url);
      if (!c || !n(c)) return;
      let u = s.data ?? {},
        d = r.get(c),
        f = um(u, d ?? void 0);
      if (!f) {
        if (d === null) return;
        (o(c, l), (f = dm(u)));
      }
      let p = l.wrapWidth && l.wrapWidth > 0 ? l.wrapWidth : (e.maxWidth ?? sm);
      return f.width > p ? { width: p, height: (f.height * p) / f.width } : f;
    };
  return {
    name: "images",
    atoms: {
      image: {
        measure(s, l, c) {
          let u = a(s, c);
          return u ? { ...u, baseline: u.height } : ms(s.alt ?? "", l, c);
        },
        render(s, l, c, u) {
          let d = a(s, u) && ja(s.url),
            f = pm(s.alt, l, c, u);
          if (!d) return f;
          let { x: p, y: h, width: g, height: b } = l,
            y = { kind: "image", x: p, y: h, w: g, h: b, src: d };
          if (f.length) y.fallback = [{ kind: "group", clip: l, children: f }];
          return [y];
        },
      },
    },
  };
}
var hm = fm(),
  Wt = [im, hm, om];
function mm(e, t) {
  let n = [],
    r = (i) => {
      if ((n.push(i), !t?.has(i.id))) i.children.forEach(r);
    };
  return (r(e), n);
}
function Ni(e, t) {
  let { sizes: n, folded: r, levelGap: i = 80, siblingGap: o = 5 } = t,
    a = (f) => {
      let p = n.get(f.id);
      if (!p) throw Error(`Missing size for node ${f.id}`);
      return p;
    },
    s = wt({
      children: (f) => (r?.has(f.id) ? void 0 : f.children),
      nodeSize: (f) => {
        let { width: p, height: h } = a(f.data);
        return [h, p + i];
      },
      spacing: (f, p) => (f.parent === p.parent ? o : o * 2),
    }),
    l = s.hierarchy(e);
  s(l);
  let c = [],
    u = new Map(),
    d = (f, p) => {
      let { width: h, height: g } = a(f.data),
        b = {
          node: f.data,
          parent: p,
          children: [],
          depth: f.depth,
          folded: !!r?.has(f.data.id) && f.data.children.length > 0,
          rect: { x: f.y, y: f.x - g / 2, width: h, height: g },
          direction: "right",
        };
      (c.push(b), u.set(b.node.id, b));
      for (let y of f.children ?? []) b.children.push(d(y, b));
      return b;
    };
  return (d(l), { nodes: c, byId: u, bounds: vt(c.map((f) => f.rect)) });
}
var ki = { name: "tree", layout: Ni };
function gs(e) {
  return e.children.length ? e.children.reduce((t, n) => t + gs(n), 0) : 1;
}
function gm(e) {
  let t = e.map(gs),
    n = t.reduce((a, s) => a + s, 0),
    r = e.length,
    i = 1 / 0,
    o = 0;
  for (let a = 1; a <= e.length; a++) {
    o += t[a - 1];
    let s = Math.abs(o - (n - o));
    if (s <= i) ((r = a), (i = s));
  }
  return r;
}
function bm(e, t) {
  if (t.folded?.has(e.id) || e.children.length < 2) return Ni(e, t);
  let n = gm(e.children),
    r = (d) => Ni({ ...e, children: d }, t),
    i = r(e.children.slice(0, n)),
    o = r(e.children.slice(n)),
    a = i.nodes[0].rect,
    s = new Map();
  for (let d of i.nodes) s.set(d.node.id, { rect: d.rect, direction: "right" });
  for (let d of o.nodes.slice(1)) {
    let { rect: f } = d,
      p = a.x * 2 + a.width - f.x - f.width;
    s.set(d.node.id, { rect: { ...f, x: p }, direction: "left" });
  }
  let l = [],
    c = new Map(),
    u = (d, f, p) => {
      let { rect: h, direction: g } = s.get(d.id),
        b = !!t.folded?.has(d.id) && d.children.length > 0,
        y = {
          node: d,
          parent: p,
          children: [],
          depth: f,
          folded: b,
          rect: h,
          direction: g,
        };
      if ((l.push(y), c.set(d.id, y), !b))
        for (let w of d.children) y.children.push(u(w, f + 1, y));
      return y;
    };
  return (u(e, 0), { nodes: l, byId: c, bounds: vt(l.map((d) => d.rect)) });
}
var es = { name: "two-sided", layout: bm },
  ym = 3;
function _m(e, t) {
  let { sizes: n, folded: r, levelGap: i = 80, siblingGap: o = 5 } = t,
    a = o * ym,
    s = (p) => {
      let h = n.get(p.id);
      if (!h) throw Error(`Missing size for node ${p.id}`);
      return h;
    },
    l = wt({
      children: (p) => (r?.has(p.id) ? void 0 : p.children),
      nodeSize: (p) => {
        let { width: h, height: g } = s(p.data);
        return [h, g + i];
      },
      spacing: (p, h) => (p.parent === h.parent ? a : a * 2),
    }),
    c = l.hierarchy(e);
  l(c);
  let u = [],
    d = new Map(),
    f = (p, h) => {
      let { width: g, height: b } = s(p.data),
        y = {
          node: p.data,
          parent: h,
          children: [],
          depth: p.depth,
          folded: !!r?.has(p.data.id) && p.data.children.length > 0,
          rect: { x: p.x - g / 2, y: p.y, width: g, height: b },
          direction: "bottom",
        };
      (u.push(y), d.set(y.node.id, y));
      for (let w of p.children ?? []) y.children.push(f(w, y));
      return y;
    };
  return (f(c), { nodes: u, byId: d, bounds: vt(u.map((p) => p.rect)) });
}
var ts = { name: "org-chart", layout: _m };
function Em(e) {
  return `${e.style} ${e.weight} ${e.size}px ${e.family}`;
}
function bs(e) {
  let t = e ?? vm(),
    n = new Map();
  return {
    measure(r, i) {
      let o = Em(i),
        a = `${o}
${r}`,
        s = n.get(a);
      if (s == null) {
        if (t.font !== o) t.font = o;
        ((s = t.measureText(r).width), n.set(a, s));
      }
      return s;
    },
  };
}
function vm() {
  let e = (
    typeof OffscreenCanvas > "u"
      ? document.createElement("canvas")
      : new OffscreenCanvas(1, 1)
  ).getContext("2d");
  if (!e) throw Error("Canvas 2D is not available");
  return e;
}
function xm(e, t, n = 0) {
  let r = n > 0 && e.length > n ? e[n - 1] : e.at(-1);
  return Number.parseInt(Va(r), 36) % Math.max(1, t);
}
var wm = [
  "#1f77b4",
  "#ff7f0e",
  "#2ca02c",
  "#d62728",
  "#9467bd",
  "#8c564b",
  "#e377c2",
  "#7f7f7f",
  "#bcbd22",
  "#17becf",
];
function ys(e) {
  let t = e.color?.length ? e.color : wm,
    n = e.colorDepth ?? 0;
  return {
    tokens: Object.fromEntries(t.map((r, i) => [`mm-branch-${i}`, r])),
    colorOf: (r) => `var(--mm-branch-${xm(r, t.length, n)})`,
  };
}
var Si = {
    "mm-link": "#0097e6",
    "mm-code-bg": "#f0f0f0",
    "mm-code-text": "#555",
    "mm-mark-bg": "#ffeaa7",
    "mm-checkbox": "#555",
    "mm-note-dot": "#999",
    "mm-syntax-keyword": "#cf222e",
    "mm-syntax-string": "#0a3069",
    "mm-syntax-comment": "#6e7781",
    "mm-syntax-number": "#0550ae",
    "mm-syntax-title": "#8250df",
    "mm-syntax-attr": "#116329",
  },
  Mi = {
    "mm-link": "#4fb3f6",
    "mm-code-bg": "#2f2f33",
    "mm-code-text": "#d4d4d4",
    "mm-mark-bg": "#6b5a1e",
    "mm-checkbox": "#bbb",
    "mm-note-dot": "#888",
    "mm-syntax-keyword": "#ff7b72",
    "mm-syntax-string": "#a5d6ff",
    "mm-syntax-comment": "#8b949e",
    "mm-syntax-number": "#79c0ff",
    "mm-syntax-title": "#d2a8ff",
    "mm-syntax-attr": "#7ee787",
  },
  Ti = {
    family:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    size: 16,
    weight: 400,
    style: "normal",
    lineHeight: 20,
  },
  Ai = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
function Ci(e) {
  if (e === "left") return "end";
  if (e === "right") return "start";
  return "center";
}
function Ii(e, t) {
  let n = e.side === "top" || e.side === "bottom",
    r = (e.x + t.x) / 2,
    i = (e.y + t.y) / 2,
    o = n ? `${e.x},${i},${t.x},${i}` : `${r},${e.y},${r},${t.y}`;
  return `M${e.x},${e.y}C${o},${t.x},${t.y}`;
}
function Dn(e, t, n, r = 0) {
  if (n === "left") return { x: -r, y: t / 2 };
  if (n === "right") return { x: e + r, y: t / 2 };
  if (n === "top") return { x: e / 2, y: -r };
  return { x: e / 2, y: t + r };
}
var Nm = 8,
  Ei = 5;
function _s(e = {}) {
  let { tokens: t, colorOf: n } = ys(e);
  return {
    name: "cards",
    options: { color: oe.colors(), colorDepth: oe.number(0, !0) },
    configure: (r) => _s({ ...e, ...r }),
    tokens: {
      "mm-text": "#222",
      "mm-bg": "#f6f7f9",
      "mm-card-bg": "#fff",
      ...Si,
      ...t,
    },
    darkTokens: {
      "mm-text": "#e6e6e6",
      "mm-bg": "#17181b",
      "mm-card-bg": "#25262b",
      ...Mi,
    },
    font: Ti,
    codeFontFamily: Ai,
    textFill: "var(--mm-text)",
    node: {
      padding: [6, 12, 6, 12],
      minHeight: 32,
      textAlign: (r) => Ci(r.direction),
      presence: (r, i) => ({
        opacity: r,
        transform: Ka(0.6 + 0.4 * r, i.width / 2, i.height / 2),
      }),
      render(r, i, o) {
        let a = n(o.path),
          s = {
            kind: "rect",
            x: 0,
            y: 0,
            w: i.width,
            h: i.height,
            r: Nm,
            fill: "var(--mm-card-bg)",
            stroke: a,
            strokeWidth: o.depth === 0 ? 2.5 : 1.5,
          };
        if (!o.hasChildren) return [s];
        let l = Dn(i.width, i.height, o.direction);
        return [
          s,
          {
            kind: "rect",
            x: l.x - Ei,
            y: l.y - Ei,
            w: 10,
            h: 10,
            r: Ei,
            fill: o.folded ? a : "var(--mm-card-bg)",
            stroke: a,
            strokeWidth: 1.5,
          },
        ];
      },
      anchor(r, i) {
        let o = Dn(r.width, r.height, i);
        return { x: r.x + o.x, y: r.y + o.y, side: i };
      },
    },
    edge: {
      render: (r, i, o) => [
        { kind: "path", d: Ii(r, i), stroke: n(o.node.path), strokeWidth: 1.5 },
      ],
    },
  };
}
var ns = _s(),
  vi = 6,
  km = 4,
  xi = (e) => 1 + 3 / 2 ** e;
function Es(e = {}) {
  let { tokens: t, colorOf: n } = ys(e);
  return {
    name: "classic",
    options: { color: oe.colors(), colorDepth: oe.number(0, !0) },
    configure: (r) => Es({ ...e, ...r }),
    tokens: {
      "mm-text": "#333",
      "mm-bg": "#fff",
      "mm-toggle-bg": "#fff",
      ...Si,
      ...t,
    },
    darkTokens: {
      "mm-text": "#ddd",
      "mm-bg": "#1e1e1e",
      "mm-toggle-bg": "#1e1e1e",
      ...Mi,
    },
    font: Ti,
    codeFontFamily: Ai,
    textFill: "var(--mm-text)",
    node: {
      padding: [0, 8, 0, 8],
      minHeight: 16,
      textAlign: (r) => Ci(r.direction),
      render(r, i, o) {
        let a = n(o.path),
          s = xi(o.depth),
          l = i.height + s / 2,
          c = {
            left: 0,
            right: i.width,
            top: i.width / 2,
            bottom: i.width / 2,
          }[o.direction],
          u = [
            {
              kind: "path",
              d: `M0,${l}H${i.width}`,
              stroke: a,
              strokeWidth: s,
            },
          ];
        if (!o.hasChildren) return u;
        return [
          ...u,
          {
            kind: "rect",
            x: c - vi,
            y: l - vi,
            w: 12,
            h: 12,
            r: vi,
            fill: o.folded ? a : "var(--mm-toggle-bg)",
            stroke: a,
            strokeWidth: 1.5,
          },
        ];
      },
      anchor(r, i, o) {
        let a = r.y + r.height + xi(o.depth) / 2;
        if (i === "left") return { x: r.x, y: a, side: i };
        if (i === "right") return { x: r.x + r.width, y: a, side: i };
        return { x: r.x + r.width / 2, y: i === "top" ? r.y - km : a, side: i };
      },
    },
    edge: {
      render: (r, i, o) => [
        {
          kind: "path",
          d: Ii(r, i),
          stroke: n(o.node.path),
          strokeWidth: xi(o.node.depth),
        },
      ],
    },
  };
}
var Ge = Es(),
  rs = 6,
  Kt = 3.5,
  is = {
    name: "minimal",
    tokens: { "mm-text": "#333", "mm-bg": "#fff", "mm-edge": "#c4c4c4", ...Si },
    darkTokens: {
      "mm-text": "#ddd",
      "mm-bg": "#1e1e1e",
      "mm-edge": "#555",
      ...Mi,
    },
    font: Ti,
    codeFontFamily: Ai,
    textFill: "var(--mm-text)",
    node: {
      padding: [2, 4, 2, 4],
      textAlign: (e) => Ci(e.direction),
      render(e, t, n) {
        if (!n.hasChildren) return [];
        let r = Dn(t.width, t.height, n.direction, rs);
        return [
          {
            kind: "rect",
            x: r.x - Kt,
            y: r.y - Kt,
            w: Kt * 2,
            h: Kt * 2,
            r: Kt,
            fill: n.folded ? "var(--mm-edge)" : "var(--mm-bg)",
            stroke: "var(--mm-edge)",
            strokeWidth: 1.5,
          },
        ];
      },
      anchor(e, t) {
        let n = Dn(e.width, e.height, t, rs);
        return { x: e.x + n.x, y: e.y + n.y, side: t };
      },
    },
    edge: {
      render: (e, t) => [
        { kind: "path", d: Ii(e, t), stroke: "var(--mm-edge)", strokeWidth: 1 },
      ],
    },
  },
  Sm = Object.freeze({ [ki.name]: ki, [es.name]: es, [ts.name]: ts }),
  Mm = Object.freeze({ [Ge.name]: Ge, [ns.name]: ns, [is.name]: is });
function os(e, t, n, r) {
  if (t == null) return;
  if (Object.hasOwn(n, t)) return n[t];
  let i = Object.keys(n).map((o) => `\`${o}\``);
  r.push(`Unknown ${e} \`${t}\`; available: ${i.join(", ")}`);
}
function Tm(e, t) {
  if (!e.options) return { theme: e, rest: t, warnings: [] };
  let { options: n, rest: r, warnings: i } = li(t, e.options);
  return {
    theme: Object.keys(n).length && e.configure ? e.configure(n) : e,
    rest: r,
    warnings: i,
  };
}
var Am = ["wrapWidth", "levelGap", "siblingGap"];
function vs(e, t, { layouts: n = Sm, themes: r = Mm } = {}) {
  let i = Ya(t),
    o = { ...e };
  for (let c of Am) if (i.options[c] != null) o[c] = i.options[c];
  let a = [],
    s = os("layout", i.options.layout, n, a);
  if (s) o.layout = s;
  let l = Tm(os("theme", i.options.theme, r, a) ?? e.theme ?? Ge, i.rest);
  if (l.theme !== (e.theme ?? Ge)) o.theme = l.theme;
  return {
    options: o,
    json: i.options,
    warnings: [...i.warnings, ...a, ...l.warnings, ...Xa(l.rest)],
  };
}
function Cm(e) {
  let t = new Map(),
    n = new Map();
  for (let r of e) {
    for (let [i, o] of Object.entries(r.styles ?? {})) t.set(i, o);
    for (let [i, o] of Object.entries(r.atoms ?? {})) n.set(i, o);
  }
  return { styles: t, atoms: n };
}
function Im(e, t) {
  let n = t.node.content;
  for (let r of e) if (r.transform) n = r.transform(n, t.node);
  return n;
}
function Om(e, t, n, r) {
  let i = [],
    o = (s, l, c) => {
      if (s)
        i.push({
          kind: "text",
          text: s.replace(/\s*\n\s*/g, " "),
          style: l,
          spans: c,
          width: 0,
        });
    },
    a = (s, l, c) => {
      for (let u of s) {
        let d = n.atoms.get(u.type);
        if (d) {
          let p = d.measure(u, l, r);
          i.push({
            kind: "atom",
            inline: u,
            renderer: d,
            size: p,
            style: l,
            spans: c,
            width: p.width,
          });
          continue;
        }
        if (u.type === "break") {
          i.push({ kind: "newline", style: l, spans: c, width: 0 });
          continue;
        }
        let f = n.styles.get(u.type);
        if (f) {
          let p = f(u, l, r),
            h = { font: { ...l.font, ...p.font }, fill: p.fill ?? l.fill },
            g = p.decoration && { decoration: p.decoration, style: h },
            b = g ? [...c, g] : c,
            y = p.decoration?.padding ?? 0;
          if (y) i.push({ kind: "pad", style: h, spans: b, width: y });
          if ("value" in u) o(u.value, h, b);
          else if ("children" in u) a(u.children, h, b);
          if (y) i.push({ kind: "pad", style: h, spans: b, width: y });
        } else if (u.type === "image") o(u.alt ?? "", l, c);
        else if ("value" in u) o(u.value, l, c);
        else if ("children" in u) a(u.children, l, c);
      }
    };
  return (a(e, t, []), i);
}
var Rm = new Intl.Segmenter(void 0, { granularity: "word" }),
  Dm = new Intl.Segmenter(void 0, { granularity: "grapheme" }),
  as = /[⺀-鿿가-힣豈-﫿＀-￯]/u,
  Lm = /^[\p{Pe}\p{Pf}\p{Po}、。，！？]/u;
function Pm(e, t) {
  let n = [],
    r,
    i = !0,
    o = "",
    a = (s) => (
      (r = { items: [], width: 0, space: s, newline: !1 }),
      n.push(r),
      r
    );
  for (let s of e) {
    if (s.kind === "newline") {
      (n.push({ items: [], width: 0, space: !1, newline: !0 }),
        (r = void 0),
        (i = !0));
      continue;
    }
    if (s.kind === "atom") {
      (a(!1).items.push(s), (r.width = s.width), (r = void 0), (i = !0));
      continue;
    }
    if (s.kind === "pad") {
      let l = !r || r.space || i ? a(!1) : r;
      (l.items.push(s), (l.width += s.width), (i = !1));
      continue;
    }
    for (let { segment: l } of Rm.segment(s.text)) {
      let c = /^\s+$/.test(l),
        u =
          c || i || ((as.test(l[0]) || as.test(o.at(-1) ?? "")) && !Lm.test(l)),
        d = c ? " " : l,
        f = !r || u || r.space ? a(c) : r,
        p = t.measurer.measure(d, s.style.font),
        h = f.items.at(-1);
      if (h?.kind === "text" && h.style === s.style && h.spans === s.spans)
        ((h.text += d), (h.width += p));
      else f.items.push({ ...s, text: d, width: p });
      ((f.width += p), (i = c), (o = l));
    }
  }
  return n;
}
function ss(e, t) {
  let n = [];
  for (let r of e.items) {
    if (r.kind !== "text") {
      n.push({ items: [r], width: r.width, space: !1, newline: !1 });
      continue;
    }
    for (let { segment: i } of Dm.segment(r.text)) {
      let o = t.measurer.measure(i, r.style.font);
      n.push({
        items: [{ ...r, text: i, width: o }],
        width: o,
        space: !1,
        newline: !1,
      });
    }
  }
  return n;
}
function Bm(e, t, n) {
  let r = [[]],
    i = 0,
    o = (a) => {
      let s = r.at(-1);
      if (a.newline) {
        (r.push([]), (i = 0));
        return;
      }
      if (a.space && !s.length) return;
      if (t > 0 && !a.space && s.length && i + a.width > t) {
        while (s.at(-1)?.space) i -= s.pop().width;
        if ((r.push([]), (i = 0), a.width > t)) return void ss(a, n).forEach(o);
      } else if (t > 0 && !s.length && a.width > t) {
        let l = ss(a, n);
        if (l.length > 1) return void l.forEach(o);
      }
      (r.at(-1).push(a), (i += a.width));
    };
  e.forEach(o);
  for (let a of r) while (a.at(-1)?.space) a.pop();
  return r;
}
function Um(e, t) {
  let { style: n, plugins: r, ctx: i } = t,
    o = Bm(Pm(Om(e, n, Cm(r), i), i), t.wrapWidth ?? 0, i),
    { font: a } = n,
    s = (a.lineHeight + a.size * 0.7) / 2,
    l = [],
    c = [],
    u = [],
    d = [],
    f = [],
    p = o.map((y) =>
      y.reduce((w, N) => w + N.items.reduce((S, O) => S + O.width, 0), 0),
    ),
    h = Math.max(0, ...p),
    g = { start: 0, center: 0.5, end: 1 }[t.align ?? "start"],
    b = 0;
  for (let [y, w] of o.entries()) {
    let N = [],
      S = (h - p[y]) * g;
    for (let D of w.flatMap((X) => X.items))
      (N.push({ item: D, x: S }), (S += D.width));
    let O = s,
      I = a.lineHeight - s;
    for (let { item: D } of N) {
      if (D.kind !== "atom") continue;
      ((O = Math.max(O, D.size.baseline)),
        (I = Math.max(I, D.size.height - D.size.baseline)));
    }
    let z = b + O,
      H = O + I;
    for (let { item: D, x: X } of N)
      if (D.kind === "text") {
        let q = f.at(-1);
        if (
          q &&
          q.y === z &&
          q.font === D.style.font &&
          q.fill === D.style.fill &&
          q.x + (q.width ?? 0) === X
        )
          ((q.text += D.text), (q.width = (q.width ?? 0) + D.width));
        else {
          let J = {
            text: D.text,
            x: X,
            y: z,
            font: D.style.font,
            fill: D.style.fill,
            width: D.width,
          };
          f.push(J);
        }
      } else if (D.kind === "atom") {
        let q = {
          x: X,
          y: z - D.size.baseline,
          width: D.size.width,
          height: D.size.height,
        };
        u.push(...D.renderer.render(D.inline, q, D.style, i));
      }
    let G = new Map();
    for (let { item: D, x: X } of N)
      for (let q of D.spans) {
        let J = G.get(q);
        if (J) J[1] = X + D.width;
        else G.set(q, [X, X + D.width]);
      }
    for (let [D, [X, q]] of G) {
      let { decoration: J, style: _ } = D;
      if (J.background)
        l.push({
          kind: "rect",
          x: X,
          y: z - _.font.size * 0.95,
          w: q - X,
          h: _.font.size * 1.3,
          r: J.radius,
          fill: J.background,
        });
      if (J.strike) {
        let T = z - _.font.size * 0.3;
        c.push({
          kind: "path",
          d: `M${X},${T}H${q}`,
          stroke: J.strike,
          strokeWidth: Math.max(1, _.font.size / 14),
        });
      }
      if (J.href)
        d.push({
          kind: "link",
          href: J.href,
          rect: { x: X, y: b, width: q - X, height: H },
        });
    }
    b += H;
  }
  return {
    primitives: [
      ...l,
      ...(f.length ? [{ kind: "text", x: 0, y: 0, runs: f }] : []),
      ...c,
      ...u,
      ...d,
    ],
    runs: f,
    width: h,
    height: b,
    lines: o.length,
  };
}
function xs(e) {
  let t = new Map(),
    n = (r, i) => {
      let o = [...i, r.id];
      t.set(r.id, o);
      for (let a of r.children) n(a, o);
    };
  return (n(e, []), t);
}
function ws(e, t, n, r, i) {
  let o = n.plugins ?? Wt,
    a = {
      theme: t,
      measurer: n.measurer,
      node: e,
      wrapWidth: n.wrapWidth,
      defer: i,
    };
  return Um(Im(o, a), {
    style: { font: t.font, fill: t.textFill },
    wrapWidth: n.wrapWidth,
    plugins: o,
    ctx: a,
    align: r,
  });
}
function Fm(e, t, n) {
  let r = t.theme ?? Ge,
    [i, o, a, s] = r.node.padding,
    l = new Map(),
    c = xs(e);
  for (let u of mm(e, t.folded)) {
    let d = c.get(u.id),
      f = d.length - 1,
      p = ws(u, r, t, void 0, n),
      h = {
        depth: f,
        path: d,
        hasChildren: u.children.length > 0,
        folded: !!t.folded?.has(u.id),
      },
      g = r.node.measure
        ? r.node.measure(p, u, h)
        : {
            width: p.width + s + o,
            height: Math.max(p.height + i + a, r.node.minHeight ?? 0),
          };
    l.set(u.id, { text: p, box: g });
  }
  return l;
}
function Ns(e, t) {
  let n = t.theme ?? Ge,
    r = [],
    i = Fm(e, t, (p) => r.push(p)),
    o = xs(e),
    a = new Map(),
    s = (p) => {
      let h = a.get(p.node.id);
      if (!h)
        ((h = {
          depth: p.depth,
          path: o.get(p.node.id),
          hasChildren: p.node.children.length > 0,
          folded: p.folded,
          direction: p.direction,
        }),
          a.set(p.node.id, h));
      return h;
    },
    l = (t.layout ?? ki).layout(e, {
      sizes: new Map([...i].map(([p, { box: h }]) => [p, h])),
      folded: t.folded,
      levelGap: t.levelGap,
      siblingGap: t.siblingGap,
    }),
    c = {
      nodes: l.nodes.map((p) => {
        let h = s(p),
          { text: g } = i.get(p.node.id),
          b = n.node.textAlign?.(h) ?? "start";
        if (b !== "start" && g.lines > 1) g = ws(p.node, n, t, b);
        return {
          node: p.node,
          parentId: p.parent?.node.id,
          rect: p.rect,
          ctx: h,
          text: g,
          presence: 1,
        };
      }),
    },
    u = Oi(c, n),
    d = vt([l.bounds, Hm(u)]),
    f = r.length
      ? Promise.allSettled(r).then(() => {
          return;
        })
      : void 0;
  return {
    theme: n,
    layout: l,
    primitives: u,
    bounds: d,
    contexts: a,
    state: c,
    ...(f && { pending: f }),
  };
}
function Oi(e, t) {
  let n = new Map(e.nodes.map((c) => [c.node.id, c])),
    r = new Map(),
    i = (c) => {
      if (c.presence >= 1) return {};
      let u = r.get(c.node.id);
      if (!u) {
        let d = { width: c.rect.width, height: c.rect.height };
        ((u = t.node.presence?.(c.presence, d, c.ctx) ?? {
          opacity: c.presence,
        }),
          r.set(c.node.id, u));
      }
      return u;
    },
    o = [];
  for (let c of e.nodes) {
    let u = c.parentId ? n.get(c.parentId) : void 0;
    if (!u) continue;
    let d = t.node.anchor(u.rect, c.ctx.direction, u.ctx),
      f = t.node.anchor(c.rect, ai(c.ctx.direction), c.ctx);
    o.push({
      kind: "group",
      key: `edge:${c.node.id}`,
      nodeId: c.node.id,
      bounds: zm(d, f),
      ...ls(i(c)),
      children: t.edge.render(d, f, {
        source: u.node,
        target: c.node,
        node: c.ctx,
      }),
    });
  }
  let [a, , , s] = t.node.padding,
    l = e.nodes.map((c) => ({
      kind: "group",
      key: `node:${c.node.id}`,
      nodeId: c.node.id,
      bounds: oi(c.rect, ks),
      transform: i(c).transform
        ? Gt(Ht(c.rect.x, c.rect.y), i(c).transform)
        : Ht(c.rect.x, c.rect.y),
      ...ls(i(c)),
      children: [
        ...t.node.render(
          c.node,
          { width: c.rect.width, height: c.rect.height },
          c.ctx,
        ),
        { kind: "group", transform: Ht(s, a), children: c.text.primitives },
      ],
    }));
  return [...o, ...l];
}
var ks = 24,
  zm = (e, t) =>
    oi(
      {
        x: Math.min(e.x, t.x),
        y: Math.min(e.y, t.y),
        width: Math.abs(e.x - t.x),
        height: Math.abs(e.y - t.y),
      },
      ks,
    ),
  ls = ({ opacity: e }) =>
    e != null && e < 1 ? { opacity: Math.max(0, e) } : {};
function $m(e) {
  let t = [],
    [n, r] = [0, 0];
  for (let [, i, o] of e.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    let a = o.match(/-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi)?.map(Number) ?? [];
    if (i === "H") for (let s of a) t.push([(n = s), r]);
    else if (i === "V") for (let s of a) t.push([n, (r = s)]);
    else
      for (let s = 0; s + 1 < a.length; s += 2)
        t.push([(n = a[s]), (r = a[s + 1])]);
  }
  return t;
}
function Hm(e) {
  let t = [],
    n = ([o, a, s, l, c, u], d, f, p) => {
      let h = p * Math.max(Math.hypot(o, a), Math.hypot(s, l));
      t.push({
        x: o * d + s * f + c - h,
        y: a * d + l * f + u - h,
        width: 2 * h,
        height: 2 * h,
      });
    },
    r = (o, { x: a, y: s, width: l, height: c }, u) => {
      (n(o, a, s, u),
        n(o, a + l, s, u),
        n(o, a, s + c, u),
        n(o, a + l, s + c, u));
    },
    i = (o, a) => {
      for (let s of o)
        if (s.kind === "group") {
          let l = s.transform ? Gt(a, s.transform) : a;
          if (s.clip) r(l, s.clip, 0);
          else i(s.children, l);
        } else if (s.kind === "rect" || s.kind === "image") {
          let l = { x: s.x, y: s.y, width: s.w, height: s.h };
          r(a, l, s.kind === "rect" ? cs(s) : 0);
        } else if (s.kind === "path") {
          let l = cs(s);
          for (let [c, u] of $m(s.d)) n(a, c, u, l);
        }
    };
  return (i(e, Ht(0, 0)), vt(t));
}
function cs(e) {
  return e.stroke ? (e.strokeWidth ?? 1) / 2 : 0;
}
var Gm = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};
function Ss(e) {
  return e.replace(/[&<>"']/g, (t) => Gm[t]);
}
var et = (e) => String(Math.round(e * 100) / 100);
function Se(e) {
  let t = "";
  for (let [n, r] of Object.entries(e)) {
    if (r == null || r === "") continue;
    t += ` ${n}="${Ss(typeof r === "number" ? et(r) : r)}"`;
  }
  return t;
}
function Ms(e) {
  let t = Object.entries(e)
    .filter(([, n]) => n != null)
    .map(([n, r]) => `${n}:${typeof r === "number" ? et(r) : r}`);
  return t.length ? t.join(";") : void 0;
}
function us(e) {
  return Ms({
    fill: e.fill ?? "none",
    stroke: e.stroke,
    "stroke-width": e.stroke ? e.strokeWidth : void 0,
  });
}
function Km(e) {
  let { font: t } = e;
  return `<tspan${Se({ x: e.x, y: e.y, style: Ms({ "font-family": t.family, "font-size": `${et(t.size)}px`, "font-weight": t.weight, "font-style": t.style === "italic" ? "italic" : void 0, fill: e.fill }) })}>${Ss(e.text)}</tspan>`;
}
var ds = { plain: new WeakMap(), interactive: new WeakMap() };
function Ri(e, t = {}) {
  let n = t.interactive ? ds.interactive : ds.plain,
    r = n.get(e);
  if (r == null) ((r = qm(e, t)), n.set(e, r));
  return r;
}
function qm(e, t) {
  let n = "";
  for (let r of e) {
    if (r.backends && !r.backends.includes("svg")) continue;
    switch (r.kind) {
      case "group": {
        let i = Ri(r.children, t);
        n += `<g${Se({ transform: r.transform && `matrix(${r.transform.map(et).join(" ")})`, opacity: r.opacity, "data-node-id": r.nodeId })}>${r.clip ? Wm(i, r.clip) : i}</g>`;
        break;
      }
      case "rect":
        n += `<rect${Se({ x: r.x, y: r.y, width: r.w, height: r.h, rx: r.r, style: us(r) })}/>`;
        break;
      case "path":
        n += `<path${Se({ d: r.d, style: us(r) })}/>`;
        break;
      case "text":
        n += `<text${Se({ transform: `translate(${et(r.x)} ${et(r.y)})`, "xml:space": "preserve" })}>${r.runs.map(Km).join("")}</text>`;
        break;
      case "image":
        n += `<image${Se({ x: r.x, y: r.y, width: r.w, height: r.h, href: r.src })}/>`;
        break;
      case "link":
        n += `<a${Se({ href: r.href, target: "_blank" })}><rect${Se({ x: r.rect.x, y: r.rect.y, width: r.rect.width, height: r.rect.height, style: "fill:transparent" })}/></a>`;
        break;
      case "custom":
        n += r.svg?.() ?? "";
        break;
      case "hit":
        if (t.interactive)
          n += `<rect${Se({ x: r.rect.x, y: r.rect.y, width: r.rect.width, height: r.rect.height, "data-action": r.action, style: "fill:transparent;cursor:pointer" })}/>`;
    }
  }
  return n;
}
function Wm(e, { x: t, y: n, width: r, height: i }) {
  return `<svg${Se({ x: t, y: n, width: r, height: i, viewBox: [t, n, r, i].map(et).join(" ") })}>${e}</svg>`;
}
function ps(e) {
  let t = Vm(e) ? e.tokens : e;
  return Object.entries(t)
    .filter(([n, r]) => /^[\w-]+$/.test(n) && si(r))
    .map(([n, r]) => `--${n}:${r};`)
    .join("");
}
var Vm = (e) => typeof e.tokens === "object";
function Ts(e, t = "light", n = ".markmap") {
  let r = `${n}{${ps(e.tokens)}}`;
  if (!e.darkTokens || t === "light") return r;
  let i = `${n}{${ps(e.darkTokens)}}`;
  return t === "dark" ? r + i : `${r}@media (prefers-color-scheme: dark){${i}}`;
}
var Di = (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
  qt = (e, t, n) => e + (t - e) * n,
  wi = (e, t, n) => ({
    x: qt(e.x, t.x, n),
    y: qt(e.y, t.y, n),
    width: qt(e.width, t.width, n),
    height: qt(e.height, t.height, n),
  });
function fs(e, t) {
  let { path: n } = e.ctx;
  for (let r = n.length - 2; r >= 0; r--) {
    let i = t.get(n[r]);
    if (i) return i;
  }
}
function Ym(e, t, n, r) {
  let i = new Map(e.nodes.map((l) => [l.node.id, l])),
    o = new Map(t.nodes.map((l) => [l.node.id, l])),
    a = (l, c) => {
      let u = l.ctx.direction,
        d = r.anchor(c, u),
        f = r.anchor({ ...l, rect: { ...l.rect, x: 0, y: 0 } }, ai(u));
      return { ...l.rect, x: d.x - f.x, y: d.y - f.y };
    },
    s = t.nodes.map((l) => {
      let c = i.get(l.node.id);
      if (c)
        return {
          ...l,
          rect: wi(c.rect, l.rect, n),
          presence: qt(c.presence, l.presence, n),
        };
      let u = fs(l, i),
        d = u ? a(l, u) : l.rect;
      return { ...l, rect: wi(d, l.rect, n), presence: l.presence * n };
    });
  for (let l of e.nodes) {
    if (o.has(l.node.id)) continue;
    let c = fs(l, o),
      u = c ? a(l, c) : l.rect;
    s.push({ ...l, rect: wi(l.rect, u, n), presence: l.presence * (1 - n) });
  }
  return { nodes: s };
}
function As(e, t, n, r, i) {
  return (i?.interpolate ?? Ym)(e, t, n, {
    anchor: (o, a) => r.node.anchor(o.rect, a, o.ctx),
  });
}
var Li = "http://www.w3.org/1999/xhtml",
  Cs = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: Li,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/",
  };
function Vt(e) {
  var t = (e += ""),
    n = t.indexOf(":");
  if (n >= 0 && (t = e.slice(0, n)) !== "xmlns") e = e.slice(n + 1);
  return Cs.hasOwnProperty(t) ? { space: Cs[t], local: e } : e;
}
function Xm(e) {
  return function () {
    var t = this.ownerDocument,
      n = this.namespaceURI;
    return n === Li && t.documentElement.namespaceURI === Li
      ? t.createElement(e)
      : t.createElementNS(n, e);
  };
}
function Zm(e) {
  return function () {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Is(e) {
  var t = Vt(e);
  return (t.local ? Zm : Xm)(t);
}
function Qm() {}
function Pn(e) {
  return e == null
    ? Qm
    : function () {
        return this.querySelector(e);
      };
}
function Jm(e) {
  if (typeof e !== "function") e = Pn(e);
  for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
    for (
      var o = t[i], a = o.length, s = (r[i] = Array(a)), l, c, u = 0;
      u < a;
      ++u
    )
      if ((l = o[u]) && (c = e.call(l, l.__data__, u, o))) {
        if ("__data__" in l) c.__data__ = l.__data__;
        s[u] = c;
      }
  return new _e(r, this._parents);
}
function jm(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function eg() {
  return [];
}
function Bi(e) {
  return e == null
    ? eg
    : function () {
        return this.querySelectorAll(e);
      };
}
function tg(e) {
  return function () {
    return jm(e.apply(this, arguments));
  };
}
function ng(e) {
  if (typeof e === "function") e = tg(e);
  else e = Bi(e);
  for (var t = this._groups, n = t.length, r = [], i = [], o = 0; o < n; ++o)
    for (var a = t[o], s = a.length, l, c = 0; c < s; ++c)
      if ((l = a[c])) (r.push(e.call(l, l.__data__, c, a)), i.push(l));
  return new _e(r, i);
}
function Ui(e) {
  return function () {
    return this.matches(e);
  };
}
function Os(e) {
  return function (t) {
    return t.matches(e);
  };
}
var rg = Array.prototype.find;
function ig(e) {
  return function () {
    return rg.call(this.children, e);
  };
}
function og() {
  return this.firstElementChild;
}
function ag(e) {
  return this.select(e == null ? og : ig(typeof e === "function" ? e : Os(e)));
}
var sg = Array.prototype.filter;
function lg() {
  return Array.from(this.children);
}
function cg(e) {
  return function () {
    return sg.call(this.children, e);
  };
}
function ug(e) {
  return this.selectAll(
    e == null ? lg : cg(typeof e === "function" ? e : Os(e)),
  );
}
function dg(e) {
  if (typeof e !== "function") e = Ui(e);
  for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
    for (var o = t[i], a = o.length, s = (r[i] = []), l, c = 0; c < a; ++c)
      if ((l = o[c]) && e.call(l, l.__data__, c, o)) s.push(l);
  return new _e(r, this._parents);
}
function Rs(e) {
  return new Array(e.length);
}
function pg() {
  return new _e(this._enter || this._groups.map(Rs), this._parents);
}
function Ln(e, t) {
  ((this.ownerDocument = e.ownerDocument),
    (this.namespaceURI = e.namespaceURI),
    (this._next = null),
    (this._parent = e),
    (this.__data__ = t));
}
Ln.prototype = {
  constructor: Ln,
  appendChild: function (e) {
    return this._parent.insertBefore(e, this._next);
  },
  insertBefore: function (e, t) {
    return this._parent.insertBefore(e, t);
  },
  querySelector: function (e) {
    return this._parent.querySelector(e);
  },
  querySelectorAll: function (e) {
    return this._parent.querySelectorAll(e);
  },
};
function fg(e) {
  return function () {
    return e;
  };
}
function hg(e, t, n, r, i, o) {
  var a = 0,
    s,
    l = t.length,
    c = o.length;
  for (; a < c; ++a)
    if ((s = t[a])) ((s.__data__ = o[a]), (r[a] = s));
    else n[a] = new Ln(e, o[a]);
  for (; a < l; ++a) if ((s = t[a])) i[a] = s;
}
function mg(e, t, n, r, i, o, a) {
  var s,
    l,
    c = new Map(),
    u = t.length,
    d = o.length,
    f = Array(u),
    p;
  for (s = 0; s < u; ++s)
    if ((l = t[s]))
      if (((f[s] = p = a.call(l, l.__data__, s, t) + ""), c.has(p))) i[s] = l;
      else c.set(p, l);
  for (s = 0; s < d; ++s)
    if (((p = a.call(e, o[s], s, o) + ""), (l = c.get(p))))
      ((r[s] = l), (l.__data__ = o[s]), c.delete(p));
    else n[s] = new Ln(e, o[s]);
  for (s = 0; s < u; ++s) if ((l = t[s]) && c.get(f[s]) === l) i[s] = l;
}
function gg(e) {
  return e.__data__;
}
function bg(e, t) {
  if (!arguments.length) return Array.from(this, gg);
  var n = t ? mg : hg,
    r = this._parents,
    i = this._groups;
  if (typeof e !== "function") e = fg(e);
  for (
    var o = i.length, a = Array(o), s = Array(o), l = Array(o), c = 0;
    c < o;
    ++c
  ) {
    var u = r[c],
      d = i[c],
      f = d.length,
      p = yg(e.call(u, u && u.__data__, c, r)),
      h = p.length,
      g = (s[c] = Array(h)),
      b = (a[c] = Array(h)),
      y = (l[c] = Array(f));
    n(u, d, g, b, y, p, t);
    for (var w = 0, N = 0, S, O; w < h; ++w)
      if ((S = g[w])) {
        if (w >= N) N = w + 1;
        while (!(O = b[N]) && ++N < h);
        S._next = O || null;
      }
  }
  return ((a = new _e(a, r)), (a._enter = s), (a._exit = l), a);
}
function yg(e) {
  return typeof e === "object" && "length" in e ? e : Array.from(e);
}
function _g() {
  return new _e(this._exit || this._groups.map(Rs), this._parents);
}
function Eg(e, t, n) {
  var r = this.enter(),
    i = this,
    o = this.exit();
  if (typeof e === "function") {
    if (((r = e(r)), r)) r = r.selection();
  } else r = r.append(e + "");
  if (t != null) {
    if (((i = t(i)), i)) i = i.selection();
  }
  if (n == null) o.remove();
  else n(o);
  return r && i ? r.merge(i).order() : i;
}
function vg(e) {
  var t = e.selection ? e.selection() : e;
  for (
    var n = this._groups,
      r = t._groups,
      i = n.length,
      o = r.length,
      a = Math.min(i, o),
      s = Array(i),
      l = 0;
    l < a;
    ++l
  )
    for (
      var c = n[l], u = r[l], d = c.length, f = (s[l] = Array(d)), p, h = 0;
      h < d;
      ++h
    )
      if ((p = c[h] || u[h])) f[h] = p;
  for (; l < i; ++l) s[l] = n[l];
  return new _e(s, this._parents);
}
function xg() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n;)
    for (var r = e[t], i = r.length - 1, o = r[i], a; --i >= 0;)
      if ((a = r[i])) {
        if (o && a.compareDocumentPosition(o) ^ 4)
          o.parentNode.insertBefore(a, o);
        o = a;
      }
  return this;
}
function wg(e) {
  if (!e) e = Ng;
  function t(d, f) {
    return d && f ? e(d.__data__, f.__data__) : !d - !f;
  }
  for (var n = this._groups, r = n.length, i = Array(r), o = 0; o < r; ++o) {
    for (
      var a = n[o], s = a.length, l = (i[o] = Array(s)), c, u = 0;
      u < s;
      ++u
    )
      if ((c = a[u])) l[u] = c;
    l.sort(t);
  }
  return new _e(i, this._parents).order();
}
function Ng(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function kg() {
  var e = arguments[0];
  return ((arguments[0] = this), e.apply(null, arguments), this);
}
function Sg() {
  return Array.from(this);
}
function Mg() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], i = 0, o = r.length; i < o; ++i) {
      var a = r[i];
      if (a) return a;
    }
  return null;
}
function Tg() {
  let e = 0;
  for (let t of this) ++e;
  return e;
}
function Ag() {
  return !this.node();
}
function Cg(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var i = t[n], o = 0, a = i.length, s; o < a; ++o)
      if ((s = i[o])) e.call(s, s.__data__, o, i);
  return this;
}
function Ig(e) {
  return function () {
    this.removeAttribute(e);
  };
}
function Og(e) {
  return function () {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Rg(e, t) {
  return function () {
    this.setAttribute(e, t);
  };
}
function Dg(e, t) {
  return function () {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function Lg(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    if (n == null) this.removeAttribute(e);
    else this.setAttribute(e, n);
  };
}
function Pg(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    if (n == null) this.removeAttributeNS(e.space, e.local);
    else this.setAttributeNS(e.space, e.local, n);
  };
}
function Bg(e, t) {
  var n = Vt(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each(
    (t == null
      ? n.local
        ? Og
        : Ig
      : typeof t === "function"
        ? n.local
          ? Pg
          : Lg
        : n.local
          ? Dg
          : Rg)(n, t),
  );
}
function Ds(e) {
  return (
    (e.ownerDocument && e.ownerDocument.defaultView) ||
    (e.document && e) ||
    e.defaultView
  );
}
function Ug(e) {
  return function () {
    this.style.removeProperty(e);
  };
}
function Fg(e, t, n) {
  return function () {
    this.style.setProperty(e, t, n);
  };
}
function zg(e, t, n) {
  return function () {
    var r = t.apply(this, arguments);
    if (r == null) this.style.removeProperty(e);
    else this.style.setProperty(e, r, n);
  };
}
function $g(e, t, n) {
  return arguments.length > 1
    ? this.each(
        (t == null ? Ug : typeof t === "function" ? zg : Fg)(
          e,
          t,
          n == null ? "" : n,
        ),
      )
    : tt(this.node(), e);
}
function tt(e, t) {
  return (
    e.style.getPropertyValue(t) ||
    Ds(e).getComputedStyle(e, null).getPropertyValue(t)
  );
}
function Hg(e) {
  return function () {
    delete this[e];
  };
}
function Gg(e, t) {
  return function () {
    this[e] = t;
  };
}
function Kg(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    if (n == null) delete this[e];
    else this[e] = n;
  };
}
function qg(e, t) {
  return arguments.length > 1
    ? this.each((t == null ? Hg : typeof t === "function" ? Kg : Gg)(e, t))
    : this.node()[e];
}
function Ls(e) {
  return e.trim().split(/^|\s+/);
}
function Fi(e) {
  return e.classList || new Ps(e);
}
function Ps(e) {
  ((this._node = e), (this._names = Ls(e.getAttribute("class") || "")));
}
Ps.prototype = {
  add: function (e) {
    var t = this._names.indexOf(e);
    if (t < 0)
      (this._names.push(e),
        this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function (e) {
    var t = this._names.indexOf(e);
    if (t >= 0)
      (this._names.splice(t, 1),
        this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function (e) {
    return this._names.indexOf(e) >= 0;
  },
};
function Bs(e, t) {
  var n = Fi(e),
    r = -1,
    i = t.length;
  while (++r < i) n.add(t[r]);
}
function Us(e, t) {
  var n = Fi(e),
    r = -1,
    i = t.length;
  while (++r < i) n.remove(t[r]);
}
function Wg(e) {
  return function () {
    Bs(this, e);
  };
}
function Vg(e) {
  return function () {
    Us(this, e);
  };
}
function Yg(e, t) {
  return function () {
    (t.apply(this, arguments) ? Bs : Us)(this, e);
  };
}
function Xg(e, t) {
  var n = Ls(e + "");
  if (arguments.length < 2) {
    var r = Fi(this.node()),
      i = -1,
      o = n.length;
    while (++i < o) if (!r.contains(n[i])) return !1;
    return !0;
  }
  return this.each((typeof t === "function" ? Yg : t ? Wg : Vg)(n, t));
}
function Zg() {
  this.textContent = "";
}
function Qg(e) {
  return function () {
    this.textContent = e;
  };
}
function Jg(e) {
  return function () {
    var t = e.apply(this, arguments);
    this.textContent = t == null ? "" : t;
  };
}
function jg(e) {
  return arguments.length
    ? this.each(e == null ? Zg : (typeof e === "function" ? Jg : Qg)(e))
    : this.node().textContent;
}
function eb() {
  this.innerHTML = "";
}
function tb(e) {
  return function () {
    this.innerHTML = e;
  };
}
function nb(e) {
  return function () {
    var t = e.apply(this, arguments);
    this.innerHTML = t == null ? "" : t;
  };
}
function rb(e) {
  return arguments.length
    ? this.each(e == null ? eb : (typeof e === "function" ? nb : tb)(e))
    : this.node().innerHTML;
}
function ib() {
  if (this.nextSibling) this.parentNode.appendChild(this);
}
function ob() {
  return this.each(ib);
}
function ab() {
  if (this.previousSibling)
    this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function sb() {
  return this.each(ab);
}
function lb(e) {
  var t = typeof e === "function" ? e : Is(e);
  return this.select(function () {
    return this.appendChild(t.apply(this, arguments));
  });
}
function cb() {
  return null;
}
function ub(e, t) {
  var n = typeof e === "function" ? e : Is(e),
    r = t == null ? cb : typeof t === "function" ? t : Pn(t);
  return this.select(function () {
    return this.insertBefore(
      n.apply(this, arguments),
      r.apply(this, arguments) || null,
    );
  });
}
function db() {
  var e = this.parentNode;
  if (e) e.removeChild(this);
}
function pb() {
  return this.each(db);
}
function fb() {
  var e = this.cloneNode(!1),
    t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function hb() {
  var e = this.cloneNode(!0),
    t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function mb(e) {
  return this.select(e ? hb : fb);
}
function gb(e) {
  return arguments.length ? this.property("__data__", e) : this.node().__data__;
}
function bb(e) {
  return function (t) {
    e.call(this, t, this.__data__);
  };
}
function yb(e) {
  return e
    .trim()
    .split(/^|\s+/)
    .map(function (t) {
      var n = "",
        r = t.indexOf(".");
      if (r >= 0) ((n = t.slice(r + 1)), (t = t.slice(0, r)));
      return { type: t, name: n };
    });
}
function _b(e) {
  return function () {
    var t = this.__on;
    if (!t) return;
    for (var n = 0, r = -1, i = t.length, o; n < i; ++n)
      if (((o = t[n]), (!e.type || o.type === e.type) && o.name === e.name))
        this.removeEventListener(o.type, o.listener, o.options);
      else t[++r] = o;
    if (++r) t.length = r;
    else delete this.__on;
  };
}
function Eb(e, t, n) {
  return function () {
    var r = this.__on,
      i,
      o = bb(t);
    if (r) {
      for (var a = 0, s = r.length; a < s; ++a)
        if ((i = r[a]).type === e.type && i.name === e.name) {
          (this.removeEventListener(i.type, i.listener, i.options),
            this.addEventListener(i.type, (i.listener = o), (i.options = n)),
            (i.value = t));
          return;
        }
    }
    if (
      (this.addEventListener(e.type, o, n),
      (i = { type: e.type, name: e.name, value: t, listener: o, options: n }),
      !r)
    )
      this.__on = [i];
    else r.push(i);
  };
}
function vb(e, t, n) {
  var r = yb(e + ""),
    i,
    o = r.length,
    a;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var l = 0, c = s.length, u; l < c; ++l)
        for (i = 0, u = s[l]; i < o; ++i)
          if ((a = r[i]).type === u.type && a.name === u.name) return u.value;
    }
    return;
  }
  s = t ? Eb : _b;
  for (i = 0; i < o; ++i) this.each(s(r[i], t, n));
  return this;
}
function Fs(e, t, n) {
  var r = Ds(e),
    i = r.CustomEvent;
  if (typeof i === "function") i = new i(t, n);
  else if (((i = r.document.createEvent("Event")), n))
    (i.initEvent(t, n.bubbles, n.cancelable), (i.detail = n.detail));
  else i.initEvent(t, !1, !1);
  e.dispatchEvent(i);
}
function xb(e, t) {
  return function () {
    return Fs(this, e, t);
  };
}
function wb(e, t) {
  return function () {
    return Fs(this, e, t.apply(this, arguments));
  };
}
function Nb(e, t) {
  return this.each((typeof t === "function" ? wb : xb)(e, t));
}
function* kb() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], i = 0, o = r.length, a; i < o; ++i)
      if ((a = r[i])) yield a;
}
var zs = [null];
function _e(e, t) {
  ((this._groups = e), (this._parents = t));
}
function nt() {
  return new _e([[document.documentElement]], zs);
}
function Sb() {
  return this;
}
_e.prototype = nt.prototype = {
  constructor: _e,
  select: Jm,
  selectAll: ng,
  selectChild: ag,
  selectChildren: ug,
  filter: dg,
  data: bg,
  enter: pg,
  exit: _g,
  join: Eg,
  merge: vg,
  selection: Sb,
  order: xg,
  sort: wg,
  call: kg,
  nodes: Sg,
  node: Mg,
  size: Tg,
  empty: Ag,
  each: Cg,
  attr: Bg,
  style: $g,
  property: qg,
  classed: Xg,
  text: jg,
  html: rb,
  raise: ob,
  lower: sb,
  append: lb,
  insert: ub,
  remove: pb,
  clone: mb,
  datum: gb,
  on: vb,
  dispatch: Nb,
  [Symbol.iterator]: kb,
};
function ve(e) {
  return typeof e === "string"
    ? new _e([[document.querySelector(e)]], [document.documentElement])
    : new _e([[e]], zs);
}
var Mb = 0;
function Tb() {
  return new Pi();
}
function Pi() {
  this._ = "@" + (++Mb).toString(36);
}
Pi.prototype = Tb.prototype = {
  constructor: Pi,
  get: function (e) {
    var t = this._;
    while (!(t in e)) if (!(e = e.parentNode)) return;
    return e[t];
  },
  set: function (e, t) {
    return (e[this._] = t);
  },
  remove: function (e) {
    return this._ in e && delete e[this._];
  },
  toString: function () {
    return this._;
  },
};
function Ab(e) {
  let t;
  while ((t = e.sourceEvent)) e = t;
  return e;
}
function Re(e, t) {
  if (((e = Ab(e)), t === void 0)) t = e.currentTarget;
  if (t) {
    var n = t.ownerSVGElement || t;
    if (n.createSVGPoint) {
      var r = n.createSVGPoint();
      return (
        (r.x = e.clientX),
        (r.y = e.clientY),
        (r = r.matrixTransform(t.getScreenCTM().inverse())),
        [r.x, r.y]
      );
    }
    if (t.getBoundingClientRect) {
      var i = t.getBoundingClientRect();
      return [
        e.clientX - i.left - t.clientLeft,
        e.clientY - i.top - t.clientTop,
      ];
    }
  }
  return [e.pageX, e.pageY];
}
var $s = [
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  Float32Array,
  Float64Array,
];
var Yt, zi;
class Gs {
  constructor() {
    ((this.ids = new Uint32Array(64)),
      (this.dists = new Float64Array(64)),
      (this.size = 0));
  }
  push(e, t) {
    let n = this.size++;
    if (n === this.ids.length) {
      let o = n * 2,
        a = new Uint32Array(o),
        s = new Float64Array(o);
      (a.set(this.ids), s.set(this.dists), (this.ids = a), (this.dists = s));
    }
    let r = this.ids,
      i = this.dists;
    while (n > 0) {
      let o = (n - 1) >> 1,
        a = i[o];
      if (t >= a) break;
      ((r[n] = r[o]), (i[n] = a), (n = o));
    }
    ((r[n] = e), (i[n] = t));
  }
  pop() {
    let e = this.ids,
      t = this.dists,
      n = --this.size;
    if (n === 0) return;
    let r = e[n],
      i = t[n],
      o = n >> 1,
      a = 0;
    while (a < o) {
      let s = (a << 1) + 1,
        l = s + +(t[s + 1] < t[s]);
      if (t[l] >= i) break;
      ((e[a] = e[l]), (t[a] = t[l]), (a = l));
    }
    ((e[a] = r), (t[a] = i));
  }
}
class Nt {
  static from(e, t = 0) {
    if (t % 8 !== 0) throw Error("byteOffset must be 8-byte aligned.");
    if (!e || e.byteLength === void 0 || "buffer" in e)
      throw Error(
        "Data must be an instance of ArrayBuffer or SharedArrayBuffer.",
      );
    let [n, r] = new Uint8Array(e, t, 2);
    if (n !== 251)
      throw Error("Data does not appear to be in a Flatbush format.");
    let i = r >> 4;
    if (i !== 3) throw Error(`Got v${i} data when expected v3.`);
    let o = $s[r & 15];
    if (!o) throw Error("Unrecognized array type.");
    let [a] = new Uint16Array(e, t + 2, 1),
      [s] = new Uint32Array(e, t + 4, 1);
    return new Nt(s, a, o, void 0, e, t);
  }
  constructor(e, t = 16, n = Float64Array, r = ArrayBuffer, i, o = 0) {
    if (e === void 0) throw Error("Missing required argument: numItems.");
    if (!Number.isInteger(+e) || e <= 0)
      throw Error(`Unexpected numItems value: ${e}.`);
    let a = $s.indexOf(n);
    if (a < 0)
      throw Error(
        `Unexpected typed array class: ${n == null ? void 0 : n.name}.`,
      );
    ((this.numItems = +e),
      (this.nodeSize = Math.min(Math.max(Math.floor(t) || 2, 2), 65535)),
      (this.byteOffset = o));
    let s = this.numItems,
      l = s;
    this._levelBounds = [s * 4];
    do
      ((s = Math.ceil(s / this.nodeSize)),
        (l += s),
        this._levelBounds.push(l * 4));
    while (s !== 1);
    ((this.ArrayType = n),
      (this.IndexArrayType = l < 16384 ? Uint16Array : Uint32Array));
    let c = l * 4 * n.BYTES_PER_ELEMENT,
      u = n,
      d = this.IndexArrayType;
    if (
      ((this.data =
        i || new r(8 + c + l * this.IndexArrayType.BYTES_PER_ELEMENT)),
      (this._boxes = new u(this.data, o + 8, l * 4)),
      (this._indices = new d(this.data, o + 8 + c, l)),
      (this._pos = 0),
      (this.minX = 1 / 0),
      (this.minY = 1 / 0),
      (this.maxX = -1 / 0),
      (this.maxY = -1 / 0),
      i)
    )
      Hs(this);
    else
      (new Uint8Array(this.data, 0, 2).set([251, 48 + a]),
        (new Uint16Array(this.data, 2, 1)[0] = this.nodeSize),
        (new Uint32Array(this.data, 4, 1)[0] = this.numItems));
    this._heap = null;
  }
  trim() {
    let e = this._pos >> 2;
    if (e >= this.numItems) return;
    let t = this.data.constructor,
      n = new Nt(e, this.nodeSize, this.ArrayType, t);
    (n._boxes.set(this._boxes.subarray(0, e * 4)),
      (this.numItems = e),
      (this.data = n.data),
      (this._boxes = n._boxes),
      (this._indices = n._indices),
      (this._levelBounds = n._levelBounds),
      (this.IndexArrayType = n.IndexArrayType),
      (this.byteOffset = 0));
  }
  add(e, t, n = e, r = t) {
    let i = this._pos,
      o = this._boxes;
    if (
      ((o[i] = e),
      (o[i + 1] = t),
      (o[i + 2] = n),
      (o[i + 3] = r),
      (this._pos = i + 4),
      e < this.minX)
    )
      this.minX = e;
    if (t < this.minY) this.minY = t;
    if (n > this.maxX) this.maxX = n;
    if (r > this.maxY) this.maxY = r;
    return i >> 2;
  }
  finish() {
    if (this._pos >> 2 !== this.numItems)
      throw Error(
        `Added ${this._pos >> 2} items when expected ${this.numItems}.`,
      );
    let {
      _boxes: e,
      numItems: t,
      minX: n,
      minY: r,
      nodeSize: i,
      _indices: o,
      _levelBounds: a,
    } = this;
    if (t <= i) for (let l = 0; l < t; l++) o[l] = l;
    else {
      let l = this.maxX - n || 1,
        c = this.maxY - r || 1;
      if (!Yt) Yt = new Uint32Array(5120);
      let u = t < 2048 ? Yt : new Uint32Array(t * 2),
        d = 65535,
        f = d / l,
        p = d / c;
      for (let g = 0, b = 0; g < t; g++) {
        let y = e[b++],
          w = e[b++],
          N = e[b++],
          S = e[b++],
          O = (f * ((y + N) / 2 - n)) | 0,
          I = (p * ((w + S) / 2 - r)) | 0;
        u[g] = Ob(O, I);
      }
      if (t < 2048) {
        if (!zi) zi = Yt.subarray(4096);
        Cb(u, o, t, zi);
      } else Ib(u, o, t, Yt);
      let h = new this.ArrayType(u.buffer, 0, t);
      for (let g = 0; g < 4; g++) {
        for (let b = 0, y = g; b < t; b++, y += 4) h[b] = e[y];
        for (let b = 0, y = g; b < t; b++, y += 4) e[y] = h[o[b]];
      }
    }
    let s = t * 4;
    for (let l = 0, c = 0; l < a.length - 1; l++) {
      let u = a[l];
      while (c < u) {
        let d = c,
          f = e[c++],
          p = e[c++],
          h = e[c++],
          g = e[c++];
        for (let b = 1; b < i && c < u; b++)
          ((f = Math.min(f, e[c++])),
            (p = Math.min(p, e[c++])),
            (h = Math.max(h, e[c++])),
            (g = Math.max(g, e[c++])));
        ((o[s >> 2] = d),
          (e[s++] = f),
          (e[s++] = p),
          (e[s++] = h),
          (e[s++] = g));
      }
    }
    Hs(this);
  }
  search(e, t, n, r, i) {
    if (this._pos !== this._boxes.length)
      throw Error("Data not yet indexed - call index.finish().");
    let { _boxes: o, _levelBounds: a, _indices: s, nodeSize: l } = this,
      c = [o.length - 4, a.length - 1],
      u = [];
    while (c.length) {
      let d = c.pop(),
        f = c.pop();
      if (f & 1) {
        this._collectContained(f - 1, d, u, i);
        continue;
      }
      let p = Math.min(f + l * 4, a[d]),
        h = d !== 0;
      for (let g = f; g < p; g += 4) {
        let b = o[g],
          y = o[g + 1],
          w = o[g + 2],
          N = o[g + 3];
        if (+(n < b) | +(r < y) | +(e > w) | +(t > N)) continue;
        let S = s[g >> 2] | 0;
        if (h) {
          let O = +(e <= b && t <= y && n >= w && r >= N);
          c.push(S | O, d - 1);
        } else if (i === void 0 || i(S, b, y, w, N)) u.push(S);
      }
    }
    return u;
  }
  _collectContained(e, t, n, r) {
    let { _boxes: i, _indices: o, nodeSize: a } = this,
      s = a * 4;
    for (let c = t; c > 0; c--) ((e = o[e >> 2]), (s *= a));
    let l = Math.min(e + s, this.numItems * 4);
    if (r === void 0) for (; e < l; e += 4) n.push(o[e >> 2] | 0);
    else
      for (; e < l; e += 4) {
        let c = o[e >> 2] | 0;
        if (r(c, i[e], i[e + 1], i[e + 2], i[e + 3])) n.push(c);
      }
  }
  collides(e, t, n, r, i) {
    if (this._pos !== this._boxes.length)
      throw Error("Data not yet indexed - call index.finish().");
    let { _boxes: o, _levelBounds: a, _indices: s, nodeSize: l } = this,
      c = [o.length - 4, a.length - 1];
    while (c.length) {
      let u = c.pop(),
        d = c.pop(),
        f = Math.min(d + l * 4, a[u]),
        p = u !== 0;
      for (let h = d; h < f; h += 4) {
        let g = o[h],
          b = o[h + 1],
          y = o[h + 2],
          w = o[h + 3];
        if (+(n < g) | +(r < b) | +(e > y) | +(t > w)) continue;
        let N = s[h >> 2] | 0;
        if (p) {
          if (i === void 0 && e <= g && t <= b && n >= y && r >= w) return !0;
          c.push(N, u - 1);
        } else if (i === void 0 || i(N, g, b, y, w)) return !0;
      }
    }
    return !1;
  }
  neighbors(e, t, n = 1 / 0, r = 1 / 0, i) {
    if (this._pos !== this._boxes.length)
      throw Error("Data not yet indexed - call index.finish().");
    if (n === 0 || isNaN(e) || isNaN(t)) return [];
    let { _boxes: o, _levelBounds: a, _indices: s, nodeSize: l } = this,
      c = l * 4,
      u = [],
      d = n === 1,
      f = r * r,
      p = -1,
      h = this._heap || new Gs();
    ((this._heap = null), (h.size = 0), h.push(o.length - 4, 0));
    while (h.size) {
      if (d && p !== -1 && h.dists[0] >= f) break;
      let g = h.ids[0];
      if ((h.pop(), g & 1)) {
        if ((u.push(g >>> 1), u.length === n)) break;
        continue;
      }
      let b = 0;
      while (g >= a[b]) b++;
      let y = Math.min(g + c, a[b]);
      for (let w = g; w < y; w += 4) {
        let N = o[w],
          S = o[w + 1],
          O = o[w + 2],
          I = o[w + 3],
          z = Math.max(0, N - e, e - O),
          H = Math.max(0, S - t, t - I),
          G = z * z + H * H;
        if (G > f) continue;
        let D = s[w >> 2] | 0;
        if (b === 0) {
          if (i === void 0 || i(D))
            if (d) ((p = D), (f = G));
            else h.push((D << 1) | 1, G);
        } else h.push(D, G);
      }
    }
    if (p !== -1) u.push(p);
    return ((this._heap = h), u);
  }
}
function Hs(e) {
  let t = e._boxes,
    n = t.length - 4,
    r = t[n],
    i = t[n + 1],
    o = t[n + 2],
    a = t[n + 3];
  if (isNaN(r) || isNaN(i) || isNaN(o) || isNaN(a))
    throw Error("Data has items with NaN coordinates.");
  ((e._pos = t.length), (e.minX = r), (e.minY = i), (e.maxX = o), (e.maxY = a));
}
function Cb(e, t, n, r) {
  r.fill(0);
  for (let i = 0; i < n; i++) {
    let o = e[i];
    (r[o & 255]++,
      r[256 + ((o >>> 8) & 255)]++,
      r[512 + ((o >>> 16) & 255)]++,
      r[768 + (o >>> 24)]++);
  }
  for (let i = 0, o = n, a = 0, s = n, l = 0; i < 256; i++) {
    let c = r[i],
      u = r[256 + i],
      d = r[512 + i],
      f = r[768 + i];
    ((r[i] = o),
      (r[256 + i] = a),
      (r[512 + i] = s),
      (r[768 + i] = l),
      (o += c),
      (a += u),
      (s += d),
      (l += f));
  }
  for (let i = 0; i < n; i++) e[r[e[i] & 255]++] = i;
  for (let i = 0; i < n; i++) {
    let o = e[n + i];
    t[r[256 + ((e[o] >>> 8) & 255)]++] = o;
  }
  for (let i = 0; i < n; i++) {
    let o = t[i];
    e[r[512 + ((e[o] >>> 16) & 255)]++] = o;
  }
  for (let i = 0; i < n; i++) {
    let o = e[n + i];
    t[r[768 + (e[o] >>> 24)]++] = o;
  }
}
function Ib(e, t, n, r) {
  r.fill(0);
  for (let i = 0; i < n; i++) {
    let o = e[i];
    (r[o & 2047]++, r[2048 + ((o >>> 11) & 2047)]++, r[4096 + (o >>> 22)]++);
  }
  for (let i = 0, o = 0, a = n, s = 0; i < 2048; i++) {
    let l = r[i];
    ((r[i] = o), (o += l));
    let c = r[2048 + i];
    if (((r[2048 + i] = a), (a += c), i < 1024)) {
      let u = r[4096 + i];
      ((r[4096 + i] = s), (s += u));
    }
  }
  for (let i = 0; i < n; i++) t[r[e[i] & 2047]++] = i;
  for (let i = 0; i < n; i++) {
    let o = t[i];
    e[r[2048 + ((e[o] >>> 11) & 2047)]++] = o;
  }
  for (let i = 0; i < n; i++) {
    let o = e[n + i];
    t[r[4096 + (e[o] >>> 22)]++] = o;
  }
}
var Xt = 256,
  Bn = 512,
  $i = new Uint16Array(1024);
for (let e = 0; e < $i.length; e++) {
  let t = e & (Xt | Bn),
    n = 0;
  for (let r = 3; r >= 0; r--) {
    let i = (e >> (r + 4)) & 1,
      o = (e >> r) & 1;
    if (t & Xt) [i, o] = [o, i];
    if (t & Bn) ((i ^= 1), (o ^= 1));
    if (((n = (n << 2) | (i << 1) | (i ^ o)), !o)) t ^= i ? Xt | Bn : Xt;
  }
  $i[e] = t | n;
}
function Ob(e, t) {
  let n = 0,
    r = 0;
  for (let i = 12; i >= 0; i -= 4) {
    let o = (((e >> i) & 15) << 4) | ((t >> i) & 15);
    ((r = $i[(r & (Xt | Bn)) | o]), (n = (n << 8) | (r & 255)));
  }
  return n >>> 0;
}
var Rb = { value: () => {} };
function Zt() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + "") || r in n || /[\s.]/.test(r))
      throw Error("illegal type: " + r);
    n[r] = [];
  }
  return new Un(n);
}
function Un(e) {
  this._ = e;
}
function Db(e, t) {
  return e
    .trim()
    .split(/^|\s+/)
    .map(function (n) {
      var r = "",
        i = n.indexOf(".");
      if (i >= 0) ((r = n.slice(i + 1)), (n = n.slice(0, i)));
      if (n && !t.hasOwnProperty(n)) throw Error("unknown type: " + n);
      return { type: n, name: r };
    });
}
Un.prototype = Zt.prototype = {
  constructor: Un,
  on: function (e, t) {
    var n = this._,
      r = Db(e + "", n),
      i,
      o = -1,
      a = r.length;
    if (arguments.length < 2) {
      while (++o < a)
        if ((i = (e = r[o]).type) && (i = Lb(n[i], e.name))) return i;
      return;
    }
    if (t != null && typeof t !== "function")
      throw Error("invalid callback: " + t);
    while (++o < a)
      if ((i = (e = r[o]).type)) n[i] = Ks(n[i], e.name, t);
      else if (t == null) for (i in n) n[i] = Ks(n[i], e.name, null);
    return this;
  },
  copy: function () {
    var e = {},
      t = this._;
    for (var n in t) e[n] = t[n].slice();
    return new Un(e);
  },
  call: function (e, t) {
    if ((i = arguments.length - 2) > 0)
      for (var n = Array(i), r = 0, i, o; r < i; ++r) n[r] = arguments[r + 2];
    if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
    for (o = this._[e], r = 0, i = o.length; r < i; ++r) o[r].value.apply(t, n);
  },
  apply: function (e, t, n) {
    if (!this._.hasOwnProperty(e)) throw Error("unknown type: " + e);
    for (var r = this._[e], i = 0, o = r.length; i < o; ++i)
      r[i].value.apply(t, n);
  },
};
function Lb(e, t) {
  for (var n = 0, r = e.length, i; n < r; ++n)
    if ((i = e[n]).name === t) return i.value;
}
function Ks(e, t, n) {
  for (var r = 0, i = e.length; r < i; ++r)
    if (e[r].name === t) {
      ((e[r] = Rb), (e = e.slice(0, r).concat(e.slice(r + 1))));
      break;
    }
  if (n != null) e.push({ name: t, value: n });
  return e;
}
var Hi = { capture: !0, passive: !1 };
function Gi(e) {
  (e.preventDefault(), e.stopImmediatePropagation());
}
function qs(e) {
  var t = e.document.documentElement,
    n = ve(e).on("dragstart.drag", Gi, Hi);
  if ("onselectstart" in t) n.on("selectstart.drag", Gi, Hi);
  else
    ((t.__noselect = t.style.MozUserSelect), (t.style.MozUserSelect = "none"));
}
function Ws(e, t) {
  var n = e.document.documentElement,
    r = ve(e).on("dragstart.drag", null);
  if (t)
    (r.on("click.drag", Gi, Hi),
      setTimeout(function () {
        r.on("click.drag", null);
      }, 0));
  if ("onselectstart" in n) r.on("selectstart.drag", null);
  else ((n.style.MozUserSelect = n.__noselect), delete n.__noselect);
}
function Pb(
  e,
  {
    sourceEvent: t,
    subject: n,
    target: r,
    identifier: i,
    active: o,
    x: a,
    y: s,
    dx: l,
    dy: c,
    dispatch: u,
  },
) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    subject: { value: n, enumerable: !0, configurable: !0 },
    target: { value: r, enumerable: !0, configurable: !0 },
    identifier: { value: i, enumerable: !0, configurable: !0 },
    active: { value: o, enumerable: !0, configurable: !0 },
    x: { value: a, enumerable: !0, configurable: !0 },
    y: { value: s, enumerable: !0, configurable: !0 },
    dx: { value: l, enumerable: !0, configurable: !0 },
    dy: { value: c, enumerable: !0, configurable: !0 },
    _: { value: u },
  });
}
Pb.prototype.on = function () {
  var e = this._.on.apply(this._, arguments);
  return e === this._ ? this : e;
};
function Tt(e, t, n) {
  ((e.prototype = t.prototype = n), (n.constructor = e));
}
function jt(e, t) {
  var n = Object.create(e.prototype);
  for (var r in t) n[r] = t[r];
  return n;
}
function Ke() {}
var at = 0.7,
  Mt = 1 / at,
  kt = "\\s*([+-]?\\d+)\\s*",
  Qt = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
  Me = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
  Bb = /^#([0-9a-f]{3,8})$/,
  Ub = new RegExp(`^rgb\\(${kt},${kt},${kt}\\)$`),
  Fb = new RegExp(`^rgb\\(${Me},${Me},${Me}\\)$`),
  zb = new RegExp(`^rgba\\(${kt},${kt},${kt},${Qt}\\)$`),
  $b = new RegExp(`^rgba\\(${Me},${Me},${Me},${Qt}\\)$`),
  Hb = new RegExp(`^hsl\\(${Qt},${Me},${Me}\\)$`),
  Gb = new RegExp(`^hsla\\(${Qt},${Me},${Me},${Qt}\\)$`),
  Vs = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  };
Tt(Ke, st, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Ys,
  formatHex: Ys,
  formatHex8: Kb,
  formatHsl: qb,
  formatRgb: Xs,
  toString: Xs,
});
function Ys() {
  return this.rgb().formatHex();
}
function Kb() {
  return this.rgb().formatHex8();
}
function qb() {
  return il(this).formatHsl();
}
function Xs() {
  return this.rgb().formatRgb();
}
function st(e) {
  var t, n;
  return (
    (e = (e + "").trim().toLowerCase()),
    (t = Bb.exec(e))
      ? ((n = t[1].length),
        (t = parseInt(t[1], 16)),
        n === 6
          ? Zs(t)
          : n === 3
            ? new ae(
                ((t >> 8) & 15) | ((t >> 4) & 240),
                ((t >> 4) & 15) | (t & 240),
                ((t & 15) << 4) | (t & 15),
                1,
              )
            : n === 8
              ? Fn(
                  (t >> 24) & 255,
                  (t >> 16) & 255,
                  (t >> 8) & 255,
                  (t & 255) / 255,
                )
              : n === 4
                ? Fn(
                    ((t >> 12) & 15) | ((t >> 8) & 240),
                    ((t >> 8) & 15) | ((t >> 4) & 240),
                    ((t >> 4) & 15) | (t & 240),
                    (((t & 15) << 4) | (t & 15)) / 255,
                  )
                : null)
      : (t = Ub.exec(e))
        ? new ae(t[1], t[2], t[3], 1)
        : (t = Fb.exec(e))
          ? new ae(
              (t[1] * 255) / 100,
              (t[2] * 255) / 100,
              (t[3] * 255) / 100,
              1,
            )
          : (t = zb.exec(e))
            ? Fn(t[1], t[2], t[3], t[4])
            : (t = $b.exec(e))
              ? Fn(
                  (t[1] * 255) / 100,
                  (t[2] * 255) / 100,
                  (t[3] * 255) / 100,
                  t[4],
                )
              : (t = Hb.exec(e))
                ? js(t[1], t[2] / 100, t[3] / 100, 1)
                : (t = Gb.exec(e))
                  ? js(t[1], t[2] / 100, t[3] / 100, t[4])
                  : Vs.hasOwnProperty(e)
                    ? Zs(Vs[e])
                    : e === "transparent"
                      ? new ae(NaN, NaN, NaN, 0)
                      : null
  );
}
function Zs(e) {
  return new ae((e >> 16) & 255, (e >> 8) & 255, e & 255, 1);
}
function Fn(e, t, n, r) {
  if (r <= 0) e = t = n = NaN;
  return new ae(e, t, n, r);
}
function Xi(e) {
  if (!(e instanceof Ke)) e = st(e);
  if (!e) return new ae();
  return ((e = e.rgb()), new ae(e.r, e.g, e.b, e.opacity));
}
function en(e, t, n, r) {
  return arguments.length === 1 ? Xi(e) : new ae(e, t, n, r == null ? 1 : r);
}
function ae(e, t, n, r) {
  ((this.r = +e), (this.g = +t), (this.b = +n), (this.opacity = +r));
}
Tt(
  ae,
  en,
  jt(Ke, {
    brighter(e) {
      return (
        (e = e == null ? Mt : Math.pow(Mt, e)),
        new ae(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? at : Math.pow(at, e)),
        new ae(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    rgb() {
      return this;
    },
    clamp() {
      return new ae(it(this.r), it(this.g), it(this.b), $n(this.opacity));
    },
    displayable() {
      return (
        -0.5 <= this.r &&
        this.r < 255.5 &&
        -0.5 <= this.g &&
        this.g < 255.5 &&
        -0.5 <= this.b &&
        this.b < 255.5 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    hex: Qs,
    formatHex: Qs,
    formatHex8: Wb,
    formatRgb: Js,
    toString: Js,
  }),
);
function Qs() {
  return `#${rt(this.r)}${rt(this.g)}${rt(this.b)}`;
}
function Wb() {
  return `#${rt(this.r)}${rt(this.g)}${rt(this.b)}${rt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Js() {
  let e = $n(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${it(this.r)}, ${it(this.g)}, ${it(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function $n(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function it(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function rt(e) {
  return ((e = it(e)), (e < 16 ? "0" : "") + e.toString(16));
}
function js(e, t, n, r) {
  if (r <= 0) e = t = n = NaN;
  else if (n <= 0 || n >= 1) e = t = NaN;
  else if (t <= 0) e = NaN;
  return new Ne(e, t, n, r);
}
function il(e) {
  if (e instanceof Ne) return new Ne(e.h, e.s, e.l, e.opacity);
  if (!(e instanceof Ke)) e = st(e);
  if (!e) return new Ne();
  if (e instanceof Ne) return e;
  e = e.rgb();
  var t = e.r / 255,
    n = e.g / 255,
    r = e.b / 255,
    i = Math.min(t, n, r),
    o = Math.max(t, n, r),
    a = NaN,
    s = o - i,
    l = (o + i) / 2;
  if (s) {
    if (t === o) a = (n - r) / s + (n < r) * 6;
    else if (n === o) a = (r - t) / s + 2;
    else a = (t - n) / s + 4;
    ((s /= l < 0.5 ? o + i : 2 - o - i), (a *= 60));
  } else s = l > 0 && l < 1 ? 0 : a;
  return new Ne(a, s, l, e.opacity);
}
function Gn(e, t, n, r) {
  return arguments.length === 1 ? il(e) : new Ne(e, t, n, r == null ? 1 : r);
}
function Ne(e, t, n, r) {
  ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
Tt(
  Ne,
  Gn,
  jt(Ke, {
    brighter(e) {
      return (
        (e = e == null ? Mt : Math.pow(Mt, e)),
        new Ne(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? at : Math.pow(at, e)),
        new Ne(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = (this.h % 360) + (this.h < 0) * 360,
        t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
        n = this.l,
        r = n + (n < 0.5 ? n : 1 - n) * t,
        i = 2 * n - r;
      return new ae(
        Ki(e >= 240 ? e - 240 : e + 120, i, r),
        Ki(e, i, r),
        Ki(e < 120 ? e + 240 : e - 120, i, r),
        this.opacity,
      );
    },
    clamp() {
      return new Ne(el(this.h), zn(this.s), zn(this.l), $n(this.opacity));
    },
    displayable() {
      return (
        ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
        0 <= this.l &&
        this.l <= 1 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    formatHsl() {
      let e = $n(this.opacity);
      return `${e === 1 ? "hsl(" : "hsla("}${el(this.h)}, ${zn(this.s) * 100}%, ${zn(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
    },
  }),
);
function el(e) {
  return ((e = (e || 0) % 360), e < 0 ? e + 360 : e);
}
function zn(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ki(e, t, n) {
  return (
    (e < 60
      ? t + ((n - t) * e) / 60
      : e < 180
        ? n
        : e < 240
          ? t + ((n - t) * (240 - e)) / 60
          : t) * 255
  );
}
var ol = Math.PI / 180,
  al = 180 / Math.PI,
  Hn = 18,
  sl = 0.96422,
  ll = 1,
  cl = 0.82521,
  ul = 0.13793103448275862,
  St = 0.20689655172413793,
  dl = 3 * St * St,
  Vb = St * St * St;
function pl(e) {
  if (e instanceof Te) return new Te(e.l, e.a, e.b, e.opacity);
  if (e instanceof De) return hl(e);
  if (!(e instanceof ae)) e = Xi(e);
  var t = Yi(e.r),
    n = Yi(e.g),
    r = Yi(e.b),
    i = qi((0.2225045 * t + 0.7168786 * n + 0.0606169 * r) / ll),
    o,
    a;
  if (t === n && n === r) o = a = i;
  else
    ((o = qi((0.4360747 * t + 0.3850649 * n + 0.1430804 * r) / sl)),
      (a = qi((0.0139322 * t + 0.0971045 * n + 0.7141733 * r) / cl)));
  return new Te(116 * i - 16, 500 * (o - i), 200 * (i - a), e.opacity);
}
function fl(e, t, n, r) {
  return arguments.length === 1 ? pl(e) : new Te(e, t, n, r == null ? 1 : r);
}
function Te(e, t, n, r) {
  ((this.l = +e), (this.a = +t), (this.b = +n), (this.opacity = +r));
}
Tt(
  Te,
  fl,
  jt(Ke, {
    brighter(e) {
      return new Te(
        this.l + Hn * (e == null ? 1 : e),
        this.a,
        this.b,
        this.opacity,
      );
    },
    darker(e) {
      return new Te(
        this.l - Hn * (e == null ? 1 : e),
        this.a,
        this.b,
        this.opacity,
      );
    },
    rgb() {
      var e = (this.l + 16) / 116,
        t = isNaN(this.a) ? e : e + this.a / 500,
        n = isNaN(this.b) ? e : e - this.b / 200;
      return (
        (t = sl * Wi(t)),
        (e = ll * Wi(e)),
        (n = cl * Wi(n)),
        new ae(
          Vi(3.1338561 * t - 1.6168667 * e - 0.4906146 * n),
          Vi(-0.9787684 * t + 1.9161415 * e + 0.033454 * n),
          Vi(0.0719453 * t - 0.2289914 * e + 1.4052427 * n),
          this.opacity,
        )
      );
    },
  }),
);
function qi(e) {
  return e > Vb ? Math.pow(e, 0.3333333333333333) : e / dl + ul;
}
function Wi(e) {
  return e > St ? e * e * e : dl * (e - ul);
}
function Vi(e) {
  return (
    255 *
    (e <= 0.0031308
      ? 12.92 * e
      : 1.055 * Math.pow(e, 0.4166666666666667) - 0.055)
  );
}
function Yi(e) {
  return (e /= 255) <= 0.04045 ? e / 12.92 : Math.pow((e + 0.055) / 1.055, 2.4);
}
function Yb(e) {
  if (e instanceof De) return new De(e.h, e.c, e.l, e.opacity);
  if (!(e instanceof Te)) e = pl(e);
  if (e.a === 0 && e.b === 0)
    return new De(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
  var t = Math.atan2(e.b, e.a) * al;
  return new De(
    t < 0 ? t + 360 : t,
    Math.sqrt(e.a * e.a + e.b * e.b),
    e.l,
    e.opacity,
  );
}
function Kn(e, t, n, r) {
  return arguments.length === 1 ? Yb(e) : new De(e, t, n, r == null ? 1 : r);
}
function De(e, t, n, r) {
  ((this.h = +e), (this.c = +t), (this.l = +n), (this.opacity = +r));
}
function hl(e) {
  if (isNaN(e.h)) return new Te(e.l, 0, 0, e.opacity);
  var t = e.h * ol;
  return new Te(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Tt(
  De,
  Kn,
  jt(Ke, {
    brighter(e) {
      return new De(
        this.h,
        this.c,
        this.l + Hn * (e == null ? 1 : e),
        this.opacity,
      );
    },
    darker(e) {
      return new De(
        this.h,
        this.c,
        this.l - Hn * (e == null ? 1 : e),
        this.opacity,
      );
    },
    rgb() {
      return hl(this).rgb();
    },
  }),
);
var ml = -0.14861,
  Zi = 1.78277,
  Qi = -0.29227,
  qn = -0.90649,
  Jt = 1.97294,
  tl = Jt * qn,
  nl = Jt * Zi,
  rl = Zi * Qi - qn * ml;
function Xb(e) {
  if (e instanceof ot) return new ot(e.h, e.s, e.l, e.opacity);
  if (!(e instanceof ae)) e = Xi(e);
  var t = e.r / 255,
    n = e.g / 255,
    r = e.b / 255,
    i = (rl * r + tl * t - nl * n) / (rl + tl - nl),
    o = r - i,
    a = (Jt * (n - i) - Qi * o) / qn,
    s = Math.sqrt(a * a + o * o) / (Jt * i * (1 - i)),
    l = s ? Math.atan2(a, o) * al - 120 : NaN;
  return new ot(l < 0 ? l + 360 : l, s, i, e.opacity);
}
function Wn(e, t, n, r) {
  return arguments.length === 1 ? Xb(e) : new ot(e, t, n, r == null ? 1 : r);
}
function ot(e, t, n, r) {
  ((this.h = +e), (this.s = +t), (this.l = +n), (this.opacity = +r));
}
Tt(
  ot,
  Wn,
  jt(Ke, {
    brighter(e) {
      return (
        (e = e == null ? Mt : Math.pow(Mt, e)),
        new ot(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? at : Math.pow(at, e)),
        new ot(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = isNaN(this.h) ? 0 : (this.h + 120) * ol,
        t = +this.l,
        n = isNaN(this.s) ? 0 : this.s * t * (1 - t),
        r = Math.cos(e),
        i = Math.sin(e);
      return new ae(
        255 * (t + n * (ml * r + Zi * i)),
        255 * (t + n * (Qi * r + qn * i)),
        255 * (t + n * (Jt * r)),
        this.opacity,
      );
    },
  }),
);
function yl(e, t, n, r, i) {
  var o = e * e,
    a = o * e;
  return (
    ((1 - 3 * e + 3 * o - a) * t +
      (4 - 6 * o + 3 * a) * n +
      (1 + 3 * e + 3 * o - 3 * a) * r +
      a * i) /
    6
  );
}
function Zb(e) {
  var t = e.length - 1;
  return function (n) {
    var r = n <= 0 ? (n = 0) : n >= 1 ? ((n = 1), t - 1) : Math.floor(n * t),
      i = e[r],
      o = e[r + 1],
      a = r > 0 ? e[r - 1] : 2 * i - o,
      s = r < t - 1 ? e[r + 2] : 2 * o - i;
    return yl((n - r / t) * t, a, i, o, s);
  };
}
function Qb(e) {
  var t = e.length;
  return function (n) {
    var r = Math.floor(((n %= 1) < 0 ? ++n : n) * t),
      i = e[(r + t - 1) % t],
      o = e[r % t],
      a = e[(r + 1) % t],
      s = e[(r + 2) % t];
    return yl((n - r / t) * t, i, o, a, s);
  };
}
var to = (e) => () => e;
function _l(e, t) {
  return function (n) {
    return e + n * t;
  };
}
function Jb(e, t, n) {
  return (
    (e = Math.pow(e, n)),
    (t = Math.pow(t, n) - e),
    (n = 1 / n),
    function (r) {
      return Math.pow(e + r * t, n);
    }
  );
}
function no(e, t) {
  var n = t - e;
  return n
    ? _l(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n)
    : to(isNaN(e) ? t : e);
}
function jb(e) {
  return (e = +e) === 1
    ? ge
    : function (t, n) {
        return n - t ? Jb(t, n, e) : to(isNaN(t) ? n : t);
      };
}
function ge(e, t) {
  var n = t - e;
  return n ? _l(e, n) : to(isNaN(e) ? t : e);
}
var ro = (function e(t) {
  var n = jb(t);
  function r(i, o) {
    var a = n((i = en(i)).r, (o = en(o)).r),
      s = n(i.g, o.g),
      l = n(i.b, o.b),
      c = ge(i.opacity, o.opacity);
    return function (u) {
      return (
        (i.r = a(u)),
        (i.g = s(u)),
        (i.b = l(u)),
        (i.opacity = c(u)),
        i + ""
      );
    };
  }
  return ((r.gamma = e), r);
})(1);
function El(e) {
  return function (t) {
    var n = t.length,
      r = Array(n),
      i = Array(n),
      o = Array(n),
      a,
      s;
    for (a = 0; a < n; ++a)
      ((s = en(t[a])), (r[a] = s.r || 0), (i[a] = s.g || 0), (o[a] = s.b || 0));
    return (
      (r = e(r)),
      (i = e(i)),
      (o = e(o)),
      (s.opacity = 1),
      function (l) {
        return ((s.r = r(l)), (s.g = i(l)), (s.b = o(l)), s + "");
      }
    );
  };
}
var g0 = El(Zb),
  b0 = El(Qb);
function Le(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (n) {
      return e * (1 - n) + t * n;
    }
  );
}
var ji = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
  Ji = new RegExp(ji.source, "g");
function ey(e) {
  return function () {
    return e;
  };
}
function ty(e) {
  return function (t) {
    return e(t) + "";
  };
}
function vl(e, t) {
  var n = (ji.lastIndex = Ji.lastIndex = 0),
    r,
    i,
    o,
    a = -1,
    s = [],
    l = [];
  ((e = e + ""), (t = t + ""));
  while ((r = ji.exec(e)) && (i = Ji.exec(t))) {
    if ((o = i.index) > n)
      if (((o = t.slice(n, o)), s[a])) s[a] += o;
      else s[++a] = o;
    if ((r = r[0]) === (i = i[0]))
      if (s[a]) s[a] += i;
      else s[++a] = i;
    else ((s[++a] = null), l.push({ i: a, x: Le(r, i) }));
    n = Ji.lastIndex;
  }
  if (n < t.length)
    if (((o = t.slice(n)), s[a])) s[a] += o;
    else s[++a] = o;
  return s.length < 2
    ? l[0]
      ? ty(l[0].x)
      : ey(t)
    : ((t = l.length),
      function (c) {
        for (var u = 0, d; u < t; ++u) s[(d = l[u]).i] = d.x(c);
        return s.join("");
      });
}
var gl = 180 / Math.PI,
  eo = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1,
  };
function xl(e, t, n, r, i, o) {
  var a, s, l;
  if ((a = Math.sqrt(e * e + t * t))) ((e /= a), (t /= a));
  if ((l = e * n + t * r)) ((n -= e * l), (r -= t * l));
  if ((s = Math.sqrt(n * n + r * r))) ((n /= s), (r /= s), (l /= s));
  if (e * r < t * n) ((e = -e), (t = -t), (l = -l), (a = -a));
  return {
    translateX: i,
    translateY: o,
    rotate: Math.atan2(t, e) * gl,
    skewX: Math.atan(l) * gl,
    scaleX: a,
    scaleY: s,
  };
}
var Vn;
function ny(e) {
  let t = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(
    e + "",
  );
  return t.isIdentity ? eo : xl(t.a, t.b, t.c, t.d, t.e, t.f);
}
function ry(e) {
  if (e == null) return eo;
  if (!Vn) Vn = document.createElementNS("http://www.w3.org/2000/svg", "g");
  if (
    (Vn.setAttribute("transform", e), !(e = Vn.transform.baseVal.consolidate()))
  )
    return eo;
  return ((e = e.matrix), xl(e.a, e.b, e.c, e.d, e.e, e.f));
}
function wl(e, t, n, r) {
  function i(c) {
    return c.length ? c.pop() + " " : "";
  }
  function o(c, u, d, f, p, h) {
    if (c !== d || u !== f) {
      var g = p.push("translate(", null, t, null, n);
      h.push({ i: g - 4, x: Le(c, d) }, { i: g - 2, x: Le(u, f) });
    } else if (d || f) p.push("translate(" + d + t + f + n);
  }
  function a(c, u, d, f) {
    if (c !== u) {
      if (c - u > 180) u += 360;
      else if (u - c > 180) c += 360;
      f.push({ i: d.push(i(d) + "rotate(", null, r) - 2, x: Le(c, u) });
    } else if (u) d.push(i(d) + "rotate(" + u + r);
  }
  function s(c, u, d, f) {
    if (c !== u)
      f.push({ i: d.push(i(d) + "skewX(", null, r) - 2, x: Le(c, u) });
    else if (u) d.push(i(d) + "skewX(" + u + r);
  }
  function l(c, u, d, f, p, h) {
    if (c !== d || u !== f) {
      var g = p.push(i(p) + "scale(", null, ",", null, ")");
      h.push({ i: g - 4, x: Le(c, d) }, { i: g - 2, x: Le(u, f) });
    } else if (d !== 1 || f !== 1) p.push(i(p) + "scale(" + d + "," + f + ")");
  }
  return function (c, u) {
    var d = [],
      f = [];
    return (
      (c = e(c)),
      (u = e(u)),
      o(c.translateX, c.translateY, u.translateX, u.translateY, d, f),
      a(c.rotate, u.rotate, d, f),
      s(c.skewX, u.skewX, d, f),
      l(c.scaleX, c.scaleY, u.scaleX, u.scaleY, d, f),
      (c = u = null),
      function (p) {
        var h = -1,
          g = f.length,
          b;
        while (++h < g) d[(b = f[h]).i] = b.x(p);
        return d.join("");
      }
    );
  };
}
var Nl = wl(ny, "px, ", "px)", "deg)"),
  kl = wl(ry, ", ", ")", ")"),
  iy = 0.000000000001;
function bl(e) {
  return ((e = Math.exp(e)) + 1 / e) / 2;
}
function oy(e) {
  return ((e = Math.exp(e)) - 1 / e) / 2;
}
function ay(e) {
  return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
var Sl = (function e(t, n, r) {
  function i(o, a) {
    var s = o[0],
      l = o[1],
      c = o[2],
      u = a[0],
      d = a[1],
      f = a[2],
      p = u - s,
      h = d - l,
      g = p * p + h * h,
      b,
      y;
    if (g < iy)
      ((y = Math.log(f / c) / t),
        (b = function (z) {
          return [s + z * p, l + z * h, c * Math.exp(t * z * y)];
        }));
    else {
      var w = Math.sqrt(g),
        N = (f * f - c * c + r * g) / (2 * c * n * w),
        S = (f * f - c * c - r * g) / (2 * f * n * w),
        O = Math.log(Math.sqrt(N * N + 1) - N),
        I = Math.log(Math.sqrt(S * S + 1) - S);
      ((y = (I - O) / t),
        (b = function (z) {
          var H = z * y,
            G = bl(O),
            D = (c / (n * w)) * (G * ay(t * H + O) - oy(O));
          return [s + D * p, l + D * h, (c * G) / bl(t * H + O)];
        }));
    }
    return ((b.duration = (Math.abs(y) * 1000 * t) / Math.SQRT2), b);
  }
  return (
    (i.rho = function (o) {
      var a = Math.max(0.001, +o),
        s = a * a,
        l = s * s;
      return e(a, s, l);
    }),
    i
  );
})(Math.SQRT2, 2, 4);
function Ml(e) {
  return function (t, n) {
    var r = e((t = Gn(t)).h, (n = Gn(n)).h),
      i = ge(t.s, n.s),
      o = ge(t.l, n.l),
      a = ge(t.opacity, n.opacity);
    return function (s) {
      return (
        (t.h = r(s)),
        (t.s = i(s)),
        (t.l = o(s)),
        (t.opacity = a(s)),
        t + ""
      );
    };
  };
}
var y0 = Ml(no),
  _0 = Ml(ge);
function Tl(e) {
  return function (t, n) {
    var r = e((t = Kn(t)).h, (n = Kn(n)).h),
      i = ge(t.c, n.c),
      o = ge(t.l, n.l),
      a = ge(t.opacity, n.opacity);
    return function (s) {
      return (
        (t.h = r(s)),
        (t.c = i(s)),
        (t.l = o(s)),
        (t.opacity = a(s)),
        t + ""
      );
    };
  };
}
var E0 = Tl(no),
  v0 = Tl(ge);
function Al(e) {
  return (function t(n) {
    n = +n;
    function r(i, o) {
      var a = e((i = Wn(i)).h, (o = Wn(o)).h),
        s = ge(i.s, o.s),
        l = ge(i.l, o.l),
        c = ge(i.opacity, o.opacity);
      return function (u) {
        return (
          (i.h = a(u)),
          (i.s = s(u)),
          (i.l = l(Math.pow(u, n))),
          (i.opacity = c(u)),
          i + ""
        );
      };
    }
    return ((r.gamma = t), r);
  })(1);
}
var x0 = Al(no),
  w0 = Al(ge);
var At = 0,
  nn = 0,
  tn = 0,
  Il = 1000,
  Yn,
  rn,
  Xn = 0,
  lt = 0,
  Qn = 0,
  on = typeof performance === "object" && performance.now ? performance : Date,
  Ol =
    typeof window === "object" && window.requestAnimationFrame
      ? window.requestAnimationFrame.bind(window)
      : function (e) {
          setTimeout(e, 17);
        };
function Jn() {
  return lt || (Ol(sy), (lt = on.now() + Qn));
}
function sy() {
  lt = 0;
}
function Zn() {
  this._call = this._time = this._next = null;
}
Zn.prototype = oo.prototype = {
  constructor: Zn,
  restart: function (e, t, n) {
    if (typeof e !== "function") throw TypeError("callback is not a function");
    if (
      ((n = (n == null ? Jn() : +n) + (t == null ? 0 : +t)),
      !this._next && rn !== this)
    ) {
      if (rn) rn._next = this;
      else Yn = this;
      rn = this;
    }
    ((this._call = e), (this._time = n), io());
  },
  stop: function () {
    if (this._call) ((this._call = null), (this._time = 1 / 0), io());
  },
};
function oo(e, t, n) {
  var r = new Zn();
  return (r.restart(e, t, n), r);
}
function ly() {
  (Jn(), ++At);
  var e = Yn,
    t;
  while (e) {
    if ((t = lt - e._time) >= 0) e._call.call(void 0, t);
    e = e._next;
  }
  --At;
}
function Cl() {
  ((lt = (Xn = on.now()) + Qn), (At = nn = 0));
  try {
    ly();
  } finally {
    ((At = 0), uy(), (lt = 0));
  }
}
function cy() {
  var e = on.now(),
    t = e - Xn;
  if (t > Il) ((Qn -= t), (Xn = e));
}
function uy() {
  var e,
    t = Yn,
    n,
    r = 1 / 0;
  while (t)
    if (t._call) {
      if (r > t._time) r = t._time;
      ((e = t), (t = t._next));
    } else
      ((n = t._next), (t._next = null), (t = e ? (e._next = n) : (Yn = n)));
  ((rn = e), io(r));
}
function io(e) {
  if (At) return;
  if (nn) nn = clearTimeout(nn);
  var t = e - lt;
  if (t > 24) {
    if (e < 1 / 0) nn = setTimeout(Cl, Math.ceil(e - on.now() - Qn) + 1);
    if (tn) tn = clearInterval(tn);
  } else {
    if (!tn) ((Xn = on.now()), (tn = setInterval(cy, Il)));
    ((At = 1), Ol(Cl));
  }
}
function ao(e, t, n) {
  var r = new Zn();
  return (
    (t = t == null ? 0 : +t),
    r.restart(
      (i) => {
        (r.stop(), e(i + t));
      },
      t,
      n,
    ),
    r
  );
}
function Dl(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
var so = 3,
  S0 = (function e(t) {
    t = +t;
    function n(r) {
      return Math.pow(r, t);
    }
    return ((n.exponent = e), n);
  })(so),
  M0 = (function e(t) {
    t = +t;
    function n(r) {
      return 1 - Math.pow(1 - r, t);
    }
    return ((n.exponent = e), n);
  })(so),
  T0 = (function e(t) {
    t = +t;
    function n(r) {
      return ((r *= 2) <= 1 ? Math.pow(r, t) : 2 - Math.pow(2 - r, t)) / 2;
    }
    return ((n.exponent = e), n);
  })(so),
  dy = Math.PI,
  A0 = dy / 2;
function jn(e) {
  return (Math.pow(2, -10 * e) - 0.0009765625) * 1.0009775171065494;
}
var Rl = 0.36363636363636365;
var C0 = 1 / Rl / Rl;
var lo = 1.70158,
  I0 = (function e(t) {
    t = +t;
    function n(r) {
      return (r = +r) * r * (t * (r - 1) + r);
    }
    return ((n.overshoot = e), n);
  })(lo),
  O0 = (function e(t) {
    t = +t;
    function n(r) {
      return --r * r * ((r + 1) * t + r) + 1;
    }
    return ((n.overshoot = e), n);
  })(lo),
  R0 = (function e(t) {
    t = +t;
    function n(r) {
      return (
        ((r *= 2) < 1
          ? r * r * ((t + 1) * r - t)
          : (r -= 2) * r * ((t + 1) * r + t) + 2) / 2
      );
    }
    return ((n.overshoot = e), n);
  })(lo),
  Ct = 2 * Math.PI,
  co = 1,
  uo = 0.3,
  D0 = (function e(t, n) {
    var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ct);
    function i(o) {
      return t * jn(-(--o)) * Math.sin((r - o) / n);
    }
    return (
      (i.amplitude = function (o) {
        return e(o, n * Ct);
      }),
      (i.period = function (o) {
        return e(t, o);
      }),
      i
    );
  })(co, uo),
  L0 = (function e(t, n) {
    var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ct);
    function i(o) {
      return 1 - t * jn((o = +o)) * Math.sin((o + r) / n);
    }
    return (
      (i.amplitude = function (o) {
        return e(o, n * Ct);
      }),
      (i.period = function (o) {
        return e(t, o);
      }),
      i
    );
  })(co, uo),
  P0 = (function e(t, n) {
    var r = Math.asin(1 / (t = Math.max(1, t))) * (n /= Ct);
    function i(o) {
      return (
        ((o = o * 2 - 1) < 0
          ? t * jn(-o) * Math.sin((r - o) / n)
          : 2 - t * jn(o) * Math.sin((r + o) / n)) / 2
      );
    }
    return (
      (i.amplitude = function (o) {
        return e(o, n * Ct);
      }),
      (i.period = function (o) {
        return e(t, o);
      }),
      i
    );
  })(co, uo);
var py = Zt("start", "end", "cancel", "interrupt"),
  fy = [],
  Bl = 0,
  Ll = 1,
  po = 2,
  er = 3,
  Pl = 4,
  fo = 5,
  tr = 6;
function nr(e, t, n, r, i, o) {
  var a = e.__transition;
  if (!a) e.__transition = {};
  else if (n in a) return;
  hy(e, n, {
    name: t,
    index: r,
    group: i,
    on: py,
    tween: fy,
    time: o.time,
    delay: o.delay,
    duration: o.duration,
    ease: o.ease,
    timer: null,
    state: Bl,
  });
}
function ho(e, t) {
  var n = ke(e, t);
  if (n.state > Bl) throw Error("too late; already scheduled");
  return n;
}
function Ae(e, t) {
  var n = ke(e, t);
  if (n.state > er) throw Error("too late; already running");
  return n;
}
function ke(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw Error("transition not found");
  return n;
}
function hy(e, t, n) {
  var r = e.__transition,
    i;
  ((r[t] = n), (n.timer = oo(o, 0, n.time)));
  function o(c) {
    if (((n.state = Ll), n.timer.restart(a, n.delay, n.time), n.delay <= c))
      a(c - n.delay);
  }
  function a(c) {
    var u, d, f, p;
    if (n.state !== Ll) return l();
    for (u in r) {
      if (((p = r[u]), p.name !== n.name)) continue;
      if (p.state === er) return ao(a);
      if (p.state === Pl)
        ((p.state = tr),
          p.timer.stop(),
          p.on.call("interrupt", e, e.__data__, p.index, p.group),
          delete r[u]);
      else if (+u < t)
        ((p.state = tr),
          p.timer.stop(),
          p.on.call("cancel", e, e.__data__, p.index, p.group),
          delete r[u]);
    }
    if (
      (ao(function () {
        if (n.state === er)
          ((n.state = Pl), n.timer.restart(s, n.delay, n.time), s(c));
      }),
      (n.state = po),
      n.on.call("start", e, e.__data__, n.index, n.group),
      n.state !== po)
    )
      return;
    ((n.state = er), (i = Array((f = n.tween.length))));
    for (u = 0, d = -1; u < f; ++u)
      if ((p = n.tween[u].value.call(e, e.__data__, n.index, n.group)))
        i[++d] = p;
    i.length = d + 1;
  }
  function s(c) {
    var u =
        c < n.duration
          ? n.ease.call(null, c / n.duration)
          : (n.timer.restart(l), (n.state = fo), 1),
      d = -1,
      f = i.length;
    while (++d < f) i[d].call(e, u);
    if (n.state === fo)
      (n.on.call("end", e, e.__data__, n.index, n.group), l());
  }
  function l() {
    ((n.state = tr), n.timer.stop(), delete r[t]);
    for (var c in r) return;
    delete e.__transition;
  }
}
function an(e, t) {
  var n = e.__transition,
    r,
    i,
    o = !0,
    a;
  if (!n) return;
  t = t == null ? null : t + "";
  for (a in n) {
    if ((r = n[a]).name !== t) {
      o = !1;
      continue;
    }
    ((i = r.state > po && r.state < fo),
      (r.state = tr),
      r.timer.stop(),
      r.on.call(i ? "interrupt" : "cancel", e, e.__data__, r.index, r.group),
      delete n[a]);
  }
  if (o) delete e.__transition;
}
function my(e) {
  return this.each(function () {
    an(this, e);
  });
}
function gy(e, t) {
  var n, r;
  return function () {
    var i = Ae(this, e),
      o = i.tween;
    if (o !== n) {
      r = n = o;
      for (var a = 0, s = r.length; a < s; ++a)
        if (r[a].name === t) {
          ((r = r.slice()), r.splice(a, 1));
          break;
        }
    }
    i.tween = r;
  };
}
function by(e, t, n) {
  var r, i;
  if (typeof n !== "function") throw Error();
  return function () {
    var o = Ae(this, e),
      a = o.tween;
    if (a !== r) {
      i = (r = a).slice();
      for (var s = { name: t, value: n }, l = 0, c = i.length; l < c; ++l)
        if (i[l].name === t) {
          i[l] = s;
          break;
        }
      if (l === c) i.push(s);
    }
    o.tween = i;
  };
}
function yy(e, t) {
  var n = this._id;
  if (((e += ""), arguments.length < 2)) {
    var r = ke(this.node(), n).tween;
    for (var i = 0, o = r.length, a; i < o; ++i)
      if ((a = r[i]).name === e) return a.value;
    return null;
  }
  return this.each((t == null ? gy : by)(n, e, t));
}
function mo(e, t, n) {
  var r = e._id;
  return (
    e.each(function () {
      var i = Ae(this, r);
      (i.value || (i.value = {}))[t] = n.apply(this, arguments);
    }),
    function (i) {
      return ke(i, r).value[t];
    }
  );
}
function Ul(e, t) {
  var n;
  return (
    typeof t === "number"
      ? Le
      : t instanceof st
        ? ro
        : (n = st(t))
          ? ((t = n), ro)
          : vl
  )(e, t);
}
function _y(e) {
  return function () {
    this.removeAttribute(e);
  };
}
function Ey(e) {
  return function () {
    this.removeAttributeNS(e.space, e.local);
  };
}
function vy(e, t, n) {
  var r,
    i = n + "",
    o;
  return function () {
    var a = this.getAttribute(e);
    return a === i ? null : a === r ? o : (o = t((r = a), n));
  };
}
function xy(e, t, n) {
  var r,
    i = n + "",
    o;
  return function () {
    var a = this.getAttributeNS(e.space, e.local);
    return a === i ? null : a === r ? o : (o = t((r = a), n));
  };
}
function wy(e, t, n) {
  var r, i, o;
  return function () {
    var a,
      s = n(this),
      l;
    if (s == null) return void this.removeAttribute(e);
    return (
      (a = this.getAttribute(e)),
      (l = s + ""),
      a === l ? null : a === r && l === i ? o : ((i = l), (o = t((r = a), s)))
    );
  };
}
function Ny(e, t, n) {
  var r, i, o;
  return function () {
    var a,
      s = n(this),
      l;
    if (s == null) return void this.removeAttributeNS(e.space, e.local);
    return (
      (a = this.getAttributeNS(e.space, e.local)),
      (l = s + ""),
      a === l ? null : a === r && l === i ? o : ((i = l), (o = t((r = a), s)))
    );
  };
}
function ky(e, t) {
  var n = Vt(e),
    r = n === "transform" ? kl : Ul;
  return this.attrTween(
    e,
    typeof t === "function"
      ? (n.local ? Ny : wy)(n, r, mo(this, "attr." + e, t))
      : t == null
        ? (n.local ? Ey : _y)(n)
        : (n.local ? xy : vy)(n, r, t),
  );
}
function Sy(e, t) {
  return function (n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function My(e, t) {
  return function (n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Ty(e, t) {
  var n, r;
  function i() {
    var o = t.apply(this, arguments);
    if (o !== r) n = (r = o) && My(e, o);
    return n;
  }
  return ((i._value = t), i);
}
function Ay(e, t) {
  var n, r;
  function i() {
    var o = t.apply(this, arguments);
    if (o !== r) n = (r = o) && Sy(e, o);
    return n;
  }
  return ((i._value = t), i);
}
function Cy(e, t) {
  var n = "attr." + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t !== "function") throw Error();
  var r = Vt(e);
  return this.tween(n, (r.local ? Ty : Ay)(r, t));
}
function Iy(e, t) {
  return function () {
    ho(this, e).delay = +t.apply(this, arguments);
  };
}
function Oy(e, t) {
  return (
    (t = +t),
    function () {
      ho(this, e).delay = t;
    }
  );
}
function Ry(e) {
  var t = this._id;
  return arguments.length
    ? this.each((typeof e === "function" ? Iy : Oy)(t, e))
    : ke(this.node(), t).delay;
}
function Dy(e, t) {
  return function () {
    Ae(this, e).duration = +t.apply(this, arguments);
  };
}
function Ly(e, t) {
  return (
    (t = +t),
    function () {
      Ae(this, e).duration = t;
    }
  );
}
function Py(e) {
  var t = this._id;
  return arguments.length
    ? this.each((typeof e === "function" ? Dy : Ly)(t, e))
    : ke(this.node(), t).duration;
}
function By(e, t) {
  if (typeof t !== "function") throw Error();
  return function () {
    Ae(this, e).ease = t;
  };
}
function Uy(e) {
  var t = this._id;
  return arguments.length ? this.each(By(t, e)) : ke(this.node(), t).ease;
}
function Fy(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    if (typeof n !== "function") throw Error();
    Ae(this, e).ease = n;
  };
}
function zy(e) {
  if (typeof e !== "function") throw Error();
  return this.each(Fy(this._id, e));
}
function $y(e) {
  if (typeof e !== "function") e = Ui(e);
  for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
    for (var o = t[i], a = o.length, s = (r[i] = []), l, c = 0; c < a; ++c)
      if ((l = o[c]) && e.call(l, l.__data__, c, o)) s.push(l);
  return new Be(r, this._parents, this._name, this._id);
}
function Hy(e) {
  if (e._id !== this._id) throw Error();
  for (
    var t = this._groups,
      n = e._groups,
      r = t.length,
      i = n.length,
      o = Math.min(r, i),
      a = Array(r),
      s = 0;
    s < o;
    ++s
  )
    for (
      var l = t[s], c = n[s], u = l.length, d = (a[s] = Array(u)), f, p = 0;
      p < u;
      ++p
    )
      if ((f = l[p] || c[p])) d[p] = f;
  for (; s < r; ++s) a[s] = t[s];
  return new Be(a, this._parents, this._name, this._id);
}
function Gy(e) {
  return (e + "")
    .trim()
    .split(/^|\s+/)
    .every(function (t) {
      var n = t.indexOf(".");
      if (n >= 0) t = t.slice(0, n);
      return !t || t === "start";
    });
}
function Ky(e, t, n) {
  var r,
    i,
    o = Gy(t) ? ho : Ae;
  return function () {
    var a = o(this, e),
      s = a.on;
    if (s !== r) (i = (r = s).copy()).on(t, n);
    a.on = i;
  };
}
function qy(e, t) {
  var n = this._id;
  return arguments.length < 2
    ? ke(this.node(), n).on.on(e)
    : this.each(Ky(n, e, t));
}
function Wy(e) {
  return function () {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    if (t) t.removeChild(this);
  };
}
function Vy() {
  return this.on("end.remove", Wy(this._id));
}
function Yy(e) {
  var t = this._name,
    n = this._id;
  if (typeof e !== "function") e = Pn(e);
  for (var r = this._groups, i = r.length, o = Array(i), a = 0; a < i; ++a)
    for (
      var s = r[a], l = s.length, c = (o[a] = Array(l)), u, d, f = 0;
      f < l;
      ++f
    )
      if ((u = s[f]) && (d = e.call(u, u.__data__, f, s))) {
        if ("__data__" in u) d.__data__ = u.__data__;
        ((c[f] = d), nr(c[f], t, n, f, c, ke(u, n)));
      }
  return new Be(o, this._parents, t, n);
}
function Xy(e) {
  var t = this._name,
    n = this._id;
  if (typeof e !== "function") e = Bi(e);
  for (var r = this._groups, i = r.length, o = [], a = [], s = 0; s < i; ++s)
    for (var l = r[s], c = l.length, u, d = 0; d < c; ++d)
      if ((u = l[d])) {
        for (
          var f = e.call(u, u.__data__, d, l),
            p,
            h = ke(u, n),
            g = 0,
            b = f.length;
          g < b;
          ++g
        )
          if ((p = f[g])) nr(p, t, n, g, f, h);
        (o.push(f), a.push(u));
      }
  return new Be(o, a, t, n);
}
var Zy = nt.prototype.constructor;
function Qy() {
  return new Zy(this._groups, this._parents);
}
function Jy(e, t) {
  var n, r, i;
  return function () {
    var o = tt(this, e),
      a = (this.style.removeProperty(e), tt(this, e));
    return o === a ? null : o === n && a === r ? i : (i = t((n = o), (r = a)));
  };
}
function Fl(e) {
  return function () {
    this.style.removeProperty(e);
  };
}
function jy(e, t, n) {
  var r,
    i = n + "",
    o;
  return function () {
    var a = tt(this, e);
    return a === i ? null : a === r ? o : (o = t((r = a), n));
  };
}
function e_(e, t, n) {
  var r, i, o;
  return function () {
    var a = tt(this, e),
      s = n(this),
      l = s + "";
    if (s == null) l = s = (this.style.removeProperty(e), tt(this, e));
    return a === l
      ? null
      : a === r && l === i
        ? o
        : ((i = l), (o = t((r = a), s)));
  };
}
function t_(e, t) {
  var n,
    r,
    i,
    o = "style." + t,
    a = "end." + o,
    s;
  return function () {
    var l = Ae(this, e),
      c = l.on,
      u = l.value[o] == null ? s || (s = Fl(t)) : void 0;
    if (c !== n || i !== u) (r = (n = c).copy()).on(a, (i = u));
    l.on = r;
  };
}
function n_(e, t, n) {
  var r = (e += "") === "transform" ? Nl : Ul;
  return t == null
    ? this.styleTween(e, Jy(e, r)).on("end.style." + e, Fl(e))
    : typeof t === "function"
      ? this.styleTween(e, e_(e, r, mo(this, "style." + e, t))).each(
          t_(this._id, e),
        )
      : this.styleTween(e, jy(e, r, t), n).on("end.style." + e, null);
}
function r_(e, t, n) {
  return function (r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function i_(e, t, n) {
  var r, i;
  function o() {
    var a = t.apply(this, arguments);
    if (a !== i) r = (i = a) && r_(e, a, n);
    return r;
  }
  return ((o._value = t), o);
}
function o_(e, t, n) {
  var r = "style." + (e += "");
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t !== "function") throw Error();
  return this.tween(r, i_(e, t, n == null ? "" : n));
}
function a_(e) {
  return function () {
    this.textContent = e;
  };
}
function s_(e) {
  return function () {
    var t = e(this);
    this.textContent = t == null ? "" : t;
  };
}
function l_(e) {
  return this.tween(
    "text",
    typeof e === "function"
      ? s_(mo(this, "text", e))
      : a_(e == null ? "" : e + ""),
  );
}
function c_(e) {
  return function (t) {
    this.textContent = e.call(this, t);
  };
}
function u_(e) {
  var t, n;
  function r() {
    var i = e.apply(this, arguments);
    if (i !== n) t = (n = i) && c_(i);
    return t;
  }
  return ((r._value = e), r);
}
function d_(e) {
  var t = "text";
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e !== "function") throw Error();
  return this.tween(t, u_(e));
}
function p_() {
  var e = this._name,
    t = this._id,
    n = zl();
  for (var r = this._groups, i = r.length, o = 0; o < i; ++o)
    for (var a = r[o], s = a.length, l, c = 0; c < s; ++c)
      if ((l = a[c])) {
        var u = ke(l, t);
        nr(l, e, n, c, a, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease,
        });
      }
  return new Be(r, this._parents, e, n);
}
function f_() {
  var e,
    t,
    n = this,
    r = n._id,
    i = n.size();
  return new Promise(function (o, a) {
    var s = { value: a },
      l = {
        value: function () {
          if (--i === 0) o();
        },
      };
    if (
      (n.each(function () {
        var c = Ae(this, r),
          u = c.on;
        if (u !== e)
          ((t = (e = u).copy()),
            t._.cancel.push(s),
            t._.interrupt.push(s),
            t._.end.push(l));
        c.on = t;
      }),
      i === 0)
    )
      o();
  });
}
var h_ = 0;
function Be(e, t, n, r) {
  ((this._groups = e), (this._parents = t), (this._name = n), (this._id = r));
}
function m_(e) {
  return nt().transition(e);
}
function zl() {
  return ++h_;
}
var Pe = nt.prototype;
Be.prototype = m_.prototype = {
  constructor: Be,
  select: Yy,
  selectAll: Xy,
  selectChild: Pe.selectChild,
  selectChildren: Pe.selectChildren,
  filter: $y,
  merge: Hy,
  selection: Qy,
  transition: p_,
  call: Pe.call,
  nodes: Pe.nodes,
  node: Pe.node,
  size: Pe.size,
  empty: Pe.empty,
  each: Pe.each,
  on: qy,
  attr: ky,
  attrTween: Cy,
  style: n_,
  styleTween: o_,
  text: l_,
  textTween: d_,
  remove: Vy,
  tween: yy,
  delay: Ry,
  duration: Py,
  ease: Uy,
  easeVarying: zy,
  end: f_,
  [Symbol.iterator]: Pe[Symbol.iterator],
};
var g_ = { time: null, delay: 0, duration: 250, ease: Dl };
function b_(e, t) {
  var n;
  while (!(n = e.__transition) || !(n = n[t]))
    if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
  return n;
}
function y_(e) {
  var t, n;
  if (e instanceof Be) ((t = e._id), (e = e._name));
  else ((t = zl()), ((n = g_).time = Jn()), (e = e == null ? null : e + ""));
  for (var r = this._groups, i = r.length, o = 0; o < i; ++o)
    for (var a = r[o], s = a.length, l, c = 0; c < s; ++c)
      if ((l = a[c])) nr(l, e, t, c, a, n || b_(l, t));
  return new Be(r, this._parents, e, t);
}
nt.prototype.interrupt = my;
nt.prototype.transition = y_;
var rr = (e) => () => e;
function __(e, { sourceEvent: t, target: n, transform: r, dispatch: i }) {
  Object.defineProperties(this, {
    type: { value: e, enumerable: !0, configurable: !0 },
    sourceEvent: { value: t, enumerable: !0, configurable: !0 },
    target: { value: n, enumerable: !0, configurable: !0 },
    transform: { value: r, enumerable: !0, configurable: !0 },
    _: { value: i },
  });
}
function Ue(e, t, n) {
  ((this.k = e), (this.x = t), (this.y = n));
}
Ue.prototype = {
  constructor: Ue,
  scale: function (e) {
    return e === 1 ? this : new Ue(this.k * e, this.x, this.y);
  },
  translate: function (e, t) {
    return (e === 0) & (t === 0)
      ? this
      : new Ue(this.k, this.x + this.k * e, this.y + this.k * t);
  },
  apply: function (e) {
    return [e[0] * this.k + this.x, e[1] * this.k + this.y];
  },
  applyX: function (e) {
    return e * this.k + this.x;
  },
  applyY: function (e) {
    return e * this.k + this.y;
  },
  invert: function (e) {
    return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
  },
  invertX: function (e) {
    return (e - this.x) / this.k;
  },
  invertY: function (e) {
    return (e - this.y) / this.k;
  },
  rescaleX: function (e) {
    return e.copy().domain(e.range().map(this.invertX, this).map(e.invert, e));
  },
  rescaleY: function (e) {
    return e.copy().domain(e.range().map(this.invertY, this).map(e.invert, e));
  },
  toString: function () {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  },
};
var Fe = new Ue(1, 0, 0);
bo.prototype = Ue.prototype;
function bo(e) {
  while (!e.__zoom) if (!(e = e.parentNode)) return Fe;
  return e.__zoom;
}
function go(e) {
  e.stopImmediatePropagation();
}
function sn(e) {
  (e.preventDefault(), e.stopImmediatePropagation());
}
function E_(e) {
  return (!e.ctrlKey || e.type === "wheel") && !e.button;
}
function v_() {
  var e = this;
  if (e instanceof SVGElement) {
    if (((e = e.ownerSVGElement || e), e.hasAttribute("viewBox")))
      return (
        (e = e.viewBox.baseVal),
        [
          [e.x, e.y],
          [e.x + e.width, e.y + e.height],
        ]
      );
    return [
      [0, 0],
      [e.width.baseVal.value, e.height.baseVal.value],
    ];
  }
  return [
    [0, 0],
    [e.clientWidth, e.clientHeight],
  ];
}
function $l() {
  return this.__zoom || Fe;
}
function x_(e) {
  return (
    -e.deltaY *
    (e.deltaMode === 1 ? 0.05 : e.deltaMode ? 1 : 0.002) *
    (e.ctrlKey ? 10 : 1)
  );
}
function w_() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function N_(e, t, n) {
  var r = e.invertX(t[0][0]) - n[0][0],
    i = e.invertX(t[1][0]) - n[1][0],
    o = e.invertY(t[0][1]) - n[0][1],
    a = e.invertY(t[1][1]) - n[1][1];
  return e.translate(
    i > r ? (r + i) / 2 : Math.min(0, r) || Math.max(0, i),
    a > o ? (o + a) / 2 : Math.min(0, o) || Math.max(0, a),
  );
}
function Hl() {
  var e = E_,
    t = v_,
    n = N_,
    r = x_,
    i = w_,
    o = [0, 1 / 0],
    a = [
      [-1 / 0, -1 / 0],
      [1 / 0, 1 / 0],
    ],
    s = 250,
    l = Sl,
    c = Zt("start", "zoom", "end"),
    u,
    d,
    f,
    p = 500,
    h = 150,
    g = 0,
    b = 10;
  function y(_) {
    _.property("__zoom", $l)
      .on("wheel.zoom", H, { passive: !1 })
      .on("mousedown.zoom", G)
      .on("dblclick.zoom", D)
      .filter(i)
      .on("touchstart.zoom", X)
      .on("touchmove.zoom", q)
      .on("touchend.zoom touchcancel.zoom", J)
      .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  ((y.transform = function (_, T, m, E) {
    var x = _.selection ? _.selection() : _;
    if ((x.property("__zoom", $l), _ !== x)) O(_, T, m, E);
    else
      x.interrupt().each(function () {
        I(this, arguments)
          .event(E)
          .start()
          .zoom(null, typeof T === "function" ? T.apply(this, arguments) : T)
          .end();
      });
  }),
    (y.scaleBy = function (_, T, m, E) {
      y.scaleTo(
        _,
        function () {
          var x = this.__zoom.k,
            M = typeof T === "function" ? T.apply(this, arguments) : T;
          return x * M;
        },
        m,
        E,
      );
    }),
    (y.scaleTo = function (_, T, m, E) {
      y.transform(
        _,
        function () {
          var x = t.apply(this, arguments),
            M = this.__zoom,
            C =
              m == null
                ? S(x)
                : typeof m === "function"
                  ? m.apply(this, arguments)
                  : m,
            P = M.invert(C),
            F = typeof T === "function" ? T.apply(this, arguments) : T;
          return n(N(w(M, F), C, P), x, a);
        },
        m,
        E,
      );
    }),
    (y.translateBy = function (_, T, m, E) {
      y.transform(
        _,
        function () {
          return n(
            this.__zoom.translate(
              typeof T === "function" ? T.apply(this, arguments) : T,
              typeof m === "function" ? m.apply(this, arguments) : m,
            ),
            t.apply(this, arguments),
            a,
          );
        },
        null,
        E,
      );
    }),
    (y.translateTo = function (_, T, m, E, x) {
      y.transform(
        _,
        function () {
          var M = t.apply(this, arguments),
            C = this.__zoom,
            P =
              E == null
                ? S(M)
                : typeof E === "function"
                  ? E.apply(this, arguments)
                  : E;
          return n(
            Fe.translate(P[0], P[1])
              .scale(C.k)
              .translate(
                typeof T === "function" ? -T.apply(this, arguments) : -T,
                typeof m === "function" ? -m.apply(this, arguments) : -m,
              ),
            M,
            a,
          );
        },
        E,
        x,
      );
    }));
  function w(_, T) {
    return (
      (T = Math.max(o[0], Math.min(o[1], T))),
      T === _.k ? _ : new Ue(T, _.x, _.y)
    );
  }
  function N(_, T, m) {
    var E = T[0] - m[0] * _.k,
      x = T[1] - m[1] * _.k;
    return E === _.x && x === _.y ? _ : new Ue(_.k, E, x);
  }
  function S(_) {
    return [(+_[0][0] + +_[1][0]) / 2, (+_[0][1] + +_[1][1]) / 2];
  }
  function O(_, T, m, E) {
    _.on("start.zoom", function () {
      I(this, arguments).event(E).start();
    })
      .on("interrupt.zoom end.zoom", function () {
        I(this, arguments).event(E).end();
      })
      .tween("zoom", function () {
        var x = this,
          M = arguments,
          C = I(x, M).event(E),
          P = t.apply(x, M),
          F = m == null ? S(P) : typeof m === "function" ? m.apply(x, M) : m,
          te = Math.max(P[1][0] - P[0][0], P[1][1] - P[0][1]),
          W = x.__zoom,
          ee = typeof T === "function" ? T.apply(x, M) : T,
          ce = l(W.invert(F).concat(te / W.k), ee.invert(F).concat(te / ee.k));
        return function (ue) {
          if (ue === 1) ue = ee;
          else {
            var pe = ce(ue),
              Qe = te / pe[2];
            ue = new Ue(Qe, F[0] - pe[0] * Qe, F[1] - pe[1] * Qe);
          }
          C.zoom(null, ue);
        };
      });
  }
  function I(_, T, m) {
    return (!m && _.__zooming) || new z(_, T);
  }
  function z(_, T) {
    ((this.that = _),
      (this.args = T),
      (this.active = 0),
      (this.sourceEvent = null),
      (this.extent = t.apply(_, T)),
      (this.taps = 0));
  }
  z.prototype = {
    event: function (_) {
      if (_) this.sourceEvent = _;
      return this;
    },
    start: function () {
      if (++this.active === 1)
        ((this.that.__zooming = this), this.emit("start"));
      return this;
    },
    zoom: function (_, T) {
      if (this.mouse && _ !== "mouse") this.mouse[1] = T.invert(this.mouse[0]);
      if (this.touch0 && _ !== "touch")
        this.touch0[1] = T.invert(this.touch0[0]);
      if (this.touch1 && _ !== "touch")
        this.touch1[1] = T.invert(this.touch1[0]);
      return ((this.that.__zoom = T), this.emit("zoom"), this);
    },
    end: function () {
      if (--this.active === 0) (delete this.that.__zooming, this.emit("end"));
      return this;
    },
    emit: function (_) {
      var T = ve(this.that).datum();
      c.call(
        _,
        this.that,
        new __(_, {
          sourceEvent: this.sourceEvent,
          target: y,
          transform: this.that.__zoom,
          dispatch: c,
        }),
        T,
      );
    },
  };
  function H(_, ...T) {
    if (!e.apply(this, arguments)) return;
    var m = I(this, T).event(_),
      E = this.__zoom,
      x = Math.max(
        o[0],
        Math.min(o[1], E.k * Math.pow(2, r.apply(this, arguments))),
      ),
      M = Re(_);
    if (m.wheel) {
      if (m.mouse[0][0] !== M[0] || m.mouse[0][1] !== M[1])
        m.mouse[1] = E.invert((m.mouse[0] = M));
      clearTimeout(m.wheel);
    } else if (E.k === x) return;
    else ((m.mouse = [M, E.invert(M)]), an(this), m.start());
    (sn(_),
      (m.wheel = setTimeout(C, h)),
      m.zoom("mouse", n(N(w(E, x), m.mouse[0], m.mouse[1]), m.extent, a)));
    function C() {
      ((m.wheel = null), m.end());
    }
  }
  function G(_, ...T) {
    if (f || !e.apply(this, arguments)) return;
    var m = _.currentTarget,
      E = I(this, T, !0).event(_),
      x = ve(_.view).on("mousemove.zoom", F, !0).on("mouseup.zoom", te, !0),
      M = Re(_, m),
      { clientX: C, clientY: P } = _;
    (qs(_.view),
      go(_),
      (E.mouse = [M, this.__zoom.invert(M)]),
      an(this),
      E.start());
    function F(W) {
      if ((sn(W), !E.moved)) {
        var ee = W.clientX - C,
          ce = W.clientY - P;
        E.moved = ee * ee + ce * ce > g;
      }
      E.event(W).zoom(
        "mouse",
        n(N(E.that.__zoom, (E.mouse[0] = Re(W, m)), E.mouse[1]), E.extent, a),
      );
    }
    function te(W) {
      (x.on("mousemove.zoom mouseup.zoom", null),
        Ws(W.view, E.moved),
        sn(W),
        E.event(W).end());
    }
  }
  function D(_, ...T) {
    if (!e.apply(this, arguments)) return;
    var m = this.__zoom,
      E = Re(_.changedTouches ? _.changedTouches[0] : _, this),
      x = m.invert(E),
      M = m.k * (_.shiftKey ? 0.5 : 2),
      C = n(N(w(m, M), E, x), t.apply(this, T), a);
    if ((sn(_), s > 0)) ve(this).transition().duration(s).call(O, C, E, _);
    else ve(this).call(y.transform, C, E, _);
  }
  function X(_, ...T) {
    if (!e.apply(this, arguments)) return;
    var m = _.touches,
      E = m.length,
      x = I(this, T, _.changedTouches.length === E).event(_),
      M,
      C,
      P,
      F;
    go(_);
    for (C = 0; C < E; ++C)
      if (
        ((P = m[C]),
        (F = Re(P, this)),
        (F = [F, this.__zoom.invert(F), P.identifier]),
        !x.touch0)
      )
        ((x.touch0 = F), (M = !0), (x.taps = 1 + !!u));
      else if (!x.touch1 && x.touch0[2] !== F[2])
        ((x.touch1 = F), (x.taps = 0));
    if (u) u = clearTimeout(u);
    if (M) {
      if (x.taps < 2)
        ((d = F[0]),
          (u = setTimeout(function () {
            u = null;
          }, p)));
      (an(this), x.start());
    }
  }
  function q(_, ...T) {
    if (!this.__zooming) return;
    var m = I(this, T).event(_),
      E = _.changedTouches,
      x = E.length,
      M,
      C,
      P,
      F;
    sn(_);
    for (M = 0; M < x; ++M)
      if (
        ((C = E[M]),
        (P = Re(C, this)),
        m.touch0 && m.touch0[2] === C.identifier)
      )
        m.touch0[0] = P;
      else if (m.touch1 && m.touch1[2] === C.identifier) m.touch1[0] = P;
    if (((C = m.that.__zoom), m.touch1)) {
      var te = m.touch0[0],
        W = m.touch0[1],
        ee = m.touch1[0],
        ce = m.touch1[1],
        ue = (ue = ee[0] - te[0]) * ue + (ue = ee[1] - te[1]) * ue,
        pe = (pe = ce[0] - W[0]) * pe + (pe = ce[1] - W[1]) * pe;
      ((C = w(C, Math.sqrt(ue / pe))),
        (P = [(te[0] + ee[0]) / 2, (te[1] + ee[1]) / 2]),
        (F = [(W[0] + ce[0]) / 2, (W[1] + ce[1]) / 2]));
    } else if (m.touch0) ((P = m.touch0[0]), (F = m.touch0[1]));
    else return;
    m.zoom("touch", n(N(C, P, F), m.extent, a));
  }
  function J(_, ...T) {
    if (!this.__zooming) return;
    var m = I(this, T).event(_),
      E = _.changedTouches,
      x = E.length,
      M,
      C;
    if ((go(_), f)) clearTimeout(f);
    f = setTimeout(function () {
      f = null;
    }, p);
    for (M = 0; M < x; ++M)
      if (((C = E[M]), m.touch0 && m.touch0[2] === C.identifier))
        delete m.touch0;
      else if (m.touch1 && m.touch1[2] === C.identifier) delete m.touch1;
    if (m.touch1 && !m.touch0) ((m.touch0 = m.touch1), delete m.touch1);
    if (m.touch0) m.touch0[1] = this.__zoom.invert(m.touch0[0]);
    else if ((m.end(), m.taps === 2)) {
      if (((C = Re(C, this)), Math.hypot(d[0] - C[0], d[1] - C[1]) < b)) {
        var P = ve(this).on("dblclick.zoom");
        if (P) P.apply(this, arguments);
      }
    }
  }
  return (
    (y.wheelDelta = function (_) {
      return arguments.length
        ? ((r = typeof _ === "function" ? _ : rr(+_)), y)
        : r;
    }),
    (y.filter = function (_) {
      return arguments.length
        ? ((e = typeof _ === "function" ? _ : rr(!!_)), y)
        : e;
    }),
    (y.touchable = function (_) {
      return arguments.length
        ? ((i = typeof _ === "function" ? _ : rr(!!_)), y)
        : i;
    }),
    (y.extent = function (_) {
      return arguments.length
        ? ((t =
            typeof _ === "function"
              ? _
              : rr([
                  [+_[0][0], +_[0][1]],
                  [+_[1][0], +_[1][1]],
                ])),
          y)
        : t;
    }),
    (y.scaleExtent = function (_) {
      return arguments.length
        ? ((o[0] = +_[0]), (o[1] = +_[1]), y)
        : [o[0], o[1]];
    }),
    (y.translateExtent = function (_) {
      return arguments.length
        ? ((a[0][0] = +_[0][0]),
          (a[1][0] = +_[1][0]),
          (a[0][1] = +_[0][1]),
          (a[1][1] = +_[1][1]),
          y)
        : [
            [a[0][0], a[0][1]],
            [a[1][0], a[1][1]],
          ];
    }),
    (y.constrain = function (_) {
      return arguments.length ? ((n = _), y) : n;
    }),
    (y.duration = function (_) {
      return arguments.length ? ((s = +_), y) : s;
    }),
    (y.interpolate = function (_) {
      return arguments.length ? ((l = _), y) : l;
    }),
    (y.on = function () {
      var _ = c.on.apply(c, arguments);
      return _ === c ? y : _;
    }),
    (y.clickDistance = function (_) {
      return arguments.length ? ((g = (_ = +_) * _), y) : Math.sqrt(g);
    }),
    (y.tapDistance = function (_) {
      return arguments.length ? ((b = +_), y) : b;
    }),
    y
  );
}
function zx(...e) {
  return (t) => {
    let n = e.map((r) => r(t));
    return () => {
      for (let r of n) r();
    };
  };
}
var $x = (e) => {
    let t = ve(e.element);
    return (
      e.zoomBehavior.filter((n) => {
        if (n.type === "wheel") return !!e.options.zoom;
        if (n.type === "dblclick") return !1;
        let { button: r = 0, ctrlKey: i = !1 } = n;
        return !!e.options.pan && !i && !r;
      }),
      t.call(e.zoomBehavior),
      () => {
        t.on(".zoom", null);
      }
    );
  },
  Hx = (e) => {
    let t = e.element,
      n = ({ clientX: o, clientY: a }) => e.hitAt(...e.layoutPoint(o, a)),
      r = (o) => {
        if (o.defaultPrevented) return;
        let a = o,
          s = n(a);
        if (s?.kind === "action" && s.action === "notes")
          if (s.nodeId === e.openNoteId) e.closeNotes();
          else e.openNotes(s.nodeId);
        else if (s?.kind === "link") {
          if (!e.backend.nativeLinks)
            t.ownerDocument.defaultView?.open(
              s.href,
              "_blank",
              "noopener,noreferrer",
            );
        } else if (s?.kind === "toggle")
          if (!a.ctrlKey && !a.metaKey) e.toggle(s.nodeId);
          else if (e.foldedIds.has(s.nodeId)) e.expandAll(s.nodeId);
          else e.foldAll(s.nodeId);
      },
      i = (o) => {
        let a = o;
        if (a.buttons) return;
        let s = n(a);
        t.style.cursor = s && s.kind !== "node" ? "pointer" : "";
      };
    return (
      t.addEventListener("click", r),
      t.addEventListener("pointermove", i),
      () => {
        (t.removeEventListener("click", r),
          t.removeEventListener("pointermove", i),
          (t.style.cursor = ""));
      }
    );
  },
  Gx = zx($x, Hx),
  Kx = [1, 0, 0, 1, 0, 0],
  qx = class {
    entries = [];
    index;
    radius;
    constructor(e, t = {}) {
      let n = t.include ?? (() => !0),
        r = (this.radius = t.toggleRadius ?? 10),
        i = [],
        o = (s, l, c) => {
          (this.entries.push({ target: s, center: c }), i.push(l));
        },
        a = (s, l, c) => {
          for (let u of s)
            if (u.kind === "group") {
              let d = u.nodeId ?? c;
              if (d && !n(d)) continue;
              a(u.children, u.transform ? Gt(l, u.transform) : l, d);
            } else if (u.kind === "hit" && c)
              o({ kind: "action", nodeId: c, action: u.action }, zf(l, u.rect));
            else if (u.kind === "link")
              o({ kind: "link", nodeId: c, href: u.href }, zf(l, u.rect));
        };
      a(e, Kx);
      for (let { x: s, y: l, nodeId: c } of t.toggles ?? []) {
        if (!n(c)) continue;
        o(
          { kind: "toggle", nodeId: c },
          { x: s - r, y: l - r, width: r * 2, height: r * 2 },
          { x: s, y: l },
        );
      }
      for (let { nodeId: s, rect: l } of t.nodes ?? [])
        if (n(s)) o({ kind: "node", nodeId: s }, l);
      if (!i.length) return;
      this.index = new Nt(i.length);
      for (let s of i) this.index.add(s.x, s.y, s.x + s.width, s.y + s.height);
      this.index.finish();
    }
    hit(e, t) {
      if (!this.index) return;
      let n = -1,
        r = -1,
        i;
      for (let a of this.index.search(e, t, e, t)) {
        let { center: s, target: l } = this.entries[a];
        if (l.kind === "node") {
          r = Math.max(r, a);
          continue;
        }
        if (!s) {
          n = Math.max(n, a);
          continue;
        }
        let c = Math.hypot(s.x - e, s.y - t);
        if (c <= this.radius && (!i || c < i.distance))
          i = { index: a, distance: c };
      }
      let o = n >= 0 ? n : (i?.index ?? r);
      return o < 0 ? void 0 : this.entries[o].target;
    }
  };
function zf([e, t, n, r, i, o], a) {
  let s = [],
    l = [];
  for (let [d, f] of [
    [a.x, a.y],
    [a.x + a.width, a.y],
    [a.x, a.y + a.height],
    [a.x + a.width, a.y + a.height],
  ])
    (s.push(e * d + n * f + i), l.push(t * d + r * f + o));
  let c = Math.min(...s),
    u = Math.min(...l);
  return { x: c, y: u, width: Math.max(...s) - c, height: Math.max(...l) - u };
}
var $f = "markmap-popover-style",
  Wx = `
.markmap-popover {
  position: fixed;
  z-index: 1000;
  box-sizing: border-box;
  max-width: min(420px, calc(100vw - 16px));
  max-height: min(50vh, 480px);
  overflow: auto;
  padding: 8px 12px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  border-radius: 6px;
  background: var(--mm-bg, #fff);
  color: var(--mm-text, #333);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  font: 14px/1.5 system-ui, -apple-system, 'Segoe UI', sans-serif;
}
/* Focused programmatically so Escape and screen readers land here; no ring needed. */
.markmap-popover:focus { outline: none; }
.markmap-popover > :first-child { margin-top: 0; }
.markmap-popover > :last-child { margin-bottom: 0; }
.markmap-popover p, .markmap-popover pre, .markmap-popover blockquote,
.markmap-popover table, .markmap-popover ul, .markmap-popover ol { margin: 0.5em 0; }
.markmap-popover a { color: var(--mm-link, #0097e6); }
.markmap-popover code {
  padding: 0.1em 0.3em;
  border-radius: 3px;
  background: var(--mm-code-bg, #f0f0f0);
  color: var(--mm-code-text, #555);
  font: 0.9em ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
.markmap-popover pre { padding: 8px; overflow: auto; border-radius: 4px; background: var(--mm-code-bg, #f0f0f0); }
.markmap-popover pre code { padding: 0; background: none; }
.markmap-popover blockquote { padding-left: 0.8em; border-left: 3px solid rgba(0, 0, 0, 0.15); color: inherit; opacity: 0.85; }
.markmap-popover table { border-collapse: collapse; }
.markmap-popover th, .markmap-popover td { padding: 2px 8px; border: 1px solid rgba(0, 0, 0, 0.15); }
.markmap-popover mark { background: var(--mm-mark-bg, #ffeaa7); color: inherit; }
.markmap-popover img { max-width: 100%; }
.markmap-popover .hljs-keyword, .markmap-popover .hljs-type, .markmap-popover .hljs-meta .hljs-keyword,
.markmap-popover .hljs-selector-tag, .markmap-popover .hljs-doctag { color: var(--mm-syntax-keyword, #cf222e); }
.markmap-popover .hljs-string, .markmap-popover .hljs-regexp, .markmap-popover .hljs-char,
.markmap-popover .hljs-meta .hljs-string { color: var(--mm-syntax-string, #0a3069); }
.markmap-popover .hljs-comment, .markmap-popover .hljs-quote { color: var(--mm-syntax-comment, #6e7781); font-style: italic; }
.markmap-popover .hljs-number, .markmap-popover .hljs-literal, .markmap-popover .hljs-symbol,
.markmap-popover .hljs-variable.constant_, .markmap-popover .hljs-built_in { color: var(--mm-syntax-number, #0550ae); }
.markmap-popover .hljs-title, .markmap-popover .hljs-section { color: var(--mm-syntax-title, #8250df); }
.markmap-popover .hljs-attr, .markmap-popover .hljs-attribute, .markmap-popover .hljs-property,
.markmap-popover .hljs-name, .markmap-popover .hljs-selector-class { color: var(--mm-syntax-attr, #116329); }
`;
function Vx(e) {
  if (e.getElementById($f)) return;
  let t = e.createElement("style");
  ((t.id = $f), (t.textContent = Wx), e.head.append(t));
}
var Hf = 6,
  Nn = 8,
  Yx = class {
    el;
    constructor(e, t, n) {
      (Vx(e),
        (this.el = e.createElement("div")),
        (this.el.className = "markmap-popover"),
        this.el.setAttribute("role", "dialog"),
        (this.el.tabIndex = -1));
      for (let [r, i] of Object.entries(n))
        this.el.style.setProperty(`--${r}`, i);
      ((this.el.innerHTML = t), e.body.append(this.el));
    }
    position(e) {
      let t = this.el.ownerDocument.defaultView,
        n = t?.innerWidth ?? 0,
        r = t?.innerHeight ?? 0,
        { width: i, height: o } = this.el.getBoundingClientRect(),
        a = e.y + e.height + Hf,
        s = e.y - Hf - o,
        l = a + o <= r - Nn || s < Nn ? a : s,
        c = Math.min(Math.max(Nn, e.x), Math.max(Nn, n - i - Nn));
      ((this.el.style.top = `${Math.round(l)}px`),
        (this.el.style.left = `${Math.round(c)}px`));
    }
    contains(e) {
      return !!e && this.el.contains(e);
    }
    destroy() {
      this.el.remove();
    }
  },
  ma = "http://www.w3.org/2000/svg",
  Xx = class {
    element;
    nativeLinks = !0;
    themeSelector;
    root;
    style;
    items = new Map();
    constructor(e, { themeSelector: t } = {}) {
      ((this.element = e), (this.themeSelector = t));
      let n = e.ownerDocument;
      ((this.style = n.createElementNS(ma, "style")),
        (this.root = n.createElementNS(ma, "g")),
        e.append(this.style, this.root));
    }
    setCSS(e) {
      this.style.textContent = e;
    }
    setTransform({ k: e, x: t, y: n }) {
      this.root.setAttribute("transform", `translate(${t},${n}) scale(${e})`);
    }
    get(e) {
      return this.items.get(e)?.el;
    }
    draw(e) {
      let t = new Set(),
        n = null;
      e.forEach((r, i) => {
        if (r.backends && !r.backends.includes("svg")) return;
        let o = r.kind === "group",
          a = o && r.key ? r.key : `#${i}`;
        t.add(a);
        let s = this.items.get(a);
        if (!s)
          ((s = {
            el: this.root.ownerDocument.createElementNS(ma, "g"),
            markup: "",
          }),
            this.items.set(a, s));
        let { el: l } = s;
        ($r(
          l,
          "transform",
          o && r.transform ? `matrix(${r.transform.join(" ")})` : null,
        ),
          $r(l, "opacity", o && r.opacity != null ? String(r.opacity) : null),
          $r(l, "data-node-id", o ? (r.nodeId ?? null) : null),
          $r(l, "data-key", a));
        let c = !o
            ? [r]
            : r.clip
              ? [{ ...r, transform: void 0, opacity: void 0 }]
              : r.children,
          u = Ri(c, { interactive: !0 });
        if (u !== s.markup) {
          if (!Zx(l, s.markup, u)) l.innerHTML = u;
          s.markup = u;
        }
        let d = n ? n.nextSibling : this.root.firstChild;
        if (d !== l) this.root.insertBefore(l, d);
        n = l;
      });
      for (let [r, i] of this.items)
        if (!t.has(r)) (i.el.remove(), this.items.delete(r));
    }
    destroy() {
      (this.style.remove(), this.root.remove(), this.items.clear());
    }
  };
function $r(e, t, n) {
  if (n == null) e.removeAttribute(t);
  else if (e.getAttribute(t) !== n) e.setAttribute(t, n);
}
var Gf = /^<path d="([^"]*)"([^>]*)\/>$/;
function Zx(e, t, n) {
  let r = Gf.exec(t),
    i = Gf.exec(n),
    o = e.firstElementChild;
  if (!r || !i || r[2] !== i[2] || i[1].includes("&")) return !1;
  if (!o || o !== e.lastElementChild) return !1;
  return (o.setAttribute("d", i[1]), !0);
}
var Qx = {
    now: () => performance.now(),
    request: (e) => requestAnimationFrame(e),
    cancel: (e) => cancelAnimationFrame(e),
  },
  Kf = class {
    scheduler;
    handle;
    constructor(e = Qx) {
      this.scheduler = e;
    }
    get running() {
      return this.handle != null;
    }
    start(e, t) {
      if ((this.stop(), e <= 0)) {
        t(1);
        return;
      }
      let n = this.scheduler.now(),
        r = () => {
          let i = Math.min(1, (this.scheduler.now() - n) / e);
          ((this.handle = i < 1 ? this.scheduler.request(r) : void 0), t(i));
        };
      this.handle = this.scheduler.request(r);
    }
    stop() {
      if (this.handle == null) return;
      (this.scheduler.cancel(this.handle), (this.handle = void 0));
    }
  },
  qf = {
    zoom: !0,
    pan: !0,
    fitPadding: 20,
    fitMaxScale: 2,
    minScale: 0.1,
    maxScale: 8,
    duration: 500,
  };
function Yf(e, t, n) {
  let { options: r, json: i, warnings: o } = vs(e, t, n);
  for (let a of [
    "zoom",
    "pan",
    "fitPadding",
    "fitMaxScale",
    "minScale",
    "maxScale",
    "foldLevel",
    "duration",
    "colorScheme",
  ])
    if (i[a] != null) r[a] = i[a];
  return { options: r, warnings: o };
}
var Wf = 1.25;
function kn(e, t, n = 0) {
  t(e, n);
  for (let r of e.children) kn(r, t, n + 1);
}
var Jx = 10,
  jx = () => `markmap-${Math.random().toString(36).slice(2, 10)}`;
function Xf(e, t) {
  if (e.id === t) return [e];
  for (let n of e.children) {
    let r = Xf(n, t);
    if (r) return [e, ...r];
  }
}
var ew = (e) => typeof e.draw === "function",
  Zf = class e {
    backend;
    scopeClass = jx();
    viewOptions = qf;
    zoomBehavior = Hl();
    gestures;
    selection;
    measurer;
    root;
    folded = new Set();
    known = new Set();
    current;
    pendingFit;
    popover;
    popoverRequest = 0;
    frame;
    primitives = [];
    hits;
    stateTween = new Kf();
    zoomTween = new Kf();
    placed = !1;
    fitScale;
    zoomTarget;
    pin;
    constructor(t, n = {}) {
      this.backend = ew(t) ? t : new Xx(t);
      let { element: r } = this.backend;
      (r.classList.add("markmap", this.scopeClass),
        (this.measurer = n.measurer ?? bs()),
        this.applyOptions(n),
        (this.selection = ve(r)),
        this.zoomBehavior.on("zoom", (i) => {
          if (i.sourceEvent) (this.zoomTween.stop(), (this.pin = void 0));
          (this.backend.setTransform(i.transform),
            this.positionPopover(),
            this.emit("zoom", i.transform));
        }),
        this.applyGestures());
    }
    applyGestures() {
      let t = this.options.gestures ?? Gx;
      if (this.gestures?.use === t) return;
      (this.gestures?.stop?.(),
        (this.gestures = { use: t, stop: t ? t(this) : void 0 }));
    }
    updateScaleLimits() {
      let { minScale: t = 0, maxScale: n = 1 / 0 } = this.viewOptions,
        r = this.fitScale ?? t;
      this.zoomBehavior.scaleExtent([Math.min(t, r), Math.max(n, r)]);
    }
    get scaleLimits() {
      let [t, n] = this.zoomBehavior.scaleExtent();
      return [t, n];
    }
    get themeClass() {
      return this.scopeClass;
    }
    get tree() {
      return this.root;
    }
    get element() {
      return this.backend.element;
    }
    get options() {
      return this.viewOptions;
    }
    setOptions(t) {
      (this.applyOptions(t), this.render());
    }
    applyOptions(t) {
      if (((this.viewOptions = { ...qf, ...t }), t.measurer))
        this.measurer = t.measurer;
      let n = this.backend.themeSelector ?? `.${this.scopeClass}`;
      if (
        (this.backend.setCSS(Ts(this.theme, this.viewOptions.colorScheme, n)),
        this.updateScaleLimits(),
        this.gestures)
      )
        this.applyGestures();
    }
    static create(t, n, r) {
      let i = new e(t, r);
      if (n) (i.setTree(n), i.fit());
      return i;
    }
    get theme() {
      return this.options.theme ?? Ge;
    }
    get foldedIds() {
      return this.folded;
    }
    get result() {
      return this.current;
    }
    setTree(t, n) {
      if (n) this.applyOptions(n);
      this.root = t;
      let r = new Set(),
        i = this.options.foldLevel,
        o = (s, l, c) => {
          r.add(s.id);
          let u = c || !!s.data.foldAll;
          if (!this.known.has(s.id) && s.children.length) {
            if (u || s.data.fold || (i != null && l >= i))
              this.folded.add(s.id);
          }
          for (let d of s.children) o(d, l + 1, u);
        },
        a = new Set(this.folded);
      o(t, 0, !1);
      for (let s of this.folded) if (!r.has(s)) this.folded.delete(s);
      if (((this.known = r), this.render(), !Vf(a, this.folded)))
        this.emit("fold", this.folded);
    }
    render({ animate: t = !0 } = {}) {
      if (!this.root) return;
      this.current = Ns(this.root, {
        ...this.viewOptions,
        measurer: this.measurer,
        folded: this.folded,
      });
      let n = this.current.state,
        r = this.frame,
        i = t ? this.duration : 0;
      if (r && i > 0) {
        let a = this.theme,
          s = this.options.layout;
        this.stateTween.start(i, (l) => {
          if ((this.drawFrame(l < 1 ? As(r, n, Di(l), a, s) : n), l >= 1))
            this.pin = void 0;
        });
      } else (this.stateTween.stop(), this.drawFrame(n), (this.pin = void 0));
      if (this.popover)
        if (this.current.layout.byId.get(this.popover.id)?.node.notes.length)
          this.positionPopover();
        else this.closeNotes();
      this.emit("render", this.current);
      let { pending: o } = this.current;
      if (o) {
        let a = this.current;
        o.then(() => {
          if (this.current === a) this.render();
        });
      }
      return this.current;
    }
    drawFrame(t) {
      ((this.frame = t),
        (this.primitives = Oi(t, this.theme)),
        this.backend.draw(this.primitives),
        this.applyPin(),
        this.positionPopover());
    }
    applyPin() {
      let t = this.pin && this.frameNode(this.pin.id)?.rect;
      if (!this.pin || !t) return;
      let { k: n, x: r, y: i } = this.transform,
        o = this.pin.x - (r + t.x * n),
        a = this.pin.y - (i + t.y * n);
      if (Math.abs(o) < 0.000001 && Math.abs(a) < 0.000001) return;
      this.zoomBehavior.transform(
        this.selection,
        Fe.translate(r + o, i + a).scale(n),
      );
    }
    get duration() {
      if (
        this.element.ownerDocument.defaultView?.matchMedia?.(
          "(prefers-reduced-motion: reduce)",
        ).matches
      )
        return 0;
      return this.options.duration ?? 0;
    }
    frameNode(t) {
      return this.frame?.nodes.find((n) => n.node.id === t);
    }
    setFolded(t, n) {
      if (n === this.folded.has(t)) return;
      this.updateFolded(t, () => {
        if (n) this.folded.add(t);
        else this.folded.delete(t);
      });
    }
    setFoldedIds(t, { animate: n = !0 } = {}) {
      if (!this.root) return;
      let r = new Set(t),
        i = () => {
          (this.folded.clear(),
            kn(this.root, (o) => {
              if (r.has(o.id) && o.children.length) this.folded.add(o.id);
            }));
        };
      this.updateFolded(this.root.id, i, n);
    }
    focusNode(t, n = {}) {
      let r = this.root && Xf(this.root, t);
      if (!r) return !1;
      let { animate: i = !0 } = n,
        o = r.slice(0, -1).filter((c) => this.folded.has(c.id));
      if (o.length) {
        for (let c of o) this.folded.delete(c.id);
        (this.render({ animate: i }), this.emit("fold", this.folded));
      }
      let a = this.current?.layout.byId.get(t)?.rect,
        { width: s, height: l } = this.element.getBoundingClientRect();
      if (a && s && l) {
        let [c, u] = this.zoomBehavior.scaleExtent(),
          d = Math.min(u, Math.max(c, n.scale ?? this.transform.k)),
          f = s / 2 - (a.x + a.width / 2) * d,
          p = l / 2 - (a.y + a.height / 2) * d;
        this.zoomTo(Fe.translate(f, p).scale(d), i);
      }
      return !0;
    }
    expandAll(t) {
      let n = this.subtree(t);
      if (!n) return;
      this.updateFolded(n.id, () => {
        kn(n, (r) => this.folded.delete(r.id));
      });
    }
    foldAll(t) {
      let n = this.subtree(t);
      if (!n) return;
      this.updateFolded(n.id, () => {
        kn(n, (r) => {
          if (r.children.length) this.folded.add(r.id);
        });
      });
    }
    foldToLevel(t) {
      if (!this.root) return;
      this.updateFolded(this.root.id, () => {
        kn(this.root, (n, r) => {
          if (r >= t && n.children.length) this.folded.add(n.id);
          else this.folded.delete(n.id);
        });
      });
    }
    subtree(t) {
      if (!this.root) return;
      return t == null ? this.root : Wa(this.root, t);
    }
    updateFolded(t, n, r = !0) {
      let i = new Set(this.folded);
      if ((n(), Vf(i, this.folded))) return;
      let o = this.frameNode(t) ?? (this.root && this.frameNode(this.root.id));
      if (o) {
        let [a, s] = this.transform.apply([o.rect.x, o.rect.y]);
        (this.zoomTween.stop(), (this.pin = { id: o.node.id, x: a, y: s }));
      }
      (this.render({ animate: r }), this.emit("fold", this.folded));
    }
    listeners = new Map();
    on(t, n) {
      let r = this.listeners.get(t);
      if (!r) this.listeners.set(t, (r = new Set()));
      return (r.add(n), () => r.delete(n));
    }
    emit(t, n) {
      for (let r of this.listeners.get(t) ?? []) r(n);
    }
    zoomBy(t) {
      let { width: n, height: r } = this.element.getBoundingClientRect(),
        i = (this.zoomTween.running && this.zoomTarget) || this.transform,
        [o, a] = this.zoomBehavior.scaleExtent(),
        s = Math.min(a, Math.max(o, i.k * t)),
        l = n / 2,
        c = r / 2,
        u = (l - i.x) / i.k,
        d = (c - i.y) / i.k;
      this.zoomTo(Fe.translate(l - u * s, c - d * s).scale(s));
    }
    zoomIn() {
      this.zoomBy(Wf);
    }
    zoomOut() {
      this.zoomBy(1 / Wf);
    }
    zoomTo(t, n = !0) {
      ((this.pin = void 0), (this.zoomTarget = t));
      let r = this.transform,
        { width: i, height: o } = this.element.getBoundingClientRect(),
        a = (l) => this.zoomBehavior.transform(this.selection, l),
        s = n ? this.duration : 0;
      this.zoomTween.start(s, (l) =>
        a(l < 1 ? tw(r, t, Di(l), i / 2, o / 2) : t),
      );
    }
    toggle(t) {
      this.setFolded(t, !this.folded.has(t));
    }
    fit() {
      if (!this.current) return;
      let { width: t, height: n } = this.element.getBoundingClientRect();
      if (!t || !n) {
        this.fitWhenSized();
        return;
      }
      (this.pendingFit?.disconnect(), (this.pendingFit = void 0));
      let r = this.current.bounds,
        i = this.options.fitPadding ?? 0,
        o = Math.min(
          (t - i * 2) / r.width,
          (n - i * 2) / r.height,
          this.options.fitMaxScale ?? 2,
        );
      ((this.fitScale = o), this.updateScaleLimits());
      let a = Fe.translate(t / 2, n / 2)
        .scale(o)
        .translate(-(r.x + r.width / 2), -(r.y + r.height / 2));
      (this.zoomTo(a, this.placed), (this.placed = !0));
    }
    fitWhenSized() {
      if (this.pendingFit || typeof ResizeObserver > "u") return;
      ((this.pendingFit = new ResizeObserver(() => {
        let { width: t, height: n } = this.element.getBoundingClientRect();
        if (t && n) this.fit();
      })),
        this.pendingFit.observe(this.element));
    }
    get transform() {
      return bo(this.element);
    }
    hitAt(t, n) {
      let { frame: r, result: i } = this;
      if (!r || !i) return;
      if (this.hits?.frame !== r) {
        let o = r.nodes
            .filter((s) => s.ctx.hasChildren)
            .map((s) => ({
              nodeId: s.node.id,
              ...this.theme.node.anchor(s.rect, s.ctx.direction, s.ctx),
            })),
          a = new qx(this.primitives, {
            toggles: o,
            toggleRadius: Jx,
            nodes: r.nodes.map((s) => ({ nodeId: s.node.id, rect: s.rect })),
            include: (s) => i.layout.byId.has(s),
          });
        this.hits = { frame: r, index: a };
      }
      return this.hits.index.hit(t, n);
    }
    layoutPoint(t, n) {
      let r = this.element.getBoundingClientRect();
      return this.transform.invert([t - r.x, n - r.y]);
    }
    get openNoteId() {
      return this.popover?.id;
    }
    async openNotes(t) {
      let n = this.current?.layout.byId.get(t);
      if (!n?.node.notes.length) return;
      this.closeNotes();
      let r = this.popoverRequest;
      await Promise.resolve().then(() => ha());
      let o = await Ff(n.node.notes, {
        plugins: this.options.plugins ?? Wt,
        highlight: this.options.highlight,
      });
      if (r !== this.popoverRequest) return;
      let a = new Yx(this.element.ownerDocument, o, this.currentTokens());
      (a.el.setAttribute("aria-label", "Notes"),
        (this.popover = { id: t, popover: a }),
        this.positionPopover());
      let s = this.element.ownerDocument;
      (s.addEventListener("click", this.handleOutside, !0),
        s.addEventListener("keydown", this.handleKey),
        s.defaultView?.addEventListener("scroll", this.handleScroll, !0),
        a.el.focus({ preventScroll: !0 }));
    }
    closeNotes() {
      if (((this.popoverRequest += 1), !this.popover)) return;
      (this.popover.popover.destroy(), (this.popover = void 0));
      let t = this.element.ownerDocument;
      (t.removeEventListener("click", this.handleOutside, !0),
        t.removeEventListener("keydown", this.handleKey),
        t.defaultView?.removeEventListener("scroll", this.handleScroll, !0));
    }
    currentTokens() {
      let { tokens: t, darkTokens: n = {} } = this.theme,
        r = this.element.ownerDocument.defaultView?.getComputedStyle(
          this.element,
        ),
        i = {};
      for (let o of new Set([...Object.keys(t), ...Object.keys(n)]))
        i[o] = r?.getPropertyValue(`--${o}`).trim() || t[o] || "";
      return i;
    }
    screenRect(t) {
      let n = this.frameNode(t)?.rect;
      if (!n) return;
      let r = this.element.getBoundingClientRect(),
        i = this.transform;
      return {
        x: r.x + i.applyX(n.x),
        y: r.y + i.applyY(n.y),
        width: n.width * i.k,
        height: n.height * i.k,
      };
    }
    positionPopover() {
      if (!this.popover) return;
      let t = this.screenRect(this.popover.id);
      if (t) this.popover.popover.position(t);
    }
    handleOutside = (t) => {
      let n = t.composedPath()[0];
      if (this.popover?.popover.contains(n)) return;
      if (n && this.element.contains(n) && t instanceof MouseEvent) {
        let r = this.hitAt(...this.layoutPoint(t.clientX, t.clientY));
        if (r?.kind === "action" && r.action === "notes") return;
      }
      this.closeNotes();
    };
    handleKey = (t) => {
      if (t.key === "Escape") this.closeNotes();
    };
    handleScroll = (t) => {
      if (!this.popover?.popover.contains(t.target)) this.closeNotes();
    };
    destroy() {
      ((this.root = void 0),
        this.listeners.clear(),
        this.stateTween.stop(),
        this.zoomTween.stop(),
        this.closeNotes(),
        this.gestures?.stop?.(),
        (this.gestures = void 0),
        this.pendingFit?.disconnect(),
        this.backend.destroy(),
        this.element.classList.remove("markmap", this.scopeClass));
    }
  };
function tw(e, t, n, r, i) {
  let o = e.k * (t.k / e.k) ** n,
    a = ((r - e.x) / e.k) * (1 - n) + ((r - t.x) / t.k) * n,
    s = ((i - e.y) / e.k) * (1 - n) + ((i - t.y) / t.k) * n;
  return Fe.translate(r - a * o, i - s * o).scale(o);
}
function Vf(e, t) {
  return e.size === t.size && [...e].every((n) => t.has(n));
}
var ga = "#obsmindmap-wikilink:",
  nw = new Set(["classic", "cards", "minimal"]),
  rw = new Set(["tree", "two-sided", "org-chart"]),
  iw = new Set(["auto", "light", "dark"]);
function Hr(e) {
  let t = e.trim();
  if (t === "true") return !0;
  if (t === "false") return !1;
  if (t === "null" || t === "~") return null;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if (
    (t.startsWith('"') && t.endsWith('"')) ||
    (t.startsWith("'") && t.endsWith("'"))
  )
    return t.slice(1, -1);
  if (t.startsWith("[") && t.endsWith("]")) {
    let n = t.slice(1, -1).trim();
    if (!n) return [];
    return On(n).map((r) => Hr(r));
  }
  return t;
}
function ow(e) {
  if (!e) return {};
  let t = e.split(`
`);
  if (t.length < 2) return {};
  let n = t.length - 1,
    r = t.findIndex((l, c) => c > 0 && c < n && /^markmap\s*:/.test(l));
  if (r === -1) return {};
  let i = {},
    o = t[r].replace(/^markmap\s*:/, "").trim();
  if (o.startsWith("{") && o.endsWith("}")) {
    let l = o.slice(1, -1).trim();
    if (l)
      for (let c of On(l)) {
        let u = c.indexOf(":");
        if (u === -1) continue;
        let d = c.slice(0, u).trim(),
          f = c.slice(u + 1).trim();
        if (d) i[d] = Hr(f);
      }
    return i;
  }
  if (o.length > 0) return i;
  let a = r + 1,
    s = null;
  while (a < n) {
    let l = t[a];
    if ((a++, l.trim() === "" || l.trim().startsWith("#"))) continue;
    if (!/^\s+/.test(l)) break;
    let c = l.match(/^\s+-\s+(.*)$/);
    if (c && s) {
      let p = Array.isArray(i[s]) ? i[s] : [];
      (p.push(Hr(c[1])), (i[s] = p));
      continue;
    }
    let u = l.match(/^\s+([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (!u) continue;
    let d = u[1],
      f = u[2].trim();
    if (f === "") ((s = d), (i[d] = []));
    else ((s = null), (i[d] = Hr(f)));
  }
  return i;
}
function Sn(e) {
  let t = [],
    n =
      /`([^`]+)`|\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]|\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|(?<!\w)__([^_]+)__(?!\w)|~~([^~]+)~~|\*([^*]+)\*|(?<!\w)_([^_]+)_(?!\w)/g,
    r = 0;
  for (let i of e.matchAll(n)) {
    let o = i.index ?? 0;
    if (o > r) t.push({ type: "text", value: e.slice(r, o) });
    if (i[1] !== void 0) t.push({ type: "inlineCode", value: i[1] });
    else if (i[2] !== void 0) {
      let a = i[2].trim(),
        s = (i[3] ?? i[2]).trim();
      t.push({
        type: "link",
        url: `${ga}${encodeURIComponent(a)}`,
        children: [{ type: "text", value: s }],
      });
    } else if (i[4] !== void 0 && i[5] !== void 0)
      t.push({ type: "link", url: i[5], children: Sn(i[4]) });
    else if (i[6] !== void 0 || i[7] !== void 0)
      t.push({ type: "strong", children: Sn(i[6] ?? i[7]) });
    else if (i[8] !== void 0) t.push({ type: "delete", children: Sn(i[8]) });
    else if (i[9] !== void 0 || i[10] !== void 0)
      t.push({ type: "emphasis", children: Sn(i[9] ?? i[10]) });
    r = o + i[0].length;
  }
  if (r < e.length) t.push({ type: "text", value: e.slice(r) });
  if (t.length === 0) t.push({ type: "text", value: "" });
  return t;
}
function aw() {
  return Wt.map((e) => {
    let t = e.atoms?.checkbox;
    if (!t) return e;
    return {
      ...e,
      atoms: {
        ...e.atoms,
        checkbox: {
          measure: t.measure,
          render(n, r, i, o) {
            return [
              ...t.render(n, r, i, o),
              { kind: "hit", action: "checkbox", rect: r },
            ];
          },
        },
      },
    };
  });
}
var Qf = aw();
function sw(e, t = !1) {
  let r = { ...ow(e.frontmatter) };
  if (r.foldLevel === void 0 && r.initialExpandLevel !== void 0)
    r.foldLevel = r.initialExpandLevel;
  if (r.wrapWidth === void 0 && r.maxWidth !== void 0) r.wrapWidth = r.maxWidth;
  if (r.levelGap === void 0 && r.spacingHorizontal !== void 0)
    r.levelGap = r.spacingHorizontal;
  if (r.siblingGap === void 0 && r.spacingVertical !== void 0)
    r.siblingGap = r.spacingVertical;
  let i = nw.has(r.theme) ? r.theme : "classic",
    o = rw.has(r.layout) ? r.layout : "tree",
    a = iw.has(r.colorScheme) ? r.colorScheme : "auto",
    s = a === "auto" ? (t ? "dark" : "light") : a,
    { options: l } = Yf(
      { duration: 200, plugins: Qf, colorScheme: s },
      { ...r, theme: i, layout: o, colorScheme: s },
    ),
    c = [],
    u = (d, f) => {
      let p = {};
      if (d.checkbox === "checked") p.checked = !0;
      else if (d.checkbox === "unchecked") p.checked = !1;
      let h = d.foldMode === "foldAll",
        g = d.foldMode === "fold";
      if (g) p.fold = !0;
      if (h) p.foldAll = !0;
      if (d.children.length > 0 && (g || h || f)) c.push(d.id);
      let b =
        d.extraLines.length > 0
          ? [
              {
                block: {
                  type: "paragraph",
                  children: [
                    {
                      type: "text",
                      value: d.extraLines.join(`
`),
                    },
                  ],
                },
                after: 0,
              },
            ]
          : [];
      return {
        id: d.id,
        type: d.kind === "heading" ? "heading" : "listItem",
        content: Sn(d.text),
        notes: b,
        data: p,
        children: d.children.map((y) => u(y, f || h)),
      };
    };
  return {
    root: u(e.root, !1),
    options: l,
    themeName: i,
    layoutName: o,
    colorScheme: a,
    foldedIds: c,
  };
}
class ba {
  mm;
  svgEl;
  hasFitted = !1;
  suppressFoldEvent = !1;
  currentTheme = "classic";
  currentLayout = "tree";
  callbacks;
  clickHandler;
  unsubFold;
  constructor(e, t) {
    ((this.svgEl = e),
      (this.callbacks = t),
      (this.mm = new Zf(e, { duration: 200, plugins: Qf })),
      (this.unsubFold = this.mm.on("fold", (n) => {
        if (!this.suppressFoldEvent) this.callbacks.onFoldChange(n);
      })),
      (this.clickHandler = (n) => {
        let r = this.hitAtClient(n.clientX, n.clientY);
        if (!r) return;
        if (r.kind === "action" && r.action === "checkbox") {
          (n.preventDefault(),
            n.stopPropagation(),
            this.callbacks.onCheckboxClick(r.nodeId));
          return;
        }
        if (r.kind === "link" && r.href.startsWith(ga)) {
          (n.preventDefault(), n.stopPropagation());
          let i = decodeURIComponent(r.href.slice(ga.length));
          this.callbacks.onWikiLinkClick(i, n.metaKey || n.ctrlKey);
        }
      }),
      this.svgEl.addEventListener("click", this.clickHandler, !0));
  }
  async render(e, t = !1) {
    let n =
        typeof document < "u" && document.body.classList.contains("theme-dark"),
      r = sw(e, n);
    ((this.currentTheme = r.themeName),
      (this.currentLayout = r.layoutName),
      (this.suppressFoldEvent = !0));
    try {
      if (
        (this.mm.setTree(r.root, r.options),
        !(
          r.options.foldLevel != null &&
          r.foldedIds.length === 0 &&
          (t || !this.hasFitted)
        ))
      )
        this.mm.setFoldedIds(r.foldedIds, { animate: !1 });
    } finally {
      this.suppressFoldEvent = !1;
    }
    if (t || !this.hasFitted) ((this.hasFitted = !0), this.mm.fit());
    return r;
  }
  getThemeName() {
    return this.currentTheme;
  }
  getLayoutName() {
    return this.currentLayout;
  }
  hitAtClient(e, t) {
    return this.mm.hitAt(...this.mm.layoutPoint(e, t));
  }
  getNodeScreenRect(e) {
    return this.mm.screenRect(e);
  }
  setSelectedNode(e) {
    this.svgEl.querySelectorAll("g[data-node-id]").forEach((n) => {
      n.classList.toggle("is-selected", e !== null && n.dataset.nodeId === e);
    });
  }
  getNodeElement(e) {
    return this.svgEl.querySelector(`g[data-node-id="${CSS.escape(e)}"]`);
  }
  syncCheckboxState(e, t) {
    let n = this.mm.tree;
    if (!n) return;
    let r = (i) => {
      if (i.id === e) return ((i.data.checked = t), !0);
      return i.children.some(r);
    };
    if (r(n)) this.mm.render({ animate: !1 });
  }
  fit() {
    this.mm.fit();
  }
  zoomIn() {
    this.mm.zoomIn();
  }
  zoomOut() {
    this.mm.zoomOut();
  }
  destroy() {
    (this.unsubFold(),
      this.svgEl.removeEventListener("click", this.clickHandler, !0),
      this.mm.destroy());
  }
}
var lw = [
    { value: "classic", label: "Classic" },
    { value: "cards", label: "Cards" },
    { value: "minimal", label: "Minimal" },
  ],
  cw = [
    { value: "tree", label: "Tree" },
    { value: "two-sided", label: "Two-sided" },
    { value: "org-chart", label: "Org chart" },
  ];
class ya {
  el;
  undoBtn;
  redoBtn;
  themeSelect;
  layoutSelect;
  constructor(e, t) {
    ((this.el = document.createElement("div")),
      (this.el.className = "obsmindmap-toolbar"));
    let n = (i, o, a) => {
        let s = document.createElement("button");
        return (
          (s.type = "button"),
          (s.textContent = i),
          (s.title = o),
          s.addEventListener("click", (l) => {
            (l.stopPropagation(), a());
          }),
          this.el.appendChild(s),
          s
        );
      },
      r = (i, o, a) => {
        let s = document.createElement("select");
        ((s.className = "obsmindmap-toolbar-select"),
          (s.title = i),
          s.setAttribute("aria-label", i));
        for (let l of o) {
          let c = document.createElement("option");
          ((c.value = l.value), (c.textContent = l.label), s.appendChild(c));
        }
        return (
          s.addEventListener("pointerdown", (l) => l.stopPropagation()),
          s.addEventListener("click", (l) => l.stopPropagation()),
          s.addEventListener("change", (l) => {
            (l.stopPropagation(), a(s.value));
          }),
          this.el.appendChild(s),
          s
        );
      };
    ((this.themeSelect = r("Theme", lw, t.onThemeChange)),
      (this.layoutSelect = r("Layout", cw, t.onLayoutChange)),
      (this.undoBtn = n("Undo", "Undo (Cmd/Ctrl+Z)", t.onUndo)),
      (this.redoBtn = n("Redo", "Redo (Cmd/Ctrl+Shift+Z)", t.onRedo)),
      n("Fit", "Fit to view", t.onFit),
      n("+", "Zoom in", t.onZoomIn),
      n("-", "Zoom out", t.onZoomOut),
      n("Fold", "Fold all", t.onFoldAll),
      n("Unfold", "Unfold all", t.onUnfoldAll),
      this.updateHistoryState(!1, !1),
      e.appendChild(this.el));
  }
  updateHistoryState(e, t) {
    ((this.undoBtn.disabled = !e), (this.redoBtn.disabled = !t));
  }
  updateViewOptions(e, t) {
    ((this.themeSelect.value = e), (this.layoutSelect.value = t));
  }
  destroy() {
    this.el.remove();
  }
}
var Gr = "obsmindmap-view";
class Kr extends Ut.TextFileView {
  plugin;
  doc = je(`# MindMap
`);
  selectedId = null;
  lastSavedMarkdown = null;
  history = new ri(100);
  renderer = null;
  interactions = null;
  toolbar = null;
  constructor(e, t) {
    super(e);
    this.plugin = t;
  }
  getViewType() {
    return Gr;
  }
  getDisplayText() {
    return this.file?.basename ?? "MindMap";
  }
  getIcon() {
    return "git-fork";
  }
  async onOpen() {
    (this.addAction("file-text", "Open as Markdown", () => {
      if (this.file)
        this.plugin.switchLeafToMarkdown(this.leaf, this.file.path);
    }),
      this.contentEl.empty());
    let e = document.createElement("div");
    ((e.className = "obsmindmap-container"), (e.tabIndex = 0));
    let t = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    (t.classList.add("obsmindmap-svg"),
      e.appendChild(t),
      this.contentEl.appendChild(e),
      (this.renderer = new ba(t, {
        onWikiLinkClick: (n, r) => {
          let i = this.file?.path ?? "";
          this.app.workspace.openLinkText(n, i, r);
        },
        onCheckboxClick: (n) => {
          if (jr(this.doc, n)) {
            let r = ne(this.doc.root, n);
            if (r)
              this.renderer?.syncCheckboxState(
                n,
                r.node.checkbox === "checked",
              );
            this.commitMutation(n, !1, !0);
          }
        },
        onFoldChange: (n) => {
          this.applyFoldIdsFromCanvas(n);
        },
      })),
      (this.toolbar = new ya(e, {
        onFit: () => this.renderer?.fit(),
        onZoomIn: () => this.renderer?.zoomIn(),
        onZoomOut: () => this.renderer?.zoomOut(),
        onFoldAll: () => {
          if (Ua(this.doc))
            this.commitMutation(this.selectedId ?? this.doc.root.id);
        },
        onUnfoldAll: () => {
          if (Fa(this.doc))
            this.commitMutation(this.selectedId ?? this.doc.root.id);
        },
        onUndo: () => this.applyUndo(),
        onRedo: () => this.applyRedo(),
        onThemeChange: (n) => {
          if (ti(this.doc, "theme", n))
            this.commitMutation(this.selectedId ?? this.doc.root.id);
        },
        onLayoutChange: (n) => {
          if (ti(this.doc, "layout", n))
            this.commitMutation(this.selectedId ?? this.doc.root.id);
        },
      })),
      this.registerEvent(
        this.app.workspace.on("css-change", () => {
          this.renderCurrent(!1);
        }),
      ),
      (this.interactions = new ii(e, t, this.renderer, {
        getDoc: () => this.doc,
        getSelectedId: () => this.selectedId,
        onSelect: (n) => this.selectNode(n),
        onAddChild: (n) => {
          let r = Oa(this.doc, n, "New node");
          if (r) this.commitMutation(r.id, !0);
        },
        onAddSibling: (n) => {
          let r = Ra(this.doc, n, "New node");
          if (r) this.commitMutation(r.id, !0);
        },
        onEditText: (n, r) => {
          if (Da(this.doc, n, r)) this.commitMutation(n);
        },
        onDelete: (n) => {
          let r = Jr(this.doc, n);
          if (r) this.commitMutation(r.fallbackSelectionId);
        },
        onMove: (n, r, i) => {
          if (La(this.doc, n, r, i)) this.commitMutation(n);
        },
        onToggleCheckbox: (n) => {
          if (jr(this.doc, n)) this.commitMutation(n);
        },
        onRemoveCheckbox: (n) => {
          if (Pa(this.doc, n)) this.commitMutation(n);
        },
        onCopy: async (n) => {
          let r = ei(this.doc, n);
          if (!r) return;
          try {
            await navigator.clipboard.writeText(r);
          } catch {
            new Ut.Notice("Failed to write to clipboard.");
          }
        },
        onCut: async (n) => {
          let r = ei(this.doc, n);
          if (!r) return;
          try {
            await navigator.clipboard.writeText(r);
          } catch {
            new Ut.Notice("Failed to write to clipboard.");
            return;
          }
          let i = Jr(this.doc, n);
          if (i) this.commitMutation(i.fallbackSelectionId);
        },
        onPaste: async (n) => {
          try {
            let r = await navigator.clipboard.readText(),
              i = Ba(this.doc, n, r);
            if (i.length > 0) this.commitMutation(i[0].id);
          } catch {
            new Ut.Notice("Failed to read from clipboard.");
          }
        },
        onUndo: () => this.applyUndo(),
        onRedo: () => this.applyRedo(),
      })));
  }
  async onClose() {
    (this.interactions?.destroy(),
      (this.interactions = null),
      this.toolbar?.destroy(),
      (this.toolbar = null),
      this.renderer?.destroy(),
      (this.renderer = null));
  }
  getViewData() {
    return this.data;
  }
  setViewData(e, t) {
    if (!t && this.lastSavedMarkdown !== null && e === this.lastSavedMarkdown)
      return;
    let n =
      !t && this.selectedId ? (Et(this.doc.root, this.selectedId) ?? []) : [];
    ((this.data = e),
      (this.lastSavedMarkdown = e),
      (this.doc = je(e, this.file?.basename ?? "MindMap")));
    let r = ni(this.doc.root, n);
    if (((this.selectedId = r.id), t))
      this.history.reset(e, Et(this.doc.root, this.selectedId) ?? []);
    else this.history.push(e, Et(this.doc.root, this.selectedId) ?? []);
    (this.toolbar?.updateHistoryState(
      this.history.canUndo(),
      this.history.canRedo(),
    ),
      this.renderCurrent(t));
  }
  clear() {
    (this.interactions?.cancelInlineEdit(),
      (this.doc = je(`# MindMap
`)),
      (this.selectedId = this.doc.root.id),
      (this.lastSavedMarkdown = null));
  }
  selectNode(e) {
    ((this.selectedId = e), this.renderer?.setSelectedNode(e));
  }
  applyFoldIdsFromCanvas(e) {
    if (za(this.doc, e))
      this.commitMutation(this.selectedId ?? this.doc.root.id, !1, !0);
  }
  async renderCurrent(e) {
    if (!this.renderer) return;
    let t = await this.renderer.render(this.doc, e);
    (this.toolbar?.updateViewOptions(t.themeName, t.layoutName),
      this.renderer.setSelectedNode(this.selectedId));
  }
  async commitMutation(e, t = !1, n = !1) {
    let r = Qr(this.doc);
    ((this.data = r), (this.lastSavedMarkdown = r), (this.selectedId = e));
    let i = Et(this.doc.root, e) ?? [];
    if (
      (this.history.push(r, i),
      this.toolbar?.updateHistoryState(
        this.history.canUndo(),
        this.history.canRedo(),
      ),
      this.requestSave(),
      !n)
    )
      await this.renderCurrent(!1);
    if (t) this.interactions?.startInlineEdit(e);
  }
  applyUndo() {
    let e = this.history.undo();
    if (!e) return;
    this.restoreSnapshot(e.markdown, e.selectedPath);
  }
  applyRedo() {
    let e = this.history.redo();
    if (!e) return;
    this.restoreSnapshot(e.markdown, e.selectedPath);
  }
  async restoreSnapshot(e, t) {
    (this.interactions?.cancelInlineEdit(),
      (this.doc = je(e, this.file?.basename ?? "MindMap")),
      (this.data = e),
      (this.lastSavedMarkdown = e),
      (this.selectedId = ni(this.doc.root, t).id),
      this.toolbar?.updateHistoryState(
        this.history.canUndo(),
        this.history.canRedo(),
      ),
      this.requestSave(),
      await this.renderCurrent(!1));
  }
}
class _a extends ye.Plugin {
  markdownOptOut = new WeakMap();
  markdownViewsWithAction = new WeakSet();
  async onload() {
    (this.registerView(Gr, (e) => new Kr(e, this)),
      this.addRibbonIcon("git-fork", "Create new MindMap", () => {
        this.createNewMindMap();
      }),
      this.addCommand({
        id: "create-new-mindmap",
        name: "Create new MindMap",
        callback: () => void this.createNewMindMap(),
      }),
      this.addCommand({
        id: "open-as-mindmap",
        name: "Open as MindMap",
        checkCallback: (e) => {
          let t = this.app.workspace.getActiveViewOfType(ye.MarkdownView);
          if (!t?.file) return !1;
          if (!e) this.switchLeafToMindMap(t.leaf, t.file.path);
          return !0;
        },
      }),
      this.addCommand({
        id: "open-as-markdown",
        name: "Open as Markdown",
        checkCallback: (e) => {
          let t = this.app.workspace.getActiveViewOfType(Kr);
          if (!t?.file) return !1;
          if (!e) this.switchLeafToMarkdown(t.leaf, t.file.path);
          return !0;
        },
      }),
      this.registerEvent(
        this.app.workspace.on("file-menu", (e, t) => {
          if (t instanceof ye.TFolder)
            e.addItem((n) =>
              n
                .setTitle("New MindMap")
                .setIcon("git-fork")
                .onClick(() => void this.createNewMindMap(t)),
            );
          else if (t instanceof ye.TFile && t.extension === "md")
            e.addItem((n) =>
              n
                .setTitle("Open as MindMap")
                .setIcon("git-fork")
                .onClick(() => {
                  let r = this.app.workspace.getLeaf(!1);
                  this.switchLeafToMindMap(r, t.path);
                }),
            );
        }),
      ),
      this.app.workspace.iterateAllLeaves((e) => {
        if (e.view instanceof ye.MarkdownView)
          this.ensureMarkdownHeaderAction(e.view);
      }),
      this.registerEvent(
        this.app.workspace.on("active-leaf-change", (e) => {
          if (!e) return;
          if (e.view instanceof ye.MarkdownView)
            this.ensureMarkdownHeaderAction(e.view);
          this.maybeAutoOpenMindMap(e);
        }),
      ),
      this.registerEvent(
        this.app.workspace.on("file-open", () => {
          let e = this.app.workspace.getMostRecentLeaf();
          if (!e) return;
          if (e.view instanceof ye.MarkdownView)
            this.ensureMarkdownHeaderAction(e.view);
          this.maybeAutoOpenMindMap(e);
        }),
      ));
  }
  onunload() {
    document
      .querySelectorAll(".obsmindmap-header-action")
      .forEach((e) => e.remove());
  }
  ensureMarkdownHeaderAction(e) {
    if (this.markdownViewsWithAction.has(e)) return;
    (this.markdownViewsWithAction.add(e),
      e
        .addAction("git-fork", "Open as MindMap", () => {
          if (e.file) this.switchLeafToMindMap(e.leaf, e.file.path);
        })
        .addClass("obsmindmap-header-action"));
  }
  hasMarkmapFrontmatter(e) {
    let n = this.app.metadataCache.getFileCache(e)?.frontmatter;
    return Boolean(n && Object.prototype.hasOwnProperty.call(n, "markmap"));
  }
  async maybeAutoOpenMindMap(e) {
    if (!(e.view instanceof ye.MarkdownView)) return;
    let t = e.view.file;
    if (!t || t.extension !== "md") return;
    if (this.markdownOptOut.get(e) === t.path) return;
    if (!this.hasMarkmapFrontmatter(t)) return;
    await this.switchLeafToMindMap(e, t.path);
  }
  async switchLeafToMindMap(e, t) {
    (this.markdownOptOut.delete(e),
      await e.setViewState({ type: Gr, state: { file: t } }));
  }
  async switchLeafToMarkdown(e, t) {
    (this.markdownOptOut.set(e, t),
      await e.setViewState({ type: "markdown", state: { file: t } }));
  }
  async createNewMindMap(e) {
    let t =
        e ??
        this.app.workspace.getActiveFile()?.parent ??
        this.app.vault.getRoot(),
      n = t.isRoot() ? "" : `${t.path}/`,
      r = "MindMap",
      i = `${n}${r}.md`,
      o = 1;
    while (this.app.vault.getAbstractFileByPath(i))
      ((r = `MindMap ${o++}`), (i = `${n}${r}.md`));
    try {
      let a = Sa(r),
        s = await this.app.vault.create(i, a),
        l = this.app.workspace.getLeaf(!1);
      await this.switchLeafToMindMap(l, s.path);
    } catch (a) {
      new ye.Notice(`Failed to create MindMap: ${String(a)}`);
    }
  }
}
